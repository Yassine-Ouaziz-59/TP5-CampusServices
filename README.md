# TP5 — CampusServices

Application mobile React Native réalisée avec Expo Router pour le TP5 de Développement mobile (IAIL S5, FSA Ouarzazate).

L'application permet de :

- naviguer entre trois onglets : Accueil, Services et Infos ;
- ouvrir la fiche détaillée d'un service depuis une carte ;
- lire le paramètre `id` de la route dynamique `/services/[id]` ;
- afficher un message clair pour un identifiant inconnu ;
- revenir à la liste avec un bouton Retour sécurisé.

Toutes les données sont locales : aucun appel réseau n'est nécessaire.

## Structure des routes

```text
src/app/_layout.tsx                 Stack global
src/app/(tabs)/_layout.tsx          Navigation par onglets
src/app/(tabs)/index.tsx            Accueil
src/app/(tabs)/services.tsx         Liste des services
src/app/(tabs)/infos.tsx            Informations
src/app/services/[id].tsx           Détail d'un service (route dynamique)
src/components/CarteService.tsx     Carte réutilisable
src/data/services.ts                Données locales
```

## Lancer le projet

```bash
npm install
npx expo start
```

Pour ouvrir dans le navigateur :

```bash
npm run web
```

## Vérifications

```bash
npx tsc --noEmit
npm run lint
npx expo export --platform web
```

Les captures des tests et les extraits de code sont conservés localement dans `captures/` et ne sont pas publiés dans ce dépôt.
