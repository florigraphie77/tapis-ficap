# FICAP FUNBELT — Consultation interactive de fiches techniques (tapis roulant)

Prototype web full-stack (front uniquement) permettant de consulter les fiches
techniques d'un tapis roulant industriel FUNBELT : image zoomable, hotspots
cliquables, panneau latéral de fiche avec PDF, et mode édition protégé par un
simple code d'accès.

## Lancement

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173 (aucune configuration externe requise).

Autres commandes :

```bash
npm run build    # build de production (vérifie aussi les types)
npm run preview  # sert le build de production
```

## Fonctionnalités

### Mode consultation
- 3 vues au choix (sélecteur en haut) : **Installation** (vue latérale, par défaut),
  **Tapis roulant** (vue annotée), **Galerie FUNVISIO®** (coupe).
- Image affichée en grand, **zoom à la molette** (centré sur le curseur) et
  **déplacement par glisser-déposer**, bouton « Recentrer ».
- **Hotspots numérotés** positionnés en pourcentage (x%, y%) de l'image :
  cliquables à toutes les tailles d'écran, animation au survol, surlillance du
  point actif.
- Clic sur un hotspot → **panneau latéral droit** (50 % desktop, plein écran
  mobile) : référence, désignation, zone, caractéristiques clé/valeur, date de
  mise à jour, boutons **« Ouvrir le PDF »** (nouvel onglet) et
  **« Télécharger le PDF »**.
- Fermeture par la croix ou en cliquant en dehors du panneau. Un seul panneau
  ouvert à la fois.

### Mode édition
- Bouton **« Mode édition »** en haut à droite ; code d'accès demandé
  (par défaut **`1234`**, voir `src/config.ts`).
- Clic sur l'image → création d'un hotspot + formulaire de fiche.
- Fiche éditable : référence, désignation, zone, caractéristiques
  (ajout/suppression de lignes clé/valeur), contenu textuel du PDF, upload d'un
  PDF (stocké en data URL).
- Liste des équipements dans la barre latérale (édition / suppression).
- Changement de l'image de la vue active (JPG/PNG/SVG).
- Bouton de réinitialisation sur les données d'exemple.

## Données

- Modèle (`src/types.ts`) : `Equipement { id, reference, designation, zone,
  caracteristiques: [{cle, valeur}], pdfNom, pdfData, dateMaj, contenuPdf }`,
  `Hotspot { id, equipementId, x, y }`, `Vue { id, nom, image, hotspots }`.
- **Stockage : localStorage** (clé `ficap-tapis-donnees-v1`), PDF encodés en
  data URL : le prototype est 100 % autonome.
- **Données de départ** (`src/data/seed.ts`) : 11 fiches réelles extraites du
  gabarit `Gabarit_FICAP_Montagne.pptx` (TR4.3 entraînement, TR12.1 bande
  MOVE UP®, EL1.1 armoire FUNSTART, GA1.1 galerie FUNVISIO® 270, etc.) avec
  leurs caractéristiques, réparties sur les 3 visuels fournis
  (`public/images/*.png`). Les PDF sont **générés automatiquement** à partir du
  texte des fiches (`src/services/pdfService.ts`, générateur PDF embarqué sans
  dépendance).

## Architecture

```
src/
├── App.tsx                     # composition + modales (code admin, formulaire)
├── components/
│   ├── TapisViewer.tsx         # image zoomable/déplaçable + hotspots
│   ├── FichePanel.tsx          # panneau latéral de la fiche + PDF
│   ├── AdminPanel.tsx          # barre latérale du mode édition
│   ├── EquipementList.tsx      # liste des équipements (édition/suppression)
│   ├── EquipementForm.tsx      # formulaire de fiche (création/édition)
│   └── ViewSelector.tsx        # onglets des vues
├── context/AppContext.tsx      # état global (useState + useContext)
├── services/
│   ├── equipementsService.ts   # couche "repository" (voir ci-dessous)
│   └── pdfService.ts           # génération de PDF en data URL
├── data/seed.ts                # données d'exemple (gabarit FICAP)
├── types.ts                    # modèle de données
└── config.ts                   # code admin, clé localStorage
```

## Brancher une vraie API / de vraies données

La persistance est isolée derrière l'interface `EquipementsRepository`
(`src/services/equipementsService.ts`) :

```ts
export interface EquipementsRepository {
  charger(): DonneesInstallation | null
  sauvegarder(donnees: DonneesInstallation): void
  reinitialiser(): void
}
```

Pour passer à une API REST, créez par exemple `apiRepository` qui appelle
`fetch('/api/installation')` / `PUT /api/installation`, puis :

```ts
export const equipementsService = new EquipementsService(apiRepository)
```

Aucun composant n'est à modifier. Pour remplacer les données d'exemple :
éditez `src/data/seed.ts` (ou laissez le localStorage se remplir via l'API au
premier chargement), et placez vos images dans `public/images/`.

Pour changer le code d'accès au mode édition : modifiez `CODE_ADMIN` dans
`src/config.ts` (prototype ; en production, préférez une vraie authentification).

## Stack

React 18 + Vite + TypeScript + Tailwind CSS. Aucune dépendance externe lourde
(le générateur de PDF est embarqué). Design industriel sobre : fond gris foncé,
accents orange/bleu. Responsive desktop / tablette / mobile.
