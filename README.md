# Alerte Communautaire Cyclone & Securite

Application web full‑stack pour la diffusion d alertes **cyclone, pluie, inondation et securite**
partagees par la communaute et des contributeurs de confiance.

---

## Captures d ecran

Les captures se trouvent dans le dossier `screenshoots/` a la racine du projet.

1. **Page publique d accueil (citoyen)**  
   Apercu des alertes publiques, filtres par type / niveau / zone.  
   ![Page publique - alertes citoyen](screenshoots/01-Public.png)

2. **Inscription contributeur**  
   Formulaire de creation de compte contributeur (citoyen sans compte reste sur la page publique).  
   ![Inscription contributeur](screenshoots/02-Inscription.png)

3. **Connexion contributeur**  
   Formulaire de login protege par JWT pour acceder a l espace contributeur.  
   ![Connexion contributeur](screenshoots/03-Connexion.png)

4. **Liste des alertes (contributeur)**  
   Tableau des alertes creees, avec statut, zone, type et actions (modifier, supprimer, etc.).  
   ![Liste des alertes contributeur](screenshoots/04-Alertes.png)

5. **Formulaire nouvelle alerte**  
   Creation ou edition d une alerte (type, niveau, zone, description).  
   ![Formulaire nouvelle alerte](screenshoots/05-Formulaire_Ajout_Alert.png)

---

## Description du projet

Cette application permet de :

- Afficher publiquement les **alertes validees** pour tous les citoyens (sans compte).
- Permettre aux **contributeurs** de :
  - creer de nouvelles alertes (cyclone, pluie, inondation, securite),
  - modifier ou supprimer leurs alertes,
  - suivre le statut de validation (EN_ATTENTE, VALIDEE, REJETEE).
- Offrir un flux quasi temps reel grace a **Socket.IO** (creation / validation d alerte).
- Gérer les **zones geographiques** (regions, villes, quartiers) pour que chaque alerte soit
  rattachee a un territoire precis de Madagascar.

Les comptes **citoyen** ne sont pas exposes dans l interface :
- les citoyens consultent les alertes directement sur la page publique,
- seuls les **contributeurs** disposent d un compte pour signaler des alertes.

---

## Stack technique

### Backend (API)

- **Node.js + Express**
- Base de donnees **MySQL**
- Authentification **JWT** (JSON Web Token)
- Gestion des droits par roles : `CONTRIBUTEUR`, `MODERATEUR`, `ADMIN` (et `CITOYEN` en base)
- Websockets avec **Socket.IO** pour les notifications temps reel
- Fichier de schema SQL : `backend/db/schema.sql`

### Frontend (SPA)

- **Angular 21** (standalone components)
- TypeScript
- Formulaires avec `FormsModule`
- `HttpClient` pour consommer l API Express
- `socket.io-client` pour recevoir les alertes en temps reel

Architecture generale :

- Dossier `backend/` : API REST + Websocket (Express + Socket.IO)
- Dossier `frontend/` : application Angular (page publique + espace contributeur)

---

## Installation

### Prerequis

- Node.js installe sur la machine
- MySQL installe et un utilisateur avec acces a une base

### 1. Backend (API Express)

```bash
cd "C:\Users\Miguel\Desktop\Application Janvier\AlerteCommunautaireCycloneSecurity\backend"

npm install
```

Configurer la base MySQL dans `backend/.env` avec tes identifiants (host, user, password,
database).

Initialiser la base avec le schema :

```sql
-- Dans MySQL / phpMyAdmin
SOURCE backend/db/schema.sql;
```

Lancer l API en mode developpement :

```bash
npm run dev
```

Cela demarre l API sur `http://localhost:4000`.

### 2. Frontend (Angular)

Dans un autre terminal :

```bash
cd "C:\Users\Miguel\Desktop\Application Janvier\AlerteCommunautaireCycloneSecurity\frontend"

npm install
npm start
```

L application Angular sera accessible sur : `http://localhost:4200`.

- La page d accueil publique affiche les alertes validees.
- Le bouton **Connexion** permet aux contributeurs de se connecter.
- L espace **contributeur** permet de creer / modifier les alertes.

---

## Scripts npm utiles

### Backend

- `npm run dev` : demarre le serveur Express avec **nodemon** (rechargement auto).
- `npm start` : demarre le serveur Express en mode production simple.

### Frontend

- `npm start` : demarre `ng serve` (Angular dev server) sur le port 4200.
- `npm run build` : build de production Angular.

---

## Structure du projet

```text
Application Janvier\AlerteCommunautaireCycloneSecurity
├── backend/
│   ├── db/
│   │   └── schema.sql
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/app/
│   │   ├── features/
│   │   │   ├── public/        # page publique des alertes
│   │   │   └── contributor/   # espace contributeur
│   │   └── core/              # services, models, guards
│   └── package.json
├── screenshoots/               # captures d ecran utilisees dans le README
└── README.md
```

---

## Objectif du projet

Ce projet sert de **demo technique** pour :

- montrer une architecture moderne **Node.js + Angular** pour un systeme d alerte,
- illustrer l usage de **JWT**, **roles**, **Websocket**, et **MySQL**,
- fournir une base pour un futur systeme national d alerte communautaire Cyclone & Securite.
