# 🛠️ agents.md - Guía de Desarrollo

Instrucciones para trabajar con los archivos reestructurados de Pasos de Danza (Angular + Node.js + SQLite + Docker).

---

## 📁 Estructura del Proyecto

El proyecto se encuentra en 4 carpetas principales:

```
/proyecto/
├── backend/      # Servidor Node.js + Express + API REST
├── frontend/     # Aplicación Angular 17
├── docker/       # Configuración de contenedores Docker
└── docs/         # Documentación organizada
```

### Reglas de Oro de la Estructura

- ✅ **Nunca modificar archivos** en `backend/` sin probar la API correspondiente
- ✅ **Nunca agregar rutas** nuevas en Angular sin registrar en `app.module.ts` y `app.routes`
- ✅ **Siempre** usar los endpoints `/api/v1/pasos` y `/api/v1/auth/*` en lugar de acceder a la base de datos directamente
- ✅ **Consultar** `docs/api/endpoints.md` antes de crear nuevos endpoints
- ✅ **Probar** con `docker compose up --build` después de cualquier cambio significativo

---

## 📛 Convención de Nombres de Archivos y Mayúsculas

### Regla General
- **Usar minúsculas** para nombres de archivos `.md`, `.json`, `.js`, etc.
- **Ejemplos correctos:** `api-endpoints.md`, `caso-uso.md`, `diagrama-er.md`, `auth.guard.ts`
- **Ejemplos incorrectos:** `API-Endpoints.md`, `Caso-Uso.md`, `Diagrama-ER.md`

> ⚠️ Este repositorio debe configurarse con `git config core.ignorecase false`.
> Con `core.ignorecase=true`, un renombrado de `ARCHIVO.md` a `archivo.md` solo cambia
> el índice de Git y el archivo sigue apareciendo en mayúsculas en el sistema de archivos.
> Si eso ocurre, renombra primero a un nombre temporal y luego al nombre en minúsculas.

### Cuándo Usar Mayúsculas
Solo cuando sea técnicamente necesario:

1. **Títulos de sección en Markdown**
   - Los encabezados (`##`, `###`) pueden comenzar con mayúscula por convención
   - Ejemplo: `## Estructura del Proyecto` , `### Reglas de Oro`

2. **Emojis en títulos**
   - Los emojos están permitidos y fomentados para mejorar la lectura
   - Ejemplo: `# 🛠️ agents.md - Guía de Desarrollo`

3. **Acrónimos técnicos reconocidos**
   - Mayúsculas para abreviaturas conocidas por la comunidad
   - Ejemplos: `SQL`, `HTML`, `API`, `HTTP`, `JWT`, `REST`, `CSS`

### Archivos Específicos del Proyecto
- Los nombres de archivo ya definidos deben mantenerse consistentes
- Para nuevos archivos: usar **minúsculas** y **guiones** para separar palabras
- **Nunca** usar ALL_CAPS para nombres de archivos
- **Evitar** espacios en los nombres de archivo (usar guiones `-` en su lugar)

### Checklist al Crear un Nuevo Archivo
- [ ] Nombre en minúsculas con guiones (ej: `nuevo-archivo.md`)
- [ ] Títulos de sección con capitalización title case si aplica
- [ ] Sin espacios en el nombre
- [ ] Sin ALL_CAPS innecesarios
- [ ] Documentado en esta sección si es un tipo de archivo nuevo

## 💻 JavaScript / TypeScript (Angular)

### Responsabilidades

- Manipulación del DOM a través de componentes Angular
- Gestión de estado con servicios inyectables
- Manejo de eventos mediante RxJS y observables
- Lógica de la aplicación separada de la UI

### Guía para Modificaciones

#### ✅ DO - Lo que deberías hacer

1. **Componentes con responsabilidad única**
   ```typescript
   // ✅ Bien: cada componente hace una cosa
   import { Component } from '@angular/core';
   import { PasosService } from '../services/pasos.service';
   
   @Component({ selector: 'app-paso-list', templateUrl: 'paso-list.component.html' })
   export class PasoListComponent {
     pasos: Paso[] = [];
   
     constructor(private pasosService: PasosService) {}
   
     cargarPasos(): void {
       this.pasosService.getPasos().subscribe(pasos => this.pasos = pasos);
     }
   }
   ```
   
   ```typescript
   // ❌ Mal: componente hace muchas cosas
   @Component({ selector: 'app-paso-list', template: `<div>...</div>` })
   export class PasoListComponent {
     constructor() {
       // lógica compleja aquí
     }
   }
   ```

