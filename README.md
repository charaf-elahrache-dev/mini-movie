# 🎬 Movie App

Mini-application React pour rechercher des films et consulter leurs informations (API OMDb).

*Application en ligne :* https://movie-app-xxxx.vercel.app

## Fonctionnalités
- Recherche de films par titre (formulaire contrôlé)
- Résultats en cartes : affiche, titre, année
- Page de détails : synopsis, acteurs, genre, note IMDb
- Films en tendance sur la page d'accueil
- Page « À propos » et barre de navigation

## Technologies
React, React Router, Vite, API [OMDb](https://www.omdbapi.com/)

## Installation
bash
npm install
npm run dev


## Structure

src/
├── components/  SearchForm.js, MovieCard.js, Navbar.js
├── pages/       About.js, Home.js, Movies.js, MovieDetails.js
├── api.js       appels à l'API OMDb
├── App.jsx      routes
└── main.jsx     point d'entrée


## Auteur
charaf eddine elahrache — module React-js, ISTA Ouarzazate (2026)