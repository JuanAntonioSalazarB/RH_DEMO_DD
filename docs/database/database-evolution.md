# Planificación de Evolución de la Base de Datos

Este documento describe la hoja de ruta evolutiva para la base de datos de Registro de Horas (FabriS) en los próximos sprints. Se detalla el diseño de las nuevas entidades planificadas y se establecen las reglas de migración aditiva para evitar la pérdida de datos en entornos de producción.

---

## 1. Reglas de Evolución e Integridad en Producción

Para garantizar que la base de datos pueda actualizarse sin interrumpir los servicios activos (Zero-Downtime), se deben seguir las siguientes directrices de migración:

*   **Migraciones Exclusivamente Aditivas:** Toda alteración al esquema físico debe limitarse a crear nuevas tablas, añadir columnas anulables (nullable), definir índices adicionales o crear relaciones optativas.
*   **Prohibición de Cambios Destructivos Directos:** Nunca se deben eliminar tablas, renombrar columnas en uso o transformar columnas nulables a obligatorias (`notNull()`) sin un proceso de transición de datos de tres pasos:
    1.  *Paso 1 (Aditivo):* Crear la nueva columna anulable y escribir lógica dual en la aplicación (lectura/escritura en ambas columnas).
    2.  *Paso 2 (Transición):* Ejecutar un script para migrar los datos antiguos a la nueva estructura en lotes pequeños (batching).
    3.  *Paso 3 (Limpieza):* Actualizar la aplicación para leer únicamente de la nueva columna y deshabilitar/eliminar la columna antigua en una migración SQL posterior.

---

## 2. Hoja de Ruta de Sprints

---

### Sprint 2: Gestión de Empleados, Departamentos y Puestos (Employees, Departments, Positions)

Se busca añadir jerarquía organizacional al tenant para categorizar la nómina y optimizar reportes corporativos.

#### Nuevas Tablas Planificadas:
1.  **`departments`:** Representa unidades de negocio u áreas dentro de la organización.
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id` con onDelete Cascade)
    *   `name` (text, Not Null)
2.  **`positions`:** Catálogo de puestos de trabajo (ej: Desarrollador Backend, Diseñador UX).
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id`)
    *   `title` (text, Not Null)

#### Modificaciones Aditivas en `tenant_members`:
*   Añadir columna `department_id` (uuid, FK $\rightarrow$ `departments.id` con onDelete Set Null).
*   Añadir columna `position_id` (uuid, FK $\rightarrow$ `positions.id` con onDelete Set Null).
*   *Nota: Ambas columnas deben ser anulables para no romper las membresías ya creadas en el Sprint 1.*

---

### Sprint 3: Proyectos y Actividades (Projects & Activities)

Define los contenedores donde los colaboradores registrarán sus horas de trabajo.

#### Nuevas Tablas Planificadas:
1.  **`clients`:** Clientes externos de la organización a los cuales se les factura el tiempo de los proyectos.
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id` con onDelete Cascade)
    *   `name` (text, Not Null)
2.  **`projects`:** Proyectos individuales asociados a un cliente.
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id` con onDelete Cascade)
    *   `client_id` (uuid, FK $\rightarrow$ `clients.id` con onDelete Restrict)
    *   `name` (text, Not Null)
    *   `status` (varchar, ej: "active", "completed", "paused")
3.  **`project_members`:** Tabla de unión para asignar empleados de forma dedicada a proyectos específicos.
    *   `id` (uuid, PK)
    *   `project_id` (uuid, FK $\rightarrow$ `projects.id` con onDelete Cascade)
    *   `member_id` (uuid, FK $\rightarrow$ `tenant_members.id` con onDelete Cascade)

---

### Sprint 4: Registro de Tiempos y Aprobaciones (Timesheets & Approvals)

Permite a los usuarios registrar horas y a los supervisores aprobar planillas de tiempos.

#### Nuevas Tablas Planificadas:
1.  **`time_entries`:** Registro atómico diario de horas cargadas.
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id` con onDelete Cascade)
    *   `member_id` (uuid, FK $\rightarrow$ `tenant_members.id` con onDelete Restrict)
    *   `project_id` (uuid, FK $\rightarrow$ `projects.id` con onDelete Restrict)
    *   `date` (date, Not Null)
    *   `duration_minutes` (integer, Not Null, duración de la tarea)
    *   `description` (text, descripción de lo realizado)
    *   `status` (varchar, default: "draft", ej: "draft", "submitted", "approved", "rejected")
    *   `approved_by` (uuid, FK $\rightarrow$ `tenant_members.id` de tipo nullable)
    *   `approved_at` (timestamp, nullable)

---

### Sprint 5: Facturación e Invoices (Billing & Invoices)

Desbloquea la capacidad de generar facturas a clientes en base a las horas aprobadas.

#### Nuevas Tablas Planificadas:
1.  **`billing_batches`:** Agrupador mensual de horas cerradas para facturación.
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id` con onDelete Cascade)
    *   `client_id` (uuid, FK $\rightarrow$ `clients.id` con onDelete Restrict)
    *   `code` (varchar, número de factura o lote)
    *   `amount_cents` (integer, total facturado en centavos)
    *   `status` (varchar, ej: "draft", "sent", "paid", "void")
    *   `created_at` (timestamp)

#### Modificaciones Aditivas en `time_entries`:
*   Añadir columna `billing_batch_id` (uuid, FK $\rightarrow$ `billing_batches.id` con onDelete Set Null) para marcar qué horas ya han sido cerradas y cobradas, impidiendo que el empleado las edite retroactivamente.

---

### Sprint 6+: Notificaciones, Reportes y Auditoría Avanzada

Añade auditorías del sistema y configuraciones globales para analíticas de rendimiento.

#### Nuevas Tablas Planificadas:
1.  **`audit_logs`:** Registro inmutable de transacciones del sistema.
    *   `id` (uuid, PK)
    *   `tenant_id` (uuid, FK $\rightarrow$ `tenants.id`)
    *   `member_id` (uuid, FK $\rightarrow$ `tenant_members.id`)
    *   `action` (varchar, ej: "project.create", "member.disable")
    *   `payload` (jsonb, almacena el estado completo de la entidad modificada)
    *   `created_at` (timestamp)
2.  **`notifications`:** Gestión de alertas internas y avisos por correo.
    *   `id` (uuid, PK)
    *   `member_id` (uuid, FK $\rightarrow$ `tenant_members.id` con onDelete Cascade)
    *   `title` (text)
    *   `message` (text)
    *   `is_read` (boolean, default: false)
    *   `created_at` (timestamp)
