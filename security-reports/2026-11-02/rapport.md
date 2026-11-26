# SAMI — Audit de sécurité du 2 novembre 2026

**Action prioritaire : mettre à jour les runtimes qui décodent Brotli.** Node local est toujours en **24.11.1** ; le compagnon décode automatiquement les réponses Brotli d’un média tiers. La même CVE touche **Brotli Python 1.2.0**, installé dans le venv de doublage. **CVE-2026-111497 a été ajoutée au catalogue CISA KEV le 27 octobre**, après le premier audit. Une exploitation de SAMI n’a pas été tentée ni démontrée.

Les correctifs de sessions/récupération/IP/Socket.IO/Busboy/Fastify du 26 octobre sont confirmés **dans le code local**, avec tests ciblés réussis. Leur déploiement, les migrations et les versions des processus de production ne sont pas établis par les lectures publiques. Deux propositions de patch sont prêtes, sans modification applicative du checkout principal.

## Périmètre et état du dépôt

- Révision : `6efa87c1e3bc36516cbfc520ca0b83d107f866f6` ; branche `codex/experiment-voix-naturelle-fidele`.
- Comparaison : [rapport du 26 octobre](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-10-26/rapport.md), révision `125fad2cd819fb147ad97a801dbfc99188942fbb` ; correctifs regroupés dans `00cf2a7d`, suivis des abonnements factices, du lecteur et des modes vocaux.
- Six fichiers déjà modifiés : documentation des voix, CRUD vocal, deux tests backend, page VoiceLibrary et son test. Ils ont été lus, copiés et conservés. Aucune instruction AGENTS.md applicable n’a été trouvée dans les ancêtres ni les sources parcourues.
- Seul le dossier `security-reports/2026-11-02/` est ajouté par l’audit ; il reste non suivi par Git. Le rapport précédent est déjà suivi dans l’historique examiné. Aucun ajout à l’index, commit, push, PR, application de patch au checkout ou déploiement.

Lecture ciblée des changements depuis le dernier audit : récupération/session, Premium, modes vocaux, bibliothèque/permissions audio et confiance worker. Contrôles complémentaires des gardes des fichiers statiques, médias, requêtes paramétrées et lanceurs de commandes. Le contrôle est progressif et incomplet : il n’atteste pas l’ensemble du dépôt ou de l’infrastructure.

## Inventaire réellement relevé

| Composant | Déclaré | Résolu / installé localement | Production |
| --- | --- | --- | --- |
| Node / npm | README vise Node 24 corrigé | 24.11.1 / 11.6.2 | inconnus |
| Fastify | ^5.12.5 | 5.12.7 / 5.12.7 | inconnue |
| Multipart / Busboy | ^9.0.1 / override 3.2.2 | 9.4.0 / 3.2.2 | inconnus |
| Static | ^8.0.3 | 8.3.0 + 9.0.0 via Swagger UI | inconnus |
| Prisma client / MySQL | ^6.11.1 ; fournisseur mysql | Prisma 6.19.2 ; mysql2 3.16.1 | versions serveur/migrations inconnues |
| Socket.IO / JWT / bcrypt | ^4.8.1 / ^9.0.2 / ^5.1.1 | 4.8.3 / 9.0.3 / 5.1.1 | inconnus |
| Nodemailer | ^7.0.10 | 7.0.12 | inconnue |
| React / Router / Axios / Hls.js | ^18.3.1 / ^7.0.1 / ^1.7.8 / ^1.5.17 | 18.3.1 / 7.13.1 / 1.13.6 / 1.6.15 | bundle exact non relevé |
| Extension / compagnon | 0.1.4 / Node >=22 | sources `extension/` ; fast-xml-parser 5.11.1, googlevideo 4.1.1 | installations navigateurs inconnues |
| FFmpeg / FFprobe | chemins configurables | binaires du terminal 8.0.1 ; décodeur MagicYUV présent | inconnus |
| Python | scripts et requirements | trois venv 3.11.14, sous-titres 3.9.6 ; système 3.9.6 | inconnus |
| IA principale | Transformers <5, setuptools <81 ; installations scriptées | Torch 2.6.0, Transformers 4.57.3, Qwen-TTS 0.1.1, Brotli 1.2.0 | inconnus |
| Autres venv IA | scripts dédiés | Torch 2.8.0/2.14.0, Transformers 4.57.6, urllib3 2.6.3/2.7.0 | inconnus |

