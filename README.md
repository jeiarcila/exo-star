# BâtiPro - Site Web d'Entreprise de Construction et Rénovation

Ce projet contient le code source complet d'un site web vitrine premium pour une entreprise de construction, rénovation et maintenance immobilière en France.

## Technologies Utilisées
- **HTML5** (Semantique, optimisé SEO)
- **CSS3** (Variables CSS, Grid, Flexbox, Animations)
- **JavaScript (Vanilla)** (IntersectionObserver, Fetch API)
- **html2pdf.js** (Génération de PDF côté client)
- **FontAwesome** (Icônes)
- **Google Fonts** (Inter)

## Architecture sans Backend
Le site fonctionne entièrement côté client. Les réalisations (portfolio) sont chargées dynamiquement depuis le fichier `data/projects.json`. Cela permet d'ajouter de nouveaux projets facilement sans toucher au code HTML.

## Comment Déployer sur GitHub Pages (Gratuitement)

Puisque ce projet ne nécessite pas de backend ni de base de données, il est parfaitement adapté pour un hébergement 100% gratuit sur GitHub Pages.

### Étape 1 : Créer un dépôt sur GitHub
1. Connectez-vous à votre compte GitHub.
2. Créez un nouveau repository (dépôt) nommé `batipro` (ou le nom de votre choix).
3. Laissez-le en "Public".

### Étape 2 : Pousser les fichiers
Ouvrez votre terminal dans le dossier contenant ces fichiers et tapez :

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE_NOM_UTILISATEUR/VOTRE_DEPOT.git
git push -u origin main
```

### Étape 3 : Activer GitHub Pages
1. Sur la page de votre dépôt sur GitHub, allez dans l'onglet **Settings** (Paramètres).
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Dans la section "Build and deployment" > "Source", sélectionnez **Deploy from a branch**.
4. Sous "Branch", sélectionnez **main** (ou master) et laissez le dossier sur **/(root)**.
5. Cliquez sur **Save**.
6. Attendez 1 à 2 minutes. GitHub affichera un lien du type `https://votrenom.github.io/votredepot/`.

Votre site est maintenant en ligne !

## Gérer le Portfolio
Pour ajouter un nouveau projet dans la section "Nos Réalisations", éditez simplement le fichier `data/projects.json` :

```json
{
    "id": 5,
    "titre": "Nouvelle Réalisation",
    "categorie": "renovation", // "renovation", "salle-de-bain", "cuisine", "commercial"
    "description": "Description de votre projet.",
    "image": "assets/images/votre_image.jpg",
    "date": "Juillet 2026"
}
```
*Notez que pour tester le chargement du JSON localement sur votre ordinateur avant de le mettre sur GitHub, vous devez utiliser un serveur local (comme l'extension "Live Server" de VS Code) en raison des politiques de sécurité CORS des navigateurs.*