2. **Servicios para lógica compartida**
   ```typescript
   // ✅ Bien: servicios inyectables
   import { Injectable } from '@angular/core';
   import { HttpClient } from '@angular/common/http';
   
   @Injectable({ providedIn: 'root' })
   export class PasosService {
     private apiUrl = 'http://localhost:3000/api/v1/pasos';
   
     constructor(private http: HttpClient) {}
   
     getPasos(): Observable<Paso[]> {
       return this.http.get<Paso[]>(this.apiUrl);
     }
   
     crearPaso(paso: { nombre: string; embedCode: string }): Observable<Paso> {
       return this.http.post<Paso>(this.apiUrl, paso);
     }
   }
   ```

3. **Usar event delegation en templates**
   ```html
   <!-- ✅ Bien: event binding en el container -->
   <div class="pasos-grid" (click)="onPasoClick($event)">
     <div class="paso-card" *ngFor="let paso of pasos">
       <h3>{{ paso.nombre }}</h3>
     </div>
   </div>
   ```

4. **Validación de datos en servicios**
   ```typescript
   // ✅ Bien: validación en el servicio
   crearPaso(paso: { nombre: string; embedCode: string }): Observable<Paso> {
     if (!paso.nombre || !paso.embedCode) {
       throw new Error('Nombre y embedCode son obligatorios');
     }
     return this.http.post<Paso>(this.apiUrl, paso);
   }
   ```

5. **Manejo de errores con try/catch**
   ```typescript
   // ✅ Bien: manejo de errores
   actualizarPaso(id: number, paso: Partial<Paso>): Observable<Paso> {
     try {
       return this.http.put<Paso>(`${this.apiUrl}/${id}`, paso).pipe(
         catchError(error => {
           console.error('Error al actualizar:', error);
           return of(null as any);
         })
       );
     } catch (error) {
       console.error('Excepción:', error);
       return of(null as any);
     }
   }
   ```

6. **Separar datos de UI**
   ```typescript
   // ✅ Bien: estado en servicio, UI en componente
   pasoselection = this.pasosService.pasos$;
   ```

7. **Usar environment files**
   ```typescript
   // ✅ Bien: environments/environment.ts y environment.prod.ts
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:3000/api/v1'
   };
   ```

#### ❌ DON'T - Evita hacer esto

1. **No hagas lógica en los templates**
   ```html
   <!-- ❌ Mal -->
   <button (click)="complexCalculation(x, y, z)">Hacer cálculo</button>
   
   <!-- ✅ Bien -->
   <button (click)="onCalcularClick()">Hacer cálculo</button>
   ```

2. **No imports directos a HTTP en componentes**
   ```typescript
   // ❌ Mal
   @Component({ selector: 'app-test', template: `<button (click)="http.post(...)">...</button>` })
   export class TestComponent {}
   
   // ✅ Bien
   @Component({ selector: 'app-test', template: `<button (click)="servicio.hacerAlgo()">...</button>` })
   export class TestComponent {
     constructor(public servicio: SomeService) {}
   }
   ```

3. **No uses global scope innecesariamente**
   ```typescript
   // ❌ Mal
   window.appData = { pasos: [] };
   
   // ✅ Bien
   // Usar services proporcionados en app.module.ts
   ```

4. **No debuguees con console.log en producción**
   ```typescript
   // ❌ Mal
   console.log('Paso agregado:', paso);
   console.log('Storage:', localStorage);
   
   // ✅ Mejor: solo durante desarrollo
   if (environment.production) {
     // silenciar
   } else {
     console.log('Paso:', paso);
   }
   ```

5. **No manipules HTML como string en componentes**
   ```typescript
   // ❌ Mal
   this.elemento.innerHTML = `<p>${userInput}</p>`;
   
   // ✅ Bien
   const p = document.createElement('p');
   p.textContent = userInput;
   this.elemento.appendChild(p);
   ```

6. **No uses localStorage sin try/catch** (solo si es necesario)
   ```typescript
   // ✅ Bien: manejo de errores
   try {
     const data = JSON.parse(localStorage.getItem('auth') || '{}');
     this.userSubject.next(data);
   } catch (e) {
     console.error('Error al leer localStorage');
     this.userSubject.next(null);
   }
   ```

7. **No saltes la validación en el backend**
   ```typescript
   // ❌ Mal: solo validación en frontend
   // (cualquiera puede enviar peticiones POST directamente)
   
   // ✅ Bien: validación en ambos lados
   // Frontend: validar antes de enviar
   // Backend: validar en cada endpoint (ver server.js)
   ```

