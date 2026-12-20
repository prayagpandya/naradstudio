FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000 5001 5002 5003
CMD ["node", "orchestrator.js"]
