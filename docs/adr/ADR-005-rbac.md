# ADR-005: Control de Acceso Basado en Roles (RBAC)

# Context
El sistema requiere restringir el acceso a páginas, componentes visuales de navegación (como la barra lateral o sidebar) y operaciones críticas en base de datos de acuerdo al perfil del usuario dentro de la organización asignada.

# Problem
Dispersar las reglas de validación en múltiples páginas o componentes (ej: evaluar `if (user.role === 'admin')` directamente en la UI) genera duplicación de código, aumenta la propensión a errores de seguridad en rutas olvidadas y dificulta las auditorías de permisos. Además, acoplar las interfaces directamente a los tipos físicos de base de datos puede causar rupturas en cascada al modificar las tablas relacionales.

# Decision
Implementar un sistema de **Control de Acceso Basado en Roles (RBAC)** centralizado y desacoplado mediante una capa de DTOs.
*   Los roles permitidos se tipan estrictamente en `RoleCode` ([shared/types/index.ts](/src/shared/types/index.ts)).
*   La lógica de navegación y de permisos detallados se centraliza en [authorization.ts](/src/lib/auth/authorization.ts) a través de los mapas constantes `SIDEBAR_ITEMS_BY_ROLE` y `PERMISSIONS_BY_ROLE`.
*   Se crea el objeto global `AuthorizationPolicy` que contiene funciones declarativas helpers (como `hasPermission`, `canManageEmployees`, `isAdministrator`) para realizar validaciones rápidas en tiempo de ejecución.
*   El contexto del usuario en el servidor se lee y mapea mediante `UserContextDto` ([user-context.dto.ts](/src/lib/auth/user-context.dto.ts)), aislando la estructura de base de datos de los componentes React.

# Consequences
*   **Centralización:** Las auditorías de permisos se realizan leyendo un único archivo ([authorization.ts](/src/lib/auth/authorization.ts)).
*   **Desacoplamiento UI-DB:** Si cambian columnas o propiedades en las tablas físicas, solo se requiere modificar la función de mapeo `mapToUserContextDto`, manteniendo los componentes del Dashboard intactos.
*   **Validaciones O(1):** Las búsquedas de permisos se resuelven en tiempo constante sobre conjuntos planos de strings.
*   *Desventaja:* Modificar permisos o menús dinámicamente en tiempo de ejecución (por ejemplo, permitir que un administrador personalice el rol "supervisor") no es posible en Sprint 1 al ser mapas constantes predefinidos en código. Sin embargo, la columna `roles.code` se definió como `varchar` y no como `enum` precisamente para facilitar esta transición en sprints posteriores.

# Alternatives Considered
*   *Uso de librerías externas (ej: CASL, Oso):* Descartado por simplicidad inicial, evitando dependencias externas para requerimientos sencillos en la fase 1.
*   *Guardado de relaciones permiso-rol en base de datos desde el Sprint 1:* Descartado para agilizar el desarrollo inicial, dado que los roles del sistema (administrador, supervisor, empleado) y sus privilegios eran fijos durante este ciclo.

# Future Impact
*   Permite transicionar sin fricciones a un sistema de roles definidos por el cliente (custom roles) reemplazando la constante estática `PERMISSIONS_BY_ROLE` por una consulta a una base de datos relacional de permisos sin alterar el código de los componentes visuales.
