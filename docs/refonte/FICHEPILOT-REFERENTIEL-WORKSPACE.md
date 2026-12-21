# FichePilot — Cadrage et dossier de reprise de la refonte globale du référentiel métier

**Date :** 2026-12-20  
**Statut :** cadrage de référence issu des échanges avec le propriétaire ; intégration documentaire autorisée le 2026-12-20, implémentation non autorisée à ce stade.  
**Dépôt produit :** `greg44500/saas-fiches-techniques-gms`  
**Core intégré :** `greg44500/saas-core-api` v1.3.0, gelé.  
**Chemin canonique dans le dépôt :** `docs/refonte/FICHEPILOT-REFERENTIEL-WORKSPACE.md`  
**Point d'entrée agent :** `AGENTS.md` (nom exact du fichier à la racine du dépôt).  
**Périmètre principal :** M-002 et M-003 ; impacts à qualifier sur M-001, M-004, M-005, M-006, fonctionnalités transverses et déploiement.

> Ce document ne constitue pas un ordre de coder, de migrer des données ou de déployer. Il fixe les décisions métier déjà exprimées, formalise les propositions techniques et les arbitrages requis et fournit un cadre de reprise. Il ne remplace ni les contrats canoniques actuellement en vigueur ni les preuves d'exécution. En cas d'incohérence, ne pas appliquer aveuglément une instruction : analyser le code, la DB, les tests, les contrats et demander l'arbitrage du propriétaire.

## 0. Lecture et reprise obligatoires pour tout agent

Au démarrage d'une nouvelle conversation de travail :

1. Lire le point d'entrée de la base de connaissance du projet, puis le fichier racine `AGENTS.md` et le présent document.
2. Vérifier le dépôt distant réel, sa branche par défaut, le HEAD, l'état des PR et les conditions des gates. Vérifier aussi `core-origin.json` et la version produit réelle. Le présent SHA est un point de référence historique, non un SHA à imposer à la reprise.
3. Lire `docs/REPRISE-CURRENT.md`, `docs/ROADMAP.md`, `docs/DEBT.md`, `docs/PRODUCT-SCOPE.md`, le glossaire et le modèle de domaine. Lire les contrats M-002/M-003 et les contrats des modules dépendants. Les documents anciens peuvent contenir des décisions supersédées : identifier les avenants, les contradictions et le code effectif.
4. Identifier les éventuels travaux en cours et l'état de la production. Ne pas supposer que la branche main ou les données Atlas sont dans l'état décrit au 20 décembre.
5. Présenter un état factuel du dépôt, un inventaire des impacts, des divergences et des décisions ouvertes. Proposer le lot cohérent suivant et obtenir sa validation avant d'écrire du code.
6. Maintenir une distinction explicite entre décision validée, recommandation non arbitrée, preuve d'exécution et dette. Ne jamais annoncer une gate ou un test vert sans résultat réel du SHA concerné.
7. Travailler exclusivement dans le produit métier. Le Core de référence demeure en lecture seule. En cas de besoin générique non couvert par les points d'extension, arrêter et soumettre le point au propriétaire ; aucune modification silencieuse du Core ni duplication d'une primitive.
8. Ne pas modifier le déploiement OVH, la base Atlas, les secrets ou les données des bêta-testeurs pour faciliter le développement. Les opérations de production feront l'objet d'un GO distinct.

Ordre d'autorité : code réel et contraintes DB, tests réellement exécutés, contrats fonctionnels validés, contrats Core de la version intégrée, architecture/sécurité/guidelines, dette active, documentation opérationnelle, synthèses de reprise. Si une décision cible validée contredit le code actuel, il s'agit d'une évolution à cadrer et tester, pas d'une autorisation à effacer les comportements actuels.

### 0.1. Raccordement proposé à AGENTS.md

Le lot documentaire du 2026-12-20 raccorde ce document à `AGENTS.md` par un bloc court, sans dupliquer l'intégralité du cadrage :

```markdown
### Refonte structurante du référentiel métier FichePilot

Avant toute intervention liée au référentiel Produits, aux Fournisseurs,
aux Articles, aux Prix ou aux impacts M-001/M-004/M-005/M-006 de cette refonte,
lire le document de référence :
[Refonte référentiel Workspace](docs/refonte/FICHEPILOT-REFERENTIEL-WORKSPACE.md).

Vérifier ensuite le HEAD réel, les contrats canoniques et les preuves de
qualification. Ne coder aucun point non arbitré ; Core gelé en lecture seule.
Respecter le plan de migration, les critères d'acceptation et les GO séparés
pour développement, intégration et déploiement. Préserver la bêta existante.
Mettre à jour REPRISE-CURRENT et ROADMAP à chaque clôture de lot cohérent.
```

Ne pas installer ce bloc si le document cible n'est pas présent ; adapter son lien à la destination réellement retenue. Ne pas remplacer AGENTS.md. L'ajout futur de ce bloc et du document devra respecter la discipline Git du dépôt.

## 1. État de référence vérifié au 20 décembre 2026

| Élément | Information |
|---|---|
| Dépôt produit | [saas-fiches-techniques-gms](https://github.com/greg44500/saas-fiches-techniques-gms) |
| Branche main vérifiée | `824de0bc4d31f5da0e57f889dad4dfde36998194` |
| Dernière fusion constatée | PR #64 — qualification cible Atlas et autorisation contrôlée du premier bootstrap, 2026-12-13 |
| Gate post-main vérifiée | [Core Gate 49139885959](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49139885959), succès, incluant la gate canonique, le parcours privé D-020 et les audits high/critical |
| Core intégré | v1.3.0, commit `f5c465c37524148add68d5e6c15f8c9b237c254f`, selon `core-origin.json` consulté au SHA ci-dessus |
| Version produit de référence historique | 0.1.0, selon la documentation de reprise ; à recontrôler dans `product-release.json` |
| Stack existante | React + Vite + JavaScript, Tailwind CSS et shadcn/ui, Redux Toolkit et RTK Query ; Node.js/Express, MongoDB/Mongoose, Zod ; Vitest, React Testing Library, Supertest, Playwright |
| Bêta | Déploiement OVHcloud et initialisation Atlas rapportés réussis par le propriétaire ; invitations de bêta privée déjà envoyées. Ne pas présumer que les données de travail peuvent être supprimées. |
| Cible production rapportée | VPS OVHcloud, Ubuntu 24.04 LTS ; domaine fichepilot.fr, application app.fichepilot.fr ; base Atlas `fichepilot_beta`. Vérifier l'état réel et les sauvegardes avant tout chantier d'exploitation. |
| Développement local | MongoDB rs0 existant sur 127.0.0.1:27017 ; base logique de développement distincte, E2E sur base dédiée terminant par `_e2e_test`. Vérifier les URI sans divulguer les secrets. |

L'audit initial du 20 décembre a identifié 44 fichiers backend dans `productCatalog`, 40 dans `supplierCatalog`, 75 fichiers frontend hors tests pour Produits/Fournisseurs/Gestion des référentiels, et 89 fichiers de tests directement associés à ces répertoires (inventaire de l'arbre Git, pas nombre de fichiers à modifier ni couverture de tous les tests). Les fichiers transverses, scripts, migrations, tests E2E, documentation et modules dépendants s'ajoutent à ce périmètre.

La qualification locale historique a recensé 61 modèles, 176 définitions d'index de schéma, 62 collections physiques incluant la collection de marqueur, 381 produits, 488 variantes et 362 prix repères globaux. Le propriétaire a ensuite rapporté une initialisation Atlas réussie et un marqueur `complete`. Ces chiffres décrivent le bootstrap initial, PAS la base de production au moment de la future migration.

Aucun nouvel accès à Atlas, test local, code, PR, merge ou déploiement n'a été exécuté dans le cadre de ce cadrage. La gate verte de main ne qualifie pas la future refonte.

## 2. Motivation, objectif et frontières

### 2.1. Problème métier

L'utilisateur ne souhaite plus devoir comprendre et manipuler la hiérarchie complexe Produit canonique -> Référence Produit -> Article fournisseur -> Prix. La distinction entre un produit parent et des références produit, entre contributions provisoires et produits approuvés globalement, et les nombreuses interfaces de gouvernance imposent des choix qui ne correspondent pas au besoin de création et de valorisation d'ingrédients.

Une tomate ronde, une tomate Noire de Crimée et une tomate concassée ne sont pas des déclinaisons à administrer sous un produit parent commun : elles sont des produits différents, ayant potentiellement des caractéristiques, fournisseurs, rendements, coûts et usages culinaires différents.

Le propriétaire veut qu'un Workspace conserve son propre référentiel, créé et géré par lui, sans dépendance de la qualité, de la disponibilité ou des décisions d'un référentiel métier global. La simplification de l'UX ne doit pas appauvrir les fonctionnalités économiques existantes.

### 2.2. Objectif cible

- Référentiel privé par Workspace, sans publication automatique au niveau plateforme.
- Identité Produit autonome, créée et directement utilisable comme ingrédient ou selon le type métier de produit dans une fiche technique.
- Un seul Produit pour une même identité au sein d'un Workspace ; plusieurs fournisseurs, articles, conditionnements et tarifs pour ce même produit.
- Création et enrichissement progressifs dans une interface unifiée centrée sur le Produit.
- Conservation de la richesse des règles de calcul, de l'historisation, de la confidentialité, des prix propres aux Dossiers et des fonctionnalités métier déjà développées.
- Anticipation des Workspaces à forts volumes, des imports importants, de la concurrence et de la scalabilité.
- Refonte du produit uniquement ; aucun changement de fondation SaaS générique ni remise en cause du gel du Core.

### 2.3. Hors périmètre par défaut

Pas de refonte des mécanismes d'authentification, des comptes, du lifecycle des abonnements, du moteur générique des plans, du système de fichiers Core, du moteur générique RBAC ou du déploiement pour leur seul bénéfice. Pas d'OCR, intégration fournisseur automatique, refonte des algorithmes de marge, nouvelle monétisation, marketplace de référentiels, partage inter-Workspaces, ou refonte de M-006 indépendante de l'impact nécessaire. Il est possible de cadrer ces sujets ultérieurement, mais ne pas les mêler à cette livraison.

