# Evolve Cart - Application E-commerce Full-Stack

Une application e-commerce moderne avec React.js (Vite) et Node.js (Express) + MongoDB Atlas.

## 🚀 Fonctionnalités

- **Frontend**: React.js avec Vite, Hooks, Context API, Tailwind CSS
- **Backend**: Node.js + Express, MongoDB Atlas avec Mongoose
- **Authentification**: JWT sécurisé
- **Produits**: CRUD complet des produits
- **Panier**: Gestion locale du panier
- **Commandes**: Système de commandes
- **Admin**: Dashboard admin pour gestion

## 📁 Structure du Projet

```
evolve-cart/
├── backend/                 # API Backend
│   ├── config/
│   │   └── db.js           # Connexion MongoDB
│   ├── controllers/        # Logique métier
│   ├── middlewares/        # Middlewares (auth, admin)
│   ├── models/             # Modèles Mongoose
│   ├── routes/             # Routes API
│   ├── utils/              # Utilitaires
│   ├── server.js           # Point d'entrée serveur
│   ├── seeder.js           # Script de données de test
│   └── .env                # Variables d'environnement
├── src/                    # Frontend React
│   ├── components/         # Composants réutilisables
│   ├── context/            # Context API (Auth, Cart, Wishlist)
│   ├── pages/              # Pages de l'application
│   ├── lib/                # Utilitaires (API, utils)
│   └── ...
├── public/                 # Assets statiques
└── package.json            # Dépendances
```

## 🛠️ Installation et Configuration

### Prérequis

- Node.js (v18+)
- MongoDB Atlas account
- npm ou yarn

### 1. Cloner le projet

```bash
git clone <repository-url>
cd evolve-cart
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configuration de la base de données

- Créez un compte MongoDB Atlas
- Créez un cluster et une base de données
- Copiez la connection string dans `backend/.env`

Le fichier `.env` contient :
```
MONGO_URI=votre_mongo_uri
JWT_SECRET=votre_jwt_secret
PORT=5000
```

### 4. Importer les données de test

```bash
npm run data:import
```

Cela crée :
- 1 utilisateur admin: `admin@example.com` / `123456`
- 1 utilisateur normal: `john@example.com` / `123456`
- 6 produits de test

### 5. Lancer l'application

**Backend:**
```bash
npm run server:dev
```
Le serveur démarre sur http://localhost:5000

**Frontend:**
```bash
npm run dev
```
L'application React démarre sur http://localhost:5173

## 🔗 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

### Utilisateurs
- `GET /api/users/profile` - Profil utilisateur (protégé)
- `GET /api/users` - Tous les utilisateurs (admin)

### Produits
- `GET /api/products` - Liste des produits
- `GET /api/products/:id` - Détail produit
- `POST /api/products` - Créer produit (admin)
- `PUT /api/products/:id` - Modifier produit (admin)
- `DELETE /api/products/:id` - Supprimer produit (admin)

### Commandes
- `POST /api/orders` - Créer commande (protégé)
- `GET /api/orders/myorders` - Mes commandes (protégé)
- `GET /api/orders` - Toutes les commandes (admin)
- `GET /api/orders/:id` - Détail commande (protégé)
- `PUT /api/orders/:id/pay` - Marquer payée (protégé)
- `PUT /api/orders/:id/deliver` - Marquer livrée (admin)

## 🔐 Authentification

L'application utilise JWT pour l'authentification :
- Token stocké dans localStorage
- Intercepteur Axios pour ajouter automatiquement le token
- Routes protégées côté frontend
- Middleware `protect` et `admin` côté backend

## 🎨 Frontend

- **Routing**: React Router avec routes protégées
- **État**: Context API pour Auth, Cart, Wishlist
- **UI**: Shadcn/ui + Tailwind CSS
- **Requêtes**: Axios avec intercepteurs
- **Notifications**: React Hot Toast

## ⚙️ Backend

- **Architecture**: MVC (Models, Views, Controllers)
- **Sécurité**: Hash des mots de passe avec bcrypt
- **Validation**: Middleware d'erreurs global
- **CORS**: Configuré pour le développement

## 🚀 Déploiement

### Backend
```bash
npm run build
# Déployer sur Heroku, Vercel, ou serveur Node.js
```

### Frontend
```bash
npm run build
# Déployer sur Netlify, Vercel, ou CDN
```

## 📝 Scripts Disponibles

- `npm run dev` - Démarrer le frontend en développement
- `npm run server` - Démarrer le backend
- `npm run server:dev` - Démarrer le backend avec nodemon
- `npm run data:import` - Importer données de test
- `npm run data:destroy` - Supprimer données de test
- `npm run build` - Build le frontend pour production
- `npm run test` - Lancer les tests

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.
