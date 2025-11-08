# Imagen base
FROM node:18-alpine

# Carpeta de trabajo
WORKDIR /app

# Solo package.json para aprovechar cache
COPY package.json ./
RUN npm install --only=production

# Copia el código
COPY . .

# Puerto y comando
EXPOSE 3000
CMD ["npm", "start"]
