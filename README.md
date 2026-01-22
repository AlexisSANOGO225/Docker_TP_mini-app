# 📝 Mini-application CRUD – Gestion de tâches (Docker)

## 📌 Présentation du projet

Ce projet est une mini-application **CRUD full-stack** permettant de gérer des tâches.
Il a été réalisé dans le cadre d’un TP visant à comprendre l’architecture d’une application moderne conteneurisée avec **Docker**.

L’application permet de :
- Ajouter une tâche
- Afficher la liste des tâches
- Modifier une tâche
- Supprimer une tâche

---

## 👥 Groupe

- Classe : (25-26 DSP) DSP5 Archi O24A (4-5)
- Réalisé par : SANOGO Alexis

---

## 🏗️ Architecture de l’application

mini-app/
├── frontend/ # Interface utilisateur
├── backend/ # API REST
├── docker/ # Dockerfiles
└── docker-compose.yml


---

## Lancer le projet
docker-compose up --build


---

## Arrêter le projet
docker-compose down

---

## Fonctionnalités
(Ajouter, Afficher, Modifier, Supprimer des tâches)

Frontend : http://localhost:8080
Backend : http://localhost:3000
MongoDB Compass : http://localhost:8081
Arrêter : docker-compose down (les données persistent)