### Funciones Importantes del Proyecto

| Función | Propósito | Entrada | Salida |
|---------|-----------|---------|--------|
| `getPasos()` | Obtiene lista de pasos | - | `Observable<Paso[]>` |
| `crearPaso(paso)` | Crear nuevo paso | `{ nombre, embedCode }` | `Observable<Paso>` |
| `actualizarPaso(id, paso)` | Actualizar paso | `id: number, partial Paso` | `Observable<Paso>` |
| `eliminarPaso(id)` | Eliminar paso | `id: number` | `Observable<boolean>` |
| `login(usuario, contrasena)` | Iniciar sesión | `usuario: string, contrasena: string` | `Observable<boolean>` |
| `logout()` | Cerrar sesión | - | `void` |
| `esAdmin()` | Verificar rol admin | - | `boolean` |

### Checklist para Cambios en TypeScript/Angular

- [ ] El código hace una cosa bien
- [ ] Nombre de función/componente describe qué hace
- [ ] Validación de datos de entrada
- [ ] Manejo de errores con try/catch o RxJS operators
- [ ] Sin lógica en HTML templates (usar services)
- [ ] Usar environment variables para URLs API
- [ ] Probado con `ng test` y `docker compose up`
- [ ] Sin variables globales innecesarias (window, etc)
- [ ] HTML escapado cuando se inserta contenido dinámico
- [ ] Commit con descripción clara

---

## 🖥️ Backend (Node.js + Express)

### Responsabilidades

- Servir la API REST CRUD
- Gestionar la base de datos SQLite
- Autenticación de administrador
- Seguimiento de seguridad (helmet, CORS, logging)

### Guía para Modificaciones

#### ✅ DO - Lo que deberías hacer

1. **Validar credenciales en cada endpoint protegido**
   ```javascript
   // ✅ Bien: validación en cada ruta sensible
   app.post('/api/v1/pasos', (req, res) => {
     const { usuario, contrasena, ...datos } = req.body;
     if (usuario !== ADMIN_USER || contrasena !== ADMIN_PASS) {
       return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
     }
     // ... continuar con creación
   });
   ```

2. **Usar parámetros preparados en SQLite**
   ```javascript
   // ✅ Bien: consultas preparadas contra SQL injection
   db.prepare('INSERT INTO pasos (nombre, embedCode) VALUES (?, ?)').run(nombre, embedCode);
   
   // ❌ Mal: concatenación de strings
   db.run(`INSERT INTO pasos (nombre, embedCode) VALUES ('${nombre}', '${embedCode}')`);
   ```

3. **Manejo centralizado de errores**
   ```javascript
   // ✅ Bien: middleware de error
   app.use((err, req, res, next) => {
     console.error('❌ Error sin manejar:', err);
     res.status(500).json({ success: false, message: 'Error interno del servidor' });
   });
   ```

4. **Usar .env para configuración sensible**
   ```javascript
   // ✅ Bien: cargar con dotenv
   require('dotenv').config();
   const ADMIN_PASS = process.env.ADMIN_PASS || 'pasos2026';
   
   // ❌ Mal: credenciales hardcodeadas
   // if (usuario === 'admin' && contrasena === 'pasos2026') // mal si se commitea
   ```

5. **Usar mejor-sqlite3 o better-sqlite3 correctamente**
   ```javascript
   // ✅ Bien: crear instancia una vez
   const db = new sqlite3('sqlite.db');
   const stmt = db.prepare('INSERT INTO pasos (nombre, embedCode) VALUES (?, ?)');
   stmt.run(nombre, embedCode);
   ```

6. **Probar endpoints antes de desplegar**
   ```bash
   # Con curl
   curl -X GET http://localhost:3000/api/v1/pasos
   
   # Con Postman
   # POST http://localhost:3000/api/v1/pasos
   # Body: { "nombre": "Basic Step", "embedCode": "..." }
   ```

#### ❌ DON'T - Evita hacer esto

1. **No uses SQL string concatenation**
   ```javascript
   // ❌ Mal
   db.run(`SELECT * FROM pasos WHERE nombre = '${nombre}'`);
   
   // ✅ Bien
   db.prepare('SELECT * FROM pasos WHERE nombre = ?').get(nombre);
   ```

