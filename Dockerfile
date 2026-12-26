FROM node:22-alpine AS production-dependencies

WORKDIR /app

COPY app/package*.json ./

RUN npm ci --omit=dev

FROM node:22-alpine AS verify

WORKDIR /app

COPY app/package*.json ./
RUN npm ci
COPY app/ ./
RUN npm run lint && npm test

FROM node:22-alpine AS runtime

ENV NODE_ENV=production
WORKDIR /app

COPY --from=production-dependencies /app/node_modules ./node_modules
COPY app/package*.json ./
COPY app/server.js app/app.js app/db.js ./
COPY app/routes ./routes

EXPOSE 5005

CMD ["npm", "start"]