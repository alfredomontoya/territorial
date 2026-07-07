# Stack Tecnológico — Territorial

## Tecnologías principales

| Capa | Tecnología |
|------|-----------|
| Backend | Express + TypeScript |
| ORM | Prisma (SQLite por defecto, intercambiable a MySQL/SQL Server) |
| Frontend | React 19 + TypeScript (strict) |
| Build | Vite 6 |
| CSS | Tailwind CSS v3 + `darkMode: 'class'` |
| Estado servidor | TanStack React Query |
| Router | React Router v7 |
| Mapas | `leaflet` + `react-leaflet` (OpenStreetMap, sin API key) |
| Validación | Zod (lado servidor y cliente) |
| Formularios | React Hook Form + `@hookform/resolvers` |
| HTTP Client | Axios |
| Estructura | Monorepo npm workspaces (`packages/server`, `packages/client`) |

---

## Paleta de colores — Territorial

| Token | Light | Dark | Uso |
|-------|-------|------|-----|
| `primary-50` a `primary-950` | Emerald (Tailwind) | Emerald (Tailwind) | Botones, acentos, sidebar |
| `sidebar-bg` | `primary-800` | `primary-950` | Sidebar |
| `sidebar-text` | `text-white` | `text-slate-100` | Texto en sidebar |
| `navbar-bg` | `white` | `slate-900` | Navbar |
| `main-bg` | `slate-50` | `slate-900` | Fondo principal |
| `card-bg` | `white` | `slate-800` | Tarjetas |

### Modo oscuro
- Auto: sigue `prefers-color-scheme` del sistema
- Toggle manual en navbar (🌙/☀️)
- Persiste en `localStorage` con clave `territorial-theme`
- Implementado con `darkMode: 'class'` en Tailwind

---

## Arquitectura del proyecto

```
registro-terreno/
├── packages/
│   ├── server/
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes/
│   │   │   │   ├── persona.routes.ts
│   │   │   │   ├── terreno.routes.ts
│   │   │   │   ├── propiedad.routes.ts
│   │   │   │   └── auth.routes.ts
│   │   │   ├── controllers/
│   │   │   │   ├── persona.controller.ts
│   │   │   │   ├── terreno.controller.ts
│   │   │   │   ├── propiedad.controller.ts
│   │   │   │   └── auth.controller.ts
│   │   │   ├── middleware/
│   │   │   │   ├── errorHandler.ts
│   │   │   │   └── validate.ts
│   │   │   └── lib/
│   │   │       └── prisma.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   └── client/
│       ├── src/
│       │   ├── main.tsx
│       │   ├── App.tsx
│       │   ├── routes.tsx
│       │   ├── index.css
│       │   ├── components/
│       │   │   ├── layout/
│       │   │   │   ├── DashboardLayout.tsx
│       │   │   │   ├── Navbar.tsx
│       │   │   │   ├── Sidebar.tsx
│       │   │   │   └── Footer.tsx
│       │   │   ├── ui/           # primitives: Button, Input, Select, Modal, Table
│       │   │   ├── map/          # MapPicker, MapView, LandsMapView
│       │   │   └── features/
│       │   │       ├── personas/  # PersonaForm, PersonaTable, SearchableSelect
│       │   │       └── terrenos/  # TerrenoForm, TerrenoTable
│       │   ├── hooks/
│       │   │   ├── useTheme.tsx
│       │   │   ├── useSidebar.tsx
│       │   │   ├── usePersonas.ts
│       │   │   └── useTerrenos.ts
│       │   ├── api/
│       │   │   ├── client.ts     # axios instance
│       │   │   ├── personas.ts
│       │   │   └── terrenos.ts
│       │   ├── pages/
│       │   │   ├── Dashboard.tsx
│       │   │   ├── Personas/
│       │   │   │   ├── PersonasPage.tsx
│       │   │   │   ├── PersonaCreatePage.tsx
│       │   │   │   ├── PersonaDetailPage.tsx
│       │   │   │   └── PersonaEditPage.tsx
│       │   │   ├── Terrenos/
│       │   │   │   ├── TerrenosPage.tsx
│       │   │   │   ├── TerrenoCreatePage.tsx
│       │   │   │   ├── TerrenoDetailPage.tsx
│       │   │   │   └── TerrenoEditPage.tsx
│       │   │   └── Configuracion/
│       │   └── types/
│       │       ├── persona.ts
│       │       ├── terreno.ts
│       │       ├── propiedad.ts
│       │       └── api.ts
│       ├── tailwind.config.js
│       ├── tsconfig.json
│       ├── vite.config.ts
│       └── index.html
├── stack.md
├── AGENTS.md
├── package.json
├── tsconfig.base.json
└── .gitignore
```

