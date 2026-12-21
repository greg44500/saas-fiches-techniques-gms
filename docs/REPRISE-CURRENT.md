## Refonte structurante du référentiel métier Workspace — reprise documentaire (2026-12-20)

**Point d'entrée obligatoire : [cadrage de refonte](refonte/FICHEPILOT-REFERENTIEL-WORKSPACE.md).** Le propriétaire a donné le GO pour une seule PR exclusivement documentaire (cadrage, AGENTS, ROADMAP, REPRISE-CURRENT). Aucun GO de développement, de migration ou de déploiement. Le lot n'altère ni les contrats métier actuellement exécutés, ni le code, ni les données, ni les versions/provenance.

Baseline contrôlée le 2026-12-20 : main `824de0bc4d31f5da0e57f889dad4dfde36998194` (fusion PR #64 le 13/12), [Core Gate post-main 49139885959](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49139885959) réussie, Core v1.3.0 `f5c465c37524148add68d5e6c15f8c9b237c254f` gelé, version produit 0.1.0. Les résultats de cette gate qualifient cette baseline, pas la future refonte. Le nouveau HEAD, la PR et ses gates doivent être vérifiés au moment de la reprise ; aucun test local nouveau n'est annoncé par ce document.

Direction cible exprimée : référentiel Produit privé par Workspace, identité Produit autonome et unique, suppression de la relation utilisateur Produit canonique/Référence Produit, même identité non dupliquée pour un fournisseur ou prix différent ; plusieurs articles/conditionnements, fournisseurs et tarifs historisés. Tomate ronde, Tomate Noire de Crimée et Tomate concassée sont des produits distincts. Refonte du parcours de création et d'attribution des caractéristiques et approvisionnements. Préserver prix et historiques Dossier, calculs, unités, imports, intégrité, sécurité, permissions et historique.

Le propriétaire rapporte que l'initialisation Atlas et l'activation bêta ont abouti et que des invitations réelles ont été envoyées : il ne faut plus présumer la base vierge ou les données jetables. L'audit du 20/12 n'a pas accédé à Atlas/OVH ni contrôlé la volumétrie réelle, les sauvegardes/restaurations ou l'état des réserves opérationnelles ; ne pas clôturer ces réserves à partir de cette déclaration. Les sections PRE-BETA-003 précédentes restent historiques et leurs preuves doivent être conservées.

Complément propriétaire 2026-12-21 : établir avant tout développement la matrice de conservation (section 2.4 du cadrage), couvrant fonctionnalités, invariants et cas limites de tout le produit, contrats, tests et dépendances. Conserver et réutiliser autant que possible ; justifier et soumettre chaque retrait ou changement de comportement à arbitrage. Exiger en P6 un dossier de preuve de non-régression, sécurité, intégrité, maintenabilité, UX et scalabilité ; aucune régression critique ou risque matériel non arbitré. Aucune preuve de la future refonte à ce stade.

**Reprise suivante :** contrôler l'état de la PR documentaire et des gates ; si fusion validée, vérifier la branche et l'état du dépôt local (préserver le stash historique), puis aligner main avec `git pull --ff-only origin main` uniquement après contrôle de la divergence et du SHA. Lire AGENTS, le cadrage, les documents canoniques et la provenance ; reprendre P0/P1. Arbitrer notamment la portée M-003 entièrement privée, les dimensions locales, l'identité/alias/archives, la délégation RBAC, le tarif manuel, les workflows UX, la migration des données en usage, la persistance et la compatibilité des snapshots. Soumettre les décisions et le lot suivant avant code. Pas de nouvelle branche de développement ni de migration avant accord. Les tests locaux applicatifs sont différés au chantier de développement ; la gate documentaire GitHub demeure requise. Aucun accès production ni changement d'offre, de Core ou de version.

---

## PRE-BETA-003 — qualification cible OVH / Atlas avant première installation (2026-12-13)

PR #62 et #63 documentaires intégrées dans cet ordre : commits de fusion a78101207d26ae5550c13ebf36511eed1e05c649 et 1f70aa7615102db1e6f9db3ebefb099dc8c87a32. Code applicatif de référence qualifié PR #61 c6cf7de29bccfbeb343589a53b3614c0334a8729, Core v1.3.0 gelé et produit 0.1.0 inchangés. Le propriétaire valide le lot de qualification, pas encore l'écriture Atlas ni l'activation.

Preuves communiquées par le propriétaire le 13/12 : Ubuntu 24.04.4 LTS, noyau 6.8.0-155-generic après apt upgrade et reboot, SSH par clé (test négatif password refusé), UFW entrée deny/22-80-443, forwarding IPv4/IPv6 0, AppArmor actif, maintenance APT quotidienne, 0 service en échec au reboot. Node 24.24.0, npm 11.21.3 aux chemins /usr/bin, Caddy 2.6.2 masked/inactive, age 1.1.1, ClamAV 1.5.5, Freshclam enabled/active, bases actualisées, scan bénin 15,36 s code 0 ; notification NotifyClamd à confirmer corrigée, EICAR et scan compte système à qualifier. Dépôt transféré par git bundle au SHA PR #61 vérifié, layout et stage Linux déclarés conformes ; préflight natif OK. Aucun bundle publié ni service FichePilot démarré. MongoDB Database Tools différés avec accord jusqu'au chantier sauvegarde avant utilisateurs réels.

DNS A app.fichepilot.fr résout 159.173.154.57 depuis VPS ; IPv6 externe et HTTPS non qualifiés. Domaine actif selon capture Manager, création 13/12/2026, expiration affichée 13/12/2029. Boîte contact et alias notifications, expéditeur Brevo validés selon retour ; DNS d'authentification ajouté, statut domaine authentifié à confirmer. SMTP 465/TLS : premier EAUTH code 525 puis succès déclaré après autorisation IP VPS ; aucun mail applicatif envoyé à ce stade. Ne pas répéter le diagnostic sans motif.

Atlas Free gms-beta, base fichepilot_beta, hôte SRV gms-beta.a7vrhji.mongodb.net, compte gms_beta_app : accès /32 VPS déclaré actif ; ping, topologie, lecture transactionnelle réussis ; serveur 8.0.40-patch-1d3ae863dea, Mongoose 9.13.1 ; seul rôle readWrite@fichepilot_beta, zéro collection (base vierge). Aucun écrit. Les 62 collections et 252 index physiques de la preuve locale ne sont pas une preuve Atlas. Documentation MongoDB consultée 13/12 : [limites Free](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) (500 collections au total, 0,5 Go, 100 opérations/s, namespace 95 octets) et [restrictions commandes](https://www.mongodb.com/docs/atlas/unsupported-commands/). [Transactions 8.0](https://www.mongodb.com/docs/v8.0/core/transactions-production-consideration/) : durée par défaut inférieure à une minute. Le seed V9 effectue des lectures/écritures séquentielles dans une transaction (au moins 2 x (16 + 381 + 10 + 488) + 2 = 1792 commandes hors hooks/commit) ; la latence et le throttling Atlas peuvent provoquer un échec. Avant premier écrit, mesurer la latence de lecture sur cible et examiner la marge ; ne pas fractionner silencieusement le seed ni modifier la limite du serveur. Aucun upgrade payant décidé.

Le candidat de ce lot ouvre la garde code uniquement pour le couple hôte/compte exact, base fixe, TLS/options déjà contrôlées, série serveur 8.0 et rôle readWrite exclusif recontrôlés avant verrou. Inventaire de classification atlas-target-qualified-pending-bootstrap : autorisation technique conditionnelle de première tentative, pas preuve de succès. Modèles, seeds, corpus, verrou exclusif, absence de reset/rejeu, séparation Core/produit inchangés. Tests ciblés, qualification locale sans accès Atlas, gate du candidat exact et post-main requises, puis SHA approuvé, nouveau package et GO d'écriture distinct. Confirmer absence d'écrivains, hôte SRV indépendamment, secrets stdin protégés, compte non root ; contrôler marqueur complete, collections/index, volumes et gouvernance en lecture indépendante. En cas d'échec, préserver la base et le marqueur, aucun rejeu automatique. Aucun compte réel de pilote, aucune dépense ni GO bêta.

Restent ouverts : dates/factures VPS et renouvellements réels, Backup Standard effectif, MFA OVH/Zimbra, rotation mot de passe initial et sauvegarde clé admin à confirmer, sauvegarde indépendante DB/fichiers/DNS/messagerie et restauration, supervision, maintenance jobs et NodeSource, conformité et D-020 avant utilisateurs réels. Pas de clôture de dette par simple déclaration. Les sections antérieures sont historiques.

---

## PRE-BETA-003 — achats OVHcloud déclarés, activation en attente (2026-12-13)

**État de référence :** PR #61 fusionnée sur main `c6cf7de29bccfbeb343589a53b3614c0334a8729`, même arbre qualifié ; [Core Gate pré-merge](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320569), [Native Deployment Gate](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320570), [Core Gate post-main](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49114621984) réussies. 2365 backend, 1551 frontend, 41 E2E ordinaires, 2 privés ; 66 natifs pré-merge. Alignement Windows ff-only et nettoyage de la branche #61 confirmés par le propriétaire (main propre, stash D-020 conservé). Ne pas rejouer le bootstrap local ni rouvrir les modules qualifiés sans motif. Core v1.3.0 gelé, version produit 0.1.0 inchangée. Les mentions d'une PR #60/#61 ouverte ou d'un achat non effectué dans les sections historiques ci-dessous sont dépassées par cet état.

**Achats :** le propriétaire confirme le 2026-12-13 l'achat du VPS-2 2027 (Gravelines, Ubuntu 24.04 LTS, 4 vCores, 8 Go, 75 Go NVMe, 6 mois, panier 58,03 EUR TTC, Backup Standard offert) et de fichepilot.fr (3 ans, panier 18,70 EUR TTC, DNSSEC et Zimbra Starter 15 Go inclus). Total paniers 76,73 EUR TTC ; factures non contrôlées. Attente des emails de validation/activation des deux commandes : livraison, dates effectives, accès, DNS, adresse IP et renouvellements non confirmés. Usage personnel non lucratif sans entreprise/SIRET déclaré ; réserve CG 10.6 si action pour compte de tiers. Voir [registre contractuel](deployment/OVH-CONTRACT-TRACKING.md) pour les clauses, dates et suivi des décisions. La PR #62 documentaire est verte mais non fusionnée au moment de ce complément ; ne pas confondre achat et autorisation d'activation applicative.

**Suite :** réception des confirmations, inventaire Manager/factures, dates réelles et rappels indépendants, MFA compte OVH et Zimbra, sécurisation SSH/Linux natif, DNS/HTTPS, vérifications Atlas/Brevo sans écriture ; GO Atlas séparé (ATLAS_BOOTSTRAP_QUALIFIED=false, classification candidate-not-qualified), qualification et bootstrap contrôlé seulement après autorisation/gates ; activation par SHA approuvé, première connexion fictive, sauvegardes indépendantes/restauration et supervision avant utilisateurs réels. Ajouter sauvegarde et restauration de la messagerie et export DNS au lot exploitation ; objectifs RPO/RTO et rétention restent à arbitrer. Aucun déploiement, accès Atlas, modification Core, ouverture bêta ni changement d'abonnement autorisé par ce lot.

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

## PRE-BETA-003 — clôture GitHub, qualification PR #60 (2026-12-06)

La PR #60 deploy/pre-beta-003-ovh-ready → main a qualifié le HEAD 502cac37558835fe689b10997ec121cb6d3705e0 (merge temporaire 9c7147884d7540e4df98cd0df0b638ac02df0fb4). Journaux vérifiés : [Core Gate 47661468568](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/47661468568), [Deployment Gate 47661468574](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/47661468574), success ; 2365 backend, 1549 frontend, 41 E2E ordinaires, 2 privés, 63 natifs = 4020 exécutions réussies. Les trois audits npm indiquent zéro vulnérabilité. Syntaxe Linux et build natif réussis. Le propriétaire a confirmé npm ci et audits locaux OK, synchronisation ff-only au HEAD 502cac37, environnement local conforme ; le stash D-020 reste préservé. Sur son accord explicite, qualification CI substituée aux campagnes locales redondantes pour cette clôture uniquement, sans neutralisation des gates.

Provenance core-origin.json actualisée après cette preuve : tag Core v1.3.0 = f5c465c37524148add68d5e6c15f8c9b237c254f, tag et ascendance vérifiés (behind=0), integratedAt = instant de fusion #59 vers deploy (2026-12-06T14:05:27Z), qualification acquise à 14:41:46Z. Version produit 0.1.0 development inchangée. Core gelé en écriture. Ce commit de clôture ne modifie aucun comportement applicatif, lockfile, test, workflow, corpus ou verrou Atlas. Gate du HEAD final puis merge commit #60 et Core Gate post-main restent requis ; ne pas annoncer ces résultats par anticipation.

Atlas : propriétaire a présenté le projet dédié et le cluster gms-beta Free AWS Paris, aucune collection applicative affichée ; statut Degraded transitoire puis Active selon son retour. Compte SCRAM gms_beta_app, readWrite sur fichepilot_beta et restriction au cluster confirmées par le propriétaire après correction ; hôte SRV relevé depuis Atlas. Liste IP limitée à une adresse /32 lors du contrôle ; IP OVH à ajouter après provisionnement. Mot de passe à conserver hors Git ; aucune connexion réelle ni écriture Atlas par l'agent. Configuration cible dans le modèle natif ; ne pas créer de collection manuellement. Bootstrap verrouillé et preuve fichepilot_bootstrap_test intacte.

Après les gates et fusion : vérifier ancêtres de chaque branche, PR ouvertes, divergences et usages locaux, aligner main local ff-only, supprimer uniquement les branches intégrées, préserver stash jusqu'à revue de son diff. Pas de reset ni force-push. Packaging à partir de main approuvé, recette Brevo v10 réelle contrôlée et inventaire Mongoose réel/qualification bootstrap restent distincts des tests CI hors réseau. GO préachat explicite, recette Linux/Atlas, première connexion fictive, sauvegarde indépendante et restauration avant vrais pilotes. Aucun achat ni ouverture bêta implicite.

---

## PRE-BETA-003 — fusion #59 et dernier lot d’intégrité (2026-12-06)

La Core Gate #258 ([47656008445](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/47656008445)) et la Deployment Gate #7 ([47656008434](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/47656008434)) sont success : 2352 backend, 1549 frontend, 41 E2E ordinaires, 2 privés et 60 natifs, soit 4004 exécutions réussies. Les trois audits npm indiquent zéro vulnérabilité. Les trois jobs ont testé le merge temporaire a09a00a2d35a42f8190329902b64083d7b605959 de 770fb16 vers a6f6fd1. Sur décision explicite du propriétaire le 06/12, la PR #59 a été fusionnée par merge commit vers deploy/pre-beta-003-ovh-ready : 2dccb4933bc253402f6e47ee5c4182627abf53fa (2026-12-06T14:05:27Z), mêmes parents et même arbre Git 3397986f0e5896ea859db5c7f78b427f70880693 que le merge testé. Ascendance du tag Core f5c465c vérifiée. Aucune gate push post-fusion disponible sur deploy. main reste 1e47178. Le lot final d’intégrité est donc réalisé sur deploy, pas sur le Core ni la branche #59 fermée.

Revue E2E : le profil de préparation privé réappliquait les chemins ordinaires ; aucun effacement croisé démontré. Profils explicites ordinaires/privés, refus de la DB privée en ordinaire et URI privée exacte, chemins absolus ancrés au dépôt, SMTP fictif, configuration appliquée avant chargement des fixtures et serveur. Les trois configs Playwright partagent la construction sans évaluer une config ordinaire pour la privée. Préparation privée explicite ; garde effective Mongoose, ClamAV, 41 + 2 scénarios préservés. Tests de contrat et CLI négatifs ajoutés.

Bootstrap : revue statique des modèles et helpers mixtes ; les helpers de M-002/M-003/M-004/M-006 créent les index de schéma, Application Global déclare les quatre index de son runner. Les reprises et drops historiques ne sont pas exécutés. Le comparateur vérifie clés B-tree ordonnées, nom déclaré, unique/sparse/hidden/TTL/partiel, collation simple et absence de prepareUnique actif/options non prises en charge. La validation des définitions précède la connexion ; l’inventaire hors réseau les vérifie également. Les collations non simples et types non B-tree nécessitent un contrat explicite s’ils sont introduits. Tests natifs étendus ; corpus V9/V3, classification et verrou Atlas inchangés.

Contrôles préliminaires hors réseau : 7/7 tests de bootstrap-contract et 3/3 tests fumée des profils (dont refus CLI avant import Mongoose), exécutés dans un environnement temporaire Node 22.16.0 sur les blobs concernés vérifiés par git hash-object. Ces preuves ciblées ne remplacent ni les suites Vitest/Playwright ni Node 24 et l’inventaire réel Mongoose. Le serveur frontend du profil compilé conserve explicitement NODE_ENV=production malgré le profil test des fixtures.

**Qualification du nouveau lot non acquise à ce stade.** Synchroniser deploy par fast-forward après contrôle local des branches, remotes, HEAD, arbre, stashes et worktrees ; installer les trois lockfiles si non attesté ; exécuter release:check, les E2E privés, les tests natifs, l’inventaire et les trois audits à seuil low. Ne pas répéter le bootstrap de preuve. Provenance core-origin.json v1.2.1 encore inchangée : actualiser seulement après qualification, puis qualifier le nouveau HEAD. Recette Brevo v10 contrôlée et revue P0–P2 avant PR deploy → main, gate PR et Core Gate post-main. Nettoyage ciblé après ancêtres/PR/usages/état local validés ; alignement main local par ff-only. Aucune écriture Core, Atlas, achat ou vraie invitation.

---

## PRE-BETA-003 — remédiation ciblée des dépendances (2026-12-06)

Le propriétaire a confirmé la qualification locale de M-004 et release:check. Les journaux GitHub du 2026-12-05, runs 47510855821 et 47510855812, sur le merge temporaire 5cb8351 de 329b15c vers a6f6fd1, prouvent 2352/2352 backend, 1549/1549 frontend, 41/41 E2E ordinaires, 2/2 privés, gate de déploiement native réussie. La relance de l'audit n'a pas résolu les alertes (job 145657921801 en échec). Dette sécurité distincte de la stabilisation fonctionnelle : cross-spawn 7.0.6 (critique, GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f), minimatch 11.0.9 (faible, GHSA-3924-r96c-gp9w), react-router 8.3.1 (haute, GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj, GHSA-mjj8-rxh9-q8f5).

Archive fichepilot-security.zip produite par le propriétaire dans un répertoire temporaire : quatre fichiers comparés aux blobs Git de 329b15c. Manifest backend strictement identique. Résolutions npm fournies : cross-spawn 7.1.2 et minimatch 11.0.10 (dev transitives backend/frontend), react-router 8.5.1 (manifest ^8.5.1), nouvelle dépendance transitive @remix-run/route-pattern 0.22.1. Les nouvelles contraintes peer React/React DOM >=19.2.7 sont satisfaites par 19.2.8 ; types optionnels. Aucun autre changement de version. Les blobs de reconstruction correspondent exactement aux SHA Git de l'archive après retrait des seules métadonnées libc (10 entrées backend, 6 frontend) absentes des fichiers générés. Le lot final conserve ces métadonnées Linux d'origine (glibc/musl), pour préserver le ciblage des binaires natifs Rolldown et Lightning CSS. Les URL et empreintes SRI des paquets nouveaux/modifiés proviennent exclusivement de l'archive npm, sans fabrication. Aucun changement de code, tests, pipeline, permissions, lockfile E2E, Core source ou provenance.

Qualification encore requise sur le nouveau HEAD : npm ci (trois périmètres), audits complets à seuil low en local, gate canonique release:check, 41 E2E ordinaires, 2 privés D-020, gate native et audit CI. Les résultats des audits temporaires ne sont pas joints à l'archive ; aucune absence de vulnérabilité ou réussite du nouveau lot n'est revendiquée avant exécution. Aucun merge, accès Atlas, reset bootstrap, achat ou release. Contrôles d'isolation E2E et d'index bootstrap restant à finaliser avant la provenance et la fusion.

---

## PRE-BETA-003 — sélection M-004, qualification croisée RTL / navigateur (2026-12-05)

Le propriétaire a déclaré la stabilisation RTL M-003/M-006 verte localement, puis transmis un nouveau journal frontend : 1548/1549 tests, 361/362 fichiers, 163,38 s ; un seul échec visible, M-004 create-dialog (option Portion introuvable). Le SHA local et un éventuel deuxième échec ne sont pas fournis. Le HEAD distant contrôlé avant intervention est bb1463683aa36dd8e474f9f79bd325802dd7fcb8. Les logs CI des runs 46938134190 et 46938134516 prouvent sur le merge temporaire cad7960 (bb146368 vers a6f6fd1) 2352 backend, 1549 frontend, 40 E2E ordinaires, 2 privés et 60 natifs réussis. L'audit reste rouge : cross-spawn 7.0.6 backend/frontend et react-router 8.3.1 frontend ; E2E audit vert. Aucune clôture de la sécurité ni de la provenance.

La trace montre Base de vente aria-expanded=false immédiatement après userEvent.click ; données saisies correctes, option PORTION présente dans les metadata simulées. Les primitives Base UI 1.8.0 utilisent des interactions de pointeur et la géométrie du popup ; setup.js compense déjà partiellement les rectangles nuls de jsdom. La cause exacte (fermeture immédiate, ouverture manquée, ordonnancement) n'est pas reproduite ni démontrée. Le contrat M-004 et la création transactionnelle backend sont inchangés. Le scénario RTL vérifie désormais la navigation au clavier (Tab, Enter, End, Enter), l'ouverture accessible, la sélection, la fermeture, l'absence de mutation prématurée et une unique mutation avec le payload métier complet. Une preuve navigateur distincte impose le clic souris réel dans Chromium, l'ouverture/fermeture, les données saisies, la requête POST, le statut 201 et la réponse de création (80 portions, base PORTION). Aucun mock du Select, aucun retry, skip, délai augmenté ou changement de code applicatif/permissions/configuration/dépendance. Les autres tests de pointeur et de sécurité sont conservés.

Qualification à obtenir : test RTL ciblé avec budget inchangé et plusieurs campagnes indépendantes (aucun retry), suite frontend complète en mode normal, E2E ciblé et gate complète incluant désormais 41 E2E ordinaires attendus, 2 privés et audits. En cas d'échec clavier ou navigateur, diagnostiquer la dernière transition et l'état réel du popup ; ne pas substituer une interaction plus permissive. Core, Atlas, preuve bootstrap et PR #59 inchangés. Aucun résultat de test du nouveau lot revendiqué avant exécution.

---

## PRE-BETA-003 — stabilisation consolidée RTL M-003/M-006 (2026-12-02)

Dernière campagne frontend locale communiquée : 1545/1549 tests, 359/362 fichiers, 222,74 s, quatre timeouts de 5000 ms dans process-sheet-draft-editor (2), process-sheet-workspace-page.integration (1), supplier-catalog-import-dialog (1). Le test fournisseur Article anciennement en timeout passe dans cette campagne. Pas d'assertion métier échouée dans les extraits. Les trois fichiers en échec, vite.config.js et setup.js sont identiques à deploy a6f6fd1 ; dépendances déclarées modifiées par intégration : Zod ^4.5.4 → ^4.6.7, Vite ^8.2.2 → ^8.4.0, Vitest ^4.1.11 → ^4.1.12. Aucun lien causal démontré. Les tests RTL ne font pas de scan ClamAV réel ; les hooks API sont mockés.

Revue des composants, mocks et assertions : dates d'édition historiques légitimes et parseur DatePicker au blur, pas de contrôle d'expiration client dans l'assistant ; les références synthétiques ne sont pas des données réelles. Deuxième phase du test de navigation utilisait le même intitulé que la première alors que le picker gère le conflit de bibliothèque 409 : titre distinct, preuve de navigation effective avant retour, sans autosave. Fixture intégration GET/PUT aligne revision et processRevision sur contrat actuel. Les scénarios longs simulent chaque caractère par userEvent.type, avec recalculs et rendus du vrai éditeur/modales ; hypothèse de coût cumulatif à confirmer. Lot exclusivement tests : fireEvent.change pour valeurs de préparation et champs des scénarios longs, maintien des clics réels userEvent, focus/blur réels des dates, attentes sur fermeture des modales et assertions supplémentaires de payload/absence d'écriture. Les scénarios dédiés clavier, validation, refus, permissions, conflits et intégrité restent inchangés. Aucun changement de délai global ou local, retries, mocks de permissions, code applicatif, dépendance, backend ou dépôt Core.

Qualification exigée : lint frontend, quatre fichiers ciblés avec --maxWorkers=1, suite frontend complète avec parallélisme normal, E2E privés et ordinaires et release:check puis gates sur HEAD exact. Si timeout persistant : logs détaillés par test, exécution isolée avec même budget ; distinguer attente d'état UI et coût cumulé, ne pas multiplier les commits à l'aveugle. Pas de preuve d'exécution de ce nouveau lot à sa publication. PR #59 ouverte, provenance Core et verrou Atlas inchangés.

---

## PRE-BETA-003 — lot consolidé E2E M-003 et archivage (2026-12-02)

Journal local communiqué : 37/40 E2E ordinaires, D-020 changement de compte réussi. Trois échecs : M-003 réimport catalogue (seconde inspection, timeout global 30 s), M-003 association après import (dernière modale, timeout global 30 s), archivage (dashboard au lieu d'onboarding). Les specs et principaux composants concernés sont identiques à la base deploy a6f6fd1 ; pas de preuve de régression directement due au dernier changement D-020. Pas de résultat RTL/Auth ou E2E privé sur b9f435e communiqué dans ce journal.

Deux incohérences statiques traitées : délai global E2E 30 s alors que ClamAV est borné à 30 s par fichier (deux inspections dans le réimport) ; entrée Workspace pouvant naviguer à partir du cache en cours de rafraîchissement. Quatre scénarios M-003 à import réel : test.slow() 90 s uniquement, inspections bornées à 35 s (30 s scanner + 5 s transport), preview/commit bornés à 10 s, contrôle des réponses 201/200 et des étapes UI, sélecteur modal excluant les toasts, fermeture vérifiée. Aucune modification du scanner, de ses délais, des permissions, des assertions métier ou des retries. Archivage : après succès serveur, état de navigation identifié, liste rafraîchie au montage, attente du fetch, exclusion explicite du workspace archivé du cache transitoire ; tests RTL ciblés et E2E vérifiant statut archive 200, liste vide, accès direct 403 et écran refusé. Cause exacte des timeouts et du retour erroné à confirmer en exécution, les traces n'ont pas été transmises. Aucun changement backend ni Core distant.

Qualification à obtenir sur nouveau HEAD : lint, tests Auth/Workspace et quatre fichiers frontend M-003/M-006 antérieurement en timeout, E2E M-003 + archivage ciblés, E2E privés, puis suite canonique et gates. Aucun nouveau merge, release, offre réelle, accès Atlas ou changement de provenance.

---

## PRE-BETA-003 — retour D-020 et gel du Core (2026-12-02)

Décision explicite du propriétaire : saas-core-api en lecture seule, toutes les corrections dans FichePilot, aucun nouveau tag/release Core. AGENTS.md actualisé. PR #59 conservée, aucun changement des métadonnées de release ni de provenance avant qualification.

Après synchronisation du commit b6c3477814357feff04bec8e0b2dc5ec6971f1c7, le propriétaire rapporte E2E privés 1/2 : inscription 201, login 200, preview 200, route finale /onboarding/workspace, aucune réponse recipient observée, timeout 90 s. Deux précédentes campagnes privées locales étaient vertes. Les blobs AuthGuard et LoginPage sont identiques au Core v1.3.0 ; GuestGuard identique à v1.2.1. Incohérence de code : GuestGuard ignore l'intention commerciale explicite tandis que LoginPage navigue après récupération du contexte Platform. Le correctif cible uniquement ce retour D-020 : GuestGuard redirige l'utilisateur authentifié vers la route commerciale explicite, sans attendre Platform ; LoginPage lui délègue cette navigation. Aucun changement de destination pour les autres parcours, aucune autorisation dérivée du state, aucune persistance du secret, aucun changement backend. Tests RTL avec contexte Platform absent/actif/en cours/erreur, et login réel simulé dans le guard après inscription ou compte existant. E2E conserve toutes les assertions HTTP, UI et DB ; contrôle du retour UI en parallèle des réponses attendues pour diagnostiquer plus tôt l'échec. Pas de retry ni de timeout augmenté.

Qualification du nouveau commit à effectuer localement : tests Auth ciblés, campagne privée, D-020 existant et suite E2E ordinaire, puis release:check. Cinq timeouts Vitest métier antérieurs restent à diagnostiquer séparément. Aucune offre Bêta testeur réelle créée, aucune opération Atlas, aucun merge.

---

## PRE-BETA-003 — reprise de la qualification locale (2026-12-02)

PR #59, base deploy/pre-beta-003-ovh-ready, HEAD précédent 757d96b474bb9cba3ef3a72d0d9ab957d435e148 : Core Gate 46246184541, job 141293745363, étape canonique réussie (2352 backend, 1540 frontend, 40 E2E ordinaires), étape privée 1/2 en échec sur getByRole('status') ambigu après inscription HTTP 201. Audits 141293745735 : zéro vulnérabilité signalée sur les trois lockfiles. Deployment Gate 46246184576 réussie.

Le propriétaire a communiqué deux campagnes locales privées successives : après correction du locator, 2/2 mais erreur interne backend ; après utilisation du service createPlan et des cinq limites synthétiques explicites et assertion de capacité technique HTTP 200, 2/2 en 21,1 s sans UNHANDLED_ERROR dans le journal transmis. Le diff local transmis ne concerne que les deux fichiers E2E, 60 insertions/17 suppressions, diff --check sans sortie. Reproduction exacte du diff sur GitHub ; vérifier les blobs. Aucune valeur commerciale réelle décidée, aucun changement de sécurité ou de code applicatif.

Qualification locale release:check communiquée : Vitest frontend 1535/1540, 358/362 fichiers ; cinq timeouts de 5000 ms dans quatre fichiers M-003/M-006 (process-sheet-workspace-page.integration, process-sheet-draft-editor, supplier-article-form-dialog, supplier-catalog-import-dialog). Aucune assertion métier échouée dans les extraits. Les quatre fichiers sont inchangés par D-020, et la précédente CI les avait réussis. Hypothèse de contention locale à vérifier par exécution ciblée avec un worker, délai et assertions inchangés, avant modification des tests. La release:check locale n'est pas validée et les étapes ultérieures ne sont pas prouvées. Le propriétaire sauvegarde ses deux modifications locales avant fast-forward ; plus aucune édition de sources locale demandée, agent seul sur branche distante. Règle formalisée dans AGENTS.md. PR existante conservée ; provenance et verrou Atlas inchangés. Aucun merge, déploiement, SMTP réel ni opération Atlas.

---

## PRE-BETA-003 — stabilisation de la qualification D-020 (2026-11-29)

Run 46173816100 / job 141067917648 sur 7e46ab4 : 2352/2352 backend, 1540/1540 frontend, lint/build OK, 39/40 E2E ordinaires. D-020 existant échoue ligne 78 après login HTTP 200, titre de l’offre absent après retour à la route. Campagne privée non exécutée (étape suivante sautée). Audits et Deployment Gate 46173816067 réussis. Aucun artifact de trace disponible. Cause racine applicative non établie : le serveur Vite dev et la concurrence entre navigation/authentification sont des pistes, pas des faits prouvés. AuthGuard/Login/Accept sont identiques au Core 1.3.0 ; aucun patch générique produit.

Lot de qualification produit : profil Playwright FichePilot étendant le profil Core intact, sert le bundle Vite compilé via preview sans HMR ; les deux modes gardent leurs bases, protections et assertions. Helper commun D-020 synchronise chaque transition avec les réponses HTTP réelles (sans attente arbitraire/retry), vérifie le contexte invitation et les droits du bénéficiaire, conserve les contrôles persistés, et produit un diagnostic borné de routes/statuts sans secrets si échec. La campagne privée s'exécute indépendamment du résultat de la gate canonique si MongoDB est prêt ; aucun échec ignoré. Résultats de ce nouveau lot non encore connus ; si la concurrence de navigation Core est confirmée sur bundle compilé, traiter comme défaut générique selon gouvernance Core. Provenance et verrou Atlas inchangés ; aucune opération externe.

---

## PRE-BETA-003 — première qualification Core v1.3.0 dans FichePilot (2026-11-28)

PR #59, HEAD 9e444b0d9a3486530781310d641f7851314f3185 : Core Gate 46172241236 (job 141063016318) réussie : 450 fichiers backend / 2352 tests, 362 fichiers frontend / 1540 tests, 40 E2E ; lint/build/release:verify OK, 36 runners. Audit job 141063016007 : zéro vulnérabilité signalée dans chacun des trois lockfiles. Deployment Gate 46172241302 (job 141063016109) : 60/60 tests, scripts Linux syntaxiquement valides et build réussi. Aucun essai Atlas, Brevo réel v10 ou hôte Linux. Nouvelle campagne D-020 fermée préparée, non encore validée, sur base dédiée private_e2e_test, configuration Playwright distincte ; les E2E ordinaires restent ouverts. Provenance core-origin.json et verrou Atlas inchangés jusqu'à qualification définitive.

---

## PRE-BETA-003 — upgrade Core v1.3.0 (candidat, 2026-11-28)

Core publié : v1.3.0, commit f5c465c37524148add68d5e6c15f8c9b237c254f, PR #52 et gate post-merge validées. Intégration Git avec historique sur core-update/v1.3.0, 59 fichiers non divergents et sept résolutions explicites. Les protections MongoDB/SMTP et les scripts M-001 à M-006 sont préservés. La provenance core-origin.json demeure celle du dernier Core qualifié dans le produit jusqu’à réussite des gates ; aucun déverrouillage Atlas, achat, migration ou déploiement. Qualification produit, puis mise à jour de provenance avant merge.

---

## PRE-BETA-003 — contrôleur Atlas candidat (2026-11-28)

Contrôleur distinct et verrouillé avant qualification, runtime commun aux six seeds, verrou atomique par _id déterministe, progression persistée, aucun rejeu ni reset. Tests hors réseau préparés, non exécutés. Voir deployment/native/BOOTSTRAP-DATABASE.md. Preuve locale préservée, Core v1.2.1 intégré inchangé. Prochaines étapes : tests locaux du lot, audit Core et index, qualification et intégration Core, D-020/gate produit avant GO préachat. Aucun accès Atlas, PR, release ou achat.

---

## PRE-BETA-003 — première répétition MongoDB vierge validée (2026-11-28)

Preuve locale communiquée par le propriétaire : campagne de tests natifs déclarée conforme (résumé chiffré non transmis) ; mongosh sur rs0 [direct: primary], base fichepilot_bootstrap_test, marqueur unique status=complete, startedAt 2026-11-28T15:37:38.555Z, completedAt 2026-11-28T15:37:45.523Z (6,968 s). La tentative suivante a été refusée au contrôle de cible car la base contient déjà des collections ; aucune réinitialisation autorisée. Comptages communiqués : User=1, AuthIdentity=1, PlatformRole=5, PlatformTeamMember=1, ApplicationGlobalRole=1, ApplicationGlobalMember=1, Plan=1, ProductCategory=16, CanonicalProduct=381, ProductVariety=0, ProductCharacteristic=10, ProductVariant=488, IndicativePrice=362, Workspace=0, Subscription=0, TechnicalSheet=0, ProcessSheet=0. Les volumes V9 (y compris zéro variété) concordent exactement avec le corpus versionné au SHA 7fff5e763869872eb6461336afae62c392a25924. Le marqueur confirme que le contrôleur a franchi ses propres vérifications ; il ne remplace pas une inspection indépendante de tous les index. Aucune connexion Atlas, recette Linux, connexion Fondateur, onboarding ou gate globale démontrée. Conserver cette base comme preuve, sans reset. Prochain lot : contrôleur Atlas et contrôles de sécurité/reprise, recette d'onboarding après intégration Core ; pas de données locales copiées. Core intégré v1.2.1 inchangé.

---

## PRE-BETA-003 — inscriptions sur invitation validées (2026-11-28)

Décision explicite du propriétaire : pendant la bêta, uniquement les utilisateurs invités ; bloquer l'inscription spontanée. Aucun nouveau profil ou rôle. Modèle natif false, préflight accepte les booléens explicites (séparation de l'exploitation et de l'infrastructure), GO bêta exige false. Le Core en branche `hardening/pre-beta-003-runtime` au SHA `9d9ba40f338c47424d8c1bc51f19c6a8e0e3ac21` expose la politique publique à l'UI, conserve le parcours commercial avec token et teste la route réelle fermée ; tests non exécutés. D-020 exclut la baseline Free publique ; le Fondateur configurera une offre non publique selon conditions métier à valider, après bootstrap et avant invitations. Corpus V9 : 16 catégories et 381 produits ; V3 : 362 prix définis (fichiers, pas DB). Aucune nouvelle offre inventée. Répétition locale précédente toujours non confirmée ; Core intégré v1.2.1 inchangé. Aucun accès Atlas, achat, PR ou merge.

---

## PRE-BETA-003 — contrat de premier déploiement et répétition locale (2026-11-28)

Décision du propriétaire : un seul Fondateur Super administrateur au départ, seeds système, référentiel global V9 et prix V3, aucune donnée client/workspace importée. Invitations commerciales après recette et sauvegarde/restauration. Core en branche `hardening/pre-beta-003-runtime`, HEAD `7a2723ddef5af460dd5710ac40ecf69f3f4ca4b2` : garde HTTP de l'inscription publique configurable ; profil natif impose false, UI et parcours complets restent à qualifier. Le bootstrap local `bootstrap-rehearsal.mjs` cible exclusivement fichepilot_bootstrap_test sur rs0, refuse toute collection préexistante et conserve un marqueur. Tests préparés, exécution locale non prouvée ; aucun Atlas, achat ou migration historique exécutés. Campagnes publication/classification/inventaire précédentes encore non confirmées. Core intégré inchangé.

---

## PRE-BETA-003 — classification du bootstrap MongoDB vierge (2026-11-28)

Les 36 runners et sept seeds sont classés dans deployment/native/bootstrap-classification.json ; analyse et limites dans BOOTSTRAP-DATABASE.md. Le plan candidat distingue index de schéma, index opérationnels additifs, reprises historiques et seeds canoniques. Aucun script d'écriture n'est lancé. Tests de cohérence préparés ; les tests de publication du lot précédent n'ont pas été confirmés. Inventaire de schéma hors connexion préparé dans model-inventory.mjs, à exécuter et comparer aux helpers. Prochain bloc : qualification des contraintes et répétition sur base locale dédiée _bootstrap_test avant toute initialisation Atlas. Core intégré inchangé, aucun achat ni PR.

---

## PRE-BETA-003 — livraison Linux native et rollback de code (2026-11-28)

Le propriétaire a confirmé la conformité de la campagne locale des tests natifs (packaging, préflight, contrôle hôte ; test POSIX prévu ignoré sous Windows). Résumé détaillé du terminal non transmis : ne pas inventer de résultat Linux. Le lot ajoute bootstrap-layout.sh, stage-release.sh, publish-release.sh, release-control.mjs, tests d'activation et le guide deployment/native/INSTALLATION.md. Livraison par SHA complet approuvé, compilation sans root et sans secrets, publication root séparée, pointeur unique frontend/backend, verrou, arrêt des deux services, readiness avant retour du trafic, rollback de code explicite uniquement si base compatible. Pas de migrations, seed, purge ou sauvegarde lancés. Les scripts et nouveaux tests ne sont pas encore validés par le propriétaire ; essais système Linux à prévoir. Prochain lot : qualification d'une base Atlas vierge, 36 migrations et seeds/index. Core durci toujours en branche, aucune release ni PR intermédiaire.

---

## PRE-BETA-003 — préflight natif et contrôle de l'hôte (2026-11-28)

Sur la branche produit : préflight natif hors réseau, garde de démarrage systemd, sonde de stockage limitée à des fichiers de contrôle temporaires et scan bénin ClamAV avec seuil proposé de fraîcheur des signatures (2 jours). Le nom de base proposé fichepilot_beta est désormais vérifié explicitement par ce profil ; confirmer avant création. Les tests natifs supplémentaires sont préparés, non exécutés par le propriétaire. Linux, signatures, DNS, Atlas et SMTP distant restent non validés. Pas d'achat, d'initialisation DB ou de purge. Prochaine étape : installation/release/rollback natifs, puis qualification des migrations/seeds.

Core : réduction des journaux de maintenance des temporaires aux compteurs et codes système autorisés, sans chemins, noms de fichiers ni erreurs brutes. Tests associés non exécutés ; HEAD de la branche Core `33f142166537183746ec60b2e92e497d496ff2ad`, version intégrée inchangée.

---

## PRE-BETA-003 — structure native validée, fiabilité runtime en branche (2026-11-28)

Preuve locale communiquée par le propriétaire : **4/4 tests structurels du packaging natif réussis**, en complément des 19/19 précédents (23 tests au total sur deux exécutions). Aucun essai Linux réel, aucune gate globale nouvelle et aucun déploiement distant. La gate de déploiement dédiée est réorientée vers les tests hors réseau du packaging natif et le build frontend, sans Docker Compose. La Core Gate peut toujours utiliser un conteneur MongoDB éphémère pour ses tests CI ; ce n'est pas le mode de déploiement de FichePilot.

Core `hardening/pre-beta-003-runtime` : HEAD `3148fa6b048842e749b12942766990e53e53b07d`, ajoute le cycle de vie HTTP/MongoDB (SIGINT/SIGTERM, délai maximal 25 s, journaux de démarrage/arrêt sans erreur brute) et la sonde `GET /api/health/ready` (MongoDB ping borné, 503 en cas d'échec ou arrêt), sans modifier le contrat de liveness `GET /api/health`. Tests ciblés préparés mais non exécutés. Pas de PR ni de nouvelle release Core ; le produit référence toujours Core v1.2.1. Prochain bloc : durcir le préflight natif, la procédure de stockage/ClamAV et les journaux, puis qualifier les migrations/seeds de base vierge. Aucun achat ou seed autorisé.

---

## PRE-BETA-003 — validation locale et choix Linux natif (2026-11-28)

Décision explicite du propriétaire : installation native Linux sans Docker (Caddy, Node 24, systemd, ClamAV). Les fichiers Compose historiques sont conservés à titre de référence et ne sont plus le chemin de mise en service. Le modèle natif dans `deployment/native/` est une première proposition versionnée, non validée sur Linux.

Preuves fournies par le propriétaire le 2026-11-28 : Brevo SMTP 465/TLS connecté et authentifié, mail réel de réinitialisation reçu, mot de passe modifié et compte récupéré ; diagnostic local rs0 sur `saas_fiches_techniques_gms_dev` réussi ; 19 tests Node de déploiement sur 19 réussis (0 échec) ; plan de lecture de 36 migrations généré sans exécution. Ce plan ne prouve ni leur nécessité sur une base vierge ni les droits Atlas. Aucun test global, accès Atlas, achat ou déploiement distant nouveau n'est revendiqué.

Le chantier est consolidé dans le même projet ChatGPT : branche Core `hardening/pre-beta-003-runtime` (premier bloc réseau/SMTP, HEAD `5f2da06b09c4147b485d0b7875794823c635b278` à cette date), branche produit `deploy/pre-beta-003-ovh-ready`. Aucune PR ni release Core intermédiaire ; poursuivre audit et tests puis une seule release Core si nécessaire et intégration explicite dans le produit. `core-origin.json` reste inchangé jusqu'à l'intégration réelle. Pas de correctif générique silencieux dans le produit.

Avant achat : finir l'audit runtime, qualification tests SMTP, health/readiness, arrêt propre, stockage/antivirus, config production, initialisation Atlas vierge, procédure Linux, tests et gates. Les sauvegardes indépendantes restent reportées après première connexion technique fictive, avant vraie bêta. Pas de migrations, seeds ou tâches destructives à ce stade.

---

## PRE-BETA-003 — diagnostic MongoDB préachat (2026-11-28)

Vérification GitHub à la reprise : `main` produit `1e47178ffd9abfa67011ba075bcc13a6a607b481`, branche de déploiement antérieure au présent lot `0cbd2352b1b3b0c9a7f2a500bb0e5d43c65c8a2c`, Core intégré v1.2.1 / `42beaff67200ca4e956378e2273b4eae440f47bc`. Le lot ajoute seulement le diagnostic MongoDB non destructif, ses tests, la gate de packaging et la documentation. La connexion locale `rs0` sur le PC et Atlas bêta **ne sont pas encore prouvées** : ne pas confondre tests simulés avec accès DB réel.

Le mode d'installation reste à arbitrer (native Linux recommandée, non encore approuvée ; Docker non supprimé). Les risques génériques Core `trust proxy` / `req.ip` et binding réseau sont ouverts, sans modification Core dans le produit. Aucun VPS ni domaine acheté, aucun secret, aucune migration, aucun seed, aucune ouverture Atlas/SMTP, ni sauvegarde planifiée. Première connexion technique fictive seulement après prérequis ; sauvegardes et restauration avant la vraie bêta.

## Arbitrage courant — première connexion FichePilot d'abord (2026-11-28)

**Décision explicite utilisateur :** le premier déploiement technique doit permettre une connexion fonctionnelle à FichePilot **avec uniquement des données fictives**, sans activer immédiatement la sauvegarde indépendante MongoDB/fichiers. Le chantier de sauvegardes est reporté **après** ce déploiement technique et avant toute exploitation de données importantes ou ouverture de la bêta privée. Les scripts déjà présents restent non programmés et non exécutés. Les tâches de purge/maintenance restent non planifiées avant qualification des règles et risques. L'absence de backup ne vaut **pas** autorisation d'une bêta publique ou réelle.

**Action immédiate :** préparation manuelle du compte Brevo Free, contrôle de l'accès SMTP et de l'activation transactionnelle, sans achat de domaine, sans clé copiée dans Git ou la conversation. Le dépôt est préconfiguré pour `smtp-relay.brevo.com:465` et `SMTP_SECURE=true`, mais **aucune authentification ni livraison réelle n'est prouvée**. Les tests locaux, le défaut générique de proxy IP et les vérifications Docker restent les prochaines conditions préachat. Guide : `deployment/README.md`.

---

## P2 — préparation concrète du déploiement (2026-11-28)

**Travail sur la branche** `deploy/pre-beta-003-ovh-ready` : packaging Docker Compose et Caddy pour `app.fichepilot.fr`, frontend Vite statique, API Node 24 interne non publiée, ClamAV + freshclam, modèle `.env.production` Brevo 465/TLS, préflight hors réseau et tests Node, plan de lecture des migrations, runner de maintenance sous verrou, création de copies MongoDB/fichiers chiffrées et collecte SSH vers Windows. Manuel détaillé : `deployment/README.md`. Le code de cette branche est **en attente de tests locaux Docker/Node24/E2E, de revue et de PR** ; aucun VPS, domaine, Brevo ou Atlas n'a été activé. Les cookies Core sont déjà `httpOnly`, `secure` en production, `sameSite=lax`, `path=/api/auth` ; ne pas les dupliquer. Le défaut probable d'adresse IP derrière Caddy (`trust proxy` absent du Core) est un **NO-GO avant bêta**, soumis à arbitrage explicite Core vs exception produit.

---

# Reprise courante — PRE-BETA-003 avant achat VPS (2026-11-22)

**Git vérifié :** produit `main` protégé au commit `1e47178ffd9abfa67011ba075bcc13a6a607b481`, branche documentaire PRE-BETA-003 au SHA `90d7804853abc172c58b8b21994e0ca91e8f37fb` avant cette actualisation (28 commits d'avance, aucun retard, six fichiers Markdown, aucune PR ouverte). Core intégré et `main` du Core = `v1.2.1`/`42beaff67200ca4e956378e2273b4eae440f47bc` ; produit `0.1.0/development`. La gate post-merge PRE-BETA-002 `41309180625` est `completed/success`, sans test d'infrastructure réelle.

**Décisions conservées :** OVHcloud VPS de principe **non commandé** ; frontend compilé et Express `/api` sous une origine HTTPS ; SMTP transactionnel **externe** ; Standard VPS prévue et sauvegardes indépendantes chiffrées de MongoDB+fichiers vers le **disque externe personnel via Windows**, sans abonnement supplémentaire ; bêta nominative **2–3 personnes au total dont Super administrateur Platform**. Atlas Free `gms-beta` AWS Paris dans `saas-fiches-techniques-gms-beta` déjà créé selon captures ; Network Access vide sur dernier écran ; compte technique `gms_beta_app` déclaré créé, privilèges effectifs et connexion non testés.

**Décision domaine du 2026-11-22 :** `fichepilot.fr` est le nom de domaine choisi par le propriétaire pour la bêta. **Disponibilité, achat, propriété et configuration DNS non vérifiés** ; aucun abonnement ni commande n'a été lancé. `app.fichepilot.fr` est une proposition d'URL, pas une configuration réelle. L'identité de l'expéditeur SMTP reste à arbitrer.

**Travail désormais prioritaire :** P0 contrôle de disponibilité/acquisition et DNS du domaine `fichepilot.fr`, puis cadrage SMTP, proxy, runtime, volumes, secrets, stratégie de sauvegarde, RPO/RTO ; P1 diagnostic `trust proxy`/IP, health, TLS SMTP, ClamAV/jobs/indexes ; P2 packaging, scripts et tests locaux sans connexion à Atlas bêta. Finaliser **une PR documentaire**, puis **une PR infrastructure** séparée et testée. Les modifications génériques Core sont arbitrées **individuellement** avant tout patch, en comparant Core normal et exception GMS documentée. P3 achat seulement après GO préachat explicite. Aucun achat, ajout IP Atlas, migration ou test E2E distant entrepris ici.

---



---

# Reprise — PRE-BETA-003 / cadrage déploiement (2026-11-01)

**Code source contrôlé :** produit `main` = `1e47178ffd9abfa67011ba075bcc13a6a607b481` (PR #58 PRE-BETA-002 fusionnée), Core `v1.2.1` au commit `42beaff67200ca4e956378e2273b4eae440f47bc` ; `main` est protégé. La Core Gate #250 de PR a réussi ; la [Core Gate post-fusion](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/41309180625) a été vérifiée `completed/success` sur le merge `1e47178`.

**Lot courant :** `docs/pre-beta-003-deployment-cadrage`, cadrage documentaire, sans modification du runtime ni lancement d'infrastructure. Document de travail : [architecture cible, sauvegardes et décisions ouvertes](deployment/PRE-BETA-003-DEPLOYMENT-CADRAGE.md). **OVHcloud est retenu en principe pour le VPS et la double sauvegarde est validée** ; restent non décidés : modèle/commande/prix exacts, destination externe, rythme et rétention des backups, RPO/RTO, domaine, SMTP et supervision. Risques à évaluer : proxy et `req.ip`, readiness, ClamAV opérationnel et signatures, volume persistant, scheduler, restoration MongoDB/fichiers, conformité et recette PDF humaine.

**Décision hébergement/sauvegarde la plus récente (2026-11-01) :** **OVHcloud VPS** retenu pour la bêta privée avec sauvegarde Standard quotidienne incluse (24 heures, disque système seulement), complétée par **sauvegardes automatisées MongoDB et fichiers persistants hors VPS**, avec historique de plusieurs jours. **Coût supplémentaire de stockage de sauvegarde interdit par le propriétaire ; destination de principe désormais validée : son disque externe existant** (via ordinateur Windows), à chiffrer et protéger ; trois copies quotidiennes proposées seulement. La disponibilité du PC/disque, les alertes, les clés de chiffrement, les aspects RGPD et une restauration complète sont à confirmer. **MongoDB Atlas : compte existant avec bases de développement à conserver sans changement ; projet et cluster Free séparés pour la bêta proposés, 0 € et 512 Mo index inclus, à vérifier sur compte réel.** Backblaze B2 ne reste qu'une alternative historique. **OVHcloud VPS-2 8 Go reste une proposition à confirmer** ; aucun contrat ni paiement n'est validé. Préférer Atlas Free M0 et un SMTP gratuit si viables. La destination indépendante, le chiffrement, la conservation exacte et la restauration isolée du couple DB/fichiers constituent des exigences à compléter et tester avant GO. ClamAV, cookies HTTPS, proxy, SMTP et coûts restent à éprouver.

**Cadrage SMTP et plan d'exécution ajoutés (2026-11-01) :** [SMTP transactionnel](deployment/PRE-BETA-003-SMTP-CADRAGE.md) (Brevo Free candidat, domaine authentifié, port 465/TLS implicite proposé, tests d'invitation et reset, supervision des rejets et des échecs ; fournisseur et domaine **non validés**) et [plan de mise en service P0–P7](deployment/PRE-BETA-003-PLAN-EXECUTION.md). Aucun serveur mail à installer sur le VPS ; le code utilise déjà Nodemailer et `SMTP_*`. Avant commande, arbitrer domaine, VPS exact, région compatible SMTP, stockage et politique de sauvegarde, MongoDB cible, responsable d'exploitation. Les points génériques proxy/IP et health éventuels relèvent du Core.

**Suite :** revoir et valider l'architecture avant toute PR de code d'infrastructure, compte ou facture de prestataire, migration sur base distante ou ouverture de bêta. Aucune donnée `_dev` n'a été touchée. Les sections PRE-BETA-002 ci-dessous restent des états historiques.

---

# Reprise — PRE-BETA-002 / consolidation métier globale (2026-11-01)

**Référence :** [plan de couverture QA PRE-BETA-002](audits/PRE-BETA-002-QUALITY-COVERAGE.md) ; annexe historique [E2E M-006](audits/PRE-BETA-002-M006-E2E.md).

**GitHub contrôlé à l'ouverture :** produit `main` = `8141427abc63e0ae2a41546d2eba6538d023c78d`, protégé ; Core `v1.2.1` / `42beaff67200ca4e956378e2273b4eae440f47bc`, inchangé ; branche de travail conservée `test/pre-beta-002-m006-e2e`, sans PR ouverte à l'ouverture.

**Périmètre effectivement retenu :** consolider les preuves des parcours critiques M-001 à M-006 et de l'onboarding commercial D-020 sans refaire les fonctionnalités déjà opérationnelles. Inventaire initial : 39 scénarios Playwright sur 14 fichiers, avec de nombreuses preuves backend et RTL complémentaires. Ajout dans **la même branche** d'une fixture et d'un E2E D-020 (mauvais bénéficiaire, acceptation réelle, Subscription privée, anti-rejeu), et renforcement M-006 par le refus d'accès au Dossier avant affectation. Documentation de couverture globale en place. Aucun changement Core, modèle, migration ou données `_dev`.

**Preuves à distinguer :** le propriétaire a confirmé une `npm run release:check` entièrement verte localement sur l'état **antérieur aux nouveaux compléments**. Les changements complémentaires nécessitent encore E2E ciblés, `release:check` finale et retour utilisateur ; aucune réussite n'est présumée. La QA réelle des PDF A4 multipages, responsive et clavier reste une recette manuelle distincte.

**Suite immédiate :** synchroniser la branche, exécuter les tests locaux de [la matrice](audits/PRE-BETA-002-QUALITY-COVERAGE.md), corriger tout défaut dans cette branche, documenter les limites de recette, puis préparer une **PR unique** après validation. Ne pas ouvrir de chantier hébergement/déploiement avant clôture du lot qualité. Ne pas lancer de migration ni de reset `_dev`.

> La reprise historique « PRE-BETA-002 / E2E M-006 en validation » ci-dessous reste datée et ne réduit plus le périmètre.

---

# Reprise — PRE-BETA-002 / E2E M-006 en validation (2026-11-01)

**Base Git vérifiée :** `main` = `8141427abc63e0ae2a41546d2eba6538d023c78d` ; PRE-BETA-001 PR #57 fusionnée et [Core Gate après merge verte](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/41289843285). La branche `main` est protégée et exige le statut `Core Gate` pour tous, vérifié dans l'API GitHub. Core `v1.2.1` inchangé.

**Lot actif :** `test/pre-beta-002-m006-e2e`. Deux scénarios Playwright M-006, fixture M-004 sur base `_e2e_test`. [Cadrage et commande de vérification](audits/PRE-BETA-002-M006-E2E.md).

**État des preuves :** code préparé, **aucune exécution locale ni GitHub de cette branche affirmée**. Ne pas ouvrir de PR avant résultats locaux communiqués par le propriétaire. Pas de migration, reset de DB `_dev`, changement métier, Core ou infrastructure. Le parcours commercial D-020/invitation/import est déclaré fonctionnel par le propriétaire et n'est pas redéveloppé dans ce lot.

> Les reprises historiques des lots précédents restent ci-dessous et ne remplacent pas l'état présent.

---

# Reprise courante — PRE-BETA-001 (2026-11-01)

**Lot actif :** audit initial de préparation à la bêta privée, **documentation et qualification uniquement** ; voir [`docs/audits/PRE-BETA-READINESS.md`](audits/PRE-BETA-READINESS.md).

**Autorité Git vérifiée :** produit `main` à `70d3e22d9f158a9582e5e80a4ee11f014e06ab93`, PR #56 M-006 PDF/suppression fusionnée le 2026-10-29 ; [Core Gate post-merge `success`](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/40902305191). Core intégré `v1.2.1` au commit `42beaff67200ca4e956378e2273b4eae440f47bc` ; produit `0.1.0-development`. Il n'y avait aucune PR ouverte au contrôle du 2026-11-01. Le `main` produit indiquait `protected: false`.

**Statut métier M-001 à M-006 :** livré au niveau du code ; M-006 export PDF A4 et suppression autonome inclus depuis la PR #56. Les tests/QA locaux et la préparation d'un déploiement réel restent distincts de la preuve CI. Aucun environnement bêta n'a été déployé ni audité physiquement par ce lot.

**Prochaine action :** revue du rapport PRE-BETA-001, réalisation de preuves locales et arbitrages d'infrastructure. Ne pas exécuter de migration sur base existante, supprimer le Workspace de test ni intervenir sur Core sans le lot/contrat correspondant. Aucun changement du code, de la DB, de la version Core ou du runtime dans la branche documentaire.

> Les reprises datées antérieures ci-dessous sont préservées comme historique ; leurs mentions M-006 « non fusionné / PDF désactivé / suppression absente » ne sont pas le statut actuel.

---

# Reprise M-006 — finalisation PDF et suppression (2026-10-29)

**Branche de travail :** `feature/m006-finalisation-ui-ux-global` (issue du `main` au commit `6dad4e9d`). Le propriétaire a validé les cinq choix du contrat PDF/suppression. Les services backend, routes, permissions, migration, interface, aide et tests associés sont committés sur cette branche, **pas sur `main`**.

**Statut qualité : À VÉRIFIER.** Aucune nouvelle gate locale, CI ou recette de vrais PDF multipages n'est attestée pour ces commits. Vérifier la migration des permissions Owner, les tests backend/RTL, le PDF imprimable, l'isolation Workspace/Dossier, les conflits et la recréation après suppression avant une unique PR. Les choix précis et la preuve de progression figurent dans `docs/m006/M-006-FINALISATION-PDF-SUPPRESSION-CADRAGE.md` et `docs/releases/M-006-FINALISATION-IMPLEMENTATION.md`.

**Ordre des chantiers :** finaliser M-006 puis seulement cadrer l'audit de préparation au déploiement. Aucun changement Core, release ou infrastructure.

---

# SAAS-FICHES-TECHNIQUES-GMS — Reprise courante (2026-10-29)

**Statut de référence :** clôture Git de M-006 confirmée et réconciliation documentaire en cours. Cette synthèse actualisée prime sur les notes de reprise datées conservées plus bas ; elle ne les efface pas.

## Dépôts, versions et preuves

- Produit : `greg44500/saas-fiches-techniques-gms`, `main` au commit `d7baf3e3cae68e14eda982a6dd3c741770c2d146` ; synchronisation et arbre de travail propres confirmés par le propriétaire le 2026-10-29.
- Core maître : `greg44500/saas-core-api`, `main` au commit `42beaff67200ca4e956378e2273b4eae440f47bc`. `core-origin.json` référence exactement ce commit, avec `version: 1.2.1` et `tag: v1.2.1` ; contrôles de provenance Git et fichiers confirmés localement.
- Produit : `product-release.json` reste en `0.1.0`, canal `development`. Aucun nouveau tag ni nouvelle release Core n'est créé.
- PR produit [#53](https://github.com/greg44500/saas-fiches-techniques-gms/pull/53) (centre d'aide M-006) **fusionnée** le 2026-10-28, merge `d7baf3e3`. PR [#54](https://github.com/greg44500/saas-fiches-techniques-gms/pull/54) (alignement post-tag du Core) **fusionnée**, merge `383bb4ae`. Les PR #51 et #52 étaient déjà fusionnées.
- [Core Gate produit #243](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/40710767152) : `completed/success` sur `d7baf3e3` le 2026-10-28, avec `npm run release:check` dans le workflow CI. [Core Gate maître #112](https://github.com/greg44500/saas-core-api/actions/runs/40698138037) : réussite sur `42beaff`.
- Au contrôle du 2026-10-29, aucune PR produit ouverte avant le présent lot documentaire. Après vérification des fusions et des différences Git, les branches locales/distantes `feature/m006-help-center` et distante `core-update/v1.2.1` ont été supprimées par le propriétaire. `origin` ne conserve que `main` ; `upstream-core` et l'historique des commits/tags restent intacts. La branche documentaire active est `docs/reconcile-m006-postmerge` ; la PR documentaire reste à ouvrir après revue et vérifications.

## Qualification des travaux M-006

Le centre d'aide M-006 et ses neuf procédures sont **livrés sur main**, avec leurs tests intégrés et la gate CI post-fusion réussie. Les parcours métier de Fiches process (édition, sauvegarde, validation/revalidation et réconciliation) sont intégrés au produit. La réussite de la CI **n'atteste pas** une recette manuelle exhaustive ni l'exécution supplémentaire de tous les tests sur le poste Windows du propriétaire.

Restent à vérifier explicitement en QA locale : contrôle des rôles et accès Dossier/Workspace, visibilité/remédiation du centre d'aide, navigation clavier, responsive et thème, parcours M-006 de validation/réconciliation et conflits de révision, ainsi que l'application effective des migrations et permissions M-006 sur les bases visées. Ne pas réouvrir automatiquement des anomalies historiques sans reproduction sur `main`.

Fonctionnalités **non livrées** et distinctes du présent lot : suppression autonome de la Fiche process et export PDF/impression M-006 ; impression dédiée et envoi par e-mail M-004 sont à cadrer. Illustrations et assistance IA restent différées.

## Prochain chantier, après la clôture de cette PR documentaire

Cadrer puis conduire un **audit de préparation au déploiement**, distinct de tout déploiement réel : sécurité, tenancy/RBAC/capabilities/quotas, MongoDB et migrations, sauvegardes/restauration, stockage/antivirus, SMTP, jobs, logs/observabilité, performance, RGPD, recette préproduction et rollback. Classer les points en « prêt et prouvé », « à vérifier », « à corriger avant production », « à cadrer » ou « différé ». Les évolutions génériques relèvent du Core maître ; ne rien déployer ni modifier l'infrastructure sans arbitrage.

---

## Notes de reprise antérieures — historique conservé, statuts datés

Les sections qui suivent décrivent des étapes passées. Leurs mentions « PR #53 en cours », « gate du commit combiné à exécuter », « branches à nettoyer » ou « lot M-006 non fusionné » ne décrivent plus l'état courant au 2026-10-29.

---

# M-006 — Reprise du centre d'aide sur le Core aligné (2026-10-28)

**État Git vérifié :** PR métier #53 en cours, Core Gate #238 **réussie** sur le commit M-006 initial `796d4caad8298cc783f12cbb7637fe3d1f60d947`. Le Core aligné par PR #54 est fusionné dans `main` au commit `383bb4ae152aa4d676dcb1308542da4b268d363d`, Core Gate post-merge #241 **réussie**. Le Core reste en `v1.2.1`, provenance exacte `42beaff67200ca4e956378e2273b4eae440f47bc`.

**Intégration :** merge Git de `main` dans `feature/m006-help-center`, sans changement de contrats métier ni de version. Une nouvelle gate CI sur le **commit combiné** doit être vérifiée avant livraison. La recette manuelle (rôles, visibilité, clavier, responsive) n'est pas attestée : ne pas la confondre avec la CI.

---

# Alignement Core 1.2.1 post-tag — centre d’aide (2026-10-28)

**Branche :** `core-update/v1.2.1`. Fusion Git du commit Core `42beaff67200ca4e956378e2273b4eae440f47bc` (Core Gate #112 verte) : navigation des catégories par chevrons et apparition échelonnée des cartes d’aide. Aucun module métier, droit, API, migration, schéma DB ou dépendance supplémentaire modifié. La PR métier M-006 #53 reste indépendante.

**Provenance :** conserver `version = 1.2.1` et `tag = v1.2.1`. Le `commit` de `core-origin.json` doit être actualisé après validation de l’intégration et des gates du SaaS dérivé, puis relancer la gate avant fusion. Aucune release ni nouveau tag.

**Vérifications attendues :** gate produit complète, recettes manuelles des onglets overflow, focus clavier, thème sombre et animations réduites.

---

# État courant — Centre d’aide M-006 (2026-10-28)

**Autorité Git vérifiée :** PR #51 fusionnée (merge `254c613e7e14d99ec4b578c25bcffb87fc7a6180`), PR #52 fusionnée (merge `c166571255185cee9db30d4c01c0c7f9b5be9cf8`), Core Gate de PR #236 réussie et Core Gate post-merge #237 réussie, exécution `40689289670` achevée le 2026-10-28 à 12:50 UTC. Core déclaré `v1.2.1` / `35758f7a3067911244f94b81e7cc3ddd22882eaa`. Ces preuves concernent `main`, **pas le nouveau lot d'aide**.

**Branche de travail :** `feature/m006-help-center`, créée sur le merge de PR #52. Sur cette branche : registre `backend/modules/process/processSheetHelp.registry.js` ajouté avec neuf fiches de procédures, composition dans `backend/config/applicationHelp.registry.js`, tests backend du corpus et de la visibilité, adaptation du test de composition existant et test de recherche frontend.

**Parcours audités :** liste et aperçu, éligibilité à la création, organisation des phases/étapes, titres partagés, affectations par occurrence de ligne, sauvegarde, validation et revalidation, réconciliation uniquement si changement d'identité d'ingrédient, statut et actions indisponibles. Les templates de bibliothèques non exposés dans ce parcours UI ne sont pas présentés comme une action disponible. L'export PDF et la suppression autonome M-006 restent désactivés. Aucune migration, modèle, règle métier, route métier ou fondation Core modifié.

**Preuves en attente :** tests ciblés et globaux, lint, build, `npm run release:check`, QA et PR finale. Ne pas annoncer ces gates vertes sur la seule base de la CI antérieure.

**Nettoyage Git local/distant en attente :** anciennes branches `fix/m001-ux-terminologie-fr` et `fix/m001-final-ux-review` encore présentes à la dernière consultation GitHub. Le correctif de cette dernière (`4e40c1a`) a été repris à l'identique par `cherry-pick -x` (`6d078e6`) dans PR #52. Ne supprimer qu'après contrôle local et synchronisation, sans toucher `upstream-core`.

**Après validation du lot Help :** PR et merge soumis au propriétaire ; futur audit de préparation au déploiement sur un chantier distinct. Travaux différés M-006 : suppression autonome, export PDF/impression ; M-004 : envoi par e-mail et impression à cadrer.

---

# M-006 — Harmonisation des badges d’état dans la liste (2026-10-28)

**Branche :** `feature/m006-fiches-process`. **Périmètre strict :** colonne « État » de la liste des Fiches process du Dossier. Affichage aligné sur l’éditeur et sur le `StatusBadge` partagé : `DRAFT` → badge « Brouillon » avec ton `warning`, `VALIDATED` → badge « Validée » avec ton `success`. Un état inconnu donne un badge neutre « État indisponible », et non un faux « Brouillon ». Aucun changement de valeur métier, permission, API, stockage, Core ou comportement de validation.

**Tests RTL modifiés :** vérifier la présence et les classes de couleur des deux badges, plus le repli neutre sur un état inconnu. Tests/lint/build non exécutés depuis GitHub ; contrôler localement le test ciblé, la suite process-sheets, le lint et le build. Pas de PR, merge ou ouverture du lot 4.

---

# M-006 — Badge éditorial, statut d'enregistrement et icône PDF (2026-10-28)

**Branche de travail :** `feature/m006-fiches-process`. Ajustement UX demandé sur captures : badge `Brouillon` (warning) / `Validée` (success) immédiatement à droite du titre, via `StatusBadge` partagé comme M-004 ; le statut de sauvegarde manuelle (`Enregistré`, `Non enregistré`, etc.) est désormais **hors** du panneau, directement sur sa gauche. Le panneau est réservé aux icônes d'actions. La phrase « Vous pouvez néanmoins valider la Fiche process. » a été supprimée de la confirmation des ingrédients non affectés, sans modifier sa nature non bloquante.

L'icône `FileDown` « Exporter la Fiche process en PDF » est intégrée **visiblement mais avec `aria-disabled=true` et sans callback** : aucun PDF réel n'existe actuellement pour M-006. L'export PDF et la mise en page imprimable, explicitement traités comme lot fonctionnel séparé dans `docs/m006/M-006-TECHNICAL-DESIGN.md`, nécessitent leur cadrage métier (données exportées, état Brouillon/Validée, droits, coût/quotas, rendu/versions) avant création de routes et de générateurs PDF. Ne pas le confondre avec l'export M-004 ni déclencher une impression navigateur sous une étiquette PDF trompeuse.

**Tests :** assertions RTL mises à jour pour le badge près du titre et sa couleur, le statut juste avant le panneau, cinq icônes dont PDF non actionnable, et l'absence de phrase superflue. Revue statique des 12 fichiers M-006. Aucune nouvelle exécution locale des tests, lint, build ou E2E attestée ; ne pas affirmer la validation du lot 3. Aucun backend, Core, base ou contrat métier modifié ; pas de PR/merge ni lot 4.

---

# M-006 — Correction des deux échecs HTTP après revalidation M-004 (2026-10-28)

**Contexte vérifié :** exécution locale utilisateur de `backend/tests/modules/process` : 8 fichiers, 70 tests, 68 réussis et 2 échecs dans `processSheet.http.test.js`. Le test « composition identique » créait accidentellement un **renommage** d'ingrédient puis attendait `CURRENT` ; le test « nom modifié » créait accidentellement une **variation de quantité** puis attendait `REVIEW_REQUIRED`. Le comparateur et les réponses backend suivaient la règle métier ; il s'agissait de **fixtures inversées**, pas d'un défaut du service.

**Correctif sur la branche `feature/m006-fiches-process` :** seules les deux fixtures HTTP sont remises à leur place (quantité `2 → 3` versus nom `Ingrédient renommé`). Avant les appels GET, les tests vérifient désormais directement dans les deux snapshots officiels qu'une seule dimension métier a changé. Contrôle supplémentaire de la liste des différences et de la correspondance non résolue pour le renommage. Les assertions après les anciens points d'arrêt sont conservées et étendues : refus HTTP 409 d'une réconciliation inutile, rollback sans écriture, refus 409 d'une validation avec nom modifié, refus 400 d'un mapping absent avec révisions et audit inchangés, adoption explicite en 200, maintien des instructions et revalidation. Revue des cinq usages du helper `supersedeM004Validation` dans ce fichier : quantité seulement pour les deux scénarios neutres, nom pour les trois scénarios de réconciliation / concurrence.

**Preuve manquante :** tests modifiés mais **non réexécutés** dans cet environnement (Node local 22, projet exige Node 24.7–24.x, dépôt complet et MongoDB indisponibles). Les 68 réussites et 2 échecs sont ceux du **commit antérieur** ; ne pas annoncer 70/70. Relancer `npx vitest run backend/tests/modules/process/processSheet.http.test.js` puis `npx vitest run backend/tests/modules/process`, avant lint, frontend et gates. Aucun Core/backend métier/migration modifié, pas de PR/merge et lot 4 non lancé.

---

# M-006 — Règle d’identité des ingrédients et UX simplifiée (2026-10-28)

**Branche :** `feature/m006-fiches-process`. **Nouvelle décision propriétaire :** seule l'identité d'un ingrédient (nom ou Référence Produit `productVariantId`) peut nécessiter une réconciliation M-004/M-006 ; ne jamais traiter prix, quantités, unités, fournisseurs, ordre ou données d'optimisation comme des motifs de blocage. Les doublons de références restent des occurrences distinctes. Les brouillons M-004 non officiels ne bloquent plus la validation d'un process existant basé sur la dernière composition officielle.

**Code modifié :** `processSheetReconciliation.js` compare la liste multi-ensemble nom/référence ; `processSheet.service.js` n'expose `compositionOutdated` qu'après comparaison des identités officielles ; `processSheetReconciliation.service.js` retourne `CURRENT` si les ingrédients sont identiques, même après revalidation M-004, et permet une réconciliation sur version officielle même avec brouillon M-004 ouvert ; `processSheetValidation.service.js` compare les ingrédients sous transaction/lock et autorise une validation M-006 après revalorisation ou variation de quantités. **Aucune mise à jour silencieuse de la référence et des associations tant qu'elles restent compatibles sur l'ancien snapshot officiel.** Modale ciblée sur les différences et les associations incertaines ; si tous les ingrédients sont affectés, validation directe, sinon avertissement non bloquant.

**UX :** panneau de contrôle compact réuni avec le titre, tooltips d'action courts. Les actions à icône restent présentes et les règles de disabled et RBAC inchangées. Les instructions et affectations reconnues ne sont pas effacées.

**État des preuves :** revue statique, tests backend HTTP/unitaires et RTL adaptés/ajoutés sur GitHub ; aucun nouveau Vitest/Supertest, lint, build, E2E ou `release:check` exécuté localement. Les derniers 111/112 tests frontend signalés par l'utilisateur correspondent à un commit antérieur et ne qualifient pas ce correctif. La recette doit couvrir M-004 revalidée tarif seul, quantité seule, fournisseur/unité/ordre seuls, nouveau nom ou produit, doublons, M-004 en révision, M-006 Validée et revalidation, permissions/409, et 0 ou plusieurs ingrédients non affectés. **Lot 3 ouvert ; ni PR ni merge ni lot 4.**

---

# M-006 — Correction du test de focus du panneau de contrôle (2026-10-28)

**Preuve utilisateur avant correction :** Vitest frontend `src/features/process-sheets` — 12 fichiers, 112 tests : 111 réussis, 1 échec. Échec circonscrit à `process-sheet-control-panel.test.jsx`, assertion `findByRole('tooltip')` : Base UI rend le conteneur de l'aide avec `role="presentation"` et un popup `data-open`; le log montre le contenu « La composition est déjà à jour. » déjà monté après focus. Il ne démontre pas de défaillance de l'info-bulle elle-même.

**Correction committée :** recherche du texte précis par Testing Library, puis contrôle de l'état popup ouvert (`[data-open]`) au lieu de supposer `role=tooltip` ou une géométrie jsdom réelle. Le premier scénario parcourt les actions au clavier (Tab), exerce Entrée/Espace/clic sur l'action indisponible, puis vérifie que les callbacks métier n'ont pas été déclenchés. Deux variantes couvrent les aides au focus et la neutralisation clavier/clic pour Enregistrer et Valider. Le scénario des quatre actions autorisées reste présent. Audit statique des 12 fichiers de tests M-006 : aucun autre sélecteur `findByRole('tooltip')` ou `getByRole('tooltip')` trouvé.

**Statut après correction :** code et tests mis à jour sur `feature/m006-fiches-process`. Les 111 tests verts rapportés concernent **le commit antérieur**. Aucune nouvelle exécution Vitest, ESLint ou build disponible depuis cet environnement (dépôt exécutable privé et Node 24 local non accessibles). Exécuter `npm --prefix frontend run test -- src/features/process-sheets`, puis `npm --prefix frontend run lint` et `npm --prefix frontend run build`. En cas de nouvel échec, examiner le log réel avant de conclure. Pas de changement métier, API, RBAC, schéma, Core, PR ou lot 4.

---

# M-006 — Panneau de contrôle unifié de fabrication (2026-10-28)

**Branche :** `feature/m006-fiches-process`. **Statut : implémentation et tests RTL committés ; gates et QA locale non exécutées ; lot 3 non validé.** Aucun changement Core, modèle, endpoint, RBAC ou composition M-004 ; lot 4, PR et merge non engagés.

La barre M-006 regroupe désormais quatre actions à icône dans `ProcessSheetControlPanel`, à droite des deux états « Brouillon/Validée » et « Enregistré/Modifications non enregistrées ». Elle apparaît sous le titre de la Fiche process, en remplaçant le bouton isolé de réconciliation et l'ancienne rangée de boutons texte dans l'éditeur. L'organisation reprend les conventions de `TechnicalSheetControlPanel` en réutilisant le composant transversal `ActionIconButton` ; aucune primitive de tooltip dupliquée. Les quatre actions sont : Aperçu/Retour édition, Actualiser la composition, Enregistrer le brouillon, Valider la Fiche process.

**Disponibilité :** les actions conservent leur position quelle que soit la permission, le statut ou la présence de changements. Le composant applique `aria-disabled` aux actions interdites (plutôt que l'attribut natif `disabled`), afin de conserver survol et focus clavier pour l'info-bulle ; le callback est retiré dans cet état, sans mutation. Les gardes existantes de l'éditeur et les autorisations backend sont conservées. Chaque icône a un `aria-label` explicite, et une seule info-bulle d'action décrit soit son usage soit la raison de l'indisponibilité. Le mode Aperçu annonce « Revenir à l’édition » tout en conservant sa place. L'ancienne duplication de boutons et les info-bulles `(i)` accolées aux actions sont supprimées. Les infos de section conservées sont distinctes des actions.

**Tests écrits / adaptés, NON exécutés :** panneau autonome (quatre actions, état disabled accessible, absence d'exécution, focus/tooltip, callbacks), éditeur réel (validation/sauvegarde/aperçu), page isolée (transmission des permissions/état de composition) et intégration (un groupe et quatre actions, lecture seule). Exécuter `npm --prefix frontend run test -- src/features/process-sheets`, `npm --prefix frontend run lint`, `npm --prefix frontend run build`, puis QA clavier (focus et info-bulles disabled), souris, tactile, thème clair/sombre, vue mobile, sticky. Le bouton de confirmation à l'intérieur de la modale conserve son propre contrat UX.

**Point de reprise :** aucune preuve de réussite Vitest, ESLint, build ou `release:check` n'est disponible ; l'environnement distant GitHub ne donne pas accès à MongoDB/serveur local. Ne pas qualifier ce lot de validé avant les gates et la recette utilisateur.

---

# M-006 — Visibilité persistante des actions et aides en info-bulles (2026-10-28)

**Sur la branche `feature/m006-fiches-process`, code et tests committés ; gates et QA non exécutées.** Correction de l'UX de réconciliation : l'action « Actualiser la composition » n'est plus conditionnellement montée/démontée ; elle reste visible, activée uniquement si une comparaison est nécessaire ou si la Fiche technique est en modification, et si process/Dossier actifs. Icône `InfoTooltip` accessible expliquant chaque indisponibilité. L'éditeur rend désormais visibles les boutons de validation et de sauvegarde même sans permission d'écriture ou quand il n'y a rien à faire, et explique `disabled` avec une aide adjacente. Le bouton de confirmation dans la modale de réconciliation reste visible pour tous les états, désactivé si une condition métier manque.

Les sous-titres et explications secondaires des modales de réconciliation et de confirmation de validation sont placés dans les `InfoTooltip` métier existants ; les informations essentielles sur l'état et la décision demeurent visibles. Descriptions `sr-only` pour l'accessibilité. Tests React existants adaptés et cas de non-disparition ajoutés, sans preuve d'exécution. Ne pas conclure à une validation locale ; aucun développement lot 4, aucune PR/merge.

---

# M-006 — Réconciliation des compositions M-004 et UX de validation (2026-10-28)

**Branche :** `feature/m006-fiches-process`. **Statut : code et tests committés, aucune gate ni QA locale exécutée. Lot 3 non validé ; lot 4 toujours bloqué.**

Le cas utilisateur `Tartine auvergnate` a révélé une absence de parcours pour adopter la validation officielle M-004 plus récente, y compris après une revalorisation sans changement de fabrication. Les codes de refus serveur étaient confondus dans un seul HTTP 409, tandis que les alertes techniques apparaissaient en ligne dans l'éditeur.

**Implémenté :** champ `ProcessSheet.compositionValidation` optionnel pour la référence courante (repli sur `sourceValidation` d'origine, qui reste immuable) ; comparateur des snapshots officiels sur les données de fabrication, propositions d'identité d'occurrence strictement sûres, mapping manuel pour les autres, retrait explicite possible, transaction MongoDB avec double revision + verrou M-004, droits EDIT+VALIDATE, audit métier sans historique de versions M-006 ; routes GET `/:id/composition-review` et POST `/:id/reconcile`. Le POST de validation utilise désormais la référence courante et expose des codes métier dédiés (ancienne composition, révision ouverte, parent indisponible, révision process modifiée, étape manquante, association invalide). Le Core n'est pas modifié.

**UI :** suppression du bandeau d'avertissement de composition et des erreurs techniques affichées sous les boutons ; action compacte « Composition à actualiser »/« Fiche technique en modification » en en-tête, dialogue Base UI de comparaison et affectation contrôlée avec issue « Retirer l'association », confirmation de validation avec signalement non bloquant des ingrédients non affectés, erreurs en dialogue avec action, distinction « Enregistré » (sauvegarde locale) et « Brouillon »/« Validée » (état métier). Le référencement est explicite et sans pertes silencieuses d'instructions.

**Tests ajoutés/mis à jour, non exécutés :** comparateur (économie seule, changement de quantité, doublons, suppression explicite, cibles invalides), HTTP Supertest (validation M-004 renouvelée, maintien Validée sans changement de fabrication, retour Brouillon sur composition modifiée, 400/403/409, audit, unique process), RTL dialogue et formulaire, contrat RTK Query. Exécution locale nécessaire : suite backend process et migrations, frontend process-sheets, lint backend/frontend, build, E2E métier, `release:check` sur la base dédiée. Vérifier les permissions M-006, l'absence de double association, le rollback en transaction, le rendu mobile/clavier clair/sombre, et les synchronisations RTK Query à la revalidation M-004.

**Référence technique :** `docs/m006/M-006-RECONCILIATION.md`. Le rétablissement des références M-004 n'est pas une revalidation forcée de M-004, un clonage de Fiche process ou un historique M-006. Champ facultatif : aucune migration destructive ; contrôler compatibilité et sauvegarde de DB avant un déploiement. La prise en compte de la composition effectivement différente conserve l'obligation de nouvelle validation explicite.

---

# M-006 — Correctif ciblé du clic Valider (2026-10-28)

**Constat utilisateur :** lors de `POST /:processSheetId/validate`, une `CastError` Mongoose sur `editorialState` signalait `{ $ne: 'VALIDATED' }`. La configuration de production applique `mongoose.set('sanitizeFilter', true)` dans `backend/config/db.js`. Le `mongoose.trusted()` entourant le filtre complet ne suffit pas à signaler comme fiable la valeur opérateur du champ imbriqué.

**Correction confirmée statiquement :** `backend/modules/process/processSheetValidation.service.js` exige désormais `editorialState: PROCESS_SHEET_EDITORIAL_STATE.DRAFT` dans le filtre atomique `findOneAndUpdate`. Cette égalité explicite élimine `$ne` et maintient le verrou de révision `expectedRevision`, la transaction, RBAC et les vérifications M-004. Le schéma, le Core et les migrations restent inchangés.

**Régression ajoutée :** dans `backend/tests/modules/process/processSheet.http.test.js`, chargement explicite de la configuration réelle `backend/config/db.js`, puis scénario de validation HTTP 200 d'un process possédant une phase et une étape documentée **sans aucun ingrédient affecté** ni justification. Vérification de `sanitizeFilter === true`, de l'état `VALIDATED`, de la révision, d'une seule écriture d'audit, du refus d'une seconde validation (409), de l'absence de snapshot M-006 et de la référence officielle M-004 conservée. Ce scénario matérialise les décisions du contrat du 2026-10-27 : les affectations manquantes ne bloquent pas.

**Audit statique complémentaire :** autres opérateurs consultés dans les services process ; `$in` et `$ne` des recherches Mongoose déjà transmis comme valeurs `mongoose.trusted`, et `$type` de l'agrégation est distinct du filtrage Mongoose. Aucun changement opportuniste d'autre module.

**Preuves non obtenues :** aucun test Vitest/Supertest, lint, build, E2E ni `release:check` exécuté après le correctif ; aucun accès à la base MongoDB locale ou au runtime Node 24 du poste de développement. Vérification locale requise avec une base dédiée `_test` : `npx vitest run backend/tests/modules/process/processSheet.http.test.js`, puis `npx vitest run backend/tests/modules/process`, `npm run lint`, `npm --prefix frontend run test -- src/features/process-sheets`, `npm --prefix frontend run lint`, `npm --prefix frontend run build`, et `npm run release:check` une fois l'environnement E2E préparé. Refaire en navigateur le cycle validation → sauvegarde modifiée → revalidation, et consulter MongoDB après l'erreur ancienne pour vérifier l'absence d'état partiel.

**Périmètre :** correction d'incident du lot 3 uniquement. La modale de contrôle préalable à la validation et le renommage du compteur d'ingrédients sont des propositions UX **non implémentées**, à traiter séparément après stabilisation. Pas de lot 4, pas de PR ni de merge.

---

# Reprise M-006 — Stabilisation statique du lot 3 (2026-10-28)

**Statut : correctifs et tests committés sur `feature/m006-fiches-process`, non validés par exécution locale.** Le HEAD de départ vérifié était `ec21588561242adb994339613186f5354b6413de`. Ne pas ouvrir le lot 4, de PR ou de merge tant que le lot 3 n'est pas accepté après vérification locale.

## Corrections du lot 3

- **Révisions distinctes :** le PUT brouillon retourne désormais `draft.revision` et `draft.processRevision` (révision de l'agrégat après l'écriture transactionnelle). L'éditeur conserve ces deux jetons séparément. La validation POST envoie la révision d'agrégat la plus récente confirmée, non le compteur de contenu du brouillon. Une revalidation après première validation et nouvelle sauvegarde n'est plus interdite du seul fait que les compteurs divergent ; les gardes dirty/conflit et le contrôle serveur 409 restent en place.
- **Cohérence M-004 :** le service de validation refuse désormais une nouvelle validation M-006 pendant qu'un brouillon de révision M-004 est ouvert, après le verrouillage transactionnel du parent. Un process existant reste consultable ; aucune composition M-004 n'est modifiée.
- **Permissions :** `process-sheet:validate` existe dans le registre métier, le middleware de validation et la migration existante `migration:m006-process-validate-permission`. Aucune migration supplémentaire créée. Son exécution sur la base de développement et les permissions effectives de l'utilisateur restent à confirmer localement.
- **Tests ajoutés :** Supertest — validation/revalidation, sauvegarde identique, jetons distincts, révision périmée (409), droit absent (403), contenu vide (400), révision M-004 ouverte (409), absence d'historique M-006 ; RTL — revalidation avec jetons disjoints et jeton agrégat après PUT ; migration — permission VALIDATE retrouvée par Owner.

## Preuves et vérifications manquantes

La lecture GitHub et l'analyse du code **ne sont pas des tests exécutés**. Aucun nouveau log Vitest, ESLint, build, E2E ou `release:check` n'a été obtenu dans cet environnement. État MongoDB local inconnu. Dernier log utilisateur pré-correctifs : 95 tests frontend M-006, 91 réussis et 4 échoués ; deux erreurs ESLint corrigées depuis, sans preuve d'une relance complète.

Ordre opérationnel : (1) relever branche/HEAD et état Git local ; (2) vérifier la base MongoDB effective sans exposer l'URI ; (3) lire les permissions du rôle effectif et les opérations de migration déjà effectuées ; (4) si nécessaire, exécuter uniquement la migration de permission existante après contrôle de ses dépendances ; (5) reconnexion/actualisation du contexte de droits ; (6) tests backend process et migration, tests RTL process, lint backend/frontend et build ; (7) E2E du cycle de revalidation et `release:check` sur la base dédiée ; (8) QA de présence du bouton, rôles, 409, thème et responsive. En cas d'échec, corriger uniquement les anomalies reproduites, sur la même branche.

**Point de vigilance :** les contenus métier M-006 restent uniques et mutables ; les versions officielles immuables M-004 et les révisions de bibliothèques restent inchangées. Le champ hérité `currentValidatedState` de ProcessSheet n'est pas renseigné.

---

# Reprise M-006 — Fiches process (2026-10-26)

## Correctif ESLint frontend M-006 — 2026-10-27

Log local utilisateur : deux erreurs `no-unused-vars` dans `process-sheets-api.js:169` et `process-sheet-draft-editor.test.jsx:674`. Le hook `useValidateProcessSheetMutation` était destructuré par le module RTK Query mais absent du bloc d'exports, bien qu'utilisé par l'éditeur : correction en l'exportant explicitement. Le test RTL de blocage de validation déclarait un `userEvent.setup()` inutilisé : déclaration retirée et test rendu synchrone. Le test `process-sheets-api.test.js` vérifie désormais également l'export du hook pour prévenir la régression. Correction frontend uniquement ; aucune modification backend, Core, schéma ou migration. Le lint et les tests n'ont pas été relancés dans l'environnement de l'assistant ; résultat vert à confirmer localement. Même branche, aucune PR/merge.

---

## Correctif RTL intégration validation — 2026-10-27

Log local utilisateur Vitest 4.1.11 : **95 tests M-006, 91 réussis, 4 échoués**, tous dans `process-sheet-workspace-page.integration.test.jsx`. Cause commune : le mock complet de `process-sheets-api` n'expose pas le hook `useValidateProcessSheetMutation` nouvellement requis par le vrai `ProcessSheetDraftEditor` ; tous les cas échouent avant leur parcours métier au rendu React.

Correction limitée au fichier de test d'intégration : ajouter `validate: vi.fn()` à `mocks`, exposer `useValidateProcessSheetMutation: () => [mocks.validate, { isLoading: false }]`, supprimer l'assertion devenue obsolète de présence du message « Brouillon enregistré. » après sauvegarde, puisque le statut « À jour » est déjà affiché. Aucun backend, Core, migration ou composant de production modifié dans ce correctif.

**Résultat attendu après relance, non constaté :** 4 tests d'intégration réussis et 95/95 pour la suite M-006. Aucun Vitest, lint, build ou gate exécuté par cet assistant. Conserver `feature/m006-fiches-process`, sans PR ni merge.

---

## Lot 2 — Contrat M-006 rectifié : une Fiche process courante et revalidation (2026-10-27)

**Décision du propriétaire confirmée :** pour chaque Fiche technique M-004, zéro ou une Fiche process M-006 ; la Fiche process validée peut être modifiée. Si une **modification métier réelle est enregistrée**, l'état redevient Brouillon et une validation explicite est requise. Une consultation, saisie locale non sauvegardée ou sauvegarde identique ne doit pas invalider. Le process garde son identité et son contenu courant, **sans historique des anciennes versions métier M-006**. Ne pas toucher aux versions officielles immuables M-004 ni aux révisions historiques des modèles de bibliothèque.

**Modifications du lot : exclusivement documentation.** Contrat fonctionnel `docs/m006/M-006-FICHES-PROCESS-CADRAGE-PROPOSITION.md` actualisé, conception `docs/m006/M-006-TECHNICAL-DESIGN.md` clarifiée, cohérence `docs/PRODUCT-SCOPE.md`, `docs/ROADMAP.md`, `docs/DEBT.md`, `docs/domain/DOMAIN-MODEL.md`, `docs/domain/GLOSSARY.md`. Les descriptions historiques datées des anciens lots ne sont pas de nouvelles autorisations d'implémenter une version immuable M-006 ; le nouveau contrat prévaut.

**Points de conception bloquants avant lot 3 :** `ProcessSheet.currentValidatedState` ObjectId sans implémentation effective de validation ; `sourceValidation` immutable ; `ProcessSheetDraft` existant ; représentation et comparaison du contenu courant, contrôle d'un PUT identique, concurrence `expectedRevision`, autorisation `process-sheet:validate`, traçabilité sans copie des anciens contenus et vérification de cohérence M-004. **Aucune décision de migration de données n'a été présumée.** La suppression physique autonome est un autre lot, non lancé.

**État des preuves :** le lot 1 d'aperçu est committé mais aucun retour de tests locaux post-lot 1 n'a été fourni ; le dernier log disponible est antérieur au lot 1 (89/90 avec correctif Base UI depuis). Les modifications du lot 2 sont documentaires et n'ont pas été accompagnées d'une exécution de Vitest, lint, build ou `release:check` par l'assistant. Garder la même branche et **ne pas engager le lot 3** avant validation de ce contrat et des vérifications locales applicables. Aucune PR/merge ni modification `main`.

---

## Lot 1 — Prévisualisation M-006 épurée (2026-10-27)

**Branche conservée :** `feature/m006-fiches-process`. À la demande du propriétaire, les lots suivants attendent chacun la vérification des tests locaux, sans PR ni merge.

**Code :** `frontend/src/features/process-sheets/components/process-sheet-preview.jsx` et `process-sheet-row-actions.jsx`. La prévisualisation ne présente plus de paragraphes d'explication visibles, de sous-titres « Ingrédients de la phase / de l'étape », de badges d'ingrédients ou de numéros « ligne N ». La description du Dialog reste disponible aux technologies d'assistance via `sr-only`. Les phases sont présentées sans carte bordée ; les étapes sont indentées et les ingrédients affichés en texte simple. Les ingrédients affectés directement à une phase sont rendus dans celle-ci et ceux d'une étape exclusivement dans celle-ci, plutôt que d'agréger les affectations de toutes les étapes sous la phase. Les sélections restent basées sur `lineKey` : les occurrences identiques ne sont pas fusionnées. Le bouton d'aperçu dans l'atelier utilise le même composant.

**Tests :** nouveau test `process-sheet-preview.test.jsx` (noms sans numéros, distinction des occurrences identiques, niveau de rattachement, conservation des instructions et champs de détails) et adaptation du test de prévisualisation de liste dans `process-sheets-page.test.jsx`. Pas de modification API, modèles, MongoDB, Core, RTK Query, droits ou cycle de vie.

**État réel :** commits écrits via GitHub, pas de test local, lint, build, QA visuelle ou gate exécutés ici. Le dernier résultat fourni pour l'ancien lot indiquait 89/90 avec un test Base UI corrigé au commit `5c4daa3` sans preuve d'exécution post-correctif. Pour valider ce lot, exécuter les tests du composant d'aperçu, de la liste et de l'éditeur, puis la suite M-006, lint et build ; constater aussi le rendu Desktop/mobile et clair/sombre. Ne pas lancer le lot suivant tant que les résultats ne sont pas confirmés.

**Lots suivants séparés, non commencés :** mise à jour du cadrage canonique pour la nouvelle règle décidée le 2026-10-27 (une unique Fiche process courante par M-004, pas d'historique de versions M-006, validation invalidée à la prochaine modification réellement enregistrée), puis implémentation réelle de la validation et, dans un lot indépendant, de la suppression définitive et sécurisée. Les anciennes mentions de « version officielle immuable / historique consultable » des documents M-006 restent historiquement présentes et doivent être remplacées au prochain lot contractuel avant tout développement du cycle de vie.

---

## Correctif RTL ciblé — Select Base UI et label Outlined (2026-10-27)

**Preuve utilisateur :** exécution locale Vitest v4.1.11, suite M-006 : 9 fichiers, 90 tests, **89 réussis et 1 échec**. Seul le test `process-sheet-create-dialog.test.jsx` « déplace les libellés outlined au focus et garde le libellé relevé après sélection » échoue à `getByRole('option', { name: 'Tartine validée' })`. Le DOM montre `aria-expanded="false"` après `user.click(linked)` sous jsdom/Base UI. Les 12 autres tests de création et les 32 tests du brouillon sont verts dans ce log.

**Correctif limité au test** : utiliser l'helper `selectByKeyboard(user)` existant pour réaliser la sélection dans le scénario Outlined, tout en conservant les assertions de focus, de passage à `filled`, de valeur affichée et de disponibilité de « Créer et ouvrir ». L'autre test « demande uniquement le titre et la Fiche technique éligible » conserve le parcours au clic, ce qui préserve une couverture souris. Aucun code de production, Core ou backend modifié.

**Preuves après commit :** Vitest, lint, build et `release:check` non exécutés depuis cet environnement GitHub ; ne pas annoncer 90/90 tant qu'un nouveau log local n'a pas été fourni. Relancer en premier les 13 tests de la modale, puis les 90 tests M-006, lint et build.

---

## QA visuelle — corrections de modales et liste M-006 (2026-10-27)

Suite aux captures du propriétaire, un lot de présentation a été appliqué sur `feature/m006-fiches-process` :

- Dans les deux modales d'options des étapes, la description auparavant visible est remplacée par le `InfoTooltip` placé après le titre. Une `DialogDescription` `sr-only` conserve la description accessible. Aucun changement sur la validation locale et la sauvegarde explicite.
- Dans la création M-006, seul le `(i)` du titre demeure ; les deux `ProductVariantField` conservent leurs labels Outlined mais sans `helpContent` ni `helpLabel`. Si la liste des Fiches techniques éligibles est chargée et vide, le message exact « Aucune fiche technique éligible » apparaît en `text-destructive`. Le contrôle d'éligibilité serveur et la pagination demeurent inchangés.
- Dans la liste, la colonne technique « Statut » est masquée, sans modifier `ProcessSheet.status` ni les cascades M-004. La colonne « État » conserve Brouillon/Validée (le backend ne délivre actuellement pas de validation M-006). Un bouton `…` ouvre un Popover/Base UI avec actions iconographiques : Ouvrir (navigation effective) et Prévisualiser (GET réel, aperçu non modifiant du **brouillon enregistré**). L'entrée Supprimer est présentée en rouge **mais désactivée et explicitement indisponible** : elle ne doit pas être considérée fonctionnelle avant une implémentation backend réelle.
- Les labels courts de durées « Repos (min) » et « Cuisson (min) » évitent la troncature visuelle de la capture ; leurs noms accessibles conservent « Repos / attente (min) » et « Cuisson / traitement (min) ».
- Les tests RTL de modale de création, édition d'étape et liste ont été adaptés aux changements, notamment lecture serveur du preview, absence de colonne statut, absence de (i) dans les deux champs, présence des (i) des modales, affichage du message vide et action Supprimer désactivée.

**Distinction avec les lots métier NON livrés :** la validation officielle M-006, ses versions immuables, son historique et la suppression physique autonome sont inscrits au contrat fonctionnel `docs/m006/M-006-FICHES-PROCESS-CADRAGE-PROPOSITION.md` mais aucun endpoint `POST .../:id/validate` ni `DELETE .../:id` n'existe dans `backend/modules/process/processSheet.routes.js`. Ne pas simuler ces commandes dans React, ni changer le statut technique miroir de M-004 pour simuler une validation. Une implémentation réelle impose cadrage de la concurrence `expectedRevision`, cohérence M-004, modèle de versions officielles, permissions dédiées, audit, transactions et effets de purge sur les brouillons/validations/usages sans altérer la Fiche technique ni la bibliothèque. Avant suppression, préserver la règle parent M-004 ACTIVE et vérifier ses transitions concurrentes, plus le relâchement de l'index d'unicité.

**État des preuves :** dernier log utilisateur disponible sur le lot précédent : 31 tests réussis sur 32 avec une erreur de syntaxe de requête Testing Library, corrigée depuis ; aucun nouveau log local de ce lot n'a été reçu. Aucun test, lint, build, Supertest, gate `release:check` ni QA mobile/clair/sombre exécutés depuis GitHub. Après récupération, lancer les tests de `process-sheet-create-dialog.test.jsx`, `process-sheet-draft-editor.test.jsx`, `process-sheets-page.test.jsx`, puis la suite M-006, lint, build et gates applicables. Pas de PR ou de merge sans preuves et validation.

---

## Correctif RTL — sélecteur dans le groupe Qualité (2026-10-27)

**Log utilisateur Vitest 4.1.11 :** `process-sheet-draft-editor.test.jsx` : 31 tests réussis sur 32. L'unique échec est une erreur JavaScript dans le test « bloque les lignes facultatives incomplètes avant de les placer dans le brouillon » : `within(dialog).getByRole('group', { name: 'Qualité' }).getByRole(...)`. `getByRole` retourne un élément DOM, qui ne possède pas cette méthode. Correctif limité au test : stocker le groupe puis appeler `within(quality).getByRole('button', { name: 'Ajouter un contrôle' })`. Aucun code métier, Core, schéma ou migration modifié. **Exécution après correction non encore communiquée** ; relancer le fichier de 32 tests et les gates applicables avant de conclure.

---

## Lot UX M-006 — modales des compléments d'étape et statuts de sauvegarde (2026-10-27)

**Périmètre :** finition ergonomique du brouillon sur `feature/m006-fiches-process`. Les deux volets « Temps, température et équipements » et « Vigilance, qualité et maîtrise sanitaire » de l'éditeur d'étape ont été remplacés par des boutons ouvrant deux modales dédiées, également consultables en lecture seule. Titre de l'étape, instructions et affectations d'ingrédients restent dans l'éditeur principal. Les états « Renseignés » / « Facultatifs » sont calculés séparément pour chacune des deux catégories.

**Champs :** les saisies utilisent le composant flottant `ProductVariantField` déjà réemployé par M-006 (label Outlined, placeholder d'exemple affiché au focus). Trois durées numériques en colonnes compactes sur écrans adaptés, température séparée, équipements/vigilances en listes ajoutables, contrôles qualité et sanitaires avec instruction, critère attendu et mesure corrective. Les longueurs et bornes du contrat Zod M-006 sont conservées ; les lignes ajoutées mais non renseignées sont refusées en modale avant application au brouillon.

**Transactions UX :** ouvrir la modale effectue une copie locale des champs de la seule catégorie. « Annuler » et fermeture modale jettent cette copie ; « Valider » applique la catégorie au brouillon React sans PUT réseau. Seul le bouton global « Enregistrer le brouillon » lance toujours la mutation avec `expectedRevision` et conserve la gestion 409. Pas de modification serveur, de schéma, de Core ni de migration.

**États textuels :** « À jour » et le message d'enregistrement réussi utilisent `text-success` (vert) ; « Modifications non enregistrées », `text-warning` ; « Erreur d’enregistrement », « Conflit d’enregistrement » et messages d'échec, `text-destructive`. Aucun badge ni fond coloré. Les variables sémantiques existantes assurent les variantes clair/sombre.

**Vérifications :** tests RTL de l'éditeur complétés (ouverture, fermeture, annulation, état local, payload, édition qualité/sanitaire, validation incomplète, lecture seule, états texte). Le test d'édition d'un brouillon complet a été adapté : il ferme désormais la modale avant le clic sur le bouton de sauvegarde qui, correctement, est inert derrière le `Dialog` Base UI. Les tests antérieurs déclarés verts par le propriétaire ne valent pas preuve du nouveau lot : nouveaux tests Vitest, ESLint, build, QA visuelle et gate globale sont à exécuter localement et à journaliser. Aucun merge/PR autorisé sans validation.

---
## Correctif ciblé test de création M-006 (2026-10-27)

Journal utilisateur : **82 tests réussis / 83**, seul échec dans `process-sheet-create-dialog.test.jsx`, scénario « soumet exactement le titre et la référence M-004 choisie ». Après la saisie du titre, le clic jsdom sur le `Select` Base UI ne laisse parfois pas la liste ouverte (`aria-expanded=false`) ; l'assertion ne trouve donc pas l'option « Tartine validée ». Les autres tests de la même modale passent, dont des scénarios `selectByKeyboard()` validant la sélection et la soumission. Correction **test seulement** : le test de contrat du payload utilise l'helper clavier commun déjà éprouvé, puis vérifie le bouton activé, les données envoyées au POST et le callback de création. L'ouverture et la sélection à la souris restent testées dans les tests « demande uniquement le titre » et « déplace les libellés outlined ». Aucune modification de `Select`, de la logique de production, du Core, du backend ou des données.

Gates **non exécutées** dans cet environnement. Relancer les 13 tests de la modale, puis les 83 tests du module process, lint et build. Un nouvel échec du test clic conservé justifierait un diagnostic interaction/positionnement Base UI plus profond, plutôt que de retirer sa couverture.

---

## Reprise — lot UX arborescence structurante M-006 (2026-10-27)

Après captures et validation UX utilisateur, refonte frontend ciblée sur `feature/m006-fiches-process`. L'arbre pilote les phases : création via popover backend Workspace (libellé `FolderPlus Phase` distinct du `+` d'étape), renommage inline via crayon (Entrée / blur = commit du brouillon, Échap = annulation), suppression via corbeille visible au hover/focus et sur tactile. Phase réellement vide = suppression locale immédiate ; avec instructions/ingrédients/étapes = `Dialog` de confirmation. La suppression reste persistée uniquement lors de la prochaine sauvegarde explicite. Le panneau de phase indique `Phase N : Titre` et conserve seulement instructions et ingrédients (plus déplacement avec tooltip). Plus de champ titre ni de bouton « Choisir dans la bibliothèque » à droite. Les étapes continuent d'être complètes dans leur propre éditeur ; leurs boutons iconographiques utilisent un composant tooltip M-006 réutilisable. Focus de texte ajusté localement sans modification de la primitive Core.

Tests RTL du brouillon et intégration page adaptés à l'absence du champ titre de phase dans le formulaire ; ajout de scénarios renommage, suppression et focus. Les tests et gates sont **à exécuter réellement** sur l'environnement Node 24/MongoDB local ; aucun passage au vert ne peut être annoncé depuis cette session. Aucun backend/Core modifié. L'ancien travail de seed Workspace et ses contrats n'est pas repris dans ce lot.

---

## Test frontend M-006 — modal 409 et navigation inert (2026-10-27)

Dernier log local : **20 tests réussis sur 21** dans `process-sheet-draft-editor.test.jsx`. L'unique échec concerne l'assertion du test « ne crée pas de phase dans le brouillon si la création serveur échoue » : après HTTP 409, le `Dialog` « Nouvel intitulé de phase » reste ouvert, ce qui est attendu, et Base UI rend le contenu derrière le modal `aria-hidden` / `inert`. La fonction de test `navigation()` utilisait `getByRole` sans `hidden` et ne pouvait donc pas trouver l'arbre tant que le modal était actif. Le test a été corrigé sans toucher à la production : il vérifie le message 409 et la conservation de la saisie **dans le dialogue**, le ferme via « Annuler », puis vérifie l'absence de phase, le statut « À jour » et l'absence de PUT. Cela préserve le comportement accessible de Base UI et les invariants métier. Exécution des tests après correctif encore à confirmer localement.

---

## Correctif M-006 — erreurs en cascade à l'ouverture du menu (2026-10-27)

Le propriétaire a fourni une nouvelle exécution locale du fichier \`process-sheet-draft-editor.test.jsx\` : **6 échecs, 15 réussites (21 tests)**. Les traces disponibles documentent de nouveau l'absence de l'option « Autre phase… » après clic, avec \`aria-expanded=false\` sur le \`Select\`. Les six échecs ne démontrent pas six anomalies métier distinctes ; ils peuvent découler du même helper \`addFreePhase\`.

**Approche corrective plus robuste :** abandonner \`Select\` pour ce **menu d'actions** (choix d'un titre ou ouverture de \`Dialog\`), au profit de la primitive shadcn/Base UI **Popover** du dépôt, déjà utilisée par le chantier M-006 avant le changement de composant. Le résultat reste un menu déroulant simple **sans recherche** ; les intitulés viennent exclusivement du GET Workspace. Le menu est ouvert via \`PopoverTrigger\` rendant un \`Button\`, les titres et « Autre phase… » sont des boutons d'action explicites, le Popover se ferme avant d'ouvrir le Dialog de création. Aucune mutation Mongoose ni régression de la persistance des titres. Les tests RTL de l'éditeur, du menu isolé et de l'intégration page sont alignés sur les vrais rôles accessibles \`button\` plutôt que les anciens \`option\` de Select.

**Statut de preuve :** le commit est un correctif ciblé, non testé dans le Node/Vitest local de l'utilisateur ; le résultat après ce commit est inconnu. Vérifier dans l'ordre le test isolé \`process-phase-picker.test.jsx\`, les 21 tests de l'éditeur, l'intégration page, puis la suite complète et build/lint. Aucune modification de l'API, backend ou migration sur cette correction.

---

## Correctif frontend M-006 — Select Base UI et exports RTK Query (2026-10-27)

Le propriétaire a exécuté la suite frontend du lot et remonté **12 échecs / 75 tests** (63 réussis) dans \`process-sheet-draft-editor.test.jsx\`. Les traces partagées montrent plusieurs échecs du **même helper** \`addFreePhase\` : après un clic sur la combobox « Ajouter une phase », l'option « Autre phase… » n'est pas trouvée ; le trigger montre \`aria-expanded=false\`. Ces erreurs sont en cascade et ne constituent pas 12 régressions fonctionnelles indépendantes. La cause précise du non-déploiement du menu est à confirmer par une exécution locale, non disponible ici.

Relecture de la primitive shadcn/Base UI existante : le menu M-006 différait du sélecteur M-006 déjà fonctionnel car il ne transmettait pas d'\`items\` explicites au \`Select\`, et son trigger réduit à l'icône \`+\` ne possédait aucun \`SelectValue\`. Correctif conservateur : fournir les options à partir de la réponse backend dans \`items\`, conserver un \`SelectValue\` visuellement masqué mais monté pour le trigger compact, réserver \`SelectItem\` aux **vraies valeurs sélectionnables** (les états chargement/erreur/vide sont de simples textes), et ajouter une suite ciblée \`process-phase-picker.test.jsx\` sur l'ouverture réelle et la sélection.

**Autre défaut avéré et indépendant** : \`process-sheets-api.js\` déclarait les hooks \`useListProcessPhaseTitlesQuery\` et \`useCreateProcessPhaseTitleMutation\` mais omettait leur export public. Les mocks Vitest masquaient ce défaut côté composants. Exports explicitement ajoutés, plus un test de contrat assurant la disponibilité des deux hooks depuis ce module. Cela illustre la nécessité d'exécuter les gates ensemble **avant** de présenter un commit comme prêt pour QA.

La correction est sur la branche \`feature/m006-fiches-process\`, sans preuve d'exécution de Vitest, lint, build ou release gate depuis cet environnement. Ne pas relancer de migration DB pour une modification purement frontend. Contrôles requis, dans l'ordre : test \`process-phase-picker.test.jsx\`, test \`process-sheets-api.test.js\`, \`process-sheet-draft-editor.test.jsx\`, intégration page/éditeur, suite entière frontend, lint et build. Ne pas procéder à la QA visuelle tant que ces tests n'ont pas été observés verts.

---

## Correctif M-006 — routes du catalogue non montées, 2026-10-27

**Preuve locale fournie par le propriétaire :** commande Vitest ciblée backend : \`processLibrary.http.test.js\` 14/14 verts, \`processLibrary.validation.test.js\` 4/4 verts, \`processPhaseTitles.http.test.js\` 4 échecs/4 ; chacun reçoit HTTP 404 (GET propriétaire, POST contributeur, archivage, cross-Workspace). Diagnostic dans GitHub : la déclaration \`process-phase-titles\` avait été ajoutée PAR ERREUR dans l'exemple commenté de \`backend/config/applicationRoutes.registry.js\`, au lieu du tableau effectif \`APPLICATION_BACKEND_ROUTE_MODULES\`. \`backend/app.js\` n'a donc jamais monté le router. Correction : déplacer la déclaration dans la collection exécutée et réparer le commentaire. Ajouter un test unitaire de composition explicite \`backend/tests/config/applicationRoutes.registry.test.js\` exigeant précisément le montage du chemin \`/api/workspaces/:workspaceId/process-phase-titles\` ; les tests HTTP métier préexistants vérifieront GET/POST, seed et RBAC après récupération Git.

**Statut** : correction versionnée sur la branche de travail, sans exécution locale attestée après correctif. Les 18 tests verts concernent strictement l'état précédent. Relancer le test du registre + les trois fichiers HTTP/validation concernés, puis la feature frontend et la gate ; aucune CI GitHub verte déclarée.

---

## Reprise M-006 — catalogue Workspace d'intitulés et Select Base UI (2026-10-27)

Lot demandé explicitement : supprimer l'explication « Seul l’intitulé est repris... » et le champ de recherche, passer au Select Base UI (menu déroulant), provisionner par défaut les cinq phases « Préparation du poste », « Préparations initiales », « Cuisson », « Assemblage », « Présentation / dressage » pour chaque Workspace, et persister les intitulés « Autre phase… » via MongoDB afin de les proposer lors des usages suivants. Les phases Workspace sont disponibles dans tous les Dossiers ; les étapes librement ajoutées aux Fiches process ne sont pas enregistrées comme modèles partagés.

Implémentation métier : catalogue `ProcessLibraryTemplate` PHASE existant, définition autorisant des `steps: []`, routes dédiées `GET/POST /workspaces/:id/process-phase-titles` avec `process-sheet:read` / `process-sheet:edit`, cache RTK Query invalidé après POST, seed transactionnel idempotent avec révisions, runner de migration pour Workspaces existants, initialisation à la première lecture pour nouveaux Workspaces sans modification du Core. Aucun seed ne doit écraser un titre existant ou réactiver un modèle archivé. Mode sombre et responsive à recetter.

**État de preuve :** code et tests créés en branche GitHub, mais les tests de ce nouveau lot n'ont PAS été exécutés. Ne pas annoncer de résultat Vitest, Supertest, lint, build, release:verify ou release:check sans logs. Détails de déploiement/rollback : `docs/releases/M-006-PHASE-TITLES.md`.

---

## Reprise — Correctif M-006 RTK Query et portée des étapes libres (2026-10-27)

Suite au log Vitest local du propriétaire : **1 test en échec sur 70** avant correction, uniquement \`src/features/process-sheets/api/process-sheets-api.test.js\` car l'inventaire strict attendait 6 endpoints alors que le module RTK Query en déclare 8 depuis la connexion des bibliothèques backend. Le test d'inventaire est adapté et complété par des scénarios GET Workspace et Dossier avec filtre ACTIVE, recherche, pagination, transformation et cache. Le test d'intégration page/éditeur est étendu à l'insertion d'un intitulé Workspace, la saisie d'une étape libre non publiée et la sauvegarde PUT. Le test HTTP de bibliothèque couvre le partage des modèles Workspace entre Dossiers et maintient l'isolation du catalogue Dossier existant. Tests nouveaux **non exécutés ici** ; aucune gate déclarée verte.

Clarification du propriétaire : modèles prédéfinis de phases/étapes communs au Workspace et donc utilisables dans tous ses Dossiers ; les étapes rédigées librement par un utilisateur dans une Fiche process n'ont pas à alimenter automatiquement la bibliothèque. La Fiche process et son brouillon gardent impérativement leur ownership Workspace + Dossier. Aucune diffusion inter-Workspace ni référentiel global d'étapes utilisateur n'a été validé. Les cinq noms de phases exprimés en conversation ne sont pas présumés enregistrés dans les données MongoDB ; \`phaseDefinitionSchema.steps.min(1)\` reste en vigueur pour les modèles PHASE de bibliothèque.

---

## Reprise M-006 — suggestions de phases côté backend (2026-10-27)

Suite à la demande explicite du propriétaire, les titres de phases proposés au bouton \`+\` et dans le formulaire d'édition proviennent exclusivement des modèles \`PHASE\` actifs stockés côté backend (bibliothèques commune Workspace et locale Dossier). Connexion à deux GET existants via RTK Query, avec \`process-library:read\`, recherche et pagination. Un \`Popover\` Base UI liste uniquement les modèles effectivement retournés, en affichant le scope ; l'action « Autre phase (intitulé libre) » permet une phase locale sans muter la bibliothèque. Aucun choix de nom n'importe automatiquement les étapes/consignes d'un modèle ; l'enregistrement explicite \`expectedRevision\` reste inchangé. Les phases sans étapes ne montrent ni sous-liste « Aucune étape » ni chevron, et chaque ligne d'étape dispose d'une suppression confirmée depuis l'arborescence.

**Limite métier à ne pas masquer :** la bibliothèque PHASE existante impose \`steps.min(1)\`, donc un simple intitulé vide ne peut actuellement pas être créé comme modèle PHASE sans évolution de contrat. Les cinq propositions de noms formulées en conversation ne sont **pas** insérées automatiquement dans MongoDB. Elles n'apparaîtront que si des modèles correspondants existent réellement dans le scope lisible. Un éventuel catalogue administrable de simples titres est à cadrer distinctement, et ne doit pas dupliquer silencieusement \`ProcessLibraryTemplate\`.

Tests JSX/RTL étendus, mais aucune exécution locale attestée. Vérifier le GET effectif avec données Workspace et Dossier, les permissions, la recherche/pagination, le mode lecture seule, le mobile, la suppression et la sauvegarde. Aucun Core ni backend modifié ; pas de fusion main/PR implicite.

---

## Reprise M-006 — arbre phases/étapes et en-tête compact (2026-10-27)

**Lot UX implémenté en branche, à vérifier localement.** Après validation du propriétaire, l'éditeur M-006 remplace les phases horizontales par une arborescence repliable pilotée par Collapsible/Base UI ; une seule phase ou étape est éditée à la fois, sans cartes imbriquées. Le rail ingrédients minimal reste inchangé. Sur téléphone, un SegmentedControl Structure/Édition évite de compresser l'arborescence. Les suppressions passent par Dialog ; le rechargement après 409 avertit de la perte des modifications locales. Les autres primitives existantes (Button, Input, Textarea, ProductVariantField, IngredientChoices, ProcessStepFields) sont réutilisées. En page de détail, « Fiches process » | titre H1 | infobulle sont alignés horizontalement. Transitions de 210 ms avec reduced motion.

Seuls les composants UI et tests/documents du chantier M-006 sont modifiés. Modèle de données et API inchangés ; pas de sous-étapes, aucune intégration des bibliothèques à cette occasion. Identités \`lineKey\`, sauvegarde \`expectedRevision\`, conservation des données non enregistrées et droits de lecture seule préservés. Tests RTL de l'arbre et intégration page/éditeur actualisés mais **non exécutés** dans cette intervention via GitHub ; aucune preuve de lint/build/backend/E2E/release:check. Une validation Windows/Node 24.7+ et une recette visuelle, notamment mobile et thème sombre, sont requises avant toute PR/merge.

---


## Reprise M-006 — simplification de la colonne ingrédients (2026-10-27)

Sur demande produit accompagnée de captures Desktop, **lot limité à la colonne ingrédients**, dans `feature/m006-fiches-process` : une liste unique en ordre M-004, titre « Ingrédients », compteurs affectés / restant à affecter, nom sans suffixe « ligne N », sans bordures entre les noms, sans liste séparée des ingrédients utilisés, sans champ ni bouton de justification. Une coche verte discrète marque chaque occurrence utilisée ; son infobulle accessible au survol/focus donne le titre de la phase et/ou de l'étape d'affectation. L'identité `lineKey` reste distincte, les affectations multiples restent permises. Anciennes justifications conservées dans le payload pour compatibilité, mais non éditables ; contrat validé rectifié (22/31 : pas de justification obligatoire lors de la validation future). Aucun backend, schéma, Core ou thème modifié.

Tests RTL de l'éditeur et du parcours page → édition → PUT adaptés, avec vérification des doubles occurrences de nom, des localisations phase/étape et de la conservation des anciennes données. Tests post-modification, lint/build et gate encore **non exécutés** ; ne pas annoncer vert avant log local. Aucun merge/PR.

---


## Reprise M-006 — atelier à deux zones, sans effet glassy (2026-10-27)

**Changement d'orientation explicite du propriétaire :** pas d'effet glassy à ce stade, afin de conserver l'unité du thème existant. Le lot de refonte UX de l'éditeur a été travaillé sur `feature/m006-fiches-process` : rail distinct de suivi des ingrédients à gauche sur Desktop (non affectés, justificatifs, affectés, nombre d'usages multiples), navigation horizontale compacte des phases et liste des étapes à droite, un unique éditeur d'étape sélectionnée ; disparition des bordures imbriquées répétitives. Les champs de phase restent accessibles via un volet secondaire. Les transitions d'ouvertures/fermetures utilisent une grille animée avec `aria-hidden`/`inert` et respect des animations réduites ; entrée discrète du panneau sélectionné. Pas de nouveau thème ni de `backdrop-blur`. Les titres libres ne sont pas reliés automatiquement aux bibliothèques : intégration de modèles différée.

Données et API M-006 inchangées : `lineKey` unique de chaque occurrence M-004, associations multiples, justificatifs, durées, équipements, vigilances, qualité/sanitaire, ordre, CRUD local, sauvegarde par révision, conflit 409, consultation et aperçu préservés. Architecture frontend séparée entre orchestration, rail ingrédients, saisie d'étape et disclosures. Tests RTL adaptés et enrichis, y compris intégration page → éditeur réel → payload de sauvegarde.

**IMPORTANT : non testé après modifications dans cette intervention.** Les tests précédemment communiqués par le propriétaire ne valent pas pour le nouveau rendu. Commandes à exécuter localement : `npm --prefix frontend run test -- src/features/process-sheets`, `npm --prefix frontend run lint`, `npm --prefix frontend run build`, puis `npx vitest run backend/tests/modules/process` et `npm run release:check`. Aucun commit sur `main`, aucune PR ni merge. Avant une nouvelle phase de développement, recueillir la QA visuelle Desktop (scroll local vs page), mobile, thème sombre et navigation clavier.

---


## Reprise M-006 — test de reprise après conflit (2026-10-27)

Dernier log fourni localement : **12/13 tests de la modale passent**, seul « après conflit actualise les choix, autorise une autre Fiche et termine la création » échoue faute d'alerte 409. **Cause du scénario de test identifié dans la fixture** : la liste simulée d'éligibles basculait de sheet-1 à sheet-2 dès l'appel de mutation POST, au lieu d'attendre `eligible.refetch()`; des rendus intermédiaires peuvent alors invalider la sélection avant traitement de la réponse 409. Le mock simule désormais deux états de cache RTK Query stables, avec bascule déclenchée exclusivement par `refetch`, et la suite contrôle explicitement le premier POST/409 puis le second POST réussi. Le dialogue conserve désormais son message 409 face à un `onValueChange(null)` interne de Base UI lors de la mise à jour des options. Aucun changement backend/Core.

**Statut post-correctif : non exécuté** dans cette conversation. Le prochain Vitest local est requis pour conclure. Ne pas qualifier le test de vert à partir de la seule inspection statique.

---


## Reprise M-006 — stabilisation de la création après nouveau log local (2026-10-27)

Log fourni par le propriétaire (avant modification) : suite frontend M-006, **54/55 tests réussis**. L'unique erreur se produit dans `process-sheet-create-dialog.test.jsx` : l'option du Select « Tartine validée » n'est pas affichée, `aria-expanded=false`, avant tout POST et donc avant la réponse 409 simulée. Les 12 tests de la page détail et les 3 tests d'intégration page/éditeur ajoutés précédemment réussissent.

Correctif métier ciblé sur la chaîne complète de création : le formulaire filtre désormais le submit sur une option toujours présente dans la liste actuelle et sur la fin du chargement/rafraîchissement RTK Query ; le conflit 409 préserve le titre, retire la référence périmée et relance les éligibles ; les messages d'erreur s'effacent à la prochaine modification ; les erreurs non-409 conservent la sélection. Tests de modale renforcés pour le clavier Base UI, la création nominale par clic, le conflit 409, la reprise avec nouvelle Fiche source, la disparition d'une éligibilité, le rafraîchissement, les erreurs génériques et la relance de chargement. Aucun backend/Core modifié dans ce sous-lot.

**Vérification encore requise :** exécution réelle post-correctif impossible depuis ce connecteur GitHub ; le résultat du prochain Vitest local, le lint, le build et la gate globale sont inconnus. Recommander répétition de la suite modale 5 fois pour repérer les éventuelles intermittences jsdom, puis toute la feature, lint/build et release:check. Aucun merge dans main.

---


## Reprise M-006 — incident RTL et audit intégral (2026-10-27)

Le log utilisateur montre 48/48 tests backend process réussis et 42/43 tests frontend process réussis **avant** le correctif ; échec sur `Édition : oui` dans le test de la page de détail. Cause confirmée : fixture de process sans `status` alors que l'API réelle le renvoie (`ACTIVE` en situation nominale). Un audit de chaîne a aussi identifié l'écart entre le contrôle frontend du seul statut process et le contrôle backend du Dossier ACTIVE. Correctif complet sur `feature/m006-fiches-process` : booléen `dossierOperational` sur le GET détail calculé depuis `req.dossier` déjà autorisé ; gating de l'éditeur par permission EDIT + process ACTIVE + `dossierOperational === true` ; cas brouillon nul explicitement refusé ; tests de page, test d'intégration page + éditeur réel, Supertest GET/PUT couvrant les rôles contributeurs sans `dossier:read`, Dossier PAUSED, archivage, révision et refus d'écriture. Option Mongoose obsolète `new: true` remplacée sur le PUT draft M-006.

**Gates post-correctif : non exécutées et statut inconnu.** Vérification statique du code et de la cohérence des points de contrôle effectuée, sans prétention de test automatisé vert. Demander exécution locale des tests M-006 backend + frontend, lint, build et release:check avant QA visuelle ou PR. Aucun changement de Core, permission, modèle métier ou migration. La modification de contrat GET est additive ; le backend reste autoritatif pour le PUT.

---


## Reprise du 2026-10-27 — refonte UX du phasage M-006

Développement commencé et commité sur `feature/m006-fiches-process` après validation du cas d'usage dominant : assemblages courts, plusieurs petites phases de une ou deux étapes. L'éditeur a été transformé en cartes de phases repliables et étapes compactes, détails contextuels, affectation d'ingrédients à la demande et revue différée des ingrédients non affectés. Un aperçu chronologique de lecture est disponible sans perdre les modifications locales. Les composants ont été séparés en édition métier, orchestration/sauvegarde et aperçu.

Le backend, la structure des données, les règles métier, la tenancy, les identifiants de lignes M-004 et le protocole `expectedRevision` restent inchangés. Aucun drag and drop obligatoire, aucun PDF, aucune validation officielle ou intégration de bibliothèque n'est ajouté par cette refonte. Les tests RTL ont été enrichis mais **aucun Vitest, lint, build, E2E ni `release:check` n'a été exécuté** dans cette conversation : une validation locale sous Node 24.x, MongoDB adapté et une recette visuelle sont requises avant de qualifier le lot de stable. Aucune PR ni fusion vers `main` n'est autorisée par ce travail.

---


**Lot 5 développé sur `feature/m006-fiches-process` (2026-10-26) :** éditeur de brouillon phases et étapes avec instructions, ingrédients du snapshot M-004 lié au process (lignes répétées distinctes), durées actif/repos/traitement, équipement/vigilance, contrôles qualité/sanitaire, justifications de non-affectation. API `PUT /:processSheetId/draft` strictement validée, transaction et audit, concurrence optimiste, permission `process-sheet:edit` et migration distincte `migration:m006-process-editor-permission`. Vue détail désormais éditable avec sauvegarde et retour 409 explicite, et indicateur de composition M-004 décalée. Tests unitaires/HTTP/RTL ajoutés **non exécutés ici**, QA locale requise avant PR. Le module M-006 complet n'est pas livré : validation officielle, bibliothèque dans l'éditeur, copie du contenu, impression et suppression autonome restent à réaliser. Voir `docs/m006/M-006-TECHNICAL-DESIGN.md`.


**UX modale du 2026-10-26 :** à la demande du propriétaire, simplification à deux champs Outlined, labels flottants et exemples visibles uniquement au focus ; retrait complet de la recherche séparée des Fiches validées. Sélecteur éligible M-004 avec pagination n'apparaissant qu'au-delà de 100 éléments et (i) existants. Réutilisation du pattern déjà adopté pour M-004 ; tests RTL enrichis, vérification locale encore attendue. Aucun changement au backend ni aux règles de création strictes.


**Correctif d'accès à la création (capture utilisateur 2026-10-26) :** le bouton caché par la combinaison `process-sheet:create`, `technical-sheet:read`, `Dossier.ACTIVE` est désormais **toujours affiché** (désactivé et motivé tant qu'une précondition manque, jamais de bypass RBAC). Nouvelle permission CREATE sur rôle Owner existant nécessite `migration:m006-process-sheets` sur la base locale puis actualisation du contexte Workspace. Les quatre Fiches M-004 observées précédemment étaient en brouillon/révision : elles ne sont pas éligibles avant validation et fermeture de brouillon. Tests React de permissions, de Dossier, de modale et zéro éligible ajoutés, **exécution locale encore attendue**. Voir `docs/m006/M-006-TECHNICAL-DESIGN.md`.


**Stabilisation frontend du 2026-10-26 après log utilisateur :** Vitest 8 suites réussies / 36 tests réussis et une suite shell Dossier non chargée (PARSE_ERROR, 0 test). Le fichier sur la branche comportait 902 lignes et des fragments dupliqués, contrairement à `main` (353). Réécriture depuis la source stable de `main` avec réapplication contrôlée des seules évolutions M-006 (onglet, compteur, détection du détail, permissions, skip RTK Query), et extension des tests pour route/permissions/compteurs. Les nouveaux tests restent **à relancer localement** sur le HEAD corrigé ; aucun statut vert extrapolé du log antérieur.


**Nouvelle décision et lot 4 du 2026-10-26 (autorisé par utilisateur) :** correction de l'UX après capture réelle. L'onglet doit lister des **Fiches process**, pas des Fiches techniques. Création via modale **titre + Fiche technique éligible**, ouverture de la Fiche process initialisée, informations complémentaires via (i). Règle de création maintenant stricte : M-004 ACTIVE + validation courante + aucun brouillon M-004 ouvert + aucun process 1:1 existant. Elle **remplace** les anciennes décisions 21/26. Une copie inter-Dossier M-004 cible initialement DRAFT ne crée plus automatiquement de process ; reprise du contenu ultérieure après validation cible (28 amendée). Backend ProcessSheet et ProcessSheetDraft, API liste/éligibilité/création/détail, audit et index unique, clôture transactionnelle des cascades archive/corbeille/purge M-004 ; frontend liste réelle, modale, détail initial. **Le cycle d'édition/validation/impression M-006 n'est pas livré, nouveau lot tests/QA non exécutés.** Branche feature/m006-fiches-process, pas de PR ni merge.


**Lot 3 frontend engagé et commité le 2026-10-26 :** nouvel onglet Dossier « Fiches process » visible sous les deux permissions lecture `process-sheet:read` + `technical-sheet:read`; page de préparation affichant les Fiches techniques actives (recherche/pagination serveur M-004) puis leurs ingrédients brouillon/validés via RTK Query M-006, avec doublons, identités legacy, états d'erreur et sélection partageable par URL. Aucune Fiche process n'est encore créée ni validée, aucun compteur process artificiel, aucune photo. Tests RTL/routage/API ajoutés, **non exécutés** dans cette conversation. Nécessite également la migration M-006 de lecture sur les Owners existants. Aucune PR ni modification de `main`. Détails dans `docs/m006/M-006-TECHNICAL-DESIGN.md`.


**Lot 2 backend engagé le 2026-10-26 :** migration indépendante de permissions `migration:m006-process-composition-permission` ajoutée pour les Owners déjà persistés ; exécution à contrôler sur l'environnement cible.  remontée de l'identifiant de ligne du brouillon M-004 dans les **nouvelles** validations (`sourceLineId`, facultatif et sans backfill des historiques). Projection lecture seule des ingrédients pour M-006 avec occurrences répétées distinctes, regroupement pour affichage, clé legacy strictement bornée à la validation ; API REST scoped Workspace/Dossier et permission `process-sheet:read`, tests ciblés associés. La création d'un process reste fermée tant que la cascade parent-enfant M-004 et l'agrégat 1:1 ne sont pas implémentés. L'utilisateur a déclaré que les vérifications locales du lot 1 sont « tout est ok », sans logs archivés côté assistant ; **aucun résultat de test du lot 2 n'a été fourni ni exécuté ici**. Voir `docs/m006/M-006-TECHNICAL-DESIGN.md`.


**Incident de validation local du 2026-10-26 :** 7/7 tests HTTP M-006 échouent (404) sur l'ancien HEAD. Cause vérifiée dans le code : les deux routes Process Library ont été ajoutées dans un commentaire d'exemple, pas dans le tableau de composition réel. Correction des descriptors dans le tableau, audit transversal et extension des tests de non-régression (routes, scopes, Zod, conflits, rollback, audit) sur `feature/m006-fiches-process`. **Résultat post-correctif non encore exécuté**, ne pas déclarer la gate verte. Voir `docs/m006/M-006-TECHNICAL-DESIGN.md`.

**Démarrage du développement approuvé le 2026-10-26 :** contrat final M-006 validé par le propriétaire. Lot 1 backend Bibliothèques de fabrication (scopes Dossier/Workspace, révisions non destructives, publication, archivage, RBAC, audit, migration et tests HTTP) engagé sur `feature/m006-fiches-process`. **Implémentation M-006 partielle :** aucun agrégat Fiche process, aucune intégration cycle de vie M-004, aucun frontend/process/impression encore livré. Gates et migrations non exécutées dans cette conversation. Voir `docs/m006/M-006-TECHNICAL-DESIGN.md`. Illustrations toujours exclues.


**Statut : contrat fonctionnel final M-006 validé, développement autorisé sur feature/m006-fiches-process ; premier lot backend bibliothèques engagé, aucune livraison globale ni gate validée à ce stade.**

**Nouvelle décision métier du 2026-10-26 — réponses aux recommandations 21 à 35 :** toutes les recommandations fonctionnelles 21–35 sont **approuvées** ; les illustrations/photographies restent **expressément exclues de M-006 V1**, car leur cadrage est reporté. Le contrat de travail `docs/m006/M-006-FICHES-PROCESS-CADRAGE-PROPOSITION.md` consigne les quinze décisions et les inconnues techniques restantes ; PRODUCT-SCOPE, ROADMAP, GLOSSARY, DOMAIN-MODEL et DEBT ont été alignés. **Cette décision a été suivie de la validation expresse du contrat final M-006 et de l'autorisation du développement le 2026-10-26.** Aucun champ image, infrastructure de stockage/photo, UI d'illustration ou impression illustrée ne doit être implémenté dans M-006.

**Mise à jour du 2026-10-26 — décision de suspension et règle de suppression :** le propriétaire du produit a demandé de terminer le cadrage **avant toute implémentation**. La Fiche process ne peut **jamais être archivée seule** ; elle suit l'archivage M-004. En revanche, une Fiche process peut être supprimée **seule, définitivement et physiquement**, après confirmation explicite et contrôle des permissions : la Fiche technique et les modèles réutilisables restent intacts, le brouillon et l'historique du process sont purgés, l'association 1:1 est libérée. Les cascades depuis la Fiche technique vers la corbeille M-004 restent une suppression logique, à distinguer de cette destruction autonome. Définir avant code la confirmation, les droits, la traçabilité, le cas d'un parent archivé/en corbeille et les autres arbitrages ouverts.


- PR #50 fusionnée sur main au commit 190962a68086b151b50b82d05cf133f915c5c0ea ; Core Gate post-merge GitHub Actions #40336850143 réussie.
- Branche M-006 initialement identique à main, Core intégré v1.2.1 (voir core-origin.json). 
- Proposition de cadrage **créée sur cette branche** : docs/m006/M-006-FICHES-PROCESS-CADRAGE-PROPOSITION.md. Les règles acquises sont distinguées des propositions à confirmer.
- **Association 1:1** : toute Fiche process dépend d'une Fiche technique M-004 du même Workspace/Dossier ; une Fiche technique a au maximum une Fiche process, mais peut n'en avoir aucune.
- **Création guidée** : onglet « Fiches process » dans le Dossier ; choix d'une Fiche technique ACTIVE sans process associé, même en brouillon ou archivé ; contrôle de l'éligibilité côté backend et protection concurrente.
- Les ingrédients sont repris de M-004 (quantités inutiles dans l'éditeur process), affectables aux phases, aux étapes, ou aux deux ; phases et étapes réutilisables dans les bibliothèques Workspace/Dossier ; mises à jour adoptées explicitement sans propagation silencieuse.
- **Cascade parent M-004** : archivage de la Fiche technique => archivage du process ; suppression logique de la Fiche technique => suppression logique du process ; purge définitive => purge du process enfant. La restauration/réactivation symétrique est proposée avec conservation de l'état précédent et reste à fermer contractuellement. La copie inter-Dossier du parent doit créer un process enfant brouillon si la source possède un process éligible.
- Code réel audité : backend/modules/technicalSheet/{technicalSheet.model.js,technicalSheetDraft.model.js,technicalSheetValidation.model.js,technicalSheetValidation.service.js,technicalSheetCopy.service.js,technicalSheetLifecycle.service.js}, routes et registres métier ; frontend/src/features/dossiers/pages/dossier-workspace-page.jsx, application-routes.js, technical-sheets-routes.js. **Point à traiter : identité de ligne stable entre brouillon M-004 et snapshot validé, y compris pour des références Produit répétées.**
- Aucune collection M-006, route M-006, UI M-006, migration ou test M-006 n'a été créée par ce lot. Aucun test local ni gate n'a été exécuté pour le cadrage ; ne pas annoncer de release:check verte.
- **Arbitrages 21–35 désormais approuvés** : brouillon M-006 avec M-004 brouillon ; validation conditionnée à M-004 validé ; non-affectations justifiées ; temps distingués ; contrôles facultatifs ; modèles locaux publiables ; duplication des ingrédients traçable ; copie en nouveau brouillon ; synchronisation M-004 ; suppression autonome uniquement parent ACTIVE ; bibliothèques archivables ; permissions métier ; tous plans sans quota process ; impression du brouillon identifié. **Conception encore ouverte** : identité stable des lignes M-004, contrats API/Zod, conflits/concurrence, calculs de durées simultanées, révisions de bibliothèque, remappage inter-Dossier, modalités d'audit et impression. L'implémentation par lots est autorisée, sans extrapolation des règles restant à concevoir.
- Ne pas créer de PR, coder le domaine ni modifier main avant validation du contrat et vérification des gates applicables.

---

# Reprise courante — lot transversal UI/UX (2026-10-23)

## Stabilisation finale E2E Gammes — notifications (2026-10-26)

- Exécution locale rapportée par l'utilisateur : 37 tests Playwright,
  36 réussis, 1 échec dans `technical-sheet-ranges-m004.spec.js` après
  suppression refusée d'une Gamme encore utilisée.
- Cause démontrée par le log : la même description d'erreur existe dans
  une notification visible et dans la région d'annonce ARIA ; le sélecteur
  global `page.getByText(/encore associée .../)` échoue en strict mode.
  Le serveur retourne bien le refus métier attendu ; aucun défaut de
  suppression MongoDB n'est établi.
- Le scénario utilise désormais l'utilitaire E2E partagé
  `expectVisibleToast` qui cible `[data-slot="toast"]`. Il vérifie
  aussi le titre « Suppression impossible », le maintien du dialogue
  puis l'état archivé et l'affectation de la Fiche.
- Le test React de gestion des Gammes couvre en complément la réponse
  d'erreur serveur, le feedback destructif et la conservation du dialogue.
  Audit des 13 fichiers E2E : pas d'autre assertion portant directement
  sur une description de toast non scoped ayant ce symptôme.
- **Les tests du nouveau HEAD restent à exécuter**, y compris
  `npm run release:check` et la Core Gate PR. Pas de PR ni de merge
  sans validation de l'utilisateur.



## Stabilisation pré-PR — release:verify / manifeste des Gammes (2026-10-26)

- La gate locale `npm run release:check` signalée par l'utilisateur
  s'arrête à `release:verify` : `migration:m004-ranges` et son
  runner M-004 existent bien, mais manquent dans l'inventaire de
  `docs/releases/migration-manifest.json`.
- Audit du HEAD : 29 scripts `migration:*` et 29 runners contre
  28 entrées du manifeste ; un seul écart (Gammes), aucun doublon,
  aucun autre script ou runner orphelin.
- Une entrée `m004-ranges` a été ajoutée avec dépendance à
  `m004-technical-sheets` ; notes opérationnelles de migration
  complétées dans le contrat Gammes.
- Cette correction ne modifie ni le runner, ni MongoDB, ni le
  vérificateur Core ni les migrations existantes.
- `release:verify`, lint, tests backend/frontend, build, E2E et
  `release:check` **restent à exécuter sur le nouveau HEAD**.
  Pas de PR/merge tant que la gate réelle n'est pas validée.



## Finition UX M-003 : filtre animé, favoris et recherche compacte — 2026-10-26

- Le filtre « Tous les articles / Favoris » reprend le curseur coulissant
  200 ms (avec réduction des animations) des modes de recherche Produits
  M-004. Le composant reste propre au produit : pas de changement de
  primitive générique du Core.
- Les actions Ajouter/Retirer des favoris exposent une infobulle au survol
  et au focus clavier via la primitive Tooltip existante.
- La recherche d'Articles du Dossier est initialement réduite à une
  loupe ; clic puis expansion 300 ms avec champ conservé pendant
  l'animation, comme la recherche de prix de l'en-tête du Dossier.
  Recherche réactive côté serveur conservée ; la saisie maintient
  l'expansion lors d'un clic extérieur. Échap efface la requête puis
  rétracte le champ et rétablit le focus sur la loupe.
- Tests du composant, RTL de page et E2E M-003 adaptés ; non exécutés
  localement sur ce nouveau HEAD. Contrôles frontend, QA et
  `npm run release:check` à effectuer avant PR.

## UX M-003 dans la branche Gammes M-004 — 2026-10-26 (recette à exécuter)

- Décision utilisateur : conserver la branche `feature/m004-gammes-fiches-techniques`
  pour la correction UX et la future PR des Gammes. Aucune branche
  ni PR additionnelle dédiée à ce complément.
- Dans « Dossier → Fournisseurs et prix », le premier onglet consulte les
  Articles fournisseur actifs visibles du Workspace, avec compteur,
  recherche et pagination serveur ; « Tous les articles / Favoris »
  change la liste sans créer un catalogue magasin.
- Le choix de favori devient une action sur chaque ligne. La liste des
  favoris est toujours la relation existante Dossier/Article, sans
  duplication de Produit ou prix ; les Articles non associés restent
  consultables et ne deviennent pas valorisables par simple affichage.
- Permissions : lecture catalogue via `supplier:article:read`, lecture
  favoris via `supplier:dossier-reference:read`, mutation via
  `supplier:dossier-reference:manage`. Les utilisateurs sans lecture
  d'Articles conservent leur ancienne lecture des favoris ; aucune
  permission n'est accordée implicitement.
- Aucun changement d'API, de MongoDB, de résolution de prix, de Core ou
  des quatre autres onglets. Tests RTL et scénario Playwright M-003
  ajoutés/actualisés, **non exécutés localement pour ce commit**.
  Gate `npm run release:check` et recette Windows à réaliser avant PR.



## Finition UX — filtre des Gammes dans les Fiches (2026-10-26)

- Dans le tableau des Fiches d'un Dossier : une seule recherche par
  nom/description, placée à côté du filtre Gamme sur écrans assez larges ;
  sur petit écran, les deux contrôles se superposent sans débordement.
- Suppression du champ distinct « Chercher une gamme » et du raccourci
  « Gérer les gammes » dans l'en-tête du Dossier. L'administration
  reste accessible au premier niveau de navigation du Workspace.
- Le filtre utilise le catalogue complet des Gammes actives et archivées
  du Workspace via `/ranges/options?includeArchived=true`, sans la
  limite de pagination du tableau de gestion. Le comportement par défaut
  de `/ranges/options` reste actif uniquement pour les affectations
  et les créations de Fiche.
- Tests RTL, HTTP et Playwright adaptés. **Aucun résultat d'exécution
  locale ni gate globale n'est encore disponible pour cette révision.**
  Pas de PR ou de fusion sans validation.

## État courant — M-004 Gammes, 2026-10-24

### Ajustement demandé — création de Fiche et champs outlined (2026-10-24)

- La modale « Créer une gamme » utilise une infobulle d'information au
  niveau du titre plutôt qu'un sous-titre visible.
- Dans la modale « Créer une Fiche technique », la Gamme est désormais
  choisie via une seule liste déroulante « Sans gamme » par défaut.
  L'action « Créer une gamme », si permission accordée, est alignée avec
  le libellé « Gamme (facultative) » et ouvre la même modale imbriquée.
  Après création, la nouvelle Gamme est sélectionnée sans quitter le
  formulaire de la Fiche. Aucun champ de recherche intermédiaire.
- Le serveur expose toutes les Gammes actives du Workspace via
  `GET /api/workspaces/:workspaceId/technical-sheets/ranges/options`,
  autorisé par la permission de lecture M-004 ; les Gammes archivées
  ne sont pas sélectionnables pour une nouvelle Fiche.
- Les champs texte et les listes de la création de Fiche reprennent
  l'habillage flottant/outlined déjà présent dans
  `ProductVariantField` (Produit M-002), sans copie d'une primitive Core.
  Les libellés remontent au focus ; exemples de saisie révélés au focus
  des champs texte. Le contrôle TVA reste une sélection segmentée.
- Le besoin futur de généraliser cet habillage à tout le SaaS est
  distinct du présent lot produit et reste candidat à une évolution Core.

Tests HTTP, RTL et E2E adaptés/ajoutés mais **non exécutés à ce stade**.
Aucun changement de `main`, aucune PR ou fusion.

### Ajustement demandé en recette — modale et noms proches (2026-10-24)

Le formulaire intégré à la page est remplacé par une modale
commune à création, renommage et création rapide depuis un Dossier.
Le contrôle des noms proches reprend les critères métier des catégories
Produit, avec suggestions Workspace-scoped, avertissements de doublons
exacts/voisins, confirmation explicite des noms différents et refus
serveur lorsque les propositions changent. Contrat complété en
section 19 du cadrage validé.

**Non vérifié à ce stade** : tests ciblés backend/RTL/Playwright et
`npm run release:check` de la nouvelle révision. Pas de PR ni merge.

### Reprise QA interface Gammes — 2026-10-24

Après revue des captures utilisateurs : positionnement initial sous
« Dossiers » inadapté à un référentiel global. La navigation du Produit
place désormais « Gammes de produits finis » au même niveau que Produits
et Fournisseurs. L'écran utilise le titre « Gamme de produits finis »,
une aide accessible via l'icône (i) sans jargon technique, la recherche
prédictive et animée avec les primitives Autocomplete existantes et
un filtre de statut réduit sur la même ligne. Un bouton explicite
« Créer une gamme » ouvre l'édition si le rôle dispose de
`technical-sheet:range:manage`. Lecture seule sinon ; aucun contournement
RBAC. Le bouton « Créer une Fiche technique » reste dans chaque Dossier,
car une Fiche dépend toujours d'un magasin.

**Vigilance pour la QA Windows** : si l'Owner voit la liste mais pas
« Créer une gamme », vérifier l'exécution de
`npm run migration:m004-ranges` sur la base de développement puis
rafraîchir la session et les permissions effectives. Ne pas accorder
manuellement des droits à tous les membres.

Tests modifiés : composition navigation, page Gammes, prédiction Autocomplete
et E2E. Ces tests n'ont **pas** encore été exécutés sur ce HEAD ;
aucune PR, aucun merge.

---

Branche de développement : `feature/m004-gammes-fiches-techniques`, issue
du merge de la PR Produit #49 (`ac0145bd`). Contrat global des Gammes
explicitement approuvé le 2026-10-24 : G1 = B, G2 = A. Document canonique :
`docs/m004/M-004-GAMMES-CADRAGE-PROPOSITION.md`. Le référentiel est
Workspace-scoped ; les Fiches et prix restent Dossier-scoped.

La correction du test Core Gate #231, limitée à l'attente asynchrone du
dialogue Trial, a été validée localement via `npm run release:check`
selon l'utilisateur **avant** le développement des Gammes.

Implémentation des Gammes publiée sur branche, **non vérifiée par des
tests réellement exécutés à ce stade**. Prérequis de clôture : migration
`npm run migration:m004-ranges` sur la DB de développement adaptée,
tests ciblés unitaires/HTTP/RTL/E2E, gate locale globale, QA visuelle,
autorisation de PR et fusion explicites. `main` n'est pas modifié.
Les rubriques historiques ci-dessous décrivent des étapes antérieures et
ne représentent plus le statut courant.

---

## Revue finale du contrôle guidé M-002 — 2026-10-24, gate non validée

Nouveau rapport local après le lot transversal précédent : **17/18 E2E ciblés réussis**. Le seul échec concernait l'attente de deux boutons « Valider » dans le contrôle guidé M-002. Relecture de `ProductReferenceReviewWorkflow`, de `ProductReferenceGovernanceReviewPanel`, de `ProductReferenceDetailsDrawer`, de la revue backend, des tests RTL et des étapes finales du scénario :
- Une Contribution de Dimension provisoire se traite par « Approuver » ; la Référence reste sous « Valider », désactivé jusqu'à l'approbation des dépendances.
- E2E aligné sur les deux libellés, leurs cardinalités et états ; contrôle DB explicite après la décision Dimension (`APPROVED/REVIEWED`) et invariance provisoire de la Référence ; vérification de l'approbation de la Référence après la décision finale.
- Test RTL existant renforcé pour empêcher la régression sur les deux actions et leurs états.
- Aucun code de production ou Core modifié ; tests de ce nouveau correctif **non exécutés**. Rejouer d'abord l'E2E ciblé puis le sous-ensemble complet, et enfin `npm run release:check`. Aucune PR/merge sans confirmation utilisateur.


## Stabilisation des E2E — 2026-10-24 (QA locale requise)

Rapport utilisateur : 34 tests Playwright, 26 réussis et 8 en échec. Audit des 12 fichiers de scénarios, avec correctif groupé :
- M-001 : les liens « Ouvrir » et l'action « Voir » sont désormais dans le menu de ligne « Actions de … ». Helpers et scénarios adaptés sans modifier le composant.
- M-002 : fixture historique de Dimension REVIEWED mais identité encore PROVISIONAL, sans utiliser la revue directe désormais interdite (409). Parcours de la file « À contrôler » avec pagination serveur, sans hypothèse sur la première page.
- M-003 : autocomplétion par Référence fournisseur, prix applicable consulté depuis la barre compacte du Dossier et Article consulté depuis son menu de ligne (avant et après création de Référence).
- Aucun backend/frontend métier, modèle DB ni Core modifié. Tests du nouveau HEAD non exécutés par l'assistant. Faire E2E M-001/M-002/M-003 ciblés, puis `npm run release:check` sous PowerShell. Aucune PR ni fusion sans accord explicite.


## Complément du 24 octobre 2026 — barre compacte du Dossier (QA mise à jour)

L'en-tête regroupe retour, titre/statut, marge cible et recherche d'Article fournisseur, sans grandes cartes fixes. Suite au retour QA, **le nom du Dossier est l'unique bouton ouvrant les coordonnées au clic/clavier** : plus d'infobulle au survol ni d'icône d'information supplémentaire. La recherche est immédiatement après la marge et **réellement réduite à une loupe seule au repos**, avant déploiement animé et focus. Le résultat du prix et les règles de sélection restent conservés, avec repli sans effacement lors d'un clic extérieur. Tests RTL ajustés, mais tests, lint/build, gate et QA Windows du nouveau HEAD non attestés ; aucune PR/merge. D-008 Core et audit M-001 restent différés.


Complément QA du 24 octobre : animation inverse de la recherche de prix corrigée en conservant le champ monté pendant le repli, avec une seule loupe accessible au repos et restitution du focus clavier sur Échap. Les contrôles et la QA locale du nouveau commit restent à effectuer.

## Lot UI/UX transversal — en recette locale

- Correctif QA du 2026-10-23 : « Valider » en survol/focus success, « Examiner » en warning, filtre « Actives » rétabli, dialogue de Catégorie sans sous-titre technique visible. Ces libellés remplacent « Valider directement » et « Non archivées » présents dans les synthèses précédentes.
- Audit Catégories : unicité normalisée déjà contrôlée par MongoDB et le service ; nouvelle vérification HTTP des collisions à la création/archivage/renommage, avec conflit 409 en cas de renommage concurrent. Les ressemblances orthographiques sans clé identique demandent un cadrage dédié de suggestions, sans blocage automatique ajouté.
- Les tests locaux du nouveau HEAD et la QA restent à confirmer par l'utilisateur. Aucune PR ni fusion autorisée sans son accord explicite.

- `main` Produit de référence : `46411c8d5c554f12bf2ec5a27328373c57a2019b` (PR #48 fusionnée ; Core Gate post-merge #229 verte).
- Branche de travail unique : `feature/ui-ux-improvements`, sans modification de `main`.
- Périmètre validé : infobulle de portée Fournisseur, bouton « Enregistrer » désactivé sans nom, menus « … » de lignes Fournisseurs, Articles, Catalogues, Dossiers et Fournisseurs et prix ; composant partagé avec les Fiches techniques.
- Complément UI/UX validé : icône FolderOpen du lien Dossier ; trois sélecteurs d'Article en recherche prédictive (Références, Tarif négocié/Prix facturé, prix applicable), suggestions enrichies, dropdown en Portal sans redimensionnement ; recherche M-003 standard par désignation, référence, Fournisseur et Référence Produit.
- Contrat du lot : `docs/ux/UI-UX-TABLE-ACTIONS-SUPPLIERS-DOSSIERS-2026-10-22.md`.
- Le lot comporte déjà une extension ciblée de la recherche backend M-003 (Fournisseur / Référence Produit), sans changement de tenancy, ownership ni droits.
- Finition M-002 validée : cartes compactes une ligne et badge prioritaire, suppression de « Actif » par carte, filtre « Non archivées », menu unique incluant approbation directe contrôlée / examen facultatif. Un style de superposition ciblé répare les menus de Dimensions dans le drawer sans changer le Core ; tests RTL et QA visuelle à vérifier localement, PR toujours interdite sans accord.
- Complément M-002 du 2026-10-23 : cartes communes Variétés/Caractéristiques, statuts de validation non contradictoires et contrôle d'identité provisoire unique. L'API interdit la revue qualité isolée d'une identité `PROVISIONAL` ; la décision de gouvernance `APPROVE` existante clôt qualité et gouvernance. La correction d'une identité provisoire ne doit pas acquitter silencieusement sa revue qualité.
- Aucun nouveau modèle MongoDB, quota, capability ni changement Core. Tests locaux Windows et QA visuelle après commit encore non vérifiés.
- Tests locaux Windows, gate `npm run release:check`, QA visuelle et autorisation de PR : **en attente de confirmation de l'utilisateur**. Ne pas considérer le lot comme validé sans résultats réels.
- Les branches fusionnées #47/#48 peuvent être nettoyées selon audit antérieur ; `fix/m001-final-ux-review` doit rester conservée jusqu'à étude séparée.
- L'impression est couverte par l'export PDF existant ; la diffusion e-mail automatique est différée, hors de ce lot.
- Après clôture du lot et accord explicite pour PR/merge : chantier Core D-008 pièces jointes e-mail à cadrer séparément ; audit de `fix/m001-final-ux-review` différé et branche conservée.

---

# Reprise courante — cohérence des unités (2026-10-16)

## Synchronisation Core — 22 octobre 2026

- PR métier [#47](https://github.com/greg44500/saas-fiches-techniques-gms/pull/47) fusionnée dans `main` au commit `b48cb3fb807f41d612df5a5d88954c0abbf0aa1f`.
- Correctif de CI MongoDB issu de la PR Core [#50](https://github.com/greg44500/saas-core-api/pull/50), Core Gate post-merge [#103](https://github.com/greg44500/saas-core-api/actions/runs/39778978338) verte.
- Commit Core intégré : `35758f7a3067911244f94b81e7cc3ddd22882eaa`, via un merge Git conservant la filiation entre les dépôts.
- Version et tag Core conservés : `1.2.1` / `v1.2.1`. Provenance renseignée dans `core-origin.json`.
- Périmètre limité à `.github/workflows/core-gate.yml` : runner `ubuntu-22.04` temporaire en raison de l'incompatibilité de MongoDB 8.0 avec certains noyaux Linux récents ; diagnostic et nettoyage Docker renforcés ; replica set `rs0` et URI de test propre au produit conservés.
- `npm run release:check` : gate locale complète verte, exécutée et confirmée par l'utilisateur dans le worktree `saas-gms-core-ci` le 22 octobre 2026.
- Gate GitHub de la PR d'intégration et gate post-merge du produit : **en attente**, à contrôler avant clôture de la synchronisation.
- Aucun changement fonctionnel métier et aucune nouvelle release Core.

## Lot actif M-002/M-003/M-004

**Gate E2E M-003 — correction de la sélection « Créer cette Référence »
(22/10/2026, à retester localement).** Le nouveau retour utilisateur confirme
7/8 tests M-003 verts ; la recherche contextuelle est restaurée, mais le
bouton de soumission redevient introuvable après saisie commerciale.
Cause dans le code : l'état de création reposait sur un booléen réinitialisé
par `onValueChange` de l'autocomplétion. Correctif : mémoriser l'intention
et le nom confirmé indépendamment du champ, verrou immédiat contre les
événements tardifs de fermeture, recherche démontée pendant la décision,
et possibilité explicite « Modifier la recherche ». La sauvegarde reprend
le nom confirmé, pas une saisie effacée par le popover. Tests RTL et E2E
du parcours complet ajoutés ; pouvoirs commerciaux, RBAC, isolation
Workspace et contrôles anti-doublon inchangés. Aucune PR/merge. Gate
locale globale encore à confirmer.

**Avertissements Mongoose M-001 (22/10/2026) — correction à revérifier localement.**
Le contrôle transactionnel de mutation des grants Dossier utilisait l'option
`new: true` dépréciée dans `Dossier.findOneAndUpdate`. Remplacement strict
par `returnDocument: 'after'`, sémantique identique : l'incrément
`accessMutationVersion`, le filtre du Dossier, l'appartenance Workspace,
le statut admissible, la session et le conflit transactionnel restent intacts.
Les deux messages d'avertissement du journal E2E concernaient une API
dépréciée, et non deux échecs fonctionnels distincts. Gates locales à confirmer.

**Correction de la gate Playwright M-003 — 22/10/2026, à revérifier localement.**
Deux échecs signalés (tests 21/22 sur 34) : l'ajout manuel d'Article
faisait une recherche `/products/search` qui exige une capability Produit
absente du contexte import M-003 ; nouvelles lectures pré-création
`/supplier-articles/product-contributions/metadata|search`, sécurisées
par membership, mode écriture, `supplier:article:manage`,
`supplier:catalog:import` et capability `supplier_catalog_import`.
Le moteur de recherche et la gouvernance M-002 sont réutilisés sans
assouplissement de son endpoint général. Tests de permissions,
capabilities et non-divulgation entre Workspaces ajoutés.
Le second échec venait du test qui cherchait l'onglet « Infos Article »
dans un drawer fermé lors du parcours de contribution : le test rouvre
l'Article réellement associé après succès. Les captures, traces et
vidéos locales n'ont pas été consultées dans ce contexte ;
les 32 autres E2E ont été annoncés verts par l'utilisateur.
**Exécution locale des gates complètes requise avant PR / merge.**

**Finition infobulle identité M-004 (2026-10-22) — implémentée,
non testée localement.** Suppression de « Calcul du » et de l'heure de
calcul dans le survol de la ligne. Affichage du nom, de l'unité officielle,
de la gouvernance M-002 (Validée / À valider lorsque fournie), de la date
de modification de la Référence, et pour un Article effectivement
sélectionné, sa référence commerciale et sa date de modification.
Dates `JJ/MM/AAAA` uniquement ; aucune conclusion automatique
« À jour ». Les réponses M-004 exposent désormais les champs
`governanceStatus`/`updatedAt` de la Référence courante. Statut
de la valorisation et calculs inchangés. Tests HTTP, RTL et E2E
ajoutés/étendus, gates globaux et recette visuelle à exécuter
localement par l'utilisateur. Aucune PR/merge avant résultats verts.

**UX M-004 sélecteur Articles et traçabilité des prix (2026-10-22) — code
publié sur la branche, tests locaux NON exécutés.** Choix validé :
`Favoris | Articles | Tous`, même emprise visuelle, indicateur glissant
200 ms et `Tous` par défaut. Le mode Articles utilise la liste M-003,
filtrée par droits, Workspace, fournisseur/Référence actifs et association
exploitable. Choisir un Article en création/remplacement enregistre
Référence + Article ensemble avec contrôle transactionnel, sans nouveau
moteur de prix. Même Référence, autre Article : conserver la ligne et
changer le sourcing. L'infobulle Produit affiche désormais la source
effective enregistrée (prix tarifaire, négocié/facturé ou indicatif)
et le prix normalisé ; anomalie `getPricingSourceLabel` corrigée.
Correctif sécurité associé : recherche d'Articles sans écrasement
du filtre de visibilité Workspace. Tests frontend, HTTP et E2E ajoutés,
gates/QA utilisateur et PR encore en attente. Contrat :
`docs/m004/M-004-FINAL-CONTRACT.md`.

**QA présentation Fiche M-004 (2026-10-22) — tests locaux en attente :** l'infobulle de la ligne Produit affiche désormais le conditionnement sur une ligne, le poids net et le poids net égoutté sur des lignes distinctes, et la quantité totale calculée uniquement lorsqu'elle diffère du poids net (ou si le poids net est absent). La comparaison d'affichage G/KG utilise des décimaux exacts ; le conditionnement historique reste inchangé en dehors de cette infobulle. Tests RTL et de présentation ajoutés ; aucune gate ni QA visuelle déclarée verte.

**Audit BRIDOR 43279 reçu le 2026-10-22 — diagnostic confirmé, correction en attente de tests locaux.** Base `saas_fiches_techniques_gms_dev` : Référence « Croissant individuel PAI » en `UNIT`, un Article privé associé, preuve humaine de 36 pièces valide sur l'Article actuel (36 × 0,120 kg ; 4,32 kg), Tarif fournisseur de 6,50 € par carton, snapshot historique du même contenu (36 × 120 g ; 4 320 g). L'ancienne comparaison littérale de signatures renvoyait `matchesCurrentEvidence: false` malgré l'équivalence physique exacte. Le résolveur retombait sur le prix global indicatif de 0,20 € / pièce ; le brouillon conservait `NO_PRICE`. Correctif métier : comparer les quantités physiques dans des unités communes à précision décimale exacte, en relisant les signatures héritées sans migration ni réattestation, préserver le refus des colis réellement différents. Tests unitaires et HTTP reproduisant le décalage ajoutés ; **aucune gate exécutée par l'assistant**. Rejouer l'audit local, attendre `matchesCurrentEvidence: true`, `currentPrice.source: SUPPLIER_TARIFF`, montant `6,5 / 36`, puis dans le brouillon utiliser « Actualiser les coûts » ; aucune correction de données MongoDB ni migration recommandée.

**QA du 2026-10-22 — recherche et NC croissant (validation locale attendue) :** le champ Référence Produit de la création M-003 n'affiche plus l'aide en permanence : InfoTooltip au niveau du libellé ; le composant métier ProductSearchAutocomplete expose un bouton « Créer cette Référence » *uniquement* lorsque la recherche en cours est terminée sans résultat et que la capability/permission de contribution a été passée. Le bloc séparé a été supprimé ; le parcours provisoire, l'anti-doublon et la gouvernance restent inchangés. Pour M-004, l'info-bulle du prix NC présente maintenant le motif le plus pertinent si les alertes backend sont disponibles (plusieurs Articles à choisir / tarif non normalisable / Article indisponible / tarif hors période). **La cause réelle de BRIDOR 43279 n'est pas connue sans la sortie de l'audit MongoDB en lecture seule.** Tests RTL et E2E modifiés, *non exécutés dans cette conversation*. Pas de réécriture automatique des historiques, ni de contournement de l'équivalence vérifiée.

**Stabilisation Article/valorisation (2026-10-22) — tests locaux et QA NON exécutés.** La création privée peut enregistrer un Article sans Référence puis ouvrir automatiquement le parcours M-002 de contribution PROVISIONAL déjà présent ; le nombre de pièces utilisables est déclaré et attesté dès la création manuelle lorsque le colisage physique et la Référence UNIT l'exigent. Si la Référence créée à la volée se révèle en UNIT avec un conditionnement physique complet, le même parcours ouvre directement l'édition simplifiée pour confirmer le nombre de pièces (l'unité n'était pas connue à la création). L'édition conserve toute preuve à signature inchangée et ne renouvelle pas son horodatage, avec un champ unique et confirmation seulement si nécessaire. Les tarifs historiques non normalisables laissent essayer les sources de repli fiables ; le brouillon M-004 dispose d'une action « Actualiser les coûts ». Audit en lecture seule enrichi : `npm run audit:recipe-unit-usage -- "Croissant individuel PAI"`. **BRIDOR 43279 reste à vérifier sur la base locale** : la présence du code ne prouve pas que le tarif historique possède un snapshot compatible. Aucun test/gate déclaré vert et aucune PR prête à fusionner.

**QA ergonomie M-003/M-004 — correspondance 1 pour 1 et mention d'origine (2026-10-21) :** accord produit intégré : 1 unité du colis = 1 pièce de recette propose dynamiquement le nombre d'unités commerciales sans saisie dupliquée, sous confirmation humaine ; nombre différent avec champ conditionnel ; correspondance inconnue avec avertissement de non-valorisation ; équivalences existantes initialisées selon leur valeur ; changement de mode/colisage retire la confirmation. `packaging.supplierLabel` devient « Mention du conditionnement fournisseur (facultatif) » dans le volet « Informations complémentaires », ouvert si déjà renseigné. Mutation, modèles, calculs backend et historique inchangés. Tests React Testing Library des trois modes, des données existantes, des validations et de la mention ajoutés. Gates locaux non exécutés par l'assistant.

**QA M-003 — test checkbox après modification du colisage (2026-10-21) :** échec Vitest constaté localement : le test gardait une référence vers la checkbox montée avant la suppression temporaire de l'édition des pièces (unitCount effacé => canVerifyRecipeUnits=false). La checkbox remonte lorsque le nombre d'unités est de nouveau renseigné. Correction du test : vérifier son démontage au vidage, relire la checkbox du DOM courant et vérifier qu'elle est décochée ; ajout d'une régression distincte où la quantité par unité change sans démontage, pour confirmer l'invalidation de la confirmation existante. Aucune modification fonctionnelle nécessaire ni modification Core/backend ; gates locaux non exécutés par l'assistant.

**M-003 / M-004 — mise en évidence de l'équivalence pièce/colis (2026-10-21) :** l'édition d'un Article fournisseur UNIT présente désormais la correspondance de valorisation dès l'ouverture, avant les champs de conditionnement, avec la confirmation humaine visible. Les précisions sur l'unité du Référentiel et le risque de compter les sachets au lieu des pièces sont dans deux aides contextuelles InfoTooltip. Le reste du formulaire utilise des libellés outlined animés en mode feature-local (aucune primitive Core modifiée). La fenêtre est élargie sur desktop, seule la zone de champs défile et Annuler/Enregistrer restent hors défilement. La règle de vérification des pièces, l'invalidation de confirmation lorsque le colisage change, la mutation fournisseur et les tarifs historiques restent inchangés. Tests RTL ajoutés et gates locaux/recette visuelle à confirmer.

**QA M-002 — correction complète du contrôle guidé (2026-10-21) :** après le correctif de navigation E2E, le scénario a échoué sur « Masquer le contrôle ». Deux défauts identifiés par lecture de la chaîne entière : (1) le endpoint RTK Query `restoreProductReferenceReviewContext` omettait `dimensionType`, pourtant exigé par Zod pour `dataType=DIMENSION` ; (2) l'attribut `aria-label` restait sur « Examiner ... » après sélection, masquant le libellé accessible « Masquer ... ». Les deux corrigés en une intervention, avec test API du corps HTTP, test du passage de paramètre depuis la page, test du libellé accessible, et assertion E2E sur la requête/réponse de reprise. Aucune modification du Core, du backend ou des données métier. Résultats des gates et du E2E local encore à confirmer ; aucune PR.

**Correction navigation E2E du contrôle guidé — 2026-10-21 :** le scénario Playwright ne pouvait pas trouver l'onglet Références, car l'autocomplétion ne fait que filtrer le tableau. Le test ouvre désormais explicitement le drawer via l'action « Voir » de la ligne Produit, puis vérifie son titre avant de sélectionner l'onglet. Aucun changement de contrat ni de comportement applicatif. Échec local initial constaté (timeout 30 s) ; relance locale requise après pull.

**Cohérence des onglets M-002 — 2026-10-21 :** les Dimensions PROVISIONAL sont désormais signalées dans l'onglet Dimensions par une action distincte « Identité à examiner » même si qualityReviewStatus vaut REVIEWED. Le compteur À contrôler conserve son sens de revue qualité, et une Contribution de gouvernance ouvre la Dimension dans le filtre Toutes. Test RTL dédié ajouté, validation locale requise.

**E2E ciblé gouvernance M-002 — 2026-10-21 :** un scénario Playwright initialise exclusivement la base `_e2e_test` avec une Dimension provisoire déjà REVIEWED dont la Contribution a disparu, une Référence liée PROVISIONAL, puis exerce le contrôle guidé jusqu'aux deux validations distinctes. Le scénario doit encore être exécuté localement ; aucune réussite de gate n'est revendiquée.

**Invariant de validation explicite M-002 (2026-10-21) :** une résolution de Dimension ne peut pas promouvoir automatiquement une Référence encore PROVISIONAL. La mise à jour de signature des Références préserve cet état jusqu'à une décision explicite de Contribution. Test d'intégration étendu, scénario frontend de double bouton « Valider » rendu non ambigu. Gates locaux encore non exécutés.

**UX implémentée — contrôle guidé M-002 (2026-10-21) :** depuis l'onglet Références, le panneau de gouvernance identifie Produit parent et Dimensions avec leur statut d'identité, autorise une revue ciblée dans la même carte, puis la validation finale seulement si les dépendances sont approuvées. La revue qualité reste distincte et les quatre onglets sont conservés. Les décisions et liens de reprise réutilisent les mutations existantes sous permission Application Global MANAGE ; tests frontend ajoutés, gates locaux et QA visuelle à confirmer.

**Lot QA gouvernance M-002 — 2026-10-21 :** le parcours guidé de validation d'une Référence conserve les quatre onglets, expose les dépendances Produit/Dimensions et réutilise les décisions individuelles auditables. Le backend étend la reprise idempotente de Contribution aux Dimensions PROVISIONAL déjà REVIEWED, et remplace l'erreur générique par le nom des identités bloquantes ; contrat M-002 complété. Vérification E2E/RTL et gates locaux requis avant PR.

**QA contrôle vide M-002 — 2026-10-21 :** correction ciblée des champs outlined sans options (Variété, Caractéristiques). Le libellé « Aucune valeur disponible » est une option sentinelle, pas une sélection réelle : elle ne doit plus forcer le label en haut. Les champs concernés restent désactivés et affichent le libellé au centre au repos ; au survol, le libellé monte sur la bordure et le motif d'indisponibilité apparaît. Pas de faux focus ni de sélection autorisée. Les listes non désactivées continuent de flotter au focus. Tests de structure RTL mis à jour ; recette locale requise.

**QA finition M-002 — 2026-10-21 :** la fenêtre « Corriger » affiche désormais le nom initial de la Référence Produit et aligne « Enrichir le référentiel » avec son titre, sans sous-titre redondant. Dans le prototype outlined, les libellés des champs réellement vides restent à l'intérieur puis montent au focus (transition CSS, respect de reduced motion) ; ils restent en haut en présence d’une valeur et redescendent lorsqu’un champ redevient vide. Les listes sans valeur exploitable évitent de masquer leurs libellés ; les listes désactivées conservent l'explication de leur indisponibilité. Tests RTL/E2E ajustés ; résultats à confirmer par l’utilisateur en local avant PR.

**QA prototype UX M-002 — 2026-10-21 :** les libellés flottants « outlined » sont essayés uniquement dans la correction des Références Produit, via un habillage feature-local de Field/Input/Select existants ; le parcours de création conserve les libellés classiques. L'avertissement sur le changement d'unité est compacté avec une aide contextuelle conservant les conséquences complètes et une courte mention visible, sans retirer la confirmation explicite. Corrections ESLint associées : la fonction de réutilisation de Produit n'est plus préfixée par `use` (ce n'est pas un Hook) et le faux `<select>` natif du test devient un bouton de simulation. À valider en RTL, ESLint et recette visuelle locale ; aucune évolution Core ni API.

**QA ergonomie M-002 — 2026-10-21 :** la fenêtre « Corriger la référence Produit » débordait de la hauteur de l'écran et masquait « Annuler » / « Enregistrer ». Le dialogue est élargi sur ordinateur, limité à la hauteur visible, avec une zone de champs défilante et des actions/erreurs de validation conservées hors défilement. Ajustement uniquement frontend métier, sans évolution Core ni du contrat économique. Régression RTL et E2E écran bas ajoutées ; résultats locaux à confirmer par l'utilisateur avant PR.

Branche : `feature/m002-m003-m004-unit-consistency`. Les quatre règles métier (unité M-002 imposée dans les Fiches, preuve de pièces par colis, aucune conversion estimative de poids, correction gouvernée des Références déjà utilisées) sont **validées par l'utilisateur**. Contrat transversal : `docs/m004/M-002-M-003-M-004-UNIT-CONSISTENCY-CADRAGE.md`.

Implémentation préparée : `SupplierArticle.recipeUnitEquivalence`, normalisation `UNIT` par colis vérifié et compatible avec le snapshot tarifaire, historisation des nouveaux prix négociés/facturés, interface Article (titre, aide, « Nb d'unités par colis », unité de fiche en lecture seule, confirmation conditionnelle), garde-fou sur changement interdimensionnel M-002, tests backend/frontend, audit DB en lecture seule. Core inchangé v1.2.1.

**Revue intégration du 2026-10-16 :** le scénario croissant doit distinguer la politique par défaut `NEGOTIATED_PRICE`, la politique `SUPPLIER_TARIFF` (conversion impossible lorsque la preuve ne correspond plus), puis `INVOICED_PRICE` (facture validée seulement). L'affichage commercial des Articles et le Prix applicable suivent les mêmes exigences de preuve pour les conversions `UNIT` des tarifs sans snapshot. Tests locaux à relancer ; aucune réussite annoncée.

**QA M-002 — correction de navigation du 2026-10-16 :** dans le dialogue standard « Créer un Produit », les Produits proches ne présentaient que « Différent » malgré un callback `onUseExisting` déjà relié aux pages Workspace et Application Global. Correction frontend : action « Ouvrir ce Produit » pour les suggestions accessibles ; conservation de « Différent », du parcours contextuel M-003 et des restrictions des Produits archivés. Tests RTL et E2E M-002 étendus. Aucun backend/Core modifié pour cette anomalie. Vérification locale du lot requise avant PR.

**Complément QA M-002 du 2026-10-16 (validé pour implémentation)** : l'utilisateur a constaté que la Référence « Croissant individuel PAI » est passée de `G` à `KG` malgré l'association Article BRIDOR. La règle backend passe du blocage interdimensionnel au blocage de **tout changement d'unité** si un usage existe. L'ouverture d'un Produit retrouvé par la déduplication doit cibler directement l'onglet Références. L'Application Global présente « À contrôler » en petit bouton outline neutre ouvrant la décision existante via une recherche ciblée par `targetId`. Le dialogue de correction déplace le sous-titre technique vers une infobulle métier. Audits locaux, RTL, tests backend, E2E et gates restent à confirmer avant toute PR.

**QA 2026-10-16 :** un correctif encadre maintenant le changement d’unité d’une Référence sans Fiche ni Prix historique, même si des Articles fournisseur restent associés. Confirmation explicite, maintien des tarifs source et invalidation des anciennes équivalences. Le petit bouton warning « À contrôler » peut retrouver ou rétablir une contribution manquante, avec audit et sans validation automatique. Tests locaux indispensables avant PR.

**Validation encore attendue** : audit local de la Référence « Croissant individuel PAI » avant toute correction de données ; exécution locale des tests ciblés, lint, build, E2E et QA visuelle ; corrections sur la même branche. Aucun test vert ni migration effectuée par l'assistant. **Aucune PR/merge avant accord utilisateur.** Les archives ci-dessous peuvent décrire des états plus anciens et ne priment pas sur cet état actuel.

---

---

## Archive — reprise M-002/M-003 au 2026-10-14

**Date : 2026-10-14**  
**Dépôt : `greg44500/saas-fiches-techniques-gms`**  
**Dernier `main` métier vérifié : `962177905bcc198e439a316d9610b23c60dd53cd` (PR #44)**  
**Core intégré : v1.2.1 — `054ecd5bff1f3e61e7e1871700fae05bcdc0bdd3` (`core-origin.json`)**

## Chantier actif — Association Produit depuis Article fournisseur

- Branche : `feature/m002-m003-supplier-product-creation`, créée depuis `a759fac`.
- Complément M-002/M-003 : création de Produits/Références provisoires depuis
  un Article fournisseur privé, sans capability Produit supplémentaire lorsque
  l'import fournisseur est accessible avec les permissions M-003 pertinentes.
- APIs contextuelles sécurisées + réutilisation des services de contribution
  M-002 ; lectures Produits contextuelles ; frontend à dialogues successifs ;
  association automatique et réessai sans recréer la contribution.
- Tests backend/frontend et E2E ajoutés, mais **aucun n'a encore été exécuté**.
  La QA locale, les gates globales et la validation visuelle restent nécessaires.
- Contrat : `docs/m003/M-003-ARTICLE-PRODUCT-CREATION-ADDENDUM.md`.
- Pas d'évolution Core ni de modification de `core-origin.json`.
- Interdiction de fusionner cette branche avant retour des gates et validation
  explicite de l'utilisateur. Le complément impression/email M-004 reprendra
  après la clôture du présent lot.

## État réel vérifié

- **M-001 à M-005 intégrés.** Le complément M-003 est fusionné par la [PR #44](https://github.com/greg44500/saas-fiches-techniques-gms/pull/44).
- [Core Gate PR #44](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/38537453030) : success sur `f40a054b4462167af66f28dc2426b329f7a064f6`.
- [Core Gate post-merge](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/38539141748) : **success à la tentative 2** sur `962177905bcc198e439a316d9610b23c60dd53cd`. Première tentative échouée sur une interaction du sélecteur `Base de vente` du test M-004 ; code du test et composants inchangés avant/après le merge. Cela signale une intermittence potentielle, non une régression métier démontrée.
- Aucune version Core ou provenance Core n'a été changée par la PR #44. Ne pas inférer que les migrations de la PR ont été jouées sur chaque base locale ou de production.

## Clôture fonctionnelle M-003

Imports directs d'Articles et mercuriales (avec ou sans catalogue), association à la Référence Produit facultative à l'import, corrections de listes privées historisées et auditées, choix explicite du tarif courant/expiré, prix normalisés et par pièce, recherche côté serveur, drawer Article à onglets, UX import Produit harmonisée et avertissement M-004 de tarif expiré.

**Dettes différées :** suppression contrôlée d'import/catalogue, renouvellements tarifaires prospectifs, gestion des conflits prix privé/global ; `docs/DEBT.md`.

## Prochain travail métier : complément de diffusion M-004

Les exports CSV, XLSX et PDF sont **déjà présents** dans le code et documentés dans `docs/m004/M-004-EXPORTS-FINAL-CONTRACT.md` et `docs/m004/M-004-EXPORTS-TECHNICAL-DESIGN.md`. Il reste à auditer/cadrer l'**impression** et l'**envoi par e-mail** de la Fiche validée. Avant toute implémentation : vérifier snapshot `TechnicalSheetValidation`, permissions, capability/quota, confidentialité, destinataires, stockage temporaire, traçabilité, réutilisation des rendus et tests. Ne pas redévelopper les formats existants ; pas de nouveau modèle/Core sans raison démontrée. Les Fiches process seront cadrées séparément.

## Opérations Git convenues

Créer puis fusionner une PR **strictement documentaire**. Ensuite seulement, aligner le clone local sur `main` et nettoyer les **branches déjà fusionnées** après vérification du statut Git, des refs et de l'absence de changements non sauvegardés. Ne pas effacer une branche non fusionnée ; ne pas effacer `main` ni modifier le remote `upstream-core`. L'utilisateur garde le contrôle des opérations locales et des merges.

## Archives historiques

Les sections suivantes documentent des états antérieurs des travaux M-003/M-005. Leurs mentions « tests en attente », « branche active » ou « PR interdite » ne s'appliquent plus à l'état courant. Le code et les gates réels priment.

---

## Archive de reprise M-005 (état antérieur à la fusion)

Les sections ci-dessous documentent le chantier et la QA avant fusion. Leurs formulations « branche active », « PR interdite » et « tests à faire » sont **historiques et ne décrivent plus l'état courant**. Pour le statut opérationnel, seule la section précédente fait foi.

---

# Archive — M-005 Atelier d’optimisation des Fiches techniques

**Date : 2026-10-08**  
**Branche : `feature/m005-technical-sheet-optimizer-v1`**  
**État historique au moment de la rédaction : branche en avance sur `main`, avant fusion de la PR #39.**

## 1. Point de départ

M-001 à M-004 constituent les fondations métier déjà intégrées. M-005 réutilise strictement :

- M-002 pour les Références Produit et les rendements ;
- M-003 pour les Articles fournisseur et les Prix applicables contextualisés par Dossier ;
- M-004 pour la composition, les calculs, la valorisation, la concurrence optimiste, les snapshots validés et le cycle DRAFT / VALIDATED.

Core intégré :

~~~text
v1.2.1
commit 054ecd5bff1f3e61e7e1871700fae05bcdc0bdd3
~~~

Aucune évolution Core n’est requise par M-005.

## 1.1 Recadrage UX validé le 2026-10-07

La QA a invalidé le contrôle à cinq ancres de %CM. La direction désormais contractuelle est :

```text
profil économique global = instantané de toute la Fiche
1 point = 1 ingrédient
x = ajustement économique local
y = contribution au coût matière de la projection
```

Le profil n’est pas une fonction continue et n’interpole rien entre ingrédients.

Le réglage principal est local à la ligne via `economicAdjustmentPercent`. Le backend traduit cette intention en quantité, applique les garde-fous et revalorise avec M-004.

Desktop :

```text
Fiche simulée dominante à gauche
→ KPI économiques compacts au-dessus
→ drawer de pilotage large à droite
   → profil global toujours visible
   → Manuel / Auto
   → bandeau horizontal d’outils
   → inspecteur dynamique
   → actions fixes
```

Outils : Réglage, Produit, Approvisionnement, Contraintes.

Objectif UX : pas de scroll documentaire de la page Atelier sur desktop ; seule la liste de lignes peut disposer de son propre viewport lorsque la recette dépasse la hauteur disponible.

## 1.2 Recadrage UX QA du 2026-10-08

Le second passage QA conserve la Fiche à gauche et le drawer à droite, mais compacte fortement le panneau :

```text
Profil économique + [Manuel | Auto]
→ spectre coloré compact
→ icônes outils seules avec tooltip
→ grande zone contextuelle
→ actions sur une seule rangée
```

Le sous-titre explicatif du profil disparaît. `%CM` devient le libellé de l’axe Y. Réduction / Référence / Augmentation portent une aide contextuelle. Les termes de qualité ou de valeur ne sont pas utilisés car M-005 ne calcule aucun score de qualité.

Le profil adopte une esthétique de spectre/histogramme : une trace indépendante par ingrédient, avec un sommet positionné sur les vraies coordonnées `ajustement / %CM`. Aucun ingrédient n’est relié à un autre.

La plage libre par défaut reste `-99 % → +100 %`, soit presque zéro à deux fois la quantité de référence. Aucun min/max n’est inventé. L’ancien état non verrouillé `min = max = référence` est neutralisé ; le verrouillage explicite passe uniquement par `locked`.

## 1.3 Ajustements QA du 2026-10-08 — lisibilité

Le profil à courbes décoratives est remplacé par des barres horizontales indépendantes, ancrées sur Référence et positionnées verticalement par %CM. La couleur change selon réduction / augmentation. Le détail au survol est docké hors de la zone de tracé : il reste dans le panneau mais ne masque plus les barres ni leurs poignées.

Un indicateur économique global est ajouté sous l’axe. Il ne fait pas la moyenne des ajustements de lignes : il reprend directement `savings.percent` calculé par le backend sur le Coût de fabrication HT. Centre = référence, gauche = économie, droite = surcoût.

Autres ajustements :

- en-tête Atelier sur une ligne ;
- colonne « QT nette » ;
- suppression de « Lecture résultat simulé » ;
- min/max : champs uniquement numériques ou vides, explications dans les aides `(i)` ;
- KPI dynamique : Économie estimée / Surcoût estimé / Écart estimé selon le signe de `before - after`.

## 2. Contrats canoniques M-005

~~~text
docs/m005/M-005-FINAL-CONTRACT.md
docs/m005/M-005-TECHNICAL-DESIGN.md
~~~

Décisions structurantes :

- feature commerciale dédiée : `technical_sheet_optimizer` ;
- baseline/Free : feature absente par défaut ;
- aucun quota de simulation V1 ;
- RBAC : `technical-sheet:update` pour l’Atelier et `technical-sheet:sourcing:manage` pour changer explicitement d’Article ;
- simulation exclusivement sur le DRAFT courant ;
- aucune mutation avant `Appliquer au brouillon` ;
- `TechnicalSheetValidation` reste immuable ;
- min/max/verrouillage persistés sur les lignes du DRAFT et snapshottés lors de la validation ;
- %CM = part relative du Coût Matière, jamais composition physique ;
- l’ajustement M-005 est porté par chaque ligne Ingrédient ; l’ancien contrôle à cinq ancres est abandonné ;
- à Produit/prix/rendement constants, la variation de coût se traduit directement en variation proportionnelle de quantité ;
- min/max sont des garde-fous facultatifs et leur absence ne neutralise pas l’ajustement local ;
- aucune compensation physique obligatoire lors d’une réduction de quantité ;
- alternative Produit V1 = même `CanonicalProduct`, même `referenceUnit`, Référence ACTIVE et visible dans le Workspace ;
- alternative d’approvisionnement = même Référence Produit, Article revalorisé avec le Prix applicable du Dossier courant ;
- mode Auto V1 = meilleur prochain mouvement élémentaire économiquement favorable, sans score de goût ni solveur opaque.

## 3. Backend implémenté

Fichiers principaux :

~~~text
backend/modules/technicalSheet/technicalSheetOptimizer.registry.js
backend/modules/technicalSheet/technicalSheetOptimizer.validation.js
backend/modules/technicalSheet/technicalSheetOptimizerMath.service.js
backend/modules/technicalSheet/technicalSheetOptimizerAlternative.service.js
backend/modules/technicalSheet/technicalSheetOptimizerProjection.service.js
backend/modules/technicalSheet/technicalSheetOptimizerScenario.service.js
backend/modules/technicalSheet/technicalSheetOptimizerAuto.service.js
backend/modules/technicalSheet/technicalSheetOptimizer.service.js
~~~

Le service initial trop volumineux a été découpé par responsabilités :

~~~text
projection / contexte
→ chargement du DRAFT, valorisation fraîche, projection avant/après

scénario Manuel
→ ajustement local, contraintes, override local, substitutions, fingerprint

stratégie Auto
→ génération bornée des candidats et sélection du meilleur prochain mouvement

orchestration
→ contexte API, simulate, apply transactionnel
~~~

Routes :

~~~text
GET  /workspaces/:workspaceId/dossiers/:dossierId/technical-sheets/:technicalSheetId/optimization
POST /workspaces/:workspaceId/dossiers/:dossierId/technical-sheets/:technicalSheetId/optimization/simulate
POST /workspaces/:workspaceId/dossiers/:dossierId/technical-sheets/:technicalSheetId/optimization/apply
~~~

Sécurité des routes :

~~~text
authenticate
→ validation Zod
→ contexte Workspace
→ technical-sheet:update
→ access mode Workspace
→ feature technical_sheet_optimizer
→ contexte Dossier autorisé
→ Dossier opérationnel
~~~

Durcissements intégrés :

- fingerprint simulation recalculé lors de l’Apply, y compris après changement du Prix applicable ;
- `expectedRevision` obligatoire ;
- modification explicite d’Article protégée par `technical-sheet:sourcing:manage` et couverte par un test de refus ;
- plafond de 60 candidats élémentaires en Auto V1 ;
- Articles sans Prix applicable exclus des alternatives M-005 au lieu de faire échouer tout le contexte ;
- une édition M-004 normale de Produit/quantité réinitialise une ancienne enveloppe devenue incohérente ;
- aucune sélection automatique arbitraire de l’Article fournisseur le moins cher dans M-003.

## 4. Persistance et historique

`TechnicalSheetDraft.lines[].optimization` :

~~~text
minNetQuantity
maxNetQuantity
locked
~~~

La même enveloppe est ajoutée à `TechnicalSheetValidation.linesSnapshot[]`.

Effets :

- l’Apply M-005 écrit le DRAFT dans une transaction et incrémente sa révision ;
- la validation M-004 snapshotte ensuite l’enveloppe ;
- une nouvelle révision restaurée depuis une validation conserve les contraintes de recette ;
- une copie inter-Dossier conserve l’enveloppe de recette mais jamais les données économiques source.

Aucune nouvelle collection MongoDB M-005.

## 5. Frontend implémenté

Nouveaux éléments :

~~~text
frontend/src/features/technical-sheets/pages/technical-sheet-optimizer-page.jsx
frontend/src/features/technical-sheets/components/technical-sheet-optimizer-route.jsx
frontend/src/features/technical-sheets/components/technical-sheet-optimization-profile.jsx
frontend/src/features/technical-sheets/components/technical-sheet-optimizer-inspector.jsx
frontend/src/features/technical-sheets/components/technical-sheet-optimizer-picker-dialog.jsx
frontend/src/features/technical-sheets/lib/technical-sheet-optimizer.js
~~~

Fonctions visibles :

- page Atelier dédiée ;
- bandeau économique avant / après avec état de recalcul ;
- profil économique global à points, un point par ingrédient, utilisé comme instantané de la simulation ;
- Fiche technique simulée comme surface principale avec barres de contribution ;
- panneau droit largeur drawer avec profil toujours visible, bandeau horizontal d’outils et inspecteur dynamique ;
- réglages en Sheet sur petit écran ;
- garde-fous quantité facultatifs ;
- calques Produit / rendement et approvisionnement ;
- bornes min/max ;
- verrouillage ;
- override local ;
- alternatives Produit ;
- alternatives d’approvisionnement selon permission ;
- modes Manuel / Auto ;
- Réinitialiser / Comparer / Appliquer au brouillon ;
- reprise d’une suggestion Auto en Manuel.

Entrées UX :

~~~text
Fiche technique
→ bouton Optimiser

Dossier → Fiches techniques
→ action Optimiser sur une ligne
→ bouton Atelier d’optimisation + sélecteur de Fiche

Sidebar Workspace → Dossiers
→ Atelier d’optimisation (baguette magique)
→ sélection Dossier
→ sélection Fiche
~~~

Une Fiche validée sans DRAFT passe d’abord par le workflow M-004 de création d’un nouveau brouillon.

## 6. Tests ajoutés

Backend :

~~~text
backend/tests/modules/technicalSheet/technicalSheetOptimizerMath.test.js
backend/tests/modules/technicalSheet/technicalSheetOptimizer.integration.test.js
backend/tests/modules/technicalSheet/technicalSheetOptimizer.http.test.js
backend/tests/plans/applicationCapability.registry.test.js
~~~

Frontend :

~~~text
frontend/src/features/technical-sheets/api/technical-sheets-api.test.js
frontend/src/features/technical-sheets/pages/technical-sheet-optimizer-page.test.jsx
frontend/src/features/technical-sheets/components/technical-sheet-control-panel.test.jsx
frontend/src/features/technical-sheets/components/technical-sheet-optimizer-route.test.jsx
frontend/src/app/application-routes.test.js
~~~

E2E :

~~~text
e2e/tests/technical-sheets-m005-optimizer.spec.js
~~~

Le scénario E2E vérifie notamment :

~~~text
simulation
→ avant/après visible
→ aucun changement persistant après reload

puis Apply
→ retour Fiche
→ quantité réellement modifiée dans le DRAFT
~~~

Les tests ajoutés n’ont pas été exécutés à distance. Aucun statut vert n’est revendiqué.

## 7. État de validation

État actuel :

~~~text
cadrage M-005
→ fait

implémentation backend
→ faite

implémentation frontend
→ faite

tests ajoutés
→ faits

revue statique manuelle
→ faite ; derniers durcissements intégrés

tests locaux utilisateur
→ à faire

QA visuelle utilisateur
→ à faire

PR
→ interdite avant validation utilisateur

merge
→ interdit avant validation utilisateur
~~~

## 8. Ordre de reprise immédiat

1. récupérer la branche localement ;
2. lancer les tests M-005 ciblés ;
3. corriger les éventuels échecs sur cette même branche ;
4. lancer les gates globales applicables ;
5. lancer l’application avec `npm run dev` et le frontend ;
6. effectuer la QA visuelle de l’Atelier ;
7. seulement après validation explicite de l’utilisateur : PR unique puis merge unique réalisés par l’utilisateur.

Ne pas créer de micro-version, de PR intermédiaire ou de merge technique pour corriger un test.


### Ajustements QA du 2026-10-08 — compacité et repérage

- Chaque ingrédient conserve une teinte déterministe à partir de son identifiant de ligne ; la teinte s'assombrit proportionnellement à la distance de la référence, dans chaque direction. La couleur ne constitue pas une évaluation qualitative.
- La zone SVG est compactée et les trois aides d'axe ont une typographie identique.
- L'indicateur de coût global conserve son calcul serveur ; son titre « Impact global » est positionné à gauche de la barre sur deux lignes.
- « Réinitialiser » est désormais à côté de Manuel / Auto ; le pied ne conserve que « Comparer » et « Appliquer au brouillon ».


## 1.5 QA du 2026-10-08 — cohérence entre profil et Fiche

- Le repère de couleur de chaque ingrédient dans la Fiche utilise le même helper par lineId que la poignée du profil. Les teintes restent stables indépendamment de l’ordre de présentation.
- Le titre et le surtitre redondants disparaissent du header interne du tableau ; Production et Portions y restent visibles, ainsi que le bouton mobile Réglages.
- Un badge « Simulation en cours » accompagne le titre principal de l’Atelier.
- Le bandeau est renommé « Impacts économiques ».
- Dans l’indicateur global, le libellé est centré verticalement avec la barre. La mention « Référence économique » n’est plus affichée en état neutre ; le libellé accessible « Aucun écart » reste disponible.


## QA palette par ingrédient — 2026-10-08

La palette par ligne INGREDIENT est attribuée une fois depuis l'ordre de la baseline, partagée entre le tableau et le graphique. Le repère du produit, la barre %CM et le profil ont la même couleur de base ; la couleur du graphique peut être renforcée près des extrêmes. Aucun usage de la couleur ne représente un score qualitatif. La palette boucle après dix ingrédients.


## Correctif QA — couleurs des ingrédients et barre %CM (2026-10-08)

Les ingrédients reçoivent des teintes distinctes depuis l'ordre de la baseline sans répétition cyclique de la palette de dix couleurs. Les mêmes teintes identifient les ingrédients dans les pastilles et dans le profil (avec foncement aux extrêmes). Les barres de `%CM` utilisent exclusivement `bg-primary/75`, couleur du thème de l’application, sans style de couleur injecté.


## QA E2E finale (2026-10-08)

- M-005 : la comparaison visuelle des quantités utilise désormais une valeur d'origine barrée et une valeur simulée contiguë, sans flèche ; E2E contrôle explicitement ces deux états et le rechargement non persistant.
- M-003 : l'inspection CSV nécessite toujours un vrai verdict ClamAV CLEAN. Le 503 FILE_INSPECTION_FAILED en environnement Windows signale un moteur indisponible ou en échec. Le runner E2E accepte `CLAMAV_BINARY_PATH` depuis l'environnement utilisateur (défaut `clamscan`). Aucun mock ni bypass antivirus n'est autorisé. Vérifier également les signatures locales ClamAV avant une nouvelle exécution E2E.

---

## Complément M-003 en cours — 2026-10-09

Branche unique : `feature/m003-catalog-management-and-import-ux`.
Lot « Importer une liste d'Articles fournisseur » implémenté côté modèle,
API, frontend Workspace/global et tests ajoutés. Fonctionnalité non validée
tant que le responsable produit n'a pas exécuté les tests locaux et la QA visuelle.

Invariants : fournisseur et référence normalisée ; produit M-002 facultatif
au stade import et obligatoire à l'usage économique ; déduplication au réimport ;
aucune édition Catalogue ou tarif créé par le flux Articles ; séparation stricte
GLOBAL_SHARED / WORKSPACE_PRIVATE. Tests à mener avec ClamAV fonctionnel et base
de test dédiée, migration M-003 des nouveaux indexes à exécuter sur l'environnement
de développement. Ne pas ouvrir de PR ni merger avant validation utilisateur.

---

## Reprise UX des imports — travail en attente de QA locale (2026-10-13)

Branche active : `feature/m003-catalog-management-and-import-ux`.
Complément UX implémenté pour les trois assistants d'import métier : Produits,
Articles fournisseur, Catalogues fournisseur. Stepper quatre étapes avec état
actif visuellement affirmé (bordure, couleur, typographie), coches d'étapes
terminées et `aria-current`; information métier en infobulle accessible ;
sélecteur de fichier francisé et formats acceptés ; footer commun ; récapitulatif
final visible pour les parcours Fournisseurs.

Les modifications sont frontend / tests / documentation, sans changement Core,
API ou modèle DB dans ce complément. Les suites de tests existantes et E2E M-003
ont été adaptées, avec nouveaux tests unitaires des composants d'import.
**Aucun test local ou gate n'est déclaré vert à cette étape.** L'utilisateur
exécute ensuite pull, lint, tests et QA visuelle sur Windows. Corriger les
éventuels échecs sur la même branche ; une seule PR finale après accord.


---

## Complément M-003 — création rapide d'un Fournisseur depuis les imports (2026-10-13)

Branche : `feature/m003-catalog-management-and-import-ux`.

- Les assistants d'import Articles fournisseur et Catalogues utilisent désormais un sélecteur partagé de Fournisseur avec recherche serveur par nom. Il évite de dépendre uniquement des cent premiers Fournisseurs chargés par la page.
- Lorsque l'utilisateur possède les droits de création de Fournisseur de la portée concernée (Workspace ou Application Global), il peut créer une fiche minimale par son nom et la sélectionner immédiatement, sans interrompre l'import.
- Les API existantes de création sont réutilisées, sans changement de modèle, de Core, de permissions ou de contrat d'import.
- La nouvelle identité reste respectivement WORKSPACE_PRIVATE ou GLOBAL_SHARED selon le contexte. La création globale reste réservée aux administrateurs habilités par Application Global.
- Aucun nouveau statut de validation n'a été introduit : le contrat actuel ne connaît que ACTIVE/ARCHIVED. Le workflow de vérification métier distinct (rôle du valideur, règles de disponibilité des Articles et prix, gestion des homonymes et éventuels blocages) doit faire l'objet d'une décision fonctionnelle et d'un avenant contractuel avant tout code.
- Le contrôle d'homonyme dans le sélecteur est une aide UX et non une garantie d'unicité serveur.
- Tests des dialogues et E2E adaptés ; tests nouveaux pour la sélection, les permissions et la création rapide. **Aucune exécution locale ni gate n'est déclarée verte**.

QA nécessaire : recherche d'un Fournisseur au-delà de la première page, sélection d'un fournisseur existant, création privée, création globale habilitée, refus sans droits, éventuelle homonymie, conservation du fichier et des correspondances, import confirmé, isolation Workspace, absence de régression.


### QA en cours — noms et doublons Fournisseurs (2026-10-13)

Demande produit : stocker et présenter les noms Fournisseurs en majuscules, rapprocher les noms proches et empêcher les doublons, y compris en dehors de l'import. Le code du service Fournisseurs a été adapté pour normaliser le nom et refuser les homonymes normalisés lors de la création ou du renommage, en tenant compte du global et du Workspace. Les deux formulaires de création concernés mettent désormais la saisie en majuscules.

**Non clôturé :**
- La détection phonétique/approchée et la décision explicite sur les rapprochements `TRANSGOURMET` / `TRANSGOURMETS` ne sont pas implémentées. Ne pas fusionner automatiquement ces deux identités.
- Aucune contrainte unique MongoDB n'a été activée : audit préalable des homonymes existants (y compris archives) et migration d'index requise pour garantir les écritures concurrentes.
- Les données historiques ne sont pas converties en majuscules.
- Les tests locaux de ces nouveaux changements ne sont pas exécutés ; la gate n'est pas vérifiée.
- Ne pas ouvrir de PR ou fusionner avant stabilisation, tests backend/frontend/E2E et QA utilisateur.

Le contrôle actuel est une réduction du risque, **pas encore une garantie absolue contre tous les doublons**.


### Durcissement Fournisseurs — identité et audit DB (2026-10-13)

- Les nouveaux noms Fournisseurs sont enregistrés en majuscules ; le service refuse les doublons normalisés lors de la création et du renommage, en incluant la visibilité globale pour un Workspace.
- Les variations simples avec ou sans `s` final (ex. TRANSGOURMET(S)) sont bloquées par le service avec HTTP 409 et demande de revue ; il ne s'agit PAS d'un système général de similarité phonétique ou sémantique.
- Deux index uniques partiels (global par normalizedName ; privé par workspace + normalizedName) ont été déclarés. Ils ne protègent pas les collisions cross-scope global/privé concurrentes, qui sont refusées par le service applicatif mais sans garantie atomique commune.
- Commande d'audit préalable, sans écriture : `npm run audit:m003-supplier-names`. Elle signale les doublons existants, incohérences de normalisation et bloque le déploiement des nouveaux index si elle échoue. Vérifier l'URI MONGODB_URI et la base cible avant toute commande.
- `npm run migration:m003-supplier-catalog` n'est à exécuter qu'après audit sans collisions ; la migration échoue volontairement si les noms historiques nécessitent une résolution manuelle. Aucune fusion, suppression ou conversion automatique des données historiques.
- Tests backend spécifiques ajoutés mais non exécutés localement. Revalider les tests historiques dont les attentes de casse changent, l'indexation en base de test, les autorisations, l'UX, E2E et les gates. Aucune PR/merge autorisée sans QA.

---

## Travail en cours — prix fournisseurs hors catalogue et UX Articles (2026-10-13)

Branche : `feature/m003-catalog-management-and-import-ux`.
Référence Core inchangée : v1.2.1.

**Cadrage utilisateur validé :** importer une liste tarifaire fournisseur
avec période de validité (ex. un an), sans créer d'édition catalogue.
Le frontend n'effectue aucune conversion ou présentation calculée des prix :
les montants et textes métier dérivés proviennent du backend.

Code enregistré sur GitHub : `SupplierTariff` accepte l'origine `PRICE_LIST`
avec import, libellé source et période, sans catalogue. L'import Articles
accepte prix, base monétaire, provenance et dates ; absence de prix reste
compatible. Le backend bloque les chevauchements visibles et conserve
l'historique ; le résolveur Prix applicable comprend les deux origines,
sans inventer de prix normalisé lorsqu'il est impossible de le calculer.
La liste Articles reçoit les projections tarifaires et libellés consolidés
côté serveur. L'onglet Articles affiche les badges d'association et les prix ;
les compteurs Fournisseurs/Articles actifs exploitent les totaux serveur.

**Avant QA locale :** vérifier `MONGODB_URI`, puis
`npm run audit:m003-supplier-names`; en l'absence d'anomalies,
`npm run migration:m003-supplier-catalog` pour migrer l'ancien index
tarifaire et appliquer les index de listes. Ne pas faire de migration dans
une base contenant des doublons de Fournisseurs non résolus.

Tests ajoutés : import sans édition, projection prix/kg, périodes en conflit,
isolation tarifaire de deux Workspaces pour un Article global, libellé de
conditionnement, interface de saisie, badges/compteurs. **Aucune exécution
locale, build ni gate verte n'est affirmée.**

Attention : correction/archivage d'une liste déjà importée non livré ;
le conflit est volontairement bloquant. Le prix « fournisseur de référence »
ne constitue pas le Prix applicable d'un Dossier. Ne pas ouvrir de PR ni
merger avant QA explicite et preuve des gates.

Contrôle ajouté : `SupplierTariff.packagingSnapshot` conserve les poids/quantités
au moment de la liste ; projections et Prix applicable utilisent cet
instantané plutôt que le conditionnement courant de l'Article.


## Correction UX complémentaire — option A validée (2026-10-13)

Suite au retour QA sur le formulaire des Articles : calendrier natif
`type=date` supprimé et composant existant `components/forms/date-picker.jsx`
réutilisé, avec affichage français `jj/mm/aaaa`.

Lorsque la colonne prix est mappée, une case « Importer les prix présents
dans le fichier » permet de n'importer que les Articles si elle est décochée.
Lorsque les prix sont importés, une seconde case « Ces prix ont une période
de validité définie » (décochée par défaut) ouvre les champs détaillés.
Sans période renseignée, `validityMode=FROM_IMPORT` est traité côté
backend : `validFrom` est déterminé à la confirmation par le serveur et
`validTo=null`, avec nom de source en français. Avec période définie,
`validityMode=DEFINED` exige nom et début ; l'ancienne forme du contrat
reste acceptée.

Le champ technique « Base tarifaire par défaut » est présenté comme
« À quoi correspond le prix indiqué dans le fichier ? ». Aucune logique
de prix n'est déplacée dans le frontend.

Tests frontend étendus (avec/sans période, import prix désactivé) ;
tests HTTP étendus (horodatage serveur sans expiration, rejet de date
client imposée). **Exécution locale, lint et gate non encore vérifiés.**
Conserver la branche M-003, ne pas ouvrir de PR avant validation utilisateur.

---

## Reprise M-003 — gestion corrective des Articles (2026-10-13)

Sur `feature/m003-catalog-management-and-import-ux`, reprise après
interruption de connexion. Fichiers vérifiés directement sur GitHub avant
reprise, Core toujours v1.2.1 et non modifié.

Nouveau complément :
- tableau Articles : désignation fournisseur prioritaire, référence
  secondaire ; retrait de la provenance d'import sous le prix ;
- fiche détail Article avec action de réassociation/dissociation Produit,
  édition des champs fournisseur et du conditionnement ;
- révisions immuables de corrections d'erreurs de prix pour les
  `SupplierTariff` privés de type `PRICE_LIST` : motif, acteur,
  événement d'audit, ancienne valeur non effacée, même période ;
- liste d'historique privée au Workspace et RBAC explicite ;
- migration de l'index partiel des listes de prix avant validation
  locale ; l'index `supplier_price_list_import_article_revision_unique`
  protège le numéro de révision et le verrou Commerce transactionnel
  garantit une seule révision courante lors des écritures métier ;
- tests backend d'association, correction, révision obsolète, RBAC
  et tenancy ; tests UI d'ordre d'affichage et de correction.

**Important :** les nouveaux prix avec date d'effet distincte,
l'archivage d'une liste et les corrections de tarifs issus de catalogues
ne sont PAS livrés dans cette correction de saisie. Aucun prix historique
n'est réécrit. Les workflows restent à cadrer.

Aucun test, lint, build, E2E ou gate n'a été exécuté par l'assistant.
L'utilisateur effectue le pull et tous les tests localement.
Ne pas ouvrir de PR ni effectuer de merge sans sa validation explicite.

Ordre recommandé : vérifier `MONGODB_URI`, audit Fournisseurs,
migration index M-003, tests backend ciblés, tests frontend ciblés,
lint/backend+frontend, build, E2E et QA manuelle.

Dernière vérification : le résolveur de prix applicable recalcule le montant
normalisé à la lecture après toute correction d'association Produit, depuis
le prix source et son conditionnement figé. Les nouveaux tarifs issus de
Catalogues figent eux aussi désormais le conditionnement dans
`packagingSnapshot`. Les anciens tarifs Catalogue qui ne possèdent pas
cet instantané restent un point à auditer avant correction rétrospective.

## QA locale M-003 — correction transactionnelle des tarifs (2026-10-13)

Les 4 suites backend ciblées ont été lancées par l'utilisateur : 31 tests
réussis sur 32, échec HTTP 500 sur la première correction tarifaire.
L'analyse de code montre que l'index unique partiel de la révision courante
conserve la même clé lors du remplacement transactionnel et peut déclencher
E11000. Le correctif remplace cet index par une unicité
import/Article/numéro de révision et conserve le verrou Commerce commun à
l'import et à la correction. La migration retire l'index précédent.
Le test HTTP vérifie maintenant deux corrections successives, trois
révisions historisées et une seule version courante.

Ce correctif reste **en attente de vérification locale** : d'abord l'audit
sur la base cible, ensuite migration des index si applicable, puis relance
des tests ciblés. Aucun test vert n'est revendiqué par l'assistant.

## QA visuelle M-003 — simplification des Articles et tarifs (2026-10-13)

Sur la branche M-003 : recherche serveur progressive (300 ms, page 1,
effacement du filtre, pas de bouton), champ réduit et alignement de
Recherche/Statut ; drawer Article sans la ligne Fournisseur/référence
redondante, référence placée dans la carte Informations de l’article ;
avertissement de valorisation en couleur sémantique warning ; provenance,
dates de validité et historique dans le Collapsible partagé fermé par défaut
avec animation tenant compte de reduced motion.

Correction tarifaire : explication métier dans InfoTooltip, motif facultatif
(zéro caractère minimum, maximum 500), absent ou vide normalisé à null,
sans changement des règles de montant et de provenance historique.
Tests HTTP, validations, recherche, correction et drawer à vérifier en local.
Aucun test, lint, build, E2E ou gate n'est déclaré vert à ce stade.

## Complément M-003 — projection conditionnement/prix par pièce (2026-10-13)

Retour QA utilisateur : la liste Articles affiche déjà le prix du colis
et le prix normalisé kg/L/UNIT, mais pas celui de chaque élément d'un
carton de plaques de 300 g ; la quantité totale du conditionnement doit
apparaître sous son libellé. L'Article et sa Référence M-002 ne sont pas
reparamétrés à cet effet.

Évolution ciblée :
- présentation de masse totale en kg, de volume total en L ou de
  quantité UNIT ; aucune masse inventée pour une donnée volumique ;
- poids net déclaré incohérent conservé comme information à vérifier,
  séparément de la quantité calculée ; ne pas masquer une anomalie ;
- prix par pièce calculé sans arrondi intermédiaire depuis le prix
  du colis et son nombre d'éléments lorsque le conditionnement explicite
  est complet ; nul si les prérequis ne sont pas réunis ;
- conservation des prix du colis et du prix normalisé, y compris lorsque
  le tarif possède un instantané historique de conditionnement ;
- affichage harmonisé dans le tableau Articles et le drawer Article ;
- tests ciblés backend des masses, volumes, prix pièce, cas incomplets
  et instantanés, ainsi que tests frontend de présentation.

Core v1.2.1 inchangé ; pas de migration ni nouveau stockage ;
une seule branche de livraison M-003.
**Aucun test local ou gate n'est revendiqué vert sur ce lot** :
l'utilisateur exécute les validations localement après pull.

## Densification du tableau Articles M-003 — popovers (2026-10-13)

Après retour QA utilisateur, les colonnes Conditionnement et Tarif
fournisseur HT ne doivent plus empiler plusieurs lignes dans la liste.
Seuls le libellé du conditionnement et le prix du colis restent visibles.
Les informations secondaires déjà projetées par le backend sont dans
deux popovers métier utilisant la primitive UI existante :
- `PackageSearch` : total massique, volumique ou UNIT et anomalie
  éventuelle du poids net déclaré (icône au ton `warning` si besoin) ;
- `Calculator` : prix par pièce et prix normalisé au kg/L/UNIT,
  uniquement si calculables ; aucune nouvelle règle économique.

Activation au survol sur desktop et au clic/toucher ou au clavier.
Les icônes n'apparaissent que si elles portent un complément exploitable.
Aucun composant partagé/Core, backend, modèle ou index n'est modifié.
Tests frontend mis à jour pour vérifier la compacité, les popovers,
les warnings et l'absence d'icône si aucune donnée secondaire.
Validations locales, lint, build, QA et gates encore à exécuter.

## QA M-003 — reprise après interruption et décision prix expiré (2026-10-14)

L'utilisateur valide explicitement :
- dernier tarif expiré visible sur l'Article, prix secondaires conservés ;
- recours au dernier tarif connu expiré dans la valorisation
  des Fiches techniques, avec alerte explicite et traçable ;
- correction historisée des dates de période par l'utilisateur ;
- barre Articles compacte sans labels Recherche/Statut, filtre
  Fournisseur recherché côté serveur + Statut + recherche Article.

Implémentation sur `feature/m003-catalog-management-and-import-ux`
sans upgrade Core ni nouveau modèle/index :
`supplierTariffSelection`, tarif expiré dans les listes,
résolveur de prix M-003 avec alerte, endpoint de correction des dates,
formulaire DatePicker, filtre Fournisseur Popover, avertissement dans
carte prix Dossier et icône d'avertissement sur prix unitaire
dans la composition FT M-004. Les contrôles de chevauchement import
s'appuient sur la même règle de dates civiles Europe/Paris.

Les tests sont préparés ; **aucune exécution locale, lint, build, E2E
ni Core Gate n'est attestée à ce stade**. L'utilisateur réalisera les
tests localement puis décidera de la PR et du merge. Pas de
modification silencieuse de main.

## Correctif ciblé QA locale M-003 — 2026-10-14

Retour utilisateur après le commit `d9ced965` :
- backend ciblé : 44 tests réussis sur 45, inspection CSV du nouveau
  test de correction de période en HTTP 400 ; le test contenait
  les caractères littéraux `\\n` au lieu d'un saut de ligne CSV ;
- frontend ciblé : 36 tests exécutés et réussis, mais suite drawer
  non collectée à cause d'une accolade fermante JSX manquante
  après le bandeau « Dernier prix connu — expiré ».

Corrections limitées à la chaîne de test et à la syntaxe JSX.
Pas d'évolution de règle économique, d'API, de données ou de Core.
Après correction : tests ciblés puis lint, build et gates globaux
à relancer par l'utilisateur ; aucune réussite non démontrée.

## Correction du filtre MongoDB de révision tarifaire — 2026-10-14

Résultat utilisateur au commit `319286ed` :
- suite backend `supplierArticleImport.http.test.js` : 15/16 verts ;
- le test `corrige une période expirée...` passe l'inspection CSV,
  l'import, le contrôle des permissions et du Workspace, mais échoue
  sur l'API de correction avec un HTTP 500 au lieu de 200.

Cause identifiée dans le code (à confirmer par le prochain test) :
`backend/config/db.js` active `mongoose.set('sanitizeFilter', true)` ;
le service de correction de période introduisait un filtre interne
`_id: { $ne: prior._id }` sans `mongoose.trusted`. Avec la
sanitisation, cet opérateur peut être requalifié et provoquer une
erreur de conversion au moment de la requête MongoDB.

Correction ciblée : déclarer ce `$ne` construit et contrôlé par le
service comme fiable via `mongoose.trusted({ $ne: prior._id })`.
La sanitisation globale est conservée. Le test HTTP existant est
renforcé pour vérifier également la création de l'événement d'audit
et son rattachement à la nouvelle révision. Aucun changement de
contrat, de schéma, de Core ou de migration. Tests locaux à rejouer
par l'utilisateur ; succès non revendiqué avant exécution.

## UX M-003 — drawer Article à onglets (2026-10-14)

Retour visuel utilisateur validé : ne plus empiler les blocs
d'informations Article / association / tarif dans le même drawer ;
réutiliser la navigation à onglets des autres drawers.

Lot frontend ciblé :
- `Infos Article` par défaut : référence, Fournisseur, marque,
  conditionnement, statut et modification autorisée ; désignation
  conservée dans le titre du drawer ;
- `Association` : Produit lié ou état « Non associé », action
  conditionnée par RBAC et statut, conséquences économiques accessibles
  via `InfoTooltip` près de l'action sans bandeau permanent ;
- `Tarif fournisseur` : prix principal et complémentaires, provenance,
  dates et avertissement d'expiration ; correction du prix et de la
  période selon les droits ; historique replié et hauteur bornée ;
- navigation réinitialisée à `Infos Article` lors de la réouverture,
  onglet Tarif entièrement absent sans permission de lecture.

Fichiers impactés : drawer, tests RTL, contrat M-003, conception et
synthèse de reprise. Aucun changement Core, backend, migrations ou
règles de valorisation. Les tests sont à exécuter par l'utilisateur
localement ; ne pas annoncer de gate verte sans résultat réel.

## Ajustement UX M-003 — actions dans la carte Tarif (2026-10-14)

Retour visuel : « Corriger le prix » et « Modifier la période »
figuraient sous la carte alors que les autres onglets plaçaient
leurs actions en haut à droite de la zone métier. Déplacement
des deux boutons dans l'en-tête de la carte « Prix fournisseur HT »,
avec alignement à droite et adaptation aux petites largeurs.
Le prix principal, les prix complémentaires, la provenance,
l'expiration et l'historique replié sont conservés.

La garde existante (permission de correction, liste privée
`PRICE_LIST`, Article actif) et les callbacks restent inchangés.
Test RTL renforcé sur la position des actions à l'intérieur de
l'en-tête de la carte et leur absence pour les prix Catalogue.
Aucun Core, backend, API ou modèle touché.
Tests, lint et build à effectuer localement par l'utilisateur.

Note de recette UI/UX (2026-10-23) : table Catégories compactée en menus « … », compteur `totalProductCount` distinct des produits actifs, suppression seulement si réellement vide et contrôlée au backend avec transaction / audit / HTTP 409, zone de lignes à défilement interne sous un en-tête sticky. Panneau de gouvernance : « Approuver » et « Annuler » pour fermer seulement l'examen. Attention : l'audit Core D-008 pièces jointes e-mail et l'ancienne branche M-001 restent différés. Les tests ciblés Windows, la QA et la gate restent à exécuter ; aucune PR ou fusion autorisée.


Complément M-002 du 2026-10-23 : pagination locale du tableau Catégories avec `DataPagination`, scroll interne inchangé ; ajout de la fusion manuelle source→cible avec cible active, transaction réaffectant les `CanonicalProduct` même archivés et supprimant la source avec audit `CATEGORY_MERGED`. Dialogue de confirmation, guards Zod/MANAGE, tests backend HTTP/intégration et tests frontend en attente d'exécution locale. Conserver D-008 Core et l'ancienne branche M-001 hors de ce lot, aucune PR ni merge avant accord. Point de vigilance : concurrence des créations Produit ciblant une source pendant sa fusion, à caractériser sous MongoDB rs0.

Finition UI/UX M-002 (2026-10-23) : nouveau hook métier partagé pour calculer la hauteur de table ; vues Référentiel, À contrôler et Catégories avec scrolling des lignes seulement, entêtes sticky et pagination extérieure. Création/renommage de catégories : recherche de noms exacts/proches serveur (GET suggestions) avec normalisation existante, propositions live, consultation/réutilisation dans le tableau et confirmation explicite des catégories réellement distinctes ; nouveaux garde-fous transactionnels backend par `reviewedCandidateIds`. Les anciennes notes marquant ce rapprochement « non implémenté » sont supersédées pour ce périmètre. Gate, tests Windows et QA visuelle encore à exécuter ; ne pas ouvrir de PR ni fusionner. D-008 Core et audit M-001 séparés.

Complément QA frontend du 2026-10-23 : Fiches techniques (ordre des menus Modifier / Prévisualiser / Optimiser / Supprimer) ; tableau des Fiches avec pagination et en-tête fixes, lignes défilantes ; tableaux de « Fournisseurs et prix » du Dossier sur le même modèle, sans pagination ajoutée. L'unique action des Références fournisseur « Retirer du Dossier » quitte le menu « … » pour un bouton texte + icône, rouge seulement au survol/focus. Aucun changement API, RBAC, tenancy ou Core ; les mutations et confirmations existantes restent inchangées. `useTableViewport` devient l'utilitaire UI réutilisé avec alias M-002 conservé. Tous les tests locaux, lint/build, gate et QA visuelle de ce lot sont à exécuter sous Windows, PR/merge interdits sans autorisation. D-008 pièces jointes Core et audit historique M-001 sont différés.

Complément Frontend UI/UX (2026-10-23) : la page Fournisseurs (onglets Fournisseurs, Articles, Catalogues) et la page Produits (Tous les produits, Favoris) ont maintenant une région défilante pour les seules lignes, un header sticky et le footer `DataPagination` hors scroll. Les recherches, filtres, droits et requêtes serveur paginées sont conservés ; le scroll revient en haut lors des changements de page/taille de page/onglet/filtre. Tests RTL préparés et à exécuter sur Windows ; gate et QA à confirmer. Des captures utilisateurs montrent aussi des erreurs de chargement API : ne pas les confondre avec la mise en page, diagnostic séparé si reproductibles. Aucune PR ni merge autorisés ; Core D-008 et audit M-001 demeurent séparés.
