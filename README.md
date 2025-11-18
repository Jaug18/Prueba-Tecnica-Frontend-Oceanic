# Dashboard ERP Oceanic

Sistema de gestión empresarial desarrollado con Vue.js 3 y TypeScript como prueba técnica frontend.

## Tecnologías Utilizadas

- Vue.js 3 + TypeScript
- Vite
- Chart.js + Vue ChartJS
- Tailwind CSS
- Radix Vue
- Cypress (E2E Testing)

## Instalación

```bash
# Clonar repositorio
git clone <repository-url>
cd prueba-tecnica-frontend

# Instalar dependencias
npm install
```

## Comandos

### Servidor de Desarrollo

```bash
npm run dev
```

Aplicación disponible en: `http://localhost:5173`

### Build de Producción

```bash
npm run build
```

### Preview de Producción

```bash
npm run preview
```

### Verificar Tipos TypeScript

```bash
npm run type-check
```

### Pruebas E2E

```bash
# Modo headless (CI/CD)
npm run test:e2e

# Modo interactivo (desarrollo)
npm run test:e2e:dev
```

## Pruebas E2E

El proyecto incluye 29 pruebas end-to-end con Cypress que validan:

- Estructura y navegación del dashboard
- Sidebar con 5 items de menú y badges
- 3 tarjetas de estadísticas con datos
- Gráfico de barras (Cuentas por cobrar)
- Gráfico circular (Balance)
- Tema oscuro/claro
- Menú de usuario
- Responsive design
- Performance (carga menor a 3 segundos)

### Resultados

```text
Tests:        29
Passing:      29
Failing:      0
Duration:     ~50 segundos
Success Rate: 100%
```

## Estructura del Proyecto

```text
src/
├── components/
│   ├── dashboard/          # StatsCard, BarChart, PieChart, ChartSkeleton
│   ├── layout/             # AppSidebar, DashboardLayout
│   └── ui/                 # Componentes Radix Vue (button, dropdown, sidebar, etc.)
├── views/
│   └── Dashboard.vue       # Vista principal
├── utils/
│   └── formatters.ts       # Funciones de formateo
├── lib/
│   └── utils.ts            # Utilidades generales
├── assets/                 # Estilos CSS
├── App.vue
└── main.ts

cypress/
└── e2e/
    └── dashboard.cy.ts     # 29 tests E2E
```

## Características Principales

- Dashboard interactivo con estadísticas en tiempo real
- 3 tarjetas de estadísticas (Ventas, Recaudos, Gastos)
- Gráfico de barras con 3 categorías
- Gráfico circular con porcentajes
- Sidebar con navegación y badges
- Tema oscuro/claro
- Diseño responsive
- Animaciones y skeleton loaders
- Componentes reutilizables con TypeScript

## Requisitos del Sistema

- Node.js 20.19.0 o superior
- npm o yarn
- Navegador moderno (Chrome, Firefox, Safari, Edge)

