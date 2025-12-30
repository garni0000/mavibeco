# Guide de Déploiement

Ce guide vous aide à déployer votre landing page sur différentes plateformes d'hébergement.

## 🚀 Options de Déploiement

### 1. Netlify (Recommandé - Gratuit)

#### Via Interface Web
1. Créer un compte sur [Netlify](https://www.netlify.com)
2. Glisser-déposer le dossier du projet
3. Votre site est en ligne en quelques secondes !

#### Via CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

**Avantages** :
- Déploiement instantané
- HTTPS automatique
- Nom de domaine gratuit (.netlify.app)
- CDN global
- Formulaires gratuits

### 2. Vercel (Gratuit)

```bash
npm install -g vercel
vercel login
vercel --prod
```

**Avantages** :
- Performance exceptionnelle
- Déploiement automatique depuis Git
- Analytics intégrés
- Edge network

### 3. GitHub Pages (Gratuit)

1. Créer un repository GitHub
2. Pousser les fichiers
3. Activer GitHub Pages dans Settings
4. Choisir la branche main

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

**Avantages** :
- Totalement gratuit
- Intégration Git native
- Domaine personnalisé possible

### 4. Cloudflare Pages (Gratuit)

1. Créer un compte [Cloudflare Pages](https://pages.cloudflare.com)
2. Connecter votre repository Git
3. Déploiement automatique

**Avantages** :
- CDN ultra-rapide de Cloudflare
- Pas de limite de bande passante
- Build automatique

### 5. Firebase Hosting (Gratuit)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

**Avantages** :
- Infrastructure Google
- SSL automatique
- Rollback facile

### 6. Hébergement Traditionnel (FTP)

Pour un hébergement web classique :

1. Télécharger tous les fichiers via FTP :
   - index.html
   - style.css
   - script.js
   - envconfig.js
   - robots.txt
   - (autres fichiers)

2. Placer à la racine du serveur web

**Logiciels FTP recommandés** :
- FileZilla (gratuit)
- Cyberduck (gratuit)
- WinSCP (Windows, gratuit)

## ⚙️ Configuration Pré-Déploiement

### 1. Vérifier envconfig.js

```javascript
// Remplacer TOUS les liens placeholder par vos vrais liens
const PLATFORM_CONFIG = {
    '1xbet': {
        apkUrl: 'VOTRE_VRAI_LIEN',
        signupUrl: 'VOTRE_VRAI_LIEN'
    }
    // ...
};
```

### 2. Configurer Analytics

Décommenter et ajouter vos IDs dans `envconfig.js` :

```javascript
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
const FB_PIXEL_ID = 'XXXXXXXXXXXXXXX';
```

### 3. Tester en Local

```bash
# Python
python -m http.server 8080

# Node.js
npx serve

# PHP
php -S localhost:8080
```

Ouvrir : http://localhost:8080

## 🔍 Checklist Pré-Déploiement

- [ ] Tous les liens sont configurés
- [ ] Analytics configurés
- [ ] Tests sur mobile
- [ ] Tests sur desktop
- [ ] Vérification des meta tags SEO
- [ ] Mentions légales ajoutées
- [ ] Test de performance (PageSpeed)
- [ ] Validation HTML/CSS
- [ ] Test des boutons CTA
- [ ] Vérification responsive

## 📊 Optimisations Post-Déploiement

### 1. Minification (Production)

#### CSS
```bash
# Via npm
npm install -g csso-cli
csso style.css -o style.min.css
```

#### JavaScript
```bash
# Via npm
npm install -g terser
terser script.js -o script.min.js
terser envconfig.js -o envconfig.min.js
```

Puis mettre à jour index.html :
```html
<link rel="stylesheet" href="style.min.css">
<script src="envconfig.min.js"></script>
<script src="script.min.js"></script>
```

### 2. Configuration Headers (Netlify)

Créer `netlify.toml` :

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Cache-Control = "public, max-age=31536000"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=3600"
```

### 3. Configuration Headers (Apache)

Créer `.htaccess` :

```apache
# Enable GZIP compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header set X-Frame-Options "DENY"
    Header set X-XSS-Protection "1; mode=block"
    Header set X-Content-Type-Options "nosniff"
</IfModule>

# Redirect HTTP to HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 🌐 Configuration Domaine Personnalisé

### Netlify
1. Aller dans Site settings > Domain management
2. Ajouter votre domaine
3. Configurer les DNS chez votre registrar

### Cloudflare
1. Ajouter votre site à Cloudflare
2. Changer les nameservers
3. Activer le proxy CDN (orange cloud)

### DNS Records Typiques
```
Type: A
Name: @
Value: [IP du serveur]

Type: CNAME
Name: www
Value: votre-domaine.com
```

## 📈 Monitoring Post-Déploiement

### 1. Google Search Console
- Soumettre sitemap
- Vérifier indexation
- Surveiller erreurs

### 2. Google Analytics
- Vérifier tracking
- Configurer objectifs de conversion
- Surveiller taux de rebond

### 3. PageSpeed Insights
- Tester performance
- Appliquer recommandations
- Viser score > 90

### 4. Uptime Monitoring
Services gratuits :
- UptimeRobot
- StatusCake
- Pingdom (version gratuite)

## 🐛 Troubleshooting

### Problème : CSS/JS ne se charge pas
**Solution** : Vérifier les chemins relatifs dans index.html

### Problème : Analytics ne fonctionne pas
**Solution** : 
1. Vérifier les IDs dans envconfig.js
2. Tester en mode incognito
3. Vérifier la console navigateur

### Problème : Liens ne fonctionnent pas
**Solution** : 
1. Vérifier PLATFORM_CONFIG
2. Tester les URLs manuellement
3. Vérifier la console pour erreurs

### Problème : Site lent
**Solution** :
1. Minifier CSS/JS
2. Activer compression GZIP
3. Utiliser un CDN
4. Optimiser images

## 🔒 Sécurité

### Headers de Sécurité Recommandés
```
Content-Security-Policy: default-src 'self' 'unsafe-inline' https:
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

### HTTPS
- Toujours utiliser HTTPS
- Configurer redirection HTTP → HTTPS
- Vérifier certificat SSL valide

## 📱 Tests Post-Déploiement

### Outils Recommandés
- **Mobile-Friendly Test** : Google Search Console
- **PageSpeed Insights** : Google
- **GTmetrix** : Performance globale
- **WebPageTest** : Tests détaillés
- **Lighthouse** : Audit complet (Chrome DevTools)

### Checklist Tests
- [ ] Test mobile (iOS Safari)
- [ ] Test mobile (Android Chrome)
- [ ] Test desktop (Chrome, Firefox, Safari)
- [ ] Test vitesse de chargement
- [ ] Test tracking analytics
- [ ] Test tous les liens
- [ ] Test formulaires (si applicable)
- [ ] Vérification SEO

## 📊 A/B Testing (Optionnel)

Pour optimiser la conversion :

1. **Google Optimize** (gratuit)
2. **Hotjar** (heatmaps)
3. **Microsoft Clarity** (gratuit)

Tests à faire :
- Couleur des boutons CTA
- Texte des boutons
- Position des éléments
- Images vs dégradés

## 🚀 Déploiement Continu (CI/CD)

### GitHub Actions (Exemple)

Créer `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --prod
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 📞 Support

En cas de problème :
1. Vérifier la console du navigateur (F12)
2. Tester en mode incognito
3. Vérifier les logs du serveur
4. Consulter la documentation de votre hébergeur

## 🎯 Prochaines Étapes

Après déploiement :
1. Soumettre à Google Search Console
2. Créer des backlinks
3. Configurer remarketing
4. Analyser les données
5. Optimiser selon les résultats

---

**Bonne chance avec votre déploiement ! 🚀**
