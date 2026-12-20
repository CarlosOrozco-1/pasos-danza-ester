# ==================== Multi-stage Docker Build ====================
# Etapa 1: Build de Angular Frontend
FROM node:20-alpine AS frontend-build

# Crear directorio de trabajo
WORKDIR /app/frontend

# Copiar archivos de package.json y package-lock.json
COPY frontend/angular/package.json frontend/angular/package-lock.json ./

# Instalar dependencias
RUN npm install

# Copiar todo el código fuente
COPY frontend/angular/src ./src
COPY frontend/angular/angular.json ./angular.json

# Build de producción de Angular
# --configuration production por defecto, o 'npm run build'
RUN npm run build --configuration production

# Etapa 2: Build de Node.js Backend
FROM node:20-alpine AS backend-build

# Crear directorio de trabajo
WORKDIR /app/backend

# Copiar package.json y package-lock.json del backend
COPY backend/package.json backend/package-lock.json ./

# Instalar dependencias del backend
RUN npm install

# Copiar código fuente del backend
COPY backend/. .

# Etapa 3: Imagen final con ambos componentes
FROM node:20-alpine AS production

# Crear directorios de trabajo
WORKDIR /app

# Crear directorios necesarios
RUN mkdir -p /app/logs

# Copiar build de Angular desde la etapa de build
COPY --from=frontend-build /app/frontend/dist ./frontend/dist

# Copiar aplicación backend desde la etapa de build
COPY --from=backend-build /app/backend ./backend

# Exponer puertos
# - Puerto 3000: API REST Node.js/Express
# - Puerto 80: Servir archivos estáticos de Angular (servido por Node)
EXPOSE 3000 80

# Variables de entorno por defecte
ENV NODE_ENV=production
ENV PORT=3000

# Comando para iniciar la aplicación
# El backend sirve la API y también sirve los archivos estáticos de Angular
CMD ["node", "backend/server.js"]