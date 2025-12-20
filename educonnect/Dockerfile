# ---- build ----
FROM node:20-alpine AS build
WORKDIR /repo

# Copiamos package.json + package-lock.json DESDE educonnect/
COPY educonnect/package*.json ./educonnect/
WORKDIR /repo/educonnect
RUN npm ci

# Copiamos el resto del código
COPY educonnect/ ./
RUN npm run build

# ---- run ----
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY educonnect/package*.json ./
RUN npm ci --omit=dev

COPY --from=build /repo/educonnect/dist ./dist

CMD ["node", "dist/main"]
