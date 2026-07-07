# ADR-001: Arquitectura Orientada a Características (Feature-Based Architecture)

# Context
El sistema de Registro de Horas (FabriS) requiere una estructura de carpetas altamente modular que permita añadir módulos comerciales autónomos (por ejemplo, gestión de empleados, clientes, proyectos, control de tiempos) sin generar desorden en la base de código.

# Problem
Las arquitecturas tradicionales agrupadas por tipos técnicos (donde todos los componentes viven en `/components`, todas las acciones en `/actions` y todas las consultas en `/db`) producen acoplamiento cruzado. A medida que el proyecto crece, se vuelve difícil entender qué componentes o utilidades pertenecen a qué dominio de negocio, aumentando la carga cognitiva y dificultando el desarrollo paralelo.

# Decision
Adoptar una **Arquitectura Orientada a Características (Feature-Based)** en la carpeta `/src`.
Toda la lógica de una funcionalidad específica debe vivir encapsulada en su propio subdirectorio bajo `src/features/<nombre-feature>/`, el cual contendrá:
*   `actions/` para los puntos de entrada del servidor (Server Actions).
*   `components/` para los elementos de UI locales de la característica.
*   `schemas/` para las validaciones Zod específicas de la característica.
*   `services/` para las reglas de negocio y los repositorios específicos.
*   `types/` para los tipos TypeScript exclusivos del dominio.

Las dependencias transversales se segregan a `/src/shared` (UI pura y reutilizable) y `/src/lib` (infraestructura, configuraciones globales y repositorios base compartidos).

# Consequences
*   **Alta Cohesión y Bajo Acoplamiento:** Los archivos que cambian juntos se almacenan juntos.
*   **Facilidad de Eliminación:** Si una característica deja de ser necesaria, eliminar su directorio en `src/features/` remueve casi la totalidad de su código sin dejar residuos en carpetas compartidas.
*   **Modularidad de Desarrollo:** Varios desarrolladores pueden trabajar en distintas características simultáneamente minimizando conflictos de fusión en Git.
*   *Desventaja:* Requiere disciplina en la importación de módulos para evitar violar el grafo de dependencias permitidas.

# Alternatives Considered
*   *Arquitectura MVC Plana:* Agrupar por tipos técnicos a nivel de raíz del proyecto. Rechazada por falta de modularidad a gran escala.
*   *Next.js Pages/App Router puro:* Colocar toda la lógica directamente dentro de los directorios de enrutamiento físicos en `app/`. Rechazada porque acopla fuertemente la lógica comercial al enrutamiento físico y restringe la reutilización.

# Future Impact
*   Facilita la incorporación de nuevas IA o desarrolladores humanos al limitar el alcance del contexto necesario para hacer cambios.
*   Permite migrar características específicas a paquetes de Node/npm independientes o microservicios si fuera necesario en el futuro.