Une refonte visuelle globale de toute l'application n'est pas implicitement autorisée : ne modifier que les parcours et composants concernés, dans le respect des conventions UI/UX existantes.

### 2.4. Exigence de conservation fonctionnelle, sécurité et qualité (décision du propriétaire, 2026-12-21)

**Principe obligatoire : la refonte est une évolution du produit livré, pas une reconstruction au rabais.** Conserver autant que possible l'ensemble des fonctionnalités et la richesse métier déjà développées, y compris les fonctions moins visibles, les cas limites, les droits et les comportements des modules qui ne sont pas directement remaniés. Simplifier le parcours et le modèle cible n'autorise ni suppression par facilité, ni régression, ni contournement de sécurité. En revanche, ne pas maintenir artificiellement une primitive de gouvernance globale incompatible avec la cible : distinguer le besoin métier à préserver de son mécanisme de réalisation actuel.

#### Inventaire et matrice de conservation obligatoires avant implémentation

En P0, établir une matrice exhaustive, fondée sur le HEAD réel (code, API, schémas/index, contrats, UI, permissions, capabilities/quotas, tests et parcours observables), à confronter à la couverture historique dans [PRE-BETA-002 — couverture qualité métier](../audits/PRE-BETA-002-QUALITY-COVERAGE.md). Cette dernière constitue une référence historique à actualiser, pas la preuve de couverture au HEAD futur. Examiner aussi les fonctionnalités indirectes et leurs dépendances : M-001 à M-006, D-020, lifecycle, imports, exports, favoris, recherches, archivage/corbeilles, historique, audit, accessibilité, aide, plans et permissions. Ne pas limiter l'inventaire au catalogue ou aux écrans visibles.

Pour chaque fonctionnalité ou invariant, consigner :

| Champ de la matrice | Contenu attendu |
|---|---|
| Identifiant et besoin métier | Fonction existante, acteurs, cas d'usage, variantes et cas limites, contrat de référence. |
| Preuve de l'existant | Code/API/écran et tests associés au SHA, état réellement observé, limites ou dette connue. |
| Dépendances et risques | Modèles, index, liens et données, consommateurs, RBAC/capabilities/quotas, contexte Workspace/Dossier, migration et sécurité. |
| Décision cible | Conserver à l'identique ; adapter en préservant le résultat métier ; remplacer par une solution équivalente ou meilleure démontrable ; retirer uniquement avec justification et validation explicite du propriétaire (dont suppressions déjà voulues de la hiérarchie et de la gouvernance globale). |
| Justification et validation | Pourquoi ce choix, bénéfice, risque, alternatives rejetées, impact utilisateur, historique/compatibilité et décision propriétaire lorsque nécessaire. Ne pas déclarer une fonction équivalente sans preuve. |
| Qualification | Scénarios normaux, négatifs, concurrence, droits, isolation, reprise, tests de non-régression et critères de recette ; résultats effectifs et SHA. |

Un écart non arbitré bloque l'implémentation correspondante ; une suppression non approuvée ou une régression critique bloque la livraison. Le propriétaire valide la matrice cible avant P2/P3 et les écarts éventuels avant intégration. Réexaminer la matrice à chaque lot cohérent. Un composant devenu inutile peut être retiré après preuve de couverture du besoin ou décision explicite de fin de fonctionnalité ; ne pas assimiler conservation fonctionnelle à maintien de tout le code historique.

#### Exigence d'ingénierie et preuve de qualité

- Analyser les chaînes complètes, y compris les interactions entre modules et les parcours réels. Préférer les composants, services et primitives éprouvés lorsque adaptés ; refactoriser par responsabilité, supprimer les duplications et traiter la complexité réellement identifiée. Pas de raccourcis, dépendances inutiles, fichier monolithique ou nouvelle architecture sans justification. Comparer les solutions objectivement (simplicité, robustesse, intégrité, coût de maintenance, performance, évolutivité, risques et compatibilité).
- Définir les invariants de référence et les résultats métier attendus avant les modifications ; établir la couverture de non-régression, comparer à données et contextes équivalents, notamment prix, rendement, unités, calculs, validations historiques, exports et optimisation. Les changements intentionnels validés sont distingués des régressions. Adapter et compléter les tests existants sans affaiblir leurs assertions de sécurité ou de comportement.
- Faire une analyse de risques sécurité et de confidentialité (frontières de confiance, menaces, données, permissions, entrées et sorties, transactions et dépendances). Contrôler systématiquement la sécurité des API, l'isolation tenant/Dossier, les accès directs, les refus, les imports, l'audit, les secrets et la rétention. Tester des scénarios adversariaux et la concurrence ; aucune protection ne doit être levée pour faciliter le code ou les tests. Un défaut de sécurité critique ou un risque résiduel matériel non arbitré bloque la livraison.
- Vérifier qualité UX (parcours simples, cohérents, accessibles, responsive, états vides/erreurs et reprise), cohérence des données, robustesse opérationnelle (sauvegarde, migration, restauration, supervision, erreurs) et performance/scalabilité avec volumes et charges représentatifs. Définir des seuils vérifiables avec le propriétaire ; ne pas se contenter d'une gate verte sur des fixtures réduites.
- En P6, établir un dossier de preuve : matrice de conservation complétée, revue de code et sécurité, résultats locaux et GitHub liés au SHA exact, tests d'intégration et E2E, recette humaine, résultats d'intégrité/migration/restauration, audits des dépendances et mesures de charge ; écarts et dettes résiduelles explicitement acceptés. Une gate verte est nécessaire mais ne suffit pas à démontrer à elle seule la qualité du produit ou l'absence de vulnérabilité. Ne pas annoncer une garantie absolue de sécurité ; exiger les preuves adaptées et un GO sur le risque résiduel.

Préserver les contraintes existantes de Core gelé, architecture métier modulaire, qualification locale par le propriétaire, une PR par lot cohérent, déploiement distinct et protection de la bêta.

## 3. Registre des décisions et des arbitrages

Les statuts suivants évitent de présenter une recommandation comme déjà validée :
- **D — direction explicitement exprimée/confirmée :** invariant métier cible.
- **R — recommandation :** proposition argumentée, à valider avant code lorsqu'elle constitue une nouvelle règle.
- **A — à arbitrer :** ne pas implémenter par hypothèse.

| ID | Statut | Décision / question | Conséquence |
|---|---|---|---|
| D-01 | D | Chaque Workspace possède son référentiel indépendant de produits, créé et géré sous la responsabilité du propriétaire ; délégation éventuelle à arbitrer (A-01) ; abandon du référentiel Produit global dans la cible. | Ownership métier Workspace explicite ; pas de publication globale. |
| D-02 | D | Supprimer le concept utilisateur de Produit canonique parent et de Référence Produit intermédiaire ; chaque produit est une identité autonome. | Un seul niveau Produit utilisable dans les fiches ; pas de parent obligatoire ni de workflow de contribution. |
| D-03 | D | Tomate ronde, Tomate Noire de Crimée et Tomate concassée sont des produits différents. | La variété et la transformation peuvent caractériser des identités distinctes sans sous-produit. |
| D-04 | D | Il ne peut pas exister deux produits « Tomate Noire de Crimée » dans un Workspace ; plusieurs fournisseurs ou prix restent possibles. | Unicité par Workspace, et non par fournisseur/prix/conditionnement. |
| D-05 | D | Reconcevoir le parcours de création du Produit, d'attribution des prix, des fournisseurs et des caractéristiques existantes. | UX centrée Produit, conserver les fonctionnalités réellement utiles. |
| D-06 | D | Préserver le cloisonnement des prix négociés/facturés et du contexte économique propre à chaque Dossier, y compris les copies entre Dossiers. | Un prix spécifique d'un autre Dossier ne peut jamais servir de fallback. |
| D-07 | D | Le Core v1.3.0 reste gelé ; chantier produit uniquement. | Utiliser les points d'extension du Core. |
| D-08 | D | Préserver la bêta existante ; ne modifier ni code déployé ni données en cours d'utilisation avant GO spécifique. | Branche isolée, migration et déploiement préparés séparément. |
| D-09 | D | Privilégier des lots cohérents, robustes et testés plutôt que plusieurs mini-PR/corrections. L'utilisateur teste localement selon consignes détaillées. | Qualification par risque, gates réelles et discipline Git. |
| R-01 | R | Catégories, valeurs de variétés et caractéristiques administrables exclusivement au Workspace ; constantes techniques communes maintenues. | Éviter la gouvernance partagée ; distinguer enum technique et donnée métier. |
| R-02 | R | Fournisseurs, Articles, Catalogues et Tarifs entièrement privés au Workspace ; nouveau calcul sans Prix repère global. | Confirmer explicitement que « suppression du référentiel global » englobe M-003 également. |
| R-03 | R | Nouveau Workspace avec référentiel vide ; permettre initialisation par saisie ou import volontaire. | Onboarding et imports professionnels ; pas de corpus injecté automatiquement. |
| R-04 | R | Migration des Workspaces existants : reprendre uniquement les produits et autres données nécessaires aux usages réels, pas copier tout le catalogue global partout. | Audit des dépendances et des données, mapping et vérification. |
| R-05 | R | Faire évoluer ProductVariant comme point de départ technique du Produit plutôt que tout reconstruire ; choix physique à comparer objectivement. | Réutilisation des liens si sûre ; pas de renommage massif précipité ni d'exposition historique du terme. |
| R-06 | R | Autoriser création d'un produit sans fournisseur ni prix, et enrichissement ultérieur. | Brouillon de fiche possible ; coût indisponible explicite, invariants de validation à préserver. |
| R-07 | R | Conservation des favoris comme confort de navigation, indépendants de l'existence et de la visibilité des produits. | Reconsidérer la table WorkspaceProduct selon usage réel. |
| R-08 | R | Ajout manuel d'un tarif fournisseur initial et ultérieur ; service économique existant réutilisé. | Contrat de provenance, historique et dates à définir. |
| R-09 | R | Détection des doublons exacts normalisés bloquante, rapprochements proches non bloquants avec confirmation explicite ; correction/fusion locale sous contrôles. | Définir les règles sur les alias, archives, collisions concurrentes. |
| A-01 | A | Le propriétaire est-il le seul à pouvoir administrer le référentiel, ou peut-il déléguer des permissions aux membres ? | Recommandation : RBAC de Workspace existant et droits explicites ; ne pas coder cette délégation avant arbitrage. |
| A-02 | A | Signification exacte de l'identité unique : nom normalisé, type de produit, alias, changement de nom, réactivation de l'archivé, éventuelles homonymies réellement distinctes. | Le nom exact de l'exemple D-04 est acquis ; la politique complète d'identité doit être validée. |
| A-03 | A | Liste, typage, cardinalité, visibilité et caractère obligatoire des caractéristiques ; terminologie Produit / Article / Fournisseur / Tarif. | Auditer les champs réellement développés (section 6). |
| A-04 | A | Onboarding vide strict vs modèle facultatif importable par l'utilisateur ; politique de reprise de chaque bêta-testeur. | Ne pas réintroduire un référentiel global actif sous un autre nom. |
| A-05 | A | Ergonomie finale : écran unifié, drawer, plusieurs étapes facultatives, ajout rapide depuis les Fiches, import et création à la volée ; états intermédiaires. | Maquette et parcours validés avant implémentation. |
| A-06 | A | Politique d'archivage, suppression, fusion, modification des unités et des caractéristiques déjà utilisées ; conservation des traces historiques. | Ne pas supprimer un produit ou réécrire un historique de façon destructive. |
| A-07 | A | Nouveau tarif manuel : origine, droits, révision, recouvrement des périodes, mode de validité par défaut, politique de prix expirés. | Réutiliser les règles existantes lorsqu'elles restent applicables, pas de régression silencieuse. |
| A-08 | A | Capabilities et quotas commerciaux actuels à conserver, renommer, migrer ou supprimer ; éventuels quotas de référentiel à ajouter s'ils sont justifiés. | Ne pas changer les offres ou les droits abonnés implicitement. |
| A-09 | A | Politique pour un produit sans prix exploitable ou plusieurs Articles candidats ; comportement composition, validation, optimisation, export. | Préserver les règles de coûts existantes, rendre le manque explicite. |
| A-10 | A | Physical DB migration, maintien de collection/nom code ou nouveau modèle, stratégie de transition/compatibilité et de retour arrière, fenêtre de maintenance, objectifs RPO/RTO. | Analyse réelle et preuve de répétition sur clone isolé, GO séparés. |
| A-11 | A | Version produit cible, branche définitive, calendrier et éventuelles évolutions de la roadmap. | Ne pas incrémenter une version ou ouvrir une PR à partir de ce document seul. |
| A-12 | A | Objectifs quantifiés de charge, volumes représentatifs, SLO et budgets ressources adaptés à la cible Atlas/VPS. | Définir lors du cadrage technique et mesurer, ne pas inventer de performance. |

