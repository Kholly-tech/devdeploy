FROM node:22-alpine

WORKDIR /app

COPY app/package*.json ./

RUN npm ci --omit=dev

COPY app/ ./

EXPOSE 5005

CMD [ "npm", "start" ]