2. **No inicies el servidor en puerto 80 sin configuración adecuada**
   ```javascript
   // ❌ Mal (en Docker, el puerto lo mapea compose)
   app.listen(80, () => console.log('Corriendo en puerto 80'));
   
   // ✅ Bien
   const PORT = process.env.PORT || 3000;
   app.listen(PORT, () => console.log(`Corriendo en puerto ${PORT}`));
   ```

3. **No olvides exportar el app para tests**
   ```javascript
   // ✅ Bien
   module.exports = app;
   
   // Permite: import { app } from './server' en tests
   ```

4. **No uses async/await incorrectamente en routes**
   ```javascript
   // ✅ Bien
   app.post('/', async (req, res) => { ... });
   
   // ❌ Mal (sin async, callback nesting profundo)
   app.post('/', (req, res) => { 
     setTimeout(() => { ... }, 100); // callback hell
   });
   ```

5. **No ignores los warnings de better-sqlite3**
   ```javascript
   // ✅ Bien: manejar errores de BD
   try {
     const result = stmt.run(datos);
   } catch (err) {
     console.error('Error en BD:', err);
     res.status(500).json({ success: false, message: 'Error de base de datos' });
   }
   ```

### Checklist para Cambios en Backend/Node.js

- [ ] Endpoint validado con credenciales admin
- [ ] Queries SQL usando parámetros preparados
- [ ] Errores manejados con mensajes apropiados
- [ ] Puerto configurado vía .env / process.env
- [ ] `module.exports = app` al final del archivo
- [ ] Probado con `npm run dev` y `docker compose up`
- [ ] Helmet, CORS y morgan configurados
- [ ] No hay SQL string concatenation
- [ ] Documentado en docs/api/endpoints.md si es nuevo endpoint

---

## 🐳 Docker y Despliegue

### Responsabilidades

- Orquestar contenedores Docker
- Gestionar builds multi-stage
- Configurar puertos y volúmenes
- Facilitar despliegue en un solo comando

### Guía para Modificaciones

#### ✅ DO - Lo que deberías hacer

1. **Usar docker compose up --build para desarrollo**
   ```bash
   docker compose up --build
   ```
   Esto levantará:
   - Backend Node.js en puerto 3000
   - Nginx en puerto 8080 sirviendo Angular

2. **Usar volúmenes para desarrollo**
   ```yaml
   # ✅ Bien: sincronizar código fuente
   volumes:
     - ./backend:/app/backend  # cambios en backend se reflejan al instante
     - ./frontend/angular/src:/app/frontend/angular/src  # cambios en frontend
   ```

3. **Usar .env en docker-compose**
   ```yaml
   # ✅ Bien
   environment:
     - NODE_ENV=development
     - DATABASE_PATH=/app/backend/sqlite.db
   ```

4. **Reconstruir después de cambios mayores**
   ```bash
   docker compose down
   docker compose up --build  # rebuilds imágenes modificadas
   ```

5. **Revisar puertos conflictivos**
   ```bash
   # ✅ Bien: puertos definidos en docker-compose.yml
   ports:
     - "3000:3000"  # backend
     - "8080:80"    # nginx/frontend
   ```

6. **Persistir la base de datos**
   ```yaml
   # ✅ Bien: volumen para SQLite
   volumes:
     - ./backend/sqlite.db:/app/backend/sqlite.db
   ```

7. **Revisar logs regularmente**
   ```bash
   docker compose logs -f    # ver todos los logs
   docker compose logs -f backend  # solo backend
   docker compose logs -f frontend   # solo frontend
   ```

#### ❌ DON'T - Evita hacer esto

1. **No commits el archivo sqlite.db a git**
   ```bash
   # ✅ Bien: .gitignore ya incluye sqlite.db
   # (ver .gitignore abajo)
   
   # ❌ Mal: commitear la base de datos
   git add backend/sqlite.db
   ```

2. **No modifiques Dockerfile sin entender multi-stage builds**
   ```yaml
   # ✅ Bien: mantener estructura existente a menos que sea necesario
   # Los stages son: frontend-build, backend-build, production
   
   # ❌ Mal: complicar innecesariamente la construcción
   ```

3. **No olvides detener contenedores antes de cambios mayores**
   ```bash
   docker compose down  # detener y limpiar
   ```

4. **No uses `latest` tags en producción**
   ```bash
   # ✅ Bien: usar versiones específicas o SHA
   image: node:20-alpine
   
   # ❌ Mal: image: node:latest (cambios inesperados)
   ```

### Checklist para Docker

