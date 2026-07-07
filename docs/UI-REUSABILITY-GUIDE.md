# 🧩 Guía de Reutilización Arquitectónica de UI - SISREGA

Este documento define la estrategia, el catálogo y las reglas mandatorias de reutilización del sistema de diseño y componentes del frontend en **SISREGA**. Sirve como referencia obligatoria para desarrolladores y agentes de IA (como Gemini) al momento de diseñar o implementar nuevas vistas, flujos o ajustes visuales.

---

## 1. Resumen Arquitectónico del Frontend UI

La capa de presentación de SISREGA está construida sobre **Next.js (App Router)** utilizando **Tailwind CSS v4** para estilos visuales. Sigue una segregación estricta de dos niveles:

```text
src/
├── shared/components/       <-- Componentes Atómicos (Independientes del dominio de negocio)
│   ├── ui/                  <-- Primitivas de interfaz (Botón, Logo, etc.)
│   ├── typography/          <-- Control tipográfico centralizado (Heading, Text)
│   └── forms/               <-- Sistema de interacción de datos
│
└── features/                <-- Módulos de Negocio Autocontenidos
    └── auth/components/     <-- Componentes exclusivos de la lógica comercial de autenticación
```

### Principios Fundamentales
1.  **Independencia del Dominio (Shared):** Los componentes dentro de `src/shared/components/` son puros; no contienen lógica de negocio, no conocen llamadas a Server Actions específicas, ni importan esquemas de validación particulares.
2.  **Encapsulamiento Comercial (Features):** Los componentes de negocio residen en `src/features/<feature>/components/` y son los encargados de acoplar la UI compartida con la lógica de formularios (`react-hook-form` + `zod`) y las mutaciones del servidor (`Server Actions`).
3.  **Composición sobre Configuración:** Se prefiere el uso del patrón de composición de React y polimorfismo (`asChild` vía `@radix-ui/react-slot`) antes que la creación de múltiples variaciones del mismo componente mediante propiedades booleanas complejas.

---

## 2. Inventario de Componentes Categorizados (Excluyendo Dashboard)

### Categoría A: UI Primitives (Shared)
Componentes visuales puros reutilizables en cualquier módulo del sistema.

