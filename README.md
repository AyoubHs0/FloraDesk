 FloraDesk

FloraDesk est une application web Front-End permettant de simplifier la gestion quotidienne de l'inventaire d'une pépinière.

 Objectifs

- Digitaliser la gestion des plantes.
- Faciliter le suivi des stocks.
- Identifier les ruptures de stock.
- Consulter les conditions météorologiques.

 Fonctionnalités

- Tableau de bord avec des indicateurs KPI.
- Ajout, modification et suppression des plantes (CRUD).
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix et quantité.
- Alertes visuelles de stock.
- Consultation de la météo avec Open-Meteo API.
- Interface responsive.

 Technologies utilisées

- HTML5
- CSS3
- Tailwind CSS
- JavaScript ES6 Modules
- JSON
- Fetch API
- Open-Meteo API

 Structure du projet

FloraDesk/
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── img/
├── js/
│   ├── main.js
│   ├── inventory.js
│   ├── filters.js
│   ├── Api.js
│   ├── weather.js
│   ├── validation.js
│   └── ui.js
├── index.html
└── README.md

 Gestion des stocks

| Quantité | État du stock |
|----------|---------------|
| 0 | Rupture de stock |
| 1 à 5 | Stock critique |
| Plus de 5 | Stock normal |

 Installation

1. Cloner le dépôt GitHub.
2. Ouvrir le projet avec Visual Studio Code.
3. Lancer index.html avec l'extension Live Server.

Une connexion Internet est nécessaire pour utiliser l'API météorologique.

Perspectives d'amélioration

- Persistance des données avec LocalStorage.
- Ajout de graphiques statistiques.
- Historique des mouvements de stock.
- Authentification des utilisateurs.
- Notifications automatiques.

 Contexte pédagogique

Projet réalisé dans le cadre de la formation en développement web à YouCode.

---

FloraDesk — Une gestion simple et intelligente de votre pépinière.