# FichePilot — Suivi contractuel et échéances OVHcloud

- Dernière revue : 2026-12-13 (Europe/Paris).
- Responsable du suivi : propriétaire/exploitant de FichePilot.
- Statut : préachat ; paniers contrôlés, commandes, paiement, activation et dates d'échéance réelles non prouvés.
- Référence applicative initiale qualifiée : `c6cf7de29bccfbeb343589a53b3614c0334a8729` (PR #61).
- Produit 0.1.0, Core intégré v1.3.0 gelé (provenance dans [core-origin.json](../../core-origin.json)).

Ce registre est une aide opérationnelle, pas le contrat, un avis juridique ni une autorisation de dépense. Les documents applicables et preuves du compte client font foi pour les conditions commerciales ; le code, les contraintes DB et les tests restent l'autorité technique. Réexaminer toute divergence avant décision. Les montants, dates et obligations ci-dessous sont distingués des propositions internes. Ne jamais déposer factures nominatives, données bancaires, identifiants, clés, URI authentifiées, tokens ou données de pilotes dans Git ; conserver les pièces originales dans un espace privé sécurisé.

## 1. Statut et périmètre d'utilisation

Décision explicite du propriétaire du 2026-12-13 : souscription et exploitation en tant que particulier, pour un usage personnel non lucratif destiné à un particulier, sans entreprise ni SIRET. Pas de souscription RC professionnelle prévue dans ce périmètre. Aucun lancement commercial ni facturation à des tiers n'est autorisé par cette décision.

CG art. 10.6 : assurance responsabilité civile exigée contractuellement si utilisation professionnelle **ou** action pour le compte de tiers. L'absence de SIRET ou de rémunération ne suffit pas à exclure cette seconde condition. Pour le périmètre personnel déclaré, ne pas imposer une RC Pro par défaut ; si l'usage réel consiste à agir pour un tiers, même particulier, clarifier l'applicabilité auprès d'OVHcloud avant cet usage (et avant achat si tel est déjà le cas). Ne pas présenter l'absence d'assurance comme une dispense accordée par OVHcloud. Réexaminer statut, assurance, contrat, fiscalité et conformité avant toute ouverture professionnelle, gestion pour le compte d'un tiers, facturation, transfert de titulaire ou changement de finalité. La qualification de consommateur dépend de l'usage réel ; ne pas la déduire du seul compte particulier. La gratuité et les invitations ne prouvent pas une exemption RGPD.

Recette initiale fictive uniquement ; aucune invitation réelle avant les GO distincts de sécurité, conformité et sauvegarde/restauration. Les mécanismes de plans et invitations D-020 existants ne sont pas modifiés. Les mentions historiques de commercialisation ou de pilotes ne valent pas décision de lancer une activité lucrative.

## 2. Sources contractuelles et preuves

| Réf. | Document OVHcloud fourni au 2026-12-13 | Version | Sections de référence |
| --- | --- | --- | --- |
| CG | Conditions générales de services | 2025-01-17 | 2.4, 3.5–3.9, 4, 5.2, 6.3–6.5, 7.1, 8, 9.3, 10.3–10.7, 11, 12, 14 |
| CP | Conditions particulières du service de serveur privé virtuel | 2025-04-10 | 3 à 8 ; annexe 1 Auto-Backup |
| DPA | Annexe traitement de données à caractère personnel et clauses contractuelles types | 2025-10-03 | 1–12, notamment 5–10 et annexe des CCT |

Source officielle pour retrouver les versions : [portail contractuel OVHcloud](https://www.ovhcloud.com/fr/terms-and-conditions/contracts/). Les références ci-dessus concernent les textes transmis par le propriétaire, pas une affirmation de dernière version disponible. CG : hiérarchie des documents ; DPA : clause de primauté en cas de contradiction ; ne pas trancher une contradiction sans vérifier le contrat applicable. Archiver les versions acceptées lors de chaque commande, leurs annexes, le bon de commande, les factures, les courriels de renouvellement et les captures de l'offre (notamment sauvegarde quotidienne). Contrats particuliers du .fr et Zimbra Starter non fournis : à lire avant acceptation correspondante ; ne pas présumer leurs règles à partir des CP VPS. Le compte client et les archives privées restent la source de vérité des échéances.

Sources commerciales : récapitulatifs et captures OVHcloud transmis le 2026-12-13, promotion .fr copiée par le propriétaire ; [catalogue VPS](https://www.ovhcloud.com/fr/vps/), [options VPS](https://www.ovhcloud.com/fr/vps/options/), [documentation Auto-Backup](https://docs.ovhcloud.com/fr/guides/bare-metal-cloud/virtual-private-servers/using-automated-backups-on-a-vps), [offre .fr](https://www.ovhcloud.com/fr/domains/tld/fr/). Les pages commerciales ne remplacent pas le contrat ; fréquence Standard contradictoire entre certaines pages publiques, capture du configurateur indiquant une protection quotidienne.

## 3. Configuration et budget contrôlés avant paiement

| Poste | Configuration ou montant constaté | Statut |
| --- | --- | --- |
| VPS-2 2027 | Gravelines (France), 4 vCores, 8 Go RAM, 75 Go NVMe local, 1 Gbit/s illimité annoncé, Ubuntu 24.04 LTS | Sélection retenue ; livraison non prouvée |
| Engagement VPS | 6 mois, remise 5 % annoncée au configurateur ; 48,36 EUR HT, TVA 9,67 EUR, 58,03 EUR TTC | Panier final constaté ; prix du renouvellement inconnu |
| Backup Standard | Offert avec mention Promotion ; fréquence quotidienne annoncée au configurateur | Fréquence réelle, rétention et coût futur à confirmer |
| Options VPS payantes | Snapshot, Premium, stockage additionnel non sélectionnés | Aucun supplément affiché |
| Domaine | fichepilot.fr, 3 ans, première année offerte, DNSSEC et Zimbra Starter inclus | Panier constaté ; titulaire, disponibilité finale et DNS à confirmer après commande |
| Domaine TTC | 15,58 EUR HT + 3,12 EUR TVA = 18,70 EUR TTC | Panier constaté |
| Renouvellement domaine | Décembre 2029, 7,79 EUR/an affichés (en contexte HT, environ 9,35 EUR TTC au taux de 20 %) | Indicatif, non garanti |
| Atlas Free / Brevo Free | Services externes déjà préparés selon le propriétaire, coût cible 0 EUR | Limites, droits, contrats et recette cible à vérifier ; aucune option payante implicite |
| Total à payer envisagé | 58,03 + 18,70 = 76,73 EUR TTC | Budget initial, pas une facture ni un GO paiement |

VPS moyen 58,03 / 6 = 9,67 EUR TTC/mois arrondis ; domaine 18,70 / 3 = 6,23 EUR TTC/an arrondis. Aucun prix futur du VPS ou maintien de la promotion n'est garanti. Ne pas annualiser comme tarif contractuel. Comparaison historique : panier 12 mois 86,52 EUR HT (103,82 EUR TTC calculés), non retenu ; économie de trésorerie immédiate estimée 45,79 EUR. Achat de domaine et VPS séparément autorisé uniquement après accord de paiement explicite. L'adresse applicative https://app.fichepilot.fr et les adresses contact@fichepilot.fr / notifications@fichepilot.fr restent des propositions de configuration non provisionnées.

## 4. Échéancier de suivi (heure de Paris)

| ID | Date ou règle | Action / preuve attendue | État au 2026-12-13 |
| --- | --- | --- | --- |
| OVH-E01 | 2026-12-13 | Revue des paniers, contrats et décision usage personnel | Réalisée ; pas d'achat prouvé |
| OVH-E02 | 2026-12-31 23:59 | Fin annoncée de la promotion .fr (nouvel enregistrement ou transfert, engagement >= 3 ans) ; vérifier prix final avant paiement | Date commerciale confirmée par texte fourni |
| OVH-E03 | À la commande | Archiver contrat accepté, récapitulatif et facture ; relever prix, options, renouvellement et statut du compte | À faire |
| OVH-E04 | À l'activation VPS | Relever date/heure réelle, échéance initiale, date de facturation, mode de renouvellement, prix de renouvellement connu, caractéristiques réelles et IP ; remplacer identifiants temporaires à la première connexion | À faire ; date inconnue |
| OVH-E05 | À l'activation domaine | Relever date de création, date d'expiration exacte, titulaire, renouvellement, DNSSEC, Zimbra et conditions de gratuité | À faire ; date inconnue |
| OVH-E06 | Avril 2027 (si activation décembre 2026) | Bilan coût/capacité/sécurité/usage et pertinence du renouvellement | Proposition prévisionnelle |
| OVH-E07 | 2027-05-10 (si échéance juin 2027) | Contrôle préventif du renouvellement VPS, du prix TTC et de Backup Standard ; décision explicite continuer/arrêter | Rappel interne proposé, non programmé |
| OVH-E08 | Au plus tard le 19 du mois précédant la date de renouvellement à 23:00 pour un cycle non mensuel, selon CG 12.2.1 ; si échéance en juin 2027 : 2027-05-19 23:00 | Si décision d'arrêt, désactiver Auto-Renew, confirmer la demande et archiver la preuve ; vérifier CP/commande et écran réel | Date conditionnelle ; recalculer dès activation |
| OVH-E09 | Juin 2027 si activation en décembre 2026 | Échéance prévisionnelle des 6 mois VPS ; contrôler la facture, continuité ou export/restitution avant fin de service | Non confirmée |
| OVH-E10 | Novembre 2029 (prévision) | Contrôle anticipé de l'échéance domaine et messagerie ; conserver le domaine si le projet continue | Proposition, date exacte à relever |
| OVH-E11 | Décembre 2029 | Renouvellement du domaine affiché dans le panier ; prix à revérifier | Mois affiché, jour non confirmé |
| OVH-E12 | À chaque notification de modification tarifaire, de service, de contrat ou sous-traitant | Enregistrer date de réception, version, effet, délai applicable, impact et décision avant expiration du délai | Récurrent, non automatisé |

CP 7–8 : le VPS débute à l'activation ; renouvellement automatique pour la même durée sauf choix différent ou résiliation ; facture et paiement à la commande et au renouvellement. Arrêter un VPS sans le supprimer ne met pas fin à la facturation. CG 11.4 : période souscrite intégralement due en principe, sous réserve des exceptions et des droits du consommateur. CG 12.2.1 : cycle mensuel, désactivation avant le 19 du mois à 23:00 ; non mensuel, le 19 du mois précédent à 23:00 au plus tard ; modification de la durée future au plus tard 24 h avant échéance, réalignement possible au premier renouvellement. Ne jamais utiliser un rappel comme date contractuelle. Recommandation : maintenir la continuité du domaine, contrôler séparément le VPS, ne désactiver aucun renouvellement par inadvertance. Le calendrier du domaine doit être validé selon ses propres CP, non par analogie VPS.

Autres délais à relever selon le fait déclencheur et la version applicable :

| Déclencheur | Délai prévu dans les textes fournis | Référence |
| --- | --- | --- |
| Modification de service dégradante ou retrait | Information au moins 30 jours avant effet ; décision de résiliation dans les 30 jours suivant information, 4 mois pour consommateurs ; exceptions urgentes et produits tiers | CG 5.2 |
| Hausse tarifaire visée par la clause | Information au moins 30 jours avant effet ; droit de résiliation dans les 30 jours calendaires suivant information, 4 mois pour consommateurs, sous réserves de la clause | CG 11.2 |
| Contestation de facture | 3 mois après émission | CG 11.7 |
| Incident imputable à OVHcloud / crédit SLA | Demande au plus tard 30 jours après constatation par OVHcloud | CG 4.2 |
| Rétractation consommateur, si applicable | 14 jours à compter du lendemain de la commande ; prorata éventuel et exceptions | CG 12.4 |
| Changement de sous-traitant OVHcloud | Préavis 30 ou 90 jours selon catégorie ; objection motivée dans les 15 jours suivant envoi de la notification ; CCT à examiner le cas échéant | DPA 7.3 |
| Violation de données | Notification OVHcloud au client dans les meilleurs délais ; évaluer séparément les obligations du responsable de traitement | DPA 5 |

Ne pas présumer une reconduction de prix, un remboursement, ni une rétractation du domaine personnalisé. En cas d'incertitude, demander une confirmation écrite au fournisseur. Aucun rappel externe n'est créé par ce registre.

## 5. Obligations d'exploitation et impacts sur les mises à jour

| Réf. | Obligation ou risque contractuel | Contrôle FichePilot / preuve |
| --- | --- | --- |
| OVH-C01 | CG 2.4 et CP 4 : confidentialité, remplacement des identifiants initiaux | Changer le mot de passe temporaire dès première connexion, clé SSH, test deuxième session avant désactivation SSH mot de passe/root ; compte d'exécution non root ; secrets hors Git et logs. |
| OVH-C02 | CP 3, 5 et CG 3.5 : client seul administrateur, sécurité et usage raisonnable | Patch OS/dépendances, ClamAV/signatures, pare-feu, moindre privilège, Express loopback derrière Caddy, HTTPS, supervision capacité et incident ; aucune promesse d'infogérance. |
| OVH-C03 | CP 3 et 5 : seules montées de gamme prévues, faisabilité non garantie ; localisation définitive | Mesurer ressources avant achat d'option ; changement de région ou réduction = nouveau cadrage/migration, pas une opération implicite. IP publique et SMTP 465 Brevo à vérifier sur VPS livré. |
| OVH-C04 | CG 7.1, 8 : restrictions spam et protection DDoS partielle | Relais SMTP authentifié TLS, DNS fournisseur, quotas et erreurs, aucun spam ; vérifier réception invitations/reset, rate limiting/proxy et protections applicatives ; anti-DDoS ne remplace pas la sécurité. |
| OVH-C05 | CG 6.3–6.5, 10.6 et CP annexe 1 : sauvegarder, chiffrer, vérifier, disposer de copies indépendantes géographiquement distantes ; fin de service/réinstallation susceptible d'effacer les contenus | Contrôles section 6 ; aucune donnée importante sans sauvegarde et restauration qualifiées ; export avant toute opération destructive ou arrêt. |
| OVH-C06 | CP 6, CG 4, 9.3, 10 : SLA infrastructure, exclusions et limites de responsabilité ; diagnostic hors périmètre potentiellement payant | Supervision API/DB/SMTP distincte ; préserver surveillance OVH (PING selon CP), journaliser incidents sans secrets, ticket dès perte d'accès et impossibilité de redémarrer, conserver preuve et dates. Ne pas assimiler SLA au RTO applicatif. |
| OVH-C07 | CG 10.6 : assurance si activité professionnelle ou action pour tiers ; communication des conditions applicables en cas d'accès de tiers | Périmètre personnel section 1 ; réévaluation avant changement d'usage et autorisation d'autres personnes, clarifier conditions applicables à transmettre ; aucun accès client réel sans décision. |
| OVH-C08 | DPA 2, 6–9 : choix des services, responsabilités et transferts | Inventorier données, finalités, base juridique, rôles, durées et droits ; vérifier DPA Atlas/Brevo/Zimbra, sous-traitants, régions et accès à distance ; informer personnes, documenter instructions et registre si applicable. |
| OVH-C09 | DPA 5, 8, 10 : violations, sécurité et suppression/restitution | Procédure incident, droits et effacement, sauvegarde/export sécurisé ; aucune donnée personnelle inutile dans logs, tickets, CI ou environnement de test. |
| OVH-C10 | CG 3.9 : tests d'intrusion encadrés | Périmètre exclusivement autorisé, pas d'impact sur services mutualisés ou tiers ; autorisations/rapport selon contrat ; aucun test de charge agressif en production sans cadrage. |
| OVH-C11 | CG 11–12, CP 7–8 | Revue factures, moyen de paiement valide, échéances et sauvegardes avant résiliation ; aucun achat ni option payante automatique par l'agent. |

CP 6 : barème hors Starter, crédit 10 % si disponibilité mensuelle strictement entre 99,5 % et 99,9 %, 50 % si strictement inférieure à 99,5 %, selon exclusions et conditions ; les bornes exactes non précisées ne sont pas inventées. Indisponibilité définie par perte d'accès et impossibilité de redémarrer pendant plus de 3 minutes consécutives à partir de l'ouverture du ticket. À titre d'ordre de grandeur sur 30 jours : 0,1 % = 43 min 12 s, 0,5 % = 3 h 36 min ; pas de garantie de durée de résolution. CG 4.3 : crédits non remboursés en numéraire et plafond mensuel ; CG 10 : limites/exclusions, sous réserve des droits et règles applicables.

DPA : stockage en France ne signifie pas absence de traitement à distance ou de transferts internationaux (art. 6.2–6.6). Rôles juridiques à déterminer selon la finalité et la réalité des usages, pas selon le nom SaaS. Pour la recette fictive, minimiser les données personnelles (y compris email du fondateur, IP et logs) ; avant toute bêta réelle, vérifier obligations RGPD et information des personnes, contrats et transferts des trois prestataires ; aucune attestation globale de conformité.

## 6. Sauvegardes, continuité et restauration

Deux protections distinctes, aucune équivalence entre elles :

1. OVH Standard : disque du VPS, sans disque additionnel ; ne couvre pas Atlas distant. Capture commerciale : sauvegarde quotidienne ; rétention de 24 h historiquement documentée mais non spécifiée dans les CP fournies ; vérifier fréquence, rétention, dernier succès, lieu de sauvegarde et prix effectifs dans le Manager, puis exercice adapté. L'option offerte n'est pas une garantie de gratuité future ni de récupération.
2. Copie indépendante : export ciblé MongoDB fichepilot_beta + fichiers persistants, métadonnées et éléments nécessaires à la reprise via circuit sécurisé distinct. Chiffrement avant transfert, contrôles d'intégrité et de cohérence, stockage sur disque externe personnel Windows hors OVHcloud et géographiquement éloigné, clés récupérables indépendamment, protection contre suppression et accès indu. Pas de restauration de la quarantaine comme fichiers validés. Tester disponibilité du poste, capacité du disque, récupération hors VPS et alerte si sauvegarde trop ancienne. Restauration du couple base/fichiers en cible isolée, vérification métier et compatibilité code/DB ; pas de reset de production ni des preuves locales.

Fréquence quotidienne, 7 jours glissants, RPO 24 h, RTO 4 h, exercice mensuel : **propositions non validées et non mesurées** (les documents historiques évoquent aussi 3 copies ou 7 quotidiennes + 4 hebdomadaires). Le propriétaire doit arbitrer puis consigner les objectifs, horaires, rétention, procédure de reprise et responsable. Une sauvegarde quotidienne n'assure pas à elle seule un RPO de 24 h. Le lot maintenance doit adapter les jobs historiques Docker au mode natif avant toute planification ; pas d'activation implicite des purges. Préserver la cohérence DB/fichiers pendant les sauvegardes (fenêtre sans écrivains ou autre méthode démontrée).

## 7. Checklist obligatoire de revue avant lot impactant l'exploitation

Pour chaque évolution déployable (correctif, dépendance, modèle DB, infrastructure, sécurité, fonctionnalités de données) ou changement de fournisseur/contrat, consigner le résultat dans le cadrage/PR, avec lien vers ce registre. Pour un lot purement documentaire, relever les contrôles non applicables ; pas de relance manuelle redondante de tests sans motif ni neutralisation des gates requises.

- [ ] Relire les échéances et notifications du compte OVHcloud, confirmer disponibilité des services et budget, identifier les nouvelles conditions applicables.
- [ ] Vérifier que le périmètre personnel non lucratif n'a pas changé ; si changement ou action pour tiers, suspendre l'usage concerné jusqu'au cadrage contractuel, assurance et conformité.
- [ ] Revoir impacts réseau, ressources, sécurité, secrets, données personnelles, SMTP et limites Atlas/Brevo, puis identifier tests nécessaires.
- [ ] Contrôler le SHA approuvé, les preuves CI et la compatibilité des migrations et de la base réelle. Aucun contournement du verrou Atlas ; GO écritures séparé.
- [ ] Avant changement risquant les données : vérifier sauvegarde récente, intégrité, cohérence et restauration isolée, procédure de retour arrière et compatibilité DB ; bloquer si preuve manquante pour données importantes.
- [ ] Déployer uniquement la release immuable approuvée selon le guide natif, sans modification à chaud du code ni activation automatique par merge ; confirmer readiness, accès HTTPS, logs, SMTP et contrôles métier concernés.
- [ ] Documenter date, SHA, décisions, preuves, incidents, échéances suivantes et éventuelles dettes dans les documents canoniques ; aucune clôture sans preuve.

Le gel Core du 2026-12-02 reste applicable : aucun changement sur le dépôt Core, aucun upgrade ; les modifications nécessaires du code hérité sont minimales, testées et tracées dans FichePilot. Le registre ne crée pas de nouveau contrat fonctionnel.

## 8. Suivi des décisions et des points ouverts

| ID | Point | Échéance | Statut |
| --- | --- | --- | --- |
| OVH-O01 | GO achat explicite ; confirmation des conditions commerciales et applicabilité de CG 10.6 au périmètre déclaré si action pour tiers | Avant paiement | Ouvert |
| OVH-O02 | CP domaine/Zimbra, gratuité Backup Standard et renouvellements | Avant souscription concernée puis contrôle livraison | Ouvert |
| OVH-O03 | Dates réelles d'activation et d'expiration, renouvellement, facture, IPv4, test SMTP 465 | Livraison / recette infrastructure | Ouvert |
| OVH-O04 | Qualification Linux, Atlas Free (verrou actif), recette Brevo avec Nodemailer 10 | Avant écriture/activation selon GO dédiés | Ouvert |
| OVH-O05 | RPO/RTO, rétention, disponibilité disque/PC et restauration indépendante | Avant données importantes / bêta réelle | Ouvert |
| OVH-O06 | Conformité, DPA Atlas/Brevo/Zimbra, droits et conditions d'accès | Avant utilisateurs réels / changement de finalité | Ouvert |
| OVH-O07 | Contrôle périodique budget, quotas, patchs, incidents et sauvegardes | À chaque mise à jour et selon cadence validée | Ouvert |

Journal (ajouter une ligne datée, ne pas écraser les preuves historiques) :

| Date | Décision / fait | Preuve / référence | Suite |
| --- | --- | --- | --- |
| 2026-12-13 | PR #61 fusionnée, main qualifié et alignement/nettoyage Git confirmés par le propriétaire ; seul main distant constaté | [PR #61](https://github.com/greg44500/saas-fiches-techniques-gms/pull/61), [Core Gate pré-merge](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320569), [Deployment Gate](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320570), [Core Gate post-main](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49114621984), sorties PowerShell propriétaire | Conserver la qualification ; ne pas rejouer le bootstrap local |
| 2026-12-13 | VPS 6 mois et Ubuntu 24.04, domaine 3 ans, montant initial 76,73 EUR TTC | Paniers propriétaire ; aucun paiement prouvé | GO distinct |
| 2026-12-13 | Usage particulier pour particulier, personnel non lucratif, sans entreprise/SIRET ; RC Pro non prévue | Décision explicite du propriétaire ; réserve CG 10.6 si compte de tiers | Section 1 |
| 2026-12-13 | Registre contractuel créé | Présent document | Mettre à jour à l'activation et lors des futures évolutions |

Documents liés : [plan PRE-BETA-003](PRE-BETA-003-PLAN-EXECUTION.md), [cadrage infrastructure](PRE-BETA-003-DEPLOYMENT-CADRAGE.md), [cadrage SMTP](PRE-BETA-003-SMTP-CADRAGE.md), [installation native](../../deployment/native/INSTALLATION.md), [bootstrap DB](../../deployment/native/BOOTSTRAP-DATABASE.md), [dette](../DEBT.md), [reprise](../REPRISE-CURRENT.md). Les dettes techniques et statuts de qualification restent gérés dans leurs registres canoniques ; ne pas les clôturer sur la seule base de ce suivi contractuel.

**Limites actuelles :** aucun achat, installation, accès Atlas, activation, envoi réel, restauration ni ouverture bêta démontré par ce document. Il ne valide ni une exemption d'assurance ni un avis de conformité. Les dates effectives, tarifs futurs, garanties de sauvegarde et conditions domaine/messagerie restent à établir.
