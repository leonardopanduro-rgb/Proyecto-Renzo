# Excel Templates

Plataforma web para visualizar y descargar nueve plantillas de Excel profesionales y editables.

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-blue)
![Vite](https://img.shields.io/badge/Vite-8.2-purple)

## 🚀 Inicio rápido

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Preview de producción
npm run preview
```

## 📁 Estructura del proyecto

```
src/
├── components/       # Componentes reutilizables (Navbar, Hero, TemplateCard, etc.)
├── pages/            # Páginas (Home, Templates, TemplateDetail, NotFound)
├── data/             # Datos simulados (mock data)
├── services/         # Capa de servicios (abstracción de datos)
├── types/            # Interfaces y tipos TypeScript
├── hooks/            # Custom hooks de React
├── App.tsx           # Componente raíz con rutas
└── main.tsx          # Entry point
```

## 🛣️ Rutas

| Ruta | Página | Descripción |
|---|---|---|
| `/` | Home | Landing page |
| `/plantillas` | Templates | Catálogo completo |
| `/plantillas/:slug` | TemplateDetail | Detalle de plantilla |
| `*` | NotFound | Página 404 |

## 🏗️ Arquitectura

```
Pages → Components → Hooks → Services → Mock Data
```

La capa `Services` permite reemplazar fácilmente los datos simulados por una API REST real sin modificar las páginas ni los componentes.

## 🎨 Stack

- **React** — Interfaz de usuario
- **TypeScript** — Tipado estático
- **Vite** — Build tool
- **Tailwind CSS v4** — Estilos
- **React Router** — Navegación
- **Lucide React** — Iconos

## 🌐 Deploy

El proyecto está configurado para ser desplegado en [Vercel](https://vercel.com):

1. Conecta el repositorio en Vercel
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`

El archivo `vercel.json` incluye el rewrite necesario para que las rutas de React Router funcionen al abrirse directamente.

## 📦 Contenido incluido

- 9 archivos `.xlsx` funcionales con datos de ejemplo, fórmulas y formato
- 9 vistas previas reales usadas en el catálogo
- Descargas verificadas desde la página de detalle
- Búsqueda, categorías, páginas relacionadas y estados vacíos

## 📋 Estado

La **V1 frontend está completa y lista para desplegarse**. No incluye backend, autenticación ni base de datos; el catálogo y los contadores siguen usando datos simulados.
