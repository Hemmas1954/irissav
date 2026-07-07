# IRIS SAV Portal – Portail Service Après-Vente

Un portail client moderne pour le **Service Après-Vente IRIS Algérie**, construit comme Proof of Concept (MVP) destiné à améliorer l'expérience client et à démontrer la valeur d'une intégration future avec **Sage X3**.

---

## 🚀 Fonctionnalités

| Page | Description |
|---|---|
| **Accueil** | Hero avec recherche, services rapides, actualités, CTA |
| **Support Produit** | Recherche par modèle, spécifications, manuels, firmware, FAQ, garantie |
| **Demande de Réparation** | Formulaire 3 étapes avec les 58 wilayas d'Algérie |
| **Suivi de Réparation** | Timeline animée par numéro de dossier |
| **Centres SAV** | Carte interactive Algeria (Leaflet + OpenStreetMap) |
| **Téléchargements** | Manuels, firmware, pilotes, documents de garantie |
| **Contact** | Formulaire, réseaux sociaux, FAQ raccourcis |

---

## 🛠 Stack Technique

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v3** (design system)
- **Framer Motion** (animations)
- **React Router v6** (navigation)
- **React Leaflet** + **OpenStreetMap** (carte)
- **Lucide React** (icônes)

---

## ▶️ Lancer en local

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer le serveur de développement
npm run dev
```

L'application sera disponible sur **http://localhost:5173**

---

## 📁 Structure du projet

```
src/
├── components/
│   ├── layout/       # TopBar, Header, Footer
│   └── ui/           # SearchBar, Timeline, DownloadCard, ServiceCard...
├── context/          # AppContext (i18n + RTL)
├── data/             # Données JSON simulées (products, centers, downloads...)
├── i18n/             # Traductions EN / FR / AR
├── lib/              # Utilitaires (cn, formatDate)
├── pages/            # Home, ProductSupport, RepairRequest, Tracking, Centers...
├── services/         # Couche service (prête pour intégration Sage X3)
└── types/            # Interfaces TypeScript
```

---

## 🔌 Intégration Sage X3 (future)

La couche `src/services/` est conçue pour être le **seul point de modification** lors de l'intégration avec Sage X3 via Web Services. Remplacer les appels JSON locaux par des appels API REST/SOAP sans toucher aux composants React.

```typescript
// Exemple — productService.ts
// Avant (mock)
return localData.filter(...)

// Après (Sage X3)
return await fetch('/api/sage-x3/articles?q=' + query)
```

---

## 📞 Contact IRIS Algérie

- **Téléphone :** +213 98 231 04 10  
- **Email :** support@iris.dz  
- **Site officiel :** [iris.dz](https://www.iris.dz)  
- **Facebook :** [IRISAlgerie](https://www.facebook.com/IRISAlgerie/?locale=ar_AR)  
- **Instagram :** [@iris_algerie](https://www.instagram.com/iris_algerie/)  
- **YouTube :** [IRIS Algérie Groupe](https://www.youtube.com/@irisalgerieGroupe)

---

> **Version MVP 1.0** — Proof of Concept uniquement. Aucune donnée réelle.
