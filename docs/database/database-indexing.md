# Estrategia de Indexación y Rendimiento de la Base de Datos

Este documento detalla la configuración de índices físicos implementados en la base de datos del proyecto de Registro de Horas (FabriS), su justificación técnica de rendimiento, y los índices adicionales recomendados para optimizar futuras consultas a gran escala.

---

## 1. Índices Actuales y Justificación Técnica

Actualmente, el esquema físico de base de datos implementa los siguientes índices (mapeados mediante Drizzle ORM):

### Tabla: `sessions`
*   **Índice:** `sessions_userId_idx` sobre `user_id` (B-Tree).
    *   *Mapeado en:* [auth-schema.ts](/src/db/schema/auth-schema.ts#L33).
    *   *Justificación:* Cuando un usuario navega por la plataforma, Better Auth valida constantemente sus sesiones activas consultando la IP y expiración asociadas a su `user_id`. Al tener un índice B-Tree, PostgreSQL reduce el tiempo de búsqueda a costo $O(\log N)$ en lugar de realizar un escaneo secuencial completo (Sequential Scan) de la tabla.

### Tabla: `accounts`
*   **Índice:** `accounts_userId_idx` sobre `user_id` (B-Tree).
    *   *Mapeado en:* [auth-schema.ts](/src/db/schema/auth-schema.ts#L57).
    *   *Justificación:* Acelera la búsqueda de contraseñas u OAuth tokens asociados al usuario durante el inicio de sesión.

### Tabla: `verifications`
*   **Índice:** `verifications_identifier_idx` sobre `identifier` (B-Tree).
    *   *Mapeado en:* [auth-schema.ts](/src/db/schema/auth-schema.ts#L73).
    *   *Justificación:* Optimiza la búsqueda de tokens temporales de restablecimiento o activación por correo del usuario.

### Tabla: `roles`
*   **Índice único compuesto:** `roles_tenant_id_code_key` sobre `(tenant_id, code)`.
    *   *Mapeado en:* [role-schema.ts](/src/db/schema/role-schema.ts#L34).
    *   *Justificación:* Además de asegurar que no se repitan códigos de rol en una misma empresa, este índice compuesto sirve para buscar roles directamente por el ID del tenant (ya que `tenant_id` es la columna principal / líder en la composición del índice). **Omitimos intencionalmente crear un índice individual sobre `tenant_id`** para evitar redundancia física de almacenamiento y penalizaciones de escritura (write overhead).

### Tabla: `tenant_members`
*   **Índice compuesto único:** `tenant_members_tenant_id_user_id_key` sobre `(tenant_id, user_id)`.
    *   *Mapeado en:* [tenant-member-schema.ts](/src/db/schema/tenant-member-schema.ts#L38).
    *   *Justificación:* Asegura membresías únicas y optimiza las búsquedas de miembros en un tenant específico.
*   **Índice:** `tenant_members_user_id_idx` sobre `user_id` (B-Tree).
    *   *Mapeado en:* [tenant-member-schema.ts](/src/db/schema/tenant-member-schema.ts#L41).
    *   *Justificación:* **Indispensable.** Como `user_id` es la segunda columna de la restricción compuesta única `(tenant_id, user_id)`, PostgreSQL no puede utilizar ese índice compuesto para búsquedas que contengan solo la cláusula `WHERE user_id = ?`. Este índice dedicado acelera la resolución de membresías activas al iniciar sesión de forma instantánea.
*   **Índice:** `tenant_members_role_id_idx` sobre `role_id` (B-Tree).
    *   *Mapeado en:* [tenant-member-schema.ts](/src/db/schema/tenant-member-schema.ts#L43).
    *   *Justificación:* Optimiza las consultas administrativas que filtran o agrupan la nómina de colaboradores por su rol.

---

## 2. Patrones de Consulta Esperados y Optimizaciones

A continuación, se describen los flujos de consulta clave y cómo interactúan con los índices:

### Patrón: Inicio de Sesión (Login)
*   **Operación:** Buscar usuario por correo y validar cuenta.
*   **Indices Clave:** Índice único implícito sobre `users.email`.
*   **Rendimiento:** Escaneo indexado (Index Scan) que devuelve el registro en microsegundos.

### Patrón: Resolución de Sesión del Dashboard
*   **Operación:** Recuperar la sesión en `sessions` por token, el usuario por `userId`, y su membresía activa en `tenant_members` uniendo `tenants` y `roles`.
*   **Indices Clave:** `sessions.token` (UK), `users.id` (PK), `tenant_members_user_id_idx` y `roles.id` (PK).
*   **Rendimiento:** PostgreSQL utiliza Nested Loop Index Joins, resolviendo el contexto consolidado de forma lineal y rápida.

---

## 3. Índices Recomendados para Futuros Sprints

A medida que el volumen de datos crezca en los sprints 2 al 6, se recomienda crear los siguientes índices físicos mediante migraciones aditivas:

### Contexto: Proyectos (Sprint 3)
*   **Índice compuesto recomendado:** sobre `(tenant_id, client_id)`.
    *   *Razón:* Optimiza la visualización de la lista de proyectos organizados por cliente dentro del Dashboard corporativo de la organización.

### Contexto: Registro de Horas - Timesheets (Sprint 4)
*   **Índice compuesto recomendado:** sobre `(member_id, date)`.
    *   *Razón:* Los colaboradores cargan y visualizan constantemente sus horas en rangos mensuales o semanales (ej: "Mis horas de esta semana"). Un índice B-Tree compuesto en `(member_id, date)` acelera la visualización de su planilla personal.
*   **Índice compuesto recomendado:** sobre `(project_id, date)`.
    *   *Razón:* Acelera el cálculo del consumo de presupuesto de tiempo del proyecto de manera continua.

### Contexto: Facturación e Informes - Billing & Reports (Sprint 5 y 6)
*   **Índice parcial recomendado:** sobre `tenant_members.role_id` donde `is_active = true`.
    *   *Razón:* Reduce el tamaño físico del índice al excluir colaboradores que ya no pertenecen a la empresa, optimizando los reportes de nómina activa.
*   **Índice compuesto sobre registros aprobados:** en la tabla de horas sobre `(tenant_id, is_approved, date)`.
    *   *Razón:* Los reportes de facturación mensuales consultan únicamente las horas que ya están marcadas como aprobadas (`is_approved = true`) dentro de un periodo. Este índice compuesto evita leer horas pendientes de revisión, acelerando la generación de reportes y facturas.
