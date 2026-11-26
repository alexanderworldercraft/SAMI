# Audit SEO SAMI — 2 novembre 2026

**Statut : audit réalisé, améliorations proposées, aucune correction appliquée.**

Le principal problème est la cohérence entre le HTML envoyé par le serveur et les balises après exécution de React. Les pages publiques secondaires annoncent initialement l'accueil comme URL canonique, puis perdent cette balise. Le sitemap et les pages inexistantes reçoivent le même shell HTML avec un statut 200. Le chargement des ressources publiques présente aussi un gain potentiel important.

## Périmètre et méthode

- Dépôt : `/Users/patricktarroz/Documents/pro/dev/sami`.
- Branche auditée : `codex/experiment-voix-naturelle-fidele`.
- Révision locale : `6efa87c1e3bc36516cbfc520ca0b83d107f866f6`, commit du 1er novembre 2026. Version déclarée du frontend : **8.7.0** ; version affichée sur le site : **8.7.0**.
- La branche comporte déjà six fichiers modifiés concernant la bibliothèque vocale et un dossier `security-reports/2026-11-02/`. Ils ont été préservés.
- Le `master` local pointe vers `77e0550505b39437ba5c2650070cd31ef990369f`. Aucun fetch, changement de branche, commit ou push n'a été effectué. La révision exacte déployée n'est pas connue.
- Site public : [sami.worldercraft.fr](https://sami.worldercraft.fr/). Échantillon de 18 routes HTTPS, une vérification de redirection HTTP, deux téléchargements JS/CSS et trois vérifications d'images. Aucun formulaire soumis, aucune connexion ni écriture en production.
- Outils : lecture du code, `curl` sans cookie et avec validation TLS, navigateur intégré pour le DOM rendu, contrôle mobile à **390 × 844**, Fastify `inject` sans serveur en écoute, tests existants Vitest/Jest.
- Première référence SEO disponible : aucun rapport SEO antérieur trouvé dans le dépôt. Les constats ci-dessous constituent le point de départ ; aucune évolution historique ne peut encore être attribuée à une correction.

Le navigateur intégré et les requêtes HTTP ne représentent pas une exécution réelle de Googlebot. Aucun accès à Search Console, au trafic, aux positions, à CrUX ou aux comptes authentifiés. Lighthouse n'était pas disponible dans les outils locaux inspectés ; aucun score Lighthouse ni résultat réel LCP/INP/CLS n'est annoncé. Les temps HTTP très courts depuis cette machine ne préjugent pas du chargement mobile des visiteurs.

Le build local et le site public utilisent des hashes JavaScript différents (`main.49498b5f.js` et `main.423a16b9.js`). Ce constat ne permet pas de déduire lequel contient toutes les modifications de l'autre. L'origine du build local est une adresse privée, masquée dans les preuves ; elle n'a pas été prise pour une erreur de configuration de production, dont les URL initiales utilisent bien le domaine public.

## Résultats prioritaires

| Identifiant | Priorité | Constat | Preuves | Effort estimatif |
|---|---|---|---|---|
| SEO-001 | P1 | URL canoniques incohérentes et balises sociales supprimées au rendu | HTTP public + DOM + code | 1 à 2 jours |
| SEO-002 | P1 | Politique d'indexation absente pour les routes de compte et protégées | HTTP public + DOM + code | 0,5 à 1 jour |
| SEO-003 | P1 | Pages inexistantes et identifiants invalides répondant 200 | HTTP public + injection locale + code | 0,5 à 1 jour |
| SEO-004 | P2 | `/sitemap.xml` renvoie du HTML ; aucun sitemap déclaré dans robots.txt | HTTP public + injection locale | 0,5 jour après validation du périmètre |
| SEO-005 | P2 | Contenu public dépendant entièrement du rendu JavaScript | HTML brut + DOM + code | 2 à 4 jours pour un périmètre public limité |
| SEO-006 | P2 | JS/CSS non compressés, cache des fichiers à hash à durée nulle, images non différées | Requêtes ressources + DOM mobile + code | 1 à 2 jours, puis mesure |
| SEO-007 | P3 | Présentation publique peu descriptive et absence de données structurées de site | DOM + code | 0,5 à 1 jour avec texte validé |

P1 = premier lot recommandé ; P2 = second lot ; P3 = amélioration optionnelle. Il ne s'agit pas de niveaux de vulnérabilité. Les durées sont des estimations d'ingénierie, à affiner selon le code présent sur `master` et l'infrastructure de déploiement. Les constats se recoupent ; les durées ne doivent pas être additionnées mécaniquement.

## SEO-001 — Balises de page incohérentes

**Confiance : élevée. Impact attendu : des signaux plus cohérents pour les moteurs et les aperçus de partage ; aucun gain de position garanti.**

Dans le HTML brut de `/updates`, `/stats`, des trois pages légales, de `/login` et de `/register`, le titre est `SAMI`, la description est générique et la balise canonique pointe vers `/`. Après rendu, les pages publiques reçoivent généralement un titre et une description spécifiques, mais la balise canonique et les balises Open Graph/Twitter ont disparu. L'accueil présente aussi cette suppression.

Exemple : `/updates` passe de `SAMI` + canonique `/` à `Mises à jour - SAMI 8.7.0` + aucune canonique. La page de récupération conserve, elle, le titre et la description génériques. `/register` affiche un formulaire de connexion tout en annonçant « Inscription » et « Créez un compte ».

**Chemin réel :** `frontend/public/index.html:10-28` fournit le bloc générique, dont les balises portent `data-rh="true"`. `frontend/src/interfaces/shared/MetaUpdater.js:7-67` ne réémet que le titre et la description, sans canonique ni balises sociales, et ne définit pas de métadonnées propres à la récupération de compte. Le marquage du bloc initial et sa prise en charge par Helmet sont cohérents avec la suppression observée. `routeDefinitions.js:5-6` confirme que `/register` utilise volontairement la page de connexion.

**Correction proposée :** définir une politique de métadonnées partagée entre le serveur et React. Pour chaque page publique retenue pour l'indexation, envoyer dès le HTML initial un titre, une description et une seule canonique vers son URL propre, puis conserver les mêmes valeurs au rendu et lors de la navigation interne. Synchroniser les balises sociales. Aligner les textes de `/register` sur son fonctionnement réel ou rediriger vers `/login` selon la décision produit, sans activer l'inscription.

**Validation :** GET direct puis rendu et navigation interne sur toutes les pages publiques ; une seule canonique stable ; aucune origine locale en production ; titres/descriptions cohérents ; aperçus de lecture conservés. **Risque :** une règle trop globale pourrait écraser les métadonnées spécifiques des personnes et des lectures.

Référence : [Google, métadonnées et URL canoniques dans une application JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## SEO-002 — Définir ce qui doit être indexé

**Confiance : élevée sur l'absence de directives ; indexation effective inconnue. Impact attendu : éviter de proposer aux moteurs des pages de connexion et des routes privées comme destinations publiques.**

`robots.txt` répond 200 avec `User-agent: *` et `Disallow:` vide. Aucune directive `noindex` ni en-tête `X-Robots-Tag` n'a été trouvé dans les réponses échantillonnées. La navigation anonyme vers `/lecture/763` aboutit à `/login`. La réponse HTML de la lecture contient pourtant un titre, un résumé et une affiche publics destinés au partage. Cette différence est un comportement existant, pas la preuve d'un accès public au média.

**Chemin réel :** `frontend/src/interfaces/shared/routeDefinitions.js:8-19` marque les routes utilisateur et administration comme protégées ; `frontend/src/components/ProtectedRoute.js:14-46` contrôle la session et redirige ; `backend/routes/socialPreviewRoutes.js:30-102` sert les aperçus sans directive d'indexation. Le service de métadonnées sélectionne des contenus actifs mais cette sélection ne constitue pas une politique d'indexation.

**Proposition à valider :** indexer uniquement l'accueil et les pages publiques utiles choisies ; conserver `/stats` hors index par défaut ; poser `noindex` dès la réponse initiale pour connexion, inscription désactivée, récupération de compte, profils, paramètres, administration, catalogue protégé, lectures et personnes protégées. Conserver les aperçus sociaux existants sans ouvrir les médias ni créer de fiches publiques. La conservation publique des métadonnées de partage et le référencement sont deux décisions distinctes.

Le fichier robots n'est ni un contrôle d'accès ni une garantie de désindexation. Ne pas bloquer par `Disallow` les URL dont Google doit lire la directive `noindex`. L'authentification continue d'assurer la protection effective.

**Validation :** matrice explicite public/privé, assertions des en-têtes ou balises dans le HTML initial, redirections anonymes inchangées, aucun contenu privé ajouté au sitemap. **Risque :** une règle `noindex` appliquée par erreur à l'accueil couperait son référencement.

Référence : [Google, empêcher l'indexation avec noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

## SEO-003 — Renvoyer de vraies erreurs 404

**Confiance : élevée. Impact attendu : signaler clairement les URL absentes et réduire le risque de soft 404.**

La route témoin `/seo-audit-page-inexistante-2026-11-02` renvoie 200 et le shell d'accueil. Après JavaScript, son corps visible est vide. `/lecture/0` et `/personnes/0`, dont l'identifiant est invalide selon les parseurs, renvoient aussi 200. Le même résultat a été reproduit localement sans accès à une base.

**Chemin réel :** `backend/server/createServer.js:220-225` renvoie `index.html` pour toute route inconnue hors `/api/`. `backend/routes/socialPreviewRoutes.js:30-102` renvoie le shell, y compris avec un identifiant invalide ou un contenu absent. `frontend/src/interfaces/shared/AppRoutes.js:25-38` ne prévoit pas de page de repli pour une route inconnue.

**Correction proposée :** distinguer les routes SPA existantes des routes inconnues, conserver les liens directs valides, renvoyer 404 avec une page utilisable pour les URL absentes et les identifiants invalides. Distinguer aussi une panne de chargement de métadonnées d'une vraie absence de contenu : une indisponibilité de base ne doit pas devenir une fausse suppression. Pour un contenu protégé valide, conserver la politique d'accès approuvée.

**Validation :** 404 pour URL inconnue, ressource statique absente et identifiant invalide ; comportement attendu pour contenu absent ; aucune régression sur connexion, accès direct à `/updates`, lectures valides, assets et API. **Risque :** un correctif trop général casserait le routage client et les liens profonds.

Référence : [Google, interprétation des statuts HTTP](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes).

## SEO-004 — Publier un sitemap public limité

**Confiance : élevée sur l'URL testée ; aucun sitemap alternatif n'a été découvert. Impact attendu : faciliter la découverte des seules URL publiques choisies.**

`/sitemap.xml` répond `200 text/html`, avec exactement le même contenu et SHA-256 que l'accueil. Il ne constitue pas un sitemap XML valide. Aucun sitemap n'est déclaré dans `robots.txt`, et aucun fichier ou route de sitemap n'a été trouvé dans le périmètre du dépôt.

**Correction proposée :** après décision SEO-002, publier un sitemap contenant seulement les URL canoniques publiques choisies et l'annoncer dans `robots.txt`. Ne pas ajouter automatiquement les milliers de vidéos, épisodes, personnes, voix, liens de partage ou URL authentifiées. N'émettre `lastmod` que lorsqu'une date de modification réelle est disponible. Normaliser `/updates/` vers l'URL retenue ou conserver un signal canonique cohérent.

**Validation :** XML valide, type de contenu approprié, URL absolues HTTPS, pages listées accessibles et indexables, aucune URL privée ni redirection ; soumission éventuelle à Search Console lorsque l'accès sera disponible. **Risque :** un générateur basé sur tout le catalogue élargirait le périmètre public sans décision explicite. Un sitemap reste un indice, sans garantie d'indexation.

Référence : [Google, création et publication d'un sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## SEO-005 — Donner du contenu utile avant JavaScript

**Confiance : élevée. Impact attendu : réduire la dépendance au rendu JavaScript pour comprendre les pages publiques.**

Le HTML initial ne contient ni H1 ni lien de contenu : seulement les conteneurs, le message `noscript` et les ressources React. Le navigateur affiche ensuite les pages publiques, leurs titres et leurs liens. Cette dépendance ne prouve pas que Google est incapable de les indexer.

**Chemin réel :** `frontend/public/index.html:49-58`, montage dans `frontend/src/index.js:9-16`, pages publiques chargées par `AppRoutes`. L'accueil récupère aussi ses sélections par API (`HomePage.js:97-130`, `223-275`). Les liens du pied de page sont de vrais liens React produisant des ancres après rendu (`FooterPage.js:12-47`).

**Correction proposée, lot distinct :** rendre ou pré-rendre un périmètre limité de contenu public, en commençant par une présentation stable de l'instance et les pages d'information retenues. Utiliser le même contenu pour visiteurs et moteurs. Exclure les données personnelles, la personnalisation et les médias privés. Évaluer le coût avant une refonte complète du rendu.

**Validation :** texte public utile, H1 et liens présents dans le HTML initial, hydratation cohérente, aucun contenu de session dans les sorties pré-rendues. **Risque :** contenu légal figé si sa génération n'est pas intégrée à chaque build ; fuite de données si une session authentifiée sert de source au pré-rendu.

Les boutons « Voir tout » et la pagination utilisent des événements JavaScript, mais leur destination appartient actuellement au catalogue protégé : leur conversion en liens à des fins d'exploration publique n'est pas prioritaire dans ce périmètre. À réexaminer seulement si un catalogue public est explicitement créé. [Google, liens explorables](https://developers.google.com/search/docs/crawling-indexing/links-crawlable).

## SEO-006 — Réduire le coût du chargement

**Confiance : élevée pour les octets et en-têtes ; impact réel sur les Core Web Vitals non mesuré.**

| Ressource publique | Taille reçue | Compression de transport observée | Cache |
|---|---:|---|---|
| `main.423a16b9.js` | 2 179 290 octets | aucune, malgré la négociation de compression | `public, max-age=0` |
| `main.d957f179.css` | 234 867 octets | aucune | `public, max-age=0` |
| `wallpaper/herosection.avif` | 250 531 octets, via HEAD | format AVIF | `public, max-age=0` |

Le HTML est bien servi en gzip ; cette observation ne s'étend pas au JS/CSS. Une simulation locale gzip niveau 9 produit **566 919 octets** pour le JS et **29 788 octets** pour le CSS, soit environ 75 % d'octets en moins sur leur total. C'est une simulation de compression, pas une mesure de gain de temps en production.

Sur l'accueil mobile après chargement des données, les 38 images ont toutes un attribut `alt`, mais aucune ne déclare `loading="lazy"` ou `srcset`. Les images décoratives avec un `alt` vide sont appropriées. Les cartes réservent déjà de l'espace par CSS ; l'absence de dimensions HTML n'est pas à elle seule la preuve d'un problème de stabilité visuelle.

**Chemin réel :** les assets frontend sont servis par `backend/server/createServer.js:207-212` sans stratégie spécifique de cache à hash ; aucun plugin de compression n'est enregistré dans cette fabrique. Le proxy de production n'a pas été inspecté : le lieu exact où changer la compression reste à déterminer. Les cartes de `frontend/src/interfaces/classic/components/GenreFeaturedVideoSection.js:64-68`, `98-102`, `159-163` n'ont pas de chargement différé. `frontend/src/interfaces/classic/index.js:1-19` importe les pages en amont, ce qui justifie une analyse du découpage du bundle avant toute modification.

**Correction proposée :** activer gzip ou Brotli sur JS/CSS au niveau approprié ; mettre un cache long avec `immutable` uniquement sur les assets portant un hash de contenu ; conserver une revalidation adaptée pour le HTML et les fichiers à nom stable. Différer les images hors écran, conserver le chargement immédiat de l'image principale, puis envisager variantes d'images et découpage par route à partir d'une mesure. Ne pas appliquer le cache public long aux API, sessions, aperçus révocables ou médias protégés.

**Validation :** en-têtes `Content-Encoding` et `Vary` corrects, réduction des octets transférés, invalidation par nouveau hash, mise à jour du HTML visible sans cache périmé, comparaison mobile reproductible avant/après avec Lighthouse. Pas de score annoncé avant cette mesure. `reportWebVitals()` est appelé sans callback (`frontend/src/index.js:21`) : il ne fournit actuellement aucune mesure terrain à cet audit.

Références : [MDN, compression HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression), [MDN, cache HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching), [Google, distinction entre mesures laboratoire et terrain](https://web.dev/articles/vitals).

## SEO-007 — Clarifier la présentation publique de SAMI

**Confiance : élevée sur le contenu actuel ; opportunité éditoriale, sans défaut bloquant.**

Le H1 de l'accueil est « Reprenez vos envies d'évasion » ; le titre rendu est « SAMI 8.7.0 » et la description parle d'une application de streaming privée. Le nom développé « Système d'Archivage Multimédia Intégré » n'est pas expliqué dans cette introduction. Aucun JSON-LD n'a été observé sur les pages publiques échantillonnées ni trouvé dans les sources de ce périmètre. Une page sans données structurées n'est pas automatiquement mal référencée.

**Proposition optionnelle :** valider un titre, une courte description et un texte visible présentant ce qu'est SAMI, son caractère privé et l'accès réservé aux utilisateurs autorisés. Garder la version dans le suivi des mises à jour plutôt que d'en faire l'information principale du titre public. Ajouter un objet `WebSite` limité aux informations réelles de l'instance si ce positionnement est souhaité. Ne pas déclarer de vidéos publiquement visionnables ni inventer d'organisation, d'avis ou d'offre commerciale.

**Fichiers :** `frontend/src/interfaces/classic/pages/HomePage.js:303-313`, `frontend/src/interfaces/shared/MetaUpdater.js:5,59-62`, métadonnées serveur à introduire dans SEO-001. **Validation :** contenu visible et structuré cohérent, URL publique exacte, JSON-LD valide, absence de promesses d'accès incompatibles avec l'authentification. **Risque :** texte de présentation inadapté à l'intention réelle de cette instance privée.

Référence : [Google, nom du site et données WebSite](https://developers.google.com/search/docs/appearance/site-names).

## Points satisfaisants et contrôles sans anomalie établie

- Redirection de l'accueil HTTP vers HTTPS en **301** ; réponse HTTPS **200** avec validation normale du certificat.
- Langue HTML `fr`, viewport adapté au mobile. Sur les pages mobiles contrôlées — accueil, statistiques, pages légales et récupération — aucun dépassement horizontal détecté à 390 pixels ; ce contrôle ponctuel ne couvre pas tous les écrans ni les parcours connectés.
- Un H1 pertinent est présent après rendu sur les pages d'information contrôlées. La connexion utilise un H2 : ajustement sémantique possible, de faible priorité pour une page proposée hors index.
- Aperçu de partage de `/lecture/763` : titre, résumé, image, canonique et cartes sociales présents dès le serveur. Le logo et l'affiche vérifiés répondent **200** avec des types d'image corrects.
- Liens vers mises à jour et informations légales présents après rendu ; les affiches portent des textes alternatifs et l'image de fond décorative un texte vide.
- Aucun besoin d'`hreflang` n'est établi : le site observé est en français, sans versions linguistiques publiques identifiées. Ne pas ajouter des variantes fictives.
- Les paramètres de pagination et filtres du catalogue restent hors du périmètre public proposé. Aucun crawl exhaustif des liens ni contrôle des comptes authentifiés n'a été réalisé.

## Validation locale réellement exécutée

1. Fastify `inject` sur `/`, `/updates`, `/robots.txt`, `/sitemap.xml`, `/lecture/0`, `/personnes/0` et l'URL inconnue : reproduit le shell 200 et les absences de directives. Métadonnées simulées nulles pour éviter toute interrogation de contenu en base ; aucun serveur d'application ni worker lancé. Le message « Connected to DB » du module est un log à la construction du client Prisma, pas une preuve de connexion testée.
2. Backend : `./node_modules/.bin/vitest run tests/socialPreviewRoute.test.js --minWorkers=1 --maxWorkers=2` — **6 tests réussis**.
3. Frontend : `CI=true npm test -- --watchAll=false --runInBand --runTestsByPath src/utils/videoPageMetadata.test.js src/utils/personPageMetadata.test.js src/interfaces/shared/AppRoutes.test.js` — **3 suites, 20 tests réussis**.
4. `git diff --check` — réussi. Ces tests valident les comportements existants, pas les correctifs proposés.

Aucun nouveau build n'a été produit : aucune modification applicative n'a été réalisée. Le build et les tests des futures corrections seront obligatoires dans leur branche dédiée. L'accès effectif à une base locale, les données métier et le déploiement ne sont pas validés par ces tests ciblés.

## Plan soumis à confirmation

**Lot A recommandé : SEO-001 à SEO-004.** Corriger les balises, définir les exclusions, traiter les vraies 404 et créer le sitemap public limité. Hypothèse de périmètre : accueil, mises à jour et pages légales indexables ; statistiques et toutes les routes de compte/catalogue/lecture/personnes hors index. Les aperçus sociaux existants restent possibles sans ouvrir l'accès aux médias.

**Lot B : SEO-006.** Compression et cache des assets, chargement différé hors écran, puis mesure reproductible. L'analyse du bundle doit précéder un éventuel découpage plus large.

**Lot C optionnel : SEO-005 et SEO-007.** Contenu public disponible sans JavaScript et présentation de SAMI. Le texte et le périmètre de pré-rendu nécessitent une validation produit.

Après accord sur un lot et sa politique d'indexation : vérifier le `master` distant, créer obligatoirement une nouvelle branche `codex/seo-2026-11-02` ou un nom daté adapté au jour d'implémentation, dans un worktree isolé pour préserver le travail vocal présent. Synchroniser `frontend/src/interfaces/classic/pages/UpdatesPage.js`, la version courante et les sources de release applicables, puis exécuter tests ciblés, build, contrôles SEO et `git diff --check`. La version suivante sera choisie à partir du `master` réellement utilisé, sans supposer que 8.7.0 restera la dernière version.

Présenter ensuite la branche testable et attendre une **seconde confirmation avant tout push**. La fusion avec `master` et le déploiement restent soumis à l'autorisation correspondante. Aucun audit ultérieur ne vaut accord implicite.

**Décision attendue : validation du lot A et de son périmètre d'indexation, éventuellement du lot B ; le lot C peut être différé.**

## Preuves conservées

- [Réponses HTTP publiques et empreintes](preuves/http-public.json)
- [Réponses HTTP locales, origines privées masquées](preuves/http-local.json)
- [Balises et résultats après rendu navigateur](preuves/rendu-navigateur.json)
- [Tailles, compression et cache des ressources publiques](preuves/ressources-publiques.json)
- [Tests backend](preuves/backend-tests.log) et [tests frontend](preuves/frontend-tests.log)
- Exemples de HTML public brut dans `preuves/accueil-source.html`, `updates-source.html`, `lecture-source.html` et `sitemap-reponse.html`.

Les artefacts de cet audit ne sont pas ajoutés à l'index Git. Aucune donnée d'authentification ni en-tête de cookie n'est conservé dans les preuves.