Toute décision nouvelle devra être transcrite dans les contrats canoniques et, si nécessaire, dans le tableau de suivi ci-dessus. Ne pas revenir sur les décisions D sans réouverture explicite par le propriétaire.

## 4. Modèle métier cible (conceptuel, pas encore schéma Mongoose)

### 4.1. Structures et responsabilités

```text
Workspace (frontière de tenancy)
  ├─ Catégories / dimensions métier locales
  ├─ Produit autonome (identité unique)
  │    ├─ caractéristiques, unité, rendement, état, type de produit
  │    ├─ favoris éventuels (non constitutifs de l'identité)
  │    ├─ prix indicatif Workspace, historisé selon contrat
  │    └─ Articles fournisseurs (0..n)
  │          ├─ Fournisseur (1)
  │          ├─ référence commerciale, marque, conditionnement
  │          └─ tarifs fournisseur (0..n, historique)
  ├─ Fournisseurs privés (0..n)
  ├─ Catalogues / imports privés (selon arbitrage M-003)
  └─ Dossiers (0..n)
       ├─ références/Articles utilisés dans ce Dossier
       ├─ prix indicatifs Dossier
       ├─ prix négociés et facturés + historique
       ├─ fiches techniques (brouillons et validations immuables)
       └─ fiches process / optimisation / exports
```

**Produit** : identité fonctionnelle d'un ingrédient, consommable ou autre type métier déjà défini par les contrats ; ne pas confondre avec un Article de fournisseur. Pas de relation parent/variante obligatoire. Il peut exister avec zéro ou plusieurs articles, sous réserve de R-06.

**Article fournisseur** : présentation commerciale d'un Produit auprès d'un Fournisseur précis ; un fournisseur peut avoir plusieurs Articles individuels pour un même Produit, par exemple un colis de 5 kg et un colis de 10 kg avec des références commerciales distinctes. L'Article a son propre cycle de vie, conditionnement, source, prix et historique. Vérifier le contrat existant sur la référence absente, l'import, la réassociation et le moment où un Article peut rester non associé ; ne pas interdire une fonctionnalité existante sans arbitrage.

**Tarif fournisseur** : prix de l'Article pour une période et une base monétaire déterminées. Distinguer correction d'erreur, nouvelle période, remplacement, provenance et prix expiré. Ne jamais écraser silencieusement le prix historique.

**Dossier** : contexte économique et opérationnel d'un magasin ou de l'activité ; ne devient pas propriétaire du référentiel partagé par le Workspace. Ne jamais partager implicitement ses données financières locales avec un autre Dossier.

**Prix applicable** : résultat du résolveur côté backend, pas une propriété stable de Produit, ni un nombre calculé librement côté frontend.

### 4.2. Exemple métier de référence

Dans le Workspace A :
- Produit A1 : Tomate ronde, unité kg.
- Produit A2 : Tomate Noire de Crimée, unité kg.
- Produit A3 : Tomate concassée, unité kg.
- Produit A2 : Fournisseur ABC, article réf. A-001, colis 5 kg, tarif fictif 16,000 € HT (soit 3,200 €/kg) ; même fournisseur, article A-002, colis 10 kg, tarif fictif 29,000 € HT (2,900 €/kg) ; fournisseur DEF, article B-001, colis 6 kg, tarif fictif 17,700 € HT (2,950 €/kg).
- On peut rattacher un prix négocié spécifique à l'article A-001 dans le Dossier Nantes sans modifier le tarif fournisseur de base ou le prix négocié du Dossier Saint-Nazaire.
- Si l'on crée à nouveau « Tomate Noire de Crimée » dans A avec un nouveau fournisseur, on retrouve A2 et on associe l'Article ; on ne crée pas A4.
- Le Workspace B peut avoir son propre produit « Tomate Noire de Crimée », avec un identifiant indépendant et des données commerciales différentes ; aucun accès, rapprochement global ou fuite de prix de A.

Les montants ci-dessus sont fictifs, illustrent le modèle et ne doivent jamais être traités comme données à seeder.

### 4.3. Unicité et contrôle d'intégrité

- D-04 vaut quelles que soient les données de fournisseur, de prix ou de conditionnement.
- L'unicité doit être garantie côté DB et service, et pas seulement par un contrôle du formulaire : index tenant-scoped et traitements des conflits atomiques, suite de tests de créations simultanées.
- La politique de normalisation et de similarité de M-002 peut servir de base. Vérifier les règles de casse, accents, espaces, variantes lexicales, alias, catégories, statut actif/archivé et les cas limites ; valider A-02/R-09. Un rapprochement lexical ne constitue pas une preuve que deux produits sont identiques.
- L'identité ne doit jamais dépendre de l'identifiant de Fournisseur, de l'Article, de son prix ou du Dossier. Le même nom ne doit pas être dupliqué simplement pour créer un autre conditionnement.
- Tout lien Produit/Article/Fournisseur/Catégorie/Dimension/Import/Prix/Fiche doit être vérifié dans le périmètre Workspace et, quand nécessaire, Dossier. L'existence d'un ObjectId ou d'un document ne prouve pas l'autorisation de l'utiliser.
- Ne pas utiliser `createdBy` comme clé de tenancy. Le champ `workspace` représente l'ownership ; les champs acteur restent historiques/audit. L'ownership doit rester stable lors d'un transfert de propriété du Workspace.
- Une suppression ou fusion ne doit ni casser des références vivantes ni altérer un snapshot historique. Contrôler usages actifs, archivés, brouillons, validations, Articles, tarifications, exports et fiches process avant mutation.
- Ne pas substituer un archivage par une suppression physique ou une fusion automatique sans contrat validé.

## 5. Audit d'impact du code et choix techniques

### 5.1. M-002 — Produits : impact très important

État actuel vérifié : `CanonicalProduct` contient l'identité globale, les alias et la catégorie ; `ProductVariant` porte une identité de référence et des dimensions/paramètres métier, avec rattachement au produit canonique ; `WorkspaceProduct` matérialise un lien Workspace -> variante, notamment le favori. Les index d'unicité et les filtres prennent en compte la gouvernance APPROVED/PROVISIONAL ; `contributedFromWorkspace` ne représente pas un ownership durable.

Répertoires à examiner : `backend/modules/productCatalog/`, `backend/tests/modules/productCatalog/`, `frontend/src/features/products/`.

