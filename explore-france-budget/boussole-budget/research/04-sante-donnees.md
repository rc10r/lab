# Boussole budgétaire — Santé : données détaillées (v1, 21 nov. 2026)

Complète `01-background.md` §3 (« Santé : 261 Md€ ») sur le modèle de `02-pensions-donnees.md`.
Les valeurs ont été lues dans les fichiers sources (PDF/xlsx DREES, CNAM, PLFSS, Sénat, Insee), sauf mention contraire.

**Tags** : **[officiel]** = Insee, DREES, CNAM, DSS/CCSS, Cour des comptes, PLFSS et annexes, rapports parlementaires, HCAAM ;
**[calcul]** = calcul simple de notre part sur données officielles (formule donnée) ; **[estimation]** = tiers, presse, chiffre officiel
relayé mais pas lu dans la source primaire ; **[hypothèse]** = paramètre de calibrage du modèle.

**Statut des textes au 21/11/2026** : le PLFSS 2027 (déposé le 1er oct.) a été **rejeté en 1re lecture par l'Assemblée le 23 oct. 2026** ;
il est en 1re lecture au Sénat (ONDAM adopté le 17 nov.). Tous les chiffres « 2027 » sont donc des **propositions**, pas du droit.

**Éditions des comptes de la santé** : la consigne visait l'édition 2025 (données 2024). L'**édition 2026 (données 2025, parue le 1er oct. 2026)**
existe et la remplace ; elle a **révisé** la série 2024 (CSBM 2024 : 254,8 → 249,7 Md€ ; DCSi 2024 : 332,6 → 342,0 ; soins de longue durée
2024 : 52,2 → 66,8 ; RAC ménages CSBM 2024 : 20,0 → 19,3 Md€). On utilise **l'édition 2026 pour tous les niveaux et taux de croissance** ;
les chiffres de l'édition 2025 ne sont donnés qu'à titre d'« édition précédente, non comparable ».

## Attention au champ (source principale d'écarts)

Le bloc « Santé » du simulateur vaut **261 Md€ (COFOG 07, 2024, Insee)**. Aucun des agrégats santé ne coïncide avec lui :

| Agrégat | Montant | Année | Ce qu'il couvre | Source |
|---|---|---|---|---|
| COFOG 07 « Santé » (APU) | 261 Md€ | 2024 | Dépense *publique* de santé, nomenclature fonctionnelle | Insee IP 2093 [officiel] |
| ONDAM réalisé | 265,4 Md€ | 2025 | Dépenses AMO soins + dotations hôpitaux/médico-social + **IJ maladie et AT-MP** (en soins de ville), net des remises | S3 [officiel] |
| Dépenses branche maladie (ROBSS) | 262,6 Md€ | 2025 | ONDAM + IJ maternité, invalidité, gestion, transferts | S1, S3 [officiel] |
| CSBM (consommation de soins et biens médicaux) | 256,5 Md€ | 2025 | Tous financeurs (Sécu, État, OC, ménages), **hors IJ**, hors soins de longue durée, prévention, gestion | S7 [officiel] |
| DCSi (dépense courante de santé, sens international) | 353,2 Md€ | 2025 | CSBM + soins de longue durée (69,9) + prévention (9,2) + gestion (17,6), **hors IJ** | S7 [officiel] |
| Cartographie CNAM (dépenses remboursées individualisables) | 212,6 Md€ | 2024 | AMO seule, individualisable ; **inclut** IJ (y.c. maternité), invalidité | S9 [officiel] |
| Ines-Omar (dépense individualisable présentée au remboursement) | 3 150 €/hab | 2023 | Base des RAC par âge/décile ci-dessous | S11 [officiel] |

- **Reste à charge par habitant — trois mesures différentes** : 150 €/hab (Ines-Omar 2023, champ remboursable) ; 280 €/hab (comptes de la santé 2023, CSBM) ;
  495 €/hab (DCSi 2025, inclut 14,3 Md€ de RAC sur soins de longue durée/Ehpad). Ne pas les mélanger.
- **IJ** : exclues de la CSBM/DCSi (S8 fiche 25 ; S22 encadré 1), mais incluses dans l'ONDAM (sous-objectif soins de ville). Leur classement COFOG
  (vraisemblablement 10.1 « maladie et invalidité », donc hors bloc Santé) **n'a pas été vérifié** dans les tableaux Insee : à confirmer avant
  d'imputer un levier IJ au bloc Santé.

## Sources principales (téléchargées et lues)

