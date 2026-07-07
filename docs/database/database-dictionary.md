# Diccionario de Datos de la Base de Datos

Este documento sirve como diccionario de datos exhaustivo de las tablas relacionales y columnas implementadas en la base de datos del proyecto de Registro de Horas (FabriS).

---

## Glosario de Columnas Críticas

Antes de detallar cada tabla, explicamos la semántica de las columnas estructurales clave del sistema:

*   **`tenant_id`:** Clave foránea que referencia a la organización propietaria de la fila. Es el principal mecanismo de segregación de datos. Garantiza que ninguna consulta SQL filtre información fuera del límite del cliente.
*   **`user_id` / `userId`:** Enlace relacional entre el contexto de identidad (Better Auth) y el dominio comercial. Se define como `text` para evitar discrepancias de tipo con el ID generado en Better Auth.
*   **`role_id`:** Enlace de membresía al rol asignado. Utiliza una restricción `onDelete: "restrict"` para evitar que la eliminación accidental de un rol deje a colaboradores activos sin permisos o en un estado de limbo en el sistema.
*   **`status` (en `tenants`):** Campo enumerado que controla la validez del tenant (`pending`, `active`, `suspended`, `inactive`). Si un tenant se suspende, la aplicación bloquea el acceso a todas sus membresías activas.
*   **`code` (en `roles`):** Código identificador de rol (ej: `administrator`, `supervisor`, `employee`). Se almacena como `varchar` para permitir que en el futuro los administradores definan códigos dinámicos para roles personalizados.
*   **`token` (en `sessions`):** Clave de verificación de sesión generada aleatoriamente por Better Auth para autenticar peticiones en el middleware y en Server Actions.
*   **`hourly_rate` (Planificado):** Tarifa horaria que cobrará el miembro. Vivirá en una tabla histórica de tarifas independiente para evitar que actualizaciones de costo afecten de forma retroactiva a horas ya cargadas y facturadas.
*   **`billing_batch_id` (Planificado):** Clave foránea que agrupa múltiples registros de horas aprobados para asociarlos a una factura o cobro cerrado.

---

## Diccionario de Tablas

---

# USERS

### Purpose
Almacenar perfiles individuales de personas registradas globalmente en el sistema de autenticación.

