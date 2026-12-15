# agent.md

## Objetivo
Construir la interfaz de un portal de notas universitario (vista del estudiante), responsive y con vista de escritorio, con Angular y Tailwind CSS. Es una maqueta académica: solo frontend, con datos estáticos.

## Stack
- Angular, última versión estable: componentes standalone, signals, control flow (`@if`, `@for`), `ChangeDetectionStrategy.OnPush`.
- TypeScript en modo estricto. Sin `any`.
- Tailwind CSS v4. Estilos globales en `src/styles.css` (no SCSS).
- Sin librerías de UI. Iconos SVG inline.

## Configuración inicial
```bash
ng new portal-notas --style=css --routing --ssr=false
cd portal-notas
npm install tailwindcss @tailwindcss/postcss postcss
```
`.postcssrc.json`:
```json
{ "plugins": { "@tailwindcss/postcss": {} } }
```
`src/styles.css`:
```css
@import "tailwindcss";

@theme {
  --color-brand-light: #08a6de;
  --color-brand-dark: #004e96;
  --color-accent: #5b8def;
  --color-surface: #f7f7f7;
  --color-muted: #9a9a9a;
}
```

## Fuera de alcance
- Backend, API, `HttpClient`, base de datos.
- Login, autenticación o formularios que pidan credenciales.
- Datos reales de estudiantes o docentes.

## Estructura
```
src/app/
  core/
    models/       # interfaces
    data/         # datos estáticos (*.mock.ts)
    services/     # AcademicService: expone los datos como signals
  layout/
    shell/        # contenido + sidebar
    sidebar/
  features/
    dashboard/    # encabezado, tarjeta Notas, tarjeta Asistencia
  shared/
    card/
```

## Pantalla principal
**Encabezado:** código y nombre del estudiante, periodo activo y botón de menú (solo móvil y tablet). Fondo blanco, texto gris.

**Tarjeta "Notas":** botón "Ver Horario" (borde y texto `accent`, icono de impresora). Tabla: Código, Materia, Docente, Nota.

**Tarjeta "Asistencia":** tabla: Código, Materia, Docente, Asistencia (%).

**Sidebar**, a la derecha, degradado de `brand-light` a `brand-dark`, texto blanco:
1. Logo (placeholder).
2. Más opciones, Mi perfil, Salir.
3. Separador.
4. Ir a inicio.
5. Selector de carrera.
6. "Periodos": 2027-1, 2026-2, "Ver más periodos".

## Comportamiento
- Cambiar de periodo actualiza el encabezado y ambas tablas; el periodo activo se resalta.
- "Ver más periodos" despliega periodos anteriores.
- "Ver Horario" abre un modal con un horario estático.
- "Más opciones", "Mi perfil" y "Salir" son solo visuales.
- Periodo sin datos: mostrar "No hay materias registradas".

## Responsive (mobile first)
| Ancho | Layout |
|---|---|
| < 768px | Sidebar oculto como drawer desde la derecha, con overlay. Cada materia se muestra como tarjeta apilada. |
| 768px a 1023px | Sidebar como drawer. Tablas completas. |
| >= 1024px | Sidebar fijo a la derecha de 280px, sin botón de menú. Contenido centrado, máximo 1200px. Tarjetas apiladas a ancho completo. |

Sin scroll horizontal de página entre 360px y 1920px.

## Modelos
```ts
export interface Student { code: string; name: string; career: string; }
export interface Course {
  code: string;
  name: string;
  teacher: string;
  grade: number | null;
  attendance: number | null;
}
export interface Period { id: string; courses: Course[]; }
```
`null` se muestra como `—`.

## Datos estáticos
- Estudiante: `0000000`, "Estudiante Demo", Ingeniería de Sistemas.
- Periodo 2027-1:

| Código | Materia | Docente |
|---|---|---|
| 053523 | Comercio Electrónico | Docente A |
| 053492 | Ingeniería Web III | Docente B |
| 053531 | Taller de Graduación | Docente C |
| 050737 | Taller Transdisciplinario | Docente D |

- Periodo 2026-2: 4 materias ficticias.
- Notas y asistencia: valores ficticios, incluyendo algún `null`.
- Pie de página visible: "Maqueta académica con datos ficticios".

## Reglas de código
- Componentes pequeños; los datos entran por `input()` y los eventos salen por `output()`.
- Ningún dato escrito en los templates: todo viene de `core/data`.
- HTML semántico (`nav`, `main`, `table`, `th scope="col"`).
- Drawer y modal cierran con `Esc`; botones de icono con `aria-label`; foco visible.
- Clases de Tailwind en el template; evitar CSS propio y `@apply`.

## Criterios de aceptación
- `ng build` sin errores ni advertencias.
- Revisado a 360, 768, 1024 y 1440px.
- Cambio de periodo, drawer y modal funcionan.
