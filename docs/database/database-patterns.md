# Patrones de Diseño de Base de Datos y Repositorios

Este documento detalla los patrones arquitectónicos y de acceso a datos implementados en el proyecto de Registro de Horas (FabriS), justificando la selección de cada patrón para el cumplimiento de las metas de mantenibilidad y escalabilidad del negocio.

---

## 1. Patrón Repositorio (Repository Pattern)

### Mapeo en el Código
Implementado en clases dedicadas como [MemberRepository](/src/lib/repositories/member.repository.ts) y [UserRepository](/src/lib/repositories/user.repository.ts), las cuales implementan contratos tipados (`IMemberRepository`, `IUserRepository`).

### ¿Por qué se eligió?
*   **Desacoplamiento Tecnológico:** La capa de negocio (los servicios) no sabe que estamos usando Drizzle ORM o PostgreSQL. Interactúa exclusivamente con métodos del repositorio.
*   **Facilidad de Testeo:** Habilita el mocking de la capa de acceso a datos mediante inyección de dependencias (Dependency Inversion), permitiendo probar la lógica de negocio sin realizar conexiones físicas a bases de datos en los entornos de prueba.
*   **Centralización de Consultas:** Evita la dispersión de código SQL u ORM en componentes de UI o Server Actions. Si una consulta de base de datos requiere optimizarse, solo se modifica el archivo del repositorio correspondiente.

---

## 2. Patrón Objeto de Transferencia de Datos (DTO)

### Mapeo en el Código
Definido en la interfaz [UserContextDto](/src/lib/auth/user-context.dto.ts) y mapeado a través de la función pura `mapToUserContextDto`.

### ¿Por qué se eligió?
*   **Seguridad y Privacidad:** Evita exponer campos sensibles de la base de datos (tales como contraseñas cifradas, tokens expirados o metadatos del motor) hacia las capas del cliente y componentes de UI React.
*   **Flexibilidad de Contrato:** Desacopla la interfaz de usuario de cambios estructurales físicos en la base de datos. Si se renombra una columna en la base de datos, solo se debe actualizar la lógica de mapeo del DTO sin alterar los componentes visuales del Dashboard.

---

## 3. Patrón de Aislamiento Multi-Tenant (Multi-Tenancy)

### Mapeo en el Código
Asociado relacionalmente mediante la clave foránea `tenant_id` y resuelto a través de la tabla relacional intermedia [tenant_members](/src/db/schema/tenant-member-schema.ts).

### ¿Por qué se eligió?
*   **Aislamiento Lógico por Fila:** Mantiene el costo de infraestructura en el mínimo al utilizar un único esquema físico compartido.
*   **Agrupamiento de Contexto:** El middleware y el cargador de contexto del servidor limitan de forma estricta las operaciones del usuario a su ID de tenant verificado en la membresía.

---

## 4. Tablas de Unión y Relaciones Muchos a Muchos (Many-to-Many Join Tables)

### Mapeo en el Código
La tabla [tenant_members](/src/db/schema/tenant-member-schema.ts) actúa físicamente como una tabla de unión (Join Table) que resuelve una relación de muchos a muchos (N:M) entre las entidades `users` y `tenants`.

### ¿Por qué se eligió?
*   **Relación Enriquecida:** En lugar de ser una simple tabla intermedia que almacena únicamente claves foráneas (`user_id`, `tenant_id`), la enriquecemos con atributos propios de la relación, tales como:
    *   `role_id` (para definir los permisos del usuario *exclusivamente dentro de esa empresa*).
    *   `is_active` (para controlar la vigencia laboral).
*   Esto proporciona la flexibilidad requerida para admitir en el futuro que un consultor externo trabaje para múltiples clientes con distintos perfiles.

---

## 5. Patrones Planificados para Futuros Sprints

A medida que se incorporen las características de los sprints 2 al 6, se adoptarán los siguientes patrones:

### Historiales de Datos Lentamente Cambiantes (Slowly Changing Dimensions - SCD Tipo 2)
*   **Caso de Uso:** Tarifas Horarias (`hourly_rate`) en el cálculo de facturación por colaborador.
*   **Problema:** Si un empleado aumenta su tarifa horaria de \$50 a \$70 el día de hoy, no queremos que las horas registradas el mes anterior se recalculen retroactivamente a \$70. Esto causaría un desfase financiero y facturación corrupta.
*   **Implementación:** Adoptaremos el patrón de historial de tarifas mediante una tabla dedicada `member_rates`:
    ```typescript
    export const memberRates = pgTable("member_rates", {
      id: uuid("id").primaryKey(),
      memberId: uuid("member_id").references(() => tenantMembers.id),
      rate: integer("rate").notNull(), // Almacenado en centavos
      validFrom: timestamp("valid_from").notNull(),
      validTo: timestamp("valid_to") // Null si es la tarifa activa actual
    });
    ```
    Al calcular costos, el sistema unirá los registros de tiempos según la fecha (`date` de Timesheets entre `valid_from` y `valid_to`), asegurando la consistencia histórica.

### Historial de Cambios y Auditoría (Audit Trail)
*   **Caso de Uso:** Registro de logs de seguridad y cambios clave de configuraciones.
*   **Implementación:** Una tabla de auditoría global e inmutable en base de datos:
    ```typescript
    export const auditLogs = pgTable("audit_logs", {
      id: uuid("id").primaryKey(),
      tenantId: uuid("tenant_id").references(() => tenants.id),
      memberId: uuid("member_id").references(() => tenantMembers.id),
      action: varchar("action", { length: 100 }).notNull(), // ej: "project.create"
      entityType: varchar("entity_type", { length: 50 }).notNull(), // ej: "project"
      entityId: uuid("entity_id").notNull(),
      previousState: jsonb("previous_state"),
      newState: jsonb("new_state"),
      createdAt: timestamp("created_at").defaultNow()
    });
    ```
    El uso del tipo de datos `jsonb` de PostgreSQL nos permite almacenar el estado antes y después del cambio con soporte para búsquedas estructuradas veloces indexadas por GIN.
