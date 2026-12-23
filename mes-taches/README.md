# Mes tâches

Application du [TP React](https://github.com/pr-daaif/tp-react-bases), réalisée par Hamza avec React et Vite.

## Lancer le projet

Utilisez Node.js 24 (version testée) et npm. Depuis la racine du dépôt, exécutez les commandes suivantes.

```sh
cd mes-taches
npm ci
npm run dev
```

Ouvrez l’adresse affichée par Vite. La liste initiale contient cinq tâches chargées depuis `public/taches.json`. Un rechargement de la page restaure cette liste.

## Utiliser la liste

- Pour ajouter une tâche, saisissez un titre et appuyez sur Entrée.
- Cochez une tâche pour la terminer. Les filtres modifient la liste visible, tandis que les statistiques portent sur toutes les tâches.
- Pour modifier un titre, double-cliquez dessus ou sélectionnez-le au clavier puis appuyez sur Entrée. Validez avec Entrée ou annulez avec Échap.
- Le bouton « Supprimer les tâches terminées » agit sur toute la liste, quel que soit le filtre actif.

## Vérifier le projet

Dans le dossier `mes-taches`, lancez `npm run lint` pour analyser le code et `npm run build` pour produire le dossier `dist`.
