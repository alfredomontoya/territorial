# AGENTS.md — Territorial

## Descripción del proyecto

Aplicación web para el registro de propietarios y terrenos con visualización en Google Maps. Construida con:

- **Backend**: Express + TypeScript
- **ORM**: Prisma (SQLite, intercambiable a MySQL/SQL Server)
- **Frontend**: React 19 + TypeScript strict + Vite
- **CSS**: Tailwind CSS v3 con `darkMode: 'class'`
- **Estado servidor**: TanStack React Query
- **Mapas**: `@react-google-maps/api`
- **Validación**: Zod
- **Formularios**: React Hook Form
- **Estructura**: Monorepo npm workspaces

## Stack completo

Ver `stack.md` para detalles completos de paleta, layout responsive, modelo de datos, API y plan de implementación.

## Convenciones de código

### TypeScript
- `strict: true` en tsconfig. Prohibido `any`, `@ts-ignore`, `as unknown`
- `PascalCase` para componentes, interfaces, types, enums
- `camelCase` para hooks, funciones, variables
- `kebab-case` para nombres de archivo (`persona.routes.ts`, `usePersonas.ts`)

### Frontend (React + TypeScript)
- Componentes UI puramente presentacionales en `components/ui/`
- Feature components en `components/features/` combinan UI + hooks
- Hooks en `hooks/` consumen API functions y exponen data vía TanStack Query
- API layer en `api/` con axios
- Páginas en `pages/` solo orquestan componentes, sin lógica de negocio
- Para seleccionar registros relacionados usar `SearchableSelect` (búsqueda por nombre + nroDocumento + expedido, navegación por teclado, iconos flotantes 🔍 y ✕)

### Backend (Express + TypeScript)
- Controllers delgados, toda la lógica en services si es necesario
- Validación con Zod en middleware
- Errores manejados con middleware `errorHandler`
- Prisma client singleton en `lib/prisma.ts`

### Base de datos
- IDs UUID (`@default(uuid())`)
- `activo` (boolean, default true) en todos los modelos para baja lógica
- `onDelete: Restrict` en Propiedad para proteger integridad
- Cambiar de SQLite a MySQL/SQL Server: solo cambiar `provider` en `schema.prisma` y `DATABASE_URL` en `.env`

## Reglas de comportamiento

1. **Siempre preguntar antes de**:
   - Crear o modificar migraciones de base de datos
   - Instalar nuevos paquetes npm
   - Cambiar la estructura de directorios existente
   - Modificar `stack.md` o `AGENTS.md`

2. **Seguir la arquitectura existente** — no crear patrones nuevos sin justificación

3. **TypeScript strict** — no usar `any`, `@ts-ignore`, o `as unknown`

4. **Tests primero para bugs** — ante un bug, escribir test que lo reproduzca antes de corregir

5. **Commits descriptivos** en español, convencional (ej: `feat:`, `fix:`, `test:`)

6. **No exponer secrets** — revisar que no se hardcodeen API keys, tokens, etc.

## Reglas de negocio

- **Propiedad**: un terreno puede tener múltiples personas (copropietarios). Una persona puede tener múltiples terrenos.
- **Estado Propiedad**: `AC` = activo (actual propietario), `HI` = histórico (ya no es propietario)
- **Transferencia**: cuando un terreno cambia de dueño, la Propiedad actual pasa a `HI` con `fechaFin`, y se crea una nueva Propiedad con `AC`
- **Baja lógica**: todos los modelos tienen campo `activo`. No se eliminan registros físicamente a menos que sea explícitamente "eliminar"

## Seeders disponibles (a implementar)

- `npm run db:seed` — ejecuta todo
- Módulos: Dashboard, Propietarios, Terrenos, Reportes, Usuarios, Roles
- Permisos: todas las combinaciones módulo × acción
- Roles: Administrador (todo), Consultor (solo consultar+buscar en Propietarios y Terrenos), Editor (CRUD básico), Operador (CRUD + estados)
- Usuario admin: `admin@territorial.app` / `admin123`

## Comandos útiles

```bash
npm run dev            # Inicia server + client
npm run dev:server     # Solo servidor (puerto 3001)
npm run dev:client     # Solo cliente (puerto 5173)
npm run db:migrate     # Migraciones Prisma
npm run db:studio      # Prisma Studio (UI de BD)
npm run db:seed        # Seed datos de prueba
npm run typecheck      # TypeScript check
npm run build          # Build producción
```
