# Landing Page - Plateformes de Pronostics Sportifs

Landing page moderne et optimisée pour la conversion vers des plateformes de pronostics sportifs.

## 🎯 Objectif

Créer une expérience utilisateur optimale pour rediriger les visiteurs vers des applications de pronostics sportifs de confiance, avec un focus sur la conversion et l'engagement.

## ✨ Fonctionnalités

- **Design Moderne** : Interface inspirée des stores d'applications (App Store / Play Store)
- **Mobile-First** : Optimisé pour tous les appareils (mobile, tablette, desktop)
- **Performance** : Chargement rapide, animations fluides
- **Conversion Optimisée** : Structure pensée pour maximiser le taux de clic (CTR)
- **Tracking** : Système de tracking des clics et événements intégré
- **SEO** : Meta tags optimisés pour le référencement

## 📁 Structure du Projet

```
├── index.html          # Page principale HTML
├── style.css           # Styles CSS (responsive + animations)
├── script.js           # JavaScript (interactions + tracking)
├── envconfig.js        # Configuration des URLs et plateformes
└── README.md           # Documentation
```

## 🚀 Installation

1. Cloner ou télécharger le projet
2. Configurer les URLs des plateformes dans `envconfig.js`
3. Ouvrir `index.html` dans un navigateur

```bash
# Serveur local simple (optionnel)
python -m http.server 8000
# ou
npx serve
```

## ⚙️ Configuration

### 1. URLs des Plateformes

Modifier le fichier `envconfig.js` pour ajouter vos liens d'affiliation :

```javascript
const PLATFORM_CONFIG = {
    '1xbet': {
        apkUrl: 'VOTRE_LIEN_APK',
        signupUrl: 'VOTRE_LIEN_INSCRIPTION'
    },
    // ...
};
```

### 2. Analytics

Ajouter vos IDs de tracking dans `envconfig.js` :

```javascript
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';  // Google Analytics
const FB_PIXEL_ID = 'XXXXXXXXXXXXXXX';     // Facebook Pixel
```

### 3. Personnalisation

Modifier les couleurs et textes dans `envconfig.js` :

```javascript
const CUSTOMIZATION = {
    colors: {
        primary: '#3b82f6',
        secondary: '#1e293b',
        accent: '#10b981'
    },
    content: {
        heroTitle: 'Votre titre personnalisé',
        // ...
    }
};
```

## 📱 Sections de la Page

### 1. Hero Section
- Titre accrocheur avec bénéfice principal
- Call-to-action principal
- Preuve sociale (+50 000 utilisateurs)

### 2. Section Plateformes
- 4 cartes de plateformes avec :
  - Logo/visuel
  - 3 avantages clés
  - Bouton "Télécharger l'APK"
  - Bouton "S'inscrire"

### 3. Section Confiance
- Paiements rapides
- Support 24/7
- Données sécurisées

### 4. Comment Ça Marche
- Processus en 4 étapes simples
- Visuels avec numérotation claire

### 5. Section Urgence / CTA
- Message d'urgence ("Accès limité")
- Call-to-action secondaire

### 6. Footer
- Informations générales
- Liens utiles
- Mentions légales

## 🎨 Design & UX