La version produit frontend demeure 8.7.0 ; backend 1.0.0 est une version de package distincte. Les sources actuelles utilisent `extension/`, sans répertoire `extension_2` relevé : le périmètre suit les fichiers réels. Inventaire complet des dépendances npm directes/transitives, distinctions déclaré/résolu/installé et métadonnées des quatre venv : [inventory.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/inventory.json), [python-inventory.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/python-inventory.json), [python-runtimes.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/python-runtimes.json). Une version présente sur ce Mac ne prouve pas celle d’un worker distant.

## Suivi des constats du 26 octobre

| Identifiant stable | Niveau historique | État au 2 novembre / preuve actuelle |
| --- | --- | --- |
| SAMI-AUTH-001 | élevé | Corrigé localement : compte actif, session persistée et AuthVersion contrôlés ; userSessionService.js:39, userController.js:503, authz.js. Production non vérifiée. |
| SAMI-AUTH-002 | élevé | Corrigé localement : jeton email aléatoire haché, délai 15 min, consommation atomique avant remplacement ; passwordRecoveryService.js:49 et :81. SMTP simulé et concurrence testés. |
| SAMI-AUTH-003 | modéré | Corrigé localement : logout de la session courante, invalidation versionnée des sessions/médias/extension à la récupération et au changement ; userSessionService.js:74, userController.js:616, mediaAuthMiddleware.js:14. |
| SAMI-API-001 | modéré | Corrigé localement : getClientIp utilise request.ip ; confiance par défaut limitée au loopback et configurable ; logController.js:48, createServer.js:241. Deux tests de chaînes de proxies passent. Configuration nginx réelle inconnue. |
| SAMI-API-002 | modéré | Corrigé localement : authentification Admin avant abonnement, revalidation 15 s et déconnexion sur révocation ; socketAuthMiddleware.js:5, socketSessionSecurity.js:5. Refus anonyme et coupure réelle sur loopback testés. |
| SAMI-DEP-001 | élevé | Versions corrigées localement : Busboy 3.2.2, plus d’alerte npm Busboy. Aucun test DoS exécuté. |
| SAMI-DEP-002 | modéré | Avis Fastify cités au précédent audit corrigés par 5.12.7 ; autres alertes de la chaîne restent au backlog. Aucun constat de contournement Fastify distant. |
| SAMI-RUNTIME-001 | élevé | **Persistant et aggravé par KEV** ; nouvelle qualification du compagnon et du Brotli Python, détail ci-dessous. |
| SAMI-AI-001 | modéré | Persistant ; versions correspondantes toujours présentes. Inventaire élargi à d’autres paquets, notamment Pillow ; fonctions vulnérables non démontrées. |
| SAMI-BILLING-001 | modéré conditionnel | Requalifié selon la simulation désormais explicitement documentée ; ce n’est pas une correction d’encaissement. Voir ci-dessous. |

Les scénarios initiaux des constats corrigés sont conservés dans le rapport précédent. Confiance élevée sur ces corrections de code et tests, **aucune clôture en production**. La migration `20261026120000_secure_password_recovery` existe ; cet audit a chargé le schéma courant dans une base jetable et n’a pas rejoué la migration d’un serveur SAMI ni consulté son historique de migrations.

## SAMI-RUNTIME-001 — Brotli : exploitation connue, Node et Python locaux affectés

