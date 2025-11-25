# Multi-stage build para Frontend

# Stage de base
FROM node:22-alpine AS base

# Instalar pnpm - usar la misma versión que localmente
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

WORKDIR /app

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY apps/frontend/package.json ./apps/frontend/

# Instalar dependencias
RUN pnpm install --frozen-lockfile

# Stage de build
FROM base AS build
WORKDIR /app
COPY . .
# Ejecutar build desde la raíz del workspace usando el filtro de pnpm
RUN pnpm --filter frontend build

# Stage final con nginx
FROM nginx:alpine

# Copiar archivos construidos
COPY --from=build /app/apps/frontend/dist /usr/share/nginx/html

# Configuración de nginx
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

