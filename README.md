# 🦌 Reindeer Rush 🎄

Un jeu mobile simple, rapide et sur le thème de Noël, où le joueur doit gérer les besoins d'une équipe de rennes du Père Noël pour marquer le maximum de points.

## 🕹️ Concept du Jeu

L'objectif de "Reindeer Rush" est de tester la réactivité et la gestion du temps du joueur.

- **Rennes & Besoins** : Une équipe de rennes apparaît à l'écran, chacun pouvant exprimer un besoin (faim, soif, amour).
- **Mécanique** : Le joueur doit sélectionner l'objet correspondant dans l'inventaire puis l'appliquer sur le bon renne.
- **Scoring** : Les actions rapides et correctes augmentent le score et construisent un combo cumulatif (multiplicateur de points tous les 5 succès).
- **Difficulté** : Une erreur ou un délai trop long coûte une vie. Le jeu se termine à 0 vie.
- **Rejouabilité** : Les meilleurs scores sont enregistrés localement.

## 📦 Stack Technique

Ce projet est construit avec une stack JavaScript/TypeScript moderne, optimisée pour la performance et la maintenabilité.

| Catégorie          | Technologie                | Rôle                                                                                 |
| :----------------- | :------------------------- | :----------------------------------------------------------------------------------- |
| **Framework**      | **React 18**               | Bibliothèque pour la construction de l'interface utilisateur.                        |
| **Langage**        | **TypeScript**             | Ajoute le typage statique pour une meilleure robustesse et moins d'erreurs.          |
| **Build Tool**     | **Vite**                   | Outil de construction rapide pour le développement et l'empaquetage.                 |
| **Styling**        | **Tailwind CSS v4 (Next)** | Framework CSS utilitaire pour un design rapide et mobile-first.                      |
| **Gestion d'État** | **Zustand**                | Solution de gestion d'état légère, rapide et sans boilerplate.                       |
| **Animations**     | **Framer Motion**          | Bibliothèque pour des animations fluides et expressives (rennes et transitions).     |
| **Navigation**     | **React Router v6**        | Gestion de la navigation entre les différentes vues du jeu.                          |
| **Persistance**    | `localStorage`             | Stockage des paramètres utilisateur et du tableau des meilleurs scores (Highscores). |

## 🚀 Démarrage du Projet

### Pré-requis

Assurez-vous d'avoir [Node.js](https://nodejs.org/) (version 18+) et npm installés.

### Installation

1.  Clonez ce dépôt (si vous utilisez Git) ou téléchargez les fichiers.
2.  Accédez au répertoire du projet :
    ```bash
    cd reindeer-rush
    ```
3.  Installez toutes les dépendances :
    ```bash
    npm install
    ```

### Lancement

Démarrez le serveur de développement local :

```bash
npm run dev
```
