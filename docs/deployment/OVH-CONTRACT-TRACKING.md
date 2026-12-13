# FichePilot — Suivi contractuel et échéances OVHcloud

- Dernière revue : 2026-12-13 (Europe/Paris).
- Actualisation opérationnelle : VPS accessible et sécurisé, domaine actif (création 13/12/2026, expiration affichée 13/12/2029), Zimbra activé et expéditeur Brevo validé selon propriétaire. Voir [preuves et limites](../../deployment/native/BOOTSTRAP-DATABASE.md). Les tableaux historiques de livraison en attente sont dépassés pour ces éléments ; factures, dates de renouvellement/prélèvement/non-renouvellement VPS, gratuité/rattachement effectifs Zimbra, Backup Standard, MFA et échéancier réel restent à contrôler. Aucune nouvelle dépense, modification d'abonnement ou ouverture à des tiers. Le présent lot prépare le premier bootstrap Atlas sans l'exécuter.
- Responsable du suivi : propriétaire/exploitant de FichePilot.
- Statut : achats du VPS et de fichepilot.fr déclarés par le propriétaire le 2026-12-13 ; confirmations d'activation attendues. Factures, livraison et échéances effectives non vérifiées.
- Référence applicative initiale qualifiée : `c6cf7de29bccfbeb343589a53b3614c0334a8729` (PR #61).
- Produit 0.1.0, Core intégré v1.3.0 gelé (provenance dans [core-origin.json](../../core-origin.json)).

Ce registre est une aide opérationnelle, pas le contrat, un avis juridique ni une autorisation de dépense. Les documents applicables et preuves du compte client font foi pour les conditions commerciales ; le code, les contraintes DB et les tests restent l'autorité technique. Réexaminer toute divergence avant décision. Les montants, dates et obligations ci-dessous sont distingués des propositions internes. Ne jamais déposer factures nominatives, données bancaires, identifiants, clés, URI authentifiées, tokens ou données de pilotes dans Git ; conserver les pièces originales dans un espace privé sécurisé.

## 1. Statut et périmètre d'utilisation

Décision explicite du propriétaire du 2026-12-13 : souscription et exploitation en tant que particulier, pour un usage personnel non lucratif destiné à un particulier, sans entreprise ni SIRET. Pas de souscription RC professionnelle prévue dans ce périmètre. Aucun lancement commercial ni facturation à des tiers n'est autorisé par cette décision.

CG art. 10.6 : assurance responsabilité civile exigée contractuellement si utilisation professionnelle **ou** action pour le compte de tiers. L'absence de SIRET ou de rémunération ne suffit pas à exclure cette seconde condition. Pour le périmètre personnel déclaré, ne pas imposer une RC Pro par défaut ; si l'usage réel consiste à agir pour un tiers, même particulier, clarifier l'applicabilité auprès d'OVHcloud avant cet usage ; les achats sont désormais déclarés, sans clarification fournisseur démontrée. Ne pas présenter l'absence d'assurance comme une dispense accordée par OVHcloud. Réexaminer statut, assurance, contrat, fiscalité et conformité avant toute ouverture professionnelle, gestion pour le compte d'un tiers, facturation, transfert de titulaire ou changement de finalité. La qualification de consommateur dépend de l'usage réel ; ne pas la déduire du seul compte particulier. La gratuité et les invitations ne prouvent pas une exemption RGPD.

Recette initiale fictive uniquement ; aucune invitation réelle avant les GO distincts de sécurité, conformité et sauvegarde/restauration. Les mécanismes de plans et invitations D-020 existants ne sont pas modifiés. Les mentions historiques de commercialisation ou de pilotes ne valent pas décision de lancer une activité lucrative.

## 2. Sources contractuelles et preuves

| Réf. | Document OVHcloud fourni au 2026-12-13 | Version | Sections de référence |
| --- | --- | --- | --- |
| CG | Conditions générales de services | 2025-01-17 | 2.4, 3.5–3.9, 4, 5.2, 6.3–6.5, 7.1, 8, 9.3, 10.3–10.7, 11, 12, 14 |
| CP | Conditions particulières du service de serveur privé virtuel | 2025-04-10 | 3 à 8 ; annexe 1 Auto-Backup |
| DPA | Annexe traitement de données à caractère personnel et clauses contractuelles types | 2025-10-03 | 1–13, notamment 5–10 et annexe des CCT |
| CP-DOM | Conditions particulières d'enregistrement, de renouvellement et de transfert de noms de domaine | 2024-09-04 | 2–6, 8, 11–15, 17–18, annexe 2 |
| CP-ZIM | Conditions particulières — Messagerie électronique — Zimbra | 2025-01-20 | 3–9 |
| CP-TRANS | Conditions particulières des services transverses Cloud | 2026-09-02 | 1–6, annexes selon services réellement utilisés |

Source officielle pour retrouver les versions : [portail contractuel OVHcloud](https://www.ovhcloud.com/fr/terms-and-conditions/contracts/). Les références ci-dessus concernent les textes transmis par le propriétaire, pas une affirmation de dernière version disponible. CG : hiérarchie des documents ; DPA : clause de primauté en cas de contradiction ; ne pas trancher une contradiction sans vérifier le contrat applicable. Archiver les versions acceptées lors de chaque commande, leurs annexes, le bon de commande, les factures, les courriels de renouvellement et les captures de l'offre (notamment sauvegarde quotidienne). Les CP-DOM, CP-ZIM et CP-TRANS ont été fournies et analysées le 2026-12-13. Vérifier les versions effectivement acceptées et les conditions propres au .fr : [annexe des politiques de nommage](https://contract.eu.ovhapis.com/1.0/pdf/Annex_Domain_Name_Registries_Policies-fr.pdf) et [AFNIC](https://www.afnic.fr/). Contenu de la charte .fr applicable à vérifier ; ne pas appliquer automatiquement les règles ICANN des gTLD. Le compte client et les archives privées restent la source de vérité des échéances.

Sources commerciales : récapitulatifs et captures OVHcloud transmis le 2026-12-13, promotion .fr copiée par le propriétaire ; [catalogue VPS](https://www.ovhcloud.com/fr/vps/), [options VPS](https://www.ovhcloud.com/fr/vps/options/), [documentation Auto-Backup](https://docs.ovhcloud.com/fr/guides/bare-metal-cloud/virtual-private-servers/using-automated-backups-on-a-vps), [offre .fr](https://www.ovhcloud.com/fr/domains/tld/fr/). Les pages commerciales ne remplacent pas le contrat ; fréquence Standard contradictoire entre certaines pages publiques, capture du configurateur indiquant une protection quotidienne.

## 3. Configuration, achats déclarés et budget

| Poste | Configuration ou montant constaté | Statut |
| --- | --- | --- |
| VPS-2 2027 | Gravelines (France), 4 vCores, 8 Go RAM, 75 Go NVMe local, 1 Gbit/s illimité annoncé, Ubuntu 24.04 LTS | Achat déclaré le 2026-12-13 ; livraison non prouvée |
| Engagement VPS | 6 mois, remise 5 % annoncée au configurateur ; 48,36 EUR HT, TVA 9,67 EUR, 58,03 EUR TTC | Achat déclaré ; montant du panier, facture non vérifiée ; renouvellement inconnu |
| Backup Standard | Offert avec mention Promotion ; fréquence quotidienne annoncée au configurateur | Fréquence réelle, rétention et coût futur à confirmer |
| Options VPS payantes | Snapshot, Premium, stockage additionnel non sélectionnés | Aucun supplément affiché |
| Domaine | fichepilot.fr, 3 ans, première année offerte, DNSSEC et Zimbra Starter inclus | Achat déclaré le 2026-12-13 ; enregistrement, titulaire et DNS à confirmer |
| Domaine TTC | 15,58 EUR HT + 3,12 EUR TVA = 18,70 EUR TTC | Achat déclaré ; montant du panier, facture non vérifiée |
| Zimbra Starter | 1 compte, 15 Go, POP/IMAP, rattaché à fichepilot.fr | Inclus au panier ; activation non prouvée ; offert tant que le domaine reste enregistré chez OVHcloud, ni supprimé ni transféré, non cumulable avec d'autres offres d'hébergement web selon note du panier |
| Options domaine | Aucun DNS Anycast ni boîte supplémentaire ; zone DNS par défaut | Sélection constatée |
| Renouvellement domaine | Décembre 2029, 7,79 EUR/an affichés (en contexte HT, environ 9,35 EUR TTC au taux de 20 %) | Indicatif, non garanti |
| Atlas Free / Brevo Free | Services externes déjà préparés selon le propriétaire, coût cible 0 EUR | Limites, droits, contrats et recette cible à vérifier ; aucune option payante implicite |
| Total des deux paniers achetés selon déclaration | 58,03 + 18,70 = 76,73 EUR TTC | Achats déclarés ; montants des factures et débits non vérifiés |

VPS moyen 58,03 / 6 = 9,67 EUR TTC/mois arrondis ; domaine 18,70 / 3 = 6,23 EUR TTC/an arrondis. Aucun prix futur du VPS ou maintien de la promotion n'est garanti. Ne pas annualiser comme tarif contractuel. Comparaison historique : panier 12 mois 86,52 EUR HT (103,82 EUR TTC calculés), non retenu ; économie de trésorerie immédiate estimée 45,79 EUR. Les deux commandes sont déclarées achetées par le propriétaire ; attendre les confirmations et rapprocher les factures des paniers. Aucun nouvel achat ou supplément autorisé implicitement. L'adresse applicative https://app.fichepilot.fr et les adresses contact@fichepilot.fr / notifications@fichepilot.fr restent des propositions de configuration non provisionnées.

## 4. Échéancier de suivi (heure de Paris)

| ID | Date ou règle | Action / preuve attendue | État au 2026-12-13 |
| --- | --- | --- | --- |
| OVH-E01 | 2026-12-13 | Revue des paniers, contrats et décision usage personnel | Réalisée ; deux achats déclarés le même jour |
| OVH-E02 | 2026-12-31 23:59 | Fin annoncée de la promotion .fr (nouvel enregistrement ou transfert, engagement >= 3 ans) ; preuve historique du prix du panier ; aucune nouvelle commande nécessaire | Date commerciale confirmée par texte fourni |
| OVH-E03 | 2026-12-13 (déclaration) | VPS et domaine achetés selon le propriétaire ; archiver les contrats, confirmations et factures hors Git, rapprocher les montants | Achats déclarés ; validation/activation en attente |
| OVH-E04 | À l'activation VPS | Relever date/heure réelle, échéance initiale, date de facturation, mode de renouvellement, prix de renouvellement connu, caractéristiques réelles et IP ; remplacer identifiants temporaires à la première connexion | À faire ; date inconnue |
| OVH-E05 | À l'activation domaine | Relever date de création, date d'expiration exacte, titulaire, renouvellement, DNSSEC, Zimbra et conditions de gratuité | À faire ; date inconnue |
| OVH-E06 | Avril 2027 (si activation décembre 2026) | Bilan coût/capacité/sécurité/usage et pertinence du renouvellement | Proposition prévisionnelle |
| OVH-E07 | 2027-04-19 / 2027-05-05 / 2027-05-12 / 2027-05-17 (si limite 2027-05-19) | Revue, décision, contrôle d'exécution, dernier contrôle de sécurité ; appliquer une date plus précoce si le Manager indique un prélèvement ou une échéance antérieurs | Prévisions internes non programmées |
| OVH-E08 | Au plus tard le 19 du mois précédant la date de renouvellement à 23:00 pour un cycle non mensuel, selon CG 12.2.1 ; si échéance en juin 2027 : 2027-05-19 23:00 | Si décision d'arrêt, désactiver Auto-Renew, confirmer la demande et archiver la preuve ; vérifier CP/commande et écran réel | Date conditionnelle ; recalculer dès activation |
| OVH-E09 | Juin 2027 si activation en décembre 2026 | Échéance prévisionnelle des 6 mois VPS ; contrôler la facture, continuité ou export/restitution avant fin de service | Non confirmée |
| OVH-E10 | J anniversaire domaine −90 jours (date exacte à calculer) | Premier bilan domaine et messagerie ; suivre la règle de décision ci-dessous ; ne pas attendre novembre 2029 | Prévision interne non programmée |
| OVH-E11 | Décembre 2029 indicatif | Anniversaire/renouvellement à distinguer : CP-DOM art. 6 impose non-renouvellement au plus tard J−31 ; prélèvement au moins J−30 sauf disposition spécifique ; renouvellement manuel au moins 48 h avant J | Mois du panier, jour non confirmé |
| OVH-E13 | Activation Zimbra et à chaque cycle du domaine | Relever rattachement, gratuité, date de fin, options, MFA, export et restauration de messagerie | En attente |
| OVH-E14 | À réception des emails de validation/livraison | Contrôler authenticité via le Manager, relever statut et échéances ; ne pas partager liens secrets | En attente |
| OVH-E15 | Chaque mois (proposition interne) | Revue factures, abonnements, notifications, moyens de paiement, quotas, sauvegardes et alertes ; renouveler le calendrier après chaque modification | Non programmé |
| OVH-E12 | À chaque notification de modification tarifaire, de service, de contrat ou sous-traitant | Enregistrer date de réception, version, effet, délai applicable, impact et décision avant expiration du délai | Récurrent, non automatisé |

CP 7–8 : le VPS débute à l'activation ; renouvellement automatique pour la même durée sauf choix différent ou résiliation ; facture et paiement à la commande et au renouvellement. Arrêter un VPS sans le supprimer ne met pas fin à la facturation. CG 11.4 : période souscrite intégralement due en principe, sous réserve des exceptions et des droits du consommateur. CG 12.2.1 : cycle mensuel, désactivation avant le 19 du mois à 23:00 ; non mensuel, le 19 du mois précédent à 23:00 au plus tard ; modification de la durée future au plus tard 24 h avant échéance, réalignement possible au premier renouvellement. Ne jamais utiliser un rappel comme date contractuelle. Recommandation : maintenir la continuité du domaine, contrôler séparément le VPS, ne désactiver aucun renouvellement par inadvertance. Le calendrier du domaine suit ses propres CP (voir ci-dessous), non par analogie VPS. Toute date de facturation/renouvellement du Manager plus précoce impose une anticipation supplémentaire. Les contrats et preuves priment sur les exemples.


### 4.1 Registre de livraison et échéances réelles

Renseigner les valeurs distinctes dans le Manager et les confirmations de livraison ; ne pas déduire une date définitive de la date d'achat. Toutes les dates de suivi sont en Europe/Paris ; conserver heures exactes et fuseaux contractuels. Une cellule inconnue reste « à relever ».

| Champ | VPS-2 2027 | fichepilot.fr | Zimbra Starter |
| --- | --- | --- | --- |
| Achat | Déclaré 2026-12-13 | Déclaré 2026-12-13 | Inclus au domaine |
| Activation/enregistrement effectif | À relever | À relever (email de confirmation) | À relever |
| Expiration / anniversaire | À relever | À relever | À relever |
| Date de renouvellement affichée | À relever | Décembre 2029 indicatif | Cycle parent à vérifier |
| Prélèvement prévu (date et montant TTC) | À relever | À relever | À relever si applicable |
| Mode automatique/manuel et durée future | À relever | À relever | À relever |
| Date limite de non-renouvellement | À calculer | À calculer | À vérifier avec parent |
| Date limite de modification de durée | À calculer / vérifier | À vérifier selon CP/Manager | À vérifier |
| Date interne de décision / rappels | À calculer / programmer | À calculer / programmer | Avant décision domaine |
| Preuve privée et dernier contrôle | À relever | À relever | À relever |
| Décision de renouveler / preuve d'exécution | Non décidée | Non décidée | Non décidée |

Ajouter une ligne indépendante pour Backup Standard (tarif, promotion, rétention, échéance si applicable), toute option réellement active et les revues des offres Atlas/Brevo. Ne pas inventer d'échéance d'abonnement pour un plan gratuit. Préserver une adresse de récupération du compte OVH indépendante de fichepilot.fr, un moyen de paiement valide et des codes de récupération MFA conservés hors Git.

### 4.2 Règles propres au domaine et à la messagerie

CP-DOM art. 4 : disponibilité et réservation ne prouvent pas l'enregistrement ; seule la confirmation après enregistrement par le registre le prouve. Art. 5–6 : période initiale à réception du mail de confirmation ; reconduction par périodes de même durée (donc potentiellement trois ans), sauf modification ou résiliation ; prix en vigueur à la commande/renouvellement. J = date anniversaire réelle, différente de la date de prélèvement.

- Non-renouvellement : désactiver l'Auto-Renew dans le Manager au plus tard J−31 jours ; compléter toute confirmation requise. Prélèvement au moins 30 jours avant J sauf fonctionnalité spécifique ; il peut intervenir plus tôt que J−30, ne pas considérer J−30 comme date garantie.
- Renouvellement manuel : au moins 48 heures avant J ; au-delà, OVHcloud peut refuser le renouvellement. Ce délai n'est pas une date de résiliation.
- CP-DOM art. 14–15 : transfert sortant soumis aux règles du registre et aux conditions applicables ; pas de remboursement ordinaire, sauf responsabilité effective d'OVHcloud selon art. 15. Ne pas transférer sans plan DNS/messagerie et confirmation des coûts. Art. 17 exclut contractuellement la rétractation pour enregistrement, renouvellement, transfert, restauration ; vérifier droits impératifs si litige.
- CP-ZIM art. 5–6 : offre conjointe liée à la facturation et à la durée du domaine ; dissociation irréversible, perte possible de l'avantage tarifaire et facturation propre. Fin de service : accès immédiatement perdu, conservation 15 jours sans garantie de récupération ; exporter avant fin. Ne jamais compter sur ces 15 jours comme fenêtre de restauration.

### 4.3 Politique interne proposée : décision avant toute reconduction

Déterminer D, date opérationnelle de référence, comme la plus précoce entre la limite contractuelle de non-renouvellement, l'échéance de modification nécessaire et toute date antérieure annoncée par le Manager ou fournisseur (prélèvement, confirmation ou traitement). En cas de divergence, appliquer l'échéance la plus prudente, demander clarification écrite sans attendre. Si D est inconnue, priorité immédiate au relevé des dates. Dates internes proposées (non contractuelles) : D−30 revue complète, D−14 décision propriétaire, D−7 contrôle d'exécution, D−2 dernier contrôle. Si une étape est déjà dépassée, agir immédiatement. Pour le domaine, commencer en plus à J−90 ; en l'absence d'une date antérieure, D = J−31, donc revue J−61, décision J−45, vérifications J−38 et J−33. Exemple non définitif : si renouvellement VPS juin 2027 et D = 19 mai 2027 à 23h Paris, revue 19 avril, décision 5 mai, contrôles 12 et 17 mai. Ne pas reporter la décision au 10 mai proposé dans l'historique.

CONTINUER : vérifier prix, durée future, moyen de paiement, options liées et sauvegardes, puis contrôler la nouvelle échéance après renouvellement. ARRÊTER : confirmer périmètre et dépendances ; demander le non-renouvellement et non une suppression immédiate, compléter confirmation, garder preuve datée et vérifier l'état effectif avant D ; ticket si doute. Exporter et vérifier récupération avant expiration, retirer proprement les dépendances DNS/SMTP/Atlas et secrets devenus inutiles, vérifier arrêt et absence de facturation future. Ne pas bloquer le paiement comme moyen de résiliation : CG 11.6 expose à suspension d'autres services. En l'absence de décision, escalader au propriétaire ; aucune résiliation automatique par agent. Recalculer les rappels après chaque changement de durée, transfert ou reconduction. Rappels indépendants du VPS à configurer après livraison ; aucun rappel créé par ce commit. Conserver journal daté : service, fait déclencheur, anciennes/nouvelles dates, coût TTC, décision, action et confirmation, preuve privée et prochain contrôle.


Autres délais à relever selon le fait déclencheur et la version applicable :

| Déclencheur | Délai prévu dans les textes fournis | Référence |
| --- | --- | --- |
| Modification de service dégradante ou retrait | Information au moins 30 jours avant effet ; décision de résiliation dans les 30 jours suivant information, 4 mois pour consommateurs ; exceptions urgentes et produits tiers | CG 5.2 |
| Hausse tarifaire visée par la clause | Information au moins 30 jours avant effet ; droit de résiliation dans les 30 jours calendaires suivant information, 4 mois pour consommateurs, sous réserves de la clause | CG 11.2 |
| Contestation de facture | 3 mois après émission ; disponibilité des factures dans le Manager 12 mois, archiver dès émission | CG 11.3, 11.7 |
| Changement de coordonnées titulaire/contacts domaine | 2 jours ouvrés après changement | CP-DOM 3.2 |
| Demande de précision sur réservation | Répondre sous 2 jours ouvrés maximum, pas de réservation provisoire garantie | CP-DOM 4 |
| Demande de justificatifs ou de mise à jour | Dans les plus brefs délais | CP-DOM 3.1–3.2 |
| Retard de paiement | Risque de suspension après plus de 4 jours calendaires suivant information ; traiter sans délai | CG 11.6 |
| Compte OVH inactif | Après plus de 24 mois d'inutilisation, notification puis 30 jours pour se reconnecter | CG 2.5 |
| Identifiants perdus/divulgués | Sans délai : sécuriser/renouveler et informer OVH | CG 2.4 |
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

### 5.1 Domaine, messagerie et services transverses

- Domaine : CP-DOM art. 3, 11, 13 : coordonnées et contacts exacts, mandat si titulaire distinct, vérification des droits antérieurs sur FichePilot (marques, noms, propriété intellectuelle), règles RDDS et charte AFNIC propres au .fr. L'achat ne garantit pas la disponibilité juridique du nom. Vérification des droits à documenter, non réalisée ici. Pas de fausses coordonnées. Surveiller notifications. 
- DNS : conserver zone par défaut jusqu'à cadrage ; exporter la zone avant modification, relever TTL, A/AAAA/CNAME/MX/TXT/NS selon besoins, vérifier DNSSEC, préserver MX Zimbra lors de l'ajout SPF/DKIM/DMARC Brevo, éviter SPF en double, tester résolution et HTTPS ; valeurs exactes à relever auprès des fournisseurs. Documenter retour arrière. Ne pas exposer de secrets ni ouvrir inscriptions publiques.
- Zimbra CP-ZIM 9 : authentification à deux facteurs, mots de passe, gestion des comptes, sécurisation, mises à jour, sauvegardes régulières, secret des correspondances et qualité de Contact Domain. Vérifier MFA réellement disponible pour l'offre et résoudre toute incompatibilité avant usage. Créer uniquement la boîte contact proposée si validée ; expéditeur notifications via Brevo, authentification DNS et Reply-To à tester. Tester réception, envoi, réponse, dossier indésirable. Aucun compte payant ajouté sans accord.
- CP-ZIM 7–8 : filtres anti-spam/antivirus peuvent produire des faux positifs ; mails entrants malveillants supprimés, sortants malveillants conservés un an, spam sortant 12 mois ; certains signalements, métadonnées et URL analysés/partagés selon clauses. Après le troisième blocage, déblocage susceptible d'être refusé ; traiter cause et compromission, ne pas contourner les filtres. Pas de garantie de délivrance. Minimiser données et pièces jointes dans emails/URL, préserver le secret des correspondances.
- CP-TRANS 1–6 : Additional IP, BYOIP, vRack, KMS/Secret Manager, Logs Data Platform, IAM. Acceptation ne prouve pas activation. Inventorier services réels, compatibilité, coûts, effets de consommation, sécurité et réversibilité ; une mauvaise configuration peut entraîner perte d'accès ou de données. Aucun service supplémentaire payant sans autorisation ; IP standard VPS distincte d'Additional IP. IAM au moindre privilège lorsque utilisé. Pas d'extension de périmètre technique implicite.
- DPA : rôles et finalités selon usage réel, minimisation, droits et rétention, accès à distance, transferts et DPA Atlas/Brevo ; tenir une procédure de violation et analyser séparément délais légaux applicables. Aucune exemption déduite de la gratuité. Aucun email réel, justificatif nominatif ou secret dans Git/CI.

## 6. Sauvegardes, continuité et restauration

Protections distinctes, aucune équivalence entre elles :

1. OVH Standard : disque du VPS, sans disque additionnel ; ne couvre pas Atlas distant. Capture commerciale : sauvegarde quotidienne ; rétention de 24 h historiquement documentée mais non spécifiée dans les CP fournies ; vérifier fréquence, rétention, dernier succès, lieu de sauvegarde et prix effectifs dans le Manager, puis exercice adapté. L'option offerte n'est pas une garantie de gratuité future ni de récupération.
2. Copie indépendante : export ciblé MongoDB fichepilot_beta + fichiers persistants, métadonnées et éléments nécessaires à la reprise via circuit sécurisé distinct. Chiffrement avant transfert, contrôles d'intégrité et de cohérence, stockage sur disque externe personnel Windows hors OVHcloud et géographiquement éloigné, clés récupérables indépendamment, protection contre suppression et accès indu. Pas de restauration de la quarantaine comme fichiers validés. Tester disponibilité du poste, capacité du disque, récupération hors VPS et alerte si sauvegarde trop ancienne. Restauration du couple base/fichiers en cible isolée, vérification métier et compatibilité code/DB ; pas de reset de production ni des preuves locales.

3. Messagerie Zimbra : CP-ZIM art. 3 et 9, sauvegardes techniques du fournisseur ne couvrent pas les contenus du client contractuellement. Exporter indépendamment et chiffrer messages et pièces utiles ; IMAP seul ne constitue pas une sauvegarde indépendante. Tester import/restauration, préserver confidentialité, définir cadence et rétention selon criticité et minimisation. Exporter avant transfert, dissociation ou résiliation. Inclure la zone DNS et configuration de reprise non secrète, secrets/clés via circuit séparé sécurisé. Aucune sauvegarde de courriel, DNS ou restauration démontrée à ce jour.

Fréquence quotidienne, 7 jours glissants, RPO 24 h, RTO 4 h, exercice mensuel : **propositions non validées et non mesurées** (les documents historiques évoquent aussi 3 copies ou 7 quotidiennes + 4 hebdomadaires). Le propriétaire doit arbitrer puis consigner les objectifs, horaires, rétention, procédure de reprise et responsable. Une sauvegarde quotidienne n'assure pas à elle seule un RPO de 24 h. Le lot maintenance doit adapter les jobs historiques Docker au mode natif avant toute planification ; pas d'activation implicite des purges. Préserver la cohérence DB/fichiers pendant les sauvegardes (fenêtre sans écrivains ou autre méthode démontrée).

## 7. Checklist obligatoire de revue avant lot impactant l'exploitation

Pour chaque évolution déployable (correctif, dépendance, modèle DB, infrastructure, sécurité, fonctionnalités de données) ou changement de fournisseur/contrat, consigner le résultat dans le cadrage/PR, avec lien vers ce registre. Pour un lot purement documentaire, relever les contrôles non applicables ; pas de relance manuelle redondante de tests sans motif ni neutralisation des gates requises.

- [ ] Relire les échéances et notifications du compte OVHcloud, confirmer disponibilité des services et budget, identifier les nouvelles conditions applicables ; aucune échéance critique sans décision ; vérifier dates et rappels hors VPS.
- [ ] Si impact DNS/messagerie, préparer export de zone, retour arrière, contrôle DNSSEC/MX/SPF/DKIM/DMARC, réception et envoi réels si concernés ; vérifier accès de secours et MFA.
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
| OVH-O01 | Deux achats déclarés ; rapprocher factures et confirmations ; applicabilité CG 10.6 à clarifier si action pour tiers | Dès livraison et avant usage pour tiers | Achats déclarés ; réserve contractuelle ouverte |
| OVH-O02 | CP domaine/Zimbra/transverses analysées ; charte .fr, versions acceptées, gratuité Backup Standard, Zimbra et renouvellements | Contrôle livraison / avant usage concerné | Partiellement documenté, vérifications ouvertes |
| OVH-O03 | Dates réelles d'activation, expiration, prélèvement, renouvellement, non-renouvellement et modification ; factures, rappels indépendants, IPv4, SMTP 465 | Livraison / recette infrastructure | En attente des emails |
| OVH-O04 | Qualification Linux, Atlas Free (verrou actif), recette Brevo avec Nodemailer 10 | Avant écriture/activation selon GO dédiés | Ouvert |
| OVH-O05 | RPO/RTO, rétention, disponibilité disque/PC, exports DB/fichiers, DNS et courriels, restauration indépendante | Avant données importantes / bêta réelle | Ouvert |
| OVH-O06 | Conformité, DPA Atlas/Brevo/Zimbra, droits et conditions d'accès | Avant utilisateurs réels / changement de finalité | Ouvert |
| OVH-O07 | Contrôle périodique budget, quotas, patchs, incidents et sauvegardes | À chaque mise à jour et selon cadence validée | Ouvert |

Journal (ajouter une ligne datée, ne pas écraser les preuves historiques) :

| Date | Décision / fait | Preuve / référence | Suite |
| --- | --- | --- | --- |
| 2026-12-13 | PR #61 fusionnée, main qualifié et alignement/nettoyage Git confirmés par le propriétaire ; seul main distant constaté | [PR #61](https://github.com/greg44500/saas-fiches-techniques-gms/pull/61), [Core Gate pré-merge](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320569), [Deployment Gate](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49112320570), [Core Gate post-main](https://github.com/greg44500/saas-fiches-techniques-gms/actions/runs/49114621984), sorties PowerShell propriétaire | Conserver la qualification ; ne pas rejouer le bootstrap local |
| 2026-12-13 | VPS 6 mois et Ubuntu 24.04, domaine 3 ans, montant initial 76,73 EUR TTC | Paniers propriétaire ; aucun paiement prouvé | GO distinct |
| 2026-12-13 | Usage particulier pour particulier, personnel non lucratif, sans entreprise/SIRET ; RC Pro non prévue | Décision explicite du propriétaire ; réserve CG 10.6 si compte de tiers | Section 1 |
| 2026-12-13 | Registre contractuel créé | PR #62 | Mettre à jour à l'activation et lors des futures évolutions |
| 2026-12-13 | VPS et domaine achetés selon déclaration explicite du propriétaire ; attente des emails de validation et activation | Déclaration propriétaire, récapitulatifs précédents ; pas de factures ni confirmations effectives | Relever dates réelles, rapprocher montant de 76,73 EUR TTC, vérifier services et programmer rappels |
| 2026-12-13 | CP-DOM, CP-ZIM, CP-TRANS intégrées ; suivi anticipé des renouvellements, sauvegarde messagerie et DNS | Versions section 2, captures panier ; règles internes proposées | Contrôles à réaliser, aucune activation implicite |

Documents liés : [plan PRE-BETA-003](PRE-BETA-003-PLAN-EXECUTION.md), [cadrage infrastructure](PRE-BETA-003-DEPLOYMENT-CADRAGE.md), [cadrage SMTP](PRE-BETA-003-SMTP-CADRAGE.md), [installation native](../../deployment/native/INSTALLATION.md), [bootstrap DB](../../deployment/native/BOOTSTRAP-DATABASE.md), [dette](../DEBT.md), [reprise](../REPRISE-CURRENT.md). Les dettes techniques et statuts de qualification restent gérés dans leurs registres canoniques ; ne pas les clôturer sur la seule base de ce suivi contractuel.

**Limites actuelles :** les deux achats sont déclarés par le propriétaire ; aucune facture, livraison, installation, accès Atlas, activation, envoi réel, restauration ni ouverture bêta démontré par ce document. Il ne valide ni une exemption d'assurance ni un avis de conformité. Les dates effectives, tarifs futurs, conditions particulières .fr applicables et preuves de sauvegarde/messagerie restent à établir. Les marges de sécurité et rappels sont des propositions opérationnelles non programmées ; aucun renouvellement ni résiliation exécuté.
