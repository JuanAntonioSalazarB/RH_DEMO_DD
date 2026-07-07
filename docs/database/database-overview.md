# Arquitectura de Datos y Visión General de la Base de Datos

Este documento describe la filosofía de diseño, la estructura tecnológica y la organización lógica de la base de datos para el proyecto de Registro de Horas (FabriS).

---

## 1. Filosofía General de la Base de Datos

El diseño de la base de datos se rige por los principios de **consistencia relacional, tipado fuerte y aislamiento de contextos**. Buscamos que la base de datos sea la última línea de defensa para la integridad de los datos, utilizando restricciones físicas, claves foráneas y restricciones de unicidad compuestas en lugar de confiar únicamente en la validación a nivel de aplicación.

### ¿Por qué PostgreSQL?
PostgreSQL es la base de datos elegida para este proyecto por las siguientes razones:
1.  **Integridad Relacional Avanzada:** Soporte completo para transacciones ACID, claves foráneas en cascada y restricciones complejas.
2.  **Rendimiento y Escalabilidad:** Motor de indexación sofisticado (B-Tree, GIN, índices parciales y compuestos) que permite optimizar consultas multitenant.
3.  **Tipos de Datos Nativos:** Soporte para UUIDs de 128 bits eficientes y enums nativos (`pgEnum`), asegurando validaciones y almacenamiento óptimo.
4.  **Escalabilidad SaaS:** Soporte nativo para seguridad a nivel de fila (Row Level Security - RLS) y particionamiento de tablas, lo que facilitará la separación física de datos por tenant en fases futuras si el volumen de transacciones lo requiere.

### ¿Por qué Drizzle ORM?
Drizzle ORM ([db/index.ts](/src/db/index.ts)) actúa como una capa de mapeo SQL tipada y ultra-delgada:
*   **Source of Truth Única:** Los esquemas físicos se definen en código TypeScript y se autogeneran archivos SQL migratorios sin desvincular el diseño conceptual de la implementación física.
*   **Cero Latencia Agregada:** Al no requerir un motor de consultas compilado en Rust/C++ intermedio (como Prisma), la velocidad de ejecución es idéntica a SQL nativo.
*   **Type-safety Estricto:** Evita discrepancias entre el tipo de datos devuelto por la base de datos y lo esperado por el compilador de TypeScript.

### ¿Por qué UUIDs?
Con excepción de las tablas de Better Auth (que requieren tipos `text` para mantener compatibilidad universal), todas las entidades comerciales (`tenants`, `roles`, `tenant_members`) usan identificadores UUID v4 (`defaultRandom()` mapeado a `gen_random_uuid()` de Postgres). Esto nos proporciona:
*   **Seguridad por Ofuscación:** Evita ataques de enumeración de IDs en las URLs (ej. `app.com/tenants/1` vs `app.com/tenants/3f5a-4e2b...`).
*   **Generación Descentralizada:** Permite a los clientes o servicios del servidor generar IDs válidos sin necesidad de consultar el último valor secuencial a la base de datos, evitando bloqueos transaccionales.
*   **Facilidad de Fusión:** Si se requiere unificar o migrar bases de datos en el futuro, no habrá colisiones de claves primarias.

---

## 2. Coexistencia de Better Auth y Negocio

Las tablas generadas por Better Auth (`users`, `sessions`, `accounts`, `verifications`) coexisten en el mismo clúster físico y base de datos relacional que las tablas de negocio (`tenants`, `roles`, `tenant_members`).

