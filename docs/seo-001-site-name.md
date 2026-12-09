# SEO-001 — cohérence du nom public, version 8.7.3

## Correction

L'audit du 9 décembre 2026 observe `SAMI-LOCAL` dans les titres/descriptions
et cartes sociales du HTML public, puis `SAMI` après React. Le nom backend
`APP_NAME` et le nom de build `REACT_APP_NAME` étaient indépendants.

Après un build réussi, `npm run build` génère `frontend/build/sami-build.json`
avec une liste fermée de champs : `schemaVersion`, `siteName` et `version`.
La configuration est chargée avec le même module react-scripts que le build
(priorité aux variables du processus, puis `.env.production.local`, `.env.local`,
`.env.production` et `.env`). Aucun autre champ de l'environnement n'est exporté.

Le serveur relit le nom du build à chaque réponse HTML et aperçu social,
comme il relit déjà index.html. Les routes publiques, comptes, erreurs et aperçus
utilisent donc le même nom que React. Les instances personnalisées conservent
leur `REACT_APP_NAME`. `APP_NAME` garde son rôle au démarrage et sert de repli
si le build ancien ne fournit pas de métadonnées valides. Une erreur de lecture
autre qu'un fichier absent n'est pas masquée.

## Déploiement cible SAMI

La configuration privée du serveur public n'est pas accessible depuis ce
checkout ; elle n'a pas été modifiée. Les réponses publiques ont établi le
décalage, pas la révision Git ou les fichiers d'environnement du serveur.

1. Après validation et autorisation de publication, préparer le build avec
   `REACT_APP_NAME=SAMI` et `REACT_APP_VER=8.7.3`. Conserver les URL, secrets et
   autres variables propres à l'environnement cible. Ne pas copier un `.env`
   complet d'une autre machine. Vérifier également l'absence de surcharge de
   ces deux valeurs dans le processus ou les fichiers `.env.production*`.
2. Exécuter `npm run build` dans frontend. Vérifier que `sami-build.json` contient
   `siteName: "SAMI"` et `version: "8.7.3"`. Ne pas relancer séparément la génération
   de métadonnées avec un environnement différent de celui du build.
3. Déployer le backend et le **build complet**, dont `sami-build.json` et les
   variantes gzip/Brotli, ensemble. Une bascule atomique du répertoire de build
   évite un mélange transitoire entre deux versions. Redémarrer le backend.
4. Ne pas modifier automatiquement `APP_NAME` des autres installations. Il peut
   rester différent pour identifier le processus ; le nom public suit le build.

## Validation

- Backend : tests `frontendBuildMetadata`, `pageSeoRoutes`, `socialPreviewRoute`,
  `socialPreviewService`, `serverFactory` et `frontendAssetDelivery`.
- Frontend : tests `MetaUpdater`, `UpdatesPage`, métadonnées vidéo/personne et
  routage ; build complet et `git diff --check`.
- Cas de régression : un backend nommé SAMI-LOCAL et un build nommé SAMI donnent
  SAMI dans les cinq pages publiques et les aperçus vidéo/personne.
- Vérifier les réponses HTTP puis le DOM et la navigation interne sur `/`,
  `/updates`, `/politique-confidentialite`, `/conditions-utilisation`,
  `/conformite-donnees` : titres/descriptions/OG/Twitter identiques, une canonique
  propre à chaque page, aucun SAMI-LOCAL pour l'instance publique.
- Vérifier `noindex` des comptes et des aperçus, sitemap limité aux cinq URL,
  vraies 404, nom personnalisé et remplacement d'un build sans redémarrage.

Les tests locaux ne prouvent pas le déploiement. Attendre la publication autorisée,
la mise à jour par l'utilisateur et son message « check » avant la validation publique.
Aucun contenu privé supplémentaire n'est indexé. Ce correctif n'ajoute ni rendu
serveur du contenu ni données structurées (SEO-005 et SEO-007 non approuvés).

## Retour arrière

Restaurer ensemble backend et build antérieurs. Sans fichier de métadonnées
valide, le comportement ancien utilise APP_NAME : aligner ce nom avec le build
pour éviter le retour de l'incohérence. Aucune migration de données.
