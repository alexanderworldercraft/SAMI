# SEO-001 — validation locale, 9 décembre 2026

Correction approuvée par « oui » après l'audit mensuel ; aucun autre lot implémenté.

- Branche : `codex/seo-2026-12-09`.
- Worktree : `/Users/patricktarroz/.codex/worktrees/sami-seo-2026-12-09/sami`.
- Base master et origin/master vérifiée avant intervention : `f64716b2d0e714aa0c011851ea62026e4950d220`.
- Commit local : `f6874d90e3143e7c111488ef7801f99b9e563f94`.
- Version : **8.7.3**, synchronisée dans package/lock, .env local ignoré, .env.exemple, UpdatesPage, son test d'ancre et README. Anciennes versions et ancres conservées.
- Diff : [seo-001.diff](seo-001.diff), 14 fichiers, 256 ajouts et 21 suppressions. Worktree propre après commit.

Le build écrit sami-build.json avec uniquement schemaVersion, siteName et version.
Le serveur utilise le nom de ce build pour les métadonnées des pages et des aperçus
vidéo/personne. Il conserve APP_NAME pour les anciens builds sans métadonnées et
pour le nom du processus. Les noms personnalisés sont conservés. Une nouvelle
lecture est faite à chaque réponse pour suivre un remplacement du build.

## Validations exécutées

- Backend : 65 tests, 6 suites réussies : frontendBuildMetadata, pageSeoRoutes,
  socialPreviewRoute, socialPreviewService, serverFactory, frontendAssetDelivery.
- Frontend : 24 tests, 5 suites réussies : MetaUpdater, UpdatesPage, AppRoutes,
  videoPageMetadata, personPageMetadata.
- Build complet `npm run build` réussi ; génération des métadonnées et gzip/Brotli
  réussie. Avertissements de lint existants, dépréciations Node/React et taille
  de bundle restent signalés. Aucun gain Core Web Vitals annoncé.
- Contrôle par injection de la fabrique réelle avec le nouveau build : 11 pages
  vérifiées, nom serveur forcé SAMI-LOCAL, nom frontend SAMI. Aucune mention
  SAMI-LOCAL dans les réponses, canonicals et robots conservés, erreurs 404
  effectives, sitemap de cinq URL. JS/CSS Brotli décompressés identiques aux
  fichiers du build, cache immutable conservé.
- Test de génération avec la hiérarchie .env.production.local et les variables
  du processus ; test avec champs secrets fictifs prouvant qu'ils ne sont pas
  exportés. Nom personnalisé et remplacement sans redémarrage vérifiés.
- `git diff --check` et `git diff --cached --check` réussis avant commit.

Preuves : [backend](seo-001-backend-tests.log), [frontend](seo-001-frontend-tests.log),
[build](seo-001-build.log), [contrôle local](seo-001-local.json).

## Limites et prochaine étape

Aucun contrôle de déploiement public effectué pendant cette correction. La
configuration privée du serveur public reste inaccessible et inchangée. Le
correctif nécessite de déployer le backend et le nouveau build complet ensemble,
avec REACT_APP_NAME=SAMI et REACT_APP_VER=8.7.3 ; voir la procédure
`docs/seo-001-site-name.md` de la branche. Les tests utilisent des contenus neutres,
ils ne certifient ni les données authentifiées ni l'indexation réelle Google.

Master et les 17 fichiers voix déjà modifiés sont préservés. Ces rapports restent
hors commit. Le correctif avait été préparé sans publication. Après confirmation explicite
de l’utilisateur le 9 décembre, la branche a été poussée puis fusionnée en avance
rapide dans master, et master a été publié. Aucun PR ni déploiement effectué.
L’utilisateur déploie puis écrit « check » pour la validation locale + URL.

## Publication et fusion autorisées — 9 décembre 2026

- Branche distante `codex/seo-2026-12-09` et `master` distant vérifiés par
  `git ls-remote` au même hash complet :
  `f6874d90e3143e7c111488ef7801f99b9e563f94`.
- Master local et origin/master pointent également sur ce commit.
- Les empreintes des 17 fichiers voix préexistants et le hash du diff local
  sont identiques avant/après la fusion. Aucun stash ou reset utilisé.
- Le seul ajustement d'environnement local est REACT_APP_VER=8.7.3 ; les autres
  valeurs sont préservées. Aucun fichier .env ajouté à Git.
- Les 89 tests et le build portent sur le commit publié inchangé ; ils n'ont pas
  été répétés sans nouvelle modification. Diff --check réussi après fusion.
- Les rapports restent hors commit. La configuration et le déploiement publics
  restent à réaliser puis à vérifier au message « check ».
