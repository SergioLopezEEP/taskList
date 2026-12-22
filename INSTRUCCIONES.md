# ⚡ Instrucciones Rápidas de Instalación y Ejecución

## 1️⃣ Requisitos
Tener instalado **Node.js 18+** desde https://nodejs.org/

## 2️⃣ Instalación (primera vez)
Abrir terminal/PowerShell en la carpeta del proyecto y ejecutar:
```bash
npm install --legacy-peer-deps
```

## 3️⃣ Ejecutar la aplicación
```bash
npm start
```

Luego abrir en el navegador: **http://localhost:4200**

---

## 📖 Usando la Aplicación

### Para crear una nueva tarea:
1. Click en "+ Nueva Tarea"
2. Completar el formulario (título, descripción, prioridad, fecha)
3. Click en "Crear"

### Para buscar tareas:
- Escribir en el campo "Buscar por título..." 
- **Funciona en tiempo real**, no necesita botón

### Para filtrar:
- Cambiar "Estado" (Pendiente, En Progreso, Completada)
- Cambiar "Prioridad" (Baja, Media, Alta)
- Cambiar "Ordenar por" (Fecha de vencimiento o Prioridad)

### Para editar una tarea:
1. Click en "Editar" en la tarea
2. Modificar los campos
3. Click en "Guardar cambios"

### Para cambiar estado rápidamente:
- Usar el dropdown de estado en cada tarea del listado

### Para ver detalles:
- Click en el título de la tarea

---

## 🛠️ Compilar para producción
```bash
npm run build
```

---

## 📝 Información Técnica

- **Framework**: Angular 21 (última versión)
- **Lenguaje**: TypeScript
- **Componentes**: Standalone (sin NgModules)
- **State Management**: Signals API
- **Formularios**: Reactive Forms con validación
- **Datos**: Mock data en memoria (sin base de datos)
- **Versión**: 1.0

---

¡Listo para usar! 🚀