---

## Base de Datos — Modelo completo

### Enums

```prisma
enum EstadoCivil { SOLTERO, CASADO, DIVORCIADO, VIUDO, CONVIVIENTE }
enum Expedido { SANTA_CRUZ, LA_PAZ, COCHABAMBA, CHUQUISACA, ORURO, POTOSI, TARIJA, BENI, PANDO, EXTRANJERO }
enum EstadoPropiedad { AC, HI }
```

### Persona

| Campo | Tipo | Restricciones |
|-------|------|---------------|
| id | String (uuid) | PK |
| nroDocumento | String | UNIQUE, NOT NULL |
| expedido | Expedido (enum) | NOT NULL |
| nombres | String | NOT NULL |
| apellidoPaterno | String | NOT NULL |
| apellidoMaterno | String | NOT NULL |
| email | String? | nullable |
| telefono | String? | nullable |
| estadoCivil | EstadoCivil (enum) | NOT NULL |
| fechaNacimiento | DateTime | NOT NULL |
| direccion | String? | nullable |
| latitud | Float? | nullable |
| longitud | Float? | nullable |
| activo | Boolean | default true |
| createdAt | DateTime | auto |
| updatedAt | DateTime | auto |

### Terreno

| Campo | Tipo | Restricciones |
|-------|------|---------------|
| id | String (uuid) | PK |
| nroInmueble | String | NOT NULL |
| codCatastral | String? | nullable |
| distrito | String | NOT NULL |
| uv | String? | nullable |
| mz | String? | nullable |
| nroLote | String | NOT NULL |
| superficiePlano | Float? | nullable |
| superficieMensura | Float? | nullable |
| latitud | Float? | nullable |
| longitud | Float? | nullable |
| activo | Boolean | default true |
| createdAt | DateTime | auto |
| updatedAt | DateTime | auto |

### Propiedad

| Campo | Tipo | Restricciones |
|-------|------|---------------|
| id | String (uuid) | PK |
| terrenoId | String (FK → Terreno) | NOT NULL, index |
| personaId | String (FK → Persona) | NOT NULL, index |
| fechaInicio | DateTime | NOT NULL |
| fechaFin | DateTime? | nullable |
| estado | EstadoPropiedad (enum) | default AC |
| activo | Boolean | default true |
| createdAt | DateTime | auto |
| updatedAt | DateTime | auto |

Unique: `@@unique([terrenoId, personaId, fechaInicio])`

### RBAC

| Modelo | Descripción |
|--------|-------------|
| `Module` | Módulo del sistema (ej: "Propietarios", "Terrenos") |
| `Permission` | Acción dentro de módulo (ej: "propietarios.crear") |
| `Role` | Agrupación de permisos |
| `RolePermission` | M:N Role ↔ Permission |
| `User` | Usuario del sistema |
| `UserRole` | M:N User ↔ Role |

### Reglas de negocio

1. **Propiedad**: cuando un terreno se transfiere a otra persona, la Propiedad actual pasa a estado `HI` con `fechaFin` asignada, y se crea una nueva Propiedad con `AC`.
2. **onDelete: Restrict** en Propiedad → no se puede eliminar Persona o Terreno si tiene propiedades registradas.
3. **activo**: todos los modelos tienen `activo` para baja lógica. `dar_de_baja` = set activo=false. `dar_de_alta` = set activo=true.

---

## API REST

```
GET    /api/personas?search=&page=&limit=
POST   /api/personas
GET    /api/personas/:id
PUT    /api/personas/:id
DELETE /api/personas/:id

GET    /api/terrenos?personaId=&search=&page=&limit=
POST   /api/terrenos
GET    /api/terrenos/:id
PUT    /api/terrenos/:id
DELETE /api/terrenos/:id

GET    /api/propiedades?terrenoId=&personaId=
POST   /api/propiedades
PUT    /api/propiedades/:id   (para cambiar estado a HI)

POST   /api/auth/login
POST   /api/auth/register
GET    /api/auth/me
```

---

## Layout de la aplicación

