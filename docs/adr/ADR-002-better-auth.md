# ADR-002: Autenticación con Better Auth

# Context
El sistema requiere autenticación basada en correo y contraseña, verificación obligatoria de correo electrónico, y recuperación segura de contraseñas. Además, debe integrarse sin fricciones en el flujo de Next.js App Router (Server Components y Server Actions).

# Problem
Construir y mantener un sistema de autenticación seguro desde cero (cifrado de contraseñas, rotación de sesiones, cookies de seguridad HTTP-only, flujo de tokens de verificación, prevención de CSRF y secuestro de sesiones) es propenso a errores críticos de seguridad y consume mucho tiempo de desarrollo.

# Decision
Utilizar **Better Auth** (v1.6.11) como la solución central de autenticación y sesiones.
La configuración reside en [auth.ts](/src/lib/auth/auth.ts), donde se define:
*   El uso de `drizzleAdapter` para persistir datos directamente en PostgreSQL mediante el cliente global de Drizzle.
*   Uso de nombres de tabla en plural (`usePlural: true`) para mantener consistencia con las convenciones SQL corporativas.
*   Habilitación del proveedor `emailAndPassword` requiriendo verificación obligatoria de correo electrónico (`requireEmailVerification: true`).
*   Integración directa de los hooks de envío de correo electrónico con nuestro servicio transaccional [AuthEmailService](/src/emails/services/AuthEmailService.ts) (alimentado por Resend).
*   Inclusión del plugin `nextCookies()` para delegar la gestión segura de cookies de sesión a nivel de cabeceras HTTP de Next.js.

# Consequences
*   **Seguridad Out-of-the-box:** Implementa estándares de la industria para manejo de cookies HTTP-only, CSRF tokens, y expiración de sesiones.
*   **Desacoplamiento del Cliente:** Las llamadas en el frontend son muy sencillas mediante el cliente react de Better Auth (ej. [auth-client.ts](/src/lib/auth/auth-client.ts)).
*   **Persistencia Unificada:** Los esquemas físicos en [auth-schema.ts](/src/db/schema/auth-schema.ts) se mapean automáticamente a las tablas de la base de datos PostgreSQL principal.
*   *Desventaja:* El formato de identificación del usuario generado por Better Auth (campo `id` tipo `text`) impone usar tipos `text` en claves foráneas relacionales en lugar de `uuid`.

# Alternatives Considered
*   *NextAuth.js (Auth.js v5):* Evaluable, pero Better Auth ofrece mejor soporte nativo para TypeScript, gestión de base de datos automatizada con Drizzle y plugins robustos integrados de forma nativa sin configuración redundante.
*   *Clerk / Kinde (SaaS Auth):* Descartados debido al costo incremental por usuario activo y para evitar el acoplamiento con un proveedor de identidad propietario (vendor lock-in), manteniendo la base de datos de usuarios local.

# Future Impact
*   Facilita la incorporación futura de Single Sign-On (SSO), autenticación multifactor (MFA), u proveedores OAuth (Google, GitHub) simplemente encendiendo las opciones correspondientes en la API de Better Auth sin modificar el esquema de base de datos base.
