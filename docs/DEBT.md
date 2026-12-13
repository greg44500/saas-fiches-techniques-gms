## PRE-BETA-003 — état après qualification lecture seule du VPS (2026-12-13)

Les preuves et limites de la cible OVH/Atlas sont consignées dans [BOOTSTRAP-DATABASE](../deployment/native/BOOTSTRAP-DATABASE.md) et [reprise](REPRISE-CURRENT.md). La première tentative Atlas n'est pas encore exécutée ; contrôles/gates du lot et GO distincts requis. D-007/D-013 et exploitation restent ouverts (restauration indépendante, jobs natifs, surveillance, antivirus réel, maintenance dépôts tiers, MFA, dates et obligations contractuelles, conformité D-020). Aucun changement de Core ni de dette métier.

---

## PRE-BETA-003 — obligations d'exploitation après achat déclaré (2026-12-13)

PR #61 fusionnée et qualifiée sur main `c6cf7de29bccfbeb343589a53b3614c0334a8729` ; preuves [Core Gate post-main](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49114621984) et [Deployment Gate](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320570). Les anciennes mentions de PR #61 ouverte sont historiques ; aucune dette applicative réouverte sans défaut démontré. VPS et domaine achetés selon déclaration propriétaire, activation et factures non vérifiées. **Production D-007/D-013 et contrôles conformité : toujours ouverts.** En complément du dispositif DB/fichiers, CP-ZIM art. 3/9 impose la sauvegarde des contenus et MFA ; prévoir export indépendant chiffré des courriels, test de récupération, export zone DNS, procédure de réversibilité et validation du rattachement/gratuité. RPO/RTO, rétention, PC/disque, sauvegarde/restauration cohérente, Linux natif et adaptation des jobs Docker non démontrés. Suivre échéances distinctes et rappels, contrats .fr et Zimbra, réserve CG 10.6 selon usage réel, voir [registre](deployment/OVH-CONTRACT-TRACKING.md). Verrou Atlas inchangé, recette SMTP réelle et sécurité nécessaires avant bêta. Aucun nouveau module métier, dépense ou accès réel par ce lot ; pas de clôture de dette par déclaration d'achat.

---

## PRE-BETA-003 — remédiation ciblée M-004 / D-020 (2026-12-13)

PR #61, candidat 013b24d0f3a86c43b24c0e4ebef7b90531696d7b : [Core Gate 47862640898](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/47862640898) en échec, 2365/2365 backend, 1548/1549 frontend (filtre Gammes : Snacking absent, aria-expanded=false), 1/2 E2E privés (prévisualisation HTTP 200 après refresh 401, titre absent). Les E2E ordinaires n'ont pas été atteints. [Native Deployment Gate 47862640481](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/47862640481) 66/66 et audits précédents réussis. Les deux commits de la PR #61 avant remédiation ne modifiaient pas le code frontend, les dépendances ni les workflows.

M-004 : cause exacte du clic jsdom non démontrée. Le test RTL conserve les contrôles de regroupement, les options active/archivée et ajoute ouverture, sélection et fermeture au clavier sur le vrai Select. Le scénario Chromium Gammes existant vérifie désormais le clic souris réel sur le filtre précis de la liste, les options active/archivée et le filtrage Sans gamme puis gamme archivée. Aucun changement de primitive Select. La couverture souris n'est pas supprimée.

D-020 : lecture du code confirme que la prévisualisation pouvait être déclenchée pendant l'état checking, avant la purge de RTK Query sur sessionTerminated. Le correctif candidat attend la résolution de la session avant le premier appel preview. Le listener de purge, les contrôles bénéficiaire, les permissions et le secret runtime sont préservés. Deux régressions d'intégration utilisent les vrais store, SessionBootstrap, RTK Query et page, avec transport à promesse contrôlée (401 et succès authentifié) ; elles exigent l'absence de preview pendant checking, l'ordre des requêtes, l'affichage et les actions adaptées. La causalité sur le run CI et le résultat rouge/vert de ces tests ne sont pas encore vérifiés par exécution. Le runtime de l'agent ne dispose pas de l'environnement Node 24 et des dépendances du projet ; qualification locale ciblée par le propriétaire puis gate complète obligatoire. Aucun retry, skip ou délai augmenté.

Politique : toute intermittence est bloquante. Ne pas considérer un succès ultérieur comme preuve suffisante. Préserver les logs, vérifier le SHA exact, exécuter des contrôles ciblés indépendants sans retry puis release:check et E2E privés et natifs. En cas d'échec, arrêter la qualification et diagnostiquer ; pas de rejeu jusqu'au vert. La PR #61 reste ouverte. Nettoyage des branches intégrées seulement après preuve d'ascendance et validation locale, aucun merge automatique. Aucune modification Core, provenance, dépendances, backend, workflow, Atlas ou preuves bootstrap ; aucune autorisation d'achat ni de déploiement.

---

## PRE-BETA-003 — qualification locale définitive réussie (2026-12-07)

Preuves PowerShell communiquées par le propriétaire sur le SHA exact 5442ce577fa53670dbf84471fcbd1f6037218269, arbre propre et branche alignée : 18/18 tests ciblés réussis (0 échec, 0 skip), empreintes Git des deux corpus conformes sur disque, exécution réelle bootstrap-local-ok puis contrôle indépendant qualification-read-only-ok. MongoDB local 8.3.7, rs0. Base fichepilot_qualification_bootstrap_test, marqueur __fichepilot_bootstrap_qualification / first-install-v1, status=complete, stage=complete ; startedAt=2026-12-07T16:03:28.214Z, completedAt=2026-12-07T16:03:44.373Z, durée 16159 ms. Rapport : 61 modèles, 176 définitions d'index de schéma, 1 utilisateur, 0 workspace, 381 produits, 488 variantes, 362 prix globaux. Le contrôle indépendant confirme 62 collections, 0 inattendue, 176/176 définitions de schéma et 15/15 spécifications opérationnelles, 252 index physiques. Les nombres de spécifications et d'index physiques ne sont pas interchangeables. Deux commandes mongosh --eval ont échoué sur la transmission des guillemets PowerShell ; aucun défaut du runtime constaté, contrôle de virginité interne franchi et lecture indépendante ultérieure réussie avec le driver MongoDB de Mongoose. Le runtime a franchi ses invariants et enregistré le marqueur avec acquittement majority. Les tests de concurrence restent des simulations, pas une preuve de concurrence réelle.

Qualification locale clôturée : ne rejouer ni inventaire, ni bootstrap, ni campagne locale générale sans défaut ou changement justifiant le contrôle. Préserver les deux bases de preuve, sans reset ni réexécution. Brevo historiquement validé, nouvelle recette SMTP uniquement sur VPS avec Nodemailer 10.6.1. La preuve locale est distincte de la CI du candidat au merge.

**Verrou Atlas conservé** : ATLAS_BOOTSTRAP_QUALIFIED=false, classification candidate-not-qualified. Le cluster Free cible était rapporté en MongoDB 8.0.39 le 6 décembre, et non 8.3.7 ; vérifier version réelle, limites, compte et périmètre, connexion TLS, lecture transactionnelle et virginité sur la cible, puis droits nécessaires au bootstrap et recette Linux. La capacité de création effective des collections/index et des seeds sur Atlas n'est pas prouvée. Avant une première écriture : revue du contrat de cible et de reprise, décision explicite de qualification/autorisation, adaptation contrôlée de la garde et des tests, gate sur le candidat exact ; arrêt de tous les autres écrivains. Pas de modification Atlas, de droit additionnel permanent, d'achat ni de GO bêta dans ce lot. Le GO préachat OVH est distinct du GO d'initialisation Atlas ; l'achat n'implique pas l'autorisation de créer des données. Sauvegarde/restauration et recette D-020 avant utilisateurs réels.

---

## Actualisation du 2026-12-07 — qualification opérationnelle isolée

Sur le SHA main 816cee950994801829a448e9a5efc999fba758d2, le propriétaire a transmis la réussite du plan hors réseau (36 migrations, 6 seeds candidats, 1 historique) et de l'inventaire réel : 51 fichiers, 61 modèles, 176 définitions d'index de schéma compatibles, Node 24.19.0, Mongoose 9.13.1 et Nodemailer 10.6.1. Ces nombres n'incluent pas nécessairement les index implicites et opérationnels. Le résultat ne prouve pas encore la création effective des index ni l'exécution du runtime définitif. Brevo a déjà été qualifié historiquement par connexion TLS, réception du reset et reconnexion ; compte actuel déclaré opérationnel. Sur décision de reprise, ne pas répéter le parcours local : recette réelle Nodemailer 10 depuis OVH avec DNS et réception.

Lot de qualification demandé : deuxième cible strictement locale fichepilot_qualification_bootstrap_test sur 127.0.0.1:27017, rs0, directConnection=true, marqueur __fichepilot_bootstrap_qualification, confirmation distincte --confirm-local-qualification. La preuve historique fichepilot_bootstrap_test reste intacte ; aucun reset ni cible libre. Le même runtime, les mêmes seeds, index, corpus, contrôles et SMTP fictif s'appliquent. Le verrou Atlas et la classification candidate-not-qualified sont inchangés. Nouvelle preuve locale et tests ciblés encore à exécuter ; aucune qualification Atlas ni écriture distante autorisée. En cas d'échec, préserver la nouvelle base et le marqueur, sans rejeu automatique.

---

## PRE-BETA-003 — qualification CI de clôture (2026-12-06)

La PR #60 a qualifié 502cac37 via les runs 47661468568 et 47661468574 : 4020 tests réussis (2365 backend, 1549 frontend, 41 E2E ordinaires, 2 privés, 63 natifs), zéro vulnérabilité dans les trois audits. Remédiation des dépendances et tests du dernier lot d'intégrité validés sur ce candidat ; aucune réouverture sans défaut avéré. Les états antérieurs ci-dessous sont historiques. Exception de clôture approuvée par le propriétaire : pas de campagne Windows globale redondante, CI obligatoire sur le HEAD final et après merge main. Les audits locaux sont rapportés par le propriétaire. Restent dette/contrôles production : inventaire Mongoose réel et qualification bootstrap Atlas (verrou conservé), recette SMTP Brevo v10, Linux réel, accès et droits Atlas, sauvegarde indépendante/restauration avant utilisateurs réels. Aucun changement de scope ni suppression de la preuve locale.

---

## PRE-BETA-003 — état de la dette sécurité et intégrité (2026-12-06)

La remédiation npm de 770fb16 est qualifiée en CI : Core Gate #258 (47656008445), job d’audit 146102436416, zéro vulnérabilité dans les trois lockfiles ; Deployment Gate #7 (47656008434) verte. Les mentions d’audit bloquant ci-dessous décrivent les états antérieurs. PR #59 fusionnée par merge commit 2dccb493 vers deploy sur décision du propriétaire, arbre identique au merge testé. La qualification Windows post-sécurité reste à produire et les audits seront répétés sur le HEAD définitif. Les vulnérabilités recensées évoluent.

Dernier lot : homogénéiser les profils E2E et durcir la comparaison d’index de bootstrap (voir REPRISE-CURRENT). Aucun défaut de suppression croisée observé. Tests nouveaux et qualification complète à exécuter ; ne pas assimiler les tests hors réseau à un bootstrap Atlas réel. Le gel du Core s’applique également aux corrections héritées désormais réalisées dans FichePilot. Verrou Atlas et preuve locale intacts ; aucun GO de production. Les références historiques à un Core modifiable ne gouvernent plus le développement.

---

## PRE-BETA-003 — dépendances de sécurité (2026-12-06)

Remédiation candidate à qualifier : cross-spawn 7.0.6 → 7.1.2 et minimatch 11.0.9 → 11.0.10 dans les deux lockfiles, React Router 8.3.1 → 8.5.1 (frontend), ajout transitif @remix-run/route-pattern 0.22.1. Résolutions npm issues de l'archive temporaire du propriétaire ; conservation des 16 entrées libc Linux initiales. Qualification fonctionnelle précédente acquise sur 329b15c (CI : 3944 tests, gate native verte) ; nouvel audit et requalification complète obligatoires. Ne pas clôturer la dette sécurité avant preuve. Voir REPRISE-CURRENT.

