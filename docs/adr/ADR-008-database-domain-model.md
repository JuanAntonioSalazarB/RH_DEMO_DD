# ADR-008: Modelo de Dominio de Base de Datos y Persistencia

# Context
La base de datos relacional PostgreSQL del sistema de Registro de Horas (FabriS) debe estructurarse para soportar de manera consistente e íntegra tanto la autenticación multi-proveedor (Better Auth) como un modelo comercial SaaS multitenant con roles específicos por organización, proyección a auditorías inmutables, resguardo histórico de tarifas de facturación y escalabilidad a futuro.

# Problem
Diseñar un modelo relacional mal desacoplado (por ejemplo, asociando roles y facturación de forma plana en la tabla global de usuarios) impide que un colaborador pertenezca a múltiples empresas con diferentes perfiles de permisos. Asimismo, la volatilidad de datos maestros como las tarifas horarias (`hourly_rate`) puede invalidar estados de facturación pasados si se modifican directamente sobre el empleado sin un resguardo histórico. Por último, acoplar la facturación diaria con los cierres contables incrementaría la complejidad y latencia de inserción en consultas rutinarias.

# Decision
Adoptar un modelo relacional segregado en contextos de dominio delimitados con las siguientes especificaciones estructurales:
1.  **Desacoplamiento de Autenticación y Negocio:** La tabla central de identidad `users` es de uso exclusivo del motor Better Auth para el control de accesos y credenciales.
2.  **`TenantMember` como la Raíz del Agregado (Aggregate Root) del Dominio:** El usuario no interactúa en el negocio como un ente plano; lo hace a través de su membresía en [tenant_members](/src/db/schema/tenant-member-schema.ts). Todas las transacciones de negocio (proyectos, horas, reportes) se asocian a la membresía del miembro y a la organización ([tenants](/src/db/schema/tenant-schema.ts)).
3.  **Segregación de Roles por Tenant:** La tabla [roles](/src/db/schema/role-schema.ts) contiene una clave foránea física hacia `tenants.id`, lo que habilita la futura creación de roles dinámicos específicos por empresa cliente.
4.  **Uso de Tablas Históricas (SCD Tipo 2):** Los datos mutables con impacto retroactivo (tales como tarifas de facturación) se guardarán en una tabla de histórico de tarifas con periodos de vigencia (`valid_from` / `valid_to`), aislando los cambios de costo del empleado de los cobros ya calculados.
5.  **Tablas de Auditoría Inmutables:** Los registros de cambios de estado críticos se persistirán en una tabla de logs de auditoría estructurada con `jsonb` de Postgres para auditorías de seguridad e historiales.
6.  **Independencia del Dominio de Facturación (Billing):** Las facturas y lotes contables de cobro (`billing_batches`) viven en un dominio propio separado lógicamente. Los registros de horas se enlazan mediante claves anulables (`billing_batch_id`), de forma que las modificaciones al flujo contable no afecten ni bloqueen la carga y registro de horas diario.

# Consequences
*   **Aislamiento y Consistencia Histórica:** Se garantiza la consistencia financiera en reportes. Las tarifas pasadas quedan protegidas ante cambios presentes de sueldos o costos.
*   **Flexibilidad SaaS:** El sistema permite de forma nativa que un mismo usuario pertenezca a múltiples clientes con distintos niveles de permisos y configuraciones horarias.
*   **Alta Performance:** Las operaciones comunes de inserción de horas diarias (`time_entries`) permanecen livianas y no requieren complejas comprobaciones o bloqueos de tablas contables complejas.
*   *Desventaja:* El uso de DTOs intermedios y consultas de joins múltiples añaden una ligera complejidad conceptual en la capa de repositorios de la aplicación.

# Alternatives Considered
*   *Asignación de Roles Directa en Users:* Descartada porque impediría que un usuario pertenezca a varios tenants con roles distintos (ej. Administrador en una org, pero Colaborador en otra).
*   *Guardado de Tarifas Planas en TenantMembers:* Descartado debido a que los cambios de tarifa horaria sobreescribirían de forma retroactiva las horas facturadas el mes anterior, corrompiendo la consistencia fiscal.

# Future Impact
*   Prepara el camino para que futuros desarrollos implementen de forma sencilla políticas de Row Level Security (RLS) nativas de PostgreSQL, garantizando la seguridad de datos por diseño a nivel de base de datos física.
*   Habilita la futura migración de datos hacia esquemas particionados por organización (`tenant_id`) en caso de crecimiento exponencial de transacciones en la plataforma.
