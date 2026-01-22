# Image officielle Node.js
FROM node:20-alpine

# Créer le dossier de travail
WORKDIR /app

# Copier package.json et package-lock.json
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier tout le code backend (sera remplacé par bind mount)
COPY . .

# Exposer le port
EXPOSE 3000

# Lancer le serveur
CMD [ "node", "server.js" ]