# 🌿 FloraDesk

## 1. Description du projet

**FloraDesk** est une application web de gestion de pépinière. Elle permet de gérer les plantes, suivre les quantités disponibles en stock et consulter la météo pour adapter l'arrosage.

Ce projet est réalisé dans le cadre de la formation à YouCode.

## 2. Fonctionnalités

- Afficher la liste des plantes.
- Ajouter, modifier et supprimer une plante.
- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les plantes.
- Consulter les statistiques du stock.
- Identifier les plantes avec un stock faible.
- Rechercher une ville au Maroc et consulter sa météo.
- Afficher des conseils selon les conditions météo.
- Gérer les états Loading, Error et Empty.
- Gérer les erreurs JSON, HTTP et réseau.
- Réessayer le chargement des plantes en cas d'erreur.

## 3. Technologies utilisées

- **HTML5** : structure des pages.
- **JavaScript (Vanilla JS)** : fonctionnalités et interactions.
- **Tailwind CSS v4** : mise en forme et design responsive.
- **Fetch API** : récupération des données.
- **Open-Meteo API** : données météorologiques.
- **JSON** : stockage des données des plantes.

## 4. Structure du projet

```text
flora-desk/
│
├── assets/
│   ├── img/
│   │   └── plants.webp
│   └── icons.js
│
├── css/
│   ├── input.css
│   └── output.css
│
├── data/
│   └── plants.json
│
├── js/
│   ├── api/
│   │   ├── plantsApi.js
│   │   └── weatherApi.js
│   │
│   ├── modules/
│   │   ├── filters.js
│   │   ├── plants.js
│   │   ├── search.js
│   │   ├── tri.js
│   │   └── weather.js
│   │
│   ├── ui/
│   │   ├── afficherPlantes.js
│   │   ├── afficherTableauDeBord.js
│   │   └── gestionErreur.js
│   │
│   ├── utils/
│   │   ├── helpers.js
│   │   └── validation.js
│   │
│   └── main.js
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 5. Captures d'écran

### Hero Section

![Capture du hero section](./assets/img/frist-section.png)

### Tableau de bord

![Capture du tableau de bord](./assets/img/statistiques_section.png)

### Météo

![Capture de la météo](./assets/img/météo_section.png)

### Ajouter des plantes

![Capture d'ajouter des plantes](./assets/img/gestion-plantes.png)

### Gestion des plantes

![Capture de la gestion des plantes](./assets/img/gestion-plantes.png)

## 6. Tests du projet

Les tests ont été effectués manuellement afin de vérifier le bon fonctionnement des fonctionnalités de FloraDesk.

| Fonctionnalité | Test effectué | Résultat |
|---|---|---|
| Tableau de bord | Vérification des statistiques | Réussi |
| Ajout d'une plante | Ajouter une nouvelle plante | Réussi |
| Modification | Modifier les informations d'une plante | Réussi |
| Suppression | Supprimer une plante | Réussi |
| Recherche | Rechercher une plante par son nom | Réussi |
| Filtrage | Filtrer par catégorie | Réussi |
| Tri | Trier les plantes | Réussi |
| Météo | Rechercher une ville marocaine | Réussi |
| Gestion des erreurs | Tester une erreur réseau | Réussi |
| Loading / Error / Empty | Vérifier les différents états | Réussi |

*Les résultats sont à mettre à jour selon les tests réellement effectués.*

## 7. Installation et lancement du projet

### Prérequis

- Node.js
- npm
- Visual Studio Code

### Étape 1 : Cloner le projet

```bash
git clone https://github.com/mr-mohame/flora-desk.git
```

### Étape 2 : Accéder au dossier

```bash
cd flora-desk
```

### Étape 3 : Installer les dépendances

```bash
npm install
```

### Étape 4 : Lancer Tailwind CSS

```bash
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
```

### Étape 5 : Ouvrir l'application

Ouvrir le fichier `index.html` avec Live Server dans Visual Studio Code.

### 8. Présentation du projet

Découvrez la présentation complète de FloraDesk : [Voir la présentation de FloraDesk](https://canva.link/k0u4zwc62c0a95a)

## 9. Live Demo

Découvrez l'application FloraDesk en ligne :
[🌐 Accéder à FloraDesk](https://mr-mohame.github.io/flora-desk/)

## 👨‍💻 Auteur

**Mohamed Lamssiah**

Étudiant en développement web 1ère année à YouCode, Maroc.

GitHub : [mr-mohame](https://github.com/mr-mohame)
