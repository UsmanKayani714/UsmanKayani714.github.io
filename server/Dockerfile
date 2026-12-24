FROM node:24-alpine
WORKDIR /app

# Dependencies first: Docker reuses this layer until the package files change
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .
USER node
CMD ["npm", "start"]