| Code actuel (exemples avérés dans l'arbre du dépôt) | Travail à qualifier |
|---|---|
| `canonicalProduct.model.js` | Récupération des champs utiles, transformation ou retrait de l'entité parent. |
| `productVariant.model.js` | Support possible de l'entité Produit autonome ; ajouter ownership et index appropriés ; conserver caractéristiques, unité et rendement. |
| `productCategory.model.js` | Portée Workspace et unicité tenant-scoped si R-01 validée. |
| `productVariety.model.js`, `productCharacteristic.model.js` | Modèle descriptif local sans parent obligatoire ni gouvernance globale ; arbitrer simples valeurs structurées vs référentiels de dimensions. |
| `workspaceProduct.model.js` | Décider conservation de favoris uniquement, migration ou suppression du lien obligatoire ; pas de rupture des usages. |
| `productCatalog.service.js`, `productCatalogSearch.js`, `productCatalogDedup.service.js`, `productCatalog.validation.js`, serializers/routes/controllers | Création directe, lecture, modification, recherche, déduplication et pagination tenant-scoped ; supprimer tout élargissement de visibilité. |
| `productReferenceContribution.service.js`, `productReferenceResolution.service.js`, `productReferenceGovernance.service.js`, `productReferenceReview*.service.js`, `referenceContribution.model.js` | Cartographier puis désactiver les workflows globaux pour les nouvelles données ; conserver les traces requises des anciennes données. |
| `productVariantMerge.service.js`, `productReferenceDimension.service.js`, `productCatalogGovernance.service.js` | Réutiliser règles de contrôle, archive, fusion et migration des dépendances, mais isoler au Workspace ; ne pas transférer la gouvernance globale telle quelle. |
| `productCatalogGlobal.routes.js`, permissions globales, registry, `product-reference-api.js` | Retrait cohérent des routes globales métier, accès et UI après migration ; garder la primitive générique du Core. |
| `productCatalogImport.service.js`, sessions d'import, parser, upload et validations | Import local inspection -> mapping -> preview -> commit, protections fichiers, quotas et déduplication. Pas de contribution globale. |
| `productReferenceEvent.model.js`, services d'événements et aide | Audit local, historique et aide révisés ; conservation des événements existants selon contrat. |

Le retrait de la gouvernance ne signifie pas retrait de l'intégrité, de l'audit, de l'archivage ou des contrôles de changement d'unité. Identifier quels services peuvent être refactorisés, retirés, remplacés ou maintenus transitoirement ; ne pas multiplier les abstractions ni conserver indéfiniment deux modèles métier.

### 5.2. Options de persistance à comparer, sans décision prématurée

- **Option 1 (à étudier en priorité) :** faire évoluer l'actuel ProductVariant pour devenir techniquement un Produit tenant-scoped ; récupérer les données utiles du parent ; réutiliser contrats d'association internes tant que cela facilite une migration sûre. Faire converger les termes publics et l'UI vers Produit. Ne pas conserver une hiérarchie parent/variante obligatoire.
- **Option 2 :** nouveau modèle Produit, migration explicite de tous les pointeurs et adaptation des contrats. Potentiellement plus lisible à long terme, mais davantage d'associations à remapper et de preuves à fournir.
- **Option à rejeter dans la cible :** garder le parent canonique global et seulement masquer le niveau dans l'UI. Cela ne répond pas à D-01/D-02.

Comparer stabilité des identifiants, intégrité référentielle, complexité de transition, contraintes Mongoose et index, coût de refactoring, compatibilité des snapshots, rétention et suppression, risques de régression et performance. Même en conservant la collection technique existante, une ancienne référence globale utilisée par deux Workspaces ne peut pas devenir un seul document privé partagé. Il faut un mapping par Workspace et, le cas échéant, créer des identifiants privés distincts.

La règle n'est pas « tout renommer » ni « ne rien renommer » ; privilégier un modèle clair, robuste et maintenable, sans dette transitoire non documentée.

### 5.3. M-003 — Fournisseurs et prix : impact important

État actuel : `GLOBAL_SHARED` et `WORKSPACE_PRIVATE` coexistent pour plusieurs entités commerciales ; les prix indicatifs ont des niveaux global, Workspace et Dossier. Les prix négociés/facturés, références Dossier et politique tarifaire sont déjà contextualisés.

Répertoires : `backend/modules/supplierCatalog/`, `backend/tests/modules/supplierCatalog/`, `frontend/src/features/suppliers/`.

- `supplier.model.js` : Fournisseur et Article ; relation à ProductVariant, catégorie associée si prévue, index de référence fournisseur selon portée. Adapter association au seul Produit autonome.
- `supplierCatalog.model.js` : éditions, lignes, tarifs, import, lock de commerce ; sécuriser nouvelles portées et conserver les relations source, l'historique des révisions et le conditionnement figé.
- `supplierPricing.model.js` : prix indicatifs, négociés et facturés, références Dossier, politique tarifaire. Revoir index et filtres sans changer les règles économiques implicitement.
- `supplierCatalog.service.js`, `supplierReference.service.js`, `supplierArticleImport.service.js`, routes et validators : portées privées, résolutions Produit, import, création, réassociation, références fournisseur, concordance de catégories, préservation des transactions/verrous.
- `supplierPricing.service.js`, `supplierTariffSelection.service.js`, `supplierPriceMath.service.js`, `supplierRecipeUnitEquivalence.service.js`, services de révision : réutiliser conversions, sélection, instantanés, dates et provenance ; aucune duplication des calculs.
- Supprimer, si R-02 validée, la visibilité `GLOBAL_SHARED` et le fallback `INDICATIVE_GLOBAL` des nouvelles opérations. Pas de destruction automatique des anciennes collections/documents. Mettre à jour projection, interface et aide ; conserver la lecture historique des provenances.
- Inspecter `supplierReference.routes.js`, `supplierPricing.routes.js` et les routes de catalogue. L'analyse de `supplier-article-form-dialog.jsx` et des routes d'Article montre que le payload de création manuelle d'un Article n'inclut pas de tarif initial ; des workflows d'import et de correction d'un tarif existent. Vérifier de nouveau l'état au HEAD de travail et cadrer la création manuelle d'un tarif réel, pas une confusion avec un prix indicatif ou une correction.
- Le formulaire et service dédiés doivent protéger les révisions, périodes, chevauchements, provenance, permission, anti-doublon et écritures concurrentes ; utiliser le backend comme autorité du montant normalisé.
- La création d'un article ne doit pas créer un deuxième Produit du même nom. L'import d'une nouvelle ligne commerciale doit pouvoir sélectionner l'existant ou déclencher la création du Produit unique dans le Workspace.
- Ne pas faire d'un catalogue une seconde source d'identité Produit : Article, Produit, édition, ligne, prix ont des responsabilités distinctes.

### 5.4. M-004, M-005, M-006 et M-001 — adapter les points de dépendance

| Module | Impact attendu (hypothèse à vérifier) | À préserver / qualifier |
|---|---|---|
| M-001 Dossiers | Faible à modéré | Isolation économique et droits d'accès par Dossier ; copier entre Dossiers du même Workspace sans prix spécifiques source ; cycle de vie, paramètres, favorites/références du Dossier, activité. |
| M-004 Fiches techniques | Modéré à élevé | Composition, sélection d'Article, quantité et unités, rendement, valorisation, snapshot immuable, brouillon, copy, exports, validation/optimisation, économie de la fiche. |
| M-005 Optimisation | Modéré | Alternatives Produit/Article et résolution du prix uniquement Workspace + Dossier ; scénarios, application et comparaisons non destructifs. |
| M-006 Process | Faible à modéré si contrats/IDs préservés | Ingrédients projetés depuis brouillon/validation, rapprochement des lignes, réconciliation des révisions, exports PDF et historique, sans perte d'affectation. |

Exemples de points d'entrée réellement identifiés :
- `backend/modules/technicalSheet/technicalSheetComposition.service.js` : recherche ProductVariant avec filtre de visibilité globale ; remplacer par ownership explicite et conserver les validations d'unité.
- `technicalSheetValuation.service.js`, `technicalSheetCopy.service.js`, `technicalSheetDraft.model.js`, `technicalSheetValidation.model.js`, `technicalSheetExport*.service.js` : vérifier pointeurs et snapshots.
- `technicalSheetOptimizerAlternative.service.js` : alternatives avec filtre de visibilité global et résolution M-003 ; adapter aussi les autres services d'optimisation concernés.
- `backend/modules/process/processSheetIngredientProjection.js` : les lignes d'ingrédients répétées ont leur propre identité, ne jamais utiliser seulement productVariantId comme clé de ligne ; remappage et historiques à qualifier avec `processSheetReconciliation.service.js` et les contrats M-006.
- Les gammes organisationnelles des Fiches techniques M-004 ne sont pas les gammes alimentaires des produits. Ne pas les confondre ni les supprimer.

Rechercher tous les imports, références, filtres, agrégations et endpoints concernés, y compris dans les scripts, README, aide, fixtures et tests d'intégration. A minima chercher : CanonicalProduct, ProductVariant, WorkspaceProduct, ReferenceContribution, contributedFromWorkspace, governanceStatus, buildWorkspaceGovernanceVisibilityFilter, GLOBAL_SHARED, INDICATIVE_GLOBAL, productVariantId, permissions et capabilities du référentiel. Ne pas limiter l'audit aux fichiers nommés ici.

### 5.5. Plateforme, sécurité, abonnements, suppression et registres

- Conserver comptes, invitations, rôles système, plans, abonnements, capacité commerciale, quotas, audit et primitives Core.
- Adapter uniquement les permissions et descriptors métier via les extensions existantes. Vérifier `applicationRolePermission.registry.js`, `applicationGlobalPermission.registry.js`, `applicationCapability.registry.js`, `applicationRoutes.registry.js`, `applicationHelp.registry.js`, policies de rétention métier, et les registrations frontend.
- Ne plus exposer la gestion globale de Produits/Fournisseurs si R-02 est validée et les dépendances migrées. Examiner les menus Platform, workspace, dashboards, redirections et liens directs, aides et widgets. La plateforme n'obtient pas de droit implicite de lecture des données privées.
- Distinguer RBAC (qui agit), capability (fonction offerte par le plan), quota (combien) ; ne pas neutraliser simplement un guard devenu inadéquat. Faire l'inventaire des permissions/capabilities actuelles et usages commerciaux dans les plans réels. Prévoir compatibilité/évolution des rôles et plans existants, migration non destructive et contrôles après transition ; pas de changement de prix ou d'offre sans arbitrage.
- Vérifier le lifecycle Workspace (création, transfert, archivage, suppression, purge) et la gestion des données de référentiel privées. Une ressource d'un Workspace archivé/supprimé ne doit pas devenir globale ; les politiques de rétention, conservation des historiques et purges doivent être cohérentes. Définir précisément les responsabilités, sans dénaturer le moteur Core.
- Ne pas supprimer l'autorisation Application Global du Core lui-même : même si FichePilot n'utilise plus certains descriptors, la primitive de fondation reste générique.

## 6. Caractéristiques, unités et règles de valorisation

### 6.1. Cadrage des propriétés du Produit

L'objectif est de réintégrer les champs existants dans une identité autonome et de justifier leur utilité au lieu de reconduire toute la taxonomie.

Inventaire initial du code : CanonicalProduct (nom, alias, catégorie, clés de recherche, statut) et ProductVariant (nom, variété, caractéristiques typées, état de transformation, type de conservation, gamme alimentaire, unité de référence, libellés de comptage singulier/pluriel, rendement, statut). Consulter ProductCategory, ProductVariety, ProductCharacteristic, productCatalog.registry.js et les validators/serializers/avenants du contrat. Des attributs métier additionnels peuvent exister ailleurs : ne pas considérer cette liste comme exhaustive.

| Famille | Orientation proposée | Contrôle à effectuer |
|---|---|---|
| Nom / identité | Unique dans Workspace ; saisie simple. | Alias, normalisation, homogénéité des imports. |
| Catégorie | Classification facultative/obligatoire à arbitrer ; potentiellement administrée par Workspace. | Création, fusion, archivage, intégrité, filtres et usages fournisseur. |
| Variété et caractéristiques | Décrivent le Produit ; ne génèrent pas une référence enfant. | Valeurs locales, typage, cardinalités, réutilisation, libellés, recherche. |
| Conservation / gamme alimentaire / transformation / présentation | Conserver les informations utiles réellement développées. | Distinguer descriptions du produit et informations commerciales ; ne pas inventer de gamme ou type non validé. |
| Unité de référence/recette, nombres de pièces/libellés | Conserver invariants et conversions. | G/KG, volume, UNIT, équivalences recette/colis et compatibilité des anciennes lignes selon contrat. |
| Rendement | Conserver moteur de rendement et rôle du champ. | Valeurs, cas manquants, règles de calcul et conséquences d'une modification. |
| Type métier (ingrédient, économat, etc.) | Conserver distinction si prévue dans les contrats/logiciels actuels. | Vérifier les affectations et les impacts sur CM, économat et coût total. |

Ne pas dupliquer ces champs sur le Fournisseur/Article lorsque le sens est celui du Produit. Inversement, marque commerciale, référence fournisseur, dimensions et quantité de conditionnement, tarifs et dates relèvent des entités commerciales selon contrat.

Un format de caractéristiques libre ne doit pas être choisi par facilité s'il supprime validation, filtres, indexabilité, intégrité ou capacités d'import. Valider A-03 avec inventaire des champs, cas de saisie, obligatoires/facultatifs et règles de mise à jour.

### 6.2. Calculs économiques à préserver

- Prix source HT, base tarifaire (unité, kg, L, colis ou autres bases réellement supportées), conversions et prix normalisé côté backend ; affichage prix avec trois décimales conformément au cadrage existant lorsque pertinent. Réutiliser précision, Decimal128/décimales et arrondis déjà définis. Ne pas déplacer des calculs en JavaScript frontend.
- Conservation des quantités, rendements, conversions dimensionnelles, équivalences de pièces confirmées, historique des conditionnements. Ne pas inventer une équivalence poids/volume/pièce. Lorsqu'une référence est utilisée, appliquer les protections existantes sur correction d'unité ou nouvelle identité. Ne jamais réécrire les anciennes preuves d'équivalence ou les prix d'origine.
- Préserver le moteur de coût matière, économat, coût total, TVA, règles de marge cible, prix conseillé, prix retenu et règles d'arrondi ; les contrats actifs M-004/M-005 priment sur les résumés.
- Conservation des modes/politiques de sélection par Workspace : facturé, négocié, tarif fournisseur selon règle existante, puis prix indicatif Dossier et Workspace. Ne pas affirmer que tous les modes suivent en permanence un ordre unique : vérifier `resolveApplicablePrice` et les contrats. Le dernier recours global est à retirer des nouveaux calculs si R-02 validée, sans modifier la lecture des historiques.
- En absence d'un prix exploitable, restituer un état métier explicite (pas de prix, incompatibilité d'unité, Article ambigu, tarif expiré) et respecter les critères de valorisation/validation existants. Un montant nul ne remplace jamais un coût inconnu. Ne pas calculer à partir d'un autre Dossier ou Workspace.
- Les nouvelles données de référence sont indépendantes des snapshots validés. Lors d'une évolution d'un prix ou d'un produit, le brouillon peut être recalculé selon les workflows prévus ; les validations et historiques restent immuables et justifiables.
- Maintenir les invariants de copie de fiches entre Dossiers : on copie les quantités/produits selon contrat, pas les finance/sources de prix confidentielles du Dossier source ; on recalcule dans le contexte cible. Inter-Workspace non autorisé par défaut.

