# Restricciones y Reglas de Integridad de la Base de Datos

Este documento detalla todas las restricciones físicas (constraints), reglas de integridad referencial y validaciones lógicas a nivel de base de datos implementadas en el proyecto de Registro de Horas (FabriS).

---

## 1. Claves Primarias (Primary Keys)

Todas las tablas cuentan de forma obligatoria con una Clave Primaria que asegura la unicidad física de cada registro:

*   **Tipado de Claves Primarias:**
    *   **Text (Strings criptográficos):** Usado en `users`, `sessions`, `accounts` y `verifications` para garantizar compatibilidad con los tokens generados por Better Auth en formato base64/hexadecimal.
    *   **UUID v4 (ID de 128 bits):** Usado en `tenants`, `roles` y `tenant_members` mediante la función nativa `gen_random_uuid()` de PostgreSQL. Previene la enumeración externa y optimiza las uniones de base de datos.

---

## 2. Claves Foráneas (Foreign Keys) y Comportamientos en Cascada

Las relaciones relacionales se aseguran físicamente mediante restricciones de claves foráneas con comportamientos explícitos ante borrados (`onDelete`):

| Tabla Origen | Columna FK | Tabla Destino | onDelete | Justificación Comercial |
| :--- | :--- | :--- | :--- | :--- |
| `sessions` | `user_id` | `users` | `cascade` | Si un usuario solicita borrar su cuenta o es purgado del sistema, todas sus sesiones activas de navegador deben caducar de inmediato. |
| `accounts` | `user_id` | `users` | `cascade` | Las credenciales o enlaces OAuth están vinculados al perfil del usuario global. Al borrar al usuario, se purgan sus accesos físicos. |
| `roles` | `tenant_id` | `tenants` | `cascade` | Si una empresa cliente se da de baja del servicio SaaS, se eliminan todos sus roles definidos. |
| `tenant_members` | `tenant_id` | `tenants` | `cascade` | Al eliminar la organización, todas las membresías vinculadas a esa empresa se cancelan automáticamente. |
| `tenant_members` | `user_id` | `users` | `cascade` | Si un usuario es eliminado de la plataforma central, se eliminan todas sus asignaciones en las empresas. |
| `tenant_members` | `role_id` | `roles` | **`restrict`** | **Restricción de Seguridad:** Bloquea la eliminación del rol si algún empleado de la organización tiene asignado ese puesto activo en `tenant_members`. Evita discrepancias de acceso. |

---

## 3. Restricciones de Unicidad (Unique Constraints)

Para evitar la duplicación de datos lógicos, se definen restricciones únicas a nivel de índice de base de datos:

### Restricción Única Simple
*   `users.email`: Asegura que no se puedan registrar dos usuarios con la misma cuenta de correo en la plataforma global.
*   `tenants.slug`: Garantiza que el segmento de URL para enrutamiento del Dashboard (ej. `mi-empresa`) apunte de forma unívoca a una sola organización.

### Restricción Única Compuesta (Compound Unique)
*   **`roles_tenant_id_code_key` sobre `(tenant_id, code)`:**
    *   *Propósito:* En [role-schema.ts](/src/db/schema/role-schema.ts#L34), impide que una organización cree dos roles con el mismo identificador de código (ej: dos roles con código "supervisor"). Sin embargo, permite que organizaciones distintas tengan sus propios roles definidos con el mismo código.
*   **`tenant_members_tenant_id_user_id_key` sobre `(tenant_id, user_id)`:**
    *   *Propósito:* En [tenant-member-schema.ts](/src/db/schema/tenant-member-schema.ts#L38), impide que una persona física tenga duplicidad de membresías activas dentro de una misma organización (ej: registrar dos veces a Juan dentro de "Consultora X").

---

## 4. Restricciones de Comprobación (Check Constraints) y Enums

*   **Estados de Tenants (`tenants.status`):** Campo mapeado a un enumerado nativo PostgreSQL `tenant_status` (`pending`, `active`, `suspended`, `inactive`). El motor de base de datos rechaza cualquier valor fuera de este conjunto estático en sentencias INSERT/UPDATE.
*   **Códigos de Rol (`roles.code`):** Validado mediante Zod y TypeScript sobre los códigos fijos iniciales (`administrator`, `supervisor`, `employee`). Al ser una columna de tipo `varchar` física, habilita la creación futura de roles dinámicos personalizados sin requerir migraciones estructurales de base de datos.

---

## 5. Estrategia de Soft Delete (Eliminación Lógica)

Para mantener la integridad de los reportes históricos y la facturación, **no eliminamos físicamente las membresías de los colaboradores** de la tabla `tenant_members`.

*   **Columna `is_active`:** Mapeada en [tenant-member-schema.ts](/src/db/schema/tenant-member-schema.ts#L27). Cuando un colaborador deja la empresa, su estado se cambia a `is_active = false`.
*   **Preservación de Datos:** Esto mantiene intactos los reportes históricos de sus registros de horas trabajadas.
*   **Regla en Consultas:** Las búsquedas de autenticación y de flujo diario deben filtrar siempre por `is_active = true` (como en [MemberRepository.findContext](/src/lib/repositories/member.repository.ts#L36)), a menos que se trate de pantallas de reportes históricos o auditorías.

---

## 6. Validaciones Lógicas de Negocio Enforzadas fuera de SQL

Ciertas validaciones de negocio complejas no pueden resolverse de forma eficiente en constraints físicas de base de datos, por lo que son orquestadas en la capa de Servicios y Server Actions:

*   **Verificación previa de usuario existente ([auth.service.ts](/src/features/auth/services/auth.service.ts#L19-L25)):**
    *   Se consulta la existencia del email a través de la capa del repositorio antes de iniciar la creación del usuario en Better Auth. Esto optimiza el flujo de retroalimentación al cliente de forma limpia en un solo paso.
*   **Validación de Confirmación de Contraseña ([auth.schema.ts](/src/features/auth/schemas/auth.schema.ts#L19-L22)):**
    *   La validación de igualdad entre la contraseña y su confirmación se procesa en el cliente y servidor mediante el schema de validación de Zod con la función `.refine()`, impidiendo que datos erróneos viajen a la base de datos.
*   **Prevención de Enumeración de Usuarios ([auth.service.ts](/src/features/auth/services/auth.service.ts#L110-L118)):**
    *   En las solicitudes de restablecimiento de contraseña, el servicio devuelve un mensaje de éxito genérico, independientemente de si el correo existe o no en la base de datos, evitando que un atacante descubra qué correos están registrados.

---

## 7. Recomendaciones para Restricciones en Futuras Migraciones

Para el desarrollo de los siguientes sprints (sprints 2 a 5), se deben implementar las siguientes restricciones lógicas físicas:

*   **Límite de Horas Diarias:** Un registro de horas diario (Timesheets) no debe poder superar las 24 horas lógicas. Requiere un CHECK constraint sobre la duración.
*   **Coherencia de Tenant en Proyectos:** La clave foránea del proyecto (`project_id`) en los registros de tiempos debe validar físicamente que el proyecto pertenezca al mismo `tenant_id` que el del empleado que carga las horas. Se implementará un compound FK o validaciones estrictas en repositorios.
