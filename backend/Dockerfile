FROM node:18-alpine

WORKDIR /app

# Install build dependencies for native modules (bcrypt) and OpenSSL for Prisma
RUN apk add --no-cache python3 make g++ openssl

# Copy package files
COPY package*.json ./

# Copy prisma schema before npm install so Prisma can generate client
COPY prisma ./prisma/

RUN npm install

# Generate Prisma Client
RUN npx prisma generate

# Copy the rest of the application
COPY . .

EXPOSE 3001

CMD ["sh", "-c", "npx prisma db push && npm run dev"]