## 7. UX proposée : parcours unifié centré Produit

Le propriétaire a exprimé un besoin de simplicité, pas une validation d'un wizard imposé. Présenter des prototypes et arbitrer avant développement.

### 7.1. Parcours principal

1. **Créer / retrouver le Produit** : nom, recherche et détection de doublons dans le Workspace. Si exact existant, réutiliser sa fiche. Si proche, afficher les suggestions et permettre une décision explicite selon contrat.
2. **Identité et caractéristiques** : catégorie, unité de référence, conservation, présentation, variété, rendement, autres champs réellement nécessaires. Ne plus demander un produit parent ni une référence générée comme préalable.
3. **Approvisionnement** : sélectionner/créer un Fournisseur ; sélectionner/créer un ou plusieurs Articles, références et conditionnements commerciaux ; rattacher au même Produit.
4. **Prix** : saisie du tarif initial et de sa validité dans le contexte Article, ou prix indicatif Workspace lorsqu'il n'existe pas de source fournisseur ; afficher prix normalisé, provenance et unité calculés par le serveur ; préserver accès aux prix Dossier lorsque le contexte et les droits le permettent.
5. **Consultation / enrichissement** : une fiche Produit regroupant caractéristiques, articles, fournisseurs, prix et historiques ; actions explicites d'édition/archivage ; accès rapide au Produit depuis contexte Fiche technique.

Ne pas demander un second écran de création de variante pour faire fonctionner le parcours. La saisie progressive/facultative de fournisseur et prix (R-06) et la maquette finale restent à valider.

### 7.2. Cas d'usage essentiels

- Créer un Produit depuis le référentiel ou à la volée pendant la composition d'une fiche.
- Créer un fournisseur et un article sans quitter inutilement la fiche Produit.
- Rechercher/associer un Produit existant depuis l'onglet Fournisseurs / Articles, sans création d'un doublon.
- Importer un fichier contenant des produits ou des Articles et des prix : choisir les champs, inspecter, rapprocher, afficher les erreurs et confirmer. Appliquer le même contrôle d'identité que la création manuelle. Réimporter sans doublon non voulu.
- Ajouter un nouvel Article pour un autre fournisseur ou une nouvelle référence du même fournisseur.
- Ajouter ou corriger un tarif, avec origine, période et historique ; distinguer prix appliqué du simple tarif de référence.
- Modifier des caractéristiques et corriger une erreur avec les contrôles d'usages existants ; ne jamais dégrader une recette historique.
- Afficher les favoris éventuels, filtrer, rechercher et paginer sans requêtes hors tenant.

Les marchés futurs OCR/factures peuvent réutiliser ces primitives ; aucune intégration OCR n'est prévue automatiquement.

### 7.3. Orchestration technique

Réutiliser les briques React existantes avant d'en créer de nouvelles :
- `product-create-dialog.jsx`, `product-variant-fields.jsx`, `product-details-drawer.jsx`, `products-page.jsx`, autosuggestions, filtres, tables, pagination et hooks.
- `supplier-article-form-dialog.jsx`, `supplier-article-product-creation-flow.jsx`, `indicative-price-dialog.jsx`, formulaires Fournisseur, tarifs et imports.
- Les primitives shadcn/ui, conventions des drawers, dialogues, états de chargement, clavier et accessibilité existants.
- `product-catalog-api.js`, `product-reference-api.js`, `supplier-api.js` : contrats et tags RTK Query, invalidations tenant-scoped, purge lors de changements de compte/session, réutilisation des mêmes endpoints dans tous les parcours légitimes.

Arbitrer une API de création composée transactionnelle vs une progression avec ressources persistées et états intermédiaires clairement définis. Aucune sauvegarde partielle cachée, aucun Article orphelin non prévu, aucun prix dupliqué suite à une relance, aucun retry automatique d'une écriture non idempotente. Autoriser la reprise sur erreur, traiter navigation/annulation, blocage lecture seule, permission insuffisante et conflits de révision. Si une transaction multi-entités est nécessaire, gérer correctement session, unicité et audit atomique ; sinon expliciter compensation et état affiché.

Le backend reste l'unique autorité des validations, des règles de prix et des permissions. Routes = HTTP end-points ; controllers = HTTP ; services = métier ; models = persistance ; Zod = validation. Architecture modulaire ; refactoriser les gros services par responsabilité quand nécessaire, sans découpage cosmétique ou multiplication de fichiers arbitraires.

## 8. Migration des données existantes — chantier distinct et critique

### 8.1. Principes non négociables

