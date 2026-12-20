# Boussole budgétaire — Prélèvements sociaux et fiscaux sur les pensions (v1, 22 nov. 2026)

> Complète `02-pensions-donnees.md` §3 (effectifs par taux de CSG) et `03-pensions-regles-leviers.md` (barème 2026, abattement de 10 %), sans les répéter.
> Question des utilisateurs : « Qui est exonéré, et pourquoi ? Pourquoi plusieurs taux ? Quelles raisons derrière ? »

**Tags** (conventions de `02`) : **[officiel]** = texte, administration, DSS/CCSS, DREES, Cour des comptes, rapports parlementaires ; **[estimation]** = tiers (IPP, OFCE, presse) ; **[calcul]** = calcul simple de notre part sur données sourcées ; **[hypothèse]** = paramètre choisi pour le modèle ou un exemple ; **[à vérifier]** = non confirmé dans une source primaire.

**Champ** : les taux et effectifs ci-dessous portent sur les **résidents fiscaux en France**. Les non-résidents relèvent d'un autre régime (§2.3).

---

## Sources principales (lues)

| Code | Source | URL |
|---|---|---|
| P1 | Service-public.fr, *CSG et CRDS sur les revenus d'activité et de remplacement* (F2971), barème 2026 | https://www.service-public.fr/particuliers/vosdroits/F2971 |
| P2 | DSS, instruction du 11/12/2025, *Modalités d'assujettissement des prélèvements sociaux sur les revenus de remplacement au 1/1/2026* (annexes 1 à 3) | https://legislation.lassuranceretraite.fr/Pdf/instruction_ministerielle_11122025.pdf |
| P3 | Cnav, circulaire 2024-35 du 17/12/2024 (CSG, CRDS, Casa au 1/1/2025) | https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2024_35_17122024.pdf |
| P4 | AN, question écrite n° 25141, réponse au JO du 28/07/2020 (cotisation maladie de 1 %) | https://questions.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE25141.pdf |
| P5 | Service des retraites de l'État (SRE), *Prélèvements et exonérations* et *Ma pension à l'étranger – prélèvements* | https://retraitesdeletat.gouv.fr/retraite/le-paiement-de-ma-retraite/prelevements-et-exonerations ; https://retraitesdeletat.gouv.fr/retraite/ma-pension-etranger/prelevements |
| P6 | Cleiss, *Retraite dans l'UE-EEE-Suisse* | https://www.cleiss.fr/particuliers/partir/retraite/ue-eee-suisse_1.html |
| P7 | Rapport à la Commission des comptes de la Sécurité sociale (CCSS), mai 2026, fiche 1.3 « La CSG » | https://www.securite-sociale.fr/files/live/sites/SSFR/files/medias/CCSS/2026/CCSS%20mai%202026_assembl%C3%A9_V2.pdf |
| P8 | IPP, barèmes, *CSG sur les revenus de remplacement* (historique 1991-2025) | https://www.ipp.eu/baremes-ipp/prelevements-sociaux/prelevements_sociaux.contributions_sociales.csg.remplacement/table |
| P9 | Étude d'impact du projet de loi « mesures d'urgence économiques et sociales » (déc. 2018), art. 3 | https://www.assemblee-nationale.fr/dyn/15/textes/l15b1516_etude-impact.pdf |
| P10 | IPP, Note n° 129, *Mise à contribution des retraités* (sept. 2026, TAXIPP) | https://www.ipp.eu/wp-content/uploads/2026/09/Note_contribution_retraites_129.pdf |
| P11 | Service-public.fr, *Qu'est-ce que le revenu fiscal de référence ?* (F13216) | https://www.service-public.fr/particuliers/vosdroits/F13216 |
| P12 | BOFiP, BOI-IR-BASE-40 (abattement personnes âgées, art. 157 bis CGI) | https://bofip.impots.gouv.fr/bofip/2036-PGP.html/identifiant%3DBOI-IR-BASE-40-20260407 |
| P13 | Public Sénat, 20/11/2025, *Le Sénat rétablit le gel du barème de la CSG* | https://www.publicsenat.fr/actualites/parlementaire/budget-de-la-secu-le-senat-retablit-le-gel-du-bareme-de-la-csg |
| P14 | Journal du Net, 04/11/2026, seuils CSG 2027 | https://www.journaldunet.com/patrimoine/finances-personnelles/1557483-hf1-retraites-seuils-csg-2027/ |
| P15 | OFCE (P. Madec), billets de janv. 2025 (abattement) et juill. 2025 (« Stop à la dette ») | https://ofce.sciences-po.fr/blog2024/fr/2025/20250109_PM/abattement.fr.pdf ; https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250718_PIM/post_retraites.fr.pdf |
| P16 | Sénat, question écrite 2015 sur la Casa (création, affectation) | https://www.senat.fr/questions/base/2015/qSEQ150114579.html |
| P17 | Public Sénat, 18/11/2026, PLFSS 2027 après le Sénat | https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-securite-sociale-les-modifications-a-retenir-apres-le-passage-du-projet-de-loi-au-senat |
| — | Données DREES (EIR 2020, EACR 2024, minimum vieillesse) | déjà citées dans `02` (S2, S3, S4) |

---

## 1. Barème 2026 : qui paie quoi

### 1.1 Les quatre « paliers » de prélèvements sur une pension (résidents) — [officiel] P1, P2

| Palier | CSG | dont déductible de l'IR | CRDS | Casa | Cotisation maladie 1 % (sur la complémentaire) | **Total sur la pension de base** | **Total sur la complémentaire** |
|---|---|---|---|---|---|---|---|
| Exonéré | 0 % | — | 0 % | 0 % | 0 % | **0 %** | **0 %** |
| Taux réduit | 3,8 % | 3,8 | 0,5 % | 0 % | 0 % | **4,3 %** | **4,3 %** |
| Taux médian | 6,6 % | 4,2 | 0,5 % | 0,3 % | 1 % | **7,4 %** | **8,4 %** |
| Taux normal | 8,3 % | 5,9 | 0,5 % | 0,3 % | 1 % | **9,1 %** | **10,1 %** |

