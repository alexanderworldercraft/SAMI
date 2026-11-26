# Contrôle B local et production — 2 novembre 2026

**Résultat : lot B 8.7.2 conforme sur les contrôles réalisés ; aucune correction nécessaire.**

Local : master `77e7684ddb1e07f2c074f546a95464047464aa0b`, sans modification applicative. Version affichée sur le site : 8.7.2 ; la révision Git exacte déployée n'est pas exposée. Les builds public et local portent des hashes différents, sans anomalie fonctionnelle constatée.

## Distribution publique vérifiée

| Ressource | Original | gzip | Brotli |
|---|---:|---:|---:|
| JS principal | 2 184 288 octets | 570 070 | 497 811 |
| CSS principal | 234 904 octets | 29 857 | 26 158 |

Les trois représentations de chaque fichier répondent 200 avec le bon type MIME.
Après décompression, les octets et SHA-256 sont identiques à l'original de cette
même URL. `Cache-Control: public, max-age=31536000, immutable` et
`Vary: Origin, Accept-Encoding` sont présents, y compris sans compression.
HEAD répond 200 sans corps, et les requêtes conditionnelles par ETag répondent
304. Le JS principal transfère environ 77 % d'octets en moins avec Brotli.

HTML, connexion, récupération, statistiques, image à nom stable et erreurs ne
reçoivent pas le cache immutable. Les règles du lot A restent conformes sur les
cinq pages indexables contrôlées, les exclusions privées, le sitemap de cinq URL,
les redirections 301/308 et les erreurs 404. Les balises restent présentes après
navigation interne et retour arrière. Une lecture existante conserve son aperçu
social et redirige le visiteur anonyme vers la connexion après rendu.

## Navigateur et contrôle local

- Version publique 8.7.2 visible ; 35 affiches différées sur 38 images, aucun attribut alt manquant.
- Bannière principale `loading=eager`, `fetchpriority=high`.
- Mobile 390 × 844 : largeur du document 385, pas de débordement horizontal ; affiches visibles, ordre et texte conservés. Taille de fenêtre restaurée ensuite.
- Build local réel vérifié par injection Fastify : représentations Brotli fidèles aux originaux, cache limité aux assets, pages et exclusions conservées, 404 et sitemap conformes.
- Aucun contrôleur métier, compte réel, worker ou base de production utilisé par le contrôle local. Aucun fichier applicatif modifié et aucun patch publié pendant ce contrôle.

Preuves : [HTTP public](results.json), [HTTP local](local.json).
Le rendu et les attributs ont été observés directement dans le navigateur intégré.
Les suites du commit inchangé avaient déjà passé (86 tests ciblés) ; elles n'ont
pas été relancées sans modification de code.

Ces contrôles valident le déploiement technique et la réduction d'octets. Aucun
score Lighthouse, Core Web Vitals terrain, trafic ou positionnement Google n'est
établi ; aucune affirmation de gain de temps réel ou de classement n'est faite.
