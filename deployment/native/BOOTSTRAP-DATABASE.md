## PRE-BETA-003 — qualification cible OVH / Atlas avant première installation (2026-12-13)

PR #62 et #63 documentaires intégrées dans cet ordre : commits de fusion a78101207d26ae5550c13ebf36511eed1e05c649 et 1f70aa7615102db1e6f9db3ebefb099dc8c87a32. Code applicatif de référence qualifié PR #61 c6cf7de29bccfbeb343589a53b3614c0334a8729, Core v1.3.0 gelé et produit 0.1.0 inchangés. Le propriétaire valide le lot de qualification, pas encore l'écriture Atlas ni l'activation.

Preuves communiquées par le propriétaire le 13/12 : Ubuntu 24.04.4 LTS, noyau 6.8.0-155-generic après apt upgrade et reboot, SSH par clé (test négatif password refusé), UFW entrée deny/22-80-443, forwarding IPv4/IPv6 0, AppArmor actif, maintenance APT quotidienne, 0 service en échec au reboot. Node 24.24.0, npm 11.21.3 aux chemins /usr/bin, Caddy 2.6.2 masked/inactive, age 1.1.1, ClamAV 1.5.5, Freshclam enabled/active, bases actualisées, scan bénin 15,36 s code 0 ; notification NotifyClamd à confirmer corrigée, EICAR et scan compte système à qualifier. Dépôt transféré par git bundle au SHA PR #61 vérifié, layout et stage Linux déclarés conformes ; préflight natif OK. Aucun bundle publié ni service FichePilot démarré. MongoDB Database Tools différés avec accord jusqu'au chantier sauvegarde avant utilisateurs réels.

DNS A app.fichepilot.fr résout 159.173.154.57 depuis VPS ; IPv6 externe et HTTPS non qualifiés. Domaine actif selon capture Manager, création 13/12/2026, expiration affichée 13/12/2029. Boîte contact et alias notifications, expéditeur Brevo validés selon retour ; DNS d'authentification ajouté, statut domaine authentifié à confirmer. SMTP 465/TLS : premier EAUTH code 525 puis succès déclaré après autorisation IP VPS ; aucun mail applicatif envoyé à ce stade. Ne pas répéter le diagnostic sans motif.

