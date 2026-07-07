# ADR-003: Acceso a Datos con Drizzle ORM

# Context
La persistencia física del proyecto se realiza en una base de datos relacional PostgreSQL. Se requiere una herramienta que proporcione seguridad de tipos (type-safety) en las consultas SQL, soporte migraciones automáticas y garantice baja latencia en entornos de ejecución serverless o tradicionales.

# Problem
El uso de consultas SQL puras en formato de texto plano carece de verificación en tiempo de compilación, lo que facilita la aparición de errores en tiempo de ejecución al modificar esquemas. Por otro lado, ORMs tradicionales basados en motores de consulta pesados (como Prisma) introducen retardos de inicio en frío (cold starts) debido a sus binarios propietarios y dificultan la escritura de consultas SQL complejas u optimizadas mediante uniones (joins) explícitas.

# Decision
Adoptar **Drizzle ORM** (v0.45.2) como el mapeador relacional de objetos del sistema.
*   Toda la configuración de la base de datos se almacena en [db/index.ts](/src/db/index.ts).
*   Los esquemas físicos se definen utilizando TypeScript bajo [src/db/schema/](/src/db/schema/).
*   Las relaciones complejas se declaran explícitamente mediante la API `relations` de Drizzle.
*   Se utiliza `drizzle-kit` para generar y ejecutar las migraciones automáticamente.

# Consequences
*   **Seguridad de Tipos de Extremo a Extremo:** Drizzle infiere automáticamente los tipos de retorno de las consultas a partir del esquema físico, eliminando la necesidad de duplicar interfaces TypeScript.
*   **Rendimiento Equivalente a SQL Nativo:** Drizzle no traduce las consultas a lenguajes intermedios ni utiliza motores pesados; actúa como una capa delgada que genera código SQL parametrizado limpio.
*   **Control Total de SQL:** Permite escribir joins complejos, subconsultas e índices compuestos de forma declarativa.
*   *Desventaja:* Requiere un conocimiento sólido de SQL real, ya que no abstrae totalmente las operaciones del motor relacional subyacente.

# Alternatives Considered
*   *Prisma:* Descartado debido al overhead de su motor Rust y problemas históricos de rendimiento en entornos serverless/edge.
*   *Kysely / Knex:* Excelentes constructores de consultas (query builders), pero carecen de la suite de migración declarativa automatizada que proporciona `drizzle-kit`.

# Future Impact
*   Facilita la optimización fina de índices y restricciones físicas (constraints) directamente desde el código TypeScript del esquema.
*   Mantiene los cold starts en el mínimo absoluto, permitiendo desplegar la aplicación en cualquier nube serverless sin penalización de latencia en base de datos.