- Aucune réinitialisation de la base Atlas bêta, aucune suppression globale en masse, aucun rejeu du bootstrap first-install, aucune modification directement sur une base de production non sauvegardée. Pas de seed des produits dans les nouveaux Workspaces par défaut si R-03 validée.
- Un objet partagé déjà utilisé par plusieurs Workspaces doit devenir une identité privée distincte dans chaque Workspace réellement concerné. Ne pas lui attribuer arbitrairement l'ownership du premier utilisateur ni recopier tous les produits à tous les Workspaces.
- Ne pas copier un tarif spécifique Dossier ou une donnée confidentielle d'un Workspace vers un autre. Une donnée historiquement globale de provenance inconnue ne devient pas partageable par simple migration.
- Ne jamais écraser le snapshot d'une fiche technique validée ni réécrire l'histoire économique pour la rendre conforme au nouveau modèle. Conserver lisibilité, références historiques, exports et empreintes de validation ; stratégie de compatibilité explicite (par ex. lecture d'anciens identifiants via mapping ou archive isolée) à arbitrer. Ne pas remapper en place les pointeurs historiques si cela altère leurs invariants.
- Si deux anciens produits/variantes deviennent un même nom normalisé au sein d'un Workspace mais représentent potentiellement des identités différentes, bloquer et signaler pour arbitrage ; pas de fusion silencieuse.
- Les données sources historiques ne seront retirées physiquement qu'après preuve de migration complète, période de rétention validée, restauration éprouvée et autorisation distincte.

### 8.2. Audit préalable en lecture seule

Sur une cible explicitement identifiée et autorisée, concevoir un inventaire sans écriture (secrets jamais dans rapport) :
- Workspaces et Dossiers, statuts, volumes, identités et relations actifs/archivés ; distinguer données test, bêta réelle et corpus plateforme.
- Produits/variantes/catégories/dimensions ; lesquelles sont utilisées par chaque tenant, même hors favoris.
- Références favorites, associations Articles, fournisseurs globaux/privés, archives, catalogues/lignes, sessions/imports, tarifs, négociés/facturés/indicatifs, révisions et références Dossier.
- Fiches techniques brouillons et validations, Fiches process, liens historiques et exports, corbeilles, champs stockés dans snapshots et références imbriquées.
- Contributions en attente, statut provisoire et origine de données, événements et traces d'audit, conflits éventuels, alias, documents orphelins, associations invalides, preuves de conditionnement et unités.
- Plans/capabilities/permissions et profils affectés par la suppression des routes globales.
- Index réels, cardinalités et volumétrie, charges et limitations de la cible.

Générer une matrice Workspace -> anciennes identités nécessaires -> dépendances -> nouveaux identifiants. Les usages incluent les historiques, non seulement les produits favoris. Distinguer références à migrer pour travail futur et références historiques à préserver sans réécriture.

### 8.3. Stratégies de reprise à comparer

| Stratégie | Avantage | Limite |
|---|---|---|
| Migrer tout le corpus dans tous les Workspaces existants | Continuité de disponibilité | Forte duplication ; incompatible avec une initialisation strictement personnelle si non choisie. |
| Migrer les ressources effectivement utilisées (R-04) | Préserver le travail réel et éviter la duplication systématique | Mapping complexe, inventaire exhaustif et vérifiable. |
| Référentiels vides même pour bêta existante | Simplification technique | Rupture/perte de travail possible ; ne pas retenir sans choix explicite. |

Le propriétaire doit pouvoir arbitrer le traitement des anciens prix repères globaux utilisés : conserver uniquement leur provenance historique, ou initialiser un prix indicatif privé explicitement choisi lors d'une reprise. Ne pas créer un prix local automatiquement en supposant qu'un ancien repère soit un prix commercial de ce Workspace. Même principe pour fournisseurs/articles/catalogues historiques globaux.

### 8.4. Contrat de migration proposé

Définir et versionner avant code : préconditions, version source/cible et SHA exacts, cible autorisée et garde fail-closed, plan de lecture seule, inventaire attendu, mappings par Workspace, ordre des écritures, contraintes d'unicité, stratégies de verrouillage/absence d'écrivains, marqueur d'avancement séparé de first-install, journal de progression, idempotence contrôlée, réconciliation, gestion des conflits et échec, conservation de l'ancienne version, retour arrière/restauration.

Ordre conceptuel à préciser selon choix du schéma :
1. Répétition sur une base locale dédiée ou clone isolé de sauvegarde désensibilisé si nécessaire ; jamais copier de secrets ou données personnelles inutiles.
2. Audit avant écritures et préconditions.
3. Préparer index/collections compatibles avec la transition et contrôler les doublons ; ne pas retirer prématurément les index protecteurs.
4. Créer les identités privées et mappings déterministes (workspaceId + ancien identifiant -> nouvel identifiant) ; catégories/dimensions requises selon le modèle.
5. Remapper associations courantes Article, catalogues, favoris, prix actifs, brouillons et dépendances opérationnelles en maintenant la cohérence. Conserver l'historique sans réécrire ses montants, ses unités et ses preuves.
6. Vérifier l'absence de pointeur orphelin, d'identité partagée dans les nouvelles opérations, de cross-tenant et de conflit non traité, et comparer les résultats économiques attendus avec la source.
7. Activer la lecture/écriture nouvelle version seulement après critères de passage. Mettre les anciennes routes et données globales en retrait de façon contrôlée ; conserver la compatibilité historique nécessaire.
8. Vérifier en lecture indépendante les comptages, mappings, index, droits, intégrité et comportements sur base réelle seulement lors du GO dédié.
9. Évaluer le retrait différé des structures legacy sur preuves et contrat de rétention.

Aucun rollback applicatif aveugle si le schéma a changé : établir une matrice de compatibilité versions code/données, un plan de restauration ou de migration inverse éprouvé. En présence de nouvelles écritures après activation, restauration d'un ancien snapshot peut perdre ces écritures ; arbitrer la fenêtre de gel, la stratégie de réconciliation et le RPO/RTO avant GO. En cas d'échec, arrêter, préserver les données, logs, marqueurs et sauvegardes ; ne pas relancer jusqu'au succès sans diagnostic.

### 8.5. Bootstrap des nouvelles installations

Inspecter `deployment/native/bootstrap-runtime.mjs`, `bootstrap-classification.json`, contrat/test du bootstrap, manifestes de migrations, seeds M-002 et M-003, gouvernance, index et corpus historiques. Le bootstrap actuel contrôle notamment les 381 produits, 488 variantes, 362 prix globaux et gouverneur. Un bootstrap cible de la nouvelle version, si R-02/R-03 validées, doit initialiser uniquement les fondations nécessaires (Core, compte fondateur, configuration produit, plans/permissions selon contrats), sans corpus métier global actif. Ajuster et tester l'inventaire attendu, la classification et les invariants plutôt qu'affaiblir les contrôles. Les preuves et le marqueur first-install historique doivent être conservés. Une migration en place et une première installation vierge sont deux workflows distincts.

## 9. Sécurité, performances et scalabilité

### 9.1. Sécurité

- Frontière strictement Workspace, puis Dossier pour prix et opérations locaux. Toutes les routes list/detail/search/import/export/mutation sont protégées côté serveur, y compris IDs directs, filtres composés, pagination, agrégations, suggestions et rapports.
- Tests adversariaux : Workspace A ne lit, ne modifie, ne rapproche, n'associe ni ne déduit les données du Workspace B via ID, résultats, compteurs, messages d'erreur, prix, imports, autocomplete ou cache. Dossier A ne reçoit pas les prix spécifiques de Dossier B.
- Préserver authentification, session, permissions, capability, quotas, status read-only, Zod strict et Mongo sanitizeFilter. La validation frontend n'est pas une barrière.
- Préserver antivirus/ClamAV, contrôle upload, limites fichier, expirations des sessions d'import, provenance et règles de stockage/rétention, sans contournement pour faciliter les tests.
- Contrôler audit des actions de création/correction/prix, archivage, fusion, imports, migrations et association. Protéger la confidentialité des rapports.
- Les éventuels droits administrateur plateforme ne deviennent pas accès aux référentiels métier privés par défaut. Vérifier les parcours bêta fermée, invitations et comptes distincts après évolution.

### 9.2. Scalabilité

L'audit du service `listProductSearch` montre notamment une récupération de produits et variantes potentiellement large avant filtrage JavaScript ; vérifier l'implémentation actuelle et revoir la recherche, la pagination et les agrégations lorsque nécessaire. Ne pas déplacer une pagination déjà efficace sans preuve.

- Indexer les accès réels selon Workspace + clé d'identité / normalisation, statut, catégorie, recherche et dates ; comparer plans de requêtes et cardinalités. Les index ne doivent pas être créés par accumulation aveugle.
- Pagination côté serveur, projections limitées, absence de N+1, réutilisation des requêtes, recherches réactives et filtrage sans exposition d'autres tenants. Cache et invalidation tenant-scoped.
- Pas de collections par Workspace sans justification ; conserver DB logique et collections tenant-scoped adaptées. Maîtriser l'empreinte d'index, la croissance des prix historisés, duplications de corpus entre tenants, la taille et la durée des transactions.
- Tester jeux volumineux représentatifs, imports concurrents, recherches simultanées, plusieurs Workspaces actifs, modifications tarifaires, calculs de fiches, charge/stress/endurance, isolation et intégrité sous concurrence. Mesurer latences p50/p95/p99, débit, erreurs, RAM/CPU, requêtes Mongo/index, saturation et comportement en dégradation.
- Définir objectifs quantifiés et seuils d'acceptation avec le propriétaire après mesure de référence, selon volumes attendus (A-12). Aucun chiffre de performance garanti dans le présent document.
- Les campagnes de charge doivent cibler un environnement de test autorisé, jamais l'instance des bêta-testeurs sans programme et GO dédiés. Adapter selon ressources et limites Atlas réellement en vigueur ; ne pas engager de dépense supplémentaire automatiquement.

## 10. Stratégie de qualification — ne pas affaiblir les tests

Tests en place servent de protection et d'inventaire vivant des comportements. Un ancien test supposant la gouvernance globale doit être remplacé par un test de la nouvelle règle validée ; ne pas retirer les assertions importantes de tenancy, permissions, identités, concurrence, audit et intégrité. Distinguer comportement volontairement modifié et régression inattendue.

| Famille | Cas minimum attendus |
|---|---|
| Unitaire M-002 | Identité normalisée, suggestion, distinction de produits de variétés/transformation différentes, archive/fusion/modification d'unité, validations et serializers. |
| Intégration DB M-002 | Même produit exact bloqué dans A, permis dans B ; collision concurrente réelle rs0 ; index et contraintes ; associations croisées rejetées ; création directe utilisable. |
| API / RBAC | Owner/membre autorisé/non autorisé, lecture seule, plan/capability/quota, endpoints globaux retirés si validé, accès ID direct refusé hors tenant. |
| M-003 | Un produit et plusieurs fournisseurs/articles/conditionnements, même fournisseur et articles distincts, prix manuel, imports et réimport, chevauchement, révisions, historique et conditionnement figé, provenance, unité/équivalences. |
| Résolveur économique | Politiques commerciales actuelles, priorités et prix expirés, repli Workspace/Dossier, absence de repli global pour nouvelles opérations si validé, prix manquant explicite, aucune fuite de prix entre Dossiers/Workspaces. |
| Frontend RTL + intégration | Parcours court/long, réutilisation doublon, erreurs et reprise, champs obligatoires, droits, transfert de contexte, annulation/navigation, preview import, cache RTK Query, accessibility clavier, mobile/desktop. |
| M-004 | Composer directement Produit, valorisation, conversion, rendement, unités, CM/économat, calcul de marges, choix Article, actualisation, validation, copie, corbeille et exports ; comparer résultats sur données équivalentes. |
| M-005 | Alternatives, simulations, application au brouillon, aucune alternative d'un autre Workspace, prix dans contexte Dossier et non-régression des calculs. |
| M-006 | Ingrédients, occurrences répétées, réconciliation, validation/relecture des anciennes versions, exports et maintien des affectations historiques. |
| Migration | Dry-run sans écritures, deux Workspaces partageant ancienne identité et prix distincts, conflits, archives et orphelins, relance contrôlée, interruption, migration réversible/restaurable ; invariants historiques, permissions et intégrité post-migration. |
| Bootstrap neuf | Aucune donnée globale active si validé, fondations saines, premier Workspace, invitation privée, référentiel vide et premier Produit. |
| E2E critiques | Parcours complet Owner -> Produit -> fournisseur/article -> tarif -> Fiche -> coût/validation -> process/optimisation ; second Workspace isolé et Dossier distinct ; imports, reprises, lecture et export historique du corpus migré. |
| Tests de charge | Données réalistes, plusieurs tenants, imports et prix sous concurrence, mesures et isolation selon section 9. |

Exécuter tests ciblés au fur et à mesure, puis suites backend/frontend, lint, build, E2E ordinaires et privés (D-020), audits et `release:check` / gate canonique réelle. Vérifier les scripts exacts dans les package.json et les workflows au HEAD avant de prescrire les commandes. Tests de déploiement natif, bootstrap/migration et restauration selon risque. Ne pas inventer de commande npm ni de nombre de tests requis.

En cas d'échec : collecter logs et traces, identifier cause et chaîne des impacts, corriger par lot cohérent, relancer les suites justifiées puis la gate requise. Pas de skip, délais augmentés, retry ou désactivation d'un contrôle pour masquer l'échec. Ne pas relancer périodiquement les statuts GitHub si le propriétaire a indiqué qu'il communiquera lui-même la fin de la gate.

## 11. Roadmap d'exécution recommandée et critères de passage

Les lots suivants sont des phases de travail du même chantier ; pas une obligation de faire une PR pour chaque phase. Le propriétaire préfère un chantier suffisamment global. Branches/PR à subdiviser seulement si besoin technique réel (risque, revue, migration ou dépendance), avec justification explicite. Pas de micro-version à chaque test.

| Phase | Objectif et livrables | Condition avant suite |
|---|---|---|
| P0 — reprise et audit | HEAD réel, lecture AGENTS/contrats, inventaire du code et des dépendances, tests de référence, flux/permissions/entitlements, cartographie de l'existant, état bêta rapporté vs prouvé. | Périmètre et état initial confirmés ; aucune écriture de production. |
| P1 — arbitrage métier | Registre D/R/A, glossaire (Produit autonome / Article fournisseur / Tarif), ownership, identité, catégories/dimensions, droits, absence prix, imports, parcours UX, politique commerciale et roadmap. Maquettes des chemins critiques. | Validation propriétaire ; aucun modèle métier ou endpoint nouveau auparavant. |
| P2 — contrat technique global | Modèles, schémas/index, REST + Zod, contrats transactions, plan compatibilité/migration, stratégie test, rétention, sécurité, performance, plan déploiement/rollback, scripts testés. | Choix technique documenté, migration prévue non destructive, critères d'acceptation précis et approuvés. |
| P3 — implémentation backend M-002/M-003 | Branche de refonte produit ; ownership et unicité, création directe, dimensions, articles, prix, imports, audit, droits et services. Adapter ou retirer workflows globaux selon contrats. | Suites métier ciblées vertes localement ; invariants et isolation prouvés ; aucune duplication Core. |
| P4 — modules dépendants et transition DB | M-001/004/005/006 et surfaces transverses, snapshots, projection, copies, résolution, bootstrap, mapping/migration versionnés. | Tests intégration et répétition migration sur cible isolée ; preuve de conservation des données et équivalence économique attendue (hors changements validés). |
| P5 — UX complète | Parcours Produit/Fournisseurs/Prix, listes/drawers/imports/fiche, simplification navigation/aide, RTK Query, états d'erreur, responsive, permissions. | QA locale utilisateur et tests RTL/intégration/E2E critiques. |
| P6 — qualification de release | Regression complète, charge et concurrence, migration, sécurité, restauration, lint/build, audits et gates requises sur HEAD exact. Documentation canonique et dette, preuves. | GO propriétaire pour PR/merge après résultats ; SHA et version applicative cible validés. |
| P7 — déploiement contrôlé | Plan de release OVH/Atlas, sauvegarde vérifiée, rehearsal, fenêtre de transition, procédure d'activation/migration, smoke tests, supervision et retour arrière. | GO production distinct ; contrôles post-déploiement, recette des bêta-testeurs autorisés. |
| P8 — clôture | Mise à jour états/proofs, dettes transitoires et éventuel retrait legacy différé après rétention/autorisation. | Vérifications indépendantes, main/gates alignés, branches fusionnées nettoyées uniquement après accord et preuve d'ascendance. |

L'ordre backend/frontend peut être ajusté pour un parcours vertical cohérent sur la branche, mais aucun code ne précède la validation du contrat métier et technique correspondant. Les lots doivent rester autonomes et testables sans compromettre l'architecture cible.

### 11.1. Critères d'acceptation globaux (checklist de release)

- [ ] Un Workspace peut créer son Produit autonome et l'utiliser immédiatement conformément aux règles métier approuvées, sans parent canonique, variante intermédiaire ni gouverneur global.
- [ ] Une identité exacte ne peut pas être dupliquée en ajoutant un fournisseur, un prix ou un conditionnement, y compris concurrence et import.
- [ ] Deux Workspaces peuvent disposer d'un produit homonyme complètement indépendant, sans lecture/écriture/fuite.
- [ ] Plusieurs fournisseurs, articles, conditionnements et tarifs peuvent coexister pour un même Produit sous les contraintes validées.
- [ ] Le nouveau parcours permet la création et l'enrichissement sans pertes des champs/règles utiles existants.
- [ ] Les prix facturés/négociés, tarifs et fallback respectent le contexte et ne reprennent aucune source interdite.
- [ ] La suppression du global (périmètre arbitré) ne laisse pas de route, permission, recherche, seed ou cache permettant un partage global des nouvelles données.
- [ ] Tous les états sans prix, unités incompatibles, historiques, permissions et conflits sont correctement affichés et bloqués lorsque nécessaire.
- [ ] Les fiches techniques/process anciennes restent lisibles et les snapshots historiques immuables ; les brouillons, références et prix existants sont préservés selon la migration approuvée.
- [ ] L'optimisation et les exports restent disponibles selon les droits/capabilities, avec les moteurs économiques existants.
- [ ] Nouveaux Workspaces et première installation conformes au contrat cible ; les migrations ne sont pas un rejeu du bootstrap initial.
- [ ] Migration sur clone isolé prouvée, audit réel avant migration, sauvegarde/restauration et stratégie de sortie d'échec qualifiées.
- [ ] Tests unitaires / intégration / frontend / E2E / charge / audit / gates réellement exécutés et réussis selon protocole signé au SHA exact.
- [ ] Core gelé, version/provenance cohérentes, documents canoniques mis à jour, dette et compatibilité historique documentées.
- [ ] Aucun changement de production sans GO dédié et procédure opérationnelle validée.

### 11.2. Condition de passage spécifique à la conservation et à la qualité

- [ ] P0/P1 : matrice de conservation par fonctionnalité et invariant (section 2.4) complète, écarts/retours métier et arbitrages validés avant implémentation.
- [ ] P6 : chaque besoin conservé, adapté ou remplacé dispose d'une preuve de non-régression appropriée, chaque retrait est justifié et validé, aucun écart critique ou risque sécurité matériel non arbitré ne subsiste ; dossier de preuve de qualité et revue de code/sécurité soumis au propriétaire avant GO.

## 12. Git, versioning et méthode de collaboration

- Dépôt canonique produit : `origin -> greg44500/saas-fiches-techniques-gms`, `upstream-core -> greg44500/saas-core-api` selon contexte local ; conserver historique et provenance. Ne jamais dériver du pilote.
- Vérifier état propre, branche et alignement SHA. Ne pas écraser modifications locales ni le stash historique sans accord.
- Proposer une branche unique cohérente, par exemple `feature/workspace-product-reference-refactor` (nom indicatif, non créée). Ne pas modifier directement main. Une branche documentaire dédiée peut être envisagée si l'utilisateur souhaite d'abord valider le cadrage.
- Le propriétaire travaille avec ChatGPT sur GitHub puis effectue les pulls et tests localement. Indiquer terminal (PowerShell dépôt racine/backend/frontend/E2E ou terminal VPS selon tâche), répertoire, commande, objectif, résultat attendu, erreur typique et conduite à tenir. Ne pas fournir une séquence de commandes à exécuter contre la production durant P0-P6.
- Ne pas annoncer de code poussé, PR créée, merge effectué, gate verte, mise à jour OVH ou migration Atlas sans action/preuve explicite.
- Les commits et PR doivent constituer un ensemble lisible, avec description des changements et de la migration, conséquences, tests, dette, risques et rollback. Aucun merge avant accord explicite et gates requises.
- Le produit a sa propre version ; le Core demeure v1.3.0. Version produit et tag de release cibles à arbitrer après périmètre/risque ; ne pas créer de micro-version inutile.
- Après finalisation : contrôle post-main, alignement local/distant, nettoyage uniquement des branches fusionnées avec preuve et autorisation. Ne pas supprimer les branches non fusionnées ou nécessaires au rollback.
- Ne pas confondre merge de code et mise en service. Les bêta-testeurs restent sur la release en place jusqu'au GO production.

## 13. Documentation canonique à maintenir

Éviter la multiplication de notes redondantes. Ce document est la porte d'entrée de la refonte ; une fois les décisions arbitrées, les contrats canoniques portent les règles au niveau approprié et ce document consigne l'état de passage. Vérifier les fichiers réellement présents à la reprise. Ne pas supprimer les historiques de décisions qui servent à comprendre les données legacy.

| Fichier / ensemble | Mise à jour attendue |
|---|---|
| `AGENTS.md` | Raccordement court à ce document, règles GO/Core/ownership et lecture préalable. |
| `docs/PRODUCT-SCOPE.md` | Superséder l'ancien cadrage global pour la cible, expliciter stratégie Workspace et absence de référence intermédiaire. |
| `docs/ROADMAP.md` | Insérer le chantier et ses phases, dependency map, version/GO à arbitrer ; préserver autres travaux et engagements. |
| `docs/REPRISE-CURRENT.md` | Actualisation au SHA et au lot effectif, prochaines actions et tests réellement exécutés. |
| `docs/DEBT.md` | Inventaire dette de transition, legacy, migration/performance et suppressions différées ; ne pas clôturer sans preuve. |
| `docs/domain/GLOSSARY.md`, `DOMAIN-MODEL.md` | Produit autonome vs article commercial, prix, ownership, relations, invariants, anciens termes et compatibilité. |
| `docs/domain/INITIAL-DATA-BOOTSTRAP.md` | Bootstrap cible, onboarding, conservation corpus historique et séparation migration/installation neuve. |
| `docs/m002/` contrats, API, validation/dedup, gouvernance, UX, tests, migrations | Remplacer le concept global/variant obligatoire par le contrat cible ; marquer anciens avenants supersédés et documenter transition. |
| `docs/m003/` contrats et conception, tarifs/prix, imports et création Article/Produit | Périmètre privé si arbitré, workflow manuel tarifaire, historique, provenance et résolveur ; compatibilité anciennes données. |
| `docs/m001/`, `docs/m004/`, `docs/m005/`, `docs/m006/` | Modifier précisément les passages impactés ; ne pas réécrire les invariants ou fonctionnalités non concernés. |
| Documentation déploiement/operations, release, migration et bootstrap natif | Plan cible, sauvegarde, marqueurs, restauration, GO, checks, version et preuves. |
| Aides utilisateur et registries métier frontend/backend | Terminologie unifiée, suppression de l'aide obsolète, permissions, capabilities, navigation, cas limites et nouveaux workflows. |

Selon le besoin, un document canonique dédié de migration ou de contrat REST cible peut être ajouté ; le justifier et le relier sans dupliquer le présent fichier. Documenter les contradictions résolues, les invariants et le pourquoi.

## 14. Point de départ concret de la future conversation

Ne pas commencer par supprimer des fichiers, seeds ou collections. Commencer par P0/P1.

**Livrable P0/P1 attendu :** tableau d'audit des impacts par entité/API/service/UI/permission/capability/test/migration/document ; baseline vérifiée ; liste exhaustive des choix R/A, maquettes de parcours, options de persistance comparées, graphe des dépendances réelles, périmètre de migration, plan de validation et proposition de roadmap consolidée. Soumettre au propriétaire avant P2/P3.

Séquence recommandée à la reprise :

1. Lire ce document et AGENTS.md, vérifier HEAD/gates et provenance Core.
2. Vérifier si une autre évolution a été livrée depuis la baseline. Si conflit de roadmap ou production, le signaler.
3. Valider explicitement les frontières global/private de M-003, l'identité du Produit et le sort des catégories/dimensions/favoris.
4. Cadrer workflow unifié et création manuelle d'un tarif, conserver les types de prix et leur isolation.
5. Cadrer dépendances M-004/M-005/M-006 et gestion des historiques.
6. Comparer les stratégies techniques/persistance et élaborer une stratégie de migration sécurisée, sans accès ni écriture de production non autorisés.
7. Après arbitrages, actualiser la documentation selon lot cohérent et demander GO pour implémenter la branche produit.

### Amorce prête à copier dans une nouvelle conversation

```text
Reprends le projet FichePilot à partir du document
FICHEPILOT_CADRAGE_REFONTE_REFERENTIEL_WORKSPACE_2026-12-20.md
(et du fichier canonique équivalent dans le dépôt s'il a été intégré).

Lis intégralement le cadrage, le point d'entrée de la base de connaissance,
AGENTS.md, REPRISE-CURRENT et les contrats pertinents. Vérifie le HEAD réel de
greg44500/saas-fiches-techniques-gms, les gates et la provenance Core.
Le Core v1.3.0 reste gelé et en lecture seule.

Notre objectif est une refonte globale du référentiel métier : chaque Workspace
possède ses produits indépendants ; suppression de la relation utilisateur
Produit canonique / Référence Produit ; un Produit autonome unique dans le
Workspace, directement utilisable dans une fiche technique ; plusieurs
fournisseurs/articles/conditionnements et prix historisés par Produit.
Tomate ronde, Tomate Noire de Crimée et Tomate concassée sont trois produits
distincts. Il est impossible de créer deux produits identiques dans un
Workspace simplement pour affecter un nouveau fournisseur ou prix.

Repenser le parcours Produit, caractéristiques, fournisseurs, articles et
prix, sans perdre les règles métier existantes, les calculateurs, les prix
spécifiques Dossier, les workflows d'import, l'audit, les permissions et
l'historique. Respecter les décisions D, soumettre les recommandations R et
arbitrages A avant implémentation. Ne pas inventer de règle métier ni de
quantité de tests/temps de travail.

Reprends par P0/P1 : analyse exhaustive de l'existant, écarts, impacts,
décisions restantes et roadmap détaillée vers une migration sécurisée.
Maintiens une conception senior, modulaire, scalable et testable sous
charge, y compris concurrence et isolation multi-tenant.

Ne modifie ni le dépôt ni la production avant validation du lot. Les
bêta-testeurs utilisent déjà l'instance OVH/Atlas ; préserver leur travail,
ne pas réinitialiser la base ni rejouer le bootstrap. GO séparés pour
développement, PR/merge et migration/déploiement. Privilégie des lots
cohérents, pas des micro-PR. Je ferai les tests locaux : précise commandes,
terminaux, résultats attendus et procédures en cas d'échec.
```

## 15. Sources et limites

Audit en lecture seule effectué le 2026-12-20 sur le commit produit du 2026-12-13 (SHA complet ci-dessus), complété par les décisions de la conversation avec le propriétaire. Les liens ci-dessous sont figés au SHA d'audit afin de pouvoir les vérifier. Certains contrats comportent des avenants historiques ; à confronter à la réalité au moment de reprendre. Les références au Core concernent la version réellement intégrée, pas nécessairement son main courant.

- greg44500. [Commit main de référence (fusion PR #64)](https://github.com/greg44500/saas-fiches-techniques-gms/commit/824de0bc4d31f5da0e57f889dad4dfde36998194). 2026-12-13.
- GitHub Actions. [Core Gate post-main 49139885959](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49139885959). Gate de la référence vérifiée le 2026-12-20.
- greg44500. [AGENTS.md](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/AGENTS.md), [core-origin.json](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/core-origin.json), [REPRISE-CURRENT](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/REPRISE-CURRENT.md), [ROADMAP](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/ROADMAP.md). État au 2026-12-13.
- greg44500. [M-002 — contrat final](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m002/M-002-FINAL-CONTRACT.md), [M-002 — gouvernance et autorisation](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m002/M-002-AUTHORIZATION-GOVERNANCE.md). État au 2026-12-13.
- greg44500. [M-003 — contrat final](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m003/M-003-FINAL-CONTRACT.md), [M-003 — prix repère global](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m003/M-003-GLOBAL-INDICATIVE-PRICING.md). État au 2026-12-13.
- greg44500. [M-004 — contrat final](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m004/M-004-FINAL-CONTRACT.md), [cohérence unités M-002/M-003/M-004](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m004/M-002-M-003-M-004-UNIT-CONSISTENCY-CADRAGE.md). État au 2026-12-13.
- greg44500. [M-005 — contrat final](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m005/M-005-FINAL-CONTRACT.md), [M-006 — conception technique](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/m006/M-006-TECHNICAL-DESIGN.md). État au 2026-12-13.
- greg44500. [Modèle CanonicalProduct](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/backend/modules/productCatalog/canonicalProduct.model.js), [ProductVariant](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/backend/modules/productCatalog/productVariant.model.js), [WorkspaceProduct](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/backend/modules/productCatalog/workspaceProduct.model.js). État au 2026-12-13.
- greg44500. [Service de recherche Produit](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/backend/modules/productCatalog/productCatalog.service.js#L600-L750), [service de fusion des variantes](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/backend/modules/productCatalog/productVariantMerge.service.js). État au 2026-12-13.
- greg44500. [Service de résolution des prix](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/backend/modules/supplierCatalog/supplierPricing.service.js#L1758-L2088), [formulaire de création Article](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/frontend/src/features/suppliers/components/supplier-article-form-dialog.jsx#L145-L220). État au 2026-12-13.
- greg44500. [Bootstrap runtime actuel](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/deployment/native/bootstrap-runtime.mjs), [données initiales et bootstrap](https://github.com/greg44500/saas-fiches-techniques-gms/blob/824de0bc4d31f5da0e57f889dad4dfde36998194/docs/domain/INITIAL-DATA-BOOTSTRAP.md). État au 2026-12-13.
- greg44500. [Core v1.3.0 — points d'extension](https://github.com/greg44500/saas-core-api/blob/f5c465c37524148add68d5e6c15f8c9b237c254f/docs/derived-saas/EXTENSION-POINTS.md). Version intégrée vérifiée le 2026-12-20.

**Limites :** l'inventaire initial n'est pas un audit exhaustif de toutes les requêtes, imports, fixtures, index physiques ou documents Atlas. Je ne sais pas quels volumes réels, prix, fiches et Workspaces sont présents aujourd'hui en production, ni le nombre exact de journées nécessaires. Les estimations d'impact sont qualitatives. Les choix R/A, les états techniques intermédiaires et le plan de release ne valent pas validation. La rédaction initiale n'a modifié ni le dépôt ni la production. Le lot GitHub autorisé le 2026-12-20 intègre exclusivement ce cadrage et ses trois points d'entrée documentaires, sans changement applicatif ni action en production.

**Principe de clôture :** simplifier profondément le parcours utilisateur et l'entité Produit, sans simplifier au détriment de la sécurité, de l'intégrité économique, de l'historique, de l'architecture modulaire ou de la maintenabilité. Le référentiel est au service de l'utilisateur, et pas l'inverse.