### Couleurs
- Primaire : Bleu (#3b82f6)
- Secondaire : Gris foncé (#1e293b)
- Accent : Vert (#10b981)
- Fond : Noir/bleu foncé (#0f172a)

### Typographie
- Système de polices natives pour performance optimale
- Hiérarchie claire (titres, sous-titres, corps de texte)

### Animations
- Fade-in au scroll
- Hover effects sur les boutons
- Animations légères et performantes
- Respect de `prefers-reduced-motion`

## 📊 Tracking & Analytics

### Événements Trackés

- `page_view` : Vue de page
- `hero_cta_click` : Clic sur CTA principal
- `platform_click` : Clic sur plateforme (avec détails)
- `device_detected` : Type d'appareil détecté
- `scroll_depth` : Profondeur de scroll (25%, 50%, 75%, 100%)
- `time_on_page` : Temps passé sur la page

### Intégrations Supportées

- Google Analytics
- Facebook Pixel
- Endpoints personnalisés

## 📱 Détection Mobile

### Fonctionnalités
- Détection automatique Android/iOS
- Alerte spéciale pour téléchargement APK (Android)
- Adaptation du contenu selon l'appareil

## 🔒 Sécurité & Conformité

### Best Practices
- Liens ouverts avec `noopener,noreferrer`
- Pas de mots sensibles (casino, gambling)
- Mention 18+ et jeu responsable
- Protection des données utilisateurs

### Conformité
- RGPD ready
- Mentions légales obligatoires
- Avertissement âge minimum

## 🎯 Optimisation SEO

### Meta Tags
```html
<title>Plateformes de Pronostics Sportifs - Applications Premium</title>
<meta name="description" content="...">
<meta name="keywords" content="...">
```

### Structure HTML
- Balises sémantiques appropriées
- Hiérarchie des titres (H1, H2, H3)
- Alt texts sur les images (si utilisées)

## 🚀 Performance

### Optimisations
- CSS et JS vanilla (pas de frameworks lourds)
- Animations GPU-accelerated
- Lazy loading des images (fonction disponible)
- Code minifié en production

### Metrics Cibles
- First Contentful Paint : < 1.5s
- Time to Interactive : < 3s
- Cumulative Layout Shift : < 0.1

## 📱 Responsive Design

### Breakpoints
- Mobile : < 768px
- Tablette : 769px - 1024px
- Desktop : > 1024px

### Tests Recommandés
- iPhone (Safari)
- Android (Chrome)
- iPad
- Desktop (Chrome, Firefox, Safari, Edge)

## 🛠️ Développement

### Technologies
- HTML5
- CSS3 (avec variables CSS)
- JavaScript ES6+ (vanilla)
- Pas de dépendances externes

### Compatibilité Navigateurs
- Chrome/Edge : dernières versions
- Firefox : dernières versions
- Safari : iOS 12+, macOS 10.14+
- Opera : dernières versions

## 📝 Personnalisation Avancée

### Ajouter une Plateforme

1. Dans `index.html`, dupliquer une carte de plateforme
2. Modifier l'attribut `data-platform`
3. Ajouter la configuration dans `envconfig.js`

### Modifier les Couleurs

Éditer les variables CSS dans `style.css` :
```css
:root {
    --primary-color: #3b82f6;
    --secondary-color: #1e293b;
    /* ... */
}
```

### Ajouter des Animations

Utiliser les keyframes CSS existantes ou créer les vôtres :
```css
@keyframes yourAnimation {
    /* ... */
}
```

## 🐛 Debugging

### Mode Développement
Le site détecte automatiquement si vous êtes en localhost et affiche des logs détaillés dans la console.

### Console Logs
- Configuration chargée
- Événements trackés
- Erreurs éventuelles

## 📋 Checklist Avant Mise en Ligne

- [ ] Configurer tous les liens d'affiliation
- [ ] Ajouter les IDs analytics
- [ ] Tester tous les boutons
- [ ] Vérifier responsive mobile
- [ ] Tester vitesse de chargement
- [ ] Vérifier SEO (meta tags)
- [ ] Tester sur différents navigateurs
- [ ] Ajouter mentions légales
- [ ] Configurer tracking
- [ ] Test sur mobile réel (Android/iOS)

## 🤝 Support

Pour toute question ou problème :
1. Vérifier la console du navigateur
2. Tester en mode incognito
3. Vérifier la configuration dans `envconfig.js`

## 📄 Licence

Usage commercial autorisé. Personnalisation libre.

## 🎓 Bonnes Pratiques

### UX/UI
- Toujours tester sur mobile d'abord
- Garder les CTA visibles
- Utiliser des contrastes élevés
- Animations subtiles uniquement

### Conversion
- CTA clairs et directs
- Preuves sociales visibles
- Messages rassurants
- Processus simple expliqué

### Performance
- Images optimisées
- Code minifié en production
- Cache navigateur activé
- CDN si possible

---

**Note** : Ce projet est conçu pour être une landing page de redirection uniquement. Aucune transaction ou traitement de données sensibles n'est effectué directement sur cette page.
