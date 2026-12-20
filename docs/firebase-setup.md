# 📦 Guía de Despliegue - Pasos de Danza

## Stack Tecnológico Actual

Este proyecto ha migrado de Firebase a una arquitectura propia con despiegue en Docker:

```text
Frontend:     Angular 17 (SPA) + TypeScript
Backend:      Node.js + Express + API REST
Database:     SQLite (archivo local .db)
Despliegue:   Docker + Docker Compose
```

---

## 🐳 Despliegue con Docker

### Prerrequisitos

- Docker y Docker Compose instalados

### Despliegue Rápido

```bash
# Desde la raíz del proyecto
docker-compose up --build
```

### Puertos Asignados

| Puerto | Servicio |
|--------|----------|
| **8080** | Nginx - Aplicación Angular (Frontend) |
| **3000** | Node.js API - Backend y SQLite |

### Verificar que todo funciona

- Frontend: `http://localhost:8080`
- API Rest: `http://localhost:3000/api/v1/pasos`
- Health check: `http://localhost:3000/health`

### Detener los servicios

```bash
docker-compose down
```

### Ver logs

```bash
docker-compose logs -f    # Todos los servicios
docker-compose logs -f backend    # Solo backend
docker-compose logs -f frontend   # Solo frontend
```

---

## 📁 Estructura de Carpetas

```
/proyecto/
├── backend/          # Servidor Node.js + Express
│   ├── server.js     # API CRUD (7 endpoints)
│   ├── package.json  # Dependencies
│   └── .env         # Configuración (ADMIN creds, PORT, NODE_ENV)
│
├── frontend/         # Aplicación Angular
│   └── angular/
│       └── src/app/ # Componentes y servicios
│
├── docker/           # Configuración de contenedores
│   ├── Dockerfile    # Multi-stage build
│   └── docker-compose.yml  # Orquestación
│
├── docs/             # Documentación organizada
│   ├── database/     # Schema SQLite
│   ├── diagrams/     # Casos de uso
│   └── api/         # Endpoints REST
│
└── README.md         # Esta documentación
```

---

## 🗄️ Base de Datos SQLite

### Estructura de la Tabla `pasos`

```sql
CREATE TABLE IF NOT EXISTS pasos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  embedCode TEXT NOT NULL,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  fechaActualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Persistencia

- El archivo `backend/sqlite.db` se crea automáticamente
- Los datos persisten en el volumen Docker
- **⚠️ No commitear** `backend/sqlite.db` a git (está en `.gitignore`)

### Ubicación

- Desarrollo: `./backend/sqlite.db`
- Docker: `/app/backend/sqlite.db` (volumen montado)

---

## 🔐 Seguridad y Credenciales

### Credenciales de Admin

Las credenciales están en `backend/.env` y **nunca deben compartizarse**:

```
ADMIN_USER=admin
ADMIN_PASS=pasos2026
```

### Variables de Entorno

| Variable | Descripción | Default |
|----------|-------------|---------|
| `PORT` | Puerto del servidor | `3000` |
| `DATABASE_PATH` | Ruta a SQLite | `./sqlite.db` |
| `ADMIN_USER` | Usuario admin | `admin` |
| `ADMIN_PASS` | Contraseña admin | `pasos2026` |
| `NODE_ENV` | Entorno | `development` |

### .gitignore

El archivo `.env` está protegido:

```
.env
.env.local
.env.*.local
```

---

## 🛠️ Desarrollo Local (Sin Docker)

### Backend

```bash
cd backend
npm install
npm run dev   # o: node server.js
```

### Frontend

```bash
cd frontend/angular
npm install
ng serve      # Acceso en http://localhost:4200
```

---

## 📡 Endpoints API REST

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/pasos` | Listar todos los pasos | Pública |
| GET | `/api/v1/pasos/:id` | Obtener paso por ID | Pública |
| POST | `/api/v1/pasos` | Crear nuevo paso | Admin (body) |
| PUT | `/api/v1/pasos/:id` | Actualizar paso | Admin (body) |
| DELETE | `/api/v1/pasos/:id` | Eliminar paso | Admin (body) |
| POST | `/api/v1/auth/login` | Iniciar sesión admin | Pública |
| POST | `/api/v1/auth/logout` | Cerrar sesión | Requiere sesión |

---

## 📚 Documentación Relacionada

- [AGENTS.md](AGENTS.md) - Guía de desarrollo y estándares
- [README.md](README.md) - Documentación general
- [docs/api/endpoints.md](docs/api/endpoints.md) - Referencia detallada de endpoints
- [docs/database/diagrama-er.md](docs/database/diagrama-er.md) - Schema de base de datos
- [docs/diagrams/caso-uso.md](docs/diagrams/caso-uso.md) - Diagramas de casos de uso