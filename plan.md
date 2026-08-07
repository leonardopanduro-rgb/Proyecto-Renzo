# Excel Templates — Plan de Implementación V1

## Objetivo del proyecto

Construir una plataforma web para **visualizar y descargar plantillas de Excel**. El público objetivo son usuarios que llegan principalmente desde redes sociales (Instagram/TikTok), por lo que la experiencia debe ser rápida, visual y mobile-first.

Esta V1 es un **prototipo frontend** que servirá para validar visualmente el producto y su experiencia de usuario con clientes antes de invertir en backend.

---

## Alcance de la V1

**Incluido:**
- Catálogo de plantillas con datos simulados
- Búsqueda en tiempo real
- Filtros por categoría
- Página individual de cada plantilla
- Navegación completa con React Router
- Botón de descarga (simulado)
- Diseño responsive mobile-first
- Contador de descargas simulado
- Estados vacíos
- Página 404

**Excluido (futuro):**
- Backend / Spring Boot / API REST
- Base de datos (PostgreSQL)
- Autenticación / JWT
- Pagos
- Panel administrativo
- Servicios cloud (Vercel Blob, Supabase, Firebase)

---

## Stack

| Parte | Tecnología | Para qué |
|---|---|---|
| Frontend | React | Construir la interfaz |
| Lenguaje | TypeScript | Tipado y mejor organización |
| Build tool | Vite | Crear y ejecutar el proyecto |
| Estilos | Tailwind CSS | Diseño responsive |
| Navegación | React Router | Páginas y rutas |
| Datos simulados | TypeScript/JSON | Simular la futura BD |
| Estado | useState / useContext | Búsquedas, filtros, etc. |
| Iconos | Lucide React | Iconografía |
| Repositorio | GitHub | Control de versiones |
| Deploy | Vercel | Página pública |

---

## Arquitectura

```
CLIENTE / USUARIO
       ↓
    VERCEL
       ↓
   FRONTEND
   React + TypeScript
   Vite + Tailwind
       ↓
 ┌─────────┬──────────┬──────────┐
 Components  Pages    Services
                        ↓
                    MOCK DATA
                    (simulada)
```

### Flujo de datos

```
Pages (vistas completas)
  ↓
Components (piezas reutilizables de UI)
  ↓
Hooks (lógica de negocio, estado, efectos)
  ↓
Services (capa de abstracción de datos)
  ↓
Mock Data (datos simulados en TypeScript)
```

**¿Por qué esta separación?**

La capa `Service` actúa como intermediario entre los componentes y la fuente de datos. Los componentes y páginas **nunca** importan directamente `templates.ts`. Siempre pasan por `templateService.ts` a través de hooks.

Esto permite que en el futuro, al implementar el backend real, solamente se modifique `templateService.ts` para hacer `fetch()` a la API REST en lugar de leer datos locales, **sin tocar Pages ni Components**.

---

## Estructura de carpetas

```
excel-templates/
├── public/
│   ├── images/          # Previews de plantillas (.webp)
│   └── templates/       # Archivos .xlsx descargables
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── TemplateCard.tsx
│   │   ├── DownloadButton.tsx
│   │   └── Footer.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Templates.tsx
│   │   ├── TemplateDetail.tsx
│   │   └── NotFound.tsx
│   │
│   ├── data/
│   │   └── templates.ts
│   │
│   ├── services/
│   │   └── templateService.ts
│   │
│   ├── types/
│   │   └── template.ts
│   │
│   ├── hooks/
│   │   └── useTemplates.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## Rutas

| Ruta | Página | Descripción |
|---|---|---|
| `/` | Home | Landing page con hero, destacados, categorías |
| `/plantillas` | Templates | Catálogo completo con búsqueda y filtros |
| `/plantillas/:slug` | TemplateDetail | Detalle individual de una plantilla |
| `*` | NotFound | Página 404 |

---

## Componentes

### Navbar
- Logo/nombre de la marca
- Links de navegación (Inicio, Plantillas)
- Responsive: menú hamburguesa en móvil
- Sticky en scroll

### Hero
- Sección principal de la landing
- Título llamativo y subtítulo descriptivo
- CTA para explorar plantillas
- Visual atractivo con gradientes

### SearchBar
- Input de búsqueda con icono
- Filtra en tiempo real por título y descripción
- Diseño limpio y prominente

### CategoryFilter
- Botones/pills para filtrar por categoría
- Categorías: Todas, Finanzas, Negocios, Estudios, Productividad
- Estado activo visualmente diferenciado

### TemplateCard
- Preview de la plantilla (imagen)
- Título
- Categoría (badge)
- Descripción corta
- Contador de descargas
- Badge "Destacada" si aplica
- Click navega al detalle
- Hover con efecto sutil

### DownloadButton
- Botón prominente de descarga
- Si el archivo existe en `/public/templates/`, descarga
- Si no existe, muestra feedback elegante ("Próximamente")
- Icono de descarga

### Footer
- Links de navegación
- Créditos / copyright
- Redes sociales (placeholders)

---

## Modelo de datos

```typescript
export interface Template {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: Category;
  image: string;
  file: string;
  downloads: number;
  featured: boolean;
  features: string[];
}

export type Category = 'Finanzas' | 'Negocios' | 'Estudios' | 'Productividad';