- Tous les prélèvements portent sur la **pension brute totale** (base + complémentaire), sauf la cotisation maladie de 1 % (complémentaire seulement). Seule la majoration pour tierce personne est exclue de l'assiette (P3).
- **Ce que chaque prélèvement finance** :
  - **CSG** : Sécurité sociale. Ventilation 2026 du taux de 8,3 % : maladie 2,55 pts, vieillesse 2,94 pts (ex-FSV, supprimé en 2026), autonomie/CNSA 2,08, famille 0,28, Cades 0,45 (total 8,30). Ventilation du taux réduit de 3,8 % : maladie 1,27, CNSA 2,08, Cades 0,45 (total 3,80). [officiel] P7, tableau 4. *La ventilation publiée pour 6,6 % ne totalise pas 6,6 % : on ne la reprend pas.*
  - **CRDS** : remboursement de la dette sociale (Cades).
  - **Casa** (contribution additionnelle de solidarité pour l'autonomie) : financement de la perte d'autonomie, versée à la CNSA. Créée par l'art. 17 de la LFSS 2013 et prélevée à 0,3 % sur les pensions depuis le 1/4/2013 [officiel] P16. Une question parlementaire évoque un taux de 0,15 % en 2013 [à vérifier].
  - **Cotisation maladie 1 %** : Assurance maladie (Cnam) [officiel] P4.
- **Part déductible** : la part déductible de la CSG est soustraite du revenu imposable à l'IR. Le reste (2,4 pts aux taux médian et normal) est imposé comme du revenu. La CRDS et la Casa ne sont pas déductibles [officiel] P1, P10.

### 1.2 La cotisation maladie de 1 % : qui paie, pourquoi — [officiel] P4, P2, P9

- Elle est due sur les « pensions de retraite servies par un autre régime que celui des retraites de base et qui ont bénéficié d'un financement de l'employeur », **principalement Agirc-Arrco** (P4). La DSS la décrit comme due « sur les avantages de retraite autres que ceux servis par les organismes du régime général » (P2, note **).
- **Exonérés** : les retraités au taux réduit ou exonérés de CSG, soit **40 % des retraités** en 2020 (P4). La part déductible de cette cotisation suit son régime.
- **Pourquoi elle existe** : jusqu'en 1997, la cotisation maladie des retraités était de 2,8 % sur les pensions de base et de 3,8 % sur les complémentaires. En 1998, 2,8 points ont été remplacés par une hausse de CSG (de 3,4 % à 6,2 %). La cotisation sur la base a disparu, celle sur les complémentaires est restée à 1 % (P4). Selon le gouvernement, elle compense le fait que la CSG des retraités reste inférieure de 0,9 point à celle des actifs (8,3 contre 9,2 %) (P4).
- **Rendement** : « plus de 800 M€ » (2020) [officiel] P4. Pas de chiffre plus récent trouvé.
- **Fonctionnaires** : la page du SRE ne mentionne pas cette cotisation sur les pensions de l'État (P5) [à vérifier].
- **Alsace-Moselle** : cotisation de **1,30 %** au régime local sur la pension, exonérée si la pension est exonérée de CSG [officiel] P5 (pensions de l'État ; base et taux des autres régimes non vérifiés).

### 1.3 Seuils de revenu fiscal de référence (RFR) 2026, métropole — [officiel] P1, P2

Le taux 2026 dépend du **RFR 2024** (avis d'impôt 2025), comparé à un seuil qui dépend du nombre de parts.

| Parts | Exonéré si RFR ≤ | Taux réduit 3,8 % si RFR ≤ | Taux médian 6,6 % si RFR ≤ | Taux normal 8,3 % si RFR > |
|---|---|---|---|---|
| 1 | 13 048 € | 17 057 € | 26 472 € | 26 472 € |
| 1,25 | 14 790 € | 19 335 € | 30 005 € | 30 005 € |
| 1,5 | 16 532 € | 21 612 € | 33 538 € | 33 538 € |
| 1,75 | 18 274 € | 23 890 € | 37 071 € | 37 071 € |
| 2 | 20 016 € | 26 167 € | 40 604 € | 40 604 € |
| 2,5 | 23 500 € | 30 722 € | 47 670 € | 47 670 € |
| 3 | 26 984 € | 35 277 € | 54 736 € | 54 736 € |
| + ½ part | + 3 484 € | + 4 555 € | + 7 066 € | — |
| + ¼ part | + 1 742 € | + 2 278 € | + 3 533 € | — |

- **Outre-mer** (1 part) : Guadeloupe, Martinique, Réunion : 15 437 / 18 661 / 26 472 € ; Guyane : 16 141 / 19 546 / 26 472 €. À **Mayotte**, la CSG ne s'applique pas aux revenus de remplacement [officiel] P2, P3.
- **Revalorisation** : chaque 1er janvier, selon l'inflation hors tabac de l'avant-dernière année. Pour 2026, c'est **+1,8 %** (inflation 2024) [officiel] P2, P3. Seuils 2025 (1 part) : 12 817 / 16 755 / 26 004 € (P10). Pour 2027, la presse donne **+0,9 %**, soit 13 165 / 17 210 / 26 709 € pour 1 part et 20 196 / 26 402 / 40 968 € pour 2 parts [estimation] P14, en attendant l'instruction DSS.
- **Conflit** : `03` indique 26 471 € pour le seuil du taux normal (1 part). Service-public et la DSS donnent **26 472 €**. On retient 26 472 €.

### 1.4 Règle des deux ans (« lissage ») — [officiel] P2 annexes 1 et 3, P1

- Instituée par la **LFSS 2019**. On ne passe d'un taux **≤ 3,8 %** à **6,6 % ou 8,3 %** que si le RFR a dépassé le plafond du taux réduit **deux années de suite** : RFR N-2 **et** RFR N-3, soit 2024 et 2023 pour 2026. Sinon, on reste à 3,8 %.
- Elle **ne joue pas** pour la sortie de l'exonération : un RFR 2024 entre 13 048 et 17 057 € donne 3,8 % dès 2026, même si le RFR 2023 était exonéré. Elle ne joue pas non plus à la baisse : un RFR qui baisse fait baisser le taux immédiatement.
- Exemple 1 part (P2, annexe 3) : RFR 2023 < 16 756 € et RFR 2024 ≥ 26 472 € → **3,8 % (lissage)**. RFR 2023 ≥ 16 756 € et RFR 2024 ≥ 26 472 € → **8,3 %**.
- **Conflit dans P2** : le corps de l'instruction dit que la condition des deux ans « est applicable également à la CASA et à la cotisation d'assurance maladie sur les retraites complémentaires ». Une note du tableau de l'annexe 2 dit au contraire que « la cotisation maladie ne fait pas l'objet du dispositif d'atténuation […] et est due sur la seule base du RFR 2023 ». Non tranché.
- **Nouveaux retraités** : si la DGFiP n'a pas transmis de RFR et que l'assuré ne le fournit pas l'année de liquidation, la caisse applique **le taux plein de 8,3 %**, puis régularise [officiel] P2.
- **Décalage** : le taux reflète des revenus vieux de deux ans. La première ou la deuxième année de retraite, le RFR contient encore des salaires, d'où un taux souvent plus élevé que plus tard.

### 1.5 Comparaison avec les actifs et les chômeurs — [officiel] P1, P2, P8

| Revenu | CSG | dont déductible | CRDS | Assiette |
|---|---|---|---|---|
| Salaires | 9,2 % | 6,8 | 0,5 % | 98,25 % du brut (abattement de 1,75 % jusqu'à 4 PASS) |
| Pensions (taux normal) | 8,3 % | 5,9 | 0,5 % (+ Casa 0,3 + maladie 1 % sur la complémentaire) | 100 % du brut |
| Allocations chômage | 0 / 3,8 / 6,2 % selon le RFR | 3,8 | 0,5 % | 98,25 % ; prélèvements réduits si l'allocation passe sous le Smic |
| Indemnités journalières | 6,2 % | 3,8 | 0,5 % | — |

- **[calcul]** : pour 100 € bruts, un salarié paie 9,53 € de CSG + CRDS (9,7 % × 98,25 %). Un retraité au taux normal paie 9,1 €, plus 0,3 € de maladie si 30 % de sa pension est complémentaire, soit **≈ 9,4 €**. L'écart au taux normal est donc faible. Avec la même méthode (tous prélèvements du retraité contre CSG + CRDS du salarié), il est d'environ 1,8 point au taux médian (9,53 contre 7,7) et d'environ 5,2 points au taux réduit (9,53 contre 4,3).
- Les actifs paient en plus des cotisations vieillesse (contributives). Depuis 2018, ils ne paient plus de cotisation salariale maladie ni chômage, hors Alsace-Moselle (§3.1).

---

## 2. Qui est exonéré, et pourquoi

### 2.1 Les cinq voies d'exonération (résidents) — [officiel] P1, P3, P5

1. **RFR sous le seuil** (13 048 € pour 1 part en 2026), soit environ 1 246 € bruts/mois de pension pour une personne seule sans autre revenu [calcul, §5]. C'est le cas général.
2. **Allocataires de prestations sous condition de ressources** : ASPA (minimum vieillesse) et ASI (allocation supplémentaire d'invalidité). Ces allocations sont elles-mêmes exonérées, et le SRE ajoute une exonération pour quiconque « bénéficie d'un avantage de vieillesse ou d'invalidité attribué sous condition de ressources » (P5). En 2018, l'étude d'impact range dans la tranche exonérée les « titulaires d'un avantage non contributif de vieillesse » (P9).
3. **Prestations exonérées par nature** : majoration pour tierce personne, pensions militaires d'invalidité et des victimes de guerre, retraite du combattant, part des pensions d'orphelin correspondant aux prestations familiales (P5).
4. **Non-résidents fiscaux** : pas de CSG, de CRDS ni de Casa, mais une **cotisation maladie** s'ils sont couverts par l'Assurance maladie française (§2.3).
5. **Mayotte** : pas de CSG sur les revenus de remplacement (P3).

**Pensions d'invalidité** : même barème à quatre taux que les retraites (P1). Ne sont exonérées par nature que l'ASI et les pensions militaires d'invalidité.

### 2.2 Pourquoi on peut être exonéré sans être « pauvre » (à expliquer dans l'app)

Le critère est le **RFR du foyer fiscal**, pas la pension individuelle. Quatre mécanismes en découlent :

- **Effet foyer.** Le seuil grimpe avec les parts. Une pension de 1 600 € bruts seule donne le taux réduit (§5). La même pension, avec un conjoint sans revenu (2 parts), donne un RFR ≈ 16,8 k€ < 20 016 €, donc **exonération** [calcul, hypothèses du §5]. À l'inverse, une petite pension dont le conjoint a une grosse pension est taxée au taux du couple. D'où le chevauchement des distributions : le **9e décile** de pension des exonérés est à **1 371 €**, et le 1er décile des retraités au taux plein à 897 € (EIR 2020, `02` §3.1) [officiel].
- **Effet du décalage de deux ans.** Le taux suit le RFR N-2. Une baisse de revenus se voit avec retard, de même qu'une hausse (et le lissage la retarde encore).
- **Ce que le RFR compte.** Il part du revenu net imposable, donc **après l'abattement de 10 % sur les pensions**. Il ajoute les revenus soumis à un prélèvement libératoire, dont les **revenus de capitaux mobiliers au PFU**, l'abattement de 40 % sur les dividendes, certaines charges déduites (épargne retraite) et les plus-values immobilières taxables [officiel] P11. **Les revenus du capital au PFU entrent donc dans le RFR.** Ce qui n'est pas un revenu déclaré n'y entre pas : intérêts des livrets exonérés (Livret A, LDDS, LEP), gains d'assurance-vie non rachetés, plus-values latentes, loyer implicite des propriétaires occupants [à vérifier contre l'art. 1417 IV CGI]. Un retraité au patrimoine important mais peu générateur de revenus déclarés peut donc être exonéré.
- **Abattement « personnes âgées » (art. 157 bis CGI).** Pour les revenus 2025, il s'élève à 2 822 € si le revenu net global ≤ 17 670 €, et à 1 411 € entre 17 670 et 28 430 € (doublé si les deux conjoints ont 65 ans ou plus) [officiel] P12. S'il réduit le RFR (point non confirmé, voir « Toujours incertain »), le seuil d'exonération d'un retraité seul de plus de 65 ans sans autre revenu passe d'environ 1 246 € à **≈ 1 515 € bruts/mois** [calcul].

### 2.3 Les non-résidents — [officiel] P5, P6

- **Pas de CSG, CRDS ni Casa**, mais une **cotisation d'assurance maladie** (art. L131-9 CSS) **s'ils restent à la charge de l'Assurance maladie française**, typiquement avec un formulaire S1 dans l'UE, l'EEE ou la Suisse.
  - Régime général : **3,2 % sur la pension de base** et **4,2 % sur la complémentaire**.
  - Indépendants : **7,1 %**.
  - Pensions de l'État : 3,2 % (art. D711-5).
- Un retraité qui ne relève plus d'un régime maladie français (affilié dans son pays de résidence) ne paie **aucun** de ces prélèvements (P6).
- **Le taux de 7,5 % évoqué dans la question n'est pas confirmé** : aucune source ne le mentionne.
- **IR** : retenue à la source au-delà de **17 275 €/an** de pension (2026), sauf convention fiscale contraire (P5).
- **Effectif** : ≈ **0,87 M** retraités de droit direct non résidents, classés « exonérés » dans les tableaux DREES (`02`) [officiel].

### 2.4 Combien de personnes par palier, et quelles pensions

**Effectifs fin 2024, retraités de droit direct** [officiel] DREES EACR via `02` §3.2 :

| Palier | Effectif | Part |
|---|---|---|
| Exonérés, total | 3 815 436 | 22,1 % |
| dont non-résidents (≈) | 0,87 M | ≈ 5 % |
| dont résidents exonérés (≈) | **≈ 2,95 M** [calcul] | ≈ 17 % |
| Taux réduit 3,8 % | 2 320 138 | 13,4 % |
| Taux médian 6,6 % | 3 742 249 | 21,6 % |
| Taux normal 8,3 % | 7 420 422 | 42,9 % |

**Profil par palier** (EIR fin 2020, résidents) [officiel] DREES S2 via `02` §3.1, §5.2 :

| Palier | Pension totale brute moyenne | Médiane | Âge moyen | % minimum vieillesse | % touchant un minimum de pension | Part de femmes |
|---|---|---|---|---|---|---|
| Exonérés | 977 € | 917 € | 76,6 | 17,2 % | 61 % | 60 % |
| Réduit | 1 360 € | 1 395 € | 75,4 | 0,3 % | 46 % | 56 % |
| Médian | 1 614 € | 1 661 € | 74,3 | 0 % | 36 % | 55 % |
| Normal | 2 276 € | 2 128 € | 71,5 | 0,7 % | 20 % | 50 % |

- **En foyers** (2019) : environ **43 %** des foyers fiscaux comptant au moins un retraité étaient exonérés ou au taux réduit, **28 %** au taux médian (3,8 M de foyers, 5,0 M de retraités) et **29 %** au taux normal [officiel] P9.
- **Régime général seul** (Cnav, fin 2024) : 4,23 M exonérés, 2,27 M au taux réduit, 4,15 M au médian, 4,60 M au taux fort. CSG + CRDS + Casa prélevées : 9,3 Md€ [officiel, lu via un moteur de recherche ; site Cnav en maintenance, PDF non lu].
- **Minimum vieillesse** : 754 460 allocataires ASV + ASPA fin 2024 ; ASI : 66 940 [officiel] `02` §5.1.
- **Pauvres ou non ?** Aucun croisement officiel « statut CSG × niveau de vie » n'a été trouvé. Indices : 17 % des exonérés touchent le minimum vieillesse, 61 % un minimum de pension, et la pension médiane est de 917 €. Une majorité est donc modeste en pension. Une minorité (au moins le décile supérieur, au-delà de 1 371 €) l'est par effet foyer, décalage ou structure du revenu (§2.2). Ne pas affirmer de proportion.

---

## 3. Pourquoi plusieurs taux : histoire et justification

### 3.1 Chronologie — [officiel] P8 (sauf mention)

| Date | Pensions (taux plein) | Salaires | Événement |
|---|---|---|---|
| 1/2/1991 | 1,1 % | 1,1 % | Création de la CSG (LF 1991, gouvernement Rocard) |
| 1/7/1993 | 2,4 % | 2,4 % | LFR 1993 |
| 1/1/1997 | 3,4 % (réduit 1 %) | 3,4 % | LFSS 1997 ; création de la CSG déductible |
| 1/1/1998 | **6,2 %** (réduit **3,8 %**) | **7,5 %** | LFSS 1998 : bascule des cotisations maladie vers la CSG. Les retraités perdent 2,8 pts de cotisation maladie et prennent +2,8 pts de CSG ; les salariés prennent +4,1 pts de CSG (P4 pour les retraités) |
| 1/1/2005 | 6,6 % | 7,5 % | Loi du 13/8/2004 (assurance maladie) |
| 1/4/2013 | + Casa 0,3 % | — | LFSS 2013 (P16) |
| 1/1/2015 | 6,6 % / 3,8 % / 0 | 7,5 % | LFSS 2015 : le **RFR devient le seul critère** du taux ; auparavant, le montant d'impôt sur le revenu comptait aussi (P5) |
| 1/1/2018 | **8,3 %** | **9,2 %** | LFSS 2018, art. 8 : **+1,7 pt pour tous**, sauf retraités exonérés ou au taux réduit, chômeurs et IJ (P9) |
| 1/1/2019 | **8,3 / 6,6 / 3,8 / 0** | 9,2 % | Loi « gilets jaunes » n° 2018-1213 du 24/12/2018, art. 3 : **création du taux médian 6,6 %**. LFSS 2019 : règle des deux ans (P2, P9) |

### 3.2 L'épisode 2018-2019 — [officiel] P9

- **2018** : la hausse de 1,7 pt touche les retraités dont le RFR est ≥ 14 404 € (1 part). Les **40 %** de retraités les plus modestes sont épargnés.
- Pour les **salariés**, la hausse « a eu pour contrepartie la suppression des cotisations d'assurance maladie et d'assurance chômage ». Les **retraités** n'ont eu aucune contrepartie directe, hormis la baisse de la taxe d'habitation, commune à 80 % des foyers.
- Après les gilets jaunes, le Président reconnaît le 10/12/2018 que « l'effort demandé aux retraités a pu être considéré comme trop important et perçu comme injuste » (cité par l'étude d'impact).
- **Création du taux médian** :
  - Il rétablit 6,6 % pour un RFR entre 14 548 et 22 580 € (1 part), soit une pension nette d'environ 1 300 à 2 000 € pour une personne seule.
  - Il bénéficie à **3,8 M de foyers (5,0 M de retraités)**, soit près de la moitié de ceux qui avaient subi la hausse.
  - Coût : **≈ 1,5 Md€** en année pleine (1,6 Md€ en 2019) ; 1,3 Md€ par rapport à la trajectoire.
  - Le taux médian garde la Casa et le 1 % maladie. Seuls les retraités au taux réduit en sont exonérés.

### 3.3 Les justifications officielles des taux réduits

- **Capacité contributive.** Le taux suit le RFR et les parts du foyer, comme l'IR. La différence entre retraités « relève de critères objectifs […] en raison de leurs capacités contributives » [officiel] P4.
- **Héritage des cotisations.** Les retraités payaient moins de cotisation maladie que les actifs avant la bascule de 1998. La CSG de remplacement a remplacé des points de cotisation plus bas (P4).
- **Absence de compensation en 2018.** Les actifs ont été compensés, les retraités non. D'où le taux médian (P9).
- **Effets de seuil.**
  - Les paliers sont un barème « en marches » : franchir un seuil d'un euro fait appliquer le taux supérieur à toute la pension. Exemple [calcul] : au seuil 6,6 → 8,3 %, une personne seule à environ 2 650 € bruts/mois perd environ 45 €/mois (1,7 pt). C'est pourquoi la règle des deux ans a été ajoutée en 2019 (P2).
  - **Contrainte constitutionnelle** : le Conseil constitutionnel a censuré la réduction dégressive de CSG sur les bas salaires prévue par la LFSS 2001 (décision 2000-437 DC du 19/12/2000, https://www.conseil-constitutionnel.fr/decision/2000/2000437DC.htm) [officiel]. Motif : elle ne tenait compte « ni des revenus du contribuable autres que ceux tirés d'une activité, ni des revenus des autres membres du foyer, ni des personnes à charge ». Une CSG modulée doit donc s'appuyer sur le foyer, ce que fait le RFR avec ses parts.

### 3.4 Le débat économique (présentation neutre)

**Arguments pour rapprocher les retraités des actifs :**
- Le niveau de vie médian des retraités est égal à celui de l'ensemble de la population : 2 030 €/mois en 2022 selon la DREES ; 2 473 € contre 2 468 € en 2023 selon le COR. Leur taux de pauvreté est plus faible : 10 % contre 14 à 15 % (`01`) [officiel].
- L'IPP présente l'alignement comme le fait de « mettre fin à un cadre actuel jugé dérogatoire » plutôt que de créer un prélèvement propre aux retraités. Son rendement est stable dans le temps, contrairement à une sous-indexation dont l'effet s'érode (P10) [estimation].
- La **Cour des comptes** recommandait déjà en **septembre 2012** (rapport sur l'application des LFSS) d'aligner le taux de 6,6 % des retraités imposables sur celui des actifs (alors 7,5 %), pour environ 1,2 Md€/an [estimation : sources secondaires seulement, rapport non relu]. Aucune recommandation équivalente trouvée dans ses rapports de 2025-2026.

**Arguments contre, ou points d'attention :**
- La pension est un **revenu différé** acquis par des cotisations. Les retraités ont déjà payé la CSG d'activité sur leurs salaires.
- Leur **pouvoir d'achat** dépend presque entièrement de la pension et ne peut plus être complété par le travail.
- Le précédent de 2018 a été vécu comme injuste (P9).
- *Ces arguments sont une synthèse neutre des positions courantes dans le débat, sans source unique.*
- **Profil redistributif** (IPP, P10) :
  - Aligner 6,6 et 8,3 % sur 9,2 % donne un profil **en U** : l'effort pèse surtout sur les **classes moyennes au taux médian** (+2,6 pts). Le bas est épargné (0 ou 3,8 %, inchangés). Le haut perd peu en proportion du revenu (+0,9 pt seulement, et la pension y pèse moins).
  - N'aligner que le taux plein est plus redistributif, mais rapporte moins.
- **Destination du produit** : la CSG ne finance pas les retraites (sauf la part ex-FSV). Une hausse n'améliore le solde du système de retraite que si son produit lui est réaffecté (P10).

---

## 4. Rendements

### 4.1 Rendements actuels — [officiel] P7 sauf mention

| Prélèvement sur les pensions | 2024 | 2025 | 2026 (prév.) |
|---|---|---|---|
| **CSG sur les retraites** | **24,8 Md€** | **25,4 Md€** | **26,3 Md€** |
| CSG sur l'ensemble des revenus de remplacement (retraites ≈ 90 %) | 27,4 Md€ | 28,3 Md€ | 29,2 Md€ |
| Casa (tous revenus de remplacement) | 0,91 Md€ | 0,94 Md€ | 0,96 Md€ |
| Valeur d'**1 point** de CSG sur les revenus de remplacement | 3,77 Md€ | 3,90 Md€ | 4,02 Md€ |
| CRDS sur les pensions | ≈ 1,7 Md€ [calcul] | — | ≈ 1,8 Md€ [calcul] |
| Cotisation maladie 1 % | > 0,8 Md€ (2020, P4) | — | ≈ 0,8 à 0,9 Md€ [estimation] |
| CSG totale, toutes assiettes (pour situer) | 153,8 Md€ | 157,2 Md€ | 156,2 Md€ |

- **Dérive des seuils (« fiscal drag »)** : en 2026, la CSG sur les revenus de remplacement progresse de +3,4 % alors que les pensions ne sont revalorisées que de +0,9 %. Les seuils ont été relevés de 1,8 % (inflation 2024), contre 5,3 % pour les pensions en 2024 : « ce décalage conduira à appliquer à certains retraités un taux d'imposition plus élevé » [officiel] P7. Le même mécanisme jouera en 2027 (seuils +0,9 % contre pensions +2,2 % en 2025) [estimation] P14.

**Répartition par palier, 2026** [calcul] :

- **Méthode** : effectifs 2024 hors non-résidents (§2.4) × pensions moyennes EIR 2020 × 1,146 (`02`), puis calage sur la CSG retraites officielle de 24,8 Md€ en 2024 (facteur 0,94) et projection sur 2026 avec la prévision CCSS (×1,061).
- **Masses de pensions 2026** : exonérés ≈ 39,5 Md€ ; réduit ≈ 43,3 ; médian ≈ 82,8 ; normal ≈ 231,6 Md€.
- **CSG 2026 par palier** : réduit ≈ **1,6 Md€** ; médian ≈ **5,5 Md€** ; normal ≈ **19,2 Md€** (total 26,3).
- **Contrôles** :
  - Casa calculée : 0,89 Md€ en 2024, contre 0,91 Md€ publiés (P7).
  - 1 point sur les pensions assujetties : 3,6 Md€, contre 4,02 Md€ × 90 % ≈ 3,6 Md€ pour la valeur officielle du point (P7).

### 4.2 Rendement des leviers de réforme (année pleine, avant effets de second tour sauf mention)

| Option | Rendement | Qui paie | Personnes touchées | Tag / source |
|---|---|---|---|---|
| Taux normal 8,3 → 9,2 % | **≈ 2,1 Md€ brut** (2026) ; **1,5 Md€ net** (IPP, 2027) | Taux normal, moitié haute | 7,4 M ; 38 % des retraités ; −20 €/mois par perdant (IPP) ; ≈ −23 €/mois brut en moyenne [calcul] | [calcul] ; [estimation] P10 (C2) |
| Médian et normal → 9,2 % (C1 IPP) | **4,2 Md€ net** (IPP, 2027 ; effet IR ≈ −0,6, soit ≈ 4,8 brut) ; **≈ 4,2 Md€ brut** (notre calcul 2026) | Surtout les classes moyennes (médian +2,6 pts) | 11,2 M ; 69 % des retraités ; −32 €/mois par perdant (IPP) | [estimation] P10 ; [calcul] |
| Fusion médian → normal (6,6 → 8,3 %) | **≈ 1,4 Md€ brut** | Taux médian | 3,7 M | [calcul] ; ordre de grandeur cohérent avec le coût du taux médian en 2019 (≈ 1,5 Md€, P9) |
| Fusion réduit → médian (3,8 → 6,6 % + Casa) | **≈ 1,3 Md€ brut**, plus le 1 % maladie | Modestes | 2,3 M | [calcul] |
| Tous les assujettis → 9,2 % | ≈ 6,6 Md€ brut | Tous sauf exonérés | 13,5 M | [calcul] |
| +1 pt sur tous les taux non nuls | ≈ 3,6 Md€ brut | Tous sauf exonérés | 13,5 M | [calcul] ; cohérent avec la valeur du point (P7) |
| Gel des seuils un an (pas de revalorisation) | **≈ 0,3 Md€** pour 1,8 % de revalorisation évitée (soit ≈ 0,17 Md€ par point) | Retraités juste au-dessus d'un seuil | non chiffré | [officiel, chiffrage gouvernemental] P13. **Proposé en PLFSS 2026, voté par le Sénat, mais non retenu** : seuils 2026 relevés de 1,8 % (P1, P7) |
| Taux unique avec abattement forfaitaire, ou CSG progressive | **Pas de chiffrage trouvé** | Dépend des paramètres | — | Contrainte constitutionnelle (décision 2000-437 DC) : la modulation doit tenir compte du foyer |
| Suppression de la cotisation maladie 1 % (sens inverse) | −0,8 Md€ | Bénéficie aux médian et normal | ≈ 60 % des retraités | [officiel] P4 (2020) |

- **Brut et net ne se comparent pas.**
  - **C2** : 2,1 Md€ brut contre 1,5 Md€ net. L'écart est *compatible* avec un effet IR de 25 à 30 % (la hausse est entièrement déductible), mais les deux chiffres n'ont ni la même année ni la même base.
  - **C1** : 4,2 Md€ brut (notre calcul 2026) contre ≈ 4,8 Md€ brut à l'IPP (2027). Causes probables : hypothèse d'inflation (2,5 % à l'IPP), année de référence, dérive des seuils qui fait monter des retraités de palier, et parts de masse fondées sur l'EIR 2020.
  - **L'effet IR dépend de l'option**, car les taux marginaux d'IR diffèrent selon les paliers.
    - C1 : 0,6 / 4,8 ≈ **−12,5 %** (IPP), le taux médian concernant des foyers peu imposés.
    - C2 : ≈ −25 à −30 % [calcul, bases mixtes].
    - Utiliser le net IPP quand il existe.
- **PLFSS 2027** : aucune mesure sur les taux de CSG des retraités n'a été repérée dans le texte adopté par le Sénat le 18/11/2026 (P17). Le débat a porté sur la sous-indexation, rejetée par le Sénat, et sur l'abattement (voir `03`).

### 4.3 Impôt sur le revenu des retraités et abattement de 10 %

- **IR payé par les retraités** : **aucun total officiel trouvé.** Repères :
  - Pensions et rentes déclarées : 377 Md€, soit **26 %** des 1 466 Md€ de revenus déclarés (IR 2024 sur les revenus 2023) ; IR net total 83,5 Md€ [officiel DGFiP via MoneyVox, https://www.moneyvox.fr/impot/actualites/102889/pension-de-retraite-salaire-payez-vous-plus-impot-sur-le-revenu-que-les-autres-francais].
  - On ne peut pas en déduire l'IR des retraités, car le barème est progressif et l'impôt porte sur le foyer.
- **Abattement de 10 %** (art. 158-5-a CGI) :
  - **Paramètres** : revenus 2024 : plancher 450 € par pensionné, plafond 4 399 € par foyer ; revenus 2025 : 454 € et 4 439 € (`03`, P10).
  - **Coût selon les sources** : 4,7 Md€ (PLF 2026) ; 4,96 Md€ (Bercy 2025) ; 5,3 Md€ (rapporteur) (`01`) ; **4,5 Md€** (Cour des comptes via OFCE, P15) ; suppression = **5,4 Md€** dont 5,0 d'IR et 0,4 d'aides au logement (IPP, 2027, P10).
  - **Distribution** :
    - 30 % du coût va au dernier décile (`01`).
    - Sa suppression épargne les plus modestes, peu imposables (OFCE, P15), mais les quatre premiers vingtièmes perdent via les aides au logement (IPP, P10).
    - Elle touche 65 % des retraités, pour −41 €/mois par perdant (IPP).
    - Variante d'abattement forfaitaire de 2 000 € (« Stop à la dette ») : 5,2 M de ménages perdants et 1,5 M gagnants, pour ≈ +0,8 Md€ net (OFCE juillet 2025, P15). `01` cite 1,2 Md€ pour une variante voisine.
  - **Lien avec la CSG** : l'abattement de 10 % **réduit aussi le RFR**, donc le taux de CSG.
    - Le supprimer relèverait le RFR (jusqu'à 4 399 € par foyer) et ferait monter des retraités de palier de CSG, avec un délai de deux ans et sous réserve du lissage.
    - Cette interaction **n'est pas chiffrée**. L'IPP ne dit pas si elle est incluse : son A1 se décompose en 5,0 d'IR + 0,4 d'aides au logement, sans ligne CSG.
    - Le simulateur doit gérer cette interaction entre les deux leviers.

---

## 5. Cas types pour l'app (2026)

**Hypothèses [hypothèse]** :
- Montants **bruts** mensuels 2026.
- Pension = seul revenu du foyer, situation stable depuis 2023 (pas de lissage).
- Pension 2024 = pension 2026 ÷ 1,031 (revalorisations 2025-2026 approchées).
- **30 % de la pension est complémentaire (Agirc-Arrco)**, ce qui détermine le 1 % maladie.
- Moins de 65 ans, donc pas d'abattement 157 bis.
- Métropole ; un couple = 2 parts.

**Calcul du RFR 2024** = Σ [pension brute 2024 − CSG déductible − maladie 1 % sur la complémentaire] − abattement de 10 % (plancher 450 €/pensionné, plafond 4 399 €/foyer). Le taux 2026 se lit ensuite dans le tableau 1.3.

| Cas | Pension brute/mois | RFR 2024 (calcul) | Seuils applicables | Taux CSG 2026 | CSG | CRDS | Casa | Maladie 1 % | **Total/mois** | % du brut | Net de prélèvements sociaux |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A. Seul, 1 000 € | 1 000 | 11 639 − 1 164 = **10 475 €** | ≤ 13 048 (1 part) | **0 %** | 0 | 0 | 0 | 0 | **0 €** | 0 % | 1 000 € |
| B. Seul, 1 600 € | 1 600 | 17 915 − 1 792 = **16 124 €** | 13 048 < RFR ≤ 17 057 | **3,8 %** | 60,80 | 8,00 | 0 | 0 | **68,80 €** | 4,30 % | 1 531 € |
| C. Seul, 2 500 € | 2 500 | 27 789 − 2 779 = **25 010 €** | 17 057 < RFR ≤ 26 472 | **6,6 %** | 165,00 | 12,50 | 7,50 | 7,50 | **192,50 €** | 7,70 % | 2 308 € |
| D. Couple 2 × 1 800 € | 3 600 | 40 016 − 4 002 = **36 014 €** | 26 167 < RFR ≤ 40 604 (2 parts) | **6,6 %** (les deux) | 237,60 | 18,00 | 10,80 | 10,80 | **277,20 €** | 7,70 % | 3 323 € |
| E. Couple 4 000 + 1 500 € | 5 500 | 60 047 − 4 399 (plafond) = **55 648 €** | > 40 604 (2 parts) | **8,3 %** (les deux, **y compris la pension de 1 500 €**) | 456,50 | 27,50 | 16,50 | 16,50 | **517,00 €** | 9,40 % | 4 983 € |

**Lecture pour l'app :**
- **B** est **exonéré** s'il vit en couple avec un conjoint sans revenu (2 parts, RFR ≈ 16,8 k€ ≤ 20 016 €).
- **E** : la petite pension de 1 500 € est taxée à 8,3 % à cause du revenu du conjoint, alors que seule elle relèverait du taux réduit.
- **C** est à environ 1 460 € de RFR sous le seuil du taux normal : un peu de revenus du capital (PFU), ou une part complémentaire plus faible, peut le faire basculer à 8,3 %, après deux ans (lissage).
- **Avec l'abattement 157 bis** (65 ans et plus, valeurs revenus 2025, P12), en supposant qu'il réduise le RFR : B passe à un RFR ≈ 13 302 € et reste à 3,8 %, juste au-dessus du seuil de 13 048 € ; C passe à ≈ 23 599 € et reste à 6,6 %. **Aucun des cinq cas ne change de palier.**
- **Comparaison salarié** [calcul] : pour 1 600 € bruts de salaire, CSG + CRDS = 152,50 € (9,53 %), contre 68,80 € pour B. Pour 2 500 €, 238,30 €, contre 192,50 € pour C.

**Pension brute mensuelle 2026 correspondant aux seuils** (pension seule, moins de 65 ans, mêmes hypothèses) [calcul] :

| Foyer | Fin de l'exonération | Fin du taux réduit | Début du taux normal |
|---|---|---|---|
| 1 part | ≈ 1 246 € | ≈ 1 693 € | ≈ 2 646 € |
| Couple, 2 pensions (total du foyer) | ≈ 1 911 € | ≈ 2 597 € | ≈ 4 049 € |

---

## 6. Conflits relevés

1. Seuil du taux normal (1 part) : 26 471 € (`03`) contre **26 472 €** (P1, P2). On retient P1 et P2.
2. Lissage et cotisation maladie de 1 % : le corps de P2 et la note de son annexe 2 se contredisent.
3. Cotisation des non-résidents : le taux de « 7,5 % » n'est pas confirmé. Les taux sourcés sont 3,2 % (base), 4,2 % (complémentaire) et 7,1 % (indépendants) (P5, P6).
4. Alsace-Moselle : 1,30 % (SRE, P5) ; aucune autre valeur sourcée.
5. Ventilation CCSS du taux médian par affectataire : ne totalise pas 6,6 % (P7) ; non reprise.
6. Alignement C1 : 4,2 Md€ net à l'IPP (≈ 4,8 brut, 2027) contre ≈ 4,2 Md€ brut dans notre calcul (2026). `02` les qualifiait de « cohérents » : c'est une comparaison brut/net, à corriger.
7. Effectifs par taux : rupture de série dans l'EACR 2020-2022 (voir `02`) ; les chiffres Cnav (régime général seul) ne se comparent pas aux chiffres tous régimes.
8. Casa : 0,3 % depuis le 1/4/2013 (P16) ; une question parlementaire évoque 0,15 % en 2013.
9. Coût de l'abattement de 10 % : 4,5 / 4,7 / 4,96 / 5,3 / 5,4 Md€ selon la source et le périmètre (IR seul ou avec les aides au logement).

---

## Données prêtes pour le modèle

```json
{
  "year": 2026,
  "scope": "résidents fiscaux France, métropole",
  "rates_pension": {
    "exonere": {"csg": 0.0,   "csg_deductible": 0.0,   "crds": 0.0,   "casa": 0.0,   "maladie_compl": 0.0},
    "reduit":  {"csg": 0.038, "csg_deductible": 0.038, "crds": 0.005, "casa": 0.0,   "maladie_compl": 0.0},
    "median":  {"csg": 0.066, "csg_deductible": 0.042, "crds": 0.005, "casa": 0.003, "maladie_compl": 0.01},
    "normal":  {"csg": 0.083, "csg_deductible": 0.059, "crds": 0.005, "casa": 0.003, "maladie_compl": 0.01}
  },
  "rates_workers": {"csg": 0.092, "csg_deductible": 0.068, "crds": 0.005, "base_share_of_gross": 0.9825},
  "rates_unemployment": {"csg_levels": [0.0, 0.038, 0.062], "csg_deductible": 0.038, "crds": 0.005},
  "non_residents_maladie": {"base": 0.032, "complementaire": 0.042, "independants": 0.071, "condition": "affilié à l'Assurance maladie française (ex. S1)"},
  "alsace_moselle_regime_local": 0.013,
  "rfr_thresholds_2026": {
    "basis": "RFR 2024 (avis 2025)",
    "one_part": {"exonere_max": 13048, "reduit_max": 17057, "median_max": 26472},
    "half_part_increment": {"exonere": 3484, "reduit": 4555, "median": 7066},
    "quarter_part_increment": {"exonere": 1742, "reduit": 2278, "median": 3533},
    "two_parts": {"exonere_max": 20016, "reduit_max": 26167, "median_max": 40604},
    "dom_one_part": {"GMR": [15437, 18661, 26472], "Guyane": [16141, 19546, 26472]},
    "indexation": "inflation hors tabac N-2 (+1.8 % pour 2026)"
  },
  "rfr_thresholds_2027_estimate": {"one_part": [13165, 17210, 26709], "two_parts": [20196, 26402, 40968], "indexation": 0.009, "tag": "estimation presse"},
  "smoothing_rule": "passage de <=3.8 % à 6.6/8.3 % seulement si RFR N-2 ET N-3 > plafond du taux réduit ; pas de lissage pour sortir de l'exonération ni à la baisse",
  "abattement_10pct": {"income_2024": {"floor_per_pensioner": 450, "cap_per_household": 4399}, "income_2025": {"floor_per_pensioner": 454, "cap_per_household": 4439}, "cost_mdeur": {"plf2026": 4.7, "bercy2025": 4.96, "cour_comptes": 4.5, "ipp_removal_2027_net": 5.4}},
  "abattement_157bis_income_2025": {"full": 2822, "full_if_rng_max": 17670, "half": 1411, "half_if_rng_max": 28430, "reduces_rfr": "non confirmé"},
  "groups_2024": {
    "exonere_total": 3815436, "non_residents_approx": 870000, "exonere_residents_approx": 2945000,
    "reduit": 2320138, "median": 3742249, "normal": 7420422,
    "avg_gross_pension_eir2020": {"exonere": 977, "reduit": 1360, "median": 1614, "normal": 2276},
    "pension_mass_2026_mdeur_calc": {"exonere": 39.5, "reduit": 43.3, "median": 82.8, "normal": 231.6}
  },
  "yields_mdeur": {
    "csg_retraites": {"2024": 24.812, "2025": 25.439, "2026p": 26.335, "tag": "officiel CCSS"},
    "csg_by_group_2026_calc": {"reduit": 1.6, "median": 5.5, "normal": 19.2},
    "casa_2026p": 0.955, "crds_pensions_2026_calc": 1.8, "maladie_1pct": {"value": 0.8, "year": 2020, "tag": "officiel, '>0,8'"},
    "csg_point_value_remplacement_2026p": 4.02
  },
  "reform_options_mdeur": {
    "normal_to_9_2": {"gross_calc_2026": 2.08, "net_ipp_2027": 1.5, "affected": 7420422},
    "median_and_normal_to_9_2": {"gross_calc_2026": 4.24, "net_ipp_2027": 4.2, "gross_ipp_2027": 4.8, "affected": 11162671},
    "median_to_8_3": {"gross_calc_2026": 1.41, "affected": 3742249},
    "reduit_to_6_6_incl_casa": {"gross_calc_2026": 1.34, "affected": 2320138},
    "all_subject_to_9_2": {"gross_calc_2026": 6.57},
    "plus_1pt_all_nonzero": {"gross_calc_2026": 3.58},
    "freeze_thresholds_one_year_1_8pct": {"yield": 0.3, "status": "proposé PLFSS 2026, non retenu"},
    "income_tax_offset_on_deductible_increase": {"C1_median_and_normal": -0.125, "C2_normal_only": "-0.25 à -0.30 (calcul, bases mixtes)", "rule": "utiliser le net IPP quand il existe"}
  },
  "examples_2026_monthly_gross": [
    {"case": "seul 1000",        "gross": 1000, "rfr2024": 10475, "parts": 1, "rate": 0.0,   "csg": 0.0,   "crds": 0.0,  "casa": 0.0,  "maladie": 0.0,  "total": 0.0},
    {"case": "seul 1600",        "gross": 1600, "rfr2024": 16124, "parts": 1, "rate": 0.038, "csg": 60.8,  "crds": 8.0,  "casa": 0.0,  "maladie": 0.0,  "total": 68.8},
    {"case": "seul 2500",        "gross": 2500, "rfr2024": 25010, "parts": 1, "rate": 0.066, "csg": 165.0, "crds": 12.5, "casa": 7.5,  "maladie": 7.5,  "total": 192.5},
    {"case": "couple 2x1800",    "gross": 3600, "rfr2024": 36014, "parts": 2, "rate": 0.066, "csg": 237.6, "crds": 18.0, "casa": 10.8, "maladie": 10.8, "total": 277.2},
    {"case": "couple 4000+1500", "gross": 5500, "rfr2024": 55648, "parts": 2, "rate": 0.083, "csg": 456.5, "crds": 27.5, "casa": 16.5, "maladie": 16.5, "total": 517.0}
  ],
  "example_assumptions": {"complementary_share": 0.30, "pension_2024_over_2026": 0.97, "age_under_65": true, "sole_income": true}
}
```

## Toujours incertain

1. **L'abattement « personnes âgées » (art. 157 bis) réduit-il le RFR ?** Probable, mais pas confirmé (texte de l'art. 1417 IV CGI non lu ; Légifrance bloqué). Cela change le seuil d'exonération réel des plus de 65 ans (≈ 1 246 contre ≈ 1 515 €/mois pour une personne seule). Ses paramètres pour les revenus 2024 (qui déterminent le taux 2026) n'ont pas été trouvés ; seuls ceux des revenus 2025 l'ont été.
2. **Éléments exclus du RFR** (livrets exonérés, assurance-vie non rachetée, plus-values latentes) : à vérifier contre l'art. 1417 IV.
3. **Lissage et cotisation maladie de 1 %** : contradiction interne de l'instruction DSS.
4. **Champ exact du 1 % maladie** : Ircantec, RAFP, régimes de fonctionnaires, complémentaires des indépendants. Rendement actuel non publié (> 0,8 Md€ en 2020).
5. **IR payé par les retraités** : aucun total officiel trouvé. Pistes : Insee ERFS tableau T03 par âge (attention, ses « impôts directs » incluent la CSG) ; COR, séance de février 2026.
6. **Croisement statut CSG × niveau de vie** : non publié. La part des exonérés réellement pauvres reste inconnue.
7. **Répartition de la CSG par palier** : c'est un calcul calé sur les parts de masse de 2020 ; la dérive des seuils de 2024-2026 a dû déplacer des retraités vers le haut. Les effectifs 2025 et 2026 par taux ne sont pas publiés.
8. **Seuils 2027** : chiffres de presse (+0,9 %), en attente de l'instruction DSS de décembre 2026.
9. **Cour des comptes 2012** (1,2 Md€, « 49 % au taux de 6,6 % ») : sources secondaires seulement.
10. **Taux unique avec abattement et CSG progressive** : aucun chiffrage public trouvé ; il faudrait une microsimulation (TAXIPP, Ines).
11. **Interaction abattement de 10 % et CSG** : supprimer ou plafonner l'abattement relève le RFR et fait changer des retraités de palier de CSG. Effet non chiffré ; l'IPP ne dit pas s'il est inclus dans son A1.
12. Le PDF Cnav « 1.6 Prélèvements obligatoires sur les retraites » (régime général 2024) n'a pas pu être lu (site en maintenance) ; ses chiffres viennent d'un extrait de moteur de recherche.