```
┌──────────────────────────────────────────────────────┐
│ Navbar (h-16) — white/slate-900                      │
│ ┌──────┬────────────────────┬──────────────┬──────┐ │
│ │ ☰    │ 📋 Propietarios   │ 🔍 Buscar…   │ 👤 A │ │  ← 🌙/☀️ toggle
│ └──────┴────────────────────┴──────────────┴──────┘ │
├──────────┬───────────────────────────────────────────┤
│ Sidebar  │  Main Content (overflow-y-auto)           │
│ emerald  │                                            │
│ ┌──────┐ │  ┌──────────────────────────────────┐     │
│ │ 🏛️   │ │  │  Cards / Tables / Forms          │     │
│ │ Terr.│ │  │  (scroll independiente)          │     │
│ ├──────┤ │  │                                  │     │
│ │ 📊   │ │  └──────────────────────────────────┘     │
│ │ 👤   │ │                                            │
│ │ 🏠   │ │                                            │
│ │ 📋   │ │                                            │
│ ├──────┤ │                                            │
│ │ ⚙️   │ │                                            │
│ └──────┘ │                                            │
├──────────┴───────────────────────────────────────────┤
│ Footer (h-12) — © 2026 Territorial                   │
└──────────────────────────────────────────────────────┘
```

### Comportamiento responsive

| Tamaño | Breakpoint | Sidebar |
|--------|-----------|---------|
| XL | ≥ 1280px | Expandido w-64 |
| LG | ≥ 1024px | Expandido w-64 |
| MD | ≥ 768px | Minimizado w-16 solo íconos (con tooltip) |
| SM | ≥ 640px | Oculto, ☰ abre overlay |
| XS | < 640px | Oculto, ☰ abre overlay |

### Módulos del sidebar

| Ícono | Label | Ruta |
|-------|-------|------|
| 📊 | Dashboard | `/` |
| 👤 | Propietarios | `/propietarios` |
| 🏠 | Terrenos | `/terrenos` |
| 📋 | Reportes | `/reportes` |
| — | Separador | — |
| ⚙️ | Configuración | `/configuracion` |

---

## Convenciones de código

- **TypeScript strict**: `strict: true`. Prohibido `any`, `@ts-ignore`, `as unknown`
- **Componentes UI**: puramente presentacionales en `components/ui/`
- **Feature components**: composición de UI + hooks en `components/features/`
- **Hooks**: consumen API functions y exponen data/loading/error vía TanStack Query
- **API layer**: funciones en `api/` con axios, tipadas
- **Páginas**: solo orquestan componentes, sin lógica de negocio
- **Naming**: `PascalCase` para componentes, `camelCase` para hooks/funciones, `kebab-case` para archivos
- **Validación**: Zod schemas del lado servidor y cliente
- **SearchableSelect**: componente estándar para búsqueda de registros relacionados (persona_id, terreno_id) con búsqueda por nombre y nroDocumento, navegación por teclado, iconos flotantes 🔍 y ✕

---

## Scripts

```bash
npm run dev            # Inicia server + client simultáneamente
npm run dev:server     # Solo servidor
npm run dev:client     # Solo cliente
npm run db:migrate     # Ejecutar migraciones Prisma
npm run db:push        # Push schema a BD
npm run db:studio      # Abrir Prisma Studio
npm run db:seed        # Ejecutar seed
npm run build          # Build producción
npm run typecheck      # tsc --noEmit
npm run test           # Tests server + client
```

---

## Plan de implementación

### Fase 1 — Proyecto base ✅
- [x] Monorepo npm workspaces
- [x] Configs: tsconfig, tailwind, vite, postcss
- [x] Prisma schema completo
- [x] Layout: Navbar, Sidebar, Footer, DashboardLayout
- [x] Dark/light mode
- [x] stack.md + AGENTS.md

### Fase 2 — Base de datos
- [ ] Migración inicial
- [ ] Seed: módulos, permisos, roles por defecto, usuario admin
- [ ] Seed: personas y terrenos de prueba

### Fase 3 — Backend CRUD
- [ ] Auth (login/register JWT)
- [ ] CRUD Personas
- [ ] CRUD Terrenos
- [ ] CRUD Propiedades
- [ ] Middleware: error handler, validación, auth

### Fase 4 — Frontend CRUD
- [ ] API layer + TanStack Query hooks
- [ ] Páginas Personas (list, create, detail, edit)
- [ ] Páginas Terrenos (list, create, detail, edit)
- [ ] SearchableSelect component
- [ ] Dashboard

### Fase 5 — Google Maps
- [ ] MapPicker (selección de coordenadas)
- [ ] MapView (solo lectura)
- [ ] Integración en formularios de Persona y Terreno

### Fase 6 — Refinamiento
- [ ] Reportes
- [ ] Gestión de usuarios, roles y permisos (UI)
- [ ] Testing
