# San Alejo - App de Inventario

Aplicación móvil desarrollada en React Native con Expo para gestionar contenedores (cajas, maletas, cajones) y los objetos que contienen.

## Tecnología Utilizada

- **React Native** con **Expo SDK 54**
- **expo-sqlite** para persistencia local (SQLite)
- **React Navigation** para navegación entre pantallas
- **JavaScript**

## Características

✅ Crear, listar y eliminar contenedores  
✅ Crear, listar y eliminar objetos dentro de contenedores  
✅ Navegación fluida entre pantallas  
✅ Validación de campos obligatorios  
✅ Confirmación antes de eliminar  
✅ Eliminación en cascada (al eliminar contenedor se eliminan sus objetos)  
✅ Base de datos SQLite local  
✅ Datos de prueba precargados  

## Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn
- Expo Go app en tu dispositivo móvil (opcional, para prueba en físico)

## Instalación y Ejecución

### 1. Instalar dependencias

```bash
cd SanAlejo
npm install
```

### 2. Ejecutar la aplicación

**En Android:**
```bash
npm run android
```

**En iOS (requiere macOS):**
```bash
npm run ios
```

**En Web:**
```bash
npm run web
```

**Con Expo Go (recomendado para pruebas):**
```bash
npx expo start
```

Luego escanea el código QR con la app Expo Go en tu dispositivo móvil.

## Estructura del Proyecto

```
SanAlejo/
├── App.js                      # Punto de entrada, navegación principal
├── database/
│   └── database.js            # Configuración SQLite y operaciones CRUD
├── screens/
│   ├── ListaContenedores.js   # Pantalla principal con lista de contenedores
│   ├── FormContenedor.js      # Formulario para crear contenedor
│   ├── DetalleContenedor.js   # Detalle del contenedor con sus objetos
│   └── FormObjeto.js          # Formulario para crear objeto
└── README.md
```

## Modelo de Datos

### Tabla `contenedor`
- `id` INTEGER PRIMARY KEY AUTOINCREMENT
- `nombre` TEXT NOT NULL
- `descripcion` TEXT NOT NULL
- `ubicacion` TEXT NOT NULL

### Tabla `objeto`
- `id` INTEGER PRIMARY KEY AUTOINCREMENT
- `nombre` TEXT NOT NULL
- `descripcion` TEXT NOT NULL
- `id_contenedor` INTEGER NOT NULL (FK con cascada)

## Datos de Prueba

La aplicación carga automáticamente 3 contenedores de ejemplo con sus objetos la primera vez que se ejecuta:

1. **Caja cocina** (3 objetos)
2. **Maleta ropa invierno** (4 objetos)
3. **Cajón cables** (3 objetos)

## Flujo de Navegación

1. **Lista de Contenedores** → Ver todos los contenedores
2. **Tap en contenedor** → Ver detalle y objetos
3. **Botón "Agregar Contenedor"** → Formulario nuevo contenedor
4. **Botón "Agregar Objeto"** → Formulario nuevo objeto
5. **Botón 🗑️** → Eliminar (con confirmación)

## Validaciones Implementadas

- Campos obligatorios no pueden estar vacíos
- Confirmación antes de eliminar contenedores/objetos
- Mensajes de error y éxito claros
- Persistencia garantizada en SQLite

## Autor

Desarrollado como parte del taller práctico de Diseño Móvil

---

**Nota**: Esta app funciona completamente offline. Todos los datos se almacenan localmente en el dispositivo usando SQLite.
