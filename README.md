# 🧪 TP React — Projet Intégrateur

> Application web complète construite avec React : gestion du state, navigation multi-pages et déploiement en production. Ce TP de synthèse consolide l'ensemble des notions fondamentales de l'écosystème React à travers la réalisation d'un projet Blog simple.

---

## 🎯 Objectifs

- Créer et structurer des composants fonctionnels React
- Gérer l'état local d'une application avec `useState`
- Capturer et traiter les événements utilisateurs (clics, saisie, soumission)
- Mettre en place une navigation multi-pages avec React Router
- Intégrer des styles et des ressources statiques dans un projet React
- Construire et déployer une application en production sur une plateforme d'hébergement

---

## 🛠️ Technologies utilisées

| Outil / Technologie | Rôle |
|---|---|
| **React** | Bibliothèque principale pour la construction de l'interface utilisateur en composants |
| **JavaScript (ES6+)** | Langage de programmation utilisé pour la logique applicative |
| **React Router DOM** | Gestion de la navigation et du routage entre les pages de l'application |
| **useState** | Hook React pour déclarer et manipuler l'état local des composants |
| **Create React App** | Outil de scaffolding pour initialiser le projet avec une configuration prête à l'emploi |
| **npm** | Gestionnaire de paquets pour l'installation des dépendances |
| **CSS** | Mise en forme et stylisation des composants |
| **Netlify / Vercel** | Plateformes de déploiement pour la mise en ligne de l'application |

---

## 🗂️ Architecture du projet

```
mon-projet-react/
│
├── public/
│   └── index.html              # Fichier HTML racine — point d'entrée du navigateur
│
├── src/
│   ├── components/
│   │   ├── ArticleList.js      # Composant affichant la liste de tous les articles du blog
│   │   └── ArticleDetail.js    # Composant affichant le contenu détaillé d'un article
│   │
│   ├── pages/
│   │   ├── Accueil.js          # Page d'accueil — liste des articles ou des tâches
│   │   └── Article.js          # Page de détail — affichage complet d'un article sélectionné
│   │
│   └── App.js                  # Point d'entrée de l'interface — configuration du routeur et des routes
│
├── build/                      # Dossier généré par `npm run build` — prêt pour le déploiement
│
└── package.json                # Déclaration des dépendances et des scripts du projet
```

---

## 📋 Exercices

| N° | Titre | Concepts abordés |
|---|---|---|
| 1 | Préparation de l'environnement | Installation de Node.js, initialisation avec Create React App, démarrage du serveur de développement |
| 2 | Choix et cadrage du projet | Analyse des besoins, définition de la structure de l'application (Option A : To-Do List / Option B : Blog) |
| 3 | Structuration des dossiers | Organisation du projet en dossiers `components/` et `pages/`, séparation des responsabilités |
| 4 | Création des composants | Composants fonctionnels React, props, affichage conditionnel |
| 5 | Gestion du state | Hook `useState`, mise à jour de l'état, re-rendu des composants |
| 6 | Gestion des événements | Événements `onClick`, `onChange`, `onSubmit`, interaction utilisateur |
| 7 | Navigation avec React Router | Installation de `react-router-dom`, définition des routes, liens de navigation avec `Link` |
| 8 | Déploiement | Build de production avec `npm run build`, mise en ligne sur Netlify ou Vercel |

---

## 🎬 Démonstration vidéo

> 🔗 

https://github.com/user-attachments/assets/2e1e1882-93c3-4619-a727-897b475d859b



La vidéo illustre :

- Le lancement du projet en local avec `npm start`
- La navigation entre la page d'accueil et la page de détail
- la consultation d'articles (Blog)
- La mise à jour dynamique de l'interface grâce à la gestion du state
