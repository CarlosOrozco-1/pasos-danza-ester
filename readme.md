# 🎭 Proyecto: Pasos de Danza - Reestructurado

## Descripción

Aplicación web moderna para gestionar un listado de pasos de danza, reestructurada con una arquitectura **Angular + Node.js + SQLite + Docker**. Migración desde Firebase a despliegue propio en Oracle Cloud Free Tier / Ubuntu.

### Stack Tecnológico Actual

```text
Frontend:     Angular 17+ (SPA con TypeScript)
Backend:      Node.js + Express (API REST)
Database:     SQLite (file-based, persiste en disco)
Despliegue:   Docker + Docker Compose (un solo comando)
```

## Arquitectura

El proyecto ha sido reestructurado en 4 carpetas principales:

```
/proyecto/
├── backend/    # Servidor Node.js + Express + API REST + SQLite
├── frontend/   # Aplicación Angular 17
├── docker/     # Configuración de contenedores
└── docs/       # Documentación organizada
```

## Características Principales

### Para Todos (Público)
- 📋 Listado de pasos de danza en cards responsivas
- 🎬 Visualización de videos embebidos de YouTube en lightbox
- 🎨 Diseño moderno con animaciones suaves
- 📱 Interfaz responsive para dispositivos móviles
- ✅ Acceso sin login necesario (solo lectura)

### Para Administradores
- ➕ **Agregar** nuevos pasos mediante modal (protegido)
  - Ingresan: **nombre del paso** + **código embed de YouTube**
  - El video se hospeda en YouTube, solo se guarda el código iframe
- ✏️ **Editar** pasos existentes (protegido)
  - Modificar nombre y/o código embed del YouTube
- 🗑️ **Eliminar** pasos con confirmación (protegido)
- 🔐 **Autenticación segura** con login admin
- 📊 Panel de control administrativo
- 📺 **Videos**: Almacenados en YouTube, códigos embed en la BD SQLite

### Para Usuario Público
- ✅ Ver lista de pasos de danza
- ✅ Reproducir videos en un modal, automáticamente y en bucle (YouTube embed)
- ❌ No pueden agregar/editar/eliminar pasos
- ❌ No pueden subir videos al sistema

## Módulos de la interfaz

| Ruta | Módulo | Contenido |
|------|--------|-----------|
| `/` | Bienvenida | Presentación, espacio para compartir los pasos, Salmo 149:3 y flor animada |
| `/pasos` | Pasos | Lista de pasos; al tocar el nombre se abre el modal del video |
| `/login` | Acceso admin | Ingreso de credenciales para gestionar pasos |

El encabezado concentra el acceso a **Inicio**, **Pasos**, **Ingreso admin**, **Nuevo paso**
y **Salir**. El nombre del departamento aparece únicamente en el encabezado.

## Paleta de colores (referencia técnica)

La paleta suave se extrajo de las imágenes ubicadas en
`/mnt/Data_CO/RestauracionFamiliar/Imagenes/Ester/` y se aplica en
`frontend/angular/src/styles.scss`:

| Color | Hex |
|-------|-----|
| Vino suave | `#A94F63` |
| Ciruela | `#743343` |
| Índigo suave | `#5B5A8C` |
| Coral suave | `#E38E8E` |
| Rosa suave | `#F0CBC4` |
| Malva | `#BFA9B2` |
| Crema | `#FFF9F7` |

El tema de Angular Material usa `mat.define-light-theme()` con la paleta de vino suave
como `primary` y la rosa como `accent`. No se muestran descripciones de colores en la
página. Los videos se reproducen automáticamente en bucle dentro de un modal, con
controles para pausar, activar sonido o cerrar. Se respeta `prefers-reduced-motion`.

## Despliegue con Docker

### Prerrequisitos
- Docker y Docker Compose instalados

### Despliegue Rápido

```bash
# Clonar o acceder al proyecto
cd /ruta/al/proyecto

# Levantar todos los servicios (backend + frontend + nginx)
docker compose up --build

# La aplicación estará disponible en:
# - Frontend: http://localhost:8080
# - API Backend: http://localhost:3000/api/v1
# - API a través del frontend: http://localhost:8080/api/v1/pasos
```

> Si el puerto 8080 ya está ocupado, usa otra puerta sin editar archivos:
> `FRONTEND_PORT=8082 docker compose up --build`
>
> También puedes ejecutar Compose desde `docker/` (`cd docker && docker compose up --build`);
> ambos archivos usan el mismo `docker/Dockerfile` y la ruta del contexto ya está corregida.

### Puertos Asignados
- **8080** (o `FRONTEND_PORT`): Nginx sirviendo la aplicación Angular
- **3000**: API REST Node.js/Express

La base de datos SQLite se guarda en el volumen `pasos_data` (`/data/sqlite.db`), por lo que sobrevive a `docker compose down`.

### Detener los servicios
```bash
docker compose down
```

### Ver logs
```bash
docker compose logs -f
```

## Flujo de Trabajo

