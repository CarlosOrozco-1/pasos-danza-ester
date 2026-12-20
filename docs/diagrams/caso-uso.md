# 👤 Diagramas de Caso de Uso

## Actores Principales

### 1. 👨‍💼 Admin (Administrador)
- Puede acceder al panel de control completo
- Tiene permisos para: crear, editar, eliminar pasos
- Puede ver estadísticas y logs
- Credenciales de acceso: usuario `admin`, contraseña definida

### 2. 👥 Usuario Público
- Puede visualizar la lista de pasos de danza
- Puede reproducir videos en lightbox
- No tiene permisos de modificación
- Acceso sin necesidad de autenticación

### 3. 🔐 Sistema de Autenticación
- Valida credenciales de admin
- Genera sesión segura
- Protege rutas sensibles

## Casos de Uso Principales

### Caso de Uso 1: 📋 Ver Lista de Pasos
**Actor:** Usuario Público o Admin  
**Descripción:** Visualizar el listado de todos los pasos de danza registrados en el sistema.  
**Flujo Básico:**
1. Usuario accede a la aplicación
2. Sistema recupera lista de pasos de la base de datos
3. Se muestra el grid de cards con nombre y miniatura/video
4. Usuario puede hacer clic para ver el video en lightbox

### Caso de Uso 2: ➕ Agregar Nuevo Paso
**Actor:** Admin  
**Descripción:** Administrador agrega un nuevo paso de danza al sistema.  
**Flujo Básico:**
1. Admin inicia sesión con credenciales
2. Admin accede al formulario de nuevo paso
3. Admin ingresa: nombre del paso + código embed de YouTube
4. Sistema guarda el registro en la base de datos
5. Lista se actualiza automáticamente

### Caso de Uso 3: ✏️ Editar Paso Existente
**Actor:** Admin  
**Descripción:** Administrador modifica los datos de un paso existente.  
**Flujo Básico:**
1. Admin inicia sesión
2. Admin hace clic en botón "Editar" de un paso
3. Se abre modal con datos actuales pre-cargados
4. Admin modifica nombre y/o código embed
5. Sistema actualiza el registro en la base de datos
6. Lista se actualiza automáticamente

### Caso de Uso 4: 🗑️ Eliminar Paso
**Actor:** Admin  
**Descripción:** Administrador elimina un paso de danza del sistema.  
**Flujo Básico:**
1. Admin inicia sesión
2. Admin hace clic en botón "Eliminar" de un paso
3. Sistema solicita confirmación de eliminación
4. Admin confirma la acción
5. Registro eliminado de la base de datos
6. Lista se actualiza automáticamente

### Caso de Uso 5: 🔑 Iniciar Sesión
**Actor:** Admin  
**Descripción:** Administrador se autentica para acceder a funciones protegidas.  
**Flujo Básico:**
1. Admin navega a la página de login
2. Ingresa usuario y contraseña
3. Sistema valida credenciales
4. Sesión creada y usuario redirigido a panel admin
5. Botones de CRUD se vuelven visibles

### Caso de Uso 6: 🚪 Cerrar Sesión
**Actor:** Admin  
**Descripción:** Administrador termina su sesión activa.  
**Flujo Básico:**
1. Admin hace clic en "Cerrar Sesión"
2. Sesión invalidate/removida
3. Usuario regresado a vista pública
4. Botones de CRUD se ocultan

## Limitaciones Actuales

- ⚠️ Las credenciales están hardcodeadas en el backend (MVP)
- ⚠️ No hay roles de usuario diferentes (solo admin vs público)
- ⚠️ La sesión se pierde al cerrar el navegador (sessionStorage)