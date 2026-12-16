# Gourdes²

PWA installable pour suivre dépenses et économies en gourdes haïtiennes : sous-catégories, analyses, bilans, alertes, assistant IA et synchronisation chiffrée. Aucun serveur, aucune dépendance, aucun build.

**[Ouvrir l'application](https://xian005.github.io/Gourdes2/)** · déploiement GitHub Pages : branche `main`, dossier `/ (root)`.

## Fonctionnalités

- **Saisie rapide** : montants fréquents, billets/pièces de 5 à 1000 G, catégories et sous-catégories (Taxi, Moto-taxi, Tap-tap…), raccourcis Aujourd'hui/Hier/Avant-hier, annulation d'un ajout.
- **Accueil** : solde du mois, cumul, objectif avec date visée, plafond, alertes, citation, dépenses par catégorie détaillables par sous-catégorie.
- **Historique** : lignes groupées par jour, recherche, filtres (période, type, catégorie, montant), modification dans une fenêtre dédiée, export CSV.
- **Analyse** : tendance 6 mois, chiffres clés, catégories comparées au mois précédent, sous-catégories les plus coûteuses, top 5, bilan trimestriel (≥10 opérations), bilan annuel (≥20) et projection 1/5/10 ans avec intérêts composés.
- **Assistant IA** : saisie en français/créole (« 250 au marché hier… ») et conseiller Gemini. La clé API reste sur l'appareil ; l'option « Limiter les données envoyées » réduit le contexte à 10 opérations sans notes.
- **Confidentialité** : code PIN (PBKDF2 200 000 itérations, verrouillage après 1 min en arrière-plan), masquage des montants, export/import JSON.
- **Hors ligne** : service worker, icônes d'installation et navigation à icônes.
- **Synchronisation** : gist secret chiffré de bout en bout (PBKDF2 250 000 itérations + AES-256-GCM). Un ancien gist non chiffré est migré automatiquement.

## Sécurité

| Information | Stockage | Transmission |
|---|---|---|
| Opérations, budgets, objectif | `localStorage` | Uniquement si IA ou synchro activée |
| Empreinte du PIN | `localStorage` (PBKDF2, sel aléatoire) | Jamais |
| Clé Gemini | `localStorage` | À Google uniquement, dans l'en-tête de la requête |
| Jeton GitHub + phrase secrète | `localStorage` | Jeton vers `api.github.com` ; phrase jamais transmise |
| Données synchronisées | Gist secret | Chiffrées avant envoi |

Le PIN verrouille l'écran mais **ne chiffre pas** les données locales. La phrase secrète de synchronisation ne peut pas être récupérée si elle est oubliée. Ne mettez jamais la clé API ni le jeton dans le code ou sur GitHub.

## Développement

```sh
node --test        # tests des fonctions pures (dates, échappement, décomposition, canon…)
```

Aucun `npm install` nécessaire. La CI GitHub Actions exécute les tests à chaque push.

| Fichier | Rôle |
|---|---|
| `index.html` | Structure des cinq onglets et dialogues |
| `core.js` | Fonctions pures partagées avec les tests |
| `app.js` | Logique, calculs, rendu, chiffrement, appels API |
| `style.css` | Thème clair/sombre, responsive, icônes de navigation |
| `sw.js` | Service worker (cache et hors ligne) |
| `manifest.webmanifest` | Métadonnées d'installation |
| `icons/` | Icônes dont une icône maskable |

Après modification des fichiers statiques, incrémentez `CACHE` dans `sw.js` (actuellement `gourdes-v9`) pour forcer la mise à jour.

## Licence

PolyForm Noncommercial 1.0.0 — utilisation **non commerciale** uniquement. Voir [LICENSE](LICENSE).
