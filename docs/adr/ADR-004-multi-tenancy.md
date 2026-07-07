# ADR-004: Modelo SaaS Multi-Tenant (Multi-Tenancy)

# Context
El sistema está diseñado para venderse como software como servicio (SaaS). Múltiples empresas independientes (tenants) registrarán sus horas de trabajo, proyectos e información confidencial de personal en la misma plataforma.

# Problem
El aislamiento total de datos es el requerimiento de seguridad más crítico. Una fuga de información entre clientes (tenants) destruiría la credibilidad del negocio. Sin embargo, aprovisionar bases de datos físicas independientes para cada cliente (aislamiento a nivel de hardware/base de datos) incrementa drásticamente los costos de infraestructura, dificulta la agregación global de estadísticas y complica la ejecución de migraciones de esquemas.

# Decision
Implementar un modelo de **Multi-Tenancy lógico basado en Aislamiento por Fila (Shared Database, Shared Schema)**.
*   Los datos del cliente se segregan a nivel lógico en las tablas relacionales.
*   La tabla [tenants](/src/db/schema/tenant-schema.ts) representa a la organización.
*   La tabla relacional [tenant_members](/src/db/schema/tenant-member-schema.ts) asocia a un usuario (`users`) a un tenant con un rol específico (`roles`).
*   Toda consulta que acceda o modifique información de la organización debe pasar por filtros estrictos basados en el ID del tenant asociado al usuario.
*   Se implementa [MemberRepository.findContext](/src/lib/repositories/member.repository.ts#L23-L39) para recuperar en un único query optimizado con joins relacionales el contexto completo de membresía activa, asegurando que la aplicación siempre opere sobre un ámbito (scope) bien definido.
*   Se fuerza la restricción de que el ID de usuario (`userId`) en la tabla de miembros sea de tipo `text` para alinearse con el identificador generado por Better Auth, evitando errores de mismatch de tipos.

# Consequences
*   **Eficiencia de Costos:** Se utiliza un único clúster de base de datos PostgreSQL, maximizando el uso de recursos computacionales.
*   **Gestión Sencilla:** Las migraciones de esquemas se ejecutan una sola vez para todos los clientes del sistema.
*   **Soporte Multi-Org:** La estructura relacional permite que, en el futuro, un mismo usuario pertenezca a múltiples organizaciones independientes, cambiando de contexto de trabajo mediante la tabla de membresías.
*   *Desventaja:* Requiere programar con extrema precaución para garantizar que todas las consultas SQL filtren siempre por `tenant_id`.

# Alternatives Considered
*   *Base de Datos por Tenant:* Aprovisionar un clúster físico o base de datos lógica por cliente. Rechazado por costos operativos prohibitivos en fase inicial.
*   *Esquemas lógicos PostgreSQL separados:* Crear un esquema `schema_<tenant_id>` en la misma base de datos. Rechazado porque dificulta la actualización dinámica con Drizzle Kit y complica las consultas globales.

# Future Impact
*   Permite implementar Row Level Security (RLS) nativo de PostgreSQL en sprints avanzados si se desea añadir una capa adicional de protección a nivel de motor de base de datos sin cambiar el esquema de datos.
