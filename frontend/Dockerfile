FROM node:20-alpine AS builder

WORKDIR /frontend

COPY package* .

RUN npm ci

COPY . .

RUN npm run build

FROM node:20-alpine AS runner

RUN npm i -g serve

WORKDIR /frontend

COPY --from=builder /frontend/dist ./dist

EXPOSE 5173

CMD [ "serve","-s", "dist" ,"-l", "5173" ]
