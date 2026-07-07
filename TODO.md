# TODO — Territorial

## Fase 5 — Google Maps

- [ ] **MapPicker**: componente para seleccionar coordenadas arrastrando un marcador (usar `@react-google-maps/api`)
- [ ] **MapView**: mapa de solo lectura centrado en una coordenada
- [ ] **LandsMapView**: mapa con todos los terrenos como marcadores en la página de listado
- [x] MapView — componente de solo lectura con Leaflet + OSM
- [ ] MapPicker — seleccionar coordenadas arrastrando un marcador
- [ ] Integrar MapPicker en formularios de creación/edición de Persona y Terreno

## Fase 6 — Refinamiento

### Reportes
- [ ] Página de reportes con filtros por fechas, distritos, etc.
- [ ] Gráficos (cantidad de terrenos por distrito, propietarios por mes, etc.)
- [ ] Exportación a PDF/CSV

### Gestión de Usuarios (UI)
- [ ] CRUD de usuarios del sistema
- [ ] Asignación de roles a usuario

### Gestión de Roles (UI)
- [ ] CRUD de roles
- [ ] Panel de permisos con checkboxes agrupados por módulo

### Testing
- [ ] Tests backend (Vitest + Supertest)
- [ ] Tests frontend (Vitest + React Testing Library)

## Extras / Mejoras

- [ ] **Tooltip en sidebar**: cuando está minimizado (`w-16`), mostrar tooltip con el nombre del menú al hacer hover
- [ ] **Asignar copropietarios**: al crear/editar un Terreno, poder asignar múltiples personas desde la UI
- [ ] **Finalizar propiedad**: botón para pasar una propiedad de `AC` a `HI` con fecha de fin
- [ ] **Navbar dinámico**: mostrar el nombre del módulo actual según la ruta activa
- [ ] **Búsqueda global**: funcionalidad real en el input de búsqueda del navbar
- [ ] **Paginación en detalle**: navegación entre registros desde la vista detalle
- [ ] **Confirmaciones**: modales de confirmación antes de dar de baja/alta
- [ ] **Notificaciones toast**: feedback visual en operaciones CRUD
