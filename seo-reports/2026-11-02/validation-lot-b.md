# Lot SEO B — validation locale du 2 novembre 2026

**A et B sont validés en local et sur le site public ; version déployée observée 8.7.2.**

- Branche B : `codex/seo-2026-11-02-lot-b`.
- Base : master `1954b210b6d73d4423a57699910328836e6e4438`, incluant A et les corrections vocales.
- Commit B local : `77e7684ddb1e07f2c074f546a95464047464aa0b`.
- Worktree réutilisé : `/Users/patricktarroz/.codex/worktrees/sami-seo-lot-a/sami` (son nom de dossier historique conserve « lot-a », mais sa branche active est bien B).
- Version **8.7.2**, notes de mise à jour et ancres synchronisées, historique conservé. Aucun nouveau paquet ni migration.
- Au terme du contrôle initial ci-dessous, B était uniquement local et le site public contrôlé affichait A 8.7.1. La publication ultérieure est détaillée en fin de rapport. Aucun déploiement B n’a été réalisé par l’agent.

## Contrôle de A

[Rapport du contrôle local + production](check-lot-a-production/rapport.md) : 29 réponses HTTPS, cinq pages indexables, balises conservées au rendu et en navigation, sitemap XML limité, exclusions des routes privées, aperçus conservés, redirections et vraies 404. Version publique affichée 8.7.1. Aucun patch A nécessaire dans le périmètre vérifié.

## Changements B

- Génération automatique de variantes Brotli et gzip des JS/CSS à la fin de `npm run build`, avec fichiers sources conservés et remplacement atomique des variantes.
- Négociation par Fastify Static existant, types MIME conservés et `Vary: Origin, Accept-Encoding` vérifié.
- Cache immutable d'un an uniquement sur les assets publics à empreinte sous `/static/`. HTML, comptes, statistiques, API, fichiers à nom stable et erreurs restent hors de ce cache.
- 35 affiches de genres et tendances différées dans le jeu de validation, sur 38 images au total ; tous les attributs alt sont conservés. Bannière principale immédiate et prioritaire.

## Mesures et tests

Sur les trois fichiers JS/CSS de ce build : **2 402 874 octets originaux**, **599 686 octets gzip**, **524 009 octets Brotli**, soit environ **78 % d'octets en moins avec Brotli**. Il s'agit d'une mesure locale de taille encodée, pas d'un gain de temps ni de classement mesuré.

| Ressource principale | Original | gzip | Brotli |
|---|---:|---:|---:|
| JS | 2 183 957 | 570 003 | 497 782 |
| CSS | 214 451 | 27 932 | 24 579 |

Le serveur local a réellement servi ces représentations ; les contenus décompressés correspondent aux originaux par comparaison d'octets et SHA-256. HEAD, ETag/304, plages sans compression, variantes absentes, fichiers petits/non textuels et liens symboliques ont été couverts. Le rendu mobile à 390 × 844 reste sans débordement horizontal (largeur de document 385).

- Backend : **5 suites, 61 tests réussis**.
- Frontend : **6 suites, 25 tests réussis**.
- Total : **86 tests ciblés réussis**, dont la non-régression du lot A et les protections statiques.
- Build 8.7.2 et postbuild réussis avec les avertissements existants ; vérification de diff réussie avant commit.
- Worktree propre après commit. Les rapports restent locaux et non versionnés.

Preuves : [HTTP du vrai build](lot-b-local/http-build.json), [observations navigateur](lot-b-local/navigateur.json), [backend](lot-b-local/backend-tests.log), [frontend](lot-b-local/frontend-tests.log), [build](lot-b-local/build.log).

La validation utilise des API neutralisées et des contenus factices, sans compte réel ni base de production. Lighthouse/CrUX n'étaient pas disponibles : aucune affirmation sur LCP, INP ou CLS réels. Le découpage du bundle et les variantes d'images restent à évaluer à partir de mesures supplémentaires.

## Suite après accord

Confirmer le push et la fusion de B dans master ; refaire les vérifications nécessaires sur l'état final fusionné. L'utilisateur déploie ensuite le backend et le build complet avec les variantes `.br` et `.gz`, puis un nouveau « check » permettra de valider B sur l'URL publique. Le proxy doit transmettre les en-têtes et variantes, ou distribuer les assets via Fastify.

[Procédure détaillée B](/Users/patricktarroz/.codex/worktrees/sami-seo-lot-a/sami/docs/seo-lot-b.md).


## Publication et fusion B — 2 novembre 2026

L’utilisateur a confirmé « oui push et fusion ». La branche B était déjà publiée
au bon commit ; son push a confirmé cet état. Master a ensuite été fusionné par
avance rapide, sans conflit ni modification du code testé.

- Master local, `origin/master` et branche B publiée : `77e7684ddb1e07f2c074f546a95464047464aa0b`, hashes distants vérifiés par `git ls-remote`.
- Les changements précédents du lot A et de la bibliothèque vocale sont conservés.
- Version 8.7.2 alignée dans le dossier habituel ; build final réussi avec les avertissements existants, puis postbuild générant les trois paires de variantes.
- Vérification des variantes du vrai build final : Brotli et gzip redonnent exactement les originaux. Totaux de ce build avec sa configuration locale : 2 403 157 octets originaux, 599 792 gzip et 524 015 Brotli.
- Les 86 tests de B portent sur ce même commit : aucune résolution de conflit ni modification de source n’a nécessité de les relancer.
- Aucun fichier suivi modifié après fusion ; seuls les rapports locaux restent non versionnés. La branche B est conservée.

[Journal du build final master](lot-b-local/master-build.log).

L’utilisateur doit déployer le backend et le build complet, variantes `.br` et
`.gz` comprises, puis envoyer « check » pour contrôler la version publique B,
la négociation, le cache, les images et la non-régression de A. Aucun déploiement
ni contrôle public B n’a été effectué lors de cette publication.


## Contrôle après déploiement B

Le message « check » a déclenché les contrôles locaux et publics. Résultat conforme, sans patch nécessaire : voir le [rapport de validation B](check-lot-b-production/rapport.md).
