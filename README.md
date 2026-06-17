# 🏥 Tableau de soins — démo

Application web de bureau permettant à une équipe d'infirmiers de gérer des patients et de leur
rattacher des **modules de soins** par simple **glisser-déposer** (drag & drop).
Pensée pour remplacer les post-it et fichiers Excel par quelque chose de **visuel et rapide**.

> Démo : toutes les données sont stockées **localement** dans le navigateur (`localStorage`).
> Aucun serveur, aucune base de données externe.

## Fonctionnalités

- ➕ **Ajout de patients** : prénom, nom, date de naissance, chambre (âge calculé automatiquement).
- 🧩 **26 modules de soins** rangés en 5 catégories colorées :
  - **Hygiène** — toilette complète, toilette au lavabo, douche, soin des pieds, soin de bouche, change
  - **Soins** — soin, pansement, perfusion, prise de sang, injection, médicaments, sonde urinaire
  - **Surveillance** — tension, glycémie, température, constantes, oxygène/saturation
  - **Alimentation** — à jeun, régime, aide au repas, hydratation
  - **Mobilité** — lever/mobilisation, kiné, risque de chute, fauteuil
- 🖐️ **Drag & drop** : glisser un module de la palette vers un patient pour l'ajouter,
  d'un patient à l'autre pour le déplacer, ou vers la palette pour le retirer (ou via la croix ✕).
- 🔎 **Recherche** de patient par nom.
- 💾 **Persistance** automatique en `localStorage`.

## Lancer

Aucune installation, aucun build.

- **Option 1** : double-cliquer sur `index.html`.
- **Option 2** (recommandé) : servir le dossier localement
  ```bash
  python3 -m http.server 8731
  # puis ouvrir http://localhost:8731
  ```

## Tests

Logique métier testée hors navigateur (Node, sans dépendances) :

```bash
node scripts/test-logic.mjs
```

## Structure

```
index.html            Markup + modale d'ajout + footer
css/base.css          Reset, variables, topbar, layout
css/components.css    Palette, chips, cartes, dropzone, modale, footer
js/data.js            Catalogue des modules et catégories
js/storage.js         Lecture/écriture localStorage
js/patients.js        État + logique métier (CRUD, modules)
js/render.js          Rendu de la palette et des cartes patients
js/dragdrop.js        Gestion du glisser-déposer
js/app.js             Initialisation et câblage des événements
scripts/test-logic.mjs  Tests de la logique métier
```

---

Conçu par **Diederick Legrain** · [AI Shift](https://ai-shift.be) — conseil & formation en intelligence artificielle.
