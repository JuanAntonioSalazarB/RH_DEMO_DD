# Arquitectura del Sistema - Registro de Horas (FabriS)

Este documento detalla la arquitectura, el diseño técnico, los patrones de diseño y los flujos de ejecución implementados en el proyecto de Registro de Horas. Sirve como referencia tanto para desarrolladores como para agentes de inteligencia artificial que colaboren en el desarrollo del sistema.

---

## 1. Visión General

### Propósito del Proyecto
El sistema es una plataforma SaaS multi-tenant diseñada para gestionar el registro de horas de trabajo (timesheets) de empleados asociados a múltiples organizaciones (tenants). Permite el control de tiempos, la asignación de proyectos, la gestión de clientes, y la generación de reportes bajo un modelo de control de acceso basado en roles (RBAC).

### Arquitectura General
El proyecto sigue una arquitectura **Feature-Based (Orientada a Características/Módulos)** combinada con principios de **Clean Architecture** y separación clara de responsabilidades. La lógica de negocio está segregada del mecanismo de entrega (Next.js App Router) y de la infraestructura física de persistencia (PostgreSQL y Drizzle ORM).

### Stack Tecnológico
*   **Framework Principal:** Next.js 16 (App Router y Server Components)
*   **Gestión de Base de Datos:** PostgreSQL con Drizzle ORM
*   **Autenticación y Sesiones:** Better Auth (con soporte para Drizzle Adapter y Next.js Cookies)
*   **Validación de Esquemas:** Zod
*   **Gestión de Formularios:** React Hook Form con Zod Resolver
*   **Envío de Correos:** Resend
*   **Estilos:** Tailwind CSS 4 con CSS Vanilla de soporte

```mermaid
flowchart TD
  subgraph Cliente [Capa de Cliente - UI]
    Comp[React Components]
    RHF[React Hook Form]
  end
  subgraph Servidor [Capa de Servidor - Next.js]
    SA[Server Actions]
    Service[Service Layer]
    Repo[Repository Layer]
    BA[Better Auth Server]
  end
  subgraph Datos [Capa de Persistencia]
    Drizzle[Drizzle ORM]
    Postgres[(PostgreSQL)]
  end

  Comp --> RHF
  RHF -->|Submit / Mutation| SA
  SA -->|Llamada de Servicio| Service
  Service -->|Acceso a Datos| Repo
  Service -->|Autenticación API| BA
  Repo -->|Transacciones / Consultas| Drizzle
  Drizzle --> Postgres
```

---

## 2. Arquitectura Feature-Based

El código fuente bajo `/src` se divide en cinco directorios principales que segmentan claramente las responsabilidades del sistema.

```text
src/
├── db/          # Configuración y esquemas de persistencia relacional
├── emails/      # Plantillas y servicios de correo transaccional
├── features/    # Módulos autocontenidos por funcionalidad (e.g., auth, dashboard)
├── lib/         # Infraestructura global compartida (auth config, repositorios base)
└── shared/      # Componentes UI de diseño, tipografía y tipos compartidos
```

### Detalle de Carpetas

| Carpeta | Responsabilidad Técnica | Archivos Permitidos | Archivos NO Permitidos |
| :--- | :--- | :--- | :--- |
| `src/db` | Definición de esquemas físicos de base de datos e inicialización del cliente Drizzle. | Configuración de conexión (`index.ts`), definiciones de tablas Drizzle (`*-schema.ts`). | Lógica de presentación, estilos, o lógica de negocio. |
| `src/emails` | Composición, maquetación y entrega de correos electrónicos transaccionales. | Plantillas react, tipos de email, configuración de Resend y servicios de dispatching. | Esquemas de base de datos, consultas directas SQL, Server Actions. |
| `src/features` | Encapsula características comerciales autocontenidas del sistema. | Componentes UI específicos, Server Actions del módulo, servicios locales, esquemas de validación Zod y tipos del dominio. | Configuraciones globales del sistema (DB global client, config global de Better Auth). |
| `src/lib` | Capa de infraestructura y utilidades comunes reutilizadas por múltiples features. | Configuración del servidor/cliente de Better Auth, repositorios compartidos, DTOs de sesión, políticas de autorización centralizadas. | Código de UI acoplado a páginas, formularios locales. |
| `src/shared` | Elementos de diseño genéricos y declaraciones de tipos transversales libres de reglas de negocio. | Componentes UI atómicos (inputs, loaders), layouts tipográficos, tipos genéricos y contratos. | Consultas directas a base de datos, llamadas de red de negocio. |
| `app` | Enrutamiento físico de Next.js (App Router) y composición de páginas del lado del servidor. | `layout.tsx`, `page.tsx`, `route.ts`, configuraciones de rutas públicas o privadas. | Lógica de negocio pesada, manipulación directa de base de datos sin delegación. |

