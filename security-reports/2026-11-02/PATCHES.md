# Propositions de correctifs — 2 novembre 2026

Aucun fichier applicatif du checkout principal n’a été modifié. Ces propositions ne mettent à jour aucun processus installé. Elles se rapportent au relevé `6efa87c1e3bc36516cbfc520ca0b83d107f866f6` avec six modifications locales conservées. Les deux diff passent `git apply --check` sur le checkout et dans une copie isolée ; ils ont été appliqués uniquement dans cette copie.

## 01 — Brotli Python

[01-python-brotli.patch](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/01-python-brotli.patch) ajoute `Brotli>=1.2.1,<2` aux requirements du doublage et, surtout, une installation ciblée dans le chemin réellement exécuté par `setupAiDubbing.mjs`, après les dépendances optionnelles et avant le téléchargement des modèles. Modifier seulement requirements.txt serait insuffisant : le script utilise principalement des arguments pip explicites.

La correction reste dans la branche 1.x, sans montée globale de Transformers/PyTorch/setuptools. Le patch ne déclenche aucune installation lors de l’audit. Il impose une version corrigée au prochain setup ; l’environnement déjà installé exige une maintenance explicite. Ne pas relancer aveuglément tout le setup sur une machine de production : il contient d’autres mises à jour.

Validation à effectuer dans un **clone de l’environnement**, avec le même Python 3.11, sans secrets ni réseau privé : relever `pip freeze`, installer seulement `Brotli>=1.2.1,<2`, exécuter `pip check`, vérifier `brotli.__version__`, `urllib3.response.brotli.__name__` et un aller-retour sur de minuscules données valides. Puis charger les modèles déjà locaux, exécuter les contrats Qwen/Chatterbox et une génération audio factice. Relever les empreintes/versions ; redémarrer le worker après promotion. Cette installation, ces contrôles de compatibilité et cette génération ne sont **pas réalisés** par cet audit.

Validation effectuée : syntaxe JS du script, application des diffs, détection de Brotli 1.2.0 par urllib3 dans l’environnement actuel et décodage de données valides hors réseau. Aucun payload malveillant, modèle ou artefact de voix privée utilisé. `Brotli` ne corrige pas `brotlicffi` s’il est installé ailleurs : relever chaque environnement ; la fiche amont prévoit alors `brotlicffi>=1.2.1.0`.

Retour arrière : garder l’ancien environnement arrêté et basculer par chemin de runtime, sans écraser le venv existant. Un retour vers Brotli vulnérable réouvre le risque ; conserver cet environnement hors accès à des réponses distantes jusqu’au rétablissement du correctif. Le retour du code seul ne doit pas rétrograder la bibliothèque corrigée.

## 02 — Sélection d’un Node corrigé

[02-node-runtime-selection.patch](/Users/patricktarroz/Documents/pro/dev/sami/security-reports/2026-11-02/02-node-runtime-selection.patch) ajoute `.nvmrc` sur **24.22.1**, renseigne `engines.node` du backend et relève le minimum du compagnon, avec les métadonnées racines correspondantes des deux lockfiles. Aucune dépendance npm n’est re-résolue. Le backend retient 24/26 ; le compagnon conserve aussi la ligne 22, corrigée à 22.23.4. La voie recommandée pour ce dépôt est de rester en Node 24 et d’appliquer son correctif de sécurité.

**`engines` seul est indicatif avec la configuration npm habituelle ; `.nvmrc` n’agit que si le gestionnaire de runtime le lit. Ce diff ne constitue pas le correctif du binaire Node.** Installer un Node 24 corrigé sur chaque hôte dans une fenêtre de maintenance puis contrôler le binaire réellement lancé par systemd/PM2/launcher/service Windows et les chemins Node de l’installateur Native Messaging. Une installation du terminal peut laisser un ancien chemin absolu dans les lanceurs. Ne pas promettre la compatibilité de Node 26 à partir de cette déclaration ; la valider séparément si ce choix est retenu.

Avant promotion, exécuter les tests backend, la récupération sur une base jetable, le build frontend et les tests du compagnon avec le nouveau binaire. Faire un import d’un média de test, une connexion Native Messaging et un téléchargement depuis un serveur contrôlé. Relever `process.version` depuis les processus réels et vérifier après redémarrage. Ni nouveau binaire ni build avec ce binaire n’ont été testés ici.

Retour arrière : conserver le runtime précédent pour diagnostic hors exposition, mais ne pas restaurer durablement un Node affecté recevant des réponses Brotli tierces. Préférer un runtime corrigé équivalent à une rétrogradation vulnérable. Le diff de sélection se retire avec son inverse, après contrôle des éventuelles modifications ultérieures.

## Autres actions concrètes

- **FFmpeg/FFprobe** : préparer un binaire corrigé de la même ligne 8.0 (l’amont liste les CVE concernées corrigées en 8.0.3), ou une ligne maintenue validée. Relever le vrai chemin de chaque principal, clone, pipeline IA et compagnon. Vérifier signature/empreinte de distribution, présence des codecs requis, import/transcodage/HLS/sous-titres et extrait vocal avec médias factices. Remplacer FFmpeg et FFprobe de façon cohérente puis redémarrer. Les versions déployées ne sont pas connues. Aucun faux diff de package npm ne peut mettre à jour ces binaires système.
- **Nodemailer** : les nouveaux DoS SMTP sont corrigés en 10.0.10 / 10.0.13 ; d’autres avis présents nécessitent au moins 10.1.4. La version 7.0.12 requiert une montée majeure ou un backport maintenu. Aucun saut majeur automatique n’est livré : préparer une branche de compatibilité, relire les changements 8/9/10, tester SMTP implicite TLS et STARTTLS avec serveur factice, erreurs, format des destinataires et fermeture des transports. Ne pas injecter d’options de message arbitraires. Si le service SMTP est compromis, la mise à jour reste requise malgré TLS.
- **IA** : conserver le suivi du 26 octobre pour urllib3/Requests/Transformers/PyTorch/setuptools ; travailler en environnements séparés. Ne pas supprimer les plafonds de compatibilité sans tests des modèles.

## Vérifié pendant cet audit

192 tests backend réussis dont 19 sur MySQL jetable sans réseau ; 9 tests UI réussis. Le MySQL de test est arrêté. Les avertissements React `act` et les actions de journal non initialisées dans la base factice sont consignés. Pas de suite complète, de build, de migration de la base SAMI ni de test authentifié en production. Aucun patch n’a été appliqué au checkout principal ou au site distant.
