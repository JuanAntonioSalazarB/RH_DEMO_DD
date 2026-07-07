# ADR-007: Componentes de UI Compartidos y Reutilizables

# Context
La aplicación cuenta con múltiples vistas de formulario (login, registro, recuperación de contraseñas, etc.) y paneles de información que requieren elementos tipográficos, etiquetas de formulario y campos de entrada consistentes a nivel visual.

# Problem
Escribir markup HTML redundante y aplicar clases de estilos CSS/Tailwind ad-hoc en cada formulario individual genera inconsistencia visual, aumenta el tamaño del código fuente y dificulta la corrección de errores de diseño de manera global. Si se desea cambiar la tipografía o el color de los bordes de los campos de entrada, se tendrían que modificar decenas de archivos individuales.

# Decision
Crear una biblioteca de **Componentes Compartidos Centralizados** bajo la ruta `src/shared/components/`.
*   Los elementos atómicos de formulario (`Form`, `FormInput`, `FormLabel`, `FormSubmit`, `FormError`) se encapsulan en la carpeta `src/shared/components/forms/`.
*   La tipografía básica se unifica bajo `src/shared/components/typography/`.
*   Se declara un alias de importación en [tsconfig.json](/tsconfig.json#L24) (`@/components/*` apuntando a `./src/shared/components/*`) para simplificar y limpiar las sentencias de importación en los componentes cliente.
*   Es obligatorio utilizar estos componentes de forma preferente frente a etiquetas nativas de HTML con clases ad-hoc.

# Consequences
*   **Consistencia Visual Garantizada:** Todos los formularios heredan la misma estética y comportamiento reactivo (ej: colores de foco, estilos de error).
*   **Formularios Concisos:** El código de componentes visuales como [RegisterForm.tsx](/src/features/auth/components/RegisterForm.tsx) o [LoginForm.tsx](/src/features/auth/components/LoginForm.tsx) se reduce en más de un 50% al delegar el marcado repetitivo a los componentes compartidos.
*   **Fácil Mantenimiento:** Cualquier cambio visual, actualización de accesibilidad (ARIA) o traducción de estados se realiza en un único punto físico.
*   *Desventaja:* Añade una pequeña capa de abstracción inicial que los desarrolladores deben conocer y respetar.

# Alternatives Considered
*   *Clonación de Estilos con Tailwind:* Copiar y pegar clases Tailwind en cada elemento nativo HTML en cada vista. Rechazado por problemas evidentes de escala y consistencia visual.
*   *Adopción de librerías de componentes complejas en Sprint 1 (ej: shadcn/ui completo):* Descartado temporalmente en este sprint inicial para reducir dependencias externas innecesarias, prefiriendo componentes locales limpios hechos a la medida de la estética de la aplicación.

# Future Impact
*   Facilita la adopción posterior de Tailwind CSS v4 de forma unificada.
*   Permite migrar el sistema de componentes a un paquete de diseño interno (Design System) de la empresa de forma transparente si el ecosistema de aplicaciones crece.
