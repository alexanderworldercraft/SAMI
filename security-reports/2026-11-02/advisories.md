# Veille du 2 novembre 2026

Comparaison au relevé du 26 octobre. Les dates ci-dessous viennent de GitHub/OSV/CNA ; la date de détection dans SAMI est distincte de la publication. Les plages affectées ne prouvent pas une exploitation dans SAMI.

## Avis npm ajoutés au résultat du registre

| Avis et CVE | Publication / mise à jour UTC | Paquet, plage affectée → première correction | Qualification SAMI |
| --- | --- | --- | --- |
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) CVE-2026-118773 | 2026-10-30T23:09:11Z / 2026-10-30T23:09:15Z | glob >= 9.0.0, <= 14.0.1 → 14.0.2 | Transitif static 11.1.0/13.0.0 ; usage AbortSignal avec motif hostile non établi. |
| [GHSA-4487-j8r4-4g2f](https://github.com/advisories/GHSA-4487-j8r4-4g2f) CVE-2026-118780 | 2026-10-30T23:02:14Z / 2026-10-30T23:02:15Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-4642-5mcj-2rqw](https://github.com/advisories/GHSA-4642-5mcj-2rqw) CVE-2026-118775 | 2026-10-30T23:02:40Z / 2026-10-30T23:02:44Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-4ffr-jq9g-5ffx](https://github.com/advisories/GHSA-4ffr-jq9g-5ffx) sans CVE attribué | 2026-10-27T15:04:39Z / 2026-10-27T15:04:41Z | nodemailer >= 3.0.0, <= 10.0.12 → 10.0.13 | SAMI-DEP-003 : SMTP réel, préconditions à confirmer ; destinataire limité en récupération. |
| [GHSA-4g23-2xm8-66gc](https://github.com/advisories/GHSA-4g23-2xm8-66gc) sans CVE attribué | 2026-10-27T15:04:33Z / 2026-10-27T15:04:35Z | nodemailer >= 3.0.0, <= 10.0.9 → 10.0.10 | SAMI-DEP-003 : SMTP réel, préconditions à confirmer ; destinataire limité en récupération. |
| [GHSA-525v-9gp9-w22h](https://github.com/advisories/GHSA-525v-9gp9-w22h) CVE-2026-118778 | 2026-10-30T23:02:30Z / 2026-10-30T23:02:34Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-5cwg-6vw7-rj6p](https://github.com/advisories/GHSA-5cwg-6vw7-rj6p) CVE-2026-119186 | 2026-10-30T23:02:09Z / 2026-10-30T23:02:10Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-5x38-2vff-x55p](https://github.com/advisories/GHSA-5x38-2vff-x55p) CVE-2026-119190 | 2026-10-30T23:01:46Z / 2026-10-30T23:01:48Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) CVE-2026-110816 | 2026-10-27T16:10:55Z / 2026-10-29T02:22:33Z | qs >= 6.7.0, <= 6.16.0 → 6.16.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-6wvx-3r32-xmcg](https://github.com/advisories/GHSA-6wvx-3r32-xmcg) CVE-2026-118777 | 2026-10-30T23:02:35Z / 2026-10-30T23:02:39Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-7wch-p9px-956x](https://github.com/advisories/GHSA-7wch-p9px-956x) CVE-2026-118779 | 2026-10-30T23:02:25Z / 2026-10-30T23:02:29Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-8hrf-8g6f-7xwp](https://github.com/advisories/GHSA-8hrf-8g6f-7xwp) CVE-2026-119188 | 2026-10-30T23:02:00Z / 2026-10-30T23:02:04Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) CVE-2026-118764 | 2026-10-30T23:09:55Z / 2026-10-30T23:09:56Z | minimatch < 11.0.1 → 11.0.1 | Transitif ; motif arbitraire contrôlé par un visiteur non établi. |
| [GHSA-g73g-hqqh-jr95](https://github.com/advisories/GHSA-g73g-hqqh-jr95) sans CVE attribué | 2026-10-27T15:04:36Z / 2026-10-27T15:04:36Z | nodemailer >= 3.0.0, <= 10.0.12 → 10.0.13 | SAMI-DEP-003 : SMTP réel, préconditions à confirmer ; destinataire limité en récupération. |
| [GHSA-gcqx-w48m-w2h4](https://github.com/advisories/GHSA-gcqx-w48m-w2h4) CVE-2026-93753 | 2026-09-18T18:31:44Z / 2026-10-27T21:34:58Z | deepmerge >= 4.2.0, <= 4.3.1 → None | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-h6cr-wjv9-3cpp](https://github.com/advisories/GHSA-h6cr-wjv9-3cpp) CVE-2026-118781 | 2026-10-30T23:02:20Z / 2026-10-30T23:02:24Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-hqq3-7jhf-c5jx](https://github.com/advisories/GHSA-hqq3-7jhf-c5jx) CVE-2026-119187 | 2026-10-30T23:01:54Z / 2026-10-30T23:01:54Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |
| [GHSA-jc66-7q78-782g](https://github.com/advisories/GHSA-jc66-7q78-782g) CVE-2026-118782 | 2026-10-30T23:02:05Z / 2026-10-30T23:02:09Z | node-forge <= 1.4.0 → 1.4.1 | Outillage de développement/compilation ; aucun chemin public de production établi. |

Les versions locales exactes et les chaînes transitives figurent dans inventory.json. Node-forge 1.3.3 est amené par selfsigned/webpack-dev-server ; son code TLS serveur de développement ne doit pas être assimilé au navigateur ni au backend Fastify. Deepmerge 4.3.1 est dans la chaîne frontend : avis déjà publié en septembre, modifié le 27 octobre. Npm signale des métavulnérabilités ; la croissance des paquets signalés n’est pas un décompte de failles exploitables.

## Python : inventaire élargi et correspondances OSV

32 couples paquet/version interrogés, plus Brotli 1.2.0 séparément. 133 identifiants de fiches, regroupés en 93 ensembles par alias. Il s’agit de correspondances de versions sur les paquets sélectionnés, pas de 93 attaques démontrées. Les métadonnées complètes, plages et scores se trouvent dans python-advisory-details.json et python-brotli-osv.json. Pillow et d’autres paquets supplémentaires sont examinés pour la première fois : ne pas présenter tout ce stock comme publié cette semaine.

| Fiche de référence / alias CVE | Publication / modification | Plages de correction annoncées |
| --- | --- | --- |
| [GHSA-22hg-r758-rrw9](https://osv.dev/vulnerability/GHSA-22hg-r758-rrw9) CVE-2026-112390 | 2026-10-21T20:39:49Z / 2026-10-26T08:56:03.565713059Z | pillow → 13.0.0 |
| [GHSA-24rc-8hj2-v98c](https://osv.dev/vulnerability/GHSA-24rc-8hj2-v98c) CVE-2026-96638 | 2026-10-22T15:59:35Z / 2026-10-29T10:55:36.262902070Z | pillow → 13.0.0 |
| [GHSA-254f-3936-288h](https://osv.dev/vulnerability/GHSA-254f-3936-288h) CVE-2026-112391 | 2026-10-21T21:11:07Z / 2026-10-26T08:56:17.690706279Z | pillow → 13.0.0 |
| [GHSA-27h8-gf7j-v5hc](https://osv.dev/vulnerability/GHSA-27h8-gf7j-v5hc) CVE-2026-112392 | 2026-10-21T20:32:37Z / 2026-10-27T11:10:35.409737764Z | pillow → 13.0.0 |
| [GHSA-29pf-2h5f-8g72](https://osv.dev/vulnerability/GHSA-29pf-2h5f-8g72) CVE-2026-4372 | 2026-05-26T13:30:33Z / 2026-09-10T03:50:45.254378086Z | transformers → 5.3.0 |
| [GHSA-2g87-pp6c-29x5](https://osv.dev/vulnerability/GHSA-2g87-pp6c-29x5)  | 2026-10-19T17:07:23Z / 2026-10-19T17:15:04.113194208Z | aiohttp → 3.14.4 |
| [GHSA-332p-7hrc-92wf](https://osv.dev/vulnerability/GHSA-332p-7hrc-92wf) CVE-2026-112393 | 2026-10-21T21:28:09Z / 2026-10-26T08:56:07.886625845Z | pillow → 13.0.0 |
| [GHSA-3749-ghw9-m3mg](https://osv.dev/vulnerability/GHSA-3749-ghw9-m3mg) CVE-2025-2953 | 2025-03-30T18:30:24Z / 2026-09-10T03:50:22.781448235Z | torch → 2.7.1-rc1 |
| [GHSA-3j72-p6qg-6xp7](https://osv.dev/vulnerability/GHSA-3j72-p6qg-6xp7) CVE-2026-96642 | 2026-10-22T16:01:46Z / 2026-10-29T10:55:45.826300321Z | pillow → 13.0.0 |
| [GHSA-4558-3h8r-v8xp](https://osv.dev/vulnerability/GHSA-4558-3h8r-v8xp) CVE-2026-112394 | 2026-10-21T20:00:32Z / 2026-10-27T11:10:34.006455299Z | pillow → 13.0.0 |
| [GHSA-462x-pgg6-55fp](https://osv.dev/vulnerability/GHSA-462x-pgg6-55fp) CVE-2026-112395 | 2026-10-20T20:49:26Z / 2026-10-26T08:56:01.770928143Z | pillow → 13.0.0 |
| [GHSA-494j-54xm-rwp3](https://osv.dev/vulnerability/GHSA-494j-54xm-rwp3) CVE-2026-111063 | 2026-10-19T17:07:47Z / 2026-10-26T15:00:05.287728271Z | aiohttp → 3.14.4 |
| [GHSA-4rm8-3hmm-39fg](https://osv.dev/vulnerability/GHSA-4rm8-3hmm-39fg) CVE-2026-96641 | 2026-10-22T16:01:14Z / 2026-10-29T10:56:07.449486409Z | pillow → 13.0.0 |
| [GHSA-4rr5-89j8-mwwm](https://osv.dev/vulnerability/GHSA-4rr5-89j8-mwwm) CVE-2026-112396 | 2026-10-21T21:24:19Z / 2026-10-27T11:10:49.694224501Z | pillow → 13.0.0 |
| [GHSA-58qw-9mgm-455v](https://osv.dev/vulnerability/GHSA-58qw-9mgm-455v) CVE-2026-3219 | 2026-04-20T18:31:48Z / 2026-09-10T03:50:42.838011658Z | pip → 26.1 |
| [GHSA-58r4-6rv3-gfh8](https://osv.dev/vulnerability/GHSA-58r4-6rv3-gfh8) CVE-2026-112397 | 2026-10-20T20:56:22Z / 2026-10-28T11:10:53.627071818Z | pillow → 13.0.0 |
| [GHSA-5rjg-fvgr-3xxf](https://osv.dev/vulnerability/GHSA-5rjg-fvgr-3xxf) CVE-2025-47273 | 2025-05-19T16:52:43Z / 2026-09-10T03:50:24.253527717Z | setuptools → 78.1.1 |
| [GHSA-5wr8-gcqf-gqf3](https://osv.dev/vulnerability/GHSA-5wr8-gcqf-gqf3) CVE-2026-111064 | 2026-10-19T17:08:04Z / 2026-10-19T17:15:04.139404381Z | aiohttp → 3.14.4 |
| [GHSA-5x8w-8jj5-q52h](https://osv.dev/vulnerability/GHSA-5x8w-8jj5-q52h) CVE-2026-112398 | 2026-10-23T21:55:21Z / 2026-10-28T11:10:48.833199086Z | pillow → 13.0.0 |
| [GHSA-5xm2-6676-qcp9](https://osv.dev/vulnerability/GHSA-5xm2-6676-qcp9) CVE-2026-112399 | 2026-10-21T21:17:56Z / 2026-10-26T08:56:16.789537980Z | pillow → 13.0.0 |
| [GHSA-654x-cwwv-5j9c](https://osv.dev/vulnerability/GHSA-654x-cwwv-5j9c) CVE-2026-114501 | 2026-10-23T21:53:21Z / 2026-10-29T10:56:00.934076155Z | pillow → 13.0.0 |
| [GHSA-65qm-jvmh-6pqg](https://osv.dev/vulnerability/GHSA-65qm-jvmh-6pqg) CVE-2026-112400 | 2026-10-20T20:53:36Z / 2026-10-26T08:55:49.781288748Z | pillow → 13.0.0 |
| [GHSA-69w3-r845-3855](https://osv.dev/vulnerability/GHSA-69w3-r845-3855) CVE-2026-1839 | 2026-04-07T06:30:28Z / 2026-09-10T03:50:43.300048881Z | transformers → 5.0.0rc3 |
| [GHSA-6cjc-53gc-5rqm](https://osv.dev/vulnerability/GHSA-6cjc-53gc-5rqm) CVE-2026-111065 | 2026-10-20T19:57:24Z / 2026-10-20T20:15:05.286053785Z | aiohttp → 3.14.4 |
| [GHSA-74r2-7ff9-mjj2](https://osv.dev/vulnerability/GHSA-74r2-7ff9-mjj2) CVE-2026-112401 | 2026-10-21T20:42:11Z / 2026-10-26T08:56:13.792431880Z | pillow → 13.0.0 |
| [GHSA-78g4-xqwv-q3g8](https://osv.dev/vulnerability/GHSA-78g4-xqwv-q3g8)  | 2026-10-22T17:01:08Z / 2026-10-22T17:15:04.326552524Z | pillow → 13.0.0 |
| [GHSA-7mwm-ghpf-9vrm](https://osv.dev/vulnerability/GHSA-7mwm-ghpf-9vrm) CVE-2026-112402 | 2026-10-21T20:03:56Z / 2026-10-28T11:10:35.587185673Z | pillow → 13.0.0 |
| [GHSA-887c-mr87-cxwp](https://osv.dev/vulnerability/GHSA-887c-mr87-cxwp) CVE-2025-3730 | 2025-04-16T21:30:59Z / 2026-09-10T03:50:23.660138570Z | torch → 2.8.0 |
| [GHSA-8988-9cw3-xx77](https://osv.dev/vulnerability/GHSA-8988-9cw3-xx77) CVE-2026-97687 | 2026-09-30T14:46:04Z / 2026-10-01T17:55:53.793608550Z | urllib3 → 2.8.0 |
| [GHSA-8g5g-8vmr-9782](https://osv.dev/vulnerability/GHSA-8g5g-8vmr-9782) CVE-2026-112403 | 2026-10-20T20:40:07Z / 2026-10-28T11:10:51.788355157Z | pillow → 13.0.0 |
| [GHSA-9v8h-qqgm-4m35](https://osv.dev/vulnerability/GHSA-9v8h-qqgm-4m35) CVE-2026-111497 | 2026-10-22T15:32:49Z / 2026-10-29T14:45:09.552928970Z | brotli → 1.2.1; brotlicffi → 1.2.1.0 |
| [GHSA-9v9v-9qvf-h2hj](https://osv.dev/vulnerability/GHSA-9v9v-9qvf-h2hj) CVE-2026-96644 | 2026-10-22T16:03:14Z / 2026-10-29T10:55:35.129178084Z | pillow → 13.0.0 |
| [GHSA-9xw5-w5jj-pvcg](https://osv.dev/vulnerability/GHSA-9xw5-w5jj-pvcg) CVE-2026-111066 | 2026-10-20T19:52:09Z / 2026-10-20T20:00:04.692319554Z | aiohttp → 3.14.4 |
| [GHSA-c678-jfcj-6jmf](https://osv.dev/vulnerability/GHSA-c678-jfcj-6jmf) CVE-2025-2148 | 2025-03-10T12:30:55Z / 2026-06-09T21:26:06.844649427Z | Voir les plages et fonctions de la fiche ; aucun seuil universel déduit. |
| [GHSA-c6hw-5grf-ff96](https://osv.dev/vulnerability/GHSA-c6hw-5grf-ff96) CVE-2026-112404 | 2026-10-20T20:42:00Z / 2026-10-26T08:55:55.669563065Z | pillow → 13.0.0 |
| [GHSA-cp9v-662q-vvx9](https://osv.dev/vulnerability/GHSA-cp9v-662q-vvx9) CVE-2026-112405 | 2026-10-21T20:30:25Z / 2026-10-28T11:10:36.014536437Z | pillow → 13.0.0 |
| [GHSA-cx63-2mw6-8hw5](https://osv.dev/vulnerability/GHSA-cx63-2mw6-8hw5) CVE-2024-6345 | 2024-07-15T03:30:57Z / 2026-09-10T03:50:16.663495061Z | setuptools → 70.0.0 |
| [GHSA-f2g6-542v-9j58](https://osv.dev/vulnerability/GHSA-f2g6-542v-9j58) CVE-2026-112406 | 2026-10-21T21:21:07Z / 2026-10-26T08:56:13.538142549Z | pillow → 13.0.0 |
| [GHSA-f4hp-rmr7-r7v8](https://osv.dev/vulnerability/GHSA-f4hp-rmr7-r7v8) CVE-2025-2998 | 2025-03-31T15:30:48Z / 2026-06-09T22:11:09.050788278Z | Voir les plages et fonctions de la fiche ; aucun seuil universel déduit. |
| [GHSA-f9xw-jh8m-3mwq](https://osv.dev/vulnerability/GHSA-f9xw-jh8m-3mwq) CVE-2026-111748 | 2026-10-20T20:01:40Z / 2026-10-20T20:15:05.218624757Z | aiohttp → 3.14.4 |
| [GHSA-fc9g-5qg7-mf45](https://osv.dev/vulnerability/GHSA-fc9g-5qg7-mf45) CVE-2026-112891 | 2026-10-21T20:38:43Z / 2026-10-26T08:56:06.483214483Z | pillow → 13.0.0 |
| [GHSA-fgcw-684q-jj6r](https://osv.dev/vulnerability/GHSA-fgcw-684q-jj6r) CVE-2026-5241 | 2026-06-03T15:30:43Z / 2026-09-10T03:50:49.345942449Z | transformers → 5.5.0 |
| [GHSA-g4qv-2jxx-769h](https://osv.dev/vulnerability/GHSA-g4qv-2jxx-769h) CVE-2026-96643 | 2026-10-22T16:02:39Z / 2026-10-29T10:55:44.091799759Z | pillow → 13.0.0 |
| [GHSA-g7cr-3p24-7wf7](https://osv.dev/vulnerability/GHSA-g7cr-3p24-7wf7) CVE-2026-96778 | 2026-10-22T16:05:39Z / 2026-10-29T10:56:05.933422167Z | pillow → 13.0.0 |
| [GHSA-g842-9rc4-69pw](https://osv.dev/vulnerability/GHSA-g842-9rc4-69pw) CVE-2026-96637 | 2026-10-22T15:57:17Z / 2026-10-29T10:55:56.102454725Z | pillow → 13.0.0 |
| [GHSA-gc5v-m9x4-r6x2](https://osv.dev/vulnerability/GHSA-gc5v-m9x4-r6x2) CVE-2026-25645 | 2026-03-25T16:56:28Z / 2026-09-10T03:50:39.207922076Z | requests → 2.33.0 |
| [GHSA-gg2r-wvfm-q9rx](https://osv.dev/vulnerability/GHSA-gg2r-wvfm-q9rx) CVE-2026-112892 | 2026-10-21T21:12:56Z / 2026-10-26T08:55:54.537605973Z | pillow → 13.0.0 |
| [GHSA-gh4c-6fx4-qh6g](https://osv.dev/vulnerability/GHSA-gh4c-6fx4-qh6g) CVE-2026-97688 | 2026-09-30T15:00:38Z / 2026-10-01T17:55:40.608255720Z | urllib3 → 2.8.0 |
| [GHSA-gx76-c99x-2c96](https://osv.dev/vulnerability/GHSA-gx76-c99x-2c96) CVE-2026-111749 | 2026-10-20T19:58:14Z / 2026-10-20T20:15:05.188135798Z | aiohttp → 3.14.4 |
| [GHSA-h35f-9h28-mq5c](https://osv.dev/vulnerability/GHSA-h35f-9h28-mq5c) CVE-2026-59890 | 2026-07-21T19:09:21Z / 2026-09-10T03:50:52.323347787Z | setuptools → 83.0.0 |
| [GHSA-j4m9-6w36-pw47](https://osv.dev/vulnerability/GHSA-j4m9-6w36-pw47) CVE-2026-112893 | 2026-10-21T20:06:34Z / 2026-10-26T08:55:43.891551666Z | pillow → 13.0.0 |
| [GHSA-jg86-v3jv-hrpm](https://osv.dev/vulnerability/GHSA-jg86-v3jv-hrpm) CVE-2026-112894 | 2026-10-21T21:11:44Z / 2026-10-26T08:56:08.669907131Z | pillow → 13.0.0 |
| [GHSA-jp4c-xjxw-mgf9](https://osv.dev/vulnerability/GHSA-jp4c-xjxw-mgf9) CVE-2026-6357 | 2026-04-27T15:30:52Z / 2026-09-10T03:50:44.656580653Z | pip → 26.1 |
| [GHSA-mf9v-mfxr-j63j](https://osv.dev/vulnerability/GHSA-mf9v-mfxr-j63j) CVE-2026-44432 | 2026-05-11T14:51:45Z / 2026-09-10T03:51:06.409994465Z | urllib3 → 2.7.0 |
| [GHSA-mrfp-p49p-3hf2](https://osv.dev/vulnerability/GHSA-mrfp-p49p-3hf2) CVE-2026-96640 | 2026-10-22T16:00:47Z / 2026-10-29T10:55:39.916451864Z | pillow → 13.0.0 |
| [GHSA-p4wg-p73j-c528](https://osv.dev/vulnerability/GHSA-p4wg-p73j-c528) CVE-2026-112895 | 2026-10-20T20:50:49Z / 2026-10-26T08:55:38.434240536Z | pillow → 13.0.0 |
| [GHSA-p8hx-v2p6-rp84](https://osv.dev/vulnerability/GHSA-p8hx-v2p6-rp84) CVE-2026-96636 | 2026-10-22T15:56:37Z / 2026-10-29T10:55:49.521326948Z | pillow → 13.0.0 |
| [GHSA-pchr-8j38-3x4p](https://osv.dev/vulnerability/GHSA-pchr-8j38-3x4p) CVE-2026-112896 | 2026-10-20T20:51:40Z / 2026-10-28T11:10:41.233140457Z | pillow → 13.0.0 |
| [GHSA-pqxq-w44r-73xw](https://osv.dev/vulnerability/GHSA-pqxq-w44r-73xw) CVE-2026-111750 | 2026-10-20T19:52:21Z / 2026-10-20T20:00:04.694820004Z | aiohttp → 3.14.4 |
| [GHSA-q45j-58j2-45rg](https://osv.dev/vulnerability/GHSA-q45j-58j2-45rg) CVE-2026-112897 | 2026-10-20T20:52:43Z / 2026-10-26T08:56:08.265781051Z | pillow → 13.0.0 |
| [GHSA-qccp-gfcp-xxvc](https://osv.dev/vulnerability/GHSA-qccp-gfcp-xxvc) CVE-2026-44431 | 2026-05-11T14:51:20Z / 2026-09-10T03:50:47.272765640Z | urllib3 → 2.7.0 |
| [GHSA-qfhq-4f3w-5fph](https://osv.dev/vulnerability/GHSA-qfhq-4f3w-5fph) CVE-2025-3001 | 2025-03-31T18:31:08Z / 2026-06-10T18:26:26.736808954Z | torch → 2.10.0 |
| [GHSA-qwm4-qh6w-59xr](https://osv.dev/vulnerability/GHSA-qwm4-qh6w-59xr) CVE-2026-13346 | 2026-07-29T21:30:59Z / 2026-09-10T03:50:52.923367736Z | pip → 26.2.0 |
| [GHSA-r9hx-vwmv-q579](https://osv.dev/vulnerability/GHSA-r9hx-vwmv-q579) CVE-2022-40897 | 2022-12-23T00:30:23Z / 2026-08-07T08:12:25.181519588Z | setuptools → 65.5.1 |
| [GHSA-rfgq-q3w2-pmv2](https://osv.dev/vulnerability/GHSA-rfgq-q3w2-pmv2) CVE-2026-112898 | 2026-10-21T20:44:07Z / 2026-10-26T08:55:50.383984569Z | pillow → 13.0.0 |
| [GHSA-rrmf-rvhw-rf47](https://osv.dev/vulnerability/GHSA-rrmf-rvhw-rf47) CVE-2025-3000 | 2025-03-31T15:30:48Z / 2026-09-10T03:49:48.419046410Z | torch → 2.13.0 |
| [GHSA-v9pv-5gc8-w2m6](https://osv.dev/vulnerability/GHSA-v9pv-5gc8-w2m6) CVE-2026-96639 | 2026-10-22T16:00:15Z / 2026-10-29T10:55:37.663049285Z | pillow → 13.0.0 |
| [GHSA-vgrw-7cvw-pwgx](https://osv.dev/vulnerability/GHSA-vgrw-7cvw-pwgx) CVE-2025-2999 | 2025-03-31T15:30:48Z / 2026-06-10T17:41:15.774477397Z | torch → 2.9.1 |
| [GHSA-vx6w-vv9f-6gvg](https://osv.dev/vulnerability/GHSA-vx6w-vv9f-6gvg) CVE-2026-112899 | 2026-10-20T20:53:21Z / 2026-10-20T21:00:04.428653055Z | pillow → 13.0.0 |
| [GHSA-vxq7-64xx-v4gw](https://osv.dev/vulnerability/GHSA-vxq7-64xx-v4gw) CVE-2026-97689 | 2026-09-30T14:46:18Z / 2026-10-01T17:55:57.514829071Z | urllib3 → 2.8.0 |
| [GHSA-w889-685w-c8fh](https://osv.dev/vulnerability/GHSA-w889-685w-c8fh) CVE-2026-112900 | 2026-10-21T19:58:44Z / 2026-10-26T08:55:37.091976147Z | pillow → 13.0.0 |
| [GHSA-wf93-45jw-7689](https://osv.dev/vulnerability/GHSA-wf93-45jw-7689) CVE-2026-8643 | 2026-06-01T18:31:53Z / 2026-09-10T03:51:09.636289073Z | pip → 26.1.2 |
| [GHSA-x3gm-94wq-g975](https://osv.dev/vulnerability/GHSA-x3gm-94wq-g975) CVE-2025-2149 | 2025-03-10T15:30:47Z / 2026-06-09T22:11:08.734544854Z | Voir les plages et fonctions de la fiche ; aucun seuil universel déduit. |
| [GHSA-x9r9-c232-4q39](https://osv.dev/vulnerability/GHSA-x9r9-c232-4q39) CVE-2026-80047 | 2026-09-01T15:31:13Z / 2026-10-01T17:55:55.397425521Z | Voir les plages et fonctions de la fiche ; aucun seuil universel déduit. |
| [GHSA-xgh8-jp6q-p5x8](https://osv.dev/vulnerability/GHSA-xgh8-jp6q-p5x8) CVE-2026-112901 | 2026-10-21T20:45:06Z / 2026-10-28T11:10:55.647541842Z | pillow → 13.0.0 |
| [GHSA-xmj3-9gf7-h52w](https://osv.dev/vulnerability/GHSA-xmj3-9gf7-h52w)  | 2026-10-23T21:44:11Z / 2026-10-23T22:00:03.739009766Z | setuptools → 84.1.0 |
| [GHSA-xrqw-3rrv-vx5w](https://osv.dev/vulnerability/GHSA-xrqw-3rrv-vx5w) CVE-2026-9856 | 2026-08-02T18:30:20Z / 2026-09-10T12:25:36.528730268Z | transformers → 5.10.0 |
| [GHSA-xvh5-g6gv-559v](https://osv.dev/vulnerability/GHSA-xvh5-g6gv-559v) CVE-2026-112902 | 2026-10-21T21:29:16Z / 2026-10-21T21:45:08.352742595Z | pillow → 13.0.0 |
| [PYSEC-2025-198](https://osv.dev/vulnerability/PYSEC-2025-198) CVE-2025-46148 | 2025-09-25T15:16:12.007Z / 2026-05-20T09:19:19.437232Z | torch → 2.7.0 |
| [PYSEC-2025-199](https://osv.dev/vulnerability/PYSEC-2025-199) CVE-2025-46149 | 2025-09-25T15:16:12.153Z / 2026-05-20T09:19:19.498677Z | torch → 2.7.0 |
| [PYSEC-2025-200](https://osv.dev/vulnerability/PYSEC-2025-200) CVE-2025-46150 | 2025-09-25T15:16:12.303Z / 2026-05-20T09:19:19.559970Z | torch → 2.7.0 |
| [PYSEC-2025-201](https://osv.dev/vulnerability/PYSEC-2025-201) CVE-2025-46152 | 2025-09-25T15:16:12.470Z / 2026-05-20T09:19:19.618679Z | torch → 2.7.0 |
| [PYSEC-2025-202](https://osv.dev/vulnerability/PYSEC-2025-202) CVE-2025-46153 | 2025-09-25T15:16:12.603Z / 2026-05-20T09:19:19.678555Z | torch → 2.7.0 |
| [PYSEC-2025-203](https://osv.dev/vulnerability/PYSEC-2025-203) CVE-2025-55551 | 2025-09-25T15:16:12.887Z / 2026-05-20T09:19:19.739357Z | torch → 2.9.0 |
| [PYSEC-2025-204](https://osv.dev/vulnerability/PYSEC-2025-204) CVE-2025-55552 | 2025-09-25T16:15:34.320Z / 2026-05-20T09:19:19.802802Z | torch → 2.9.0 |
| [PYSEC-2025-205](https://osv.dev/vulnerability/PYSEC-2025-205) CVE-2025-55553 | 2025-09-25T16:15:34.460Z / 2026-05-20T09:19:19.866970Z | torch → 2.7.1 |
| [PYSEC-2025-206](https://osv.dev/vulnerability/PYSEC-2025-206) CVE-2025-55554 | 2025-09-25T16:15:34.593Z / 2026-05-20T09:19:19.928295Z | torch → 2.9.0 |
| [PYSEC-2025-207](https://osv.dev/vulnerability/PYSEC-2025-207) CVE-2025-55557 | 2025-09-25T16:15:34.833Z / 2026-05-20T09:19:19.989717Z | torch → 2.7.1 |
| [PYSEC-2025-208](https://osv.dev/vulnerability/PYSEC-2025-208) CVE-2025-55558 | 2025-09-25T16:15:34.960Z / 2026-05-20T09:19:20.054109Z | torch → 2.7.1 |
| [PYSEC-2025-209](https://osv.dev/vulnerability/PYSEC-2025-209) CVE-2025-55560 | 2025-09-25T16:15:35.197Z / 2026-05-20T09:19:20.117285Z | torch → 2.7.1 |
| [PYSEC-2025-217](https://osv.dev/vulnerability/PYSEC-2025-217) CVE-2025-14929 | 2025-12-23T21:15:48.240Z / 2026-05-21T15:00:24.271970226Z | Voir les plages et fonctions de la fiche ; aucun seuil universel déduit. |
| [PYSEC-2026-139](https://osv.dev/vulnerability/PYSEC-2026-139) CVE-2026-4538 | 2026-03-22T05:16:20.273Z / 2026-05-21T15:00:31.962442644Z | Voir les plages et fonctions de la fiche ; aucun seuil universel déduit. |
| [PYSEC-2026-2286](https://osv.dev/vulnerability/PYSEC-2026-2286) CVE-2026-24747 | 2026-01-27T22:15:56.470Z / 2026-07-13T07:26:23.701611780Z | torch → 2.10.0 |

## Avis déjà présents, mis à jour depuis le relevé précédent

Le flux GitHub npm a été parcouru avec ses deux pages de curseurs : 117 avis distincts modifiés sur la période, 21 correspondent aux 263 avis uniques des résultats npm actuels. Les 18 nouveaux signaux du tableau initial y figurent ; les trois suivants existaient déjà. Ce croisement est complet pour ce flux et ces instantanés, pas pour toutes les vulnérabilités possibles du projet.

| Avis / CVE | Publication / mise à jour UTC | Plage affectée → correctif | Applicabilité |
| --- | --- | --- | --- | --- |
| [GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff) CVE-2026-53571 | 2026-06-15T17:17:45Z / 2026-10-27T14:58:31Z | vite >= 8.0.0, <= 8.0.15 → 8.0.16 ; vite >= 7.0.0, <= 7.3.4 → 7.3.5 ; vite <= 6.4.2 → 6.4.3 ; vite-plus <= 0.1.23 → 0.1.24 | Serveur de développement Vite sur Windows, pas de serveur exposé établi. |
| [GHSA-w27v-7q3p-w38r](https://github.com/advisories/GHSA-w27v-7q3p-w38r) CVE-2026-84370 | 2026-09-08T21:20:28Z / 2026-10-26T23:52:17Z | svgo >= 1.0.0, < 2.8.4 → 2.8.4 ; svgo >= 3.0.0, < 3.3.5 → 3.3.5 ; svgo >= 4.0.0, < 4.1.0 → 4.1.0 | SVGO dans la compilation ; aucun service de nettoyage SVG utilisateur établi. |
| [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) CVE-2026-104844 | 2026-10-05T22:53:54Z / 2026-10-26T14:07:57Z | postcss-selector-parser >= 7.0.0, < 7.1.6 → 7.1.6 ; postcss-selector-parser < 6.1.5 → 6.1.5 | Parseur de sélecteurs pendant la compilation ; pas de CSS arbitraire utilisateur traité côté serveur établi. |
