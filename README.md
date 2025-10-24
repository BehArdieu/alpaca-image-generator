# 🦙 Générateur d'Alpaca

Un générateur d'avatar d'alpaca interactif créé avec React ! Personnalisez votre propre alpaca avec différentes coiffures, accessoires, expressions et arrière-plans, puis téléchargez votre création.

![Alpaca Generator](https://img.shields.io/badge/React-19.2.0-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Status](https://img.shields.io/badge/Status-Complete-success)

## ✨ Fonctionnalités

- 🎨 **Personnalisation complète** : Cheveux, oreilles, yeux, bouche, cou, jambes, accessoires et arrière-plan
- 🎲 **Génération aléatoire** : Créez un alpaca unique en un clic
- 💾 **Téléchargement d'image** : Exportez votre création en PNG
- 📱 **Interface responsive** : Fonctionne sur desktop et mobile
- ⚡ **Temps réel** : Voir les changements instantanément

## 🚀 Démarrage rapide

### Prérequis
- Node.js (version 14 ou plus récente)
- npm ou yarn

### Installation

1. **Cloner le repository**
```bash
git clone https://gitlab.com/BehArdieu/alpaca-image-generator.git
cd alpaca-image-generator
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer l'application**
```bash
npm start
```

4. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

## 🛠️ Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Lance l'application en mode développement |
| `npm run build` | Crée une version de production optimisée |
| `npm test` | Lance les tests unitaires |
| `npm run eject` | Éjecte la configuration (irréversible) |

## 🏗️ Architecture du projet

```
src/
├── components/
│   ├── AlpacaDisplay.js      # Zone d'affichage de l'alpaca
│   ├── CustomizationPanel.js # Panneau de personnalisation principal
│   ├── AccessorySelector.js  # Sélecteur de parties du corps
│   ├── StyleSelector.js      # Sélecteur de styles
│   └── ActionButtons.js      # Boutons d'action (Random, Download)
├── App.js                    # Composant principal
├── App.css                   # Styles globaux
└── index.js                  # Point d'entrée

public/
└── assets/                   # Images des différentes parties
    ├── hair/                 # Coiffures
    ├── eyes/                 # Expressions des yeux
    ├── mouth/                # Expressions de la bouche
    ├── ears/                 # Positions des oreilles
    ├── neck/                 # Positions du cou
    ├── leg/                  # Positions des jambes
    ├── accessories/          # Accessoires
    └── backgrounds/          # Arrière-plans
```

## 🎯 Comment utiliser

1. **Sélectionnez une partie** à personnaliser (Cheveux, Yeux, etc.)
2. **Choisissez un style** dans la section "STYLE"
3. **Répétez** pour toutes les parties que vous voulez personnaliser
4. **Utilisez "Aléatoire"** pour générer un alpaca unique
5. **Cliquez "Télécharger"** pour sauvegarder votre création

## 🛠️ Technologies utilisées

- **React 19.2.0** - Framework JavaScript
- **Canvas API** - Génération d'images composites
- **CSS Grid & Flexbox** - Mise en page responsive
- **ES6+** - Fonctionnalités JavaScript modernes

## 🎨 Personnalisations disponibles

### Cheveux
- Défaut, Court, Frange, Élégant, Quiff, Boucles, Fantaisie

### Yeux
- Défaut, En colère, Coquin, Panda, Intelligent, Étoile

### Bouche
- Défaut, Étonné, Mangeant, Riant, Langue

### Accessoires
- Aucun, Boucles d'oreilles, Fleur, Lunettes, Casque

### Arrière-plans
- 18 couleurs différentes (Bleu, Vert, Rouge, Jaune, Gris)

## 🔧 Développement

### Structure des composants

- **AlpacaDisplay** : Gère l'affichage et la superposition des images
- **CustomizationPanel** : Conteneur principal pour la personnalisation
- **AccessorySelector** : Interface pour sélectionner les parties du corps
- **StyleSelector** : Interface pour choisir les styles
- **ActionButtons** : Boutons d'action (randomisation et téléchargement)

### Gestion des états

L'application utilise `useState` pour gérer :
- `alpacaConfig` : Configuration actuelle de l'alpaca
- `selectedPart` : Partie actuellement sélectionnée

### Génération d'images

Le téléchargement utilise Canvas API pour :
1. Créer un canvas de 300x400px
2. Charger toutes les images dans l'ordre correct
3. Dessiner chaque couche sur le canvas
4. Exporter en PNG

## 🚀 Déploiement

### Build de production
```bash
npm run build
```

### Déploiement sur Netlify/Vercel
1. Connectez votre repository
2. Configurez la commande de build : `npm run build`
3. Déployez !

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📝 Améliorations futures

- [ ] Sauvegarde des configurations
- [ ] Partage des créations
- [ ] Plus d'accessoires et de styles
- [ ] Mode sombre
- [ ] Animations CSS
- [ ] Système de galerie

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Beh Ardieu**
- GitLab: [@BehArdieu](https://gitlab.com/BehArdieu)
- Projet DevProjects

## 🙏 Remerciements

- [DevProjects](https://devprojects.io) pour le défi
- [Create React App](https://create-react-app.dev) pour le boilerplate
- Tous les contributeurs open source

---

⭐ N'hésitez pas à donner une étoile si ce projet vous plaît !