---

## 3. Flujo Completo de una Petición

Cada interacción del usuario con el sistema sigue un flujo estrictamente unidireccional estructurado en capas. Esto previene el acoplamiento directo entre la interfaz visual y el motor de almacenamiento de base de datos.

### Diagrama del Flujo de Petición

```mermaid
flowchart LR
  Form[Formulario React]
  RHF[React Hook Form]
  Zod[Zod Validation]
  SA[Server Action]
  Serv[Service]
  Repo[Repository]
  Drizzle[Drizzle ORM]
  DB[(PostgreSQL)]

  Form --> RHF
  RHF -->|Resolver| Zod
  RHF -->|safeParse Success| SA
  SA -->|Llamada Segura| Serv
  Serv -->|Query / Mutate| Repo
  Repo -->|Node-Postgres Client| Drizzle
  Drizzle --> DB
```

### Secuencia de una Operación (Ejemplo de Registro de Usuario)

```mermaid
sequenceDiagram
  autonumber
  actor Usuario
  participant UI as Formulario UI (RegisterForm.tsx)
  participant RHF as React Hook Form & Zod
  participant SA as Server Action (signUpAction)
  participant Service as AuthService.ts
  participant Repo as AuthRepository.ts
  participant DB as Base de Datos

  Usuario->>UI: Rellena datos y pulsa "Crear cuenta"
  UI->>RHF: Desencadena ciclo onSubmit
  RHF->>RHF: Valida esquema local con SignUpSchema
  alt Datos Inválidos
    RHF-->>UI: Muestra errores de validación en pantalla (sin viaje al servidor)
  else Datos Válidos
    RHF->>SA: Invoca signUpAction(input) en el servidor
    SA->>SA: safeParse de seguridad en el servidor (SignUpSchema)
    SA->>Service: Llama a authService.register(credentials)
    Service->>Repo: Verifica precondición authRepository.userExists(email)
    Repo->>DB: Consulta a la tabla 'users' vía Drizzle ORM
    DB-->>Repo: Retorna registro o indefinido
    Repo-->>Service: Retorna usuario existente o undefined
    alt Usuario Existe
      Service-->>SA: Retorna ApiResponse con error: "El usuario ya existe"
    else Usuario Nuevo
      Service->>Service: Invoca a la API de Better Auth (auth.api.signUpEmail)
      Service-->>SA: Retorna ApiResponse exitosa
    end
    SA-->>UI: Retorna resultado { error: string, success: string }
    alt Error
      UI->>Usuario: Muestra Toast de error (react-hot-toast)
    else Éxito
      UI->>Usuario: Muestra Toast de éxito y redirige
    end
  end
```

### Justificación de las Capas

*   **Formulario UI ([LoginForm.tsx](/src/features/auth/components/LoginForm.tsx)):** Responsable exclusivo de capturar la interacción y renderizar el estado visual. Evita mezclar lógica de infraestructura con la interfaz de usuario.
*   **React Hook Form:** Gestiona el estado local del formulario de manera eficiente. Evita re-renders innecesarios en la UI y centraliza el manejo del envío de datos.
*   **Zod ([auth.schema.ts](/src/features/auth/schemas/auth.schema.ts)):** Valida tipos y restricciones de negocio en tiempo de ejecución. Evita que datos mal estructurados o maliciosos entren a la lógica interna de la aplicación.
*   **Server Action ([auth-actions.ts](/src/features/auth/actions/auth-actions.ts)):** Actúa como la puerta de enlace segura en el servidor. Realiza una segunda validación con Zod para seguridad defensiva, atrapa excepciones no controladas y formatea el resultado en un contrato estándar (`ApiResponse`).
*   **Service Layer ([auth.service.ts](/src/features/auth/services/auth.service.ts)):** Orquesta los casos de uso del dominio, coordina APIs externas (Better Auth, envío de emails) y hace cumplir las reglas de negocio. Evita la dispersión de reglas de negocio en múltiples controladores.
*   **Repository Layer ([user.repository.ts](/src/lib/repositories/user.repository.ts)):** Abstrae la persistencia física. Permite cambiar el motor de persistencia o el ORM sin modificar la lógica de negocio.
*   **Drizzle ORM ([db/index.ts](/src/db/index.ts)):** Proporciona tipado estático seguro al interactuar con SQL y evita problemas de inyección SQL.