- [ ] `docker compose up --build` levanta todos los servicios
- [ ] Accede a http://localhost:8080 (frontend)
- [ ] Accede a http://localhost:3000/api/v1/pasos (API)
- [ ] Los volúmenes de desarrollo sincronizan cambios
- [ ] sqlite.db persiste entre reinicios
- [ ] No hay contenedores huérfanos (`docker compose down`)
- [ ] Puertos 3000 y 8080 son libres en el host
- [ ] .env variables are passed correctly to containers

---

## 📄 HTML (ya no usado directamente - reemplazado por Angular)

Dado que el frontend es ahora Angular, los archivos HTML tradicionales han sido reemplazados por componentes Angular. Si necesitas agregar contenido estático:

- ✅ Agregar en `frontend/angular/src/index.html` (página de entrada)
- ✅ Los componentes usan `.html` en `src/app/*/`
- ✅ Los templates usan Material Design components
- ✅ Nunca agregar lógica `onclick` directamente - usar servicios y event binding

---

## 📦 Dependencias Clave

### Backend (package.json)
- `express` - Servidor HTTP
- `better-sqlite3` - Base de datos SQLite
- `helmet` - Security headers
- `cors` - CORS configurado
- `morgan` - HTTP request logging
- `dotenv` - Variables de entorno

### Frontend (angular/package.json)
- `@angular/animations` - Animaciones del framework
- `@angular/common` - Servicios comunes
- `@angular/core` - Core del framework
- `@angular/forms` - Formularios reactivos
- `@angular/router` - Enrutamiento
- `rxjs` - Programación reactiva
- `@angular/material` - Componentes UI Material Design

---

## 🛡️ Seguridad

### Reglas Obligatorias

1. **Nunca commitear `.env`** - contiene credenciales sensibles
2. **Siempre validar en backend** - el frontend puede ser bypassed
3. **Usar parámetros preparados** - prevenir SQL injection en SQLite
4. **Helmet headers siempre activados** - en server.js
5. **CORS configurado solo para dominios conocidos** - en producción

### Configuraciones Actuales

- **Backend**: helmet(), cors(), morgan('combined')
- **Frontend**: AuthGuard protege rutas, login requiere credenciales
- **Base de datos**: SQLite file-based, persiste en `backend/sqlite.db`
- **Entorno**: `.env` no subido a git (está en `.gitignore`)

---

## 📚 Recursos Útiles

- **MDN Web Docs**: https://developer.mozilla.org
- **Angular Documentation**: https://angular.dev/docs
- **Node.js API**: https://nodejs.org/docs
- **SQLite Docs**: https://www.sqlite.org/docs.html
- **Docker Compose**: https://docs.docker.com/compose/
- **better-sqlite3**: https://github.com/WiseLibs/better-sqlite3
- **Material Angular**: https://material.angular.io

---

## ✅ Antes de Hacer Commit

1. **TypeScript/Angular**: 
   - [ ] Código hace una cosa bien
   - [ ] Sin variables globales innecesarias
   - [ ] Validación de datos implementada
   - [ ] Manejo de errores considerado
   - [ ] Probado localmente

2. **Backend/Node.js**:
   - [ ] Endpoint probado con Postman/cURL
   - [ ] Credenciales validadas
   - [ ] Queries SQL seguras (parametrizadas)
   - [ ] Errores manejados apropiadamente
   - [ ] `.env` no modificado (o creado si es nuevo)

3. **Docker**:
   - [ ] `docker compose up --build` funciona
   - [ ] Frontend accesible en 8080
   - [ ] API accesible en 3000
   - [ ] Sin contenedores huérfanos

4. **Documentación**:
   - [ ] agents.md coherente con cambios
   - [ ] readme.md actualizado si es necesario
   - [ ] endpoints.md actualizado si hay nuevos endpoints
   - [ ] changelog.md actualizado con versión

---

## Ramas Git

El proyecto usa estrategia de ramas:

- `desa` - Desarrollo donde se integran las nuevas características
- `pro` - Producción, lista para desplegar en Oracle Cloud Free Tier
- `main` - Versión stable, tags de release

### Flujo de Trabajo

1. Crear rama desde `desa`: `git checkout -b nueva-caracteristica desa`
2. Realizar cambios y commits
3. Probar con `docker compose up --build`
4. Hacer merge a `pro` cuando esté funcional
5. Desplegar con `docker compose up -d` en el servidor

---

**Última actualización**: Diciembre 2026 - Reestructuración completa a Angular + Node.js + SQLite + Docker