### Used by
*   Módulo de Autenticación ([auth-actions.ts](/src/features/auth/actions/auth-actions.ts))
*   Servicios de resolución de contexto de sesión ([current-user.ts](/src/lib/auth/current-user.ts))

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `text` (PK) | Identificador generado por Better Auth. | Clave primaria. Compatible con OAuth y autenticadores federados. |
| `name` | `text` (Not Null) | Nombre completo del usuario. | Usado para visualización en el Dashboard y firmas de reportes. |
| `email` | `text` (Not Null, UK) | Correo electrónico del usuario. | Identificación principal de inicio de sesión y entrega de notificaciones. |
| `email_verified` | `boolean` (Default: false) | Indica si el correo electrónico ha sido confirmado. | Regla de seguridad para autorizar inicios de sesión en [AuthService.login](/src/features/auth/services/auth.service.ts#L59-L105). |
| `image` | `text` (Nullable) | URL del avatar o foto de perfil. | Visualización personalizada en el Dashboard del colaborador. |
| `created_at` | `timestamp` (DefaultNow) | Fecha de registro en la plataforma. | Auditoría y ordenamiento. |
| `updated_at` | `timestamp` (DefaultNow) | Fecha de última actualización del perfil. | Auditoría y control de caché. |

### Relationships
*   Relación de uno a muchos (1:N) con la tabla `sessions`.
*   Relación de uno a muchos (1:N) con la tabla `accounts`.
*   Relación de uno a muchos (1:N) con la tabla `tenant_members`.

### Business Rules
*   El correo electrónico debe ser único en toda la plataforma.
*   No se puede iniciar sesión si `email_verified` es falso (cuando está habilitada la validación de cuenta).

### Indexes
*   Índice único implícito B-Tree sobre `email` (creado nativamente mediante `.unique()`).

### Future extensions
*   Añadir campos de preferencias (ej: idioma del usuario, modo oscuro/claro).

---

# SESSIONS

### Purpose
Rastrear las sesiones de usuario activas y gestionar tokens de cookies HTTP en el lado del servidor.

### Used by
*   Better Auth API y [getServerSession](/src/lib/auth/auth-server.ts#L4-L9) para validación de rutas y Server Actions.

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `text` (PK) | Identificador único de sesión. | Clave primaria. |
| `expires_at` | `timestamp` (Not Null) | Fecha en que expira la validez del token de sesión. | Expira la cookie por seguridad, forzando un nuevo login. |
| `token` | `text` (Not Null, UK) | Token criptográfico aleatorio enviado en la cabecera Cookie. | Identificador único para verificación rápida de sesión. |
| `ip_address` | `text` (Nullable) | Dirección IP del cliente en su última llamada de red. | Prevención de fraudes y auditorías de seguridad. |
| `user_agent` | `text` (Nullable) | Cadena User-Agent del navegador. | Ayuda al usuario a identificar qué dispositivo mantiene abierta la sesión. |
| `user_id` | `text` (FK, Not Null) | Referencia al perfil del usuario autenticado. | Asocia la sesión activa al usuario en base de datos. |
| `created_at` | `timestamp` | Fecha de creación de la sesión. | Auditoría interna de Better Auth. |
| `updated_at` | `timestamp` | Fecha de última actividad registrada. | Para actualizar el tiempo de expiración (rolling sessions). |

### Relationships
*   Pertenece a `users` (FK `user_id` $\rightarrow$ `users.id` con `onDelete: "cascade"`).

### Business Rules
*   El `token` debe ser único globalmente.
*   Si el usuario es eliminado, todas sus sesiones activas son eliminadas de la base de datos de manera física e inmediata (en cascada).

### Indexes
*   `sessions_userId_idx` sobre `user_id` (B-Tree): Optimiza la limpieza de sesiones cuando un usuario se desconecta o actualiza su perfil.

### Future extensions
*   Ninguna planificada. Es administrada directamente por Better Auth.

---

# ACCOUNTS

### Purpose
Almacenar credenciales de autenticación física (contraseñas cifradas) o enlaces a proveedores externos OAuth (ej: Google, GitHub).

### Used by
*   Proceso de verificación de credenciales en Better Auth.

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `text` (PK) | Identificador único del registro de cuenta. | Clave primaria. |
| `account_id` | `text` (Not Null) | Identificador de cuenta provisto por la federación o local. | Identificador de Better Auth. |
| `provider_id` | `text` (Not Null) | Identificador del proveedor (ej: "credential", "google"). | Permite diferenciar inicios de sesión locales de inicios de sesión OAuth. |
| `user_id` | `text` (FK, Not Null) | Referencia al perfil de usuario único. | Asocia las credenciales de acceso al usuario correspondiente. |
| `password` | `text` (Nullable) | Hash seguro de la contraseña. | Almacena la contraseña cifrada. Es nulo si la cuenta se autentica con OAuth. |
| `access_token` | `text` (Nullable) | Token de acceso para llamadas OAuth de APIs externas. | Integración con terceras plataformas. |
| `refresh_token` | `text` (Nullable) | Token de refresco OAuth. | Actualización de accesos sin forzar interacción del usuario. |
| `scope` | `text` (Nullable) | Permisos otorgados por el usuario en OAuth. | Control de accesos de APIs externas. |
| `created_at` | `timestamp` | Fecha de creación. | Auditoría. |
| `updated_at` | `timestamp` | Fecha de modificación. | Auditoría. |

### Relationships
*   Pertenece a `users` (FK `user_id` $\rightarrow$ `users.id` con `onDelete: "cascade"`).

### Business Rules
*   Un usuario puede tener múltiples cuentas asociadas (ej: contraseña local y botón de login de Google enlazados al mismo correo).

### Indexes
*   `accounts_userId_idx` sobre `user_id` (B-Tree).

---

# VERIFICATIONS

### Purpose
Registrar tokens temporales de un solo uso con fecha de expiración para validación de registros o reseteos de contraseña.

### Used by
*   Envío de correos de verificación y cambio de contraseñas ([AuthEmailService.ts](/src/emails/services/AuthEmailService.ts)).

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `text` (PK) | Identificador de verificación. | Clave primaria. |
| `identifier` | `text` (Not Null) | Destinatario del token (usualmente el e-mail del usuario). | Permite buscar tokens por correo del usuario que solicitó la acción. |
| `value` | `text` (Not Null) | Token generado en formato hash de un solo uso. | Valor de token validado en las URLs de confirmación. |
| `expires_at` | `timestamp` (Not Null) | Fecha y hora límite para redimir el token. | Restringe la vigencia de los tokens (ej: 1 hora de validez). |
| `created_at` | `timestamp` | Fecha de creación. | Auditoría y control de velocidad de peticiones. |
| `updated_at` | `timestamp` | Fecha de modificación. | Auditoría. |

### Relationships
*   Ninguna física (relacionada de forma lógica por correo con la tabla `users` a través de `identifier`).

### Business Rules
*   El token es inválido si la hora actual supera a `expires_at`.
*   Una vez utilizado, el registro debe ser purgado de la base de datos.

### Indexes
*   `verifications_identifier_idx` sobre `identifier` (B-Tree): Optimiza consultas de Better Auth para buscar solicitudes de restablecimiento por correo.

---

# TENANTS

### Purpose
Representar a las organizaciones clientes dentro del modelo SaaS del sistema. Todos los datos de negocio viven aislados bajo un registro de esta tabla.

### Used by
*   Lógica de enrutamiento y asignación de colaboradores.
*   Capa de Dashboard para mostrar la empresa activa del usuario ([DashboardPage](/app/dashboard/page.tsx)).

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` (PK) | Identificador único de tipo UUID. | Clave primaria. Previene la enumeración de empresas. |
| `name` | `text` (Not Null) | Nombre legal o de fantasía de la organización. | Nombre que se visualiza en reportes, facturas y UI. |
| `slug` | `varchar(255)` (Not Null, UK) | URL friendly string único para la empresa. | Habilita enrutamiento semántico (ej: `fabris.com/org/mi-empresa`). |
| `logo_url` | `text` (Nullable) | Enlace CDN de almacenamiento S3 de la imagen de marca. | Personalización estética de la interfaz del cliente. |
| `status` | `tenant_status` (Not Null) | Enum nativo: `pending`, `active`, `suspended`, `inactive`. | Permite a soporte bloquear acceso a organizaciones morosas o inactivas. |
| `created_at` | `timestamp` | Fecha de creación del registro. | Control administrativo y auditoría. |
| `updated_at` | `timestamp` | Fecha de modificación del registro. | Auditoría. |

### Relationships
*   Relación de uno a muchos (1:N) con `roles`.
*   Relación de uno a muchos (1:N) con `tenant_members`.

### Business Rules
*   El `slug` debe ser único globalmente.
*   El cambio de estado a `suspended` o `inactive` debe impedir a todos los miembros ingresar al Panel.

---

# ROLES

### Purpose
Almacenar la jerarquía de roles definidos por la organización para delimitar permisos.

### Used by
*   Middleware de autorización y helpers de la clase [AuthorizationPolicy](/src/lib/auth/authorization.ts#L72).

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` (PK) | Identificador UUID del rol. | Clave primaria. |
| `tenant_id` | `uuid` (FK, Not Null) | Referencia al tenant dueño del rol. | Asegura el aislamiento de roles. Evita que un tenant afecte los roles de otro. |
| `code` | `varchar(50)` (Not Null) | Identificador técnico en código (ej: "administrator"). | Permite evaluar accesos estáticos en código TypeScript. |
| `name` | `text` (Not Null) | Nombre amigable del rol (ej: "Gerente General"). | Nombre mostrado en la UI del panel de roles. |
| `description` | `text` (Nullable) | Explicación detallada del alcance del rol. | Facilita la administración de permisos al cliente. |
| `is_system` | `boolean` (Default: false) | Indica si es un rol base no editable del sistema. | Impide que clientes eliminen por error roles requeridos por el sistema. |
| `created_at` | `timestamp` | Fecha de creación. | Auditoría. |
| `updated_at` | `timestamp` | Fecha de actualización. | Auditoría. |

### Relationships
*   Pertenece a `tenants` (FK `tenant_id` $\rightarrow$ `tenants.id` con `onDelete: "cascade"`).
*   Relación de uno a muchos (1:N) con `tenant_members`.

### Business Rules
*   No pueden existir dos roles con el mismo `code` dentro del mismo `tenant_id`.
*   Los roles con `is_system = true` no pueden ser eliminados ni renombrados en la aplicación.

### Indexes
*   Compound Unique `roles_tenant_id_code_key` sobre `(tenant_id, code)`. Enforce de unicidad interna y provee un índice B-Tree óptimo para búsquedas por tenant.

---

# TENANT_MEMBERS

### Purpose
Registrar la membresía activa de un usuario en un tenant específico, asociándolo a un rol. Es el núcleo de la autorización y del modelo de datos comercial.

### Used by
*   Mecanismo de autorización de Dashboard ([current-user.ts](/src/lib/auth/current-user.ts#L12)).

### Columns

| Column | Type | Description | Why it exists |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` (PK) | Identificador del registro de membresía. | Clave primaria. |
| `tenant_id` | `uuid` (FK, Not Null) | Referencia a la organización. | Define a qué empresa pertenece esta membresía de usuario. |
| `user_id` | `text` (FK, Not Null) | Enlace al usuario autenticado. | Identifica la persona asociada a la membresía. |
| `role_id` | `uuid` (FK, Not Null) | Referencia al rol asignado dentro de este tenant. | Define los permisos del colaborador. |
| `is_active` | `boolean` (Default: true) | Estado de actividad del colaborador en la organización. | Permite desactivar empleados sin borrar su historial de horas trabajadas. |
| `created_at` | `timestamp` | Fecha de ingreso a la empresa. | Historial laboral. |
| `updated_at` | `timestamp` | Fecha de actualización del registro. | Auditoría. |

### Relationships
*   Pertenece a `tenants` (FK `tenant_id` $\rightarrow$ `tenants.id` con `onDelete: "cascade"`).
*   Pertenece a `users` (FK `user_id` $\rightarrow$ `users.id` con `onDelete: "cascade"`).
*   Pertenece a `roles` (FK `role_id` $\rightarrow$ `roles.id` con `onDelete: "restrict"`).

### Business Rules
*   Un usuario solo puede estar asignado una vez en cada tenant (Unique compound constraint `(tenant_id, user_id)`).
*   No se puede borrar físicamente una fila de membresía si tiene registros de horas vinculados (para mantener consistencia de reportes). En su lugar se cambia `is_active` a falso.

### Indexes
*   Compound Unique `tenant_members_tenant_id_user_id_key` sobre `(tenant_id, user_id)`. Enforce de unicidad del miembro.
*   `tenant_members_user_id_idx` sobre `user_id` (B-Tree): Requerido para buscar de forma veloz todas las membresías a las que pertenece una persona que inicia sesión.
*   `tenant_members_role_id_idx` sobre `role_id` (B-Tree): Optimiza consultas administrativas para listar empleados por rol.