---

## 4. Base de Datos y Modelo de Datos

El sistema de almacenamiento utiliza PostgreSQL. El esquema de datos está compuesto por tablas relacionadas para autenticación y una estructura de multi-tenancy.

### Esquema de Base de Datos (ERD)

```mermaid
erDiagram
  users {
    text id PK
    text name
    text email UK
    boolean email_verified
    text image
    timestamp created_at
    timestamp updated_at
  }
  sessions {
    text id PK
    timestamp expires_at
    text token UK
    timestamp created_at
    timestamp updated_at
    text ip_address
    text user_agent
    text user_id FK
  }
  accounts {
    text id PK
    text account_id
    text provider_id
    text user_id FK
    text access_token
    text refresh_token
    text id_token
    timestamp access_token_expires_at
    timestamp refresh_token_expires_at
    text scope
    text password
    timestamp created_at
    timestamp updated_at
  }
  verifications {
    text id PK
    text identifier
    text value
    timestamp expires_at
    timestamp created_at
    timestamp updated_at
  }
  tenants {
    uuid id PK
    text name
    varchar slug UK
    text logo_url
    tenant_status status
    timestamp created_at
    timestamp updated_at
  }
  roles {
    uuid id PK
    uuid tenant_id FK
    varchar code
    text name
    text description
    boolean is_system
    timestamp created_at
    timestamp updated_at
  }
  tenant_members {
    uuid id PK
    uuid tenant_id FK
    text user_id FK
    uuid role_id FK
    boolean is_active
    timestamp created_at
    timestamp updated_at
  }

  users ||--o{ sessions : "has"
  users ||--o{ accounts : "has"
  tenants ||--o{ roles : "defines"
  tenants ||--o{ tenant_members : "contains"
  users ||--o{ tenant_members : "belongs"
  roles ||--o{ tenant_members : "assigned_to"
```

### Detalle de las Tablas y Constraints

1.  **`users` ([auth-schema.ts](/src/db/schema/auth-schema.ts)):**
    *   `id`: `text` (PK). Generado automáticamente por Better Auth para asegurar compatibilidad externa.
    *   `email`: `text` (Unique, Not Null).
2.  **`sessions` ([auth-schema.ts](/src/db/schema/auth-schema.ts)):**
    *   `id`: `text` (PK).
    *   `userId`: `text` (FK `users.id`, onDelete: `"cascade"`).
    *   *Índices:* B-Tree en `user_id` (`sessions_userId_idx`) para optimizar la limpieza de sesiones.
3.  **`accounts` ([auth-schema.ts](/src/db/schema/auth-schema.ts)):**
    *   `userId`: `text` (FK `users.id`, onDelete: `"cascade"`).
    *   *Índices:* B-Tree en `user_id` (`accounts_userId_idx`).
4.  **`verifications` ([auth-schema.ts](/src/db/schema/auth-schema.ts)):**
    *   `identifier`: `text`. Almacena emails o tokens.
    *   *Índices:* B-Tree en `identifier` (`verifications_identifier_idx`).
5.  **`tenants` ([tenant-schema.ts](/src/db/schema/tenant-schema.ts)):**
    *   `id`: `uuid` (PK, default: `gen_random_uuid()`).
    *   `slug`: `varchar(255)` (Unique, Not Null). Usado para resolver rutas de tenant (ej. `app.com/tenant-slug`).
    *   `status`: enum nativo Postgres `tenant_status` (`pending`, `active`, `suspended`, `inactive`).
