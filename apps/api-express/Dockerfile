# Multi-stage build para API Express
FROM node:22-alpine AS base

# Instalar pnpm - usar la misma versión que localmente
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

WORKDIR /app

# Copiar archivos de dependencias
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY apps/api-express/package.json ./apps/api-express/

# Instalar dependencias
RUN pnpm install --frozen-lockfile

# Stage de build
FROM base AS build
WORKDIR /app
COPY . .
# Ejecutar build desde la raíz del workspace usando el filtro de pnpm
RUN pnpm --filter api-express build

# Stage final
FROM node:22-alpine AS runtime

# Habilitar pnpm en la imagen final
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

WORKDIR /app

ENV NODE_ENV=production

# Copiar archivos necesarios del workspace para instalar dependencias de producción
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY .npmrc ./
COPY apps/api-express/package.json ./apps/api-express/

# Instalar solo dependencias de producción (sin dev)
RUN pnpm install --frozen-lockfile --prod

# Copiar artefactos construidos
COPY --from=build /app/apps/api-express/dist ./dist

EXPOSE 3000

ENV PORT=3000

CMD ["node", "dist/index.js"]