**Élevé, P1 immédiate ; confiance élevée sur versions et chemin du compagnon, conditionnelle sur l’exposition distante.** CVSS du CNA Google pour CVE-2026-111497 : **9,2 v4.0**, distinct de l’appréciation « high » de Node et du niveau applicatif retenu ici. Le registre CVE a été publié le **22 octobre**, modifié le **30 octobre** ; KEV l’a ajouté le **27 octobre** (catalogue récupéré version 2026.10.30). Cela ne prouve aucune compromission de SAMI.

Preuves locales : Node 24.11.1 embarque Brotli 1.1.0 ; [network.mjs:36](/Users/patricktarroz/Documents/pro/dev/sami/extension/companion/src/network.mjs:36) utilise fetch pour les réponses des serveurs médias et transmet le corps à la chaîne d’import. Une réponse **valide et factice** `Content-Encoding: br` a été automatiquement décodée sur loopback : [brotli-node-proof.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/brotli-node-proof.json). Le paquet Python Brotli 1.2.0 est sélectionné par urllib3 dans le venv de doublage : [brotli-python-proof.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/brotli-python-proof.json), `_get_decoder` dans urllib3/response.py. Les sorties ne contiennent que données synthétiques et versions.

Scénario justifié : un utilisateur lance l’import d’un média depuis un serveur contrôlé/compromis qui renvoie un flux Brotli malformé ; le décodage s’effectue dans le processus Node du compagnon. L’avis annonce corruption mémoire, fuite, crash ou exécution de code. **Aucun flux malformé ni exécution de code n’a été utilisé.** La fonction de décodage est atteinte avec données saines ; le résultat d’une exploitation reste non testé. Le backend effectue surtout des appels fetch vers les principaux/workers configurés : on ne transpose pas automatiquement le scénario du compagnon à une route anonyme Fastify.

Pour Python, le chemin est conditionnel à des réponses HTTP Brotli tierces lors d’un téléchargement/setup ou d’un usage réseau de l’environnement. Le lancement des traitements de doublage force HF_HUB_OFFLINE et TRANSFORMERS_OFFLINE dans commandRunner.js:58 ; cela réduit l’exposition pendant le traitement et ne corrige pas la bibliothèque installée.

Correctifs : **Node 24.22.1 au minimum dans la ligne 24**, ou 22.23.4 / 26.12.1 dans leurs lignes respectives ; Brotli Python **1.2.1**, brotlicffi **1.2.1.0** si utilisé. Mettre à jour les vrais exécutables et redémarrer les principaux, workers et compagnons concernés. Deux propositions : [PATCHES.md](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/PATCHES.md). Les pins de version ne remplacent pas la mise à jour d’un binaire.

