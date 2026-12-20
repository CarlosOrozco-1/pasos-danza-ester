# ==================== Dockerfile multi-stage ====================
# Etapa 1: compilar Angular
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/angular/package*.json ./
RUN npm install
COPY frontend/angular/ ./
RUN npm run build -- --configuration production

# Etapa 2: preparar backend (better-sqlite3 necesita compiladores)
FROM node:20-bookworm-slim AS backend-build
WORKDIR /app/backend
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY backend/package*.json ./
RUN npm install --omit=dev
COPY backend/ ./

# Etapa 3: imagen de frontend con Nginx
FROM nginx:alpine AS frontend
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=frontend-build /app/frontend/dist/pasos-danza-frontend /usr/share/nginx/html
EXPOSE 80

# Etapa 4: imagen de backend Node.js
FROM node:20-bookworm-slim AS backend
WORKDIR /app
RUN mkdir -p /data
COPY --from=backend-build /app/backend ./
ENV NODE_ENV=production \
    PORT=3000 \
    DATABASE_PATH=/data/sqlite.db
EXPOSE 3000
CMD ["node", "server.js"]