6.  **`roles` ([role-schema.ts](/src/db/schema/role-schema.ts)):**
    *   `id`: `uuid` (PK).
    *   `tenantId`: `uuid` (FK `tenants.id`, onDelete: `"cascade"`).
    *   `code`: `varchar(50)` (Not Null). Representación técnica del rol (ej: `administrator`). *Nota: Se usa varchar en vez de enum nativo para permitir roles dinámicos en sprints futuros.*
    *   *Constraints:* Compound Unique constraint `roles_tenant_id_code_key` sobre `(tenant_id, code)`. Asegura códigos únicos dentro de un mismo tenant y omite el índice individual en `tenant_id` al ser la columna principal en el B-Tree compuesto.
7.  **`tenant_members` ([tenant-member-schema.ts](/src/db/schema/tenant-member-schema.ts)):**
    *   `id`: `uuid` (PK).
    *   `tenantId`: `uuid` (FK `tenants.id`, onDelete: `"cascade"`).
    *   `userId`: `text` (FK `users.id`, onDelete: `"cascade"`). *Nota: Mantiene tipo `text` para evitar error de discrepancia de tipos PostgreSQL con Better Auth.*
    *   `roleId`: `uuid` (FK `roles.id`, onDelete: `"restrict"`). Impide la eliminación de un rol si algún miembro activo lo está utilizando.
    *   *Constraints:* Compound Unique constraint `tenant_members_tenant_id_user_id_key` para evitar membresías duplicadas.
    *   *Índices:* B-Tree en `user_id` (`tenant_members_user_id_idx`) y en `role_id` (`tenant_members_role_id_idx`).

### Modelo de Multi-Tenancy

