# ADR-006: Mutaciones del Servidor con Server Actions

# Context
La aplicación requiere realizar mutaciones de datos (registro de usuarios, inicios de sesión, cambios de contraseña, y en el futuro registros de horas) desde componentes cliente React de forma segura y tipada.

# Problem
Crear endpoints HTTP REST tradicionales (ej. `app/api/route.ts`) introduce una gran cantidad de código repetitivo (mapeo manual de rutas, parsing de JSON en el body, verificación de métodos HTTP (POST/GET), y configuración manual de cabeceras de respuesta). Además, se pierde el tipado estático directo de extremo a extremo, obligando a duplicar los tipos en el cliente y en el servidor.

# Decision
Utilizar **Server Actions** (`"use server"`) como el estándar exclusivo para mutaciones de datos del cliente hacia el servidor.
*   Las acciones de cada característica viven bajo `src/features/<feature>/actions/` (por ejemplo, [auth-actions.ts](/src/features/auth/actions/auth-actions.ts)).
*   Todas las Server Actions deben:
    1.  Estar anotadas con la directiva `"use server"` al inicio del archivo.
    2.  Validar defensivamente las entradas mediante esquemas Zod con el método `safeParse`.
    3.  Llamar a los servicios correspondientes de la capa de negocio.
    4.  Capturar cualquier excepción (como errores de base de datos o de API de terceros) para evitar que el servidor devuelva respuestas 500 no estructuradas.
    5.  Retornar un contrato estandarizado bajo la estructura de la interfaz `ApiResponse` ([shared/types/index.ts](/src/shared/types/index.ts)).

# Consequences
*   **Tipado de Extremo a Extremo (Zero-Boilerplate):** Los componentes de UI cliente importan y llaman a las Server Actions directamente como funciones asíncronas de TypeScript, con validación de firma en tiempo de compilación.
*   **Seguridad por Diseño:** Next.js protege automáticamente las Server Actions contra ataques CSRF y compila los identificadores para evitar la exposición de código interno del servidor.
*   **Reducción de Código:** Se elimina la necesidad de crear controladores API REST, serializadores y clientes Fetch.
*   *Desventaja:* El tiempo de ejecución está restringido al protocolo POST de HTTP de Next.js, imposibilitando su consumo por parte de clientes externos (como aplicaciones móviles nativas no web), los cuales requerirán endpoints REST específicos en el futuro.

# Alternatives Considered
*   *Next.js Route Handlers (REST):* Descartado por la verbosidad necesaria y la falta de tipado automático entre cliente y servidor.
*   *tRPC:* Ofrece excelente tipado, pero añade complejidad innecesaria al stack cuando Next.js ya provee Server Actions nativas con el mismo nivel de integración.

# Future Impact
*   Permite adoptar de forma fluida el hook nativo de React `useActionState` en futuras iteraciones para gestionar estados de carga y animaciones de forma reactiva en el cliente.
