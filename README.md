# Recettes inclusives

Interface web responsive pour une application de recettes adaptée aux préférences alimentaires et aux objectifs sportifs.

## Lancer le projet

Le projet ne nécessite aucune dépendance ni compilation.

- Ouvrir `index.html` dans un navigateur.
- Ou lancer un serveur local depuis le dossier du projet, par exemple avec `python -m http.server 8000`, puis ouvrir <http://localhost:8000>.

`index.html` affiche la page de connexion. `accueil.html` affiche les recettes recommandées.

## Pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Connexion et validation des champs |
| `accueil.html` | Accueil et recettes recommandées |
| `inscription.html` | Création de compte |
| `profil.html` | Profil et préférences |
| `informations.html` | Informations du profil |
| `restrictions.html` | Restrictions enregistrées |
| `choix-restrictions.html` | Sélection des restrictions |
| `filtre-restrictions.html` | Filtre avant affichage des recettes |
| `continuer-restrictions.html` | Restrictions dans le parcours de recommandations |
| `recettes-restrictions.html` | Recettes suggérées selon les restrictions |
| `recette.html` | Détail d’une recette |
| `sport.html` | Résumé de l’objectif sportif |
| `objectif-sportif.html` | Modification de l’objectif et des seuils |
| `continuer-sport.html` | Confirmation de l’objectif avant les recettes |
| `recettes-sport.html` | Recettes adaptées à l’objectif sportif |

## Interface et interactions

- La navigation s’affiche en bas sur mobile et en haut sur écran large (à partir de 768 px).
- Les préférences alimentaires et l’objectif sportif sont enregistrés dans le stockage local du navigateur.
- Le mot de passe peut être affiché ou masqué depuis la page de connexion.
- Les données de compte et l’authentification ne sont pas reliées à un serveur.

## Accessibilité

- Les pages comportent des repères principaux et une navigation nommée pour les lecteurs d’écran.
- Les liens d’accès rapide apparaissent lors de la tabulation pour atteindre le menu ou le contenu.
- Les champs ont des libellés associés, les erreurs sont reliées aux champs et les commandes disposent d’un focus visible.
- La page active dans la navigation est annoncée avec `aria-current`; les choix utilisent des cases et boutons radio natifs.

## Fichiers principaux

- `styles.css` : styles partagés, mise en page responsive et états de focus.
- `script.js` : affichage du mot de passe, validation de connexion et préférences locales.
- `images/` : icônes de navigation et contrôles.