Sources : [Node, correctifs du 21 octobre](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases), [publication Brotli 1.2.1](https://github.com/google/brotli/releases/tag/v1.2.1), [GHSA-9v8h-qqgm-4m35](https://github.com/advisories/GHSA-9v8h-qqgm-4m35), [CISA KEV](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json). Relevés : [runtime-cve-records.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/runtime-cve-records.json), [python-brotli-osv.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/python-brotli-osv.json), [kev.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/kev.json). Les autres correctifs DNS/TLS Node déjà signalés demeurent ouverts tant que le runtime n’est pas remplacé.

## SAMI-MEDIA-001 — FFmpeg local : correctifs de sécurité manquants

**Nouveau constat qualifié par cet audit, avis antérieurs à cette semaine. Modéré, P2 ; confiance élevée pour version et codec, exploitabilité précise non testée.** FFmpeg/FFprobe du terminal : 8.0.1. Le décodeur MagicYUV est disponible. L’amont liste en **8.0.3** les corrections de **CVE-2026-8461** et **CVE-2026-30999** ; la fiche CNA de 8461 cite la correction 8.1.2 de sa ligne, sans détailler le backport 8.0.3 du tableau FFmpeg. On ne déduit donc pas que tous les 8.0.x restent vulnérables à partir de la seule plage CNA.

CVE-2026-8461 : publication **18 juin**, mise à jour **23 juillet**, CVSS CNA **8,8 v3.1** ; écriture hors limites du décodeur MagicYUV. CVE-2026-30999 : publication/mise à jour **13 avril**, dépassement de tampon av_bprint_finalize signalé sur 8.0.1, sans score CNA dans le relevé. Le site FFmpeg mentionne aussi CVE-2025-67306 corrigée en 8.0.2, mais l’API CVE a renvoyé 404 : ce dernier signal n’est pas utilisé seul pour conclure.

Chemin : [videoTranscodingService.js:197](/Users/patricktarroz/Documents/pro/dev/sami/backend/services/video/videoTranscodingService.js:197) appelle ffprobe puis les transcodages décodent les médias ; les imports sont derrière l’authentification et ensureAdmin ([videoUploadController.js:47](/Users/patricktarroz/Documents/pro/dev/sami/backend/controllers/videoUploadController.js:47)). Un administrateur important une vidéo tierce piégée pourrait exposer le processus d’encodage aux défauts du décodeur. Les restrictions de format/protocole de la bibliothèque vocale réduisent certaines entrées ; elles ne constituent pas un correctif de corruption mémoire de codec. Aucun fichier malformé n’a été créé ou traité.

Impact conditionnel : indisponibilité, éventuellement compromission du processus selon le défaut. Pas de preuve de codec/version FFmpeg en production ni de chargement d’un codec hostile dans SAMI. Mettre à jour la ligne 8.0 en préproduction avec FFmpeg et FFprobe cohérents, isoler les processus avec droits minimaux et valider les médias factices. Voir la procédure de [PATCHES.md](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/PATCHES.md).

Sources : [tableau de sécurité FFmpeg](https://ffmpeg.org/security.html), [CVE-2026-8461](https://www.cve.org/CVERecord?id=CVE-2026-8461), [CVE-2026-30999](https://www.cve.org/CVERecord?id=CVE-2026-30999). La page FFmpeg est enregistrée localement ; l’outil Web avait expiré mais sa récupération HTTP directe a réussi.

## SAMI-DEP-003 — Nouveaux avis Nodemailer, exposition SMTP conditionnelle

**Modéré, P2 ; confiance élevée sur version et utilisation, préconditions d’attaque non confirmées.** Nodemailer 7.0.12 est appelé par [mailService.js:38](/Users/patricktarroz/Documents/pro/dev/sami/backend/services/mailService.js:38) ; l’hôte SMTP est fixé par configuration, sans choix d’hôte par un visiteur. Port 465 utilise TLS implicite ; les autres ports imposent STARTTLS, avec une phase initiale SMTP avant sa négociation. Les ports/configurations déployés ne sont pas connus.

Trois GHSA publiés le **27 octobre** et ajoutés depuis le relevé précédent :

| Avis | Plage / correctif | Score de la source / mise à jour |
| --- | --- | --- |
| [GHSA-4ffr-jq9g-5ffx](https://github.com/advisories/GHSA-4ffr-jq9g-5ffx) | >=3.0.0 <=10.0.12 ; corrigé 10.0.13 | 5,9 ; 27/10 15:04:41Z |
| [GHSA-4g23-2xm8-66gc](https://github.com/advisories/GHSA-4g23-2xm8-66gc) | >=3.0.0 <=10.0.9 ; corrigé 10.0.10 | 5,9 ; 27/10 15:04:35Z |
| [GHSA-g73g-hqqh-jr95](https://github.com/advisories/GHSA-g73g-hqqh-jr95) | >=3.0.0 <=10.0.12 ; corrigé 10.0.13 | 5,3 ; 27/10 15:04:36Z |

Les deux premiers concernent le traitement des réponses SMTP et la détection AUTH. Pour le parseur de réponses (GHSA-4g23), les données du dialogue initial précèdent STARTTLS : une interception de cette phase est une précondition possible. En revanche, la lecture du Nodemailer **7.0.12 réellement installé** montre que `requireTLS` retourne vers STARTTLS **avant la détection AUTH**, tant que le canal n’est pas sécurisé (smtp-connection/index.js:1335). Un essai de classe hors réseau avec une réponse normale le confirme dans [smtp-benign-proof.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/smtp-benign-proof.json). Pour GHSA-4ffr, le scénario applicable à SAMI exige donc un serveur SMTP malveillant/compromis derrière la connexion TLS validée ; un simple MITM pré-STARTTLS n’est pas établi sur ce sink. Aucun serveur malveillant ni charge DoS n’a été lancé. Les timeouts ne corrigent pas le calcul synchrone du parseur une fois atteint. Le troisième concerne l’interprétation des adresses ; le service de récupération transmet une adresse issue de la base, nettoyée et limitée à 100 caractères dans ce parcours. Aucune prise de compte SAMI par cette ambiguïté n’est établie.

Préparer une montée compatible ou un backport maintenu. D’autres avis plus anciens du même paquet exigent 10.1.4 : ne pas annoncer qu’un simple 10.0.13 règle tout le stock. Aucun saut majeur forcé de 7 vers 10 n’est proposé sans tests SMTP et lecture des ruptures. Les sources, dates exactes et plages figurent dans [advisories.md](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/advisories.md).

## SAMI-AI-001 — Stock IA persistant et couverture élargie

**Modéré, P2 ; confiance élevée sur versions, faible à moyenne sur atteignabilité.** Les correspondances antérieures de Transformers 4.57.x, Torch 2.6.0/2.8.0, urllib3 2.6.3/2.7.0, Requests 2.32.5 et setuptools 58.0.4/80.10.2 restent présentes dans les environnements concernés. Préconditions : réponses HTTP tierces, modèles/checkpoints non fiables, fonctions d’entraînement/conversion/installation spécifiques. Les impacts amont varient du DoS à l’exécution de code ; aucune exploitation de ces fonctions dans SAMI n’est confirmée. La traduction emploie local_files_only ; aucune activation explicite trust_remote_code=True trouvée dans les scripts parcourus.

La veille élargit l’inventaire à Pillow 12.3.0 et d’autres paquets ; de nombreuses fiches publiées les 20–22 octobre ont été modifiées les 26–29 octobre. Aucun chemin utilisateur SAMI vers leurs fonctions PDF/TIFF/vision vulnérables n’est établi. Ces fiches sont un backlog à qualifier, pas de nouveaux constats de prise de contrôle. Les limites Transformers<5 et setuptools<81 empêchent d’appliquer aveuglément certains seuils amont. Références exactes, scores disponibles, dates et corrections : [annexe de veille](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/advisories.md), qui reprend notamment les GHSA déjà suivis ; données brutes conservées.

Priorité : corriger d’abord le Brotli du runtime sans double-compter sa CVE dans ce constat ; construire ensuite des environnements IA compatibles isolés. Python sous-titres 3.9.6 reste une branche en fin de support, déjà signalée : prévoir sa migration avec les contrats audio/transcription. Les modèles/venv en production restent non inspectés.

## Premium et nouveaux chemins de code

`SAMI-BILLING-001` : la garde interdisant la simulation en production a été remplacée, après le correctif 8.7, par un réglage persistant actif par défaut. [premiumSubscriptionService.js:13](/Users/patricktarroz/Documents/pro/dev/sami/backend/services/payment/premiumSubscriptionService.js:13), [docs/premium-subscriptions.md:3](/Users/patricktarroz/Documents/pro/dev/sami/docs/premium-subscriptions.md:3) documentent explicitement des abonnements **factices sans prélèvement**. Les tests courants vérifient ce comportement en NODE_ENV=production. Il ne s’agit donc pas d’une régression de sécurité déduite contre ce contrat produit, ni d’une solution à un besoin futur de paiement réel.

Un compte ordinaire peut obtenir sa formule simulée lorsque le réglage est actif ; le risque financier du premier audit redevient applicable si le produit doit encaisser réellement. La désactivation bloque les changements payants et renouvellements, tout en préservant la résiliation et les droits acquis. Le toggle d’écriture vérifie SuperAdmin ; les identités de checkout proviennent de la session ; les signatures, l’idempotence et les transactions sont conservées. Ne pas brancher un encaissement réel sur ces confirmations factices. Aucune requête de souscription ou paiement n’a été envoyée en production.

Voix/modes : les mutations restent Admin ; les utilisateurs lisent uniquement des audios publics READY. Les preuves d’autorisation restent réservées à l’administration dans la sérialisation. Les résultats workers vérifient bail, empreinte, mode et watermark ; la signature de corps et le nonce partagé sont vérifiés avant les routes internes. Les chemins de sortie du worker vocal sont comparés après realpath et refusent les symlinks. Aucune nouvelle faiblesse démontrée dans les changements de métadonnées ou de mode étudiés ; cela ne couvre pas tous les modèles, autres OS ou compagnons réellement installés.

## Veille des dépendances

Trois `npm audit --package-lock-only --json --ignore-scripts`, sans installation ni audit fix. Les noms/versions publics seulement ont été envoyés aux registres ; aucun code, secret ou fichier de configuration privé n’a été transmis. L’inventaire local reste local.

| Projet | 26 octobre | 2 novembre | Répartition actuelle critique / élevé / modéré / faible |
| --- | --- | --- | --- |
| Backend | 60 paquets signalés | 56 | 4 / 34 / 17 / 1 |
| Frontend | 65 | 109 | 3 / 35 / 59 / 12 |
| Compagnon | 0 | 0 | 0 / 0 / 0 / 0 |

Ce sont des **entrées de paquets signalés**, comprenant chaînes transitives et outillage de développement. Les différences comprennent les suppressions/corrections livrées et les nouvelles métavulnérabilités du registre ; elles ne mesurent pas des failles de production. Les instantanés ajoutent **18 avis uniques** : 17 publiés à partir du 27 octobre, un avis deepmerge antérieur modifié le 27. Les alertes Forge remontent de webpack-dev-server/selfsigned et ne prouvent pas un usage de sa pile TLS dans SAMI en production. Les usages serveur des avis Axios/React Router ne sont pas déduits d’une dépendance de SPA. Glob/minimatch supposent des motifs ou parcours contrôlés ; aucune route publique correspondante n’est établie.

Les avis static/MySQL/Vitest et d’autres paquets déjà présents restent au backlog qualifié du rapport précédent ; Next inutilisé a été retiré. La garde globale de canonicalisation des chemins et les tests de fichiers publics restent en place ; ne pas clôturer pour autant tous les avis `@fastify/static`. Le serveur de test Vitest exposé n’est pas une fonctionnalité de l’application de production. La consultation paginée GitHub des mises à jour est terminée : 117 avis distincts sur la période, 21 en correspondance avec les 263 avis uniques signalés par les instantanés npm actuels. Outre les 18 nouveaux signaux, trois avis déjà suivis sont mis à jour : Vite/CVE-2026-53571 (27/10), SVGO/CVE-2026-84370 (26/10) et postcss-selector-parser/CVE-2026-104844 (26/10). Ils concernent ici les outils de développement/compilation ; aucun service public correspondant n’est établi. Dates, plages et correctifs : [advisories.md](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/advisories.md), [updated-npm-advisories.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/updated-npm-advisories.json).

## Production : quatre lectures publiques ordinaires

Sur le seul domaine autorisé, sans identité ni modification de données :

| Lecture | Observation |
| --- | --- |
| GET HTTPS / | 200, HTTP/2, vérification du certificat curl réussie (`ssl_verify_result=0`) |
| HEAD HTTP / | 301 vers HTTPS du même domaine |
| GET /api/users/me | 401 sans identité |
| HEAD /documentation/ | 200 |

HSTS 15552000 avec includeSubDomains, nosniff, DENY, no-referrer et Permissions-Policy restent présents. Aucun Set-Cookie observé sur ces lectures ; les cookies de connexion ne sont pas validés à distance. CSP absente de la racine : mesure de durcissement à préparer, pas preuve d’une XSS. Le bandeau nginx/1.24.0 Ubuntu ne révèle pas les backports installés. Pas d’énumération exhaustive des protocoles/chiffres TLS ni d’accès authentifié. [production-checks.json](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/production-checks.json) et `*.headers.txt` portent les horodatages UTC bruts. La réponse 401 ne prouve pas que les nouvelles sessions/règles sont déployées.

## Validation, outils et limites

Git/rg, Node 24.11.1/npm 11.6.2, Python 3.9.6 pour les scripts d’inventaire, interpréteurs IA relevés séparément, curl, FFmpeg/FFprobe 8.0.1 et Vitest 2.1.9. GitHub Security Advisories/OSV, CNA CVE et CISA ont servi à la veille ; certaines lectures Web NVD/CISA/FFmpeg ont échoué, puis les preuves utiles ont été obtenues par les API publiques ou HTTP direct. Ne pas interpréter le 404 du registre sur CVE-2025-67306 comme son inexistence.

Une copie de sources contrôlées a été créée sous /private/tmp, sans .env, fichiers privés ni connexion à la base SAMI. Les dépendances déjà installées ont été utilisées. Les empreintes des sources relevées au moment de l’isolation sont comparées au checkout à la fin. La seule base utilisée est un MySQL neuf sans écoute TCP, schéma courant, comptes factices et SMTP simulé, arrêté après tests. Aucun modèle vocal privé n’a été chargé.

- **192 tests backend passent** : 116 ciblés, 74 récupération/extension/signatures dont 19 sur MySQL, 2 de confiance proxy.
- **9 tests UI passent** : confirmation email, changement obligatoire avec deux champs et porte d’accès. Avertissements React act/dépréciation consignés ; aucune défaillance.
- La première tentative confinée a échoué uniquement sur un `listen EPERM` loopback ; relance autorisée réussie. Les logs de base jetable indiquent une action de journal non initialisée dans les fixtures, sans échec de test.
- Deux patchs passent `git apply --check` sur le checkout et dans la copie ; syntaxe du setup JS valide. Aucune installation de dépendance, remplacement de runtime, validation de compatibilité Brotli 1.2.1 ou build avec un nouveau Node n’a été réalisé.
- `git diff --check` réussit. Pas de suite complète, de build, de benchmark, de déploiement ou de migration de production. Pas d’audit des secrets/configuration privée, firewall, comptes, logs, bases et versions déployées.

La lecture ciblée ne démontre aucune nouvelle injection SQL/commandes, XSS, CSRF, SSRF ou traversée exploitable. Les raw SQL parcourus sont paramétrés et les lanceurs examinés passent des arguments séparés ; les signatures/nonces internes ont des tests. Ce résultat limité n’est pas une absence de vulnérabilité. Les restrictions de protocoles et les tests de manifests factices du précédent passage ne justifient toujours pas d’affirmer une SSRF FFprobe reproduite.

## Artefacts et suite

[Guide des propositions et validation/retour arrière](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/PATCHES.md), [patch Brotli](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/01-python-brotli.patch), [patch de sélection Node](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/02-node-runtime-selection.patch), [veille détaillée](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/advisories.md), [état de suivi](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/state.json). Les journaux sont `tests-targeted.txt`, `tests-mysql.txt`, `tests-ip.txt` et `tests-ui.txt`. Les preuves de décodage sain ne sont pas des tests d’exploitation.

L’action requise est la préparation puis validation des mises à jour de runtime, avec relevé des vrais processus et migrations par l’exploitant. Les constats corrigés restent ouverts pour la vérification de déploiement ; aucune correction distante n’est annoncée. Aucun contrôle bloqué, version inconnue ou absence de nouveau constat ne vaut attestation de sécurité.