| Code | Source | URL |
|---|---|---|
| S1 | PLFSS 2027, texte déposé (art. 1-2 rectif. 2026, art. 42-43 ONDAM 2027, rapport annexé) | https://www.assemblee-nationale.fr/dyn/opendata/PRJLANR5L17B3211.html |
| S2 | Sénat, rapport commission des affaires sociales PLFSS 2027 (n° 144, nov. 2026) | https://www.senat.fr/rap/l26-144-1/l26-144-1_mono.html |
| S3 | Sénat, avis PLACSS 2025, § branche maladie (tableau d'exécution ONDAM 2025 d'après Cour des comptes/DSS) | https://www.senat.fr/rap/a25-747/a25-7476.html |
| S4 | Amendement gouvernement n° 1143, PLFSS 2026 nouvelle lecture AN (9 déc. 2025), art. 49 ONDAM 2026 | https://www.assemblee-nationale.fr/dyn/17/amendements/2141/AN/1143.pdf |
| S5 | Public Sénat, ONDAM 2027 adopté au Sénat (17 nov. 2026) | https://www.publicsenat.fr/actualites/sante/budget-2027-de-la-securite-sociale-lobjectif-de-depenses-de-sante-adopte-au-senat |
| S7 | DREES, *Les dépenses de santé en 2025*, éd. 2026 (Vue d'ensemble xlsx ; fiches 07, 11, 12, 15, 16, 20, 21, 25, 31 ; xlsx Partie 5 âge-sexe) | https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse-infographie-documents-de-reference/261001-les-d%C3%A9penses-de-sant%C3%A9-en-2025-edition-2026-panorama-de-la-drees |
| S8 | DREES, *Les dépenses de santé en 2024*, éd. 2025 (version corrigée déc. 2025 : fiches 18, 19, 21, 25 IJ) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/CNS%20-%20Fiche%2025%20-%20Les%20indemnit%C3%A9s%20journali%C3%A8res.pdf |
| S9 | CNAM, Rapport Charges et produits pour 2027 (juil. 2026), cartographie des pathologies 2024 | https://www.assurance-maladie.ameli.fr/sites/default/files/2026-07_rapport-propositions-pour-2027_assurance-maladie.pdf |
| S10 | CNAM, Rapport Charges et produits pour 2026 (juil. 2025), chapitres ALD et IJ | https://www.assurance-maladie.ameli.fr/sites/default/files/2025-07_rapport-propositions-pour-2026_assurance-maladie.pdf |
| S11 | DREES, Panorama *La complémentaire santé : coût pour les patients et inégalités*, éd. 2026 (5 nov. 2026), fiches 14-16, Ines-Omar 2023 | https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-11/CS26%20-%20Fiches%2014-15-16.pdf |
| S12 | DREES, Dossier n° 135, *Dérembourser des soins… qui paie ?* (fév. 2026) + xlsx | https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-02/DD135_Mesures_d%C3%A9remboursements.pdf |
| S13 | DREES, Dossier n° 137, couverture complémentaire 2023 (avr. 2026) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2026-06/DD137_Couverture_compl%C3%A9mentaire_sant%C3%A9.pdf |
| S14 | DREES, ER n° 1345, taux d'effort santé (août 2025, Ines-Omar 2019) + xlsx | https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-08/ER1345-MEL_0.pdf |
| S15 | DREES, enquête OC 2023 — primes mensuelles (open data `enquete-oc-depuis-2019`, thème « Primes ») | https://data.drees.solidarites-sante.gouv.fr/explore/dataset/enquete-oc-depuis-2019/information/ |
| S16 | DREES, Rapport 2025 sur la situation financière des OC (exercice 2024) — chiffres relayés par la recherche, PDF non relu | https://www.drees.solidarites-sante.gouv.fr/publications-communique-de-presse-documents-de-reference/rapports/251218-rapport-organismes-complementaires |
| S17 | DREES-CNAM, ER n° 1321, arrêts maladie (déc. 2024, données 2023) | https://drees.solidarites-sante.gouv.fr/sites/default/files/2024-12/ER1321.pdf |
| S18 | DREES, ER n° 1251, concentration des dépenses (déc. 2022, données 2017) | https://drees.solidarites-sante.gouv.fr/sites/default/files/2022-12/ER1251.pdf |
| S19 | DREES, ER n° 1171, RAC AMO extrêmes (nov. 2020, données 2017) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2021-02/ER_1171_BAT%20BIS.pdf |
| S20 | DREES, ER n° 1362, C2S (janv. 2026) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2026-01/ER1362_compl%C3%A9mentaire_sant%C3%A9_solidaire.pdf |
| S21 | Rapport annuel C2S 2025 (Fonds/DSS, janv. 2026) | https://complementaire-sante-solidaire.gouv.fr/sites/default/files/2026-01/Rapport%20annuel%20C2S%202025.pdf |
| S22 | DG Trésor, Trésor-Éco n° 411 (nov. 2026), dépenses de santé | https://www.tresor.economie.gouv.fr/Articles/8594b6fc-2182-4c1c-b137-616c72113e35/files/59fd56c7-f2fa-4d22-b45b-6f6f8e038f33 |
| S23 | Décret n° 2026-858 du 11 sept. 2026 (plafonds franchises/PF), via LégiSocial ; Légifrance JORFTEXT000054833929 | https://www.legisocial.fr/actualites-sociales/8139-franchises-medicales-participations-forfaitaires-plafonds-passent-70.html |
| S24 | Caducée.net, franchises à 140 € (relaie Cour des comptes RALFSS mai 2026) | https://www.caducee.net/actualite-medicale/16965/franchises-medicales-a-140-euros-cumules-la-hausse-se-concentre-sur-les-plus-gros-consommateurs-de-soins.html |
| S25 | Insee, POP7 population moyenne 2025 par âge quinquennal (France y.c. Mayotte) | https://www.insee.fr/fr/statistiques/fichier/8999013/7_Popmoy_grages_revolus.xlsx |
| S26 | DREES, « Combien coûte la santé en France ? » (14 oct. 2026) | https://drees.solidarites-sante.gouv.fr/actualites-evenements/combien-coute-la-sante-en-france-qui-paie |

Sources secondaires citées ponctuellement : Weka (LFSS 2026), Caducée (PLFSS 2027), Public Sénat (Mutualité, jour de carence), voir § Sources en fin de fichier.

---

## 1. Agrégats

### 1.1 ONDAM 2025 réalisé, 2026 voté/rectifié, 2027 proposé — **[officiel]**

| Sous-objectif (Md€) | 2025 LFSS initial | 2025 constaté (mars 2026) | 2026 — amendt 1143 (nouvelle lecture AN, 9/12/2025) | 2026 rectifié PLFSS 2027 (art. 2, non adopté) | 2027 PLFSS initial (art. 43) | Évol. 2027 / 2026 rect. [calcul] |
|---|---|---|---|---|---|---|
| Soins de ville | 113,2 | 113,7 | 117,4 | 117,4 | 118,3 | +0,8 % |
| Établissements de santé | 109,6 | 109,4 | 112,8 | 112,6 | 116,0 | +3,0 % |
| Établ. et services personnes âgées | 17,6 | 17,3 | 18,3 | 18,2 | 18,8 | +3,3 % |
| Établ. et services personnes handicapées | 15,7 | 15,6 | 16,0 | 16,0 | 16,3 | +1,9 % |
| FIR et soutien à l'investissement | 6,3 | 6,1 | 6,4 | 6,0 | 5,9 | −1,7 % |
| Autres prises en charge | 3,4 | 3,3 | 3,3 | 3,3 | 3,4 | +3,0 % |
| **Total** | **265,9** | **265,4** | **274,3** (somme des lignes 274,2) | **273,3** (somme des lignes 273,5) | **278,7** | **+2,0 %** (officiel, champ constant) |
| Source | S3 | S3 | S4 | S1 | S1 | |

- **ONDAM 2025** : sous-exécuté de 0,5 Md€ (1re fois depuis 2020), hausse **+3,4 %** vs 2024 ; respecté grâce à une alerte (juin 2025) et 5,1 Md€
  d'économies d'urgence dont 1,2 Md€ sur établissements. Soins de ville +3,5 % (dépassement +0,5 Md€ vs LFSS), produits de santé +5,3 %,
  **IJ maladie + AT-MP +4,6 % = 17,8 Md€**. Hors Ségur (12 Md€ de mesures pérennes), l'ONDAM a crû de 3,8 %/an sur 2019-2025 (4,7 % avec). S3 [officiel]
- **ONDAM 2026 voté (LFSS 2026, loi n° 2025-1403 du 30/12/2025)** : **274,4 Md€, +3,1 %** (chiffre cité par l'exposé du PLFSS 2027, S1, et Weka).
  Le tableau de sous-objectifs ci-dessus (S4) est celui de la nouvelle lecture AN (274,3, « +3 % ») ; **les sous-objectifs exacts de la loi promulguée
  n'ont pas été lus** (Légifrance non consulté).
- **ONDAM 2026 rectifié** : 273,3 Md€ (−1,1 Md€ ; **+2,8 %**) : −0,3 Md€ par la hausse des plafonds franchises/PF (50 → 70 €), −0,6 Md€ d'annulation de
  mises en réserve hospitalières (S1, art. 2 et rapport annexé). Article supprimé à l'AN avant le rejet global : non acquis.
- **ONDAM 2027** : **278,7 Md€, +2,0 %** à champ constant, « plus faible hausse depuis 2017 », +0,2 pt au-dessus de l'inflation prévue (1,8 %) ; S1, S2.
  Au Sénat (17/11/2026) : **277,9 Md€** (S5 [estimation, presse]). Réconciliation : les votes du Sénat ajoutent 0,3 Md€ → 279,0 Md€ à champ constant,
  soit +2,1 % sur 273,3 [calcul] ; le transfert de 1,1 Md€ de prévention aux complémentaires (amendement Rapin) est un changement de périmètre → 277,9.
- **Trajectoire** : ONDAM +2,9 %/an en 2028-2030 (convention LPFP), S1 [officiel].

### 1.2 Tendanciel et économies 2027 — **[officiel]** S1 (rapport annexé), S2

| Élément | Valeur |
|---|---|
| Évolution **tendancielle** des dépenses ONDAM 2027 | **+3,4 %** (démographie, épidémiologie, inflation, progrès technique) |
| ONDAM tendanciel 2027 | ≈ 282,6 Md€ [calcul : 273,3 × 1,034] ; écart à 278,7 = 3,9 Md€ = effort net annoncé ✔ |
| Économies nouvelles brutes / dépenses nouvelles / effort net | 5,1 / 1,2 / 3,9 Md€ |
| dont produits de santé | 2,1 Md€ (baisses de prix médicaments 1,3 ; DM 0,2 ; volumes + macro-régulation DM 0,3 ; contributions 0,2) |
| dont indemnités journalières | 1,0 Md€ (à négocier par les partenaires sociaux avant le 19/12/2026) |
| dont baisses de taux de remboursement et transferts vers AMC | 0,7 Md€ (+0,5 Md€ de transfert sur l'hospitalier ; cures thermales 65 → 15 % : 0,2) |
| dont efficience établissements sanitaires / médico-sociaux | 0,9 Md€ (0,7 + 0,2) |
| dont autres soins de ville | 0,3 Md€ |
| Mesures réglementaires 2026 montant en charge en 2027 (déjà dans le tendanciel) | hausses de tickets modérateurs **1,2 Md€** (décrets 2026-809 à 812 du 21/08/2026) ; franchises/PF **0,4 Md€** (décret 2026-858) ; IJ AT-MP plafond 1,8 Smic 0,2 ; arrêts longs hors ALD : prescription 12 mois 0,1 + fin du motif transport 0,1 |
| Recettes santé associées | contribution exceptionnelle des OC reconduite : **1,1 Md€** ; CSG sur IJ maladie +3 pts : 0,4 Md€ ; taxe produits sucrés 0,3 Md€ |

> Note : la consigne attendait un tendanciel « ≈ +4 à +4,5 % ». Le chiffre officiel 2027 est **3,4 %**, plus bas du fait du reflux de l'inflation
> (inflation 2024-2025 révisée de −1,8 pt cumulé vs LPFP). Ne pas le corriger.

### 1.3 Solde de la branche maladie (tous régimes de base) — **[officiel]** S1 (rapport annexé, art. 1 et 42)

| Année | Recettes | Dépenses | Solde | Statut |
|---|---|---|---|---|
| 2024 | — | — | −13,8 | réalisé (CNAM, S9) |
| 2025 | 246,7 | 262,6 | **−15,9** | réalisé |
| 2026 | 258,5 | 271,0 | **−12,5** | prévision rectifiée (LFSS 2026 initiale : −13,8) |
| 2027 | 269,3 | 277,1 | **−7,8** | PLFSS (dont 1,3 Md€ d'IJ maternité transférées à la branche famille ≈ 30 % de l'amélioration, S2) |
| 2028 / 2029 / 2030 | — | — | −7,8 / −7,2 / −6,3 | trajectoire PLFSS |

- AT-MP : −1,3 (2026), −1,5 Md€ (2027). ROBSS toutes branches : −21,8 (2026) → −12,7 Md€ (2027). S1
- Déficit des hôpitaux publics 2025 : **2,6 Md€** (Cour des comptes via S3) ; établissements sanitaires et médico-sociaux : 2,2 Md€ (S2) — périmètres différents.

### 1.4 CSBM / DCSi et financement — **[officiel]** S7 (éd. 2026, données 2025)

| Indicateur | 2025 | 2024 (éd. 2026) | Source |
|---|---|---|---|
| DCSi | **353,2 Md€ — 11,8 % du PIB** (+3,3 %) | 342,0 — 11,7 % | S7 Tab. 1 |
| CSBM | **256,5 Md€ — 8,6 % du PIB** (+2,7 % ; volume +2,0 %, prix +0,7 %) | 249,7 — 8,5 % | S7 Tab. 1 |
| DCSi par habitant | 5 130 € (dont Sécu 3 620, APU 353, OC 630, entreprises 32, ménages 495) | — | S26 |

Financement **CSBM 2025** (Md€, S7 Tab. 2) — parts [calcul] :

| Financeur | Md€ | Part |
|---|---|---|
| Sécurité sociale | 201,6 | 78,6 % |
| État et collectivités (APU hors Sécu : AME, anciens combattants…) | 1,7 | 0,7 % |
| Organismes complémentaires | 33,5 | 13,1 % |
| Ménages (reste à charge) | 19,7 | **7,7 %** (officiel, comme en 2024) |

Financement **DCSi 2025** : Sécu 249,2 + APU 24,3 = **77,4 % public** ; OC 43,4 (12,3 %) ; ménages 34,1 (9,7 %, dont 14,3 sur soins de longue durée) ;
entreprises 2,2. S7, S26 [officiel].

Édition précédente (non comparable) — CSBM 2024 = 254,8 Md€, 8,7 % du PIB ; Sécu 78,7 % (200,5), État 0,7 %, OC 12,8 % (32,5), ménages 7,8 %
(20,0 Md€ ; 292 €/hab). S8 fiche 18 [officiel]. Facteurs de hausse du RAC 2024 : revalorisations tarifaires, baisse du remboursement dentaire,
**doublement des franchises et participations forfaitaires**.

---

## 2. Principaux postes de dépense (2025, éd. 2026) — **[officiel]** S7

| Poste | Md€ 2025 | Évol. 2025 | Remarques |
|---|---|---|---|
| Soins hospitaliers (tous financeurs) | **124,1** | +2,8 % | public 96,2 (+2,9 %), privé 27,9 (+2,6 %) ; financés à ~93 % par la Sécu (115,3) |
| ONDAM établissements de santé (AMO) | 109,4 (2025) → 112,6 (2026 r.) → 116,0 (2027 p.) | +3,0 % en 2027 | S1, S3 |
| Soins courants en ville | 57,9 | +3,7 % | |
| — médecins généralistes | 12,1 | **+6,0 %** | prix (revalorisation de la consultation fin 2024), volume −5,5 % ; RAC 6,5 % |
| — médecins spécialistes (ville) | 11,8 | +4,7 % | dépassements = 19 % des honoraires ; RAC 12,3 % |
| — soins infirmiers (hors soins de longue durée) | 5,8 | −1,9 % | financés 90,8 % Sécu |
| — kinésithérapie (hors SLD) | 6,7 | +4,7 % | Sécu 67,8 %, OC 19,0 %, ménages 13,0 % |
| Transports sanitaires | 6,9 | −0,1 % | 93 % AMO ; volume −0,8 % |
| Médicaments en ambulatoire (**nets des remises**) | **34,9** | +1,3 % | remises conventionnelles 6,2 Md€ (2025, vs 5,2 en 2024) ; boîtes −2 % ; prix −2,3 % |
| Médicaments total (ville + hôpital, nets) | 43,9 | — | bruts 54,4, remises totales −10,5 ; liste en sus/accès dérogatoire 9,9 brut / 5,6 net |
| Dispositifs médicaux | 22,0 | +3,1 % | hors optique/audio 11,6 (+3,8 %) ; Sécu ~78 % sur ce sous-poste |
| Soins de longue durée (hors CSBM) | 69,9 | +4,7 % | ≈ 47 PA + 22 handicap + 1 addictions (S22) |
| Prévention / gestion du système | 9,2 / 17,6 | +6,8 % / +3,8 % | OC = 52 % des coûts de gestion (S22) |

### 2.1 Indemnités journalières (détail § 5)

| Indicateur | Valeur | Année | Source |
|---|---|---|---|
| IJ versées par les régimes de base (maladie + AT-MP + maternité), hors fonctionnaires | 21,4 Md€ (+6,2 %) | 2024 | S8 [officiel] |
| dont IJ maladie | **12,1 Md€** (+7,0 % hors Covid) | 2024 | S8 [officiel] |
| IJ maladie + AT-MP (branches maladie et AT-MP) | **17,8 Md€ (+4,6 %)** | 2025 | S3 [officiel] |
| IJ maladie + AT-MP, privé + contractuels | 18 Md€, +7,0 %/an 2019-2025 | 2025 | S22 [officiel] |
| IJ AT-MP (régime général) | 5,4 Md€ | 2025 | S9 [officiel] |
| IJ maladie 2025 | ≈ **12,4 Md€** | 2025 | [calcul : 17,8 − 5,4 ; périmètres légèrement différents] |
| Compléments d'IJ versés par les OC (prévoyance) | 7,4 Md€ (+7,2 %) | 2024 | S8 [officiel] |

### 2.2 ALD (affections de longue durée) — **[officiel]** S10, S8

| Indicateur | Valeur | Année |
|---|---|---|
| Personnes en ALD | **14,1 M** (20,9 % de la population) ; 8 M (12 %) en 2004 ; projection **18 M (26,1 %) en 2035** | 2023 |
| Dépenses remboursées des personnes en ALD (soins liés ou non à l'ALD) | **135,2 Md€ = 66,8 %** des remboursements (hôpital 64,9 ; ville 58,3 ; prestations en espèces 12,0) | 2023 (cartographie) |
| Même indicateur, autre périmètre | 123 Md€ = 67,4 % des remboursements (CNAM CP 2026, §ALD) — ne pas moyenner avec la ligne précédente | 2023 |
| Part ALD par poste | transports 90,4 %, infirmiers 91,1 %, médicaments 82,5 %, soins hospitaliers 74,5 %, dentaire 23,5 % | 2023 |
| Coût de l'exonération du ticket modérateur au titre des ALD | **16,1 Md€** (58 % des dispositifs publics de prise en charge du RAC) | 2024 (S8 fiche 19) |
| Dépense moyenne d'un patient en ALD / RAC AMO moyen | 9 300 €/an / 840 €/an (82 % du RAC sans lien avec l'ALD) | 2021 (IGAS-IGF via S10) |
| Dépense remboursée moyenne : ALD vs non-ALD | ≈ 9 600 € vs ≈ 1 300 € (×7) | [calcul : 135,2 / 14,1 ; (202,4 − 135,2) / ~53 M] ; « sept fois plus élevées » (DREES S11 relayé par Vidal) [estimation] |
| Effectifs par pathologie (ALD liste) | cardio-neurovasculaire 4,3 M ; diabète 3,6 M ; cancers 2,6 M ; psychiatrie 1,7 M | 2022 |

---

## 3. Distribution entre personnes

### 3.1 Dépense de santé par âge — **[officiel]** S7 fiche 31 (DCSi 2025) ; **[calcul]** regroupements avec S25

DCSi par habitant, 2025 (€) : <1 an 7 891 ; 1-4 : 1 374 ; 5-9 : 1 312 ; 10-14 : 1 783 ; 15-19 : 1 849 ; 20-24 : 1 883 ; 25-29 : 2 324 ; 30-34 : 2 659 ;
35-39 : 2 720 ; 40-44 : 2 850 ; 45-49 : 3 257 ; 50-54 : 3 943 ; 55-59 : 4 694 ; 60-64 : 5 885 ; 65-69 : 7 265 ; 70-74 : 9 018 ; 75-79 : 10 942 ;
80-84 : 14 786 ; 85-89 : 22 079 ; 90-94 : 32 576 ; 95+ : 46 558. Moyenne 5 100 €/hab ; femmes 5 500 €, hommes 4 700 €.

| Groupe (consigne) | Population moy. 2025 | DCSi €/hab | Masse DCSi | Méthode |
|---|---|---|---|---|
| 0-19 ans | 15,6 M | **1 853 €** | 28,9 Md€ | [calcul] Σ(pop × €/hab) / Σpop, POP7 2025 France y.c. Mayotte |
| 20-59 ans | 33,8 M | **3 073 €** | 104,0 Md€ | [calcul] |
| 60-74 ans | 12,0 M | **7 303 €** | 87,4 Md€ | [calcul] |
| 75 ans ou plus (y.c. 100+) | 7,56 M | **≈ 17 300 €** | ≈ 131,0 Md€ | [calcul] ; total reconstitué ≈ 351 vs 353,2 officiel |

Ventilation officielle (S7 fiche 31, Md€ 2025) — 0-24 / 25-64 / 65+ :

| Composante | 0-24 ans | 25-64 ans | 65 ans ou plus |
|---|---|---|---|
| Soins hospitaliers | 12,7 | 46,3 | 65,1 |
| Soins courants en ville | 9,6 | 25,4 | 22,8 |
| Activités techniques et auxiliaires | 1,5 | 7,9 | 8,1 |
| Médicaments ambulatoires | 3,3 | 14,6 | 17,0 |
| Dispositifs médicaux | 2,5 | 9,6 | 9,9 |
| **CSBM** | **29,7** | **103,8** | **122,9** |
| Soins de longue durée | 2,6 | 7,9 | **59,5** |
| Prévention / gestion | 1,8 / 2,1 | 3,3 / 7,3 | 4,1 / 8,3 |
| **DCSi** | 36,2 (10 %) | 122,2 (35 %) | 194,8 (55 %) |
| CSBM par habitant [calcul, POP7] | ≈ 1 520 € | ≈ 3 030 € | ≈ 8 100 € |

> **Attention** : les €/hab DCSi incluent les soins de longue durée (59,5 Md€ pour les 65+, surtout Ehpad) et surestiment la dépense d'un retraité
> vivant à domicile. Pour les personas, utiliser plutôt le profil Ines-Omar ci-dessous (champ remboursable individualisable, hors SLD).

**Profil Ines-Omar 2023 par âge (€/personne/an)** — S11 fiche 14, graphique 2 [officiel] :

| Âge | Dépense de santé | RAC après AMO | RAC après AMC (final) |
|---|---|---|---|
| Ensemble | 3 154 | 612 | 146 (≈150) |
| 0-19 | 1 078 | 360 | 72 |
| 20-39 | 1 705 | 376 | 81 |
| 40-59 | 2 731 | 662 | 152 |
| 60-69 | 5 012 | 826 | 222 |
| 70+ | 7 738 | 1 098 | 289 |

- 70+ : RAC AMC 289 € dont ~44 € audioprothèses, ~50 € dentaire, ~50 € optique, ~50 € médecins (dépassements). Sans complémentaire : 438 € (70+).
- 60-69 ans aisés : RAC AMC > 300 €/an.

### 3.2 Concentration de la dépense

| Indicateur | Valeur | Année | Source |
|---|---|---|---|
| Dépenses remboursées (cartographie) / personnes | 212,6 Md€ pour 67,6 M de personnes (≈ 3 145 €/pers. [calcul]) | 2024 | S9 [officiel] |
| Pathologies et traitements chroniques | **63 % des dépenses (~134 Md€) pour 38 % de la population (~26 M)** | 2024 | S9 [officiel] |
| Personnes sans pathologie repérée | 53 % de la population (35,8 M), 390 €/pers. → ≈ 14 Md€ ≈ **6,6 %** des dépenses | 2024 | S9 [officiel] ; part [calcul] |
| IRCT (dialyse/greffe) | 102 899 patients, 46 530 €/patient | 2024 | S9 |
| **Top 10 % des patients** | **≈ deux tiers des dépenses totales** | 2017 | S18 [officiel] |
| Top 10 % par poste | hôpital 67 % ; pharmacie 66 % (dont top 1 % ≈ 49 % du top 10 %) ; spécialistes 41 % ; généralistes 32 % | 2017 | S18 |
| Taux de prise en charge AMO selon la dépense | 56 % (5e dixième) ; 91 % (top 10 %) ; 94 % (top 5 %) ; 97 % (top 1 %) | 2017 | S18 (taux de couverture, **pas** une part de dépense) |
| Par âge | 70+ : <10 % des patients, >25 % des dépenses ; 55+ : 25 % de la pop., >50 % des dépenses ; 75+ : 6 % de la pop., 18 % des dépenses | 2017 | S19 |
| RAC AMO extrêmes | top 10 % : 2 200 €/an ; top 1 % : 5 400 € (seuil 3 700 €) ; top 0,1 % : >10 000 € | 2017 | S19 |
| RAC AMC final | 80 % de la population : 40 €/an en moyenne ; 20 % : 580 € ; 10 % : **910 €** ; « 20 % paient 80 % du RAC AMC » | 2023 | S11 |

La part du **top 1 %** et du **top 5 %** dans la dépense *totale* n'est publiée dans aucune source lue (voir « Toujours manquant »).

### 3.3 Reste à charge par niveau de vie — **[officiel]** S11 (Ines-Omar 2023, € par personne)

| Dixième de niveau de vie | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 | D10 | Ensemble |
|---|---|---|---|---|---|---|---|---|---|---|---|
| RAC après AMO | 502 | 506 | 554 | 540 | 605 | 648 | 646 | 654 | 669 | 799 | 612 |
| RAC après AMC (final) | 80 | 105 | 120 | 122 | 131 | 153 | 155 | 167 | 183 | 248 | 146 |

- Le RAC final **croît** avec le revenu (liberté tarifaire, équipements) ; franchises et PF ≈ 20 % du RAC AMC des D2-D5.
- Composition moyenne du RAC AMC (150 €) : 120 € de liberté tarifaire (dépassements, équipements), 20 € de franchises/PF, 10 € de TM/forfait journalier.
- **Par ménage** (S11 fiche 15) : RAC AMC D1 170 €, D2 220 €… D10 540 € ; ménages <65 ans 260 €, ménages 65+ 420 €.

**Taux d'effort santé (financement AMO + primes + RAC, % du revenu), Ines-Omar 2023** — S11 fiche 15 [officiel] :

| | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 | D10 | Ens. |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ensemble des ménages | 13,5 | 13,3 | 14,0 | 13,9 | 14,1 | 14,3 | 14,5 | 15,0 | 15,2 | 14,4 | 14,4 |
| dont financement AMO | 9,0 | 8,5 | 9,1 | 9,5 | 10,0 | 10,5 | 11,0 | 11,8 | 12,4 | 12,6 | 11,1 |
| Ménages <65 ans | 13,1 | 13,8 | 14,8 | 15,0 | 15,5 | 15,8 | 15,8 | 16,1 | 16,7 | 16,0 | 15,7 |

- Ménages 65+ : effort **régressif**, ~15 % (D1) → ~10 % (D10) ; 11 % en moyenne vs 16 % pour les <65 ans ; financement AMO 6 % vs 13 % du revenu ;
  primes + RAC = 5 % du revenu des ménages âgés vs 3 % des plus jeunes. Primes + RAC = 4-5 % du revenu des ménages modestes vs 2 % des aisés.
- Ines-Omar 2019 (S14, ER 1345) : actifs très aisés 17,7 % vs retraités très aisés 11,3 % ; très modestes 15,3 % (actifs) vs 14,3 % (retraités) ;
  top 1 % des taux d'effort = 33,6 % (dont RAC 11,7 pts, primes 7,6 pts), ménages souvent modestes, retraités ou en ALD.

### 3.4 Couverture complémentaire et C2S — **[officiel]**

| Indicateur | Valeur | Année | Source |
|---|---|---|---|
| Population **sans** complémentaire | **3,4 %** (France hors Mayotte) ; **7 %** sous le seuil de pauvreté ; 4 % en 2019 (12 % du 1er dixième) | 2023 | S13, S14 |
| Type de couverture | contrat d'entreprise/fonction publique 44 % (74 % des salariés) ; individuel 42 % (**91 % des retraités**) ; C2S 11 % (40 % des chômeurs) | 2023 | S13 |
| **Bénéficiaires C2S** | **7,88 M** fin juin 2025 (gratuite 6,09 M ; participative 1,79 M) ; 7,79 M fin 2024 (+4,7 %) | 2025 | S21 |
| RAC des bénéficiaires C2S | 26 €/an en moyenne (nul pour 80 %, 250 € pour les 10 % les plus exposés) | 2021 | S20 |
| | 30 €/an (Ines-Omar) | 2023 | S11 |
| Exonérations C2S | TM, franchises, PF ; tarifs opposables | — | S12 |

---

## 4. Complémentaire santé

### 4.1 Primes mensuelles moyennes (« assuré de référence ») — **[officiel]** S15 (enquête OC 2023)

| Profil | 2019 | 2021 | **2023** |
|---|---|---|---|
| Individuel, 20 ans | 35,8 € | 33,3 € | **36,3 €** |
| Individuel, 40 ans | 59,6 € | 58,5 € | **61,7 €** |
| Individuel, 60 ans | 87,9 € | 92,0 € | **94,0 €** |
| Individuel, 65 ans | 95,7 € | 102,6 € | **100,4 €** |
| Individuel, 75 ans | 117,5 € | 125,6 € | **122,6 €** |
| Individuel, 85 ans | 133,1 € | 143,1 € | **140,1 €** |
| Individuel, couple sans enfant / avec 2 enfants | 115,7 / 173,7 € | 113,6 / 171,6 € | 119,7 / 181,2 € |
| **Collectif (entreprise), toute personne** | 66,2 € | 68,4 € | **74,7 €** |
| Collectif, couple sans enfant / avec 2 enfants | 96,1 / 117,8 € | 110,9 / 140,8 € | 106,0 / 137,2 € |

- 96 % des bénéficiaires de contrats individuels ont une prime qui varie avec l'âge ; tarif à 75 ans ≈ 3× celui à 20 ans. En collectif, la prime ne dépend pas
  directement de l'âge (prime incluant la part employeur).
- Évolution 2021-2023 : individuel <60 ans +6 à +9 % ; 60 ans et + −2 à +3 % ; collectif +8 %. S15
- Hausses 2026 annoncées par la Mutualité française : **+4,3 % individuel, +4,7 % collectif** [estimation, Public Sénat/AFP] ; prévision 2027 : +8 % médian
  (cabinet Addactis via JeChange) [estimation].
- Primes annuelles **par ménage** (Ines-Omar 2023, S11 fiche 15, y.c. part employeur et TSA) : moyenne **1 270 €** ; D1 530 € (51 % en C2S gratuite) ; D2 910 € ;
  D3 → D10 de 1 210 € à 1 630 €. Primes plus élevées pour les ménages 65+ (contrats individuels).

### 4.2 Organismes complémentaires (marché) — S16 [officiel, relayé]

| Indicateur | Valeur | Année |
|---|---|---|
| Cotisations santé collectées | **46,5 Md€** (+8,2 %) | 2024 |
| Prestations versées | 36,8 Md€ (+5,4 %) = **79 %** des cotisations (81 % en 2023) ; charges de gestion ≈ 19 % | 2024 |
| Financement OC dans la CSBM / DCSi | 33,5 / 43,4 Md€ | 2025 (S7) |
| Contribution exceptionnelle des OC | 1,1 Md€ en 2026, reconduction proposée en 2027 (PLFSS art. 12 ; le Sénat propose de la remplacer par un transfert de 1,1 Md€ de prévention) | S1, S2 |
| Transferts AMO → AMC annoncés pour fin 2026 / 2027 | 1,5 à 1,7 Md€ selon la Mutualité [estimation] ; 1,2 Md€ de hausses de TM (décrets août 2026) + 0,7 Md€ PLFSS [officiel] | S1 |

### 4.3 Effet d'un transfert AMO → complémentaires sur les primes et les ménages — **[officiel]** S12 (DREES DD 135, Ines-Omar 2019, 1 Md€ d'économie AMO, sans effet comportement)

Coût moyen par ménage pour **1 Md€** transféré : **≈ 35 €/an (0,1 % du revenu disponible)**, quel que soit le levier.

| Mesure (1 Md€) | Paramètre | Canal | Coût moyen ménage | 1er cinquième de niveau de vie | Ménages dont la personne la plus âgée est en mauvaise santé |
|---|---|---|---|---|---|
| TM consultations médecins/sages-femmes | 30 % → 37,8 % | primes AMC | 35 € | 23 € (0,12 % du revenu) | 30 € (0,10 %) |
| TM soins dentaires | 40 % → 63,6 % | primes AMC | 35 € | 21 € | 31 € |
| TM médicaments | +12,2 pts | primes AMC | 35 € | 21 € | **41 €** (0,15 %) |
| Participation forfaitaire | 2 € → 3,80 € | RAC direct | 35 € | 20 € | **44 €** (0,16 %) |
| Franchises | 1 € → 2,30 € (médicaments, auxiliaires) | RAC direct | 35 € | 21 € | **49 €** (0,18 %) |
| *Comparaison* : hausse proportionnelle de tous les prélèvements AMO | — | impôts/cotisations | 35 € | 11 € (0,06 %) | 21 € (0,06 %) |

Coût par ménage selon âge × cinquième de niveau de vie (€/an, S12 xlsx « Graphique B ») :

| Mesure | <65 ans : Q1 / Q3 / Q5 | 65 ans + : Q1 / Q3 / Q5 |
|---|---|---|
| Prélèvements obligatoires (comparaison) | 12 / 36 / 99 | 6 / 14 / 35 |
| TM consultations | 23 / 40 / 43 | 23 / 34 / 37 |
| TM dentaire | 19 / 37 / 44 | 24 / 38 / 42 |
| TM médicaments | 14 / 27 / 31 | 42 / 60 / 63 |
| Participations forfaitaires | 15 / 33 / 38 | 33 / 51 / 52 |
| Franchises | 15 / 30 / 32 | 38 / 59 / 55 |

Hausse des remboursements que les complémentaires doivent couvrir **par bénéficiaire et par an** (≈ hausse de prime hors frais de gestion) pour 1 Md€ de TM
(S12 Tableau 2 : **constante + coefficient** ; ex. TM médicaments, individuel 75+ milieu de gamme = 0,4 + 40,3 ≈ 41 €) :

| Contrat / âge (milieu de gamme) | TM consultations | TM dentaire | TM médicaments |
|---|---|---|---|
| Collectif, 18+ | 14,9 € | 19,3 € | 13,3 € |
| Individuel 18-39 | 13,0 € | 12,2 € | 12,9 € |
| Individuel 40-54 | 17,2 € | 16,6 € | 14,4 € |
| Individuel 55-64 | 18,6 € | 21,2 € | 24,8 € |
| Individuel 65-74 | 19,5 € | 22,0 € | 32,6 € |
| Individuel 75+ | 19,4 € | 18,4 € | **40,7 €** |

- Règles de transmission : une hausse de **TM** passe dans les **primes** (mutualisée sur tous les assurés du contrat, retraités en contrats individuels
  plus touchés si le poste est concentré chez les âgés) ; une hausse des **franchises/PF** passe directement dans le **RAC** des consommateurs (non
  remboursables par les contrats responsables) et pèse sur les malades et les âgés ; relever le **plafond** des franchises frappe davantage les âgés/malades
  que relever leur montant unitaire. Rapporté au revenu, le coût est ~2× plus élevé pour les modestes que pour les aisés malgré la C2S. S12
- Règle simple pour le modèle : 1 Md€ transféré vers les OC ≈ +2,2 % des cotisations santé (1 / 46,5) **[calcul]**, ≈ +2,7 % si les OC répercutent leurs frais
  de gestion au ratio 79 % prestations/cotisations **[calcul, hypothèse]**.
- Ordre de grandeur Trésor : +10 % de RAC des assurés vis-à-vis de l'AMO ≈ **3,4 Md€** de rendement, hors effet modérateur. S22 [officiel]

---

## 5. Indemnités journalières maladie

### 5.1 Volumes et montants — **[officiel]** S17 (régime général, salariés du privé et contractuels de la fonction publique, hors IJ dérogatoires)

| Indicateur (2023) | Maladie | AT-MP | Maternité-adoption |
|---|---|---|---|
| Montant indemnisé | **10,2 Md€** | 4,1 Md€ | 2,7 Md€ |
| Journées indemnisées | **286 M** | 74 M | 46 M |
| Arrêts indemnisés | 8,4 M | 1,0 M | 0,53 M |
| Bénéficiaires | **5,9 M** | 0,87 M | 0,48 M |
| Montant moyen par journée | **35,70 €** | 54,90 € | 59,50 € |
| Durée moyenne d'un arrêt (journées indemnisées) | 35,7 j | 83 j | 112 j |

- Assurés concernés : ~21 M salariés du privé et contractuels ; **28 %** ont au moins un arrêt indemnisé dans l'année (25 % en 2010) ; 1,4 arrêt/bénéficiaire ;
  **48 journées indemnisées par bénéficiaire** (44 en 2010, stable depuis 2019).
- **Journées d'arrêt maladie indemnisées par salarié** ≈ **13,6 j/an** [calcul : 286 M / 21 M, 2023 ; hors 3 jours de carence et jours couverts seulement par l'employeur].
- Croissance : IJ maladie +28,9 % (2010-2019), +27,9 % (2019-2023) soit +6,3 à +6,4 %/an ; +7,0 % en 2024 ; journées +3,9 %/an 2019-2023 (+2,3 % avant) ;
  ~60 % de la hausse expliquée par emploi et salaires (montant journalier 31 € en 2010 → 36 € en 2023), **~40 % par la sinistralité** (recours et durée à âge donné). S10, S17
- Structure : arrêts < 8 jours ≈ 47 % des arrêts mais 4 % de la dépense ; **arrêts > 6 mois = 7 % des arrêts, 45 % de la dépense** (S17) ;
  arrêts < 30 jours = 75 % des arrêts, 17 % de la dépense (S22). Risques psychosociaux et TMS = 59 à 65 % des arrêts longs (S22, d'après assureurs) [estimation].
- Âge : 50 ans+ = 29 % des arrêts, **42 % de la dépense** ; <35 ans ≈ 1/3 des arrêts, 22 % de la dépense ; durée moyenne 72 j à 60 ans+ vs 54 j à 55-59 ans (2023). S17
- Secteurs : arrêts plus longs dans l'industrie extractive, la santé humaine et l'action sociale, la construction, l'immobilier (S17, tableau complémentaire I non chiffré ici).
- Fonctionnaires : non couverts par les IJ (salaire maintenu par l'employeur) ; jours rémunérés non travaillés (maladie + AT-MP) **15 Md€ en 2022** (IGF-IGAS via S22).

### 5.2 Règles et mesures

| Règle | Valeur | Source |
|---|---|---|
| IJ maladie (privé) | 50 % du salaire journalier de base, salaire pris en compte plafonné à **1,4 Smic** (1,8 Smic auparavant ; baisse appliquée en 2025, date exacte non sourcée) | S22, S9 [officiel] |
| Délai de carence privé | **3 jours** (IJ versées à partir du 4e jour) ; souvent compensé par l'employeur (moins de 40 % des établissements de <10 salariés le prennent en charge) | S10 [officiel] |
| Contractuels de la fonction publique | 3 jours (régime général) | presse [estimation] |
| Jour de carence fonctionnaires | **1 jour** (art. 115 LF 2018) ; passage à 3 jours voté au Sénat (PLF 2026) puis abandonné ; toujours 1 jour en 2026 | fonction-publique.gouv.fr (textes de référence) ; Public Sénat [estimation pour l'abandon] |
| Rémunération fonctionnaires en congé maladie ordinaire | 90 % du traitement pendant les 3 premiers mois (LF 2025) | presse spécialisée [estimation, non lu dans le texte] |
| Mesures 2026-2027 | prescription des arrêts longs hors ALD limitée à 12 mois (0,1 Md€) ; IJ AT-MP plafond 1,8 Smic (0,2 Md€) ; économie IJ maladie 1 Md€ à négocier ; CSG sur IJ +3 pts (0,4 Md€) ; fiscalisation des IJ dans le PLF (~1 Md€, audition ministre) ; transfert IJ maternité vers la branche famille (1,3 Md€) | S1, S2 [officiel] |

---

## 6. Franchises médicales et participations forfaitaires

### 6.1 Paramètres en vigueur — **[officiel]** S23, S24

| Paramètre | Montant | Depuis |
|---|---|---|
| Franchise par boîte de médicament | **1 €** (0,50 € avant) | doublement en 2024 (S8 ; dates exactes non sourcées ici) |
| Franchise par acte paramédical | **1 €** (0,50 €), plafond **4 €/jour** | 2024 |
| Franchise par transport sanitaire | **4 €** (2 €), plafond **8 €/jour** | 2024 |
| Participation forfaitaire (consultation, acte médical, radiologie, biologie) | **2 €** (1 €), plafond 8 €/jour par professionnel ou laboratoire | 2024 |
| **Plafond annuel franchises** | **70 €** (50 € avant) | **1er oct. 2026** (décret 2026-858) |
| **Plafond annuel participations forfaitaires** | **70 €** (50 €) ; soit 35 PF/an au lieu de 25 | 1er oct. 2026 |
| Total maximal | **140 €/an** (100 € avant) | 1er oct. 2026 |
| Indexation des plafonds sur l'inflation | à partir du 1er janv. 2028 | décret 2026-858 |
| Exonérés | mineurs, femmes enceintes de plus de 6 mois, bénéficiaires de la C2S, victimes d'actes de terrorisme ; **pas les ALD** | S23 |
| Remboursement par les complémentaires | interdit pour les contrats responsables (y.c. collectifs) | S23 |

Le projet de juillet 2026 portait les plafonds à 100 + 100 € (≈ 0,75 Md€ d'économies) ; recul à 70 + 70 €. S24 [estimation, presse citant Le Monde]

### 6.2 Rendements et personnes au plafond

| Indicateur | Valeur | Source |
|---|---|---|
| Moindres dépenses générées par franchises + PF, tous régimes | **2,5 Md€** | 2025 ; Cour des comptes RALFSS mai 2026 via S24 [estimation, relayé] |
| Hausse des plafonds 50 → 70 € | **0,3 Md€** en 2026 (impact ONDAM), **0,4 Md€** en 2027 | S1, S2 [officiel] |
| Assurés soumis aux franchises et PF | ≈ 48 M | S24 [estimation] |
| Assurés atteignant la **tranche 46-50 €** (proches du plafond de 50 €) | **33 %** pour les franchises, **21 %** pour les PF | 2025 ; Cour des comptes via S24 [estimation, relayé] |
| Montant moyen acquitté (franchises + PF) | ALD **78 €/an** vs non-ALD 41 €/an (après doublement 2024) ; ~1/3 des personnes au plafond ont plus de 68 ans | Cour des comptes via S24 [estimation] |
| Part des franchises/PF dans le RAC AMC moyen | ≈ 20 € sur 150 € (≈ 20 % du RAC des D2-D5) | 2023 ; S11 [officiel] |
| Rendement du doublement 2024 | non lu dans une source primaire | — |

---

## Données prêtes pour le modèle

```json
{
  "_meta": {
    "fichier": "04-sante-donnees.md", "version": "v1 2026-11-21", "unite_par_defaut": "Md€ courants",
    "sources": "codes S1-S26 du fichier ; tags dans le texte"
  },
  "aggregats": {
    "cofog_sante_2024_mdeur": {"value": 261, "src": "Insee IP 2093"},
    "ondam": {
      "2025_constate": {"total": 265.4, "soins_ville": 113.7, "etab_sante": 109.4, "pa": 17.3, "ph": 15.6, "fir": 6.1, "autres": 3.3, "evol_pct": 3.4, "src": "S3"},
      "2026_lfss_vote": {"total": 274.4, "evol_pct": 3.1, "src": "S1 exposé", "sous_objectifs": null, "note": "sous-objectifs loi promulguée non lus"},
      "2026_nouvelle_lecture_an": {"total": 274.3, "soins_ville": 117.4, "etab_sante": 112.8, "pa": 18.3, "ph": 16.0, "fir": 6.4, "autres": 3.3, "src": "S4"},
      "2026_rectifie_plfss27": {"total": 273.3, "soins_ville": 117.4, "etab_sante": 112.6, "pa": 18.2, "ph": 16.0, "fir": 6.0, "autres": 3.3, "evol_pct": 2.8, "src": "S1", "statut": "non adopté"},
      "2027_plfss_initial": {"total": 278.7, "soins_ville": 118.3, "etab_sante": 116.0, "pa": 18.8, "ph": 16.3, "fir": 5.9, "autres": 3.4, "evol_pct": 2.0, "src": "S1", "statut": "projet"},
      "2027_senat_1re_lecture": {"total": 277.9, "src": "S5 presse"},
      "2027_tendanciel_pct": {"value": 3.4, "src": "S1"},
      "2027_economies": {"brutes": 5.1, "depenses_nouvelles": 1.2, "nettes": 3.9, "produits_sante": 2.1, "ij": 1.0, "transferts_amc_taux": 0.7, "transfert_amc_hopital": 0.5, "efficience_etab": 0.9, "autres_ville": 0.3, "src": "S1,S2"},
      "2028_2030_evol_pct": {"value": 2.9, "src": "S1"}
    },
    "branche_maladie_solde": {"2024": -13.8, "2025": -15.9, "2026": -12.5, "2026_lfss_initiale": -13.8, "2027": -7.8, "2028": -7.8, "2029": -7.2, "2030": -6.3, "src": "S1,S9"},
    "branche_maladie_depenses": {"2025": 262.6, "2026": 271.0, "2027": 277.1, "src": "S1"},
    "csbm": {"2025": 256.5, "2024_ed2026": 249.7, "pct_pib_2025": 8.6, "evol_2025_pct": 2.7, "src": "S7"},
    "dcsi": {"2025": 353.2, "pct_pib_2025": 11.8, "par_hab_eur": 5130, "src": "S7,S26"},
    "financement_csbm_2025": {"secu": 201.6, "apu_hors_secu": 1.7, "oc": 33.5, "menages": 19.7, "parts_pct": {"secu": 78.6, "apu": 0.7, "oc": 13.1, "menages": 7.7}, "src": "S7 ; parts [calcul]"},
    "financement_dcsi_2025": {"secu": 249.2, "apu_hors_secu": 24.3, "oc": 43.4, "menages": 34.1, "entreprises": 2.2, "part_publique_pct": 77.4, "src": "S7"},
    "postes_2025": {
      "hopital": 124.1, "hopital_public": 96.2, "hopital_prive": 27.9, "soins_ville_courants": 57.9,
      "generalistes": 12.1, "specialistes": 11.8, "infirmiers_hors_sld": 5.8, "kine_hors_sld": 6.7,
      "transports": 6.9, "medicaments_ambu_nets": 34.9, "remises_ambu": 6.2, "medicaments_total_nets": 43.9,
      "dispositifs_medicaux": 22.0, "soins_longue_duree": 69.9, "prevention": 9.2, "gestion": 17.6,
      "evol_pct": {"hopital": 2.8, "generalistes": 6.0, "specialistes": 4.7, "infirmiers": -1.9, "kine": 4.7, "transports": -0.1, "medicaments": 1.3, "dm": 3.1, "sld": 4.7},
      "src": "S7"
    }
  },
  "depense_par_age": {
    "dcsi_par_hab_2025_eur": {"0-19": 1853, "20-59": 3073, "60-74": 7303, "75+": 17300, "src": "[calcul] S7 fiche 31 x S25", "note": "inclut soins de longue durée"},
    "dcsi_par_tranche5_2025_eur": {"<1": 7891, "1-4": 1374, "5-9": 1312, "10-14": 1783, "15-19": 1849, "20-24": 1883, "25-29": 2324, "30-34": 2659, "35-39": 2720, "40-44": 2850, "45-49": 3257, "50-54": 3943, "55-59": 4694, "60-64": 5885, "65-69": 7265, "70-74": 9018, "75-79": 10942, "80-84": 14786, "85-89": 22079, "90-94": 32576, "95+": 46558, "src": "S7"},
    "masses_2025_mdeur": {"0-24": {"csbm": 29.7, "sld": 2.6, "dcsi": 36.2}, "25-64": {"csbm": 103.8, "sld": 7.9, "dcsi": 122.2}, "65+": {"csbm": 122.9, "sld": 59.5, "dcsi": 194.8}, "src": "S7"},
    "csbm_par_hab_2025_eur": {"0-24": 1520, "25-64": 3030, "65+": 8100, "src": "[calcul] S7 x S25"},
    "ines_omar_2023_eur_par_personne": {
      "tranches": ["0-19", "20-39", "40-59", "60-69", "70+"],
      "depense": [1078, 1705, 2731, 5012, 7738],
      "rac_amo": [360, 376, 662, 826, 1098],
      "rac_amc": [72, 81, 152, 222, 289],
      "ensemble": {"depense": 3154, "rac_amo": 612, "rac_amc": 146},
      "src": "S11 fiche 14", "note": "champ remboursable individualisable, hors SLD ; à privilégier pour les personas"
    }
  },
  "concentration": {
    "top10pct_part_depense": {"value": 0.67, "annee": 2017, "src": "S18", "note": "« deux tiers »"},
    "top10pct_par_poste": {"hopital": 0.67, "pharmacie": 0.66, "specialistes": 0.41, "generalistes": 0.32, "annee": 2017, "src": "S18"},
    "top5pct_part_depense": null, "top1pct_part_depense": null,
    "chroniques_2024": {"part_depense": 0.63, "part_population": 0.38, "src": "S9"},
    "sans_pathologie_2024": {"part_population": 0.53, "depense_moy_eur": 390, "part_depense_calc": 0.066, "src": "S9 ; part [calcul]"},
    "ald": {"personnes_m_2023": 14.1, "part_pop": 0.209, "depense_remb_mdeur_2023": 135.2, "part_remb": 0.668, "exoneration_tm_mdeur_2024": 16.1, "projection_2035_m": 18.0, "src": "S10,S8"},
    "rac_amo_extremes_2017_eur": {"top10": 2200, "top1": 5400, "top0_1": 10000, "src": "S19"},
    "rac_amc_2023_eur": {"80pct_bas": 40, "top20": 580, "top10": 910, "ald_moy": 240, "ald_top20": 866, "src": "S11"}
  },
  "rac": {
    "par_decile_2023_eur_par_personne": {
      "deciles": ["D1","D2","D3","D4","D5","D6","D7","D8","D9","D10"],
      "rac_amo": [502, 506, 554, 540, 605, 648, 646, 654, 669, 799],
      "rac_amc": [80, 105, 120, 122, 131, 153, 155, 167, 183, 248],
      "src": "S11 fiche 14"
    },
    "par_menage_2023_eur": {"rac_amc_D1": 170, "rac_amc_D2": 220, "rac_amc_D10": 540, "menage_moins65": 260, "menage_65plus": 420, "src": "S11 fiche 15"},
    "taux_effort_2023_pct": {
      "ensemble_par_decile": [13.5, 13.3, 14.0, 13.9, 14.1, 14.3, 14.5, 15.0, 15.2, 14.4],
      "financement_amo_par_decile": [9.0, 8.5, 9.1, 9.5, 10.0, 10.5, 11.0, 11.8, 12.4, 12.6],
      "menages_moins65_par_decile": [13.1, 13.8, 14.8, 15.0, 15.5, 15.8, 15.8, 16.1, 16.7, 16.0],
      "menages_65plus": {"D1": 15, "D10": 10, "moyenne": 11},
      "src": "S11 fiche 15 ; 65+ arrondis du texte"
    },
    "rac_par_hab_mesures": {"ines_omar_2023": 150, "comptes_sante_2023": 280, "dcsi_2025": 495, "csbm_2024_ed2025": 292}
  },
  "complementaire": {
    "sans_complementaire_pct_2023": 3.4, "sans_complementaire_pauvres_pct_2023": 7.0,
    "couverture_2023_pct": {"entreprise_fp": 44, "individuel": 42, "c2s": 11, "retraites_en_individuel": 91},
    "c2s_beneficiaires_m": {"2024-12": 7.79, "2025-06": 7.88, "gratuite_2025-06": 6.09, "participative_2025-06": 1.79, "src": "S21"},
    "primes_mensuelles_2023_eur": {
      "individuel": {"20": 36.3, "40": 61.7, "60": 94.0, "65": 100.4, "75": 122.6, "85": 140.1},
      "collectif_tout_age": 74.7,
      "src": "S15"
    },
    "primes_annuelles_menage_2023_eur": {"moyenne": 1270, "D1": 530, "D2": 910, "D3": 1210, "D10": 1630, "src": "S11 fiche 15"},
    "hausse_primes_2026_pct": {"individuel": 4.3, "collectif": 4.7, "src": "Mutualité via presse [estimation]"},
    "marche_oc_2024_mdeur": {"cotisations": 46.5, "prestations": 36.8, "ratio_prestations_cotisations": 0.79, "src": "S16"},
    "contribution_exceptionnelle_oc_mdeur": {"2026": 1.1, "2027_proposee": 1.1, "src": "S1"},
    "transfert_1mdeur": {
      "cout_moyen_menage_eur": 35,
      "cout_q1_eur": {"tm_consult": 23, "tm_dentaire": 21, "tm_medic": 21, "pf": 20, "franchises": 21, "prelevements": 11},
      "cout_mauvaise_sante_eur": {"tm_consult": 30, "tm_dentaire": 31, "tm_medic": 41, "pf": 44, "franchises": 49, "prelevements": 21},
      "par_age_quintile_eur": {
        "quintiles": ["Q1","Q2","Q3","Q4","Q5"],
        "moins65": {"prelevements": [12,24,36,51,99], "tm_consult": [23,37,40,42,43], "tm_dentaire": [19,33,37,42,44], "tm_medic": [14,24,27,29,31], "pf": [15,30,33,36,38], "franchises": [15,28,30,30,32]},
        "65plus": {"prelevements": [6,10,14,20,35], "tm_consult": [23,30,34,36,37], "tm_dentaire": [24,34,38,39,42], "tm_medic": [42,56,60,62,63], "pf": [33,44,51,53,52], "franchises": [38,53,59,59,55]}
      },
      "hausse_prime_par_beneficiaire_eur_milieu_gamme": {
        "collectif_18plus": {"tm_consult": 14.9, "tm_dentaire": 19.3, "tm_medic": 13.3},
        "indiv_18_39": {"tm_consult": 13.0, "tm_dentaire": 12.2, "tm_medic": 12.9},
        "indiv_40_54": {"tm_consult": 17.2, "tm_dentaire": 16.6, "tm_medic": 14.4},
        "indiv_55_64": {"tm_consult": 18.6, "tm_dentaire": 21.2, "tm_medic": 24.8},
        "indiv_65_74": {"tm_consult": 19.5, "tm_dentaire": 22.0, "tm_medic": 32.6},
        "indiv_75plus": {"tm_consult": 19.4, "tm_dentaire": 18.4, "tm_medic": 40.7},
        "note": "constante + coefficient de régression, € par bénéficiaire et par an, hors frais de gestion"
      },
      "regle_hausse_cotisations_pct_par_mdeur": {"sans_frais": 2.2, "avec_frais_79pct": 2.7, "src": "[calcul]/[hypothèse]"},
      "src": "S12"
    }
  },
  "ij": {
    "maladie_mdeur": {"2023_rg": 10.2, "2024_regimes_base": 12.1, "2025_calc": 12.4},
    "maladie_plus_atmp_mdeur": {"2025": 17.8, "2025_tresor_prive_contractuels": 18.0},
    "atmp_mdeur_2025": 5.4, "toutes_ij_regimes_base_2024": 21.4, "complements_oc_2024": 7.4,
    "croissance_pct": {"2010_2019_an": 2.9, "2019_2023_an": 6.4, "2024": 7.0, "2025_maladie_atmp": 4.6},
    "part_sinistralite_hausse": 0.40,
    "2023_rg": {"journees_m": 286, "arrets_m": 8.4, "beneficiaires_m": 5.9, "assures_m": 21, "taux_recours": 0.28, "jours_par_beneficiaire": 48, "ij_moyenne_jour_eur": 35.7, "duree_moy_arret_j": 35.7},
    "jours_par_salarie_calc": 13.6,
    "structure": {"arrets_moins8j": {"part_arrets": 0.47, "part_depense": 0.04}, "arrets_plus6mois": {"part_arrets": 0.07, "part_depense": 0.45}, "arrets_moins30j": {"part_arrets": 0.75, "part_depense": 0.17}},
    "age": {"50plus": {"part_arrets": 0.29, "part_depense": 0.42}, "moins35": {"part_arrets": 0.33, "part_depense": 0.22}, "duree_moy_60plus_j": 72, "duree_moy_55_59_j": 54},
    "regles": {"taux_remplacement_brut": 0.50, "plafond_smic": 1.4, "carence_prive_j": 3, "carence_contractuels_publics_j": 3, "carence_fonctionnaires_j": 1, "fonctionnaires_cmo_3premiers_mois_pct": 90},
    "fonction_publique_absences_mdeur_2022": 15,
    "mesures_2027": {"economie_ij": 1.0, "csg_ij_plus3pts": 0.4, "fiscalisation_ij_plf": 1.0, "prescription_12mois": 0.1, "plafond_atmp_1_8smic": 0.2, "transfert_ij_maternite_famille": 1.3},
    "src": "S3,S8,S9,S10,S17,S22,S1,S2"
  },
  "franchises": {
    "franchise_boite_eur": 1.0, "franchise_acte_paramedical_eur": 1.0, "franchise_transport_eur": 4.0,
    "plafond_jour_paramedical_eur": 4.0, "plafond_jour_transport_eur": 8.0, "plafond_jour_medicaments": null,
    "participation_forfaitaire_eur": 2.0, "plafond_jour_pf_eur": 8.0,
    "plafond_annuel_franchises_eur": {"avant_2026-10-01": 50, "depuis_2026-10-01": 70},
    "plafond_annuel_pf_eur": {"avant_2026-10-01": 50, "depuis_2026-10-01": 70},
    "indexation_inflation_des": "2028-01-01",
    "exoneres": ["mineurs", "femmes enceintes > 6 mois", "C2S", "victimes de terrorisme"],
    "rendement_total_mdeur_2025": 2.5,
    "rendement_hausse_plafonds_mdeur": {"2026": 0.3, "2027": 0.4},
    "part_assures_tranche_46_50eur": {"franchises": 0.33, "pf": 0.21},
    "assures_soumis_m": 48,
    "montant_moyen_eur": {"ald": 78, "non_ald": 41},
    "part_rac_amc_moyen_eur": 20,
    "src": "S23,S24,S1,S2,S11 ; Cour des comptes relayée [estimation]"
  }
}
```

## Toujours manquant

1. **Part du top 1 % et du top 5 %** des consommants dans la dépense remboursée *totale* : non publiée dans les sources lues (seulement top 10 % ≈ 2/3 en 2017
   et parts par poste). L'outil de datavisualisation DREES (ER 1251) ou la cartographie CNAM détaillée pourraient la fournir.
2. **Sous-objectifs de l'ONDAM 2026 dans la loi promulguée** (n° 2025-1403) : non lus sur Légifrance ; seul le total 274,4 Md€ est confirmé.
3. **COFOG** : ventilation des 261 Md€ « Santé » (hôpital, ville, produits) et classement des IJ (07 vs 10.1) non vérifiés dans les tableaux Insee.
4. **IJ maladie 2025** exactes par périmètre (seul un calcul ≈ 12,4 Md€) ; IJ par secteur d'activité en montants (ER 1321, tableau complémentaire I) ;
   nombre de journées 2024-2025 ; jours d'absence par agent public.
5. **Franchises** : rendement du doublement de 2024 ; part exacte des assurés **au** plafond (et cumulant les deux) ; rendement en année pleine des plafonds à 70 € ;
   chiffres de la Cour des comptes (RALFSS mai 2026) non lus dans le rapport lui-même.
6. **Primes de complémentaire 2025-2026 par âge** (enquête OC 2025 non encore publiée) ; hausses 2026/2027 seulement via la Mutualité et des cabinets.
7. **Contenu détaillé des 4 décrets TM du 21 août 2026** (1,2 Md€ : quels taux, quels postes) — utile pour simuler leur effet par persona.
8. **RAC et dépenses par âge croisés avec le niveau de vie** en valeurs (graphique 3 de la fiche 14 CS 2026 : seul le point 70+ C1 = 191 € est lu).
9. **Rémunération à 90 % des fonctionnaires en congé maladie** : texte (LF 2025) non lu ; à confirmer.
10. Rapport OC 2025 (DREES) relu via résumé seulement (46,5 / 36,8 Md€).

## Sources secondaires
- Weka, LFSS 2026 (ONDAM +3,1 %, 274,4 Md€) — https://www.weka.fr/actualite/sante/article/lfss-2026-loin-de-faire-l-unanimite-l-unps-s-interroge-208602/
- Caducée, PLFSS 2027 : 5,1 Md€ d'économies — https://www.caducee.net/actualite-medicale/16984/plfss-2027-ou-le-gouvernement-veut-trouver-5-1-milliards-d-euros-d-economies-sur-la-sante.html
- DREES, page jeux de données primes 2023 — https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/250923_DATA_organismes-couvertures-compl%C3%A9mentaires-sant%C3%A9
- DREES, panorama CS 2026 (page) — https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/panoramas-de-la-drees/261105_complementaire-sante
- DREES, CNS éd. 2025, fiche 18 — https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/CNS%20-%20Fiche%2018%20-%20Le%20financement%20de%20la%20consommation%20de%20soins%20et%20de%20biens%20m%C3%A9dicaux.pdf
- Public Sénat, Mutuelles : hausses 2026-2027 — https://www.publicsenat.fr/actualites/sante/mutuelles-pourquoi-les-cotisations-des-assures-devraient-encore-augmenter-en-2026-voire-en-2027
- Public Sénat, jour de carence fonction publique — https://www.publicsenat.fr/actualites/economie/arrets-maladie-les-senateurs-augmentent-a-trois-jours-le-delai-de-carence-dans-la-fonction-publique
- Portail de la fonction publique, congés pour raison de santé — https://www.fonction-publique.gouv.fr/etre-agent-public/ma-protection-sociale/conges-pour-raison-de-sante
- France Assos Santé, PLFSS 2027 — https://france-assos-sante.org/communique_presse/plfss-2027-51-milliards-deuros-deconomies-mais-un-cout-toujours-plus-lourd-pour-les-usagers-de-la-sante/
- Le Quotidien du médecin / Vidal, RAC 150 € (relais S11) — https://www.lequotidiendumedecin.fr/liberal-soins-de-ville/assurance-maladie/reste-charge-en-sante-150-euros-en-moyenne-plus-de-910-euros-pour-les-plus-exposes