El sistema sigue una estrategia de **Aislamiento por Fila con Identificación Compartida** mediante membresías directas. Un usuario se conecta al sistema y es resuelto dentro del contexto del tenant a través de la tabla relacional `tenant_members`. Si la cuenta de un usuario pertenece a múltiples organizaciones, la consulta prioriza la membresía activa (`is_active` desc) en un solo viaje gracias a [MemberRepository.findContext](/src/lib/repositories/member.repository.ts#L23-L39).

### 🔗 Documentación Detallada de la Base de Datos
Para un desglose exhaustivo sobre tablas, columnas, índices, restricciones y patrones de persistencia, consulte la sección dedicada:
*   👉 **[Manual Detallado de Base de Datos (docs/database/database-overview.md)](/docs/database/database-overview.md)**

---

## 5. Control de Acceso basado en Roles (RBAC)

La autorización en la aplicación está totalmente centralizada mediante políticas desacopladas que evalúan la pertenencia de un usuario, su estatus de actividad y sus permisos correspondientes.

### Definición de Roles y Permisos ([authorization.ts](/src/lib/auth/authorization.ts))

*   **`administrator`:** Control total sobre configuraciones, clientes, proyectos, colaboradores, registros de horas y reportes.
*   **`supervisor`:** Visibilidad sobre los miembros de su equipo de trabajo, visualización de reportes específicos y administración/aprobación de horas.
*   **`employee`:** Creación y visualización exclusiva de su propia información de perfil y registros individuales de horas laboradas.

### Flujo de Autorización del Dashboard

```mermaid
flowchart TD
  Inicio[Petición a /dashboard] --> Session[getServerSession]
  Session -->|No Autenticado| Login[Redirigir a /auth/login]
  Session -->|Autenticado| Parallel[Consulta Paralela: User & Member Context]
  Parallel --> Context{¿Existe Registro de Miembro & Tenant?}
  Context -->|No| NoOrg[Render: Access Denied - Sin Organización]
  Context -->|Sí| Role{¿Tiene Rol Asignado?}
  Role -->|No| NoRole[Render: Access Denied - Sin Rol Asignado]
  Role -->|Sí| Render[Renderizar UI del Panel]
  Render --> Menu[getSidebarItems según role.code]
  Render --> Policy[Verificación fina mediante AuthorizationPolicy]
```

### Capa de Transferencia de Datos (DTO)

Para evitar exponer campos internos de base de datos directos (como fechas del sistema, campos de auditoría, etc.) y prevenir el acoplamiento con Drizzle en la UI, el contexto utiliza la interfaz `UserContextDto` ([user-context.dto.ts](/src/lib/auth/user-context.dto.ts)). 
La función `mapToUserContextDto` desacopla estas entidades a objetos atómicos seguros que representan el estado consolidado de la sesión:
*   `user` (id, name, email, image)
*   `member` (id, isActive)
*   `tenant` (id, name, slug, status, logoUrl)
*   `role` (id, code, name, isSystem)

---

## 6. Desarrollo de Nuevas Features

Cuando se deba implementar una nueva característica (ej: `employees`, `projects`, `clients`, `timesheets`, `billing`), se debe seguir el patrón de diseño Feature-Based.

### Estructura de Carpetas de una Feature

```text
src/features/<feature-name>/
├── actions/             # Server Actions que sirven como entrypoints seguros del cliente
├── components/          # Componentes de presentación locales de la característica
├── schemas/             # Esquemas de validación Zod específicos
├── services/            # Lógica de negocio y servicios
│   ├── <feature>.service.ts
│   └── <feature>.repository.ts (opcional si es interno de la feature)
└── types/               # Definiciones TypeScript locales de la feature
```

### Proceso de Implementación

```mermaid
flowchart TD
  Step1[1. Definir Schema en src/db/schema] --> Step2[2. Generar y Ejecutar Migración Drizzle]
  Step2 --> Step3[3. Crear Repositorio en src/lib/repositories]
  Step3 --> Step4[4. Crear Zod Schemas de Feature en schemas/]
  Step4 --> Step5[5. Implementar Feature Service en services/]
  Step5 --> Step6[6. Crear Server Actions en actions/]
  Step6 --> Step7[7. Diseñar Componentes en components/]
  Step7 --> Step8[8. Enlazar en app/ como Página o Ruta]
```

---

## 7. Convenciones del Proyecto

Para mantener el orden y la uniformidad de la base de código, se definen las siguientes reglas de nomenclatura:

### 1. Nomenclatura de Archivos y Carpetas

*   **PascalCase (Mayúscula inicial):** Para componentes React y elementos de interfaz de usuario.
    *   *Ejemplo:* `LoginForm.tsx`, `SidebarPreview.tsx`
*   **kebab-case (Minúsculas con guion medio):** Para nombres de directorios en `app`, layouts, y archivos de rutas Next.js.
    *   *Ejemplo:* `app/login/forgot-password/page.tsx`, `auth-schema.ts`
*   **dot-notation (Puntos de extensión):** Para identificar el propósito del archivo dentro de la arquitectura técnica.
    *   *Ejemplo:* `auth.schema.ts`, `member.repository.ts`, `auth.service.ts`

### 2. Convenciones de Código (TypeScript)

*   **camelCase:** Para nombres de variables, funciones, métodos e instancias.
    *   *Ejemplo:* `signUpAction`, `getCurrentUserContext()`, `authRepository`
*   **Interfaces con prefijo "I":** Cuando definan un contrato para inyección de dependencias o inversión de control.
    *   *Ejemplo:* `IMemberRepository`, `IUserRepository`
*   **snake_case:** Reservado exclusivamente para nombres físicos de tablas, columnas y claves de base de datos relacional dentro de los esquemas Drizzle.
    *   *Ejemplo:* `tenant_members`, `user_id`, `created_at`

---

## 8. Grafo de Dependencias Permitidas

Para evitar dependencias circulares y mantener un acoplamiento laxo, los imports deben fluir estrictamente hacia abajo.

```mermaid
flowchart TD
  App["app/ (Páginas y Enrutamiento)"] --> Features["src/features/ (Funcionalidades)"]
  Features --> Shared["src/shared/ (UI / Tipos Compartidos)"]
  Features --> Lib["src/lib/ (Infraestructura / Repositorios)"]
  Lib --> DB["src/db/ (Esquemas / Drizzle Client)"]
  Shared --> Lib
  Lib --> Emails["src/emails/ (Correos)"]
```

> [!IMPORTANT]
> **Regla de Dependencias Inversas:** Ningún archivo dentro de `src/db`, `src/lib` o `src/shared` puede importar nada procedente de `src/features` o de la carpeta `app`. Romper esta regla causa acoplamiento cíclico e impide la reutilización del código.

---

## 9. Implementación de Principios de Diseño en este Proyecto

Este proyecto no implementa patrones de diseño como abstracciones teóricas, sino como soluciones de código concretas:

### Separation of Concerns (Separación de Preocupaciones)
La UI ([LoginForm.tsx](/src/features/auth/components/LoginForm.tsx)) solo interactúa con estados de formulario y la llamada visual de envío. No sabe cómo se almacena un registro, ni cómo se valida la contraseña en base de datos. Esto permite modificar la interfaz sin riesgo de romper el motor relacional.

### Single Responsibility (Responsabilidad Única)
Cada clase y función tiene un único propósito. Por ejemplo, [AuthEmailService](/src/emails/services/AuthEmailService.ts) se dedica exclusivamente a dar formato y despachar los correos de verificación y restablecimiento de contraseña. Si cambia el motor de envío (Resend a Nodemailer), la lógica de negocio de login no se ve afectada.

### Dependency Inversion (Inversión de Dependencias)
Los servicios de negocio no instancian directamente a sus repositorios concretos. En [AuthService](/src/features/auth/services/auth.service.ts#L12-L13), el constructor declara explícitamente recibir un contrato que satisfaga `IAuthRepository`:
```typescript
class AuthService {
  constructor(private authRepository: IAuthRepository) {}
  ...
}
```
Esto permite inyectar repositorios falsos (Mocking) durante pruebas unitarias, desacoplando el código del motor PostgreSQL real.

### Repository Pattern (Patrón Repositorio)
Las consultas a la base de datos están abstraídas de la lógica de negocio en clases como [MemberRepository](/src/lib/repositories/member.repository.ts). Si en el futuro es necesario realizar optimizaciones de rendimiento SQL, agregar capas de caché (Redis), o cambiar de ORM, toda la modificación queda encapsulada en la clase repositorio.

### DTO Pattern (Objeto de Transferencia de Datos)
El uso de [UserContextDto](/src/lib/auth/user-context.dto.ts) como el único tipo de retorno para la sesión de usuario asegura que la UI nunca trabaje con objetos directos de la base de datos PostgreSQL, protegiendo información confidencial y garantizando que cambios en las tablas no rompan los componentes visuales de manera directa.
# Next-app

Proyecto desarrollado con **Next.js**, **Better Auth**, **Drizzle ORM** y **PostgreSQL**, siguiendo una arquitectura modular basada en Features.

---

# 🚀 Getting Started

## 1. Clone the repository

```bash
git clone <repository-url>
cd <project-name>
```

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://neondb_........_=require
BETTER_AUTH_SECRET=your-secret-key
BETTER_AUTH_URL=http://localhost:3000
RESEND_API_KEY=your-resend-api-key
```

## 4. Generate Drizzle migrations

```bash
npx drizzle-kit generate
```

## 5. Run Drizzle migrations

```bash
npx drizzle-kit migrate
```

## 6. Open Drizzle Studio

```bash
npx drizzle-kit studio
```

---

# 🛠️ Technologies

The project is built using a modern stack focused on security, scalability and maintainability.

| Technology | Description |
|------------|-------------|
| Next.js 16 | React Framework using App Router and Server Components |
| Better Auth | Authentication and session management |
| Drizzle ORM | Type-safe ORM for PostgreSQL |
| PostgreSQL | Relational database |
| Resend | Transactional email service |
| Zod | Schema validation |
| React Hook Form | Form management |
| Tailwind CSS 4 | Utility-first CSS framework |
| React Hot Toast | Toast notifications |

---

# 📁 Project Structure

```text
src/
├── db/
│   ├── schema/
│   │   ├── auth-schema.ts
│   │   └── index.ts
│   └── index.ts
│
├── emails/
│   ├── config/
│   ├── services/
│   ├── templates/
│   └── types/
│
├── features/
│   └── auth/
│       ├── actions/
│       ├── components/
│       ├── schemas/
│       ├── services/
│       └── types/
│
├── lib/
│   ├── auth/
│   │   ├── auth-client.ts
│   │   ├── auth-server.ts
│   │   └── auth.ts
│   ├── repositories/
│   │   ├── member.repository.ts
│   │   └── user.repository.ts
│   └── utils.ts
│
└── shared/
    └── components/
        ├── forms/
        ├── typography/
        └── ui/
```

---

# 🏗️ Architecture

The project follows a **Feature-Based Architecture** with shared reusable components.

| Folder | Responsibility |
|---------|----------------|
| `src/db` | Database configuration and Drizzle schemas |
| `src/emails` | Email templates, configuration and Resend integration |
| `src/features` | Domain modules (currently only `auth`) |
| `src/lib` | Global libraries and Better Auth configuration |
| `src/shared` | Reusable UI components, forms and typography |

---

# 🔐 Authentication

Authentication is implemented using **Better Auth** with **Email & Password** and mandatory email verification.

## Configuration

Located at:

```text
src/lib/auth/auth.ts
```

Uses the **Drizzle Adapter** to persist users in PostgreSQL.

## Sessions

Sessions are automatically managed by Better Auth using secure HTTP cookies through the `nextCookies` plugin.

## Route Protection

Protected pages use:

```ts
requireAuth()
```

located in:

```text
src/lib/auth/auth-server.ts
```

## Login Flow

```
LoginForm
      │
      ▼
signInAction
      │
      ▼
AuthService.login()
      │
      ▼
auth.api.signInEmail()
```

## Password Recovery

Two-step flow:

1. Request password reset
2. Reset password using a secure token

## Email Service

Emails are sent using **Resend** through:

```text
src/emails/services/EmailService.ts
```

---

# 🗄️ Database

Database engine:

- PostgreSQL

Current schema:

```text
src/db/schema/auth-schema.ts
```

## Tables

### users

Stores user information.

- id
- name
- email
- email_verified
- image

### sessions

Stores active sessions.

- token
- expires_at
- ip_address
- user_agent

### accounts

Stores authentication credentials.

- password hash
- OAuth providers
- access tokens

### verifications

Stores temporary tokens for:

- Email verification
- Password reset

## Relationships

```
User
 ├── Sessions (1:N)
 └── Accounts (1:N)
```

---

# ⚡ Server Actions

Located at:

```text
src/features/auth/actions/auth-actions.ts
```

Available actions:

- `signUpAction`
- `signInAction`
- `forgotPasswordAction`
- `setPasswordAction`

Each action:

1. Validates input using Zod
2. Calls the Service Layer
3. Returns a standardized response

---

# 🧩 Components

## Auth Components

- RegisterForm
- LoginForm
- ForgotPasswordForm
- SetPasswordForm

## Shared UI

- GuestNavigation
- Header *(typo, should be Header)*
- Logo

## Form Components

- FormInput
- FormError
- FormSubmit
- FormLabel

## Typography

- Heading

---

# 📝 Forms

All forms are built using:

- React Hook Form
- Zod Resolver

## Registration

Fields:

- Name
- Email
- Password
- Password Confirmation

Validation:

- Password confirmation
- Email format

## Login

Fields:

- Email
- Password

Validation:

- Required fields
- Email format

## Forgot Password

Field:

- Email

## Reset Password

Fields:

- New Password
- Password Confirmation

---

# ✅ Zod Schemas

Located at:

```text
src/features/auth/schemas/authSchema.ts
```

Available schemas:

- SignUpSchema
- SignInSchema
- ForgotPasswordSchema
- SetPasswordSchema

---

# 🌎 Environment Variables

```env
DATABASE_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
RESEND_API_KEY=
```

| Variable | Description |
|----------|-------------|
| DATABASE_URL | PostgreSQL connection string |
| BETTER_AUTH_SECRET | Secret used to sign authentication cookies |
| BETTER_AUTH_URL | Base URL of the application |
| RESEND_API_KEY | API Key for Resend |

---

# 🔄 Complete Login Flow

```text
User
 │
 ▼
Open /auth/login
 │
 ▼
LoginForm
 │
 ▼
Submit
 │
 ▼
signInAction
 │
 ▼
Validate with SignInSchema
 │
 ▼
AuthService.login()
 │
 ▼
AuthRepository
 │
 ▼
auth.api.signInEmail()
 │
 ▼
Better Auth validates credentials
 │
 ▼
Session created
 │
 ▼
HTTP Cookies generated
 │
 ▼
Redirect to /dashboard
 │
 ▼
requireAuth()
 │
 ▼
Dashboard
```

---