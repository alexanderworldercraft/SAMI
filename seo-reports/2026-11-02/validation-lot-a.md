# Lot SEO A — validation locale du 2 novembre 2026

**Lot A fusionné, publié et validé en local + production ; passage au lot B.**

- Branche : `codex/seo-2026-11-02`.
- Base : `origin/master` à `77e0550505b39437ba5c2650070cd31ef990369f`, actualisée par fetch avant création.
- Commit local : `3d96c88ef9941ad0fe42830ad820e9448550f147`.
- Worktree : `/Users/patricktarroz/.codex/worktrees/sami-seo-lot-a/sami`.
- Version : **8.7.1**, synchronisée dans le manifeste, les deux champs racine du lockfile, la configuration frontend locale, son exemple, le README et la nouvelle entrée `UpdatesPage.js`. Les anciennes ancres sont conservées.
- Lors de la validation initiale ci-dessous, aucun push, fusion ou déploiement n’avait été effectué. La publication ultérieure sur master est détaillée en fin de rapport. Les corrections vocales et les rapports locaux ont été préservés.

## Résultat par constat

| Constat | Correction réalisée | Vérification locale |
|---|---|---|
| SEO-001 | Politique partagée serveur/React ; balises propres à la route, une canonique, cartes sociales et description de récupération ; inscription désactivée décrite comme connexion | HTML initial et DOM du vrai build ; navigation vers confidentialité puis retour arrière ; balises conservées |
| SEO-002 | Cinq pages indexables ; comptes, statistiques et contenus protégés en `noindex, nofollow`, dans le HTML et l'en-tête ; aperçus sociaux conservés | Matrice HTTP testée ; lecture factice anonyme redirigée vers connexion ; protections existantes couvertes par les suites ciblées |
| SEO-003 | 404 pour URL inconnue, identifiant invalide et contenu absent ; 503 pour erreur du chargeur de métadonnées ; erreur lisible sans monter React ; assets absents conservés en erreur | Injection, vrai build HTTP et contrôle visuel mobile ; contraste corrigé puis vérifié à 390 × 844 |
| SEO-004 | Sitemap XML de cinq URL publiques ; déclaration dans robots.txt ; normalisation des barres finales et de `/index.html` | XML analysé et valide ; cinq URL exactes ; 308 et 301 vérifiés |

Pages indexables : `/`, `/updates`, `/politique-confidentialite`, `/conditions-utilisation`, `/conformite-donnees`.

## Tests et preuves

- **Backend : 4 suites, 53 tests réussis**, couvrant routes SEO, aperçus de partage, services de métadonnées et fabrique du serveur/protections statiques.
- **Frontend : 7 suites, 38 tests réussis**, couvrant conservation des balises, routes et droits, métadonnées vidéo/personne, version et anciennes ancres, fiches personnes et lecture/sagas.
- **91 tests ciblés réussis au total.**
- **Build frontend réussi** avec l'origine locale de validation. Ce build local n'est pas un build à déployer sur le domaine public.
- Avertissements existants de lint dans UserManagerCard, EpisodeList, NavBar, LoginPage, SettingsPage, VideoListPage et VideoSeePage ; avertissements React/Headless UI de tests présents dans les journaux. Aucun avertissement de compilation sur les nouveaux composants SEO. Le poids du bundle reste un sujet du lot B.
- `git diff --cached --check` avant commit et `git diff HEAD^ HEAD --check` après commit : réussis. Worktree propre après commit.

Le serveur de validation a utilisé le vrai build sur `http://127.0.0.1:1896`, avec toutes les routes API interceptées et des données factices pour les aperçus. Aucun serveur de traitement ou worker n'a été lancé ; aucune connexion réelle ni donnée métier n'a été nécessaire. Cette validation ne remplace pas le contrôle d'un déploiement réel ni une vérification de sessions authentifiées avec données métier.

Preuves conservées :

- [Réponses du vrai build sur 22 routes](lot-a-local/http-build.json)
- [Observations navigateur et contrôle mobile](lot-a-local/navigateur.json)
- [Sitemap local validé](lot-a-local/sitemap.xml) et [robots.txt local](lot-a-local/robots.txt)
- [Tests backend](lot-a-local/backend-tests.log), [tests frontend](lot-a-local/frontend-tests.log), [build](lot-a-local/build.log)

Les rapports et preuves restent locaux et non versionnés.

## Déploiement et étape suivante

La [procédure versionnée](/Users/patricktarroz/.codex/worktrees/sami-seo-lot-a/sami/docs/seo-lot-a.md) décrit les critères de validation.

Déployer ensemble le backend modifié, `frontend/src/seo/routePolicy.mjs` et un frontend reconstruit avec les variables de production (`REACT_APP_VER=8.7.1`, nom et origine appropriés), puis redémarrer le backend. Les pages HTML doivent continuer à passer par Fastify : un proxy servant directement le shell brut contournerait la nouvelle politique.

1. Attendre la confirmation explicite avant le push de la branche ; toute fusion conserve son autorisation correspondante.
2. L'utilisateur réalise la mise à jour sur `https://sami.worldercraft.fr`.
3. Son message **« check »** déclenche le contrôle **local + URL** avec nouvelles preuves datées.
4. En cas d'écart, corriger le lot A dans la branche dédiée puis refaire les contrôles nécessaires.
5. Une fois A validé, passer au lot B conformément à l'instruction de l'utilisateur.

La compression, le cache des assets, le chargement différé des images et le pré-rendu des pages publiques n'ont pas été implémentés dans le lot A. Aucun résultat de production après ces corrections n'est encore validé.


## Fusion et publication sur master — 2 novembre 2026

Après confirmation explicite de l’utilisateur, fusion sans conflit dans le dépôt
habituel `/Users/patricktarroz/Documents/pro/dev/sami` et push réussi sur GitHub.

- Commit de fusion : `1954b210b6d73d4423a57699910328836e6e4438`.
- Parents : master vocal `20ac4b1bfe52891dd972ea4a9b2f06cd2b6f6cbb` et lot A `3d96c88ef9941ad0fe42830ad820e9448550f147`.
- `git ls-remote` confirme le même commit de fusion sur `origin/master`.
- Les fichiers vocaux ont été comparés au master précédent : aucune modification par la fusion SEO.
- Validation après fusion : **117 tests backend et 74 tests frontend réussis**, soit **191 tests**, puis build frontend 8.7.1 réussi avec les avertissements existants ; contrôle de diff réussi.
- `backend/routes/pageSeoRoutes.js` et les autres fichiers du lot A sont désormais présents dans le dossier habituel sur master.
- La branche SEO est conservée. Aucun déploiement du site n’a été réalisé par l’agent ; le contrôle local + URL attend le message **« check »** après la mise à jour par l’utilisateur.

Journaux : [backend](lot-a-fusion-master/backend-tests.log),
[frontend](lot-a-fusion-master/frontend-tests.log),
[build](lot-a-fusion-master/build.log).


## Contrôle après déploiement

Le message « check » a déclenché la vérification locale et du site public : le lot A 8.7.1 est conforme sur le périmètre contrôlé. Voir le [rapport détaillé](check-lot-a-production/rapport.md). Le lot B a ensuite été préparé séparément, sans push ni fusion automatiques.