Atlas Free gms-beta, base fichepilot_beta, hôte SRV gms-beta.a7vrhji.mongodb.net, compte gms_beta_app : accès /32 VPS déclaré actif ; ping, topologie, lecture transactionnelle réussis ; serveur 8.0.40-patch-1d3ae863dea, Mongoose 9.13.1 ; seul rôle readWrite@fichepilot_beta, zéro collection (base vierge). Aucun écrit. Les 62 collections et 252 index physiques de la preuve locale ne sont pas une preuve Atlas. Documentation MongoDB consultée 13/12 : [limites Free](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) (500 collections au total, 0,5 Go, 100 opérations/s, namespace 95 octets) et [restrictions commandes](https://www.mongodb.com/docs/atlas/unsupported-commands/). [Transactions 8.0](https://www.mongodb.com/docs/v8.0/core/transactions-production-consideration/) : durée par défaut inférieure à une minute. Le seed V9 effectue des lectures/écritures séquentielles dans une transaction (au moins 2 x (16 + 381 + 10 + 488) + 2 = 1792 commandes hors hooks/commit) ; la latence et le throttling Atlas peuvent provoquer un échec. Avant premier écrit, mesurer la latence de lecture sur cible et examiner la marge ; ne pas fractionner silencieusement le seed ni modifier la limite du serveur. Aucun upgrade payant décidé.

Le candidat de ce lot ouvre la garde code uniquement pour le couple hôte/compte exact, base fixe, TLS/options déjà contrôlées, série serveur 8.0 et rôle readWrite exclusif recontrôlés avant verrou. Inventaire de classification atlas-target-qualified-pending-bootstrap : autorisation technique conditionnelle de première tentative, pas preuve de succès. Modèles, seeds, corpus, verrou exclusif, absence de reset/rejeu, séparation Core/produit inchangés. Tests ciblés, qualification locale sans accès Atlas, gate du candidat exact et post-main requises, puis SHA approuvé, nouveau package et GO d'écriture distinct. Confirmer absence d'écrivains, hôte SRV indépendamment, secrets stdin protégés, compte non root ; contrôler marqueur complete, collections/index, volumes et gouvernance en lecture indépendante. En cas d'échec, préserver la base et le marqueur, aucun rejeu automatique. Aucun compte réel de pilote, aucune dépense ni GO bêta.

Restent ouverts : dates/factures VPS et renouvellements réels, Backup Standard effectif, MFA OVH/Zimbra, rotation mot de passe initial et sauvegarde clé admin à confirmer, sauvegarde indépendante DB/fichiers/DNS/messagerie et restauration, supervision, maintenance jobs et NodeSource, conformité et D-020 avant utilisateurs réels. Pas de clôture de dette par simple déclaration. Les sections antérieures sont historiques.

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

## Actualisation intégrité — 2026-12-06

La procédure demeure candidate, verrou Atlas non qualifié. Le comparateur de schéma exige des clés B-tree ordonnées (1/-1), le nom déclaré, unique/sparse/hidden, TTL et filtre partiel. L’absence et la valeur booléenne false sont équivalentes ; une collation simple explicite ou absente est admise. Un index avec prepareUnique actif, une collation non simple, un type de clé ou une option non supportés est refusé. Les métadonnées serveur v/ns et l’option historique background ne sont pas des contraintes. L’inventaire hors réseau et le runtime vérifient les définitions de schéma avant toute connexion de bootstrap ; le runtime vérifie ensuite les définitions réellement créées avant seeds. La comparaison stricte du filtre partiel est conservée. Toute nouvelle option sémantique hors contrat impose revue et tests dédiés.

Revue statique : les helpers mixtes M-002/M-003/M-004/M-006 s’appuient sur les index des modèles actuels, et les quatre index Application Global sont portés par les schémas correspondants. Ne pas exécuter leurs drops/backfills historiques. Les deux helpers opérationnels additifs restent distincts et inchangés. Les tests de contrat hors réseau doivent être rejoués, l’inventaire réel Mongoose reste à exécuter. Ne pas réinitialiser fichepilot_bootstrap_test ; aucune recette du nouveau runtime sur cette preuve ou sur Atlas autorisée. Une future recette réelle distincte doit être cadrée et approuvée. Le statut candidate-not-qualified et ATLAS_BOOTSTRAP_QUALIFIED=false sont maintenus.

---

# PRE-BETA-003 — initialisation MongoDB vierge

Date : 2026-11-28. Statut : classification candidate, **pas encore autorisée
pour Atlas**. Base du diagnostic : produit b3bfcb66b1b83f0d2488c627703a72ad60075c0d ; Core intégré v1.2.1.

## 1. Constat de code

Les 36 runners du manifeste ont été inspectés. Les helpers et seeds
déterminants ont été examinés ; la qualification exhaustive des invariants
et la comparaison effective des index restent à prouver sur une base vierge.
Le manifeste décrit les dépendances historiques, pas une recette d'installation.

- db.js désactive autoIndex en production. Il faut donc installer explicitement
  les contraintes de tous les modèles, y compris ceux sans runner historique
  (authentification, tokens, sessions, etc.).
- runAddSubscriptionKindMigration attend une collection existante et protège
  un index unique partiel déjà déclaré dans subscription.model.js.
- hardenOperationalIndexes ajoute 12 spécifications opérationnelles, dont
  plusieurs ne sont pas déclarées dans les modèles. Le helper
  addSubscriptionLifecycleIndexes ajoute ou vérifie trois index de jobs.
  Créer d'abord les collections/index de schéma, puis vérifier ces deux helpers.
- ensureM002CatalogIndexes comporte des suppressions d'index historiques et des
  mises à jour ; ensureM003SupplierCatalogIndexes comporte des suppressions
  d'anciens index. Ne pas utiliser ces runners comme installateurs génériques.
- seedPlans crée une seule baseline Free, active, publique, sans feature,
  avec limites members=1, storage_bytes=100 Mio, file_uploads_monthly=10,
  technical_sheets=10, exports mensuels=10 (clé du registre métier).
  Ce n'est pas une validation commerciale des offres de bêta.
- seedSuperAdmin crée le Fondateur et sa local AuthIdentity transactionnellement,
  après seedPlatformRoles ; les secrets de bootstrap doivent être éphémères.
- seedM003ReferenceGovernance sait créer directement le rôle global combiné
  business_reference_governor et son membership en l'absence du rôle M-002.
  Il n'est donc pas nécessaire de créer d'abord un membership M-002 historique.
- Les seeds M-002 référence V9 et M-003 prix indicatifs V3 nécessitent un acteur
  valide. V3 dépend des variantes du référentiel. Examiner leur corpus et
  provenance avant d'activer les prix de référence en bêta.
- Le runner M-006 default phase titles parcourt les workspaces existants.
  Il reste à prouver l'initialisation des phases lors du premier onboarding.

## 2. Inventaire machine-readable

`bootstrap-classification.json` couvre toutes les entrées historiques et
les sept seeds npm. `bootstrap-plan.mjs` refuse un manifeste ou un catalogue
de seeds désynchronisé. Aucun des deux n'exécute des scripts npm ou MongoDB.

### historical (7)

Reprise de documents historiques ; vérifier les invariants de création sur base vierge.

- subscription-kind
- subscription-term-type
- workspace-member-usage
- workspace-member-usage-reconcile
- file-storage-usage-reconcile
- m004-production-quantity
- m004-usage-reconcile

### additive-index (2)

Index opérationnels explicites : conserver les helpers additifs après création des collections et index de schéma.

- subscription-lifecycle-indexes
- operational-indexes

### schema-index (3)

Index portés par les schémas actuels ; comparer les spécifications et noms avant validation.

- application-global-authorization-indexes
- m001-indexes
- m004-workspace-business-settings

### role-backfill (12)

Permissions sur rôles déjà persistés ; vérifier la création des rôles système via le registre actuel et les parcours d’onboarding.

- subscription-read-permission
- audit-read-permission
- member-invite-permission
- file-read-permission
- file-delete-permission
- file-trash-permissions
- workspace-ownership-transfer-permission
- m004-export-permission
- m006-process-composition-permission
- m006-process-editor-permission
- m006-process-validate-permission
- m006-process-finalization-permissions

### plan-seed (4)

Le seedPlans actuel crée la baseline avec systemRole, features vides et limites M-004 ; ne pas rejouer le backfill sur un plan neuf.

- baseline-plan-system-role
- baseline-remove-file-upload
- m004-plan-limit
- m004-export-plan-limit

### mixed-index (6)

Installer les index actuels sans exécuter les transformations et backfills historiques ; vérifier tous les index attendus des helpers.

- m002-catalog
- m003-supplier-catalog
- m004-technical-sheets
- m004-ranges
- m006-process-library
- m006-process-sheets

### reference-seed (1)

Le runner mélange index, permissions, réconciliation et seed V3 ; le seed canonique seul est candidat après le référentiel V9 et le Fondateur.

- m003-indicative-pricing

### workspace-seed (1)

Le runner parcourt les workspaces existants ; aucun workspace au bootstrap. Vérifier la création des phases pour un nouveau workspace.

- m006-default-phase-titles

## 3. Ordre candidat pour la future répétition locale

1. Sélectionner une nouvelle base logique locale dédiée se terminant par
   _bootstrap_test sur rs0. Ne jamais utiliser la base dev, Vitest, E2E ou Atlas.
2. Inventorier tous les modèles et leurs contraintes, créer explicitement les
   collections et index (autoIndex=false, autoCreate=false) sans syncIndexes
   ni dropIndex. Comparer les index des helpers aux spécifications de schéma,
   compléter les index opérationnels additifs et vérifier les options
   d'unicité, TTL, partialFilterExpression et ordre des clés.
3. Installer seed:plans et seed:platform-roles ; bootstrap du Fondateur par
   seed:super-admin, avec adresse et mot de passe fictifs et SMTP isolé.
4. Installer la gouvernance combinée seed:m003-governance et le référentiel
   seed:m002-reference ; vérifier les counts, clés et version du corpus.
5. Après qualification du corpus V3, installer seed:m003-global-indicative-prices.
6. Tester un onboarding workspace, les rôles système, limites et métriques,
   les phases M-006, l'isolation tenancy, et les parcours produit.
7. Vérifier les index effectifs, les invariants et l'absence de doublons,
   puis établir la stratégie de reprise après échec partiel.

Ce plan n'est **pas** une suite de commandes à exécuter manuellement. Le
contrôleur d'initialisation sécurisé et la répétition locale sont à développer
après l'inventaire des modèles et la qualification des contraintes.
Pas de suppression automatique de base ni de rejouabilité globale présumée.

## 4. Passage Atlas

Nom de base proposé : fichepilot_beta, à confirmer. Après GO, autoriser
uniquement l'IP publique du VPS, exécuter le diagnostic MongoDB en lecture,
vérifier la cible exacte, les privilèges et l'absence de données. Ne pas
initialiser une base non vierge avec le futur bootstrap. Aucun seed, migration,
job ou import sur Atlas avant approbation et recette de la procédure locale.
Prévoir une revue des droits nécessaires à la création des index et des
transactions ; distinguer bootstrap et compte runtime si les droits le permettent.
Les sauvegardes sont exigées avant bêta réelle, pas de restauration implicite.

## 5. Sources canoniques

- docs/releases/migration-manifest.json et MIGRATION-POLICY.md
- backend/config/db.js et backend/modules/**/*.model.js
- backend/migrations/run*.js et helpers cités ci-dessus
- backend/seeds/seedPlans.js, seedPlatformRoles.js, seedSuperAdmin.js,
  seedM002Reference.js, seedM002ProductGovernance.js,
  seedM003ReferenceGovernance.js, seedM003GlobalIndicativePrices.js
- deployment/native/INSTALLATION.md

La preuve actuelle est une analyse de code et un inventaire. Aucun test réel
de bootstrap, de création d'index ou d'écriture MongoDB n'est revendiqué.


## 6. Inventaire hors connexion des modèles

`node deployment/native/model-inventory.mjs` importe les modèles de
`backend/modules/**/*.model.js` dans un processus dédié avec configuration
fictive issue du modèle .env.example, autoCreate et autoIndex désactivés.
Il ne connecte pas MongoDB et ne crée aucun index. Le rapport JSON contient
les collections, noms, clés et options déclarés par les schémas. Le périmètre
est celui de la convention *.model.js ; il faudra contrôler qu'aucun modèle
hors convention ni index exclusivement opérationnel n'est oublié. L'inventaire
ne remplace pas la comparaison effective des index de la base vierge.
Les deux tests unitaires vérifient la découverte et la conservation des
contraintes, sans nécessiter Mongoose ni connexion. L'exécution réelle
du rapport exige les dépendances npm installées, et reste à confirmer.

## 7. Contrat validé du premier déploiement (2026-11-28)

Un unique User Super administrateur / Fondateur, une identité locale, rôles et plan système, gouvernance M-003, référentiel V9 et prix globaux V3. Aucun workspace, abonnement, membre, dossier, fournisseur privé, fiche, fichier ou invitation historique. Les seuls documents supplémentaires admis sont ceux générés par les seeds eux-mêmes (audit, événements, verrous techniques). Pas d'import de la base dev. Les inscriptions directes seront bloquées côté Core avec PUBLIC_REGISTRATION_ENABLED=false ; parcours commerciaux sur invitation à qualifier avant bêta réelle.

Le script bootstrap-rehearsal.mjs est **exclusivement local**, cible littérale 127.0.0.1:27017/fichepilot_bootstrap_test, rs0 et connexion directe. Il refuse toute collection préexistante, même vide, installe un marqueur exclusif conservé après succès/échec, crée les collections/index et lance uniquement les six seeds candidats via leurs fonctions, jamais les anciens runners de reprise. SMTP local fictif ; mot de passe Fondateur aléatoire non affiché. Il vérifie les comptes, la gouvernance, les volumes V9/V3 et refuse tout document de modèle non autorisé. La comparaison des index couvre clés ordonnées, nom déclaré, unicité, sparse, TTL et filtre partiel ; autres options éventuelles et comparaison exhaustive des helpers restent à qualifier. Pas de reset, suppression, réexécution sur base non vierge ni chemin d'exécution Atlas. Les tests unitaires ne remplacent pas la recette réelle. Une erreur laisse la base dédiée en place pour diagnostic ; ne pas la supprimer sans accord. Le compte fictif de répétition ne permet pas encore une recette de connexion manuelle (mot de passe non conservé). Avant Atlas : qualification locale, tests d'onboarding avec identités fictives distinctes, contrôle d'accès privé de bout en bout, conception explicite de la reprise après échec et du bootstrap distant.

## 8. Inscription sur invitation — décision validée

Le propriétaire confirme l'absence d'inscription publique spontanée pendant la bêta. Un seul compte au bootstrap ; aucun client fictif de développement importé. Ce n'est ni un profil utilisateur, ni un nouveau rôle, ni une variante du produit. La configuration initiale fixe PUBLIC_REGISTRATION_ENABLED=false ; le préflight natif valide les deux valeurs booléennes explicites, car la politique d'exploitation peut évoluer sans rebuild. Le GO bêta doit cependant exiger false et vérifier la route publique et l'interface après intégration du Core.

**Prérequis D-020 après bootstrap :** le seed canonique crée le plan Free baseline public. Le service commercialInvitation.service.js exclut les plans baseline et publics. Le Fondateur doit donc configurer depuis l'administration une offre active, non publique et sans rôle système, gratuite sans trial ou avec trial sur une périodicité payante selon le contrat existant. Aucune offre bêta supplémentaire n'est seedée sans validation des capabilities, quotas et conditions commerciales. Le choix de l'offre et les invitations interviennent après recette du Fondateur et avant accueil des clients ; sauvegarde et restauration préalables à la bêta réelle. Aucune invitation d'équipe Platform pour un client.

Le corpus livré au commit de référence contient 16 catégories, 381 produits canoniques et 362 définitions de prix V3 (ready=true). Ce sont des volumes des fichiers JSON, pas des documents MongoDB déjà créés. Les tests locaux doivent établir les volumes effectivement importés. Les étapes restantes sont la répétition locale, la qualification des parcours D-020 et du contrôleur Atlas, puis le lot consolidé de tests et d'intégration Core.

## PRE-BETA-003 — première répétition MongoDB vierge validée (2026-11-28)

Preuve locale communiquée par le propriétaire : campagne de tests natifs déclarée conforme (résumé chiffré non transmis) ; mongosh sur rs0 [direct: primary], base fichepilot_bootstrap_test, marqueur unique status=complete, startedAt 2026-11-28T15:37:38.555Z, completedAt 2026-11-28T15:37:45.523Z (6,968 s). La tentative suivante a été refusée au contrôle de cible car la base contient déjà des collections ; aucune réinitialisation autorisée. Comptages communiqués : User=1, AuthIdentity=1, PlatformRole=5, PlatformTeamMember=1, ApplicationGlobalRole=1, ApplicationGlobalMember=1, Plan=1, ProductCategory=16, CanonicalProduct=381, ProductVariety=0, ProductCharacteristic=10, ProductVariant=488, IndicativePrice=362, Workspace=0, Subscription=0, TechnicalSheet=0, ProcessSheet=0. Les volumes V9 (y compris zéro variété) concordent exactement avec le corpus versionné au SHA 7fff5e763869872eb6461336afae62c392a25924. Le marqueur confirme que le contrôleur a franchi ses propres vérifications ; il ne remplace pas une inspection indépendante de tous les index. Aucune connexion Atlas, recette Linux, connexion Fondateur, onboarding ou gate globale démontrée. Conserver cette base comme preuve, sans reset. Prochain lot : contrôleur Atlas et contrôles de sécurité/reprise, recette d'onboarding après intégration Core ; pas de données locales copiées. Core intégré v1.2.1 inchangé.



## PRE-BETA-003 — contrôleur Atlas candidat (2026-11-28)

Le contrôleur `bootstrap-atlas.mjs` est distinct de la répétition locale et verrouillé par défaut (`ATLAS_BOOTSTRAP_QUALIFIED=false`), avant lecture des secrets ou import Mongoose. Il ne sera déverrouillé qu'après qualification du Core intégré, revue de sécurité et décision explicite. La même garde est appliquée dans le runtime partagé avant configuration/import Mongoose, et les cibles locale et Atlas sont revérifiées en interne ; aucun callback d'autorisation fourni par l'appelant. Le runtime partagé réutilise les six seeds, l'ordre existant et les invariants, avec vérification des identités Git des corpus V9/V3, des volumes exacts, du plan baseline et des permissions système. La preuve locale antérieure n'est pas modifiée ; aucun nouveau bootstrap n'a été exécuté.

Le futur opérateur doit confirmer indépendamment le nom DNS SRV exact affiché par Atlas (pas déduit de l'URI) et la base fichepilot_beta, arrêter toute API/job/autre écrivain, utiliser un compte Linux non root et un environnement nettoyé (env -i, PATH de confiance, sans NODE_OPTIONS ni .env dev). Les secrets sont un JSON temporaire protégé root 0600, transmis via stdin par redirection ouverte par root vers le processus non privilégié, jamais arguments, historique, logs, dépôt ou environnement permanent du service. Champs : uri, email, password, firstName, lastName. Le mot de passe est validé par le schéma canonique du seed. La configuration SMTP du processus reste fictive et locale ; pas d'envoi. Le modèle natif versionné (inclus dans le bundle) sert de base à la configuration isolée. Les droits réels Atlas, le cluster, l'identité du compte runtime et la révocation du compte temporaire restent à valider après GO. Aucune commande d'initialisation distante n'est autorisée ici.

Le verrou est un document à _id déterministe, inséré avec writeConcern majority dans une collection dédiée après vérification stricte de virginité. Un concurrent ne peut acquérir le même identifiant. Le verrou ne protège pas contre un écrivain externe non coopératif ; exclusivité opérationnelle obligatoire. Les étapes sont enregistrées avant leur exécution ; complete seulement après les invariants ; failed si possible, started si crash ou perte de connexion. Aucun reset, drop, reprise automatique, ni réexécution d'un seed sur une base non vierge. En cas d'échec : arrêter les écrivains, vérifier en lecture seule la cible, le marqueur, les collections, les index et les comptes ; préserver preuves et définir une procédure corrective revue, sans opération destructive sans accord. Un échec avant le verrou peut laisser la base vide ; vérifier avant tout nouvel essai. Un échec d'acquittement du verrou peut laisser un marqueur started ; ne pas retenter automatiquement.

Tests hors réseau : `node --test deployment/native/*.test.mjs`. Les simulations du verrou ne prouvent pas la concurrence réelle MongoDB ; prévoir une recette isolée si nécessaire, sans toucher à la preuve existante. La comparaison exhaustive des index opérationnels et de leurs options, le contrôle des modèles hors convention, les privilèges Atlas, la recette Linux et le parcours D-020 restent à qualifier. Le statut de la classification demeure candidate-not-qualified. Aucun changement Core, PR, release, achat ou accès Atlas dans ce lot.