Esto simplifica el desarrollo al:
1.  **Habilitar Joins Relacionales Directos:** Podemos obtener el perfil del usuario, su membresía y su rol en una única consulta SQL optimizada con JOINs físicos (ej. [MemberRepository.findContext](/src/lib/repositories/member.repository.ts#L23-L39)), reduciendo la latencia de red a cero.
2.  **Mantener Integridad Referencial:** La eliminación de un usuario en cascada borra de inmediato sus membresías y tokens relacionados.
3.  **Facilidad de Respaldo:** Un solo backup snapshot consolidado garantiza que la base de datos siempre esté consistente en el tiempo.

---

## 3. Separación de Contextos y Arquitectura Multi-Tenant

El sistema implementa un modelo **SaaS Multi-Tenant de Base de Datos Compartida con Esquema Compartido** (Shared Database, Shared Schema). La segregación se realiza mediante una tabla intermedia y un contexto lógico.

### El Rol Central de `TenantMember`
El usuario autenticado (`users`) no tiene acceso a datos de negocio de forma directa. Toda la lógica del sistema gira en torno a su membresía activa en la tabla [tenant_members](/src/db/schema/tenant-member-schema.ts):

*   **Identidad Comercial Unificada:** Un usuario puede estar registrado globalmente en la plataforma, pero para realizar cualquier acción debe actuar en representación de una organización ([tenants](/src/db/schema/tenant-schema.ts)). La tabla `tenant_members` actúa como el **Aggregate Root (Raíz de Agregado)** para la identidad de negocio del usuario.
*   **Asociación de Roles:** En lugar de asignar un rol directamente a la tabla `users`, el rol se asocia a `tenant_members`. Esto permite que un usuario sea "administrador" en el Tenant A pero "empleado" en el Tenant B, resolviendo limpiamente los permisos multitenant.
*   **Toma de Decisiones:** Los registros de horas (timesheets), presupuestos, clientes y proyectos están vinculados a la membresía del tenant, no al ID del usuario global.

### ¿Por qué los Roles pertenecen al Tenant?
En [role-schema.ts](/src/db/schema/role-schema.ts), la tabla `roles` tiene una clave foránea hacia `tenants.id`. 
*   **Independencia Organizacional:** Aunque inicialmente proveemos roles globales (administrador, supervisor, empleado), en sprints avanzados cada organización podrá definir sus propios roles personalizados y cambiar sus nombres o descripciones sin afectar la lógica del resto de clientes.

---

## 4. Diagrama de Entidad-Relación (ERD)

```mermaid
erDiagram
  users {
    text id PK
    text name
    text email UK
    boolean email_verified
    text image
    timestamp created_at
    timestamp updated_at
  }
  sessions {
    text id PK
    timestamp expires_at
    text token UK
    timestamp created_at
    timestamp updated_at
    text ip_address
    text user_agent
    text user_id FK
  }
  accounts {
    text id PK
    text account_id
    text provider_id
    text user_id FK
    text access_token
    text refresh_token
    text id_token
    timestamp access_token_expires_at
    timestamp refresh_token_expires_at
    text scope
    text password
    timestamp created_at
    timestamp updated_at
  }
  verifications {
    text id PK
    text identifier
    text value
    timestamp expires_at
    timestamp created_at
    timestamp updated_at
  }
  tenants {
    uuid id PK
    text name
    varchar slug UK
    text logo_url
    tenant_status status
    timestamp created_at
    timestamp updated_at
  }
  roles {
    uuid id PK
    uuid tenant_id FK
    varchar code
    text name
    text description
    boolean is_system
    timestamp created_at
    timestamp updated_at
  }
  tenant_members {
    uuid id PK
    uuid tenant_id FK
    text user_id FK
    uuid role_id FK
    boolean is_active
    timestamp created_at
    timestamp updated_at
  }

  users ||--o{ sessions : "has (onDelete: cascade)"
  users ||--o{ accounts : "has (onDelete: cascade)"
  tenants ||--o{ roles : "defines (onDelete: cascade)"
  tenants ||--o{ tenant_members : "contains (onDelete: cascade)"
  users ||--o{ tenant_members : "belongs (onDelete: cascade)"
  roles ||--o{ tenant_members : "assigned_to (onDelete: restrict)"
```

---

## 5. Explicación de Contextos Delimitados (Bounded Contexts)

La base de datos se estructura en contextos lógicos claros para mantener la cohesión del dominio:

### Contexto de Autenticación (Authentication)
*   **Tablas:** `users`, `sessions`, `accounts`, `verifications`.
*   **Responsabilidad:** Validar credenciales, almacenar tokens de recuperación, registrar inicios de sesión e identificar de forma única a los individuos en el sistema.

### Contexto de Organización (Organization & Tenancy)
*   **Tablas:** `tenants`, `tenant_members`, `roles`.
*   **Responsabilidad:** Mantener la separación de datos entre empresas clientes. Define la membresía, el estado de actividad de los usuarios y asigna los niveles de acceso de seguridad mediante el rol del miembro.

### Contexto de Proyectos (Projects) - *Planificado Sprint 3*
*   **Propósito:** Definirá los proyectos de trabajo por cliente y la asignación de colaboradores. Estará vinculado directamente a `tenants` y sus integrantes a `tenant_members`.

### Contexto de Registro de Horas (Timesheets) - *Planificado Sprint 4*
*   **Propósito:** Almacenará los registros diarios de horas de los colaboradores. Relacionará un `tenant_member` con una actividad, proyecto y rango temporal.

### Contexto de Facturación (Billing) - *Planificado Sprint 5*
*   **Propósito:** Almacenará tarifas de facturación por rol, presupuestos de proyectos y lotes de cobro mensuales. Se desacoplará lógicamente para permitir que el cobro no bloquee el registro de tiempos diario.

### Contexto de Auditoría (Audit & History) - *Planificado Sprint 6+*
*   **Propósito:** Registrará logs detallados de acciones del sistema y cambios históricos en tarifas e información de usuarios con fines regulatorios o de control de cambios.
