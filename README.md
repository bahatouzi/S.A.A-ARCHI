## S.A.A ARCHI – Next.js (App Router)

Un site vitrine d'agence d'architecture construit avec Next.js (App Router), React 19, Tailwind CSS et composants UI Radix/shadcn.

### Prérequis
- Node.js 18+ (recommandé 20+)
- PNPM (recommandé) ou NPM/Yarn

### Installation
```bash
# Avec pnpm (recommandé)
pnpm install

# ou avec npm
# (pnpm est recommandé pour des installations plus rapides)
npm install
```

### Lancement en développement
```bash
pnpm dev
# http://localhost:3000
```

### Build et démarrage en production
```bash
pnpm build
pnpm start
```

### Scripts disponibles
- `dev` : démarre le serveur Next.js en mode développement
- `build` : build de production
- `start` : démarre le serveur en mode production
- `lint` : exécute le linter Next.js (si configuré)

### Variables d’environnement
Créer un fichier `.env.local` à la racine et définir au minimum:
```bash
# Envoi d’emails via Resend (utilisé par app/api/contact/route.ts)
RESEND_API_KEY=your_resend_api_key
```

Conseils:
- Utiliser un expéditeur vérifié (ex: `noreply@votre-domaine.com`) côté Resend pour une meilleure délivrabilité.
- En production, ne jamais exposer de clés côté client.

### Configuration Next.js
Fichier `next.config.mjs`:
- `images.unoptimized: true` est activé actuellement (pas d’optimisation d’images). Pour profiter du CDN et du redimensionnement, configurez `images` et `remotePatterns` si vous chargez depuis Cloudinary.

Exemple de configuration Cloudinary:
```js
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
}

export default nextConfig
```

### Structure du projet (extrait)
```text
app/
  layout.tsx
  page.tsx
  api/
    contact/route.ts
  admin/
    upload/page.tsx
components/
  ui/ ...
lib/
public/ (images et assets)
```

### Fonctionnalités principales
- Page d’accueil avec grille de projets et médias (images/vidéo)
- Formulaire de contact (API route Resend)
- Page d’upload (admin) 


---

© S.A.A ARCHI – Tous droits réservés.
