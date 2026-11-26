# Contrôle du lot A après déploiement — 2 novembre 2026

**Résultat : lot A conforme sur le périmètre vérifié ; passage au lot B autorisé par la consigne de l’utilisateur.**

Local : master `1954b210b6d73d4423a57699910328836e6e4438`, version 8.7.1. Version visible sur le site : 8.7.1 ; l’identifiant Git exact du déploiement n’est pas exposé. Le hash JS public diffère du build local, ce qui est attendu avec des variables d’origine différentes et ne constitue pas une preuve de code différent.

- 29 réponses HTTPS publiques contrôlées : cinq pages indexables avec une seule canonique propre, titre/description et cartes sociales cohérents, et `index, follow` dès le HTTP.
- Les routes de compte, statistiques, administration et contenus protégés portent `noindex, nofollow` dans le HTML initial et l’en-tête.
- Une lecture existante conserve son aperçu social public ; après JavaScript, le visiteur anonyme rejoint la connexion. Aucun compte ni média protégé ouvert.
- Sitemap : 200 XML valide contenant exactement les cinq pages approuvées ; déclaration présente dans robots.txt.
- URL inconnue, identifiants invalides, lecture absente et asset manquant : 404. Erreurs de navigation sans canonique d’accueil et avec un contenu lisible sans JavaScript.
- Redirections : HTTP vers HTTPS en 301 ; /index.html vers / en 301 ; /updates/ en 308, paramètres conservés.
- DOM public vérifié sur les cinq pages, puis navigation interne et retour arrière : canoniques, titres et balises sociales conservés.
- Page 404 vérifiée visuellement à 390 × 844 : texte lisible, lien d’accueil et aucun débordement horizontal. Taille de fenêtre restaurée ensuite.
- Comparaison avec le vrai build local de master sur 14 routes et rendu de confidentialité : même politique, origines adaptées. APIs locales neutralisées et aperçus factices pour éviter toute utilisation de données métier.

Preuves : [HTTP public](summary.json), [HTTP local](local.json), observations de rendu ci-dessus. Les 191 tests et le build du commit de fusion avaient déjà passé avant publication ; aucun fichier applicatif de master n’a changé depuis. Aucun test de panne n’a été provoqué en production : le 503 reste couvert localement. Aucun accès Search Console, compte connecté ou mesure de positions ; ce contrôle valide le déploiement technique de A, pas l’indexation effective dans Google.

La compression, le cache des assets et les images relèvent du lot B. Aucun push, fusion ou déploiement de B n’est autorisé par ce contrôle seul.