*   **[Button.tsx](/src/shared/components/ui/Button.tsx):**
    *   *Propósito:* Botón de interacción estándar de la plataforma.
    *   *Props clave:* `variant` (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`), `size` (`default`, `sm`, `lg`, `icon`), y `asChild` (polimorfismo Radix Slot).
*   **[Logo.tsx](/src/shared/components/ui/Logo.tsx):**
    *   *Propósito:* Renderizado consistente de la marca SISREGA.
    *   *Props clave:* `variant` (`default`, `light`).
*   **[Header.tsx](/src/shared/components/ui/Header.tsx):**
    *   *Propósito:* Barra de encabezado del layout público.
*   **[GuestNavigation.tsx](/src/shared/components/ui/GuestNavigation.tsx):**
    *   *Propósito:* Enlaces de navegación rápida para usuarios no autenticados.

### Categoría B: Sistema de Tipografía (Shared)
Controlador semántico de textos para garantizar una jerarquía visual homogénea.

*   **[Heading.tsx](/src/shared/components/typography/Heading.tsx):**
    *   *Propósito:* Renderiza encabezados semánticos (`h1` a `h6`) con mapeo visual unificado.
    *   *Props clave:* `level` (1-6), `weight` (`normal`, `medium`, `semibold`, `bold`, etc.), `uppercase` (boolean).
*   **[Text.tsx](/src/shared/components/typography/Text.tsx):**
    *   *Propósito:* Renderiza texto de párrafo estándar.
    *   *Props clave:* `variant` (`body`, `muted`, `caption`, `small`), `as` (`p`, `span`, `div`).

### Categoría C: Form System (Shared)
Componentes atómicos para construir formularios accesibles e integrados.

*   **[Form.tsx](/src/shared/components/forms/Form.tsx):**
    *   *Propósito:* Envoltura del formulario HTML con estilos de espaciado estándar.
*   **[FormLabel.tsx](/src/shared/components/forms/FormLabel.tsx):**
    *   *Propósito:* Etiqueta de texto descriptiva asociada a un input.
*   **[FormInput.tsx](/src/shared/components/forms/FormInput.tsx):**
    *   *Propósito:* Entrada de texto reactiva que soporta iconos y propagación de referencias (`forwardRef`).
    *   *Props clave:* `icon` (LucideIcon).
*   **[FormSubmit.tsx](/src/shared/components/forms/FormSubmit.tsx):**
    *   *Propósito:* Botón de envío de formulario con loader de estado pendiente integrado (`isLoading`).
*   **[FormError.tsx](/src/shared/components/forms/FormError.tsx):**
    *   *Propósito:* Alerta semántica para visualización de errores de validación de campos.

### Categoría D: Feature Components (Auth)
Componentes acoplados al dominio comercial de autenticación.

*   **[LoginForm.tsx](/src/features/auth/components/LoginForm.tsx):** Formulario para captura de credenciales e inicio de sesión.
*   **[RegisterForm.tsx](/src/features/auth/components/RegisterForm.tsx):** Formulario para la creación de nuevas cuentas de usuario.
*   **[ForgotPasswordForm.tsx](/src/features/auth/components/ForgotPasswordForm.tsx):** Formulario para solicitud de recuperación de contraseña.
*   **[SetPasswordForm.tsx](/src/features/auth/components/SetPasswordForm.tsx):** Formulario de restablecimiento de contraseña mediante token.
*   **[BrandPanel.tsx](/src/features/auth/components/BrandPanel.tsx):** Panel lateral informativo con las propuestas de valor y logo (oculto en móviles).
*   **[LoginPageClient.tsx](/src/features/auth/components/LoginPageClient.tsx):** Envoltura cliente que organiza el flujo visual y diseño de pantalla partida (LoginForm + BrandPanel).

---

## 3. Análisis de Reutilización Real y Limitaciones

### `Button` (Shared/UI)
*   **Contexto Actual:** Usado en formularios de autenticación y componentes visuales públicos.
*   **Uso Futuro:** Debe ser la primitiva exclusiva para cualquier acción interactiva del sistema (enlaces estilizados, triggers de modales, botones de formularios).
*   **Limitaciones:** La variante `outline` tiene un borde acoplado a la paleta de colores de SISREGA (`border-brand-border`), limitando su uso en marcas secundarias sin extender la clase.

### `Heading` & `Text` (Shared/Typography)
*   **Contexto Actual:** Usados en la cabecera del login y recuperación de contraseña.
*   **Uso Futuro:** Obligatorio para cualquier renderizado de texto.
*   **Limitación:** El componente `Heading` tiene por defecto la propiedad `uppercase = true`. Si un diseño requiere un encabezado de sección de tamaño grande pero en formato normal (Sentence Case), se debe indicar de forma explícita `uppercase={false}`.

### `FormLabel` (Shared/Forms)
*   **Contexto Actual:** Usado en todos los inputs de los formularios de autenticación.
*   **Uso Futuro:** Reutilizar en cualquier flujo que requiera entrada de datos.
*   **Limitación:** La tipografía está forzada a `text-lg`. Para formularios muy densos en datos, se recomienda extender o sobrescribir el tamaño usando `className` externo (soportado gracias al wrapper de mezcla `cn`).

---

## 4. Detección de Duplicación Visual y Lógica

1.  **Validación e Interfaces de Password Confirmation:**
    *   *Duplicación:* Los componentes `RegisterForm.tsx` y `SetPasswordForm.tsx` duplican campos de entrada HTML para la confirmación de contraseña, así como validaciones refinadas de Zod correspondientes en `auth.schema.ts`.
    *   *Solución:* Aunque es lógica repetida, se mantiene aislada en los componentes locales para evitar el acoplamiento de estados cruzados de formularios.
2.  **Duplicación de Estructuras Grid de Login:**
    *   *Duplicación:* El layout de pantalla partida que divide la sección de formularios y la sección de marca (`BrandPanel`) se renderiza de manera independiente.
    *   *Recomendación:* Si en el futuro se introduce una vista de registro dedicada o restablecimiento dedicada que requiera la misma estética de pantalla partida, la composición de grid de `LoginPageClient.tsx` debe ser abstraída a un Layout Compartido público bajo `src/shared/components/layouts/`.

---

## 5. Reglas Mandatorias de Reutilización para Gemini e IA

Al momento de codificar, agregar interfaces o editar vistas, se **DEBEN** seguir las siguientes directrices sin excepciones:

### Regla 1: Construcción de Formularios
> [!IMPORTANT]
> **NO** utilices etiquetas HTML directas (`<form>`, `<input>`, `<label>`, `<button type="submit">`, `<p className="text-red-500">`) para la interacción de datos.
*   *Correcto:*
    ```tsx
    import { Form, FormLabel, FormInput, FormSubmit, FormError } from "@/components/forms";
    // ...
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormLabel htmlFor="email">Correo</FormLabel>
      <FormInput id="email" {...register("email")} />
      {errors.email && <FormError>{errors.email.message}</FormError>}
      <FormSubmit isLoading={isSubmitting}>Enviar</FormSubmit>
    </Form>
    ```

### Regla 2: Uso Semántico de Textos
> [!IMPORTANT]
> **NO** uses etiquetas de texto puras (`<h1>`, `<h2>`, `<h3>`, `<h4>`, `<p>`, `<span>`) con clases de estilos de tamaño ad-hoc. Usa la biblioteca de tipografía compartida.
*   *Correcto:*
    ```tsx
    import Heading from "@/components/typography/Heading";
    import Text from "@/components/typography/Text";
    // ...
    <Heading level={2} weight="semibold" uppercase={false}>
      Título de Sección
    </Heading>
    <Text variant="muted">Descripción corta.</Text>
    ```

### Regla 3: Interacciones y Botones
> [!IMPORTANT]
> **NO** crees etiquetas `<button>` nativas con clases de Tailwind ad-hoc.
*   *Correcto:*
    ```tsx
    import { Button } from "@/shared/components/ui/Button";
    // ...
    <Button variant="outline" size="sm" onClick={handler}>
      Acción Secundaria
    </Button>
    ```

### Regla 4: Integración del Polimorfismo
> [!TIP]
> Si un enlace de Next.js (`<Link>`) necesita verse visualmente como un botón, utiliza la propiedad `asChild` del componente `Button` para evitar duplicación de JSX y estilos:
*   *Correcto:*
    ```tsx
    import { Button } from "@/shared/components/ui/Button";
    import Link from "next/link";
    // ...
    <Button variant="ghost" asChild>
      <Link href="/login">Ir a Iniciar Sesión</Link>
    </Button>
    ```

---

## 6. Mapa de Decisión de UI (UI Decision Guide)

Cuando se solicite implementar o modificar una interfaz de usuario, sigue el siguiente flujo de decisión jerárquico:

```mermaid
flowchart TD
  Start[Nuevo Requerimiento de UI] --> CheckType{¿Qué tipo de elemento es?}
  
  CheckType -->|Entrada de Datos / Campo / Submit| FormSys[Usa el Sistema de Formularios]
  CheckType -->|Título / Párrafo / Texto Muted| TypoSys[Usa la Capa de Tipografía]
  CheckType -->|Botón / Enlace visual de Botón| ButtonSys[Usa el Componente Button]
  CheckType -->|Específico de Dominio de Negocio| FeatureSys[Usa o crea en src/features/<feature>/components]

  FormSys --> FormAssert{¿Existe el campo atómico en shared/components/forms?}
  FormAssert -->|Sí| ReuseForm[Reutiliza FormInput, FormLabel, FormError]
  FormAssert -->|No| CreateForm[Extiende en shared/components/forms/]

  TypoSys --> TextAssert{¿Es título o texto común?}
  TextAssert -->|Título| HeadingComp[Usa Heading]
  TextAssert -->|Párrafo / Caption| TextComp[Usa Text]

  ButtonSys --> LinkAssert{¿Es navegación nativa de Next.js?}
  LinkAssert -->|Sí| RadixSlot[Usa Button asChild con Link interno]
  LinkAssert -->|No| PlainButton[Usa Button estándar]
```

---

## 7. Anti-Patrones de UI (Qué NO hacer)

*   ❌ **Bypass del Sistema de Diseño:** Escribir clases como `className="text-3xl font-extrabold text-blue-900 uppercase"` directamente sobre un elemento `<h1>` en lugar de usar `<Heading level={1} />`.
*   ❌ **Imports de Ruta Absoluta Incorrecta:** Escribir imports esquivando los path aliases (ej: `import { Button } from "../../../shared/components/ui/Button"` en lugar de `import { Button } from "@/shared/components/ui/Button"` o un alias centralizado).
*   ❌ **Duplicar Lógica de Carga:** Crear estados `const [loading, setLoading] = useState(false)` y meter loaders spinners locales en los botones, en lugar de usar la propiedad `isLoading` de `<FormSubmit />`.
*   ❌ **Contenedores Estáticos sin Margen:** Utilizar layouts con paddings y layouts rígidos que no sigan las directrices de los envoltorios semánticos de formularios (`Form`).