---

## PRE-BETA-003 — intermittence Select M-004 et preuve navigateur (2026-12-05)

Journal local 1548/1549, unique échec documenté : option Portion absente avec trigger Base de vente fermé. Cause exacte non reproduite. Contrat M-004 conservé, parcours clavier RTL et clic navigateur réel ajoutés à la qualification (voir REPRISE-CURRENT). Ne pas fermer cette dette sans répétitions ciblées et suite complète, ni supprimer les autres preuves souris/permissions. Audit CI 46938134190 encore bloquant (cross-spawn et react-router) ; corrections de dépendances non incluses faute de résolution npm vérifiée. Aucune action sur le Core ou Atlas.

---

## PRE-BETA-003 — RTL M-003/M-006 (2026-12-02)

Dernier journal local : 1545/1549, quatre timeouts de 5000 ms, aucun échec d'assertion métier fourni. Test Article anciennement en timeout réussi cette fois. Revue des fixtures et des composants : scénario navigation avec titre distinct, révisions mockées GET/PUT cohérentes, préparation des valeurs par événement React change au lieu de frappes répétées dans les quatre fichiers concernés, focus/blur DatePicker et interactions userEvent conservés. Le délai et les règles de sécurité ne changent pas. Cause exacte des timeouts non démontrée ; tests ciblés puis suite complète requis sur nouveau HEAD. Ne pas clôturer la dette avant preuves.

---

## PRE-BETA-003 — E2E M-003 et archivage (2026-12-02)

37/40 E2E ordinaires locaux communiqués ; D-020 changement de compte réussi. Deux expirations du budget global M-003 (30 s), une redirection d'archivage incorrecte. Les traces ne sont pas disponibles ; délai réel de chaque scan et cause exacte du retour ne sont pas établis. Lot produit : budgets ciblés selon contrat ClamAV (30 s/fichier), synchronisation HTTP/étapes UI pour quatre imports réels, protection de l'entrée Workspace contre le cache transitoire, tests RTL et E2E vérifiant archivage et interdiction d'accès. Aucun contournement antivirus, aucun retry, aucun changement de permission. Tests sur nouveau HEAD à obtenir avant clôture. Les cinq timeouts Vitest restent ouverts.

---

## PRE-BETA-003 — anomalie de retour D-020 (2026-12-02)

Le propriétaire rapporte 1/2 E2E privés sur b6c3477 : login 200, retour /onboarding/workspace au lieu de l'offre, pas de réponse recipient, timeout 90 s. Deux autorités de navigation identifiées dans le code hérité ; correctif ciblé du retour commercial dans FichePilot, selon décision de gel Core. Tests RTL et E2E à exécuter sur le nouveau HEAD ; cause de l'intermittence et efficacité du correctif à confirmer par la qualification. Ne pas modifier le dépôt Core, les contrôles d'accès, ni les autres invitations. Cinq timeouts Vitest métier restent ouverts.

---

## PRE-BETA-003 — qualification locale frontend (2026-12-02)

Cinq timeouts Vitest de 5000 ms signalés par le propriétaire sur release:check (1535/1540) : M-006 page intégration et éditeur (3), M-003 formulaire Article et import catalogue (2). Cause non démontrée ; suspicion de contention locale, puisque CI 46246184541 a réussi 1540/1540 sur code frontend identique. Diagnostiquer avec fichiers ciblés et concurrence réduite, puis suite complète. Ne pas augmenter arbitrairement testTimeout ni affaiblir les contrôles. D-020 privé : locator et fixture commerciale corrigés et 2/2 local communiqués ; preuve distante encore attendue sur nouveau HEAD. Garder la PR #59 ouverte jusqu'à qualification complète.

---

## PRE-BETA-003 — D-020 intermittent, preuve CI du 2026-11-28

Core Gate 46173816100, 39/40 E2E : retour après changement de compte sans titre de l'offre ; aucune trace disponible dans les artifacts. Aucun défaut Core applicatif confirmé. Qualification produit sur bundle compilé, synchronisation HTTP explicite et journal expurgé préparés le 2026-11-29. Ne pas augmenter les retries, neutraliser les assertions ni persister le token pour contourner l'échec. Si récurrence : diagnostiquer les statuts et transitions et classifier Core/métier avant correction. Garder la PR #59 ouverte jusqu'aux deux campagnes vertes sur le SHA exact.

---

## PRE-BETA-003 — constats CI après upgrade Core 1.3.0 (2026-11-28)

PR #59, job 141063016318 vert : 16 warnings React Hooks, erreurs RTK Query en environnement de test sur URLs relatives (préférences et abonnement), avertissement de taille des chunks Vite, dépréciation Mongoose `new` au profit de `returnDocument: 'after'`, dépréciations Node/actions v4. À qualifier et corriger par périmètre Core/métier démontré, sans affaiblir les tests ni ouvrir une nouvelle release par anticipation. Audit npm des trois lockfiles zéro signalement au job 141063016007 ; pas de garantie universelle de sécurité. Recette D-020 fermée préparée, recette SMTP Brevo v10, Linux et Atlas réel toujours à obtenir. Les tests hors réseau du bootstrap ne remplacent pas une inspection exhaustive des index et un essai réel autorisé.

---

## PRE-BETA-003 — Dette de préparation préachat (2026-11-22)

**Production (D-005/D-007/D-013, toujours ouverte).** Le cluster Atlas bêta est **créé selon les captures du propriétaire** ; ne plus traiter sa création comme action restante. Le compte DB `gms_beta_app` est déclaré créé, mais l'état final de ses privilèges et sa connexion ne sont pas vérifiés. Aucun VPS, SMTP reçu, migration bêta, copie indépendante ou restauration prouvés.

**Avant GO préachat :** domaine et SMTP, modèle de proxy/runtime, secrets et volumes, séquence de migrations/seeds/jobs, sécurité réseau, restauration MongoDB+fichiers à partir du disque externe Windows, disponibilité du poste, rétention/RPO/RTO, monitoring/RGPD, devis TTC et tests P2. **Ne pas toucher aux bases dev ni aux IP Atlas avant le provisionnement autorisé.**

**Candidats Core sans correction autorisée :** absence de `trust proxy` dans `backend/app.js` alors que les rate limits utilisent `req.ip` ; `/api/health` renvoie 200 sans contrôle de dépendances ; TLS strict SMTP sur 587 si ce port s'impose. Une anomalie générique doit être reproduite et ses points d'extension étudiés, puis le propriétaire choisira explicitement entre (A) correctif Core versionné + upgrade et (B) exception temporaire GMS documentée avec dette et réconciliation. Aucun patch par anticipation. Les notes plus anciennes sont conservées pour traçabilité.

---

## PRE-BETA-003 — Décision d'exploitation OVHcloud et sauvegardes (2026-11-01)

**Décision validée, dette d'implémentation toujours ouverte (Production / D-007 et D-013).** Pour la bêta privée : un VPS **OVHcloud** avec sa sauvegarde automatique Standard quotidienne incluse et un **second mécanisme automatique indépendant** exportant MongoDB et les fichiers persistants vers un emplacement **hors VPS**, avec conservation sur plusieurs dates. L'offre VPS-2 / 8 Go est proposée mais non commandée ; la sauvegarde OVHcloud (rétention de 24 h et disque système uniquement) ne couvre pas MongoDB Atlas externe ni un disque additionnel. Voir [PRE-BETA-003 — architecture et sauvegardes](deployment/PRE-BETA-003-DEPLOYMENT-CADRAGE.md).

**À réaliser avant GO :** le stockage hors VPS **doit coûter 0 € en supplément du VPS** ; **disque externe personnel retenu comme destination** au lieu de Backblaze (option historique). Tester le transfert sécurisé vers Windows, chiffrement au repos, PC/disque disponible, contrôle d'âge et alertes ; trois copies quotidiennes proposées sans validation de rétention définitive. **Réutiliser le compte Atlas existant**, mais créer un projet et un cluster Free bêta isolés, sans toucher aux bases de développement, après validation des limites/transactions/indexes. Confirmer RPO/RTO ; tester la restauration **MongoDB + fichiers sur une cible isolée** et vérifier la cohérence des données restaurées. Ce cadrage ne prouve aucun backup existant, n'autorise aucun achat ni changement Core et ne touche aucune base de développement.

---

## PRE-BETA-002 — État de D-012 / assurance qualité métier (2026-11-01)

[Plan consolidé de vérification](audits/PRE-BETA-002-QUALITY-COVERAGE.md) : les E2E déjà présents couvrent M-001 à M-005, deux tests M-006 ont été préparés, et un scénario D-020 d'acceptation commerciale avec identité incorrecte a été ajouté. Les protections backend (tenant, rôles, capabilities, quotas, conflits) et les tests de rendu PDF existants sont inventoriés avant tout ajout. Cette démarche ne rouvre pas les anciennes fonctionnalités livrées.

**État : EN COURS sur la branche `test/pre-beta-002-m006-e2e`.** Le propriétaire a confirmé `release:check` verte sur un HEAD antérieur aux nouveaux E2E, **pas encore sur le HEAD final du lot**. D-012 ne peut être clôturée avant cette vérification, une PR unique fusionnée et une preuve de recette complémentaire. Les dettes d'exploitation, sauvegardes, conformité, migrations de bases cibles et qualité visuelle PDF demeurent distinctes.

---

## PRE-BETA-001 — Requalification au 2026-11-01

Le registre est maintenant accompagné de l'[audit initial de préparation à la bêta](audits/PRE-BETA-READINESS.md), qui classe chaque point selon preuve, risque et critère de sortie. **Statut technique vérifié :** PR M-006 [#56](https://github.com/greg44500/saas-fiches-techniques-gms/pull/56) fusionnée dans `main` au SHA `70d3e22d9f158a9582e5e80a4ee11f014e06ab93` ; [gate post-merge](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/40902305191) réussie le 2026-10-29.

**Dettes historiques M-006 :** les affirmations ci-dessous « PDF/suppression non implémentés », « branche non fusionnée », « gate du HEAD manquante » ne décrivent plus le HEAD actuel. Les **preuves de QA manuelle, d'E2E M-006 dédié et d'application effective de migrations** restent à obtenir : ne pas confondre correction documentaire et clôture de ces vérifications.

**Avant bêta privée :** requalifier D-003, D-005, D-006, D-007, D-012 et D-013 ; valider D-020 sur le terrain ; protéger `main` produit ; définir offre privée et accès membre, environnement isolé, backups, SMTP, antivirus et supervision. **D-004 paiement** reste différable pour une bêta gratuite sans facturation. Les dettes Core génériques ne sont jamais corrigées directement dans le dérivé.

---

## M-006 — Preuves manquantes de finalisation (2026-10-29)

Les services PDF et suppression ont été développés sur `feature/m006-finalisation-ui-ux-global`. La présence de code et de tests **ne prouve pas leur réussite**. Les notes historiques ci-dessous qui indiquent « non implémenté » restent vraies pour `main` tant que la PR n'est pas fusionnée.

