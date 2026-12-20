# 🔐 Autenticación y Control de Acceso - Pasos de Danza

## Sistema de Autenticación

El proyecto divide los usuarios en dos roles:

- **👨‍💼 Admin**: Puede crear, editar y eliminar pasos de danza
- **👥 Público**: Solo puede visualizar los pasos y reproducir videos

---

## 🔑 Credenciales de Acceso

Para acceder como **administrador**, usa las credenciales definidas en el archivo `backend/.env`:

```
ADMIN_USER=admin
ADMIN_PASS=pasos2026
```

### Inicio de Sesión

El sistema utiliza autenticación basada en credenciales contra el backend Node.js:

1. Accede a `http://localhost:8080/login`
2. Ingresa usuario: `admin` y contraseña: `pasos2026`
3. Serás redirigido al panel principal en modo admin

### Flujo de Autenticación

```mermaid
graph TD
    A["Accede a /login"] --> B["Ingresa credenciales"]
    B --> C["Validación en backend Node.js"]
    C -->|Éxito| D["Sesión guardada en localStorage"]
    D --> E["Panel admin activado"]
    C -->|Fallido| F["Mostrar error: usuario/contraseña incorrectos"]
```

---

## 📋 Arquitectura de Autenticación

### Backend (Node.js + Express)

Las credenciales se validan en el servidor Express. Los endpoints protegidos requieren las credenciales en el body de la petición:

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "usuario": "admin",
  "contrasena": "pasos2026"
}
```

### Frontend (Angular)

- Servicio `AuthService` gestiona el estado del usuario
- `AuthGuard` protege las rutas admin en la aplicación Angular
- El token/estado se persiste en `localStorage` del navegador

---

## 👨‍💼 Funcionalidades de Admin

Cuando estés logueado como admin, verás:

- ✅ Botón **+ Agregar Paso** (visible en header)
- ✅ Botones **✏️ Editar** en cada paso (solo visibles para admin)
- ✅ Botones **🗑️ Eliminar** en cada paso (solo visibles para admin)
- ✅ Indicador **"Modo: Admin"** en el header
- ✅ Botón **"Cerrar Sesión"** en el header

### Acciones que puede realizar el admin:

1. **Agregar nuevo paso**: Ingresar nombre + código embed de YouTube
2. **Editar paso existente**: Modificar nombre y/o código embed
3. **Eliminar paso**: Confirmar eliminación con alerta

---

## 👥 Funcionalidades de Público

Si no estás logueado, verás:

- ✅ Lista de pasos de danza (cards responsivas)
- ✅ Click en pasos para ver videos en lightbox
- ❌ Botón "Agregar Paso" (oculto)
- ❌ Botones "Editar" (ocultos)
- ❌ Botones "Eliminar" (ocultos)

---

## 🔒 Seguridad Implementada

### Validación en Backend

Cada endpoint protegido valida las credenciales:

```http
POST /api/v1/pasos
Body: { nombre, embedCode, usuario, contrasena }
-> Si usuario !== ADMIN_USER o contrasena !== ADMIN_PASS -> 401 Unauthorized
```

### Seguridad en Frontend

- `AuthGuard` impide el acceso directo a rutas admin sin login
- Las credenciales nunca se exponen en el código cliente
- Las sesiones se persisten en `localStorage` (más seguras que `sessionStorage`)

### Configuración

Las credenciales están en `backend/.env`:

```
ADMIN_USER=admin
ADMIN_PASS=pasos2026
```

**⚠️ Importante**: El archivo `.env` está en `.gitignore` y **nunca debe commitearse** a repositorio público.

---

## 🎯 Flujo de Usuario

### Usuario Público

```
1. Abre http://localhost:8080
2. Ve lista de pasos de danza
3. Click en paso → abre video en lightbox
4. No puede editar ni eliminar ❌
```

### Usuario Admin

```
1. Abre http://localhost:8080/login
2. Ingresa: admin / pasos2026
3. Ve lista de pasos + botones de CRUD ✏️ 🗑️
4. Puede: Agregar, Editar, Eliminar pasos
5. Hace click en "Cerrar Sesión"
6. Vuelve a vista pública
```

---

## 🛠️ Testing

### Test: Login Correcto

```bash
# Usando curl
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"admin","contrasena":"pasos2026"}'
# Debería retornar: { success: true, usuario: {...} }
```

### Test: Login Incorrecto

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"admin","contrasena":"password-mal"}'
# Debería retornar: { success: false, message: "Credenciales inválidas" }
```

---

## 📝 Próximos Pasos (Roadmap Actual)

Dado que el proyecto ya tiene autenticación implementada:

1. [ ] Probar flujo completo de login/logout con Docker
2. [ ] Migrar credenciales a gestor de secretos (producción)
3. [ ] Implementar renovación de sesión
4. [ ] Agregar recuperación de contraseña (futuro)
5. [ ] Crear logs de cambios (quién editó, cuándo - futuro)

---

## 🔗 Enlaces Relacionados

- [AGENTS.md](AGENTS.md) - Guía de desarrollo y estándares de código
- [README.md](README.md) - Documentación general del proyecto
- [docs/api/endpoints.md](docs/api/endpoints.md) - Documentación de la API REST
- [docs/database/diagrama-er.md](docs/database/diagrama-er.md) - Schema de base de datos SQLite