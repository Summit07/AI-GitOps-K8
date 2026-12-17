# Frontend Dockerfile (Next.js)
FROM node:20-alpine

WORKDIR /app

# Copy package file
COPY package.json ./
RUN npm install --include=dev --legacy-peer-deps

# Copy source code
COPY . .

# Build the Next.js app
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
