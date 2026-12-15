# Audit SEO mensuel SAMI — 9 décembre 2026

Échéance de décembre (premier lundi : 7 décembre), exécutée au réveil du 9 décembre. **Audit terminé ; aucun correctif appliqué.** Les protections d'indexation et la compression des lots A/B restent présentes sur l'échantillon. Une régression de cohérence du nom du site apparaît dans le HTML public : `SAMI-LOCAL` côté serveur, puis `SAMI` après React. Priorité proposée : corriger cette cohérence avant les améliorations facultatives de contenu.

## Périmètre, état initial et preuves

- Dépôt principal : `/Users/patricktarroz/Documents/pro/dev/sami`, branche `master`, révision `f64716b2d0e714aa0c011851ea62026e4950d220`. `git ls-remote --heads origin master` confirme cette même révision distante, sans fetch ni changement de branche. La révision exacte déployée n'est pas exposée.
- Version frontend déclarée et badge public : **8.7.2**. Aucune augmentation de version pour cet audit.
- 17 fichiers déjà modifiés sur les voix/doublages, préservés intégralement : voir `etat-git.txt`. Aucun stash, reset, commit, push, fusion ou modification applicative pendant l'audit.
- Instructions : aucun `AGENTS.md` trouvé dans les parents applicables ni dans les fichiers du dépôt recherchés. Les consignes de cette automatisation ont été appliquées.
- Dernières références : `../2026-11-02/rapport.md` et `../2026-11-02/check-lot-b-production/rapport.md`. Aucun rapport de décembre préexistant trouvé : pas de doublon créé.
- Outils : lecture des sources avec numéros de ligne, Python urllib HTTPS sans cookies et sans contournement TLS, `curl`, Git, Vitest/Fastify inject, navigateur Brave piloté en lecture et navigation ordinaires. 26 requêtes publiques enregistrées dans `public.json`, dont 18 routes/variantes et 8 requêtes d'assets. Aucune connexion, soumission ou modification de donnée publique.
- Sources officielles consultées le 9 décembre : [Google SEO JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [nom de site](https://developers.google.com/search/docs/appearance/site-names), [Web Vitals](https://web.dev/articles/vitals).

## Code local

La politique partagée `frontend/src/seo/routePolicy.mjs:2-26,44-65` conserve cinq pages indexables : accueil, mises à jour et trois pages légales. Les autres routes connues reçoivent `noindex, nofollow`. `/register` conserve la canonique `/login`. `backend/routes/pageSeoRoutes.js:5-26` publie robots/sitemap et normalise les routes connues avec conservation de la query. `backend/services/pageSeoService.js:6-22` construit les métadonnées et les erreurs lisibles ; `:28-35` limite le sitemap à la liste approuvée.

Le nom serveur vient de `APP_NAME` dans `backend/server/createServer.js` (option `appName`), tandis que `frontend/src/interfaces/shared/MetaUpdater.js:6-12` utilise la valeur de build `REACT_APP_NAME`, puis réémet les métadonnées en `:14-32`. Deux configurations distinctes permettent donc un désaccord. Aucun accès à la configuration privée du serveur public : sa valeur effective est inférée des réponses, pas lue sur l'hôte.

La compression demeure activée avec `preCompressed: true` dans la fabrique serveur ; `backend/utils/staticHeaders.js:24-39` réserve le cache immutable aux noms à hash et ajoute `Vary: Accept-Encoding`. Le postbuild `frontend/scripts/precompress-assets.mjs` produit les variantes. Le hero de `HomePage.js:298-299` reste eager/high ; les composants de sélections différèrent les affiches. `frontend/public/index.html:53-57` reste un shell sans contenu principal. Les liens légaux et mises à jour sont de vrais `Link` dans `frontend/src/interfaces/classic/layout/FooterPage.js:12-47`.

## Comportement local observable

**35 tests existants réussis**, 2 suites : `pageSeoRoutes.test.js` (27), `frontendAssetDelivery.test.js` (8). Ces tests vérifient routes, whitelist, statuts 404/503, sitemap, compression, repli identity, cache, HEAD/304/plages. Ils utilisent des fixtures ; ce succès n'est pas une preuve de production. Log : `local-tests.log`.

Une injection distincte de la fabrique réelle, avec le build local déjà présent, une origine fictive et des chargeurs de métadonnées neutres, confirme les statuts, canonicals et robots de 10 réponses : `local.json`. Les cinq pages indexables ont zéro H1 dans le HTML initial ; la 404 en contient un. Aucun worker métier lancé. Le message d'import « Connected to DB » ne constitue pas un contrôle fonctionnel de la base. Aucun nouveau build ni serveur local complet lancé ; l'ancien build n'est pas certifié comme représentant le HEAD actuel. Le rendu mobile local complet n'a pas été vérifié.

## Site public réellement observé

| Contrôle | Résultat actuel |
|---|---|
| Cinq pages indexables | HTTP 200, canonical HTTPS propre et unique, robots index/follow, descriptions et OG/Twitter présents ; langue `fr` |
| Connexion, inscription, statistiques, administration | HTTP 200 shell, `noindex,nofollow` initial ; le shell 200 n'atteste aucun accès aux données protégées |
| URL inexistante, lecture/0, personnes/0 | HTTP 404, noindex, H1 lisible, sans canonique |
| Asset inexistant | JSON 404, sans cache immutable |
| robots.txt et sitemap.xml | 200, bons types, sitemap annoncé ; exactement les cinq URL publiques approuvées |
| /updates/?source=audit | 308 vers /updates?source=audit |
| /index.html | 301 vers / |
| /?page=2 | 200, canonique racine : aucun nouveau contenu paginé public prouvé |

Le HTML initial des cinq pages n'a ni H1 ni lien de contenu. Après React, chacune affiche un H1 descriptif et conserve sa canonique et ses robots. Les titres/OG deviennent `SAMI`, alors que les réponses initiales contiennent `SAMI-LOCAL` : **SEO-001 rouvert** pour cette différence de nom, sans régression de canonique observée. Les lectures anciennes de titre pendant la transition ont été écartées : les cinq titres ont été revérifiés après apparition du H1.

Accueil rendu : 38 images, 35 lazy, aucun attribut alt absent, hero eager/high. Absence d'alt manquant ne prouve pas la pertinence de tous les textes alternatifs. Mobile 390 × 844 : document 385 px, pas de débordement constaté sur accueil/mises à jour et trois pages légales. Navigation interne accueil → mises à jour conserve titre/canonique. Override de viewport restauré. Aucune donnée structurée JSON-LD observée sur l'accueil ; pas de variante linguistique identifiée justifiant hreflang. Les pages légales utilisent des H2, l'historique des versions une structure H1/H2/H3. Les liens publics du pied de page aboutissent aux routes vérifiées ; aucun crawl exhaustif des milliers de liens du catalogue protégé.

### Assets et performances

| Ressource publique | Identity | gzip | Brotli |
|---|---:|---:|---:|
| main.d58cdf52.js | 2 185 705 octets | 570 394 | 498 114 |
| main.fc20c6bb.css | 234 904 octets | 29 857 | 26 158 |

Statut 200, types MIME adaptés, cache un an immutable et Vary Origin/Accept-Encoding sur les trois représentations. HEAD 200 sans corps. SHA-256 décompressé gzip identique à identity pour JS/CSS ; Brotli reçu mais non décompressé dans cette passe publique. Pages HTML no-cache. La réduction du JS en Brotli est d'environ 77 %, toujours comparable au contrôle de novembre (2 184 288 / 570 070 / 497 811 octets). Ce n'est pas une mesure de vitesse réelle.

Lighthouse absent du node_modules frontend inspecté ; aucun outil installé pour l'audit. Aucun score de laboratoire, donnée CrUX, Search Console, trafic, classement ou Core Web Vitals terrain disponible. Les seuils de Web Vitals et les mesures de laboratoire ne sont pas interchangeables avec des données de visites réelles. Le callback `reportWebVitals()` reste absent (`frontend/src/index.js:21`).

## Comparaison et propositions à approuver

| ID stable | État depuis novembre | Priorité | Impact attendu | Effort |
|---|---|---|---|---|
| SEO-001 | Réouvert : nom initial SAMI-LOCAL puis SAMI | P2 | Cohérence du nom, des titres et des aperçus ; aucun gain de classement garanti | 0,5 jour, configuration et validation comprises |
| SEO-002 | Correction confirmée sur l'échantillon privé | Suivi | Maintenir l'exclusion des espaces réservés | Pas de correction proposée |
| SEO-003 | Correction confirmée sur les 404 échantillonnées | Suivi | Maintenir les vrais statuts | Pas de correction proposée |
| SEO-004 | Correction confirmée : sitemap exact de cinq URL | Suivi | Maintenir la découvrabilité autorisée | Pas de correction proposée |
| SEO-005 | Persistant : contenu public dépendant de JavaScript | P2, lot distinct | Contenu et liens publics disponibles dès la réponse, utile aux moteurs sans JS | 2 à 4 jours |
| SEO-006 | Lot B maintenu ; JS toujours environ 2,19 Mo brut | P3, mesure préalable | Quantifier d'éventuels coûts de traitement avant un découpage | 0,5 à 1 jour de diagnostic |
| SEO-007 | Persistant : introduction générique, pas de WebSite JSON-LD | P3, facultatif | Mieux décrire le service et son nom | 0,5 à 1 jour |

**SEO-001 — action recommandée d'abord.** Aligner le nom public serveur et frontend sur le nom retenu, actuellement SAMI dans l'interface, et documenter/vérifier cette cohérence au déploiement. Fichiers concernés : configuration de déploiement APP_NAME/REACT_APP_NAME, fabrique serveur, MetaUpdater, documentation SEO et tests de cohérence utiles. Ne pas modifier automatiquement les noms des instances locales. Risque : écraser une personnalisation légitime d'une autre instance. Validation : cinq GET initiaux, cinq DOM rendus et navigation interne avec mêmes noms, titres et OG ; canonicals inchangées ; aucune mention SAMI-LOCAL sur l'instance publique si SAMI est confirmé. La configuration exacte du serveur public devra être vérifiée avant sa modification.

**SEO-005 — proposition séparée.** Pré-rendre uniquement la présentation stable, les liens publics et les pages d'information approuvées. Fichiers : index.html, pages légales, HomePage, chaîne de build/service de shell. Risques : contenu légal obsolète, divergence d'hydratation, fuite si une session sert à générer les pages. Validation : H1/texte/liens utiles sans JS, cohérence après rendu et rebuild, aucune donnée privée ni nouvelle route indexable. Google sait rendre JavaScript : l'état actuel ne prouve pas une absence d'indexation.

**SEO-006 — diagnostic facultatif.** Mesurer un build de référence avec conditions reproductibles avant de décider du découpage de routes ou de variantes d'images. Fichiers : imports d'interface/AppRoutes, build et protocole docs/seo-lot-b.md. Risques : chunks obsolètes et navigation cassée si implémentation ultérieure. Validation du diagnostic : conditions, ressources et limites documentées ; toute optimisation ensuite chiffrée en octets et testée séparément. Aucun score inventé.

**SEO-007 — éditorial facultatif.** Valider une courte définition du Système d'Archivage Multimédia Intégré, son usage privé, puis envisager WebSite avec name/url cohérents. Fichiers : HomePage, politique SEO, service de shell. Risques : promesses non souhaitées ou balisage dépassant le contenu visible. Validation : texte approuvé, JSON-LD syntaxiquement valide, nom/URL publics cohérents. Ne pas ajouter VideoObject aux fiches protégées ni SearchAction vers une recherche réservée. Le balisage ne garantit aucun affichage enrichi.

## Limites et plan d'action

Les erreurs réseau du bac à sable Python/Git et le cache Vitest bloqué ont été résolus avec l'exécution autorisée hors bac à sable. Le navigateur intégré iab indisponible a été remplacé par Brave. L'outil web n'ouvrait pas directement SAMI : les observations publiques viennent de HTTPS et Brave. La révision distante Git est vérifiée, la révision du serveur déployé reste inconnue. Les changements voix en cours empêchent de considérer le checkout comme un état de release immuable ; ils n'ont pas été altérés.

1. Confirmer **SEO-001** en priorité, avec SAMI comme nom public cible.
2. Après accord, préparer uniquement le correctif approuvé dans une nouvelle branche `codex/seo-2026-12-09` depuis master revérifié, isolée des travaux voix. Synchroniser version, UpdatesPage et métadonnées applicables si modification applicative, selon le guide de release disponible.
3. Fournir tests, build, diff --check et validation locale pour essai ; attendre une nouvelle confirmation avant push/fusion, puis le déploiement et le message « check » pour valider la production.
4. Ne traiter SEO-005/006/007 que sur accord spécifique.

**Confirmes-tu la correction SEO-001 en priorité (nom public SAMI), ou souhaites-tu approuver aussi l'un des lots facultatifs ?** Ce rapport n'autorise aucune correction, publication ou modification de configuration.
