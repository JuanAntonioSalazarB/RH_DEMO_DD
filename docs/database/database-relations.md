# Relaciones y Flujos de Datos en la Base de Datos

Este documento detalla todas las relaciones físicas y lógicas declaradas en la base de datos de Registro de Horas (FabriS), su cardinalidad, sus reglas de integridad y el significado comercial de cada vínculo.

---

## Relación 1: Usuarios y Sesiones (users $\rightarrow$ sessions)

```mermaid
erDiagram
  users ||--o{ sessions : "has (1:N)"
```

*   **Propósito:** Rastrear los inicios de sesión activos del usuario desde múltiples dispositivos o navegadores independientes.
*   **Cardinalidad:** Uno a muchos (1:N). Un usuario puede tener cero o múltiples sesiones abiertas; una sesión pertenece obligatoriamente a un único usuario.
*   **Comportamiento de Integridad:** Eliminación en cascada (`onDelete: "cascade"`). Si un usuario es eliminado de la base de datos, todas sus sesiones de autenticación se eliminan automáticamente para revocar accesos.
*   **Ejemplo de Uso:** Al iniciar sesión en el navegador móvil y la computadora de escritorio simultáneamente, se crean dos registros en la tabla `sessions` apuntando al mismo `user_id` de la tabla `users`.

---

## Relación 2: Usuarios y Cuentas (users $\rightarrow$ accounts)

```mermaid
erDiagram
  users ||--o{ accounts : "has (1:N)"
```

*   **Propósito:** Gestionar los métodos de autenticación del usuario (contraseña cifrada local y/o botones de inicio de sesión con proveedores OAuth).
*   **Cardinalidad:** Uno a muchos (1:N). Un usuario puede iniciar sesión mediante múltiples métodos enlazados a su correo único.
*   **Comportamiento de Integridad:** Eliminación en cascada (`onDelete: "cascade"`). Si el usuario es borrado, se destruyen todas sus credenciales de acceso físicas.
*   **Ejemplo de Uso:** Un usuario puede registrarse inicialmente con e-mail y contraseña (creando un registro con `provider_id = "credential"`), y más tarde asociar su perfil con su cuenta de Google (creando un segundo registro con `provider_id = "google"`). Ambos registros comparten el mismo `user_id`.

---

## Relación 3: Tenants y Roles (tenants $\rightarrow$ roles)

```mermaid
erDiagram
  tenants ||--o{ roles : "defines (1:N)"
```

*   **Propósito:** Definir los perfiles de acceso autorizados que existen dentro de la organización.
*   **Cardinalidad:** Uno a muchos (1:N). Una empresa (tenant) puede definir múltiples roles; un rol pertenece obligatoriamente a una organización dueña.
*   **Comportamiento de Integridad:** Eliminación en cascada (`onDelete: "cascade"`). Si un tenant se borra del sistema (ej. baja definitiva del servicio SaaS), todos los roles definidos para esa organización se eliminan.
*   **Ejemplo de Uso:** El Tenant "Construcciones S.A." crea un rol personalizado de "Operador de Grúa" en su base de datos. El rol queda configurado con el `tenant_id` de "Construcciones S.A.", impidiendo que sea visualizado o utilizado por el Tenant "Consultores Asociados".

---

## Relación 4: Usuarios y Membresías (users $\rightarrow$ tenant_members)

```mermaid
erDiagram
  users ||--o{ tenant_members : "belongs (1:N)"
```

*   **Propósito:** Asociar un perfil de persona física a sus puestos u organizaciones de trabajo.
*   **Cardinalidad:** Uno a muchos (1:N). Un usuario global puede pertenecer a múltiples empresas clientes; un registro de membresía pertenece a un único usuario físico.
*   **Comportamiento de Integridad:** Eliminación en cascada (`onDelete: "cascade"`). Si un perfil de usuario es eliminado físicamente de la plataforma global, se purgan de inmediato sus membresías corporativas.
*   **Ejemplo de Uso:** Un consultor independiente (Usuario: Carlos) da servicio a "Empresa A" y a "Empresa B". En la base de datos de Carlos existirá un único registro de `users.id`, pero tendrá dos filas en `tenant_members` con distintos valores de `tenant_id`.

---

## Relación 5: Tenants y Membresías (tenants $\rightarrow$ tenant_members)

```mermaid
erDiagram
  tenants ||--o{ tenant_members : "contains (1:N)"
```

*   **Propósito:** Mantener la nómina de colaboradores que pertenecen a la empresa.
*   **Cardinalidad:** Uno a muchos (1:N). Un tenant contiene a múltiples colaboradores; cada membresía está anclada a un único tenant dueño.
*   **Comportamiento de Integridad:** Eliminación en cascada (`onDelete: "cascade"`). Si un tenant se elimina físicamente, se purgan todas sus asignaciones de empleados.
*   **Ejemplo de Uso:** Al listar los empleados de la organización "SoftSolutions" desde el Dashboard corporativo, la base de datos ejecuta un filtro relacional consultando todas las filas de `tenant_members` donde `tenant_id` coincide con el ID de "SoftSolutions".

---

## Relación 6: Roles y Membresías (roles $\rightarrow$ tenant_members)

```mermaid
erDiagram
  roles ||--o{ tenant_members : "assigned_to (1:N)"
```

*   **Propósito:** Otorgar privilegios del rol a la membresía del colaborador.
*   **Cardinalidad:** Uno a muchos (1:N). Un rol puede ser asignado a múltiples miembros del tenant; un miembro tiene asociado exactamente un único rol dentro de esa organización.
*   **Comportamiento de Integridad:** **Restricción de Eliminación (`onDelete: "restrict"`)**. Esta es una regla de seguridad crítica: la base de datos bloquea e impide eliminar físicamente un rol de la tabla `roles` si existe al menos un miembro en `tenant_members` utilizándolo.
*   **Ejemplo de Uso:** Si el administrador del Tenant intenta eliminar el rol de "Supervisor de Campo", PostgreSQL rechazará la transacción y arrojará un error si todavía hay un empleado en la empresa asignado a ese puesto. El administrador deberá primero reasignar a dichos colaboradores a otro rol antes de poder proceder.

---

## Flujo de Datos para Contexto de Sesión (Join Relacional de 3 Tablas)

El siguiente diagrama detalla cómo se recupera el contexto comercial unificado del colaborador en una única consulta join relacional usando Drizzle ORM sobre `tenant_members`, `tenants` y `roles` (ej. [MemberRepository.findContext](/src/lib/repositories/member.repository.ts#L23-L39)):

```mermaid
flowchart TD
  UserId[userId del Usuario] --> TM[tenant_members Table]
  TM -->|innerJoin tenantId == tenants.id| Tenant[tenants Table]
  TM -->|innerJoin roleId == roles.id| Role[roles Table]
  TM -->|orderBy is_active DESC| Limit[limit 1]
  Limit --> ContextDto[UserContextDto Consolidado]
```
Esto permite resolver la autorización y personalización visual del Dashboard de forma instantánea al iniciar el flujo de ejecución en el servidor.
