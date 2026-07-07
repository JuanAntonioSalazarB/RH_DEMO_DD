# Registro de Horas (FabriS)

SaaS multi-tenant para el control de tiempos de colaboradores, asignación de proyectos, gestión de clientes y reportes. Construido sobre Next.js (App Router), Better Auth, Drizzle ORM y PostgreSQL.

Para explicaciones detalladas sobre la visión arquitectónica, flujos de datos y diseño del sistema, consulte el documento principal de arquitectura:
👉 **[Guía de Arquitectura (ARCHITECTURE.md)](docs/ARCHITECTURE.md)**

---

## 🛠️ Tecnologías Principales

*   **Framework:** Next.js 16 (App Router, Server Components)
*   **Base de Datos:** PostgreSQL
*   **ORM:** Drizzle ORM
*   **Autenticación:** Better Auth
*   **Validación:** Zod
*   **Formularios:** React Hook Form & Zod Resolver
*   **Emails:** Resend
*   **Estilos:** Tailwind CSS 4

---

## 🚀 Instalación y Guía Rápida

### 1. Clonar el repositorio e instalar dependencias
```bash
git clone <repository-url>
cd FabriS-RegistroHoras
npm install
```

### 2. Configurar Variables de Entorno
Cree un archivo `.env` en la raíz del proyecto con la siguiente estructura:
```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/fabris"
BETTER_AUTH_SECRET="tu-clave-secreta-super-segura"
BETTER_AUTH_URL="http://localhost:3000"
RESEND_API_KEY="re_tuApiKeyDeResend"
```

### 3. Generar y Ejecutar las Migraciones
```bash
# Generar migraciones basadas en los esquemas declarados en TypeScript
npx drizzle-kit generate

# Aplicar las migraciones a la base de datos PostgreSQL
npx drizzle-kit migrate
```

