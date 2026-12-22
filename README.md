# 📋 Gestión de Tareas - Aplicación Angular 21

Aplicación web para gestionar tareas. Desarrollada con **Angular 21**, **TypeScript** y **componentes standalone** siguiendo las mejores prácticas modernas.

## 🎯 Características Principales

- ✅ **Listado de tareas** con información detallada (título, descripción, prioridad, estado, fecha de vencimiento)
- 🔍 **Filtros en tiempo real** por texto, estado y prioridad
- 📊 **Ordenación dinámica** por fecha de vencimiento y prioridad
- ➕ **Crear tareas** con validaciones (título obligatorio, fecha válida)
- ✏️ **Editar tareas** existentes con valores pre-rellenados
- ⚡ **Cambio rápido de estado** desde el listado
- 🔎 **Vista detallada** de cada tarea con todos sus datos
- 📈 **Resumen de métricas** (total, pendientes, completadas, vencidas)
- 🎨 **Interfaz responsiva** y moderna

## 📋 Requisitos Previos

- **Node.js** 18 o superior ([descargar aquí](https://nodejs.org/))
- **npm** 9 o superior (viene con Node.js)

## 📦 Instalación

1. **Descargar y navegar al proyecto**:
```bash
cd EjercicioIcaria
```

2. **Instalar dependencias** (por primera vez):
```bash
npm install --legacy-peer-deps
```

## 🚀 Ejecución

### Modo de desarrollo (RECOMENDADO)
```bash
npm start
```
Abre el navegador en `http://localhost:4200`

### Compilar para producción
```bash
npm run build
```
Los archivos se generarán en la carpeta `dist/`

### Ejecutar tests unitarios
```bash
npm test
```

## 📂 Estructura del Proyecto

```
src/app/
├── core/
│   └── services/
│       ├── task.service.ts        # Lógica de tareas y CRUD
│       └── task.service.spec.ts   # Tests unitarios
├── shared/
│   └── models/
│       └── task.model.ts          # Interfaces y tipos
├── features/
│   └── tasks/
│       ├── pages/                 # Páginas principales (List, Detail, Edit)
│       └── components/            # Componentes reutilizables (Form, List, Summary)
├── app.routes.ts                  # Configuración de rutas
└── main.ts                        # Bootstrap de la aplicación
```

## 🎨 Tecnologías Utilizadas

- **Angular 21** - Framework web moderno
- **TypeScript** - Tipado estático
- **Reactive Forms** - Formularios reactivos
- **Signals API** - Gestión de estado reactivo
- **Angular Router** - Enrutamiento
- **CSS3** - Estilos scoped y responsivos
- **Jasmine & Karma** - Testing unitario

## 🔧 Arquitectura

- ✨ **Componentes Standalone** - Sin NgModules
- 🔄 **State Management con Signals** - Reactividad nativa
- 📦 **Servicio Centralizado** - Toda la lógica en TaskService
- 💾 **Mock Data** - Los datos persisten en memoria durante la sesión

## 📝 Notas Importantes

- La aplicación **NO requiere base de datos** - Usa datos mock en memoria
- Los datos se **reinician al recargar** la página
- Todos los componentes usan **estilos externalizados** (HTML y CSS separados)
- La búsqueda y filtros funcionan en **tiempo real** mientras escribes
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── core/
│   │   └── services/
│   │       └── task.service.ts          # Servicio de gestión de tareas
│   ├── features/
│   │   └── tasks/
│   │       ├── components/
│   │       │   ├── task-form/           # Formulario de creación
│   │       │   ├── task-list/           # Listado de tareas
│   │       │   └── task-summary/        # Panel de resumen
│   │       └── pages/
│   │           ├── tasks-list.component.ts    # Página principal
│   │           ├── task-detail.component.ts   # Detalle de tarea
│   │           └── task-edit.component.ts     # Edición de tarea
│   ├── shared/
│   │   └── models/
│   │       └── task.model.ts            # Modelos e interfaces
│   ├── app.routes.ts                    # Configuración de routing
│   ├── app.component.ts                 # Componente raíz
│   └── main.ts                          # Bootstrap de la aplicación
├── assets/                              # Archivos estáticos
├── styles.css                           # Estilos globales
└── index.html                           # HTML principal
```

## 🛠 Decisiones Técnicas

### Componentes Standalone
Se utilizan componentes standalone de Angular 21 para:
- Reducir dependencias de módulos NgModules
- Simplificar la estructura del proyecto
- Mejorar la capacidad de tree-shaking

### Signals
Se implementa la API de Signals de Angular para:
- Manejo reactivo del estado (tasks, filtros)
- Reactividad automática con `computed()`
- Mejor rendimiento con cambios granulares

### Formularios Reactivos
Se utilizan FormGroup y FormBuilder para:
- Control robusto de validación
- Mejor manejo de estados complejos
- Sincronía tipo-segura

### Servicio de Tareas
El `TaskService` proporciona:
- Almacenamiento de datos mock en memoria
- Métodos CRUD para tareas
- Cálculo de resumen de métricas
- Estado reactivo con Signals

### Enrutamiento
Rutas implementadas:
- `/tasks` - Listado principal
- `/tasks/:id` - Detalle de tarea
- `/tasks/:id/edit` - Edición de tarea
- `/` - Redirección a `/tasks`

### Estilos
- CSS modular por componente
- Estilos globales en `styles.css`
- Diseño responsive grid
- Enfoque en usabilidad sin sofisticación visual

### Datos Mock
Los datos se almacenan en el servicio como mock data:
- No se requiere backend real
- Persistencia solo en memoria
- Los cambios se pierden al recargar

## 📊 Validaciones

### Creación/Edición de Tareas
- **Título**: Obligatorio, mínimo 3 caracteres
- **Prioridad**: Obligatoria (low, medium, high)
- **Fecha de vencimiento**: Obligatoria y debe ser futura

### Estados
- **pending**: Pendiente
- **in_progress**: En Progreso
- **done**: Completada

### Prioridades
- **high**: Alta (roja)
- **medium**: Media (naranja)
- **low**: Baja (verde)

## 🎨 Interfaz de Usuario

### Página Principal
- Resumen de métricas en cards
- Panel de filtros (texto, estado, prioridad, ordenación)
- Botón para crear nueva tarea
- Listado de tareas con acciones rápidas

### Tarjeta de Tarea
- Título (clickeable hacia detalle)
- Descripción
- Badge de prioridad y estado
- Fecha de vencimiento (con indicador de vencida)
- Selector rápido de estado
- Botones de edición y eliminación

### Vista de Detalle
- Información completa de la tarea
- Metadatos (creación, última actualización)
- Botones de edición y navegación

### Formulario de Creación/Edición
- Campos validados con feedback visual
- Estados de error claros
- Botones de guardar/cancelar

## 🎯 Funcionalidades Implementadas

✅ **Core Requirements**
- [x] Listado de tareas con información completa
- [x] Filtros por texto, estado y prioridad
- [x] Ordenación por fecha y prioridad
- [x] Crear tarea con validaciones
- [x] Editar tarea existente
- [x] Cambio rápido de estado
- [x] Vista de detalle `/tasks/:id`
- [x] Resumen de métricas

✅ **Technical Requirements**
- [x] Angular 21
- [x] TypeScript con tipado fuerte
- [x] Componentes standalone
- [x] Routing implementado
- [x] Formularios reactivos
- [x] Datos mock/localStorage
- [x] README con instrucciones

✅ **Bonus (Implementados)**
- [x] Uso de Signals para estado reactivo
- [x] Manejo de estados vacíos
- [x] Indicadores de tareas vencidas
- [x] Mensajes de error claros
- [x] Diseño responsive

## 🔧 Configuración Adicional

### tsconfig.json
- Modo strict habilitado
- ES2022 como target
- Módulos ES2022
- Tipado fuerte en toda la aplicación

### Angular Configuration
- Build optimization habilitada
- Tree-shaking efectivo con standalone components
- Soporte para desarrollo y producción

## 📝 Supuestos Realizados

1. **Persistencia**: Los datos se almacenan en memoria; se pierden al recargar
2. **Autenticación**: No implementada; no se menciona en requisitos
3. **Backend**: No necesario; se usa mock data
4. **Internacionalización**: Labels en español
5. **Estilos**: Interfaz simple pero funcional, no UI complicada
6. **Validación**: Solo las validaciones mínimas especificadas

## 🚨 Consideraciones para Producción

Para llevar esta aplicación a producción:

1. **Backend Real**: Implementar API con Node/Express/Spring
2. **Persistencia**: Integrar base de datos (PostgreSQL/MongoDB)
3. **Autenticación**: Agregar JWT o OAuth
4. **Tests**: Expandir cobertura de tests unitarios e E2E
5. **Lazy Loading**: Implementar lazy loading de módulos
6. **Interceptores**: Agregar interceptores HTTP para errores
7. **Caché**: Implementar caché local de datos
8. **i18n**: Soporte multi-idioma
9. **PWA**: Convertir a Progressive Web App

## 📚 Recursos Utilizados

- Angular 21 Documentation
- TypeScript Official Docs
- Angular Router Guide
- Angular Forms Guide
- MDN Web Docs

## 📄 Licencia

Proyecto de prueba técnica. Uso libre.

---

**Desarrollado con Angular 21 y TypeScript**
