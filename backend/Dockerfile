FROM node:20-alpine AS builder

WORKDIR /backend

COPY package* .

RUN npm ci

COPY . .

ENV DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
# this is just a placeholder so npx prisma generate works

RUN npm run build

RUN npx prisma generate

FROM node:20-alpine AS runner

WORKDIR /backend

COPY package* .

RUN npm ci --omit=dev

COPY --from=builder /backend/dist ./dist

EXPOSE 3000

CMD [ "npm","run","start" ]