export const CATEGORIES: Category[] = ['Finanzas', 'Negocios', 'Estudios', 'Productividad'];
```

---

## Funcionalidades

| Funcionalidad | Descripción |
|---|---|
| Catálogo de plantillas | Grid de cards con todas las plantillas |
| Búsqueda | Filtrado en tiempo real por texto |
| Filtros por categoría | Selección de categoría activa |
| Cards reutilizables | Componente `TemplateCard` usado en Home y Templates |
| Página individual | Vista detallada por slug con características |
| Navegación | React Router con rutas definidas |
| Botón de descarga | Descarga simulada con feedback visual |
| Plantillas destacadas | Sección en Home con `featured: true` |
| Contador de descargas | Número simulado, mostrado en card y detalle |
| Responsive | Mobile-first, funciona en 320px+ |
| Estados vacíos | Mensaje cuando no hay resultados de búsqueda |
| Página 404 | Ruta no encontrada con diseño personalizado |

---

## Diseño

### Principios
- **Moderna y minimalista**: Espacios amplios, tipografía limpia
- **Mobile-first**: Diseñada primero para pantallas pequeñas
- **Visual**: Orientada a descubrir recursos, no dashboard empresarial
- **CTAs claros**: Botones prominentes, acciones obvias
- **Jerarquía visual**: Lo importante se ve primero

### Paleta de colores
- Fondo oscuro principal con acentos vibrantes (esmeralda/verde azulado)
- Gradientes sutiles en hero y CTAs
- Cards con bordes sutiles y sombras suaves sobre fondo ligeramente más claro
- Badges de categoría con colores diferenciados

### Tipografía
- Google Fonts: Inter (clean, modern, legible)

### Público objetivo
- Usuarios de Instagram/TikTok
- Esperan experiencia tipo "tienda de recursos digitales"
- Atención corta → la web debe ser rápida de entender

---

## Futuro backend

### Transición de Mock Data a API REST

**Actualmente (V1):**
```
Component/Page → Hook → templateService → templates.ts (mock data)
```

**Futuro (V2+):**
```
Component/Page → Hook → templateService → fetch() → REST API → Spring Boot → PostgreSQL
```

### Cambios necesarios para la migración

Solo se modifica `src/services/templateService.ts`:

```typescript
// V1 — Mock Data
export async function getTemplates(): Promise<Template[]> {
  return templates; // importa de ../data/templates.ts
}

// V2 — API REST
export async function getTemplates(): Promise<Template[]> {
  const response = await fetch('/api/templates');
  return response.json();
}
```

**Pages y Components NO cambian.** Los hooks seguirán llamando a las mismas funciones del service, que ahora harán `fetch()` en lugar de retornar datos locales.

### Stack del backend futuro
- **Spring Boot** (Java) — API REST
- **PostgreSQL** — Base de datos
- **Archivos** — Vercel Blob o S3 para los .xlsx

---

## Fases de implementación

### Fase 1 — Creación del proyecto `[x]`
- [x] Inicializar proyecto con React + TypeScript + Vite
- [x] Configurar Tailwind CSS
- [x] Instalar React Router
- [x] Instalar Lucide React
- [x] Verificar: `npm run dev` funciona sin errores

**Criterios de aceptación:** El proyecto arranca en localhost sin errores.

---

### Fase 2 — Types + Mock Data `[x]`
- [x] Crear `src/types/template.ts` con la interfaz `Template` y tipo `Category`
- [x] Crear `src/data/templates.ts` con 8-10 plantillas simuladas realistas
- [x] Verificar: Sin errores TypeScript

**Criterios de aceptación:** Los tipos compilan correctamente y los datos mock son realistas.

---

### Fase 3 — Service Layer `[x]`
- [x] Crear `src/services/templateService.ts`
- [x] Implementar `getTemplates()`, `getTemplateBySlug()`, `getFeaturedTemplates()`, `getTemplatesByCategory()`
- [x] Crear `src/hooks/useTemplates.ts`
- [x] Verificar: Las funciones retornan datos correctos

**Criterios de aceptación:** Los componentes acceden a datos exclusivamente a través del service/hooks.

---

### Fase 4 — Componentes `[x]`
- [x] Navbar (responsive con menú móvil)
- [x] Hero (gradientes, CTA)
- [x] SearchBar
- [x] CategoryFilter
- [x] TemplateCard (con badge, contador, hover)
- [x] DownloadButton
- [x] Footer
- [x] Verificar: Componentes renderizan correctamente

**Criterios de aceptación:** Cada componente se ve correctamente y es reutilizable.

---

### Fase 5 — Páginas `[x]`
- [x] Home (`/`)
- [x] Templates (`/plantillas`)
- [x] TemplateDetail (`/plantillas/:slug`)
- [x] NotFound (`*`)
- [x] Configurar React Router en App.tsx
- [x] Verificar: Navegación entre páginas funciona

**Criterios de aceptación:** Todas las rutas cargan la página correcta.

---

### Fase 6 — Interacciones `[x]`
- [x] Búsqueda en tiempo real
- [x] Filtro por categorías
- [x] Cards clicables que navegan al detalle
- [x] Detalle dinámico por slug
- [x] Descarga de archivo (o feedback "próximamente")
- [x] Contador de descargas visible
- [x] Estado vacío cuando no hay resultados

**Criterios de aceptación:** Todas las interacciones funcionan fluidamente.

---

### Fase 7 — Responsive `[x]`
- [x] Verificar en 320px (móvil pequeño)
- [x] Verificar en tablet (~768px)
- [x] Verificar en desktop (~1280px)
- [x] Sin overflow horizontal
- [x] Menú hamburguesa funcional

**Criterios de aceptación:** La aplicación se ve correctamente en todos los breakpoints.

---

### Fase 8 — Calidad `[x]`
- [x] `npm run build` exitoso
- [x] Sin errores TypeScript
- [x] Sin warnings importantes
- [x] Rutas funcionan correctamente
- [x] README.md con instrucciones
- [x] Proyecto listo para Vercel

**Criterios de aceptación:** Build exitoso, proyecto desplegable.