### 4. Ejecutar el Servidor de Desarrollo
```bash
npm run dev
```
Abra [http://localhost:3000](http://localhost:3000) en su navegador.

---

## 📂 Estructura General del Proyecto

```text
src/
├── db/          # Esquemas físicos de base de datos e inicialización de Drizzle
├── emails/      # Plantillas de correo transaccional y Resend
├── features/    # Características comerciales aisladas (auth, dashboard)
├── lib/         # Infraestructura global (Better Auth, repositorios compartidos)
└── shared/      # UI atómica compartida, tipografía y tipos genéricos
```

---

## 💻 Scripts Disponibles

*   `npm run dev`: Arranca el servidor de desarrollo local de Next.js.
*   `npm run build`: Compila la aplicación para producción.
*   `npm run start`: Inicia el servidor de producción compilado.
*   `npm run lint`: Ejecuta el linter (ESLint) para verificar el estilo del código.
*   `npx drizzle-kit generate`: Crea una nueva migración SQL basada en los cambios de esquema.
*   `npx drizzle-kit migrate`: Aplica todas las migraciones SQL pendientes a la base de datos.
*   `npx drizzle-kit studio`: Abre la interfaz web administrativa de Drizzle para explorar los datos.

---

## 🔄 Flujo de Desarrollo

Para añadir una nueva funcionalidad al sistema (ej: proyectos, clientes, etc.):
1.  **Modelo de Datos:** Defina la estructura física en un archivo bajo [src/db/schema/](src/db/schema/) y ejecute las migraciones correspondientes.
2.  **Repositorio:** Añada una clase repositorio para gestionar las consultas bajo [src/lib/repositories/](src/lib/repositories/).
3.  **Feature:** Cree el subdirectorio de la característica en `src/features/<feature-name>/`.
4.  **Service:** Implemente la lógica comercial y las validaciones de datos (Zod) dentro del servicio.
5.  **Actions:** Exponga mutaciones de datos mediante Server Actions.
6.  **UI Components:** Diseñe la interfaz utilizando los componentes reutilizables globales (`@/components/*`).
7.  **Pages:** Conecte la característica en el enrutador físico creando rutas bajo `app/dashboard/`.

---

## 📏 Convenciones Básicas

*   **Componentes React:** Usar **PascalCase** (ej: `LoginForm.tsx`).
*   **Directorios de Rutas/Layouts:** Usar **kebab-case** (ej: `forgot-password/page.tsx`).
*   **Propósito de Archivo:** Usar **dot notation** (ej: `auth.service.ts`, `user.repository.ts`) para servicios, repositorios compartidos y esquemas locales de características. Usar **kebab-case** para acciones, clientes/servidores de autenticación y esquemas de base de datos (ej: `auth-actions.ts`, `auth-client.ts`, `auth-schema.ts`).
*   **Nombres de Tablas/Columnas SQL:** Usar **snake_case** (ej: `tenant_members`, `user_id`).
*   **Dependencias:** Los imports fluyen estrictamente de arriba hacia abajo (`Features` -> `Shared` -> `Lib` -> `DB`). Jamás de forma inversa.
*   **Path Aliases:** Utilizar los alias registrados en `tsconfig.json`:
    *   `@/components/*` para componentes visuales compartidos (`src/shared/components/*`).
    *   `@/lib/*` para infraestructura global y configuraciones.
*   **Ubicación de Repositorios:** Los repositorios compartidos pertenecen a `src/lib/repositories/*`. Sin embargo, repositorios locales o específicos de un módulo (como `auth.repository.ts` en `src/features/auth/services/`) se ubican dentro de su respectiva característica.

---

## 📄 Documentación del Proyecto

El proyecto está completamente documentado para facilitar el desarrollo continuo y la integración de asistentes de IA:

### 🏢 1. Arquitectura General
*   👉 **[Guía de Arquitectura (docs/ARCHITECTURE.md)](docs/ARCHITECTURE.md)**: Describe la visión conceptual, los flujos de petición, la estructura feature-based y los principios de diseño aplicados.

### 🗄️ 2. Documentación de Base de Datos
Guías técnicas para entender el diseño físico y lógico de la base de datos PostgreSQL y Drizzle ORM en la carpeta [docs/database/](docs/database/):
*   **[Visión General e Historial (database-overview.md)](docs/database/database-overview.md)**
*   **[Diccionario de Datos (database-dictionary.md)](docs/database/database-dictionary.md)**
*   **[Reglas de Relaciones y Cardinalidad (database-relations.md)](docs/database/database-relations.md)**
*   **[Restricciones y Reglas de Integridad (database-constraints.md)](docs/database/database-constraints.md)**
*   **[Estrategia de Indexación y Rendimiento (database-indexing.md)](docs/database/database-indexing.md)**
*   **[Patrones de Repositorio e Históricos (database-patterns.md)](docs/database/database-patterns.md)**
*   **[Plan de Evolución de Sprints (database-evolution.md)](docs/database/database-evolution.md)**

### 📝 3. Registro de Decisiones de Diseño (ADRs)
Consulte los **Architecture Decision Records (ADRs)** en la carpeta [docs/adr/](docs/adr/) para comprender las justificaciones técnicas:
*   **[ADR-001: Arquitectura Feature-Based](docs/adr/ADR-001-feature-based.md)**
*   **[ADR-002: Autenticación con Better Auth](docs/adr/ADR-002-better-auth.md)**
*   **[ADR-003: Acceso a Datos con Drizzle ORM](docs/adr/ADR-003-drizzle.md)**
*   **[ADR-004: Modelo SaaS Multi-Tenant (Multi-Tenancy)](docs/adr/ADR-004-multi-tenancy.md)**
*   **[ADR-005: Control de Acceso Basado en Roles (RBAC)](docs/adr/ADR-005-rbac.md)**
*   **[ADR-006: Mutaciones del Servidor con Server Actions](docs/adr/ADR-006-server-actions.md)**
*   **[ADR-007: Componentes de UI Compartidos y Reutilizables](docs/adr/ADR-007-shared-components.md)**
*   **[ADR-008: Modelo de Dominio de Base de Datos y Persistencia](docs/adr/ADR-008-database-domain-model.md)**

