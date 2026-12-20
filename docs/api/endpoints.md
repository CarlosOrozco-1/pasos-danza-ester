# 🌐 Documentación de Endpoints API REST

## Base URL
```
http://localhost:3000/api/v1
```

## Autenticación
Los endpoints protegidos requieren un token JWT en el header:
```
Authorization: Bearer <token>
```
Para desarrollo, se usará validación de credenciales en el body de la petición.

## Endpoints Disponibles

### 📋 GET /pasos
**Descripción:** Obtener lista de todos los pasos de danza  
**Autenticación:** Pública (todos pueden ver)  
**Respuesta exitosa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Basic Step",
      "embedCode": "<iframe ...>",
      "fecha": "2026-01-15T10:30:00Z",
      "fechaActualizacion": "2026-01-15T10:30:00Z"
    }
  ],
  "total": 1
}
```
**Códigos de error:**
- 500: Error interno del servidor

---

### 📋 GET /pasos/:id
**Descripción:** Obtener un paso específico por ID  
**Autenticación:** Pública  
**Parámetros URL:**
- `id` (requerido): ID numérico del paso
**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Basic Step",
    "embedCode": "<iframe ...>",
    "fecha": "2026-01-15T10:30:00Z",
    "fechaActualizacion": "2026-01-15T10:30:00Z"
  }
}
```
**Códigos de error:**
- 404: Paso no encontrado
- 500: Error interno del servidor

---

### ➕ POST /pasos
**Descripción:** Crear un nuevo paso de danza  
**Autenticación:** Requiere credenciales de admin en body  
**Body JSON requerido:**
```json
{
  "nombre": "Basic Step",
  "embedCode": "<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/VIDEO_ID\" title=\"Tu video\" frameborder=\"0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\" allowfullscreen></iframe>"
}
```
**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "nombre": "Basic Step",
    "embedCode": "<iframe ...>",
    "fecha": "2026-01-15T11:00:00Z",
    "fechaActualizacion": "2026-01-15T11:00:00Z"
  }
}
```
**Códigos de error:**
- 400: Datos inválidos (nombre o embedCode obligatorios)
- 401: Credenciales de admin inválidas
- 500: Error interno del servidor

---

### ✏️ PUT /pasos/:id
**Descripción:** Actualizar un paso existente  
**Autenticación:** Requiere credenciales de admin en body  
**Parámetros URL:**
- `id` (requerido): ID numérico del paso a actualizar  
**Body JSON opcional:**
```json
{
  "nombre": "Basic Step Actualizado",
  "embedCode": "<iframe ...modificado...>"
}"
```
**Respuesta exitosa:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Basic Step Actualizado",
    "embedCode": "<iframe ...>",
    "fechaActualizacion": "2026-01-15T11:30:00Z"
  }
}
```
**Códigos de error:**
- 400: Datos inválidos
- 404: Paso no encontrado
- 401: Credenciales de admin inválidas
- 500: Error interno del servidor

---

### 🗑️ DELETE /pasos/:id
**Descripción:** Eliminar un paso de danza  
**Autenticación:** Requiere credenciales de admin en body  
**Parámetros URL:**
- `id` (requerido): ID numérico del paso a eliminar  
**Body JSON requerido:**
```json
{
  "confirm": true
}
```
**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Paso eliminado exitosamente"
}
```
**Códigos de error:**
- 400: Confirmación requerida faltante
- 404: Paso no encontrado
- 401: Credenciales de admin inválidas
- 500: Error interno del servidor

---

### 🔑 POST /auth/login
**Descripción:** Iniciar sesión de administrador  
**Body JSON requerido:**
```json
{
  "usuario": "admin",
  "contrasena": "tu_contraseña"
}
```
**Respuesta exitosa:**
```json
{
  "success": true,
  "token": "jwt_token_aquí",
  "usuario": {
    "id": 1,
    "nombre": "admin",
    "role": "admin"
  }
}
```
**Códigos de error:**
- 401: Usuario o contraseña incorrectos
- 500: Error interno del servidor

---

### 🔓 POST /auth/logout
**Descripción:** Cerrar sesión actual  
**Autenticación:** Requiere token de sesión activo  
**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Sesión cerrada exitosamente"
}
```