### Usuario Público
1. Accede a `http://localhost:8080`
2. Ve la lista de pasos de danza
3. Click en un paso → se abre lightbox con video
4. No puede modificar datos

### Usuario Admin
1. Accede a `http://localhost:8080/login`
2. Ingresa credenciales: `admin` / `pasos2026`
3. Accede al panel admin con botones de CRUD
4. Agregar/Editar/Eliminar pasos
5. Cerrar sesión para regresar a vista pública

## Endpoints API REST

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/api/v1/pasos` | Listar todos los pasos | Pública |
| GET | `/api/v1/pasos/:id` | Obtener paso por ID | Pública |
| POST | `/api/v1/pasos` | Crear nuevo paso | Admin (body) |
| PUT | `/api/v1/pasos/:id` | Actualizar paso | Admin (body) |
| DELETE | `/api/v1/pasos/:id` | Eliminar paso | Admin (body) |
| POST | `/api/v1/auth/login` | Iniciar sesión admin | Pública |
| POST | `/api/v1/auth/logout` | Cerrar sesión | Requiere sesión |

## Estructura de Carpetas

```
/proyecto/
├── backend/              # Node.js + Express + SQLite
│   ├── server.js         # API CRUD completa (7 endpoints)
│   ├── package.json      # Dependencias (express, better-sqlite3, etc.)
│   ├── .env             # Configuración (PORT, DATABASE, ADMIN creds)
│   └── sqlite.db         # Base de datos (creada automáticamente)
│
├── frontend/             # Aplicación Angular
│   └── angular/
│       ├── src/app/      # Componentes standalone
│       │   ├── auth/     # Login
│       │   ├── guards/   # AuthGuard
│       │   ├── pages/    # Páginas (list, form, lightbox)
│       │   ├── models/   # Interfaces TypeScript
│       │   └── services/ # Servicios HTTP
│       ├── tsconfig.json # Configuración TypeScript
│       ├── angular.json  # Configuración Angular CLI
│       └── package.json  # Dependencias Angular
│
├── docker-compose.yml    # Orquestación (ejecutar desde la raíz)
│
├── docker/               # Despliegue Docker
│   ├── Dockerfile        # Multi-stage build (Angular + Node)
│   ├── docker-compose.yml # Orquestación alternativa (desde docker/)
│   └── nginx.conf        # Proxy API + fallback SPA
│
├── docs/                 # Documentación organizada
│   ├── database/         # Diagrama ER
│   │   └── diagrama-er.md
│   ├── diagrams/         # Diagramas de caso de uso
│   │   └── caso-uso.md
│   ├── api/              # Documentación de endpoints
│   │   └── endpoints.md
│   ├── architecture.md
│   ├── auth.md
│   ├── changelog.md
│   ├── firebase-implementation.md
│   ├── firebase-setup.md
│   ├── git-branches.md
│   └── syncthing-hallazgo.md
│
└── readme.md            # Esta documentación
```

## Seguridad Implementada

- ✅ Validación de credenciales admin en body de petición HTTP
- ✅ AuthGuard protege rutas en aplicación Angular
- ✅ Helmet headers de seguridad HTTP en backend
- ✅ CORS configurado para comunicaciones frontend-backend
- ✅ Morgan logging para auditoría de requests
- ✅ Manejo centralizado de errores
- ✅ SQLite database file persiste en `backend/sqlite.db`
- ✅ Variables de entorno en `.env` (no commitear a git)

## Variables de Entorno (`backend/.env`)

```env
# Puerto del servidor
PORT=3000

# Ruta de la base de datos SQLite
DATABASE_PATH=./sqlite.db

# Credenciales de administrador
ADMIN_USER=admin
ADMIN_PASS=pasos2026

# Entorno (development | production)
NODE_ENV=development
```

## Migración de Datos

La base de datos SQLite se crea automáticamente al iniciar el servidor con la tabla `pasos`:

```sql
CREATE TABLE IF NOT EXISTS pasos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  embedCode TEXT NOT NULL,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  fechaActualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

Los datos persisten en el archivo `backend/sqlite.db` y sobreviven entre reinicios del contenedor Docker.

## Comandos Útiles

```bash
# Iniciar proyecto (desarrollo y producción)
docker compose up --build

# Detener proyecto
docker compose down

# Ver logs en tiempo real
docker compose logs -f

# Reiniciar solo el backend
docker-compose restart backend

# Acceder a la shell del backend
docker-compose exec backend sh

# Acceder a la shell del frontend
docker-compose exec frontend sh
```

## Documentación Disponible

- **agents.md** - Guía de desarrollo y estándares de código
- **changelog.md** - Historial de versiones y cambios
- **docs/** - Documentación detallada (database, diagrams, api)
- **phases_summary.md** - Resumen de fases de reestructuración

## Próximos Pasos

1. Probar el despliegue con `docker compose up --build`
2. Validar el flujo CRUD completo
3. Personalizar credenciales admin en `.env`
4. Implementar HTTPS para producción
5. Agregar más módulos en Angular según necesidad

## Licencia

Libre para uso y modificación. Basado en el proyecto "Pasos de Danza" original.