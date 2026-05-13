FROM node:22-alpine
WORKDIR /app
RUN apk add --no-cache curl
COPY package*.json ./
RUN npm install
COPY ./prisma ./
RUN npx prisma generate
COPY . .
EXPOSE 3000
CMD [ "sh", "-c", "npx prisma migrate deploy && npm run dev" ]