- Exécuter les tests de PDF multipage et HTTP (droits, tenancy, 400/403/404/409, parent archivé, rollback et libération de l'unicité 1:1), RTL, lint et gate complète avec Node 24/MongoDB `rs0`/ClamAV.
- Vérifier la migration idempotente `migration:m006-process-finalization-permissions` sur une base de développement et les permissions des rôles personnalisés (aucun octroi silencieux).
- Contrôler visuellement les PDF de vraies Fiches process : pages multiples, instructions longues, accents, phases et étapes, contrôles qualité/sanitaires, brouillons et archives ; confirmer l'absence de fichiers générés stockés.
- Vérifier les confirmations destructives, l'accessibilité clavier/mobile, le non-effacement de la Fiche technique, la recréation éligible et le journal d'audit minimal.

**Blocage de livraison :** aucune gate sur ce HEAD ni E2E M-006 spécifique attestés. PR/merge après validation du propriétaire.

---

# SAAS-FICHES-TECHNIQUES-GMS — Requalification des dettes (2026-10-29)

**Règle de lecture :** les notes datées ci-dessous sont conservées pour la traçabilité des incidents et décisions, mais leurs statuts « PR non fusionnée » ou « gate à exécuter » sont historiques. Requalifier une preuve de livraison ne signifie ni supprimer la dette fonctionnelle ni déclarer les recettes manuelles réussies.

## Preuves de livraison vérifiées

- PR produit [#53](https://github.com/greg44500/saas-fiches-techniques-gms/pull/53) fusionnée (merge `d7baf3e3`), après PR [#54](https://github.com/greg44500/saas-fiches-techniques-gms/pull/54), le 2026-10-28.
- [Core Gate post-merge #243](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/40710767152) terminée avec succès sur `d7baf3e3cae68e14eda982a6dd3c741770c2d146`. Le workflow du dépôt exécute `npm run release:check` (vérification des métadonnées, ESLint, tests backend et frontend, build, E2E Playwright).
- Les tests du centre d'aide M-006 sont présents dans le code fusionné ; les anciennes dettes formulées « impossible de fusionner faute de gate sur le commit combiné » sont **levées pour la preuve de CI et de fusion**. Elles ne prouvent pas une exécution distincte sur Windows ni la QA utilisateur.
- Le nettoyage local/distant des branches métier fusionnées a été confirmé le 2026-10-29. Le Core `v1.2.1` et le produit `0.1.0-development` sont restés inchangés.

## Sujets encore ouverts ou à requalifier après audit

| Sujet | Statut au 2026-10-29 | Critère de traitement |
| --- | --- | --- |
| Recette manuelle centre d'aide M-006 | **À vérifier** | Rôles et accès Dossiers, remédiation et non-divulgation, liens/recherche, clavier, mobile, thème ; preuve de QA à consigner |
| Recette métier M-006 | **À vérifier** | Brouillon/Validée, permissions, concurrence 409, identités/occurrences d'ingrédients, variations neutres M-004, associations conservées ; vérifier sur base locale représentative |
| Migrations, droits et index M-006 | **À vérifier sur les bases cibles** | Contrôler manifeste, exécution et résultats réels (notamment `migration:m006-process-validate-permission` et `migration:m006-default-phase-titles`) sans rejouer à l'aveugle |
| Anciens échecs de tests M-006 et incidents UI | **Historique — preuve CI post-fusion disponible** | Ne pas rouvrir automatiquement les incidents corrigés ; diagnostiquer seulement une régression reproduite sur `main` |
| Suppression autonome d'une Fiche process | **Non implémentée — à cadrer** | Contrat métier distinct : droits, lien 1:1, confirmation, transaction, audit, intégrité et tests |
| Export PDF / impression Fiche process | **Non implémenté — à cadrer** | Statut exportable, contenu, confidentialité, RBAC, capability/quota, rendu et tests ; icône UI toujours désactivée |
| Impression dédiée / envoi e-mail M-004 | **Différé — à cadrer** | Ne pas redévelopper les exports PDF/CSV/XLSX M-004 déjà livrés |
| Préparation opérationnelle à la production | **À auditer** | Sécurité, isolation, Atlas, secrets, stockage, antivirus, SMTP, jobs, sauvegarde/restauration, supervision, rétention/RGPD, performance et rollback |

Les dettes génériques du Core maître, notamment D-005 (observabilité), D-007 (stockage en production), D-012 (E2E métier du dérivé) et D-013 (configuration/déploiement), doivent être examinées pour leur applicabilité au produit ; ne pas les déclarer résolues du seul fait de la stabilité du Core. Aucun déploiement n'est autorisé par ce constat documentaire.

---

## Registre historique des dettes — notes d'époque conservées

Les sections suivantes documentent la chronologie des erreurs, correctifs et vérifications prévues. Une mention ancienne « tests non exécutés », « lot non validé » ou « PR en attente » doit être relue à la lumière de la gate #243 et de la distinction entre CI, poste local et QA manuelle.

---

## Finalisation de l'aide M-006 sur la base Core alignée (2026-10-28)

La PR métier #53 contient neuf procédures utilisateur M-006. Sa Core Gate #238 a réussi sur le commit initial. La PR d'alignement Core #54 est fusionnée dans `main` (`383bb4ae`) et la Core Gate #241 post-merge a réussi. La branche Help intègre désormais ce `main` sans changement de versions ; la gate du **commit combiné** et la QA manuelle restent à contrôler avant fusion. Le PDF M-006 et la suppression autonome restent différés.

---

## M-006 — Dette active de validation du centre d’aide (2026-10-28)

La branche `feature/m006-help-center` ajoute neuf fiches d'aide fondées sur l'interface et les permissions M-006 en production source, sans changement Core. Les tests du registre, des audiences, de l'absence de divulgation en remédiation et de la recherche utilisateur ont été **écrits mais non exécutés dans cette session**.

**Preuves encore nécessaires avant livraison :** tests backend ciblés `backend/tests/help`, test RTL `frontend/src/features/help/components/help-search.test.jsx`, suite frontend, lint et build, `npm run release:check`, contrôle des résultats CI GitHub, QA de la navigation entre fiches, des liens et de la visibilité selon rôles/Dossiers/capabilities et du rendu mobile/clavier. Le texte de l'aide est limité aux parcours réellement présents dans l'interface.

Les mentions historiques de gates non exécutées pour la PR #51 ne décrivent plus l'état de `main` : PR #51 fusionnée, PR #52 fusionnée, Core Gate post-merge #237 réussie le 2026-10-28. **Ceci ne prouve pas les tests du nouveau lot Help.**

Ne pas confondre cette dette de preuve avec les fonctionnalités différées : suppression autonome M-006 et export PDF/impression M-006 restent des chantiers métier distincts, non commencés par ce lot.

---
## M-006 — Export PDF / impression, fonctionnalité à cadrer (2026-10-28)

**Besoin utilisateur :** exporter une Fiche process dans un vrai document PDF imprimable depuis le panneau d'actions. L'icône est réservée (présente, désactivée, tooltip « Export PDF à venir »), sans simulation de téléchargement ou d'impression. Le moteur PDF M-004 ne fournit pas aujourd'hui de contrat d'export M-006 ; avant de l'activer, cadrer le périmètre du document (brouillon versus validée, données M-004 affichées ou non, confidentialité, règles de RBAC et quotas/capabilities, contenu de phases/étapes et contrôles sanitaires, pagination/format, historique et tenue de l'export) puis implémenter et tester dans un lot métier séparé. Ne pas ouvrir prématurément le lot 4 de suppression.

**Gate UX restante :** tests RTL de statuts, cinq icônes et confirmation sans phrase redondante ajoutés/modifiés, mais non exécutés ; vérifier rendu desktop/mobile, thème clair/sombre, lecteur d'écran, focus et touches clavier avant PR.

---

## M-006 — Preuve post-correction des deux fixtures HTTP (2026-10-28)

**À vérifier localement :** les deux échecs `CURRENT` / `REVIEW_REQUIRED` inversés dans `processSheet.http.test.js` provenaient de mutations de fixture contradictoires (nom vs quantité). Scénarios corrigés et assertions ajoutées pour snapshots, absence de mutations sous 400/409, remappage explicite, révisions et audit. Exécution utilisateur antérieure : 68/70 réussis ; nouvelle exécution **inconnue**. Relancer d'abord le fichier isolé, puis les huit fichiers M-006, lint et gates applicables avant d'envisager la fin du lot 3. Aucune extension Core ou lot 4.

---

## M-006 — Preuves de la règle « nom ou référence uniquement » (2026-10-28)

Nouveau contrat métier : les prix, quantités, fournisseurs, unités, ordre et données de production M-004 n'empêchent pas la validation M-006. Les changements de nom/référence d'ingrédient et les occurrences ambiguës imposent encore une revue explicite. Tests ajoutés/actualisés mais pas exécutés sur la machine de l'utilisateur. Vérifier les suites backend process/Supertest, RTL process-sheets, lint, build, E2E, `release:check`, ainsi que la non-perte d'affectations historiques, les révisions concurrentes, les permissions et le responsive de la barre sur une ligne. Lot 3 non validé.

---

## M-006 — Vérification post-correctif du test de tooltip Base UI (2026-10-28)

Le log utilisateur pré-correctif donne 111/112 tests frontend réussis, 1 échec sur l'hypothèse erronée de `role=tooltip` dans `process-sheet-control-panel.test.jsx`. Assertion remplacée par focus clavier + texte popup + état ouvert, avec tests additionnels d'absence d'action sous clic/Entrée/Espace pour les trois commandes indisponibles. Audit des 12 fichiers de tests M-006 : aucune autre assertion au rôle tooltip trouvée. **Dette de preuve :** relancer toute la suite frontend M-006, lint et build sur la machine Node 24 du projet. Ne pas annoncer 112/112 sans la sortie du test relancé.

---

## M-006 — Gate UI panneau de contrôle (2026-10-28)

**En attente de preuves d'exécution et de QA :** après regroupement des quatre actions dans `ProcessSheetControlPanel` et adoption de `aria-disabled` pour préserver l'accès aux tooltips, exécuter tests RTL M-006, lint frontend et build ; tester explicitement le non-déclenchement des callbacks sous clavier/souris sur les commandes indisponibles, le focus visible, l'usage tactile, les thèmes et le responsive. Le contrôle statique n'est pas un test vert. Lot 3 toujours non validé ; ne pas ouvrir le lot 4.

---

## M-006 — QA des commandes persistantes et info-bulles (2026-10-28)

**À vérifier localement :** `Actualiser la composition`, `Valider`, `Enregistrer` et `Confirmer l’actualisation` restent visibles dans les états habilité/non habilité, composition actuelle/décalée, parent en révision, brouillon local modifié, plan en chargement ou en erreur, cas d'associations incertaines. Vérifier que les contrôles `disabled` correspondent aux gardes backend, que les info-bulles restent utilisables clavier/tactile et que les modales ne perdent pas leurs noms/descriptions accessibles. Tests codés mais non exécutés. Périmètre UI M-006 uniquement, lot 3 non validé.

---

## M-006 — Vérification de réconciliation et UX de validation (2026-10-28)

**Code prêt pour revue, gates inconnues :** nouveau rapprochement entre validations officielles M-004, état courant M-006, correspondances de lignes et dialogues de résolution. Tests écrits mais non exécutés ; la récursion de permissions, la concurrence/rollback, les anciennes validations, l’absence de perte d'associations, la compatibilité Core et la QA accessible restent à démontrer. Document de référence : `docs/m006/M-006-RECONCILIATION.md`. Le lot 3 reste bloquant pour PR et lot 4.

---

## M-006 — Incident sanitizeFilter de validation (2026-10-28)

**Corrigé en code, vérification locale ouverte :** l'opérateur de filtre `$ne` sur le champ String `ProcessSheet.editorialState` causait une `CastError` lors de la validation avec `sanitizeFilter: true`. Remplacé dans le filtre atomique par l'égalité avec `DRAFT`. Le test HTTP reproduit la configuration Mongoose réelle et exige une validation réussie sans affectation exhaustive des ingrédients. Les tests, lint, build et la gate de release restent à exécuter ; la correction ne suffit pas à qualifier le lot 3 de validé. Le cycle de validation/revalidation et les permissions effectives doivent être confirmés sur la base locale.

**Amélioration UX distincte, non approuvée pour implémentation :** examiner plus tard un récapitulatif avant validation (obligations bloquantes versus alertes facultatives) et un compteur « non affectés », sans transformer l'absence d'association de certains ingrédients en erreur. Ne pas mélanger avec le correctif technique.

---

## M-006 — Lot 3 à valider localement (2026-10-28)

**Dette de vérification ouverte :** après correctifs de séparation des révisions process/brouillon et blocage d'une validation si révision M-004 ouverte, obtenir les preuves réelles Vitest backend + frontend, ESLint, build, RBAC/tenancy, gestion 409, E2E et `release:check`. Confirmer la base MongoDB ciblée et l'application de la migration existante `m006-process-validate-permission` avant toute nouvelle mutation de rôles. Aucune preuve de cette exécution n'a encore été fournie ; ne pas annoncer le lot 3 validé. Le lot 4 demeure bloqué.

---

# SAAS-FICHES-TECHNIQUES-GMS — Dettes actives et héritées
## GMS-M006-VALIDATION-CURRENT — Cycle courant sans historique (2026-10-27)

**Décision métier :** une Fiche process courante par Fiche technique, état Brouillon ou Validée ; validation explicite ; une modification métier réellement enregistrée sur une fiche validée repasse celle-ci en Brouillon ; revalidation ensuite. Aucune archive de versions M-006. Les versions officielles M-004 et les révisions de bibliothèque ne changent pas.

**Dette de conception bloquante avant lot 3 :** auditer les modèles persistés `ProcessSheet.currentValidatedState` (ObjectId historiquement prévu pour un état validé immuable), `ProcessSheet.sourceValidation` immutable et `ProcessSheetDraft`. Définir une stratégie d'évolution compatible avec les données existantes, sans inventer de valeur d'état ou de collection d'historique ; décider de la comparaison serveur de contenu normalisé avant d'invalider, du `expectedRevision` partagé validation/PUT et du traitement de la cohérence de composition M-004. Permission métier `process-sheet:validate` à cadrer dans le registre applicatif et migrations RBAC à ajouter si nécessaire. Tests unitaires/Zod, transaction MongoDB, Supertest, RTL, E2E et audit minimal requis.

**Séparation stricte :** la suppression autonome définitive est un lot distinct. Aucune mutation de DB, migration, permission ou route n'a été ajoutée par le lot 2 documentaire ; aucune gate locale verte n'est revendiquée.

---

## M-006 — choix d'une primitive adaptée aux menus d'actions (2026-10-27)

Le \`Select\` Base UI a été utilisé pour une action « Autre phase… » qui ouvre un Dialog ; le test jsdom de l'éditeur ne parvenait pas à ouvrir sa liste (\`aria-expanded=false\`). Plutôt que de continuer à modifier une sélection de valeur comme s'il s'agissait d'un menu d'actions, le composant réutilisable Popover/PopoverTrigger/PopoverContent du dépôt est maintenant utilisé avec des boutons, sans champ de recherche. Il reste à confirmer au travers des tests RTL réels (particulièrement les tests dépendant du helper \`addFreePhase\`) et des recettes clavier/mobile.

---

## Qualité M-006 — propagation de tests en cascade et hooks API non exportés (2026-10-27)

Douze échecs RTL observés dans \`process-sheet-draft-editor.test.jsx\` après changement de sélection de phase. Les scénarios partagent le helper de création qui échoue sur le menu Select non ouvert ; les erreurs sont groupées par cause. La conversion d'un Popover testé en Select shadcn/Base UI n'a pas réutilisé entièrement le contrat du composant du dépôt (options \`items\`, \`SelectValue\` dans le trigger icône). Les hooks RTK Query nouvellement créés étaient destructurés mais pas exportés, ce que les mocks de test masquaient. Ajouter une vérification de module API non mockée en build et test de composant autonome avant d'intégrer plusieurs scénarios. Risque à solder avant PR par logs locaux : tests frontend, lint, build, gate backend pertinente.

---

## Incident évité par gate — route M-006 ajoutée dans un commentaire (2026-10-27)

La branche M-006 a introduit \`processPhaseTitlesRouter\` sans l'enregistrer effectivement dans \`APPLICATION_BACKEND_ROUTE_MODULES\` : le descriptor se trouvait dans le bloc d'exemple commenté. L'appel GET/POST retournait 404. Correction métier ciblée et ajout d'un test de composition du registre, complémentaire aux tests HTTP Supertest de bout en bout. **Aucun constat de succès après correction tant que la gate locale n'est pas exécutée**. Cet incident souligne que la simple présence d'un import et d'un chemin en source ne suffit pas : contrôler l'inscription dans le tableau exécuté et le comportement HTTP avant PR.

---

## Dette de suivi — bootstrap des modèles de phases M-006 (2026-10-27)

**À requalifier après gates et QA :** le Core de création Workspace ne dispose pas d'un hook transactionnel métier dédié au provisionnement du catalogue M-006. Pour ne pas modifier le Core dans le SaaS dérivé, ce lot prévoit un runner de migration explicite pour les Workspaces existants et un provisionnement idempotent lors du premier GET des intitulés pour les Workspaces créés ensuite. Les lectures suivantes ne doivent ni réactiver un modèle archivé ni changer ses dates/révisions ; la concurrence initiale mérite une recette E2E sur MongoDB rs0.

**Amélioration générique éventuelle :** si plusieurs produits exigent des ressources initiales au moment de la transaction de création d'un Workspace, cadrer dans `saas-core-api` un point d'extension générique, le tester, le versionner, puis l'intégrer via upgrade Core. Ne pas incorporer ce hook directement dans `workspace.service.js` du produit M-006.

---



### GMS-M006-ILLUSTRATIONS — Illustrations et photos des étapes (décision du 2026-10-26)

**Statut : report fonctionnel explicite — hors M-006 V1, non implémenté.** Le propriétaire du produit a approuvé les recommandations fonctionnelles 21–35 du cadrage M-006, **à l'exception de toute mise en œuvre des illustrations**, dont le cadrage est repoussé. Aucun champ image/photo, stockage dédié, galerie, upload, affichage illustré ou intégration des photographies à l'impression ne doit être créé dans la V1 M-006, même à titre « préparatoire ».

Cadrage ultérieur indépendant requis : formats, taille/limites, ownership, stockage et rétention, permissions, import/suppression, affichage consultation et impression, sécurité et tests. Respecter le point d'extension fichiers Core réellement intégré plutôt que développer une infrastructure parallèle si un stockage est finalement nécessaire. Ne pas confondre ce report avec l'infographie synthétique et l'IA, également différées.

### GMS-M006-EDITOR — Editeur et validation du process (lot suivant)

**Dette/lot actif, non implémenté :** le brouillon 1:1 M-006 et la modale sont initialisés avec `phases: []` et composition validée M-004. La sauvegarde optimiste et les associations ingrédients aux phases/étapes existent désormais ; restent l'adoption contrôlée des modèles locaux/Workspace, les contrôles et durées simultanées, la **validation explicite du contenu courant sans historique de versions M-006**, l'invalidation de l'état Validée lors d'un changement enregistré, le décalage de composition, l'impression, la suppression autonome irréversible avec confirmation et la reprise inter-Dossier après validation M-004 cible. Les règles approuvées 21/26/28 **modifiées** le 2026-10-26 interdisent toute création M-006 sur M-004 en brouillon. Ne pas considérer la page de détail initiale comme un éditeur terminé. Tests/QA et gate du lot 4 restent à fournir.

### GMS-M006-DESIGN — Risques à résoudre avant implémentation (2026-10-26)

**Statut : vigilance de conception, lots ultérieurs M-006.** Les décisions 21–35, le contrat fonctionnel final et le lancement de l'implémentation sont approuvés le 2026-10-26. Le premier lot bibliothèques backend est engagé, sans résoudre encore ces risques. Identité de ligne M-004 : nouvelles validations enrichies avec `sourceLineId` (lot 2), mais **historiques anciens sans identifiant** et remappage entre versions toujours à traiter manuellement en cas d'ambiguïté ; vérifier la non-régression sur la suite locale complète. Auditer ensuite la copie inter-Dossier avec modèles locaux, la simultanéité des temps, les révisions bibliothèque, les cascades transactionnelles M-004 et le périmètre des métadonnées d'audit après suppression physique définitive. Les points sont repris dans `docs/m006/M-006-FICHES-PROCESS-CADRAGE-PROPOSITION.md`, section 16. Les traiter en conception technique sans modifier les versions M-004 historiques ni les primitives du Core.

**Statut :** source de vérité documentaire pour les dettes non résolues  
**Dernière mise à jour :** 2026-10-16  
**Périmètre :** application GMS, avec dettes historiques du Core conservées distinctement


### CI-GMS-231 — Attente asynchrone du drawer Trial (2026-10-24)

**Statut : correction validée par la `release:check` locale selon l'utilisateur ; gate GitHub de la prochaine PR Produit non exécutée.**
La Core Gate post-merge de la PR #49 (commit `ac0145b`, run
[40098823819](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/40098823819))
a échoué sur 1 test frontend sur 1 374 : le test d'accord de trial Platform
recherchait immédiatement le dialogue alors que `EntityDetailsDrawer` ouvre son
`Sheet` après un `requestAnimationFrame`. La gate de PR #49 était verte et le
code du test identique entre Core et Produit ; l'intermittence est fortement
suspectée, sans preuve de reproduction systématique.

**Exception Produit volontaire et limitée au test** : attente via
`screen.findByRole('dialog', { name: 'Accorder un trial' })`, sans changement de
production, d'API, d'animation ni de primitive Core. À vérifier en répétitions
ciblées puis via `npm run release:check` et la Core Gate de la prochaine PR.
Écart temporaire avec le test hérité du Core à réévaluer lors d'une maintenance
Core groupée ultérieure ; ne pas lancer de cycle de synchronisation Core
isolé pour ce seul cas.

---

### Audit BRIDOR 43279 reçu le 2026-10-22 — racine identifiée, QA à confirmer

Constat en base de développement : une preuve humaine valide de 36 pièces (conditionnement Article `0,120 KG × 36`) ne correspondait pas littéralement à la signature du tarif historique (`120 G × 36`) alors que leur contenu physique est identique. Tarif historique de 6,50 € / colis ; repli global de 0,20 € / pièce ; brouillon encore stocké `NO_PRICE`. Correctif sans migration : comparaison physique exacte des signatures conservées ; contrôle inchangé des réels changements de contenu/Produit. Tests unitaires et HTTP ajoutés, à exécuter localement. Vérifier après pull et audit que le Tarif fournisseur redevient applicable, puis cliquer « Actualiser les coûts » sur la Fiche brouillon. **Ne pas modifier le tarif ou les snapshots en base ; ne pas renouveler la preuve des 36 pièces.**

### QA complémentaire du 2026-10-22 — non résolue en données réelles

Exécuter l'audit en lecture seule du Croissant individuel PAI : preuve, signature du conditionnement actuel, snapshot tarifaire, politique et Prix applicable dans le Dossier, montant stocké dans la ligne de Fiche. Valider aussi la création provisoire à la volée et la conservation des preuves sans nouvelle confirmation. Les tests et gates restent à exécuter localement avant PR. Ne jamais corriger directement les historiques.

### Référence croissant historique — QA 2026-10-16

L'audit local a confirmé une modification `G` → `KG` sur « Croissant individuel PAI », toujours associée à BRIDOR réf. 43279 et à un tarif, mais sans brouillon ni validation. Ce changement **déjà effectué** ne doit pas être renormalisé automatiquement. La régularisation passe par une nouvelle Référence distincte en `UNIT` et un contrôle des associations, du prix et du conditionnement. Aucun changement de données n'a été automatisé. Suivi jusqu'à validation QA, reprise E2E et gates globaux.

**QA en attente du 2026-10-16 :** vérifier la correction `KG` → `UNIT` sur la même Référence « Croissant individuel PAI » après confirmation humaine, et reconfirmer 36 pièces pour l'Article BRIDOR. Vérifier le lien de contribution `PROVISIONAL` sans validation automatique ; en l'absence d'origine Workspace, ne pas créer de lien fictif. Valider les tests locaux, permissions Application Global, transaction, snapshots de prix et conservation des identifiants. Aucune donnée métier locale n'a été corrigée par ce commit.

## UNIT-CONSISTENCY — vérifications de données préalables à la livraison (2026-10-16)

- **À auditer localement** : unité réelle M-002 du Produit « Croissant individuel PAI » ; Articles/Tarifs/Fiches liés et existence de snapshots historiques. La branche ne réécrit aucune donnée de démonstration.
- **Non automatique** : requalification `G` → `UNIT` d'une Référence déjà utilisée ; préférer une nouvelle Référence si des brouillons ou validations existent. Garder des snapshots immuables.
- **Données héritées** : aucun tarif fournisseur dépourvu de `packagingSnapshot` n'est supposé disposer d'une preuve d'unités de recette ; ces tarifs devront être revus par le métier si nécessaire.
- **Hors lot** : pondération estimative des fruits/légumes ; conversion pièce/poids à partir de poids moyen ; hiérarchies de colis complexes ; traitement de lots dont les poids fluctuent.
- Gates locales, UX et tests E2E à valider. Pas de déclaration de réussite avant retour utilisateur.

---


---

## 1. Objet et hiérarchie

Ce document est le registre unique des dettes fonctionnelles, techniques, de conformité, de distribution et de préparation à la production encore actives.

En cas de contradiction :

```text
code + contraintes DB
→ tests réellement exécutés et validés
→ contrats / architecture / sécurité canoniques
→ DEBT.md
→ documentation opérationnelle
→ REPRISE-CURRENT.md
```

Les dettes clôturées sont conservées sous forme de synthèse ; leur historique détaillé reste dans Git.

Statuts autorisés :

```text
À CADRER
PLANIFIÉ
EN COURS
DIFFÉRÉ
CONDITIONNEL
BLOQUÉ
VALIDÉ
NON APPLICABLE
```

---

## 2. Gates

### 2.1 Core 1.0 finalisé

Le Core peut être considéré comme un socle générique stable lorsque ses responsabilités communes sont cohérentes, testées, documentées et suffisamment extensibles pour être dérivées puis mises à niveau.

### 2.2 SaaS dérivé prêt pour la production

Un produit dérivé doit en plus résoudre les dettes dépendant de son modèle commercial, de ses traitements, providers et infrastructure.

```text
Core 1.0 finalisé
≠
produit dérivé automatiquement production-ready
```

---

## 3. Synthèse des dettes

### 3.1 Trajectoire Core 1.0

D-017 — validation réelle de la création et de l’upgrade d’un SaaS dérivé pilote — est **VALIDÉE le 2026-09-17**.

La stratégie de distribution a été démontrée sur deux Release Candidates réelles et un dépôt pilote distinct :

```text
Core 1.0.0-rc.1
→ saas-core-derived-pilot
→ module métier catalog
→ évolution Core générique
→ Core 1.0.0-rc.2
→ merge Git réel dans le pilote
→ 0 conflit manuel
→ provenance RC2
→ Core Gate #11 post-merge : success
```

La dernière validation du pilote est :

```text
main pilote : fd7a31d6532898e951b02e75940c09de1eec63ea
Core Gate #11
run : 35243957546
conclusion : success
Run canonical Core gate : success
```

D-015 — versionnement, provenance, releases et discipline de migration du Core — est **VALIDÉE le 2026-09-17**.

D-016 — E2E Core avec Playwright — est **VALIDÉE le 2026-09-17** après intégration des E2E à la gate canonique, validation réelle de la `Core Gate` #19 sur le commit applicatif `e0fac2aa8126bf49f7ffa8747d1d93e7e551040e`, fusion de la PR #15 et validation post-merge de la `Core Gate` #22 sur `main` au commit `43f318d81c261c4c788f726b4ed4f83647a3c4d9`.

L’audit final architecture / sécurité / qualité n’a démontré aucun nouveau blocker applicatif Core 1.0. La synchronisation documentaire post-audit a été fusionnée via la PR #16 et le nouveau `main` `fe0c3821a7d2f9377066c98193df1e522131a0be` a été validé par la `Core Gate` #24 (`run 35217570669`).

Les blockers applicatifs génériques décidés avant le gel sont levés : D-002, D-011, D-015, D-016, D-017, D-021, D-022 et D-025 sont validées.

**D-020 n’est pas bloquante pour Core 1.0.** Sa validation fonctionnelle terrain est explicitement différée au déploiement de l’application métier avec des bêta-testeurs réels.

La publication stable `v1.0.0` a été exécutée selon D-015 le 2026-09-17. Le tag annoté `v1.0.0` cible `dfdd39a57c7fb1ec7e53ab7778a806fdc86f1dff`, la GitHub Release `390898671` est stable, et la Core Gate #38 (run `35248517242`) est verte sur ce même commit.

### 3.2 Non-blockers Core 1.0 mais blockers possibles d'un produit réel

```text
D-003 conformité / RGPD
D-004 Billing / Payment
D-005 observabilité
D-006 rétention / anonymisation réglementaire
D-007 stockage fichiers production
D-012 E2E du produit dérivé
D-013 configuration / déploiement production
```

### 3.3 Dettes différées ou conditionnelles

```text
D-008 notifications étendues
D-009 API Keys / Webhooks
D-010 authentification avancée — dont Google SSO
D-020 validation terrain invitation commerciale / onboarding bêta
D-023 demande gouvernée de capacité exceptionnelle de transfert de propriété — cible Core 1.1
D-024 console d’administration Platform contextualisée du Workspace — cible Core 1.1
GMS-TAX-001 TVA Produit / fiscalité d’achat — à cadrer avant tout besoin comptable/fiscal avancé
GMS-PRICING-002 calibration des Prix repères des 126 Références M-002 sans valeur dans le corpus v9 — DIFFÉRÉ
```

---

## 4. Dettes actives

### D-003 — RGPD, cookies, confidentialité et obligations légales

**Statut :** À CADRER  
**Périmètre :** application dérivée + mécanismes Core nécessaires  
**Blocage Core 1.0 :** non par défaut  
**Blocage production dérivée :** oui lorsque applicable

Références : `docs/compliance/COMPLIANCE.md` et `docs/compliance/rgpd-data-tracker-inventory.md`.

**Critère de clôture :** conformité technique/documentaire alignée sur les traitements réels.

### D-004 — Billing / Payment réel

**Statut :** À CADRER  
**Périmètre :** application dérivée payante  
**Blocage Core 1.0 :** non

`Subscription / entitlement ≠ encaissement / facture / autorité financière`. À cadrer selon le produit : provider, identité facturée, idempotence, échecs, remboursements, prorata/remises, fiscalité, factures et audit. Les données de carte ne sont jamais stockées par le Core.

### D-005 — Observabilité technique de production

**Statut :** À CADRER  
**Blocage Core 1.0 :** non

`AuditLog` ne remplace pas le monitoring technique. Prévoir selon l'infrastructure : erreurs 5xx, latence, MongoDB, SMTP, jobs, Files/antivirus, frontend, `requestId`, métriques et alertes.

### D-006 — Rétention, anonymisation et suppression réglementaire

**Statut :** À CADRER  
**Blocage Core 1.0 :** non comme politique juridique universelle

```text
D-006 = politique produit/juridique
D-019 = moteur d'exécution générique validé
```

### D-007 — Stockage et exploitation des fichiers en production

**Statut :** À CADRER  
**Blocage Core 1.0 :** non

À valider selon le déploiement : provider/volume persistant, sauvegarde/restauration, chiffrement, disponibilité, suppression physique, rétention, antivirus, quotas/coûts et localisation des données.

### D-008 — Notifications et communications transactionnelles étendues

**Statut :** CONDITIONNEL — besoin Produit identifié, aucune primitive parallèle créée  
**Blocage Core 1.0 :** non

À traiter seulement si un produit dépasse les emails transactionnels déjà fournis.

Audit Produit du 2026-10-03 : la gouvernance M-002 nécessite un signal visible
lorsque des éléments attendent une intervention globale. Le Bloc B couvre ce
besoin immédiat par une file et un compteur in-app `À contrôler`.

Le Core v1.2.1 ne fournit pas de primitive générique de notification
applicative persistée avec état lu/non lu. Le produit dérivé ne crée donc pas
de modèle `Notification` spécifique. Si un besoin de notification persistée,
distribuée ou multi-canal est confirmé, il doit être cadré comme évolution
générique Core, versionné dans `saas-core-api`, puis réintégré au produit.

**Transmission du 2026-10-23 — pièces jointes e-mail :** le Produit sait
exporter ses Fiches techniques validées en PDF/XLSX/CSV. L'envoi automatique
du PDF est différé ; la proposition d'évolution du contrat générique
`sendEmail` (pièces jointes de taille et nombre bornés, contenu en mémoire,
sécurité Nodemailer, échecs, audit) doit être cadrée dans le dépôt
`saas-core-api` au titre de sa dette D-008 **après** clôture du frontend.
Cette extension n'est ni implémentée, ni committée, ni publiée dans le Core.
Le Produit ne doit pas créer de transport SMTP parallèle.
L'audit de la branche historique `fix/m001-final-ux-review` reste distinct
et différé.

### D-009 — API Keys et Webhooks

**Statut :** CONDITIONNEL  
**Blocage Core 1.0 :** non

Si applicable : secrets jamais en clair, scopes, expiration/révocation, audit, rate limiting, signatures, retry, SSRF, validation stricte des URLs et idempotence.

### D-010 — Authentification avancée

**Statut :** CONDITIONNEL  
**Périmètre :** application dérivée / évolution Core motivée  
**Blocage Core 1.0 :** non

Google SSO reste volontairement ici et ne bloque pas Core 1.0. Son ajout futur devra traiter OpenID Connect/OAuth, liaison d'identité avec un compte local existant, collisions d'email, révocation, coexistence de plusieurs méthodes de connexion et séparation stricte entre identité externe et autorisations internes.

MFA, passkeys, SSO entreprise ou autres providers ne sont pas ajoutés uniquement par anticipation.

### D-012 — Tests E2E de chaque application dérivée

**Statut :** PLANIFIÉ par module — checkpoint M-001 VALIDÉ le 2026-09-22  
**Blocage Core 1.0 :** non — D-016 couvre uniquement le Core générique  
**Blocage M-001 :** oui pour la clôture de l'implémentation

Chaque dérivé doit couvrir ses parcours métier/transversaux critiques propres.

Pour M-001, le périmètre Playwright validé est volontairement limité à quatre parcours :

```text
1. Owner → création Dossier → drawer → vraie page de travail
2. affectation réelle d'un membre autorisé
3. isolation Dossier pour un membre sans grant
4. suppression → révocation grants → restauration PAUSED sans restauration des accès
```

Contrat détaillé :

```text
docs/m001/M-001-TEST-STRATEGY.md
```

Checkpoint M-001 validé : les quatre parcours métier sont intégrés au corpus Playwright, l'exécution locale finale compte 11/11 tests verts et la Core Gate #101 est `success` sur le head applicatif `79cfe24579e4b39232835fd156009d6f038d9465`.

M-002 conserve ses deux parcours Playwright critiques : (1) contribution Workspace puis revue/approbation par l’autorité Application Global ; (2) création directe par une autorité Application Global explicitement habilitée.

M-004 ajoute cinq parcours Playwright critiques : (1) Référence Produit globale non favorite composable et calculable ; (2) ambiguïté Article, changement de prix, actualisation automatique puis validation ; (3) copie inter-Dossier sans finance source ; (4) quota bloquant création/copie sans bloquer la modification ; (5) corbeille, restauration et purge avec quota conservé jusqu’à la purge.

Checkpoint de clôture M-002 à M-004 du 2026-09-30 :

~~~text
lint / tests globaux / build : verts localement
E2E Playwright : 22/22 verts
PR #25 : fusionnée
Core Gate PR #145 : success
merge : 588612ba987c4a91951d4939231f9f44881c50d8
Core Gate post-merge #146 : success
~~~

D-012 reste une responsabilité permanente de chaque futur module métier, mais les preuves E2E M-001 à M-004 actuellement livrées sont validées.

Checkpoint M-005 actualisé le 2026-10-08 :

~~~text
Atelier d'optimisation M-005
→ tests backend, frontend et E2E ajoutés au lot
→ PR #39 fusionnée sur main
→ merge : 5d0a3d9692343d60ccfec0e46759383d595680dd
→ Core Gate post-merge : résultat non vérifié dans cette révision documentaire
~~~

La fusion est établie, mais ne suffit pas à prouver le succès de tous les tests. Vérifier la Core Gate post-merge et conserver cette réserve tant que son résultat n'est pas disponible. D-012 continue de s'appliquer aux futurs modules métier ; cette actualisation n'ouvre pas de nouvelle dette fonctionnelle M-005.

### GMS-UX-001 — Raffinements visuels post-M-002

**Statut :** CONDITIONNEL  
**Périmètre :** produit `saas-fiches-techniques-gms` — M-002  
**Blocage M-002 :** non

Le périmètre fonctionnel M-002 est gelé. Des raffinements purement visuels ou ergonomiques peuvent être traités après fusion lorsqu'un défaut concret est observé.

Cette dette n'autorise pas à modifier sous couvert de design :

- modèle ou contraintes DB Produit ;
- contrats API ;
- règles de déduplication/import ;
- permissions ou capabilities ;
- frontière M-002 / M-003 ;
- sémantique métier des Références Produit.

Une régression fonctionnelle réelle doit être corrigée comme telle ; une nouvelle fonctionnalité doit être recadrée dans le module approprié.



### GMS-UX-002 — Référentiel Produits Platform : catégories et lisibilité du tableau

**Statut :** VALIDÉ — traité avant M-004  
**Périmètre :** produit `saas-fiches-techniques-gms` — M-002 / Platform / Référentiel Produits  
**Blocage M-004 :** levé

Le lot a été traité et fusionné via la PR #24. Le `main` vérifié au commit `b479b217815fad885f233e98b8f3145656641352` porte les corrections UX correspondantes et son Core Gate est vert. GMS-UX-002 ne bloque plus M-004.

### Constat A — onglet Catégories

- dans `Platform → Référentiel Produits → Catégories`, la colonne `Statut` apporte peu d'information opérationnelle par rapport à l'action de cycle de vie disponible ;
- la liste des catégories ne fournit actuellement aucun indicateur du nombre de Produits qui leur sont affectés ;
- le backend refuse l'archivage d'une catégorie dès qu'au moins un Produit actif lui est encore affecté, avec un conflit `409` ;
- l'utilisateur découvre donc cette dépendance seulement au moment de l'archivage et ne dispose pas, depuis l'onglet Catégories, d'un chemin direct pour identifier les Produits concernés ;
- l'action de cycle de vie utilise encore un bouton texte `Archiver / Réactiver`, contrairement à la convention d'actions de tableau reposant sur `ActionIconButton` + icône + infobulle.

### Constat B — onglet Référentiel / lisibilité des colonnes

Finalité métier confirmée de la surface Platform :

```text
Platform → Référentiel Produits
→ gouverner et mettre à disposition un référentiel Produit global
→ fournir des Produits utilisables pour tester le SaaS
→ fournir un socle lorsque le Workspace ne dispose pas encore de son propre catalogue ou de suffisamment de données
→ ne pas devenir une vue analytique détaillée du modèle Produit
```

Conséquence UX : le tableau principal doit rester volontairement sobre. Une donnée ne doit être affichée en permanence que si elle aide réellement l'administrateur à gouverner ce référentiel global.

Le modèle M-002 distingue volontairement :

```text
CanonicalProduct
→ concept Produit global

ProductVariant
→ rôle métier actif = Référence Produit exploitable
```

La colonne frontend actuellement intitulée `Références` correspond donc techniquement aux `ProductVariant` du Produit. Cette donnée est légitime et ne doit pas être supprimée sans revoir le besoin de gouvernance Platform.

En revanche, l'UI actuelle prête à confusion :

- l'intitulé court `Références` ne permet pas de comprendre immédiatement qu'il s'agit des **Références Produit exploitables** et non de références fournisseur M-003 ;
- pour un Produit simple dont la première Référence porte le même nom, par exemple `Abricot → Abricot`, la ligne donne une impression de duplication ;
- chaque Référence est actuellement rendue dans un `div` bordé `rounded-md border ... p-3` à l'intérieur de la cellule du `DataTable`, ce qui produit visuellement une « carte dans le tableau » et brouille la hiérarchie de lecture ;
- ce `div` n'est pas un problème HTML ou de structure de données en soi : une cellule `td` peut contenir un conteneur bloc et `DataTable` accepte un ReactNode ; le problème identifié est **UX / lisibilité**, pas une invalidité technique ;
- les alias sont actuellement affichés sous le nom du Produit via un texte du type `Aucun synonyme métier` ou la liste des synonymes. Cette information n'a pas d'utilité opérationnelle suffisante dans la liste principale et crée du bruit visuel ;
- les alias restent une donnée conservée : ils participent notamment à la recherche et à la déduplication. La dette porte sur leur **projection dans le tableau**, pas sur leur suppression du modèle ;
- la vue Platform regroupe actuellement un `CanonicalProduct` par ligne et affiche ses 0..n `ProductVariant` dans la même cellule. Ce regroupement explique le conteneur interne mais doit être réévalué visuellement ;
- le contrat Workspace impose déjà une vue plus opérationnelle où une ligne représente une Référence Produit exploitable. La vue Platform peut conserver une logique de gouvernance différente, mais cette différence doit être compréhensible et explicitement assumée.

### Cible UX à cadrer et implémenter

#### Catégories

1. remplacer la colonne `Statut` par un indicateur d'usage plus utile, au minimum le nombre de **Produits actifs** affectés à chaque catégorie, car ce nombre correspond à la règle backend qui bloque l'archivage ;
2. décider pendant le cadrage si un compteur total incluant les Produits archivés apporte une valeur supplémentaire ou si le compteur actif suffit ;
3. permettre depuis la catégorie d'accéder facilement aux Produits qui empêchent son archivage, idéalement en ouvrant l'onglet Référentiel filtré sur cette catégorie, plutôt que de laisser l'utilisateur face à un simple message bloquant ;
4. conserver l'invariant backend : aucune catégorie contenant un Produit actif ne peut être archivée ;
5. aligner les actions de cycle de vie sur le design partagé :
   - `Archive` + infobulle `Archiver` ;
   - `RotateCcw` + infobulle `Réactiver` ;
   - `ActionIconButton` dans `DataTableActions`.

#### Tableau Référentiel

6. afficher dans la cellule `Produit` uniquement le nom métier du Produit ; ne plus afficher les alias/synonymes sous le nom dans la liste principale ;
7. conserver les alias dans le modèle, la recherche, la déduplication et les écrans de détail/édition lorsque cela est pertinent ;
8. supprimer la colonne `Références` si la projection suivante est validée :
   - le nom du Produit devient le point d'accès à une infobulle ;
   - au survol **et au focus clavier** du nom, l'infobulle liste les Références Produit exploitables associées ;
   - si aucune Référence Produit n'existe, l'infobulle peut indiquer cette absence sans ajouter une colonne permanente ;
   - l'infobulle reste informative : les actions et détails importants doivent rester accessibles sans dépendre exclusivement du survol ;
9. conserver la distinction métier `CanonicalProduct / ProductVariant` : une simplification visuelle ne doit pas fusionner ces deux identités ;
10. supprimer l'effet « carte dans la cellule » actuellement produit par les conteneurs bordés des Références ;
11. éviter toute ambiguïté avec les **références fournisseur** de M-003 : lorsqu'une Référence Produit doit être nommée, employer explicitement `Référence Produit` ;
12. vérifier l'utilité réelle de chaque colonne du tableau Platform selon sa finalité de gouvernance globale ; ne conserver aucune donnée secondaire sans utilité opérationnelle démontrée ;
13. conserver `DataTable` partagé et ses conventions ; ne pas créer un tableau spécifique au Référentiel Produits ;
14. ajouter les tests backend/frontend nécessaires pour le compteur de catégories, la navigation contextualisée, les actions de cycle de vie, l'accessibilité de l'infobulle et la projection retenue du tableau Référentiel.

### Impact technique attendu

- faire évoluer la projection/liste des catégories côté backend pour exposer un compteur calculé sans requête N+1 ;
- adapter le contrat RTK Query / sérialisation concerné ;
- adapter `product-reference-page.jsx` et ses tests ;
- la revue du tableau Référentiel peut rester purement frontend si aucune nouvelle donnée n'est requise par la projection retenue ;
- ne pas modifier les invariants M-002 de catégorie, de Produit, de Référence Produit ou d'archivage sous couvert de cette amélioration UX.

### Qualification de blocage

Les constats actuels ne bloquent pas M-003 :

- la distinction `CanonicalProduct / ProductVariant` est cohérente avec le contrat M-002 ;
- la colonne `Références` affiche bien des données existantes et cohérentes ;
- le conteneur `div` dans la cellule est valide techniquement ;
- aucune perte de donnée ni corruption de modèle n'est identifiée ;
- le défaut porte sur la compréhension, la densité visuelle et la capacité d'action de l'utilisateur Platform.

Cette dette ne doit pas être implémentée sur la branche M-003 : elle appartient au périmètre M-002 et sera traitée dans un lot cohérent après livraison de M-003.

### GMS-M002-CATEGORY-NEAR-DUPLICATES — Rapprochement des catégories similaires

**Statut : PARTIELLEMENT TRAITÉ — suivi QA et robustesse**

Le lot UI/UX du 2026-10-23 introduit des suggestions backend de catégories exactes/proches avec `isNearDuplicateKey`, y compris archivées, et une confirmation humaine explicite vérifiée par le service lors de la création/du renommage (`reviewedCandidateIds`). L'index MongoDB unique conserve la protection contre les collisions exactes ; aucune fusion automatique.

À vérifier avant livraison : tests locaux de faux positifs et volumétrie d'une taxonomie qui grandit, transactions concurrentes créant des catégories proches, lisibilité et accessibilité des suggestions au clavier. Une distance orthographique ne prouve pas que deux catégories soient identiques.

---

### GMS-CORE-UX-002 — Superposition des menus Popover dans les drawers

**Statut : DIFFÉRÉ — candidat Core, aucun upgrade engagé**

Le menu partagé `TableRowActionsMenu` est rendu via la primitive Core
`PopoverContent` en portail sur la couche `--layer-flyout` (70), tandis
que le panneau `Sheet` utilise `--layer-drawer` (90/91). Dans le drawer
M-002, les actions apparaissent derrière le panneau au lieu d'être visibles.

Le lot UI/UX du 2026-10-23 utilise un correctif CSS **strictement ciblé**
sur le menu des Variétés/Caractéristiques M-002, sans altérer la primitive
Core. Recette réelle obligatoire : visibilité, clic, clavier, défilement,
disposition mobile et priorité sous les boîtes de dialogue.

Une solution générique robuste (couche ou conteneur de portail contextualisé)
sera étudiée séparément dans `saas-core-api`, selon la gouvernance des upgrades.
Ne pas mêler à D-008 communications/pièces jointes ; retirer le CSS ciblé
uniquement après intégration et tests d'un mécanisme Core validé.

---

### GMS-CORE-UX-001 — Canoniser le survol de ligne dans DataTable

**Statut :** DIFFÉRÉ / ACCEPTÉ — décision confirmée le 2026-09-28 ; à traiter dans un vrai lot Core UI/UX  
**Périmètre :** Core / composant partagé `DataTable`  
**Blocage M-003 :** non

Le composant partagé `DataTable` centralise déjà structure, densité et espacements, mais le survol de ligne reste actuellement fourni par les features via `rowClassName`.

La convention UX produit impose pourtant un survol de ligne homogène pour faciliter le repérage visuel dans les listes. Cette règle doit à terme devenir une convention native de `DataTable`, avec revue globale des autres conventions visuelles des tableaux lors d'un vrai lot Core dédié.

En attendant ce lot :

- aucun composant tableau métier parallèle n'est créé ;
- les features continuent d'utiliser `DataTable` ;
- `rowClassName="transition-colors hover:bg-muted/50"` peut rester utilisé pour préserver l'UX attendue ;
- aucun micro-versionnement Core n'est déclenché uniquement pour déplacer cette classe ;
- les styles structurels de tableau ne doivent pas être redéfinis écran par écran dans le produit ;
- M-003 doit conserver le composant partagé et ses points d'extension existants, sans créer un variant de tableau métier ;
- le futur traitement devra être regroupé avec une revue réelle et globale des conventions UI/UX du `DataTable` Core.

### GMS-TAX-001 — TVA Produit / fiscalité d’achat

**Statut :** À CADRER  \
**Périmètre :** produit `saas-fiches-techniques-gms` — M-002 / M-003 / M-004 / éventuels futurs flux Achats et comptables  \
**Blocage M-004 :** non  \
**Prérequis futur :** oui avant toute conception ou implémentation d’une éventuelle fonctionnalité de gestion des achats, factures d’achat ou TVA déductible

Le contrat M-004 porte actuellement une **TVA de vente au niveau de la Fiche technique**, utilisée pour convertir l’économie de la Fiche de HT vers TTC. Les coûts d’achat exploités par M-003 et M-004 restent calculés en HT.

Le modèle actif `ProductVariant` M-002 ne porte actuellement aucun taux de TVA Produit et le contrat M-002 validé ne définit pas cette donnée. M-003 ne modélise pas non plus, à ce stade, une fiscalité d’achat par Article/Tarif.

Cette absence ne bloque pas la valorisation M-004 actuelle. En revanche, **GMS-TAX-001 doit être cadrée explicitement avant tout futur module Achats** afin d’éviter qu’une logique de TVA insuffisante soit figée dans les Produits, Articles fournisseur, factures ou snapshots comptables. La fonctionnalité Achats reste éventuelle et hors périmètre actuel ; cette dette constitue seulement un prérequis d’architecture si elle est décidée ultérieurement.

Le futur cadrage devra notamment étudier, sans préjuger de la solution finale, la pertinence d’un référentiel fiscal global et versionné, les dates d’effet des taux, leur portée territoriale, l’autorité de modification et la séparation entre taux légal, classification fiscale et taux réellement appliqué à une opération.

Cette dette fonctionnelle doit être résolue avant tout besoin futur de :

- gestion des achats / commandes / réceptions lorsque le périmètre fiscal devient nécessaire ;
- comptabilité d’achat ;
- TVA déductible ;
- exports comptables ou fiscaux ;
- rapprochement facture avec ventilation de taxes ;
- distinction fiscale entre denrées, boissons, économat ou autres familles ;
- historisation d’un taux fiscal susceptible d’évoluer dans le temps.

Le cadrage devra déterminer explicitement l’autorité de cette donnée sans l’inventer par anticipation :

```text
ProductVariant M-002 ?
SupplierArticle M-003 ?
Tarif / Prix facturé M-003 ?
règle fiscale contextualisée et datée ?
combinaison de plusieurs niveaux ?
```

Points obligatoires du futur cadrage :

1. distinguer clairement TVA de vente de la Fiche et TVA d’achat ;
2. déterminer l’ownership et la portée de la donnée fiscale ;
3. définir les dates d’effet et l’historisation ;
4. définir le comportement lorsqu’un Produit/Article peut relever de plusieurs taux selon son usage ou son contexte ;
5. préserver les snapshots historiques et éviter toute réécriture rétroactive ;
6. définir les impacts import catalogue, factures, exports et comptabilité ;
7. ne modifier M-002, M-003 ou M-004 qu’après validation d’un contrat dédié ;
8. définir le lien avec un éventuel futur module Achats sans créer aujourd’hui de modèle ou de dépendance anticipée ;
9. distinguer un référentiel de taux légal de la règle métier qui détermine le taux applicable à une opération réelle.

Aucune valeur de TVA Produit ne doit être ajoutée silencieusement au modèle actuel sous couvert de M-004.

### D-013 — Configuration et déploiement de production

**Statut :** À CADRER  
**Blocage Core 1.0 :** non

Variables/secrets, HTTPS, reverse proxy, CORS, cookies, MongoDB/backups, migrations/indexes, SMTP, stockage, antivirus, jobs, health/readiness, monitoring et rollback. Référence : `docs/operations/OPERATIONS.md`.

### D-020 — Invitation commerciale client et offres privées de découverte

**Statut :** DIFFÉRÉ — validation terrain sur application dérivée / bêta  
**Périmètre :** Core — onboarding commercial générique  
**Blocage Core 1.0 :** non

Contrat : `docs/contracts/COMMERCIAL-INVITATIONS.md`.

`PlatformInvitation` reste réservé aux collaborateurs internes ; `CommercialInvitation` aux prospects/futurs clients/bêta-testeurs. Offre privée via Plan non public, snapshot serveur, dérive significative refusée, token aléatoire/hash SHA-256, rotation au resend, révocation, permissions Platform dédiées, acceptation authentifiée et atomique, audit. Les règles trial/open-ended restent celles du contrat canonique.

Le code, les contrats et les tests automatisés déjà validés sont considérés suffisants pour ne plus bloquer le versionnement du Core. La validation fonctionnelle finale est volontairement reportée à des conditions réelles, lors du déploiement de l’application métier avec bêta-testeurs : un parcours d’intégration Platform et un parcours d’intégration Workspace/onboarding client seront alors vérifiés sur l’environnement réel applicable.

Cette reclassification ne transforme pas une validation non exécutée en validation réussie. Toute anomalie découverte pendant la bêta devra être corrigée et, si nécessaire, rouvrir D-020 ou créer une dette dédiée.

### D-023 — Demande gouvernée de capacité exceptionnelle de transfert de propriété

**Statut :** DIFFÉRÉ — cible Core 1.1  
**Blocage Core 1.0 :** non

Le mécanisme bas niveau v1 reste fermé par défaut, réservé à l’autorisation Platform prévue, borné dans le temps, révocable et single-use. Aucun bouton owner `Demander capacité de transfert` n’est ajouté avant D-023.

Cible Core 1.1 : demande owner persistée et auditée, file Platform bornée par permission, revalidation d’éligibilité à chaque étape, refus structurés, création de l’autorisation temporaire existante sans ressaisie d’identité/workspace, audit complet et tests concurrence/E2E.

### D-024 — Console d’administration Platform contextualisée du Workspace

**Statut :** DIFFÉRÉ — cible Core 1.1  
**Blocage Core 1.0 :** non

Spécification : `docs/debt/D-024-platform-workspace-control-center.md`.

Le drawer Workspace doit évoluer après Core 1.0 vers une console contextualisée : vue d’ensemble, abonnement, dérogations, administration et alertes/activité. Les pages Platform globales restent disponibles ; RTK Query, permissions et validations backend restent les autorités ; aucune logique métier ne doit être dupliquée.

---

## 5. Dettes clôturées récemment — D-015 / D-016 / D-017 / D-025

### D-015 — Versionnement, provenance, releases et discipline de migration du Core

**Statut :** VALIDÉ — 2026-09-17  
**Périmètre :** Core / distribution  
**Blocage Core 1.0 :** levé pour D-015

État validé, résumé : identité machine-readable du Core, SemVer et canaux de release, provenance des dérivés, manifest et politique de migrations, vérifications `release:verify` / `release:check`, workflow GitHub Actions `Core Gate`, ruleset `Main protection`, PR obligatoire et status check obligatoire.

D-015 définit le processus utilisé pour publier les RC de D-017 puis la release stable `v1.0.0`; ce processus a été appliqué jusqu’à la validation post-merge et à la publication du tag/release stable.

### D-016 — E2E du Core avec Playwright

**Statut :** VALIDÉ — 2026-09-17  
**Périmètre :** parcours navigateur critiques du Core  
**Blocage Core 1.0 :** levé pour D-016

État validé :

- package `e2e/` autonome avec Playwright `1.63.0` et Chromium ;
- base MongoDB E2E dédiée et garde stricte imposant le suffixe `_e2e_test` avant tout nettoyage ;
- préparation déterministe de la base avant les scénarios ;
- backend E2E et frontend E2E isolés ;
- exécution séquentielle (`workers: 1`) pour préserver le déterminisme des parcours ;
- `npm run test:e2e` intégré à `npm run release:check` ;
- installation Playwright et exécution de la gate intégrées au workflow `Core Gate` ;
- parcours navigateur validés : inscription, connexion, restauration de session, logout et protection post-logout, création du premier workspace, modification persistée du workspace, modification persistée du profil, archivage réel d’un workspace jetable, fermeture réelle d’un compte jetable avec révocation de session ;
- `Core Gate` #19 (`run 35210282566`) terminée avec succès sur `e0fac2aa8126bf49f7ffa8747d1d93e7e551040e` avant la clôture documentaire ;
- PR #15 fusionnée dans `main` ;
- `Core Gate` #22 (`run 35212998693`) terminée avec succès sur le merge commit `43f318d81c261c4c788f726b4ed4f83647a3c4d9`.

Audit lifecycle final :

```text
Workspace
GET  /api/workspaces/:workspaceId/closure-impact
POST /api/workspaces/:workspaceId/archive

Account
GET  /api/users/me/closure-impact
POST /api/users/me/closure
```

Ces opérations sont de vrais contrats Core consommés par le frontend. Les anciennes routes `DELETE` proposées dans la notice initiale ne décrivent pas le contrat courant lorsqu’elles sont contredites par le code.

Le nettoyage de fixtures E2E est distinct des fonctionnalités utilisateur : le setup technique vide uniquement la base MongoDB explicitement dédiée E2E. Aucun helper de nettoyage n’est utilisé comme preuve d’un contrat d’archivage ou de fermeture.

La couverture Playwright reste volontairement une couche de parcours navigateur, pas une duplication de tous les invariants déjà vérifiés par les tests backend/frontend spécialisés. Isolation multi-tenant, RBAC, entitlement/quota, administration Platform, Files, sécurité et centre d’aide conservent leurs tests dédiés ; un scénario navigateur n’est ajouté que lorsqu’il apporte une vérification d’intégration utilisateur réellement distincte.

### D-017 — Validation réelle de la dérivation et de l’upgrade du Core

**Statut :** VALIDÉ — 2026-09-17  
**Périmètre :** Core 1.0 / distribution / SaaS dérivé pilote  
**Blocage Core 1.0 :** levé pour D-017  
**Bilan détaillé :** `docs/debt/D-017-derived-saas-upgrade-validation.md`

État validé, résumé :

- RC1 réelle `v1.0.0-rc.1` sur `432fcfd88cd185234e6317a27df0d3d458f93f28` ;
- dépôt `greg44500/saas-core-derived-pilot` créé avec historique Git commun ;
- provenance initiale explicite ;
- module métier `catalog` séparé avec backend, Zod, RBAC, capability, RTK Query, route/navigation/widget frontend et aide métier ;
- migration métier de backfill des permissions des rôles système conservée dans le dérivé ;
- évolution Core générique réelle fusionnée par la PR Core #20 ;
- RC2 réelle `v1.0.0-rc.2` sur `5c61c7066eeb56460adb164ba39ae0a0462bef53` ;
- upgrade réalisé par `git fetch upstream-core --tags` puis `git merge v1.0.0-rc.2` ;
- merge Core → pilote `c654c3e4e3b3f4821b9bd210cb3b21e2afbe37ea` ;
- `MERGE_CONFLICT_COUNT=0` ;
- aucun changement fonctionnel du module `catalog` requis ;
- revue explicite migrations/configuration/dépendances : aucune migration Core, variable d’environnement, dépendance ou évolution DB nouvelle dans RC2 ;
- `core-origin.json` mis à jour seulement après validation de l’upgrade ;
- Core Gate #9 `success` avant provenance finale ;
- Core Gate #10 `success` après provenance RC2 ;
- PR pilote #3 fusionnée ;
- `main` pilote `fd7a31d6532898e951b02e75940c09de1eec63ea` validé par Core Gate #11, run `35243957546`, `success` ;
- extension du centre d’aide métier validée sans réécriture du corpus Core ;
- aucune anomalie découverte ne reste blocker Core 1.0.

D-017 valide la stratégie de dérivation/upgrade. Elle ne rend pas un produit dérivé automatiquement production-ready.

### D-025 — Centre d’aide sécurisé Workspace / Platform

**Statut :** VALIDÉ — 2026-09-16  
**Blocage Core 1.0 :** levé pour D-025  
**Spécification :** `docs/debt/D-025-secure-help-center.md`

État validé, résumé : centres d’aide Workspace et Platform distincts, projection serveur, filtrage par autorisations effectives, point d’extension métier, recherche locale sur catalogue autorisé, navigation accessible et contenus versionnés avec le Core.

---

## 6. Dettes clôturées — références

```text
D-001 fermeture Account / Workspace                         VALIDÉ
D-002 corbeille / restauration / suppression Files          VALIDÉ — 2026-09-15
D-011 Design System + préférences                           VALIDÉ — 2026-09-10
D-014 points d'extension métier                             VALIDÉ
D-015 versionnement / provenance / release / migrations     VALIDÉ — 2026-09-17
D-016 Playwright E2E Core                                   VALIDÉ — 2026-09-17
D-017 dérivation + upgrade réel SaaS pilote                 VALIDÉ — 2026-09-17
D-018 Équipe Platform / RBAC / invitations                  VALIDÉ
D-019 moteur sécurisé de rétention / purge Core             VALIDÉ
D-021 gate sécurité Auth / invitations / tokens             VALIDÉ — 2026-09-12
D-022 intégrité Entitlement Override Groups                 VALIDÉ — 2026-09-12
D-025 centre d’aide Workspace / Platform sécurisé           VALIDÉ — 2026-09-16
DOC-CODE-1 documentation source                             VALIDÉ
```

Le détail historique de ces lots reste consultable dans Git et dans leurs documents canoniques dédiés lorsqu’ils existent.

---

## 7. Ordre de traitement recommandé

La trajectoire Core 1.0 est désormais clôturée :

```text
D-025 centre d’aide Workspace / Platform sécurisé           VALIDÉ — 2026-09-16
D-020 invitation commerciale / validation terrain           DIFFÉRÉ — non bloquant Core 1.0
→ gate globale pré-D-015                                    VALIDÉE — 2026-09-16
→ D-015 release governance / provenance / migrations        VALIDÉE — 2026-09-17
→ D-016 Playwright E2E Core                                 VALIDÉE — 2026-09-17
→ audit final architecture / sécurité / qualité             TERMINÉ
→ synchronisation documentaire post-audit                   VALIDÉE / fusionnée — PR #16
→ D-017 dérivation + upgrade pilote                         VALIDÉE — 2026-09-17
→ clôture documentaire D-017                                VALIDÉE
→ préparation release stable Core 1.0.0                     VALIDÉE
→ Core Gate stable post-merge #38                           VALIDÉE — run 35248517242
→ tag annoté / GitHub Release v1.0.0                        PUBLIÉS — 2026-09-17
```

Après `v1.0.0`, les trajectoires ne doivent pas être mélangées :

```text
Core 1.1
→ D-023 demande gouvernée de transfert de propriété
→ D-024 console Platform contextualisée du Workspace

SaaS dérivés réels
→ reclassification des dettes produit / production applicables
→ D-012 E2E métier propres au produit
→ D-020 validation terrain invitation/onboarding lorsqu’elle devient applicable

Infrastructure / production
→ D-005 observabilité
→ D-007 stockage fichiers production
→ D-013 configuration / déploiement
→ autres obligations D-003 / D-004 / D-006 selon le produit réel
```

---

## 8. Gates de référence

### Gate globale pré-D-015

HEAD applicatif :

```text
3f645b231ea6c80e77275dfd8b838d2ecba479fa
```

Résultats communiqués : backend lint/tests, frontend lint/tests/build et parcours critiques manuels verts.

### Gate D-015

```text
HEAD validé : 759cb9589d31ad083d78fbf5a892d432718ad526
workflow : Core Gate
run : 35192502978
conclusion : success
```

### Gate D-016 avant clôture documentaire

```text
HEAD validé : e0fac2aa8126bf49f7ffa8747d1d93e7e551040e
workflow : Core Gate
run : 35210282566
run number : 19
conclusion : success
```

### Gate D-016 post-merge sur `main`

```text
HEAD validé : 43f318d81c261c4c788f726b4ed4f83647a3c4d9
workflow : Core Gate
run : 35212998693
run number : 22
conclusion : success
```

### Gate post-synchronisation documentaire / démarrage D-017

```text
HEAD validé : fe0c3821a7d2f9377066c98193df1e522131a0be
workflow : Core Gate
run : 35217570669
run number : 24
conclusion : success
```

### Core RC2 post-merge

```text
HEAD validé : 5c61c7066eeb56460adb164ba39ae0a0462bef53
workflow : Core Gate
run : 35239618709
run number : 34
conclusion : success
```

### Core stable 1.0.0 post-merge

```text
HEAD validé : dfdd39a57c7fb1ec7e53ab7778a806fdc86f1dff
workflow : Core Gate
run : 35248517242
run number : 38
conclusion : success
Run canonical Core gate : success
tag : v1.0.0
GitHub Release : 390898671
```

### Pilote après merge RC2, avant provenance finale

```text
HEAD validé : c654c3e4e3b3f4821b9bd210cb3b21e2afbe37ea
workflow : Core Gate
run : 35242233294
run number : 9
conclusion : success
```

### Pilote après provenance RC2

```text
HEAD validé : bbf8c79bd803b9f31dd504388f8c7e98068b8a2e
workflow : Core Gate
run : 35242912831
run number : 10
conclusion : success
```

### Pilote post-merge sur `main`

```text
HEAD validé : fd7a31d6532898e951b02e75940c09de1eec63ea
workflow : Core Gate
run : 35243957546
run number : 11
conclusion : success
Run canonical Core gate : success
```


### GMS-PRICING-002 — Calibration des Prix repères absents du corpus M-002 v9

**Statut :** DIFFÉRÉ  
**Périmètre :** produit dérivé — M-003 Prix repère global  
**Création :** 2026-10-03

Le corpus M-002 v9 conserve les identités du v8. Parmi elles, 126 Références
apparues avec le v8 restent sans valeur économique validée.

Le dataset économique `m003-global-indicative-prices.v3.json` conserve
uniquement les 362 Prix repères historiques compatibles avec les Références v9
restantes.

Les 126 nouvelles Références restent volontairement sans Prix repère global :
aucun montant n'est inventé en l'absence d'une calibration économique validée.

**Critère de clôture :**

```text
source / méthode de calibration validée
→ valeurs documentées
→ cohérence unité M-002
→ dataset M-003 versionné
→ tests de couverture
```

Cette dette ne bloque pas M-002 : une Référence sans Prix repère reste
exploitable et M-004 applique alors la chaîne de résolution des prix existante.

---

### Complément M-003 — annulation contrôlée et historique des imports (2026-10-09)

**État : à cadrer / non implémenté pour le flux catalogue.** L'utilisateur doit pouvoir
supprimer un catalogue importé par erreur et, quand aucune dépendance économique ne
l'interdit, retirer uniquement les Articles créés exclusivement par cet import.
La suppression ne doit pas effacer des Articles préexistants, partagés,
réemployés par une autre édition, ni les prix ou snapshots historiques des Dossiers.
Les événements d'import d'Articles conservent les identifiants utiles au futur
rapprochement, mais ne sont pas à eux seuls une implémentation d'annulation.
Ne pas présenter l'archivage actuel comme une suppression.

---

### M-003 — cycle de vie des listes tarifaires indépendantes (2026-10-13)

**Statut : différé après livraison de l'import autonome avec prix.**

Les listes tarifaires importées sont historisées et les chevauchements de
période sont refusés. **La PR #44 a livré la correction historisée des prix
et des dates pour les tarifs privés `PRICE_LIST`** ; il reste à cadrer le
remplacement prospectif, l'archivage/annulation d'une liste complète et
les conflits commerciaux privé/global. Les droits, l'audit, les dépendances
économiques et la préservation des historiques restent impératifs. Ne pas
supprimer un `SupplierTariff` pour forcer une nouvelle importation. Revoir
également l'arbitrage métier lorsque des tarifs globaux et privés d'un même
Article sont simultanément valides ; le serveur doit continuer à signaler
l'ambiguïté au lieu de sélectionner arbitrairement un prix.

---

### M-003 — mises à jour tarifaires prospectives (2026-10-13)

La correction d'une erreur tarifaire déjà saisie est désormais distincte
de la communication d'un **nouveau prix à compter d'une date d'effet**.
Le second parcours reste à concevoir, avec découpage atomique des
périodes de validité, garantie d'absence de chevauchement entre sources,
arbitrage privé/global, audit et historique économique. Ne jamais utiliser
une correction rétrospective pour simuler un nouveau prix commercial.
La correction des tarifs de catalogue dépend de l'édition concernée ;
elle n'est pas ouverte depuis la fiche Article hors catalogue.

---

### QA-M004-SELECT — Sélecteur intermittent en test frontend (2026-10-14)

**Statut : CONDITIONNEL**, non bloquant après une gate verte. La première
tentative post-merge de la [Core Gate #44](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/38539141748)
a échoué sur le test du choix de vente à la « Portion » dans
`TechnicalSheetCreateDialog`. Le test et les composants étaient identiques
avant et après le merge. La tentative 2 a réussi sur le **même commit**.
Cette intermittence doit être reproduite avant de la déclarer corrigée ou
de l'attribuer au composant Core `Select`. Si le comportement générique
est en cause, corriger dans `saas-core-api` et intégrer ensuite via
un upgrade versionné ; ne pas désactiver le contrôle de test.

### Livraison M-003 — PR #44

**Statut : VALIDÉ le 2026-10-14** — merge
`962177905bcc198e439a316d9610b23c60dd53cd` ;
Core Gate PR `38537453030` success ; post-merge
`38539141748` success (tentative 2). Les dettes M-003
différées ci-dessus restent ouvertes.


### GMS-M002-CATEGORY-MERGE-CONCURRENCY — Référence concurrente lors d'une fusion de catégories

**Statut : À VÉRIFIER EN TEST LOCAL — sécurité des données Produit**

Le service M-002 de fusion réaffecte tous les Produits de la source vers la cible dans une transaction et retire la source. MongoDB n'impose pas de clé étrangère sur `CanonicalProduct.category`. Il faut vérifier le cas où une création ou modification Produit concurrente a déjà lu l'ancienne catégorie source et finalise son écriture autour de la transaction. Prévoir un test d'intégration avec barrières de concurrence sous `rs0`, puis, si nécessaire, une coordination transactionnelle des écrivains de catégorie et une politique de retry idempotente avant gate finale. Ne pas considérer la fusion comme garantie contre cette anomalie en l'absence de ce contrôle.

---


## Note de conception différée — habillage de champs outlined partagé (2026-10-24)

Pendant M-004, les champs de création de Fiches réutilisent
`ProductVariantField`, habillage de présentation déjà éprouvé côté
Produits M-002, plutôt que de dupliquer son implémentation. Cette
dépendance de présentation entre features est circonscrite à cette
interface et mérite une extraction **Core générique versionnée**
si plusieurs modules la partagent durablement. Ne pas la réaliser
silencieusement sur la branche métier. L'ergonomie M-004 et ses tests
restent prioritaires avant une éventuelle maintenance Core distincte.


### GMS-M006-EDITOR-NEXT — Finalisation du process après éditeur brouillon (2026-10-26)

L'éditeur de brouillon existe (phases/étapes, ingrédients, durées, contrôles et sauvegarde avec expectedRevision). Restent : application/adoption contrôlée des révisions de bibliothèques Dossier/Workspace et création rapide de modèle local, validation officielle réitérable sans historique de versions M-006, transition automatique vers Brouillon à l'enregistrement d'une modification réelle, cohérence des non-affectés et des compositions M-004 évolutives, gestion des temps simultanés, copie guidée inter-Dossier après validation du parent, impression, suppression autonome définitive avec confirmation. Ne pas réutiliser la validation M-004 à la place de M-006. QA et migration de la permission EDIT restent à exécuter localement.
