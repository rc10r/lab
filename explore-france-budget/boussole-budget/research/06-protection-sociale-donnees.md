# Boussole budgétaire — Autre protection sociale (hors retraites et santé) : données détaillées (v1, 21 nov. 2026)

Complète `01-background.md` §1 (« protection sociale hors santé 693 Md€ ») sur le modèle de `04-sante-donnees.md`.
Les valeurs ont été lues dans les fichiers sources (xlsx Insee, PDF DREES, Unédic, PLFSS, Sénat, Cour des comptes), sauf mention contraire.

**Tags** : **[officiel]** = Insee, DREES, Unédic, CNAF/DSS, Cour des comptes, PLF/PLFSS et annexes, rapports parlementaires, sites ministériels ;
**[calcul]** = calcul simple de notre part sur données officielles (formule donnée) ; **[estimation]** = tiers, presse, associations d'élus,
chiffre officiel relayé mais pas lu dans la source primaire ; **[hypothèse]** = paramètre de calibrage du modèle.

**Statut des textes au 21/11/2026** : le PLFSS 2027 a été **rejeté en 1re lecture par l'Assemblée** (cf. `04-sante-donnees.md`) et est
en discussion au Sénat ; le PLF 2027 est en 1re lecture (l'AN a supprimé le 4 nov. 2026 l'article 74 qui gelait APL et prime d'activité).
Tous les chiffres « 2027 » sont des **propositions**.

**Éditions DREES** : la consigne visait des éditions 2026 de *La protection sociale en France et en Europe* et de *Minima sociaux et
prestations sociales*. **Elles n'existent pas à cette date** : la dernière CPS est l'**éd. 2025 (données 2024, déc. 2025)** ; le dernier
panorama minima sociaux est l'**éd. 2025 (déc. 2025, dépenses 2023, effectifs fin 2024)**, et une page DREES indique qu'une édition 2026
du panorama n'est pas prévue (relayé par la recherche, non relu). Les données 2025-2026 viennent du suivi mensuel DREES, de l'Unédic,
du PLFSS 2027 et de la Cour des comptes.

---

## Attention au champ : le bloc « Autre protection sociale » vaut 260,5 Md€, pas 286

COFOG 10 « Protection sociale » 2024 (APU consolidées, Insee T_3301, base 2020) — **[officiel]** S1 ; soustraction **[calcul]**

| Sous-fonction COFOG | 2019 | 2020 | 2021 | 2022 | 2023 | **2024** | Part du bloc hors retraites 2024 [calcul] | Évol. 2019-24 [calcul] |
|---|---|---|---|---|---|---|---|---|
| **10 Protection sociale (total)** | 582,4 | 631,4 | 622,6 | 632,0 | 657,9 | **693,0** | | +19,0 % |
| 10.2 Vieillesse | 324,8 | 332,3 | 336,6 | 350,7 | 369,1 | **392,0** | — | +20,7 % |
| 10.3 Survivants | 35,4 | 35,8 | 35,9 | 36,9 | 38,6 | **40,6** | — | +14,7 % |
| **= Bloc « retraites » (10.2 + 10.3)** | 360,2 | 368,1 | 372,5 | 387,6 | 407,7 | **432,6** | | |
| 10.1 Maladie et invalidité | 67,6 | 71,8 | 72,6 | 78,4 | 78,4 | **83,9** | 32,2 % | +24,2 % |
| 10.4 Famille et enfants | 55,4 | 56,1 | 57,9 | 61,1 | 64,2 | **66,7** | 25,6 % | +20,5 % |
| 10.5 Chômage | 44,9 | 75,1 | 58,4 | 44,2 | 45,9 | **48,5** | 18,6 % | +8,1 % |
| 10.6 Logement | 20,3 | 21,0 | 20,5 | 20,4 | 20,5 | **21,1** | 8,1 % | +4,3 % |
| 10.7 Exclusion sociale n.c.a. | 30,1 | 35,2 | 36,7 | 36,1 | 37,2 | **36,5** | 14,0 % | +21,3 % |
| 10.9 Protection sociale n.c.a. | 4,0 | 4,0 | 4,1 | 4,2 | 4,1 | **3,7** | 1,4 % | −7,0 % |
| **= Bloc « Autre protection sociale »** (10 − 10.2 − 10.3) | 222,2 | 263,3 | 250,1 | 244,4 | 250,3 | **260,5** | 100 % | +17,2 % |

- **Correction du prototype** : le bloc retraites COFOG (vieillesse + survivants) vaut **432,6 Md€** en 2024, pas ≈ 407. Le bloc « Autre
  protection sociale » vaut donc **260,5 Md€** (et non ≈ 286). Si le prototype garde 407 Md€ pour les retraites, **25,6 Md€ restent non
  alloués** [calcul : 432,6 − 407]. Le « 407 » coïncide avec le total 10.2 + 10.3 de **2023** (407,7) : possible décalage d'année **[hypothèse]**.
  Les fichiers 01/02 ne sont pas modifiés ici ; **incohérence inter-fichiers à arbitrer**.
- 10.2 « Vieillesse » contient aussi des dépenses non-pensions (minimum vieillesse/ASPA, action sociale et dépendance des personnes âgées,
  ex. APA) dont la ventilation COFOG n'a pas été vérifiée. Inversement, l'ASPA est exclue de ce fichier, conformément à la consigne.
- **IJ maladie** (question ouverte du fichier 04) : elles relèvent très probablement de 10.1 « Maladie et invalidité » (prestations
  monétaires D62 de 10.1 = 50,3 Md€ en 2024), mais **non prouvé** : Insee ne publie pas le détail par prestation. **Conséquence
  inter-fichiers** : si les IJ sont en 10.1, tout levier IJ des fichiers Santé (04/05) doit être imputé à ce bloc, pas au bloc Santé.
- Les tableaux COFOG **2025** (3.301 à 3.307) **seront publiés en décembre 2026** (S3) : 2024 est le dernier millésime.
- Par opération (2024, S1) : prestations monétaires D62 = 50,3 (10.1), 34,4 (10.4), 40,7 (10.5), 1,0 (10.6), 27,0 (10.7) Md€ ;
  transferts en nature D632 = 15,3 Md€ en 10.6 (les aides au logement, versées au bailleur, sont classées en nature), 12,1 en 10.4 ;
  rémunérations D1 = 8,4 Md€ en 10.4 (personnels de l'ASE/PMI, crèches publiques).
- **Sous-secteurs** (S2, 2024) : ASSO (sécurité sociale + Unédic) famille 49,7, chômage 44,7, maladie-invalidité 62,2 ; APUL (départements
  surtout) famille 17,4, exclusion 19,1, maladie-invalidité 10,1. **Ne pas déduire la part de l'État par soustraction** : le total APU est
  consolidé (transferts entre sous-secteurs neutralisés), ex. famille 66,7 − 49,7 − 17,4 = −0,4, ce qui n'a pas de sens.

### Correspondance avec les comptes de la protection sociale DREES (SESPROS, prestations 2024) — **[officiel]** S4

Le champ DREES est plus large (inclut régimes privés, employeurs, mutuelles, crédits d'impôt garde) et par **risque** et non par fonction :
famille 65,8 Md€ ; emploi 51,1 (dont chômage 45,6, insertion 5,6) ; logement 16,1 ; pauvreté-exclusion 34,0 ; invalidité 53,8.
Écarts notables avec la COFOG : logement 16,1 (prestations APL/ALF/ALS) vs 21,1 (COFOG inclut D7, consommations intermédiaires, etc.).
Utiliser **COFOG pour les masses du bloc** et **DREES/Unédic/CNAF pour le détail par prestation**.

---

## Sources principales (téléchargées et lues)

| Code | Source | URL |
|---|---|---|
| S1 | Insee, Comptes nationaux base 2020, T_3301 « Dépenses des APU ventilées par fonction » 1995-2024 (xlsx, créé 28/11/2025) | https://www.insee.fr/fr/statistiques/fichier/8574707/T_3301.xlsx (page https://www.insee.fr/fr/statistiques/8574707) |
| S2 | Idem, T_3306 (ASSO) et T_3305 (APUL) | https://www.insee.fr/fr/statistiques/fichier/8574707/T_3306.xlsx ; …/T_3305.xlsx |
| S3 | Insee, page « Dépenses des APU ventilées par fonction en 2025 » (annonce publication déc. 2026) | https://www.insee.fr/fr/statistiques/8988847 |
| S4 | DREES, *La protection sociale en France et en Europe en 2024*, éd. 2025, tableau détaillé 4 (prestations par risque 2019, 2021-2024) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/CPS2025%20-%20Tableau%20d%C3%A9taill%C3%A9%204%20-%20Prestations%20d%C3%A9taill%C3%A9es%20de%20protection%20sociale%20par%20risque%20de%202019%20%C3%A0%202024.pdf |
| S5 | DREES, Panorama *Minima sociaux et prestations de solidarité*, éd. 2025 (4 déc. 2025) : vue d'ensemble, fiches 04 (cas types), 07, 26, 30, 33, 34 | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/Drees-Pano-MS%202025.pdf |
| S6 | DREES, Suivi mensuel des prestations de solidarité, éd. août 2026 (données juin 2026) | https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260831-suivi-mensuel-des-prestations-de-solidarite-aout-2026 |
| S7 | DREES, « La redistribution diminue de près d'un tiers le taux de pauvreté » (16 avr. 2026, ERFS 2023) | https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260416-Indicateurs-pauvret%C3%A9-avant-apr%C3%A8s-redistribution |
| S8 | Insee Première n° 2117 (9 juil. 2026), niveaux de vie et pauvreté 2024 | https://www.insee.fr/fr/statistiques/fichier/9019316/ip2117.pdf |
| S9 | Insee, *France, portrait social* 2025, fiche « Redistribution monétaire » (Ines 2024), xlsx F20 | https://www.insee.fr/fr/statistiques/fichier/8612544/FPORSOC25-F20.xlsx |
| S10 | Unédic, *Situation financière de l'Assurance chômage à horizon 2028*, oct. 2026 | https://s3.eusc-de-east-1.amazonaws.eu/unedic-eks-prod-cms/2026/10/21/situation-financiere-assurance-chomage-a-horizon-2028-octobre-2026_uid_6ad89d83e213b.pdf |
| S11 | Unédic, communiqué du 21 oct. 2026 (prélèvement de 2 Md€ en 2027) | https://www.unedic.org/actualites/previsions-financieres-de-lassurance-chomage-lunedic-confirme-quun-prelevement-de-2-mdeur-maintiendrait-lassurance-chomage-dans-le-rouge-en-2027 |
| S12 | Unédic, « Le montant d'indemnisation chômage au 4e trimestre 2025 » (27 mai 2026) + page « Nos indicateurs » (T1 2026) | https://www.unedic.org/publications/le-montant-dindemnisation-chomage-au-4e-trimestre-2025 ; https://www.unedic.org/etudes-et-previsions/nos-indicateurs |
| S13 | PLFSS 2027, texte transmis au Sénat (pjl 26-138) : art. 1 (2026 rectifié), rapport annexé (2025-2030), objectif branche famille | https://www.senat.fr/leg/pjl26-138.html |
| S14 | Sénat, rapport n° 144 (2026-2027) commission des affaires sociales PLFSS 2027, tome I | https://www.senat.fr/rap/l26-144-1/l26-144-11.pdf |
| S15 | Ministère du Travail et des Solidarités, « Revalorisation annuelle des prestations sociales au 1er avril 2026 » ; Localtis (décrets du 31 mars 2026) | https://solidarites.gouv.fr/revalorisation-annuelle-des-prestations-sociales-au-1er-avril-2026 ; https://www.banquedesterritoires.fr/prestations-sociales-les-revalorisations-au-1er-avril-et-un-nouveau-guide |
| S16 | Ministère du Travail, dossier de presse « Réforme de la prime d'activité » (févr. 2026) — PDF hébergé par Le Media social | https://www.lemediasocial.fr/hulkStatic/EL/ELI/2026/02/f070b3e19-bc24-44dd-9161-2e6fbfba5a5c/sharp_/ANX/dp-prime-activite.pdf |
| S17 | DREES, ER n° 1379, non-recours à la prime d'activité (juil. 2026) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2026-07/ER1379_Non-recours_PA.pdf |
| S18 | DREES, ER n° 1263 (avr. 2023), opinion et non-recours (cite le taux RSA de 34 % issu du Dossier DREES n° 92, 2022) | https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2023-04/ER1263.pdf |
| S19 | Cour des comptes, *Les finances publiques locales*, juil. 2026 (résultats 2025) | https://www.vie-publique.fr/files/rapport/pdf/304033.pdf |
| S20 | SMIC : info.gouv.fr (1er janv. 2026) et revalorisation du 1er juin 2026 (relayé par la recherche, non relu en entier) | https://www.info.gouv.fr/actualite/le-smic-revalorise-au-1er-janvier-2026 ; https://www.info.gouv.fr/public/index.php/actualite/le-smic-revalorise-le-1er-juin-2026 |

Sources secondaires (tag **[estimation]**) : MoneyVox (PLF 2027 gels, 1er oct. et 4 nov. 2026), Localtis/Banque des territoires (ASU, 4 mars
2026 ; AIS des départements), UNAF (déclaration CCSS mai 2026), DAJ Bercy (rapport Cour des comptes fiscalité et famille), sites d'information
sur l'ASF/CF 2026 — voir § Sources secondaires.

---

## 1. Ventilation par risque, montants et bénéficiaires

### 1.1 Assurance chômage (COFOG 10.5 : 48,5 Md€ en 2024)

**Unédic — recettes, dépenses, solde, dette (Md€)** — **[officiel]** S10 tableau 4 (2027-2028 « sans nouveau prélèvement de l'État »)

| | 2024 | 2025 | 2026 p | 2027 p | 2028 p |
|---|---|---|---|---|---|
| Recettes | 45,2 | 45,4 | 44,3 | 49,4 | 50,9 |
| dont contributions principales avant prélèvement | 29,8 | 30,2 | 30,3 | 30,5 | 31,5 |
| dont **prélèvements de l'État** | **−2,6** | **−3,4** | **−4,1** | (−2,0 annoncé, non intégré) | — |
| dont CSG | 17,3 | 17,6 | 17,2 | 17,9 | 18,3 |
| Dépenses | 45,2 | 45,3 | 46,6 | 48,1 | 48,5 |
| dont **allocations brutes et aides** (ARE, AREF, ASP, ATI, Arce, prime CSP) | **37,1** | **37,2** | **38,1** | **39,3** | **39,5** |
| dont financement France Travail (11 % des recettes N-2) | 4,8 | 5,0 | 5,2 | 5,3 | 5,2 |
| dont caisses de retraite / activité partielle / intérêts nets | 2,5 / 0,1 / 0,6 | 2,4 / 0,1 / 0,5 | 2,4 / 0,1 / 0,7 | 2,5 / 0,1 / 0,9 | 2,5 / 0,1 / 1,1 |
| **Solde** | 0,0 | 0,1 | **−2,3** | **+1,4** (−0,6 avec prélèvement de 2 Md€) | +2,4 |
| **Dette financière nette** | −59,4 | −59,2 | **−61,5** | −60,1 (≈ −62 avec prélèvement) | −57,7 |

- **Ponction de l'État** : 12 Md€ prélevés 2023-2026 selon l'Unédic, 14 Md€ avec le prélèvement de 2 Md€ prévu pour 2027 (S11) [officiel,
  position du gestionnaire]. Prélèvement 2023 ≈ 1,9 Md€ [calcul : 12 − 2,6 − 3,4 − 4,1]. Hors prélèvements, solde 2026 = +1,8 Md€ (S10).
  Sans prélèvements, la dette aurait été 49,4 Md€ fin 2026 (S11) et 45,7 Md€ fin 2028 (S10). Remboursements obligataires : 6,25 Md€ (2026),
  5,25 (2027), 7 (2028).
  - **Neutralité** : techniquement, le mécanisme est une **moindre compensation par l'État des allègements généraux** de contributions
    (S10) ; « prélèvement » ou « ponction » est le vocabulaire du gestionnaire. Dans le modèle, c'est un **transfert État → Unédic**
    (améliore le solde de l'État, dégrade celui de l'Unédic, neutre pour les APU consolidées), pas une baisse des allocations.
- **Allocataires indemnisés** (ARE, AREF, ASP, ATI ; France entière, CVS ; moyenne annuelle) : 2,638 M (2024), 2,624 M (2025),
  **2,631 M (2026 p)**, 2,640 M (2027 p), 2,611 M (2028 p) — S10 tableau 3. Taux de chômage BIT fin d'année : 7,4 % (2024), 8,0 % (2025),
  8,6 % (2026 p), 8,8 % (2027-2028 p).
  - Autre comptage (S12, données brutes, FNA) : 3,8 M de personnes prises en charge et **2,7 M indemnisées au T4 2025** — écart de champ/CVS
    avec S10, ne pas mélanger.
- **Montant moyen** (S12) [officiel] : allocation mensuelle **nette versée** moyenne **1 040 €** (T4 2025), **1 055 € (T1 2026)** ;
  1 128 € (T4 2025) / 1 152 € (T1 2026) pour les allocataires sans activité, 856 € / 820 € pour ceux qui cumulent avec un emploi ;
  femmes 956 €, hommes 1 122 €, < 25 ans 729 €, ≥ 55 ans 1 210 € (T4 2025). 54 % des indemnisés touchent < 1 000 € nets/mois, 7 % > 2 000 €.
  48 % des allocataires travaillent en cours de droit (T1 2026). **Allocation journalière moyenne : non trouvée** (voir Toujours manquant).
  Paramètres : ARE minimale 32,13 €/jour, plafond 294,21 € brut/jour depuis le 1/7/2025 [estimation, relayé] ; **pas de revalorisation
  au 1er juillet 2026** (S10).
- Prestations DREES 2024 (S4) : ARE 32,9 Md€ (31,9 en 2019 : +3,3 %), ARE-formation 1,9, ASP 1,7, ASS/AER 1,7 (régime de solidarité,
  financé par l'État), préretraites 0,5, prestations d'employeurs 7,5.
- **ASS** (État) : 302 300 bénéficiaires en mai 2026 (+8,8 % sur un an), après un point bas de 254 200 en sept. 2024 (S6) ; 584,40 €/mois
  (19,48 €/jour) depuis le 1/4/2026 (S15).

### 1.2 Famille (COFOG 10.4 : 66,7 Md€ en 2024)

Prestations du risque famille, DREES (M€) — **[officiel]** S4 (colonnes 2019, 2021-2024 ; **pas de colonne 2020**)

| Prestation | 2019 | 2021 | 2022 | 2023 | 2024 | Évol. 19-24 [calcul] |
|---|---|---|---|---|---|---|
| **Risque famille (total, tous financeurs)** | 56 782 | 57 193 | 59 370 | 62 858 | **65 807** | +15,9 % |
| Allocations familiales (AF) | 12 683 | 12 791 | 13 082 | 13 265 | **13 790** | +8,7 % |
| Complément familial (CF) | 2 324 | 2 384 | 2 409 | 2 417 | **2 534** | +9,0 % |
| Allocation de soutien familial (ASF) | 1 764 | 1 791 | 2 017 | 3 017 | **3 266** | +85,1 % (revalo +50 % nov. 2022) |
| PAJE allocation de base | 3 364 | 3 017 | 3 015 | 2 971 | **3 035** | −9,8 % |
| PAJE prime naissance | 553 | 738 | 535 | 510 | 519 | |
| PAJE Prepare (congé parental) | 915 | 775 | 759 | 737 | 714 | |
| PAJE CMG (assistante maternelle, garde à domicile) | 6 356 | 6 415 | 6 771 | 7 051 | **7 304** | |
| Allocation de rentrée scolaire (ARS) | 2 027 | 2 067 | 2 137 | 2 089 | **2 199** | +8,5 % |
| Accueil des jeunes enfants (crèches, Fnas…) | 6 818 | 6 246 | 6 710 | 6 990 | 7 516 | |
| Crédit d'impôt frais de garde < 6 ans | 1 229 | 1 118 | 1 260 | 1 614 | 1 721 | (dépense fiscale) |
| **Aide sociale à l'enfance (ASE, départements)** | 8 129 | 8 741 | 9 341 | 10 419 | **11 136** | +37,0 % |
| IJ maternité / congés de naissance | 3 225 / 252 | 3 315 / 319 | 3 368 / 556 | 3 308 / 586 | 3 325 / 609 | |
| Supplément familial de traitement + majorations | 3 111 | 3 168 | 3 247 | 3 351 | 3 433 | |

- Bénéficiaires (S5) : 6,59 M de familles bénéficiaires d'au moins une prestation familiale fin 2023 ; montant moyen 437 €/mois par famille
  aidée en 2023 ; ensemble prestations familiales (champ CNAF+MSA) 34,1 Md€ en 2023 ; AB de la PAJE : 1,4 M de familles fin 2023 ;
  CMG : ≈ 790 000 familles. 2,0 M+ familles reçoivent l'ARS (presse, S-sec.).
- **Quotient familial** : **pas une prestation, ni une dépense fiscale** au sens de Bercy, et hors COFOG. Ordre de grandeur : la Cour des
  comptes évalue à **28 Md€ (2021)** le coût de la prise en compte de la famille par la fiscalité, dont 27,6 Md€ d'impôt sur le revenu —
  **ce montant inclut le quotient conjugal**, pas seulement les demi-parts enfants [estimation, relayé par la DAJ de Bercy]. Plafond de
  l'avantage par demi-part : 1 759 € (revenus 2024). Le PLF 2027 propose un **droit d'option APL / rattachement fiscal** des étudiants
  des foyers aisés à partir du 1/9/2027 [estimation, presse].

### 1.3 Logement (COFOG 10.6 : 21,1 Md€ en 2024)

| | 2019 | 2021 | 2022 | 2023 | 2024 | Source |
|---|---|---|---|---|---|---|
| Aides personnelles au logement (Md€) | 16,86 | 15,85 | 15,57 | 15,75 | **16,06** | S4 [officiel] |
| dont APL / ALF / ALS | 7,57 / 4,05 / 5,06 | 6,89 / 3,62 / 5,18 | 6,84 / 3,38 / 5,21 | 6,95 / 3,33 / 5,35 | **7,11 / 3,32 / 5,53** | S4 |
| Foyers bénéficiaires (fin d'année, M) | | | | 5,87 | **5,81** | S5 |
| Montant moyen par foyer (€/mois) | | | | 226 | | S5 |

- Juin 2026 : **5,54 M de foyers** bénéficiaires (+0,3/+0,4 % sur un an) — S6. L'écart avec les 5,81 M de fin 2024 (S5) tient
  probablement au champ (S6 = suivi mensuel CNAF/MSA) : **non réconcilié**, à vérifier avant usage.
- Baisse 2019-2021 due à la « contemporanéisation » des ressources (1/1/2021) et à la réduction de loyer de solidarité (2018) — S5.
- **PLF 2027** : gel (non-revalorisation) des APL/ALF/ALS en 2027 (art. 74, avec la prime d'activité) — **supprimé par l'AN le 4 nov. 2026**,
  rétablissable au Sénat [estimation, presse]. Rendement : chiffres de presse discordants (« 54 M€ » peu fiable) ; le gel équivalent
  prévu en 2026 était chiffré 108 M€ [estimation]. Revalorisation APL de 1,15 % au 1/10/2026 [estimation, presse].

### 1.4 Pauvreté-exclusion : RSA, prime d'activité (COFOG 10.7 : 36,5 Md€ en 2024)

Prestations DREES (M€) — **[officiel]** S4

| | 2019 | 2021 | 2022 | 2023 | 2024 |
|---|---|---|---|---|---|
| RSA socle (allocation) | 11 440 | 12 113 | 11 752 | 11 823 | **11 984** |
| Prime de Noël | 397 | 410 | 404 | 453 | 392 |
| **Prime d'activité** | 9 431 | 9 836 | 10 330 | 10 657 | **10 557** |
| Aides exceptionnelles (indemnité inflation 2021, etc.) | – | 3 800 | 1 130 | 433 | 0 |
| Hébergement | 2 723 | 3 236 | 2 985 | 3 174 | 3 197 |
| Chèque énergie | 709 | 956 | 1 596 | 1 633 | 789 |
| Bourses enseignement supérieur | 2 234 | 2 438 | 2 384 | 2 444 | 2 603 |
| Demandeurs d'asile (ADA…) | 488 | 382 | 489 | 428 | 367 |
| CCAS-CIAS | 2 143 | 2 213 | 2 285 | 2 441 | 2 483 |
| **Total risque pauvreté-exclusion** | 30 843 | 36 748 | 34 906 | 35 179 | **34 013** |

**RSA**
- Allocataires (foyers) : 1 849 700 fin 2023, **1 840 200 fin 2024** (S5) ; **1,891 M en juin 2026** (+1,9 % sur un an, S6).
- Dépense d'allocation 2023 : 12,2 Md€ (S5 fiche 07, y.c. prime de Noël) ; 549 €/mois par allocataire en moyenne (2023).
- **Financement départemental** (S19, Cour des comptes) [officiel] : dépenses RSA des **départements 9,6 Md€ en 2025** (+1,9 %) ;
  **10,5 Md€** en incluant Paris, Lyon, CTU de Martinique/Guyane, Corse. Hors champ : RSA recentralisé (Mayotte, La Réunion, Guyane,
  Seine-Saint-Denis, Pyrénées-Orientales, Ariège). Dépense par habitant de 67 € à 275 € (médiane 142 €). AIS totales (RSA + APA + PCH)
  = 21,4 Md€ en 2025. Les fractions d'accise sur les énergies (11,9 Md€ en 2025) financent RSA **et** l'acte II de la décentralisation :
  **ne pas en déduire un « reste à charge RSA »**.
  - Reste à charge : **aucun chiffre officiel lu**. Départements de France : reste à charge de 61 % des AIS (≈ 14 Md€ sur ≈ 23 Md€) en 2025
    [estimation, partisane] ; compensation par l'État de la moitié du coût de la revalorisation RSA (85 M€/an sur 170 M€) [estimation].
  - 28 départements ne finançaient pas la revalorisation annuelle fin oct. 2025 (arriérés 11,3 M€) — S19.
- Montant forfaitaire personne seule : 646,52 € (avril 2025) → **651,69 € (1/4/2026)**, +0,8 % (S15). Fin 2024 : 636 € (S5).

**Prime d'activité**
- Foyers : 4,68 M fin 2023, **4,81 M fin 2024** (S5) ; 4,52 M d'allocataires au T3 2025, 8,76 M de personnes couvertes (S16) ;
  **4,73 M en juin 2026** (+2,0 %, S6). Les comptages diffèrent selon la source et la date de référence (non réconciliés).
- Dépense 2024 : **10,56 Md€** (S4) vs **10,7 Md€** (S16, dossier de presse) — écart de champ ou d'arrondi, signalé.
  Montant moyen 2023 : 186 €/mois par foyer (S5).
- **Réforme au 1/4/2026 (LFI 2026)** : hausse de la bonification individuelle entre 1 et 1,15 SMIC (maximum porté de ≈ 186 € à
  ≈ 240,63 €/mois [estimation, presse]) ; **≈ 3 M de ménages gagnent +50 €/mois en moyenne** (S16) [officiel]. Coût annuel de la
  réforme : **non trouvé**. Montant forfaitaire 638,28 € (1/4/2026).
- **PLF 2027** : gel de la prime d'activité en 2027 (art. 74) — supprimé par l'AN le 4 nov. 2026 [estimation, presse].

### 1.5 Handicap et invalidité (COFOG 10.1 : 83,9 Md€ en 2024, y.c. probablement IJ maladie)

Prestations DREES risque invalidité (M€) — **[officiel]** S4

| | 2019 | 2021 | 2022 | 2023 | 2024 |
|---|---|---|---|---|---|
| **AAH** (y.c. compléments) | 10 371 | 11 223 | 11 938 | 12 680 | **13 797** |
| Pensions d'invalidité | 8 023 | 8 104 | 8 530 | 8 973 | 9 523 |
| GRTH (travailleurs handicapés en Esat) | 1 387 | 1 388 | 1 437 | 1 499 | 1 566 |
| ASI | 251 | 301 | 302 | 309 | 322 |
| PCH (< 60 ans) | 1 533 | 1 712 | 1 872 | 2 055 | 2 265 |
| **Total risque invalidité** | 43 386 | 45 766 | 48 212 | 51 158 | **53 809** |

- AAH : 1 352 800 allocataires fin 2023, **1 397 800 fin 2024** (S5) ; **1,407 M en juin 2026** (+2,6 %), dont AAH1 (taux ≥ 80 %) 641 700
  (+0,5 %) et AAH2 (50-79 %) 765 500 (+4,5 %) — S6. Dépense moyenne 811 €/mois/allocataire (2023, S5).
- Croissance AAH 2019-2024 : **+33,0 %** [calcul] — revalorisations exceptionnelles nov. 2018/nov. 2019, puis **déconjugalisation au
  1/10/2023** (effectifs +4,5 % en 2023, +3,3 % en 2024 ; S5). Coût de la déconjugalisation : **non lu** dans une source primaire.
- Montant maximal : 1 033,32 € (avril 2025) → **1 041,59 € (1/4/2026)** (S15). Le PLF 2027 prévoit de revaloriser AAH, RSA et minimum
  vieillesse en avril 2027 (pas de gel) [estimation, presse].

### 1.6 Minima sociaux — vue d'ensemble 2023-2024 — **[officiel]** S5 (vue d'ensemble, tableau 2 ; fiche 07)

| Minimum social | Allocataires fin 2023 | fin 2024 | Dépense 2023 (M€) | €/mois/allocataire 2023 |
|---|---|---|---|---|
| RSA | 1 849 700 | 1 840 200 | 12 218 | 549 |
| AAH | 1 352 800 | 1 397 800 | 12 717 | 811 |
| Minimum vieillesse (ASV+ASPA) — *exclu du bloc (retraites)* | 723 000 | 752 800 | 4 109 | 484 |
| ASS | 253 100 | 265 000 | 1 727 | 552 |
| ADA (demandeurs d'asile) | 107 000 | 86 700 | 448 | 335 |
| ASI | 66 100 | 66 900 | 301 | 373 |
| **Ensemble (hors doubles comptes : 4,20 M / 4,25 M)** | 4 359 200 | 4 416 800 | **31 625** (1,1 % du PIB) | 608 |

Personnes couvertes (conjoints, enfants) : ≈ 6,9 M fin 2023 (10 % de la population). CEJ : 102 000 allocataires fin 2024 ; 153 800 jeunes en
CEJ en mai 2026 (S6).

---

## 2. Tendances 2019-2026 et réformes

| Poste | Tendance chiffrée | Réformes / mesures | Source |
|---|---|---|---|
| Bloc COFOG hors retraites | 222,2 → 260,5 Md€ (2019→2024, +17,2 %) ; pic 263,3 en 2020 (chômage partiel : 10.5 à 75,1) | — | S1 [calcul] |
| Assurance chômage | Allocations + aides ≈ 37 Md€ stables 2024-2025, 38,1 (2026 p), 39,3 (2027 p) ; indemnisés ≈ 2,6 M stables jusqu'en 2028 malgré un chômage à 8,8 % | **Réforme 2023** (modulation contracyclique : durée réduite de 25 % quand le chômage est bas ; quasi en régime de croisière en 2027), **convention 2024**, **avenant 2026** sur les ruptures conventionnelles (au 1/9/2026 : durée max 15 mois < 55 ans, 20,5 mois ≥ 55 ans ; −450 à −500 M€ en 2028, −730 à −900 M€ en régime de croisière). Réformes successives = **9 Md€/an d'économies dès 2028** (Unédic). Pas de revalorisation au 1/7/2026. Prélèvements État 2023-2027 | S10, S11 [officiel] ; paramètre « −25 % » [estimation, non relu dans le décret] |
| RSA | Foyers 1,85 M (2023) → 1,84 M (2024) → 1,89 M (juin 2026, +1,9 %) ; dépense départ. +1,9 % en 2025 | **Loi pour le plein emploi** (déc. 2023) : inscription automatique à France Travail, contrat d'engagement avec **15 h d'activités** hebdomadaires, généralisé au 1/1/2025 ; régime de sanction « suspension-remobilisation » | Effectifs S5, S6 ; conditionnalité **[estimation]**, texte non relu (voir Toujours manquant) |
| Prime d'activité | 9,4 Md€ (2019) → 10,6 (2024) ; foyers 4,8 M | Réforme au 1/4/2026 (+50 €/mois moyens, 3 M ménages) ; gel 2027 proposé puis supprimé par l'AN | S4, S16, presse |
| AAH | +33 % en dépense 2019-2024 ; allocataires 1,41 M (juin 2026) | Déconjugalisation au 1/10/2023 ; dynamique de l'AAH2 (+4,5 %/an) | S4, S5, S6 |
| Famille | +15,9 % 2019-2024 (risque DREES) ; ASF ×1,85 ; AB PAJE −10 % (natalité) | ASF +50 % (nov. 2022) ; PLFSS 2027 : **gel des prestations familiales** (0,5 Md€), **« recentrage » de l'ARS** (0,6 Md€ dans le rapport annexé, 0,5 dans le tableau du Sénat), Fnas (0,5 ou 0,6), carence d'un an pour étrangers hors UE ; transferts de charges vers la branche (congé maternité post-naissance, droits familiaux CNRACL) | S4, S13, S14 |
| Logement | −4,7 % 2019-2024 en € courants (16,9 → 16,1 Md€) ; foyers −1,1 % entre fin 2023 et fin 2024 (5,87 → 5,81 M) ; le chiffre de juin 2026 (5,54 M) n'est pas comparable (cf. § 1.3) | Contemporanéisation 2021 ; RLS 2018 ; gel 2027 proposé puis supprimé par l'AN ; droit d'option étudiants (PLF 2027) | S4, S5, S6 |
| ASE | +37 % 2019-2024 (8,1 → 11,1 Md€) | — | S4 |
| Solidarité à la source | — | Pré-remplissage des déclarations trimestrielles RSA / prime d'activité à partir du « montant net social », déployé depuis mars 2025 [estimation] ; « contemporanéisation » des aides | Localtis (S-sec.) |
| **Allocation sociale unifiée (ASU)** | — | Avant-projet de loi (mars 2026) : **harmonise** (sans fusionner) les bases ressources du RSA, de la prime d'activité et des APL ; objectif « gain au travail ≥ 50 % », sans perte pour les inactifs, à enveloppe constante ; « revenu social de référence » à horizon 2030 ; simulations : −0,5 à −1 point de taux de pauvreté. Avis du CNLE le 12 mai 2026. **Statut après mai 2026 inconnu** (pas d'examen parlementaire trouvé en oct.-nov. 2026) | Localtis 4/3/2026 [estimation] |

Revalorisation légale au 1/4/2026 : **+0,8 %** (ministère, décrets du 31 mars 2026) ; certains médias ont annoncé 0,9 % — retenir 0,8 % (S15).

---

## 3. Distribution entre ménages

### 3.1 Prestations par niveau de vie (avant redistribution), 2024 — **[officiel]** S9 (Ines 2024, ERFS 2022 actualisée)

€ par unité de consommation (UC) et par an ; quintiles de niveau de vie **avant redistribution** (+ D1 et D9) ; **pas de découpage en
10 déciles**. Prime d'activité et minima sociaux sont **regroupés** (RSA, ASPA, ASI, AAH et compléments, CEJ). Les allocations chômage ne sont
pas des transferts redistributifs dans Ines (comptées dans le revenu avant redistribution).

| € / UC / an | < D1 | < Q1 | Q1-Q2 | Q2-Q3 | Q3-Q4 | > Q4 | > D9 | Ensemble |
|---|---|---|---|---|---|---|---|---|
| Niveau de vie avant redistribution | 4 710 | 9 090 | 20 970 | 28 690 | 38 060 | 74 980 | 99 300 | 34 360 |
| Prestations familiales | 2 000 | 1 700 | 860 | 510 | 300 | 150 | 120 | 700 |
| dont allocations familiales | 850 | 740 | 430 | 320 | 230 | 100 | 70 | 360 |
| Aides au logement | 1 920 | 1 320 | 150 | 40 | 30 | 20 | 20 | 310 |
| Prime d'activité + minima sociaux | 3 650 | 2 580 | 710 | 270 | 170 | 90 | 70 | 760 |
| **Total prestations** | 7 570 | 5 600 | 1 720 | 820 | 500 | 260 | 210 | 1 770 |
| Impôt sur le revenu | +20 | +20 | +20 | −260 | −1 170 | −8 500 | −13 900 | −1 980 |
| Niveau de vie après redistribution | 11 960 | 14 100 | 21 110 | 26 740 | 33 880 | 58 690 | 74 410 | 30 900 |

- Parts approximatives reçues par quintile Q1→Q5 [calcul, approx. : montants/UC rapportés à leur somme, en supposant un même nombre d'UC
  par quintile] : prestations familiales 48/24/14/9/4 % ; AF 41/24/18/13/5 % ; aides au logement 85/10/3/2/1 % ; prime d'activité +
  minima 68/19/7/4/2 % ; total prestations 63/19/9/6/3 %.
- Les prestations représentent 5,8 % du niveau de vie et **59,7 %** de la réduction des inégalités (AF 9,1 % ; autres PF 11,0 % ; logement
  12,4 % ; prime d'activité + minima 27,1 %) ; les prélèvements, 40,3 % (S9).
- Ménages pauvres 2023 (S7) : les prestations de solidarité font **36 %** de leur revenu disponible (minima 14 %, PF 10 %, logement 9 %,
  prime d'activité 3 %, CEJ < 1 %) ; 11 % pour les modestes non pauvres ; 2 % au-delà du 4e décile.

### 3.2 Pauvreté avant / après transferts

| Indicateur | Valeur | Année | Source |
|---|---|---|---|
| Taux de pauvreté monétaire (60 % médiane) | **15,4 %** | 2024 (stable vs 2023) | S8 [officiel] |
| Personnes pauvres | **9,817 M** (9,792 M en 2023) | 2024 | S8 |
| Seuil de pauvreté | **1 337 €/mois** personne seule ; 2 005 € couple ; +401 € par enfant < 14 ans, +669 € ≥ 14 ans | 2024 | S8 |
| Niveau de vie médian | 26 740 €/an/UC (2 228 €/mois personne seule) | 2024 | S8 |
| Taux de pauvreté **avant** prestations de solidarité et impôts directs | **21,7 %** (13,8 M) → 15,4 % après (−6,3 pts) | **2023** (dernière année disponible) | S7 |
| Effet par groupe (2023) | familles monoparentales ≥ 2 enfants −21 pts (41 % pauvres après) ; couples 3 enfants −11 (19 %) ; < 20 ans −11 (22 %) ; personnes handicapées ≥ 15 ans −12 (26 %) ; chômeurs −10 (36 %) ; inactifs non retraités −13 (37 %) | 2023 | S7 |
| Rapport S80/S20 | 4,5 après, 8,3 avant ; D9/D1 3,5 vs 5,9 | 2023 | S7 |
| Taux de pauvreté par statut 2024 | salariés 6,9 % ; indépendants 18,4 % ; **chômeurs 36,1 %** ; retraités 10,4 % ; enfants < 18 ans 22,4 % ; **familles monoparentales 34,0 %** ; personnes seules < 65 ans 20,2 % ; couples avec enfants 14,3 % | 2024 | S8 |

### 3.3 Non-recours

| Prestation | Taux de non-recours | Année des données | Source |
|---|---|---|---|
| RSA | **34 %** des foyers éligibles en moyenne chaque trimestre (fourchette 33-37 % selon d'autres travaux) | 2018 | S18 (cite Dossier DREES n° 92, 2022) [officiel, relayé] |
| Prime d'activité | **48 à 52 %** (3,4 M de foyers éligibles, 6,9 M de personnes) ; le non-recours touche surtout les petits droits (< 50 €/UC/mois pour 1/3 des non-recourants) | T4 2021 | S17 [officiel] |
| Effet sur la pauvreté | recours complet à la PA : −0,5 pt de pauvreté (135 000 ménages sortent de la pauvreté) ; recours complet PA + RSA : −0,7 pt | T4 2021 | S17 |
| Minimum vieillesse (personnes seules) | ≈ 50 % (hors bloc) | 2016 | DREES 2022 [estimation, relayé] |
| C2S | 44 % (hors bloc) | 2021 | S5 |
| Assurance chômage | **non trouvé** | — | — |

---

## 4. Soldes des branches et des financeurs

### 4.1 Branche famille (régimes obligatoires de base, Md€) — **[officiel]** S13 (rapport annexé et art. 1), S14

| | 2025 | 2026 rectifié (p) | 2027 (p) | 2028 | 2029 | 2030 |
|---|---|---|---|---|---|---|
| Recettes | 59,7 | 59,4 | 61,8 | 62,0 | 62,5 | 63,2 |
| Dépenses (objectif 2027 = 60,2) | 58,5 | 59,1 | 60,2 | 60,4 | 60,9 | 61,6 |
| **Solde** | **+1,2** | **+0,3** | **+1,6** | +1,6 | +1,6 | +1,6 |

- **Conflit** : la CCSS de mai 2026 (relayée par l'UNAF) prévoyait **−0,5 Md€** en 2026, après des transferts vers d'autres branches
  d'≈ 6 Md€ ; le PLFSS 2027 affiche **+0,3** [estimation vs officiel, à garder en tête].
- 2027 : économies de **1,6 Md€** (gel des prestations familiales 0,5 ; Fnas 0,5 ; ARS 0,6 selon le rapport annexé — le tableau du Sénat
  indique Fnas 0,6 et ARS 0,5) ; transfert à la branche de 1,3 Md€ d'IJ maternité post-naissance. L'excédent serait plafonné à 1,6 Md€
  jusqu'en 2030 par des transferts croissants de CSG vers la maladie dès 2028.
- Ensemble ROBSS : −22,0 (2025), −21,8 (2026 p), −12,7 (2027 p) Md€ (S13).

### 4.2 Unédic — voir § 1.1 (solde −2,3 en 2026 ; +1,4 ou −0,6 en 2027 ; dette 61,5 Md€ fin 2026).

### 4.3 Départements (RSA) — voir § 1.4. Aucun taux de couverture officiel du RSA par les ressources transférées n'a été lu.

---

## 5. Montants prêts à l'emploi pour les personas

### 5.1 Barèmes en vigueur (au 1/4/2026 sauf mention) — **[officiel]** S15, S20 ; ASF/CF **[estimation]**

| Paramètre | Montant mensuel |
|---|---|
| SMIC brut 35 h | 1 823,03 € (1/1/2026) ; **1 867,02 € (1/6/2026)** |
| SMIC net estimé | 1 443,11 € (1/1/2026) ; **1 477,93 € (1/6/2026)** |
| RSA forfaitaire personne seule (avant forfait logement) | 651,69 € |
| Prime d'activité, montant forfaitaire personne seule | 638,28 € |
| AAH taux plein | 1 041,59 € |
| ASS | 584,40 € (19,48 €/jour) |
| BMAF | 478,16 € |
| Allocations familiales, 2 enfants (base) | 153,01 € |
| ARS par enfant (versement annuel, août) | 429,01 € (6-10 ans) ; 452,67 € (11-14) ; 468,36 € (15-18) |
| ASF par enfant (parent isolé, pension non versée) | ≈ 200,78 € [estimation, sites tiers] |
| Complément familial (≥ 3 enfants) | ≈ 198,16 € / 297,27 € majoré [estimation, sites tiers] |
| ARE nette moyenne versée | 1 055 € (T1 2026) ; 1 152 € si aucune activité (S12) |

### 5.2 Cas types officiels DREES (barèmes au **1er janvier 2025**) — **[officiel]** S5 fiche 04

Hypothèses : locataire du parc privé en zone 2 (loyer ≥ loyer plafond), enfants de 6 à 13 ans, recours à 100 %, **RSA majoré et majoration
pour isolement de la prime d'activité exclus** (régime permanent), parent isolé percevant l'ASF et aucune pension alimentaire, couple avec un
seul actif, montants nets de CRDS, SMIC net = 1 426 €/mois. **Antérieurs à la réforme de la prime d'activité (avril 2026) et aux
revalorisations d'avril 2025 et avril 2026.**

Sans revenu d'activité (€/mois) :

| | Seul 0 enf. | Seul 1 enf. | **Seul 2 enf.** | Seul 3 enf. | Couple 0 | Couple 1 | Couple 2 | Couple 3 |
|---|---|---|---|---|---|---|---|---|
| RSA + prime de Noël | 572 | 715 | **619** | 388 | 820 | 978 | 1 024 | 897 |
| Aides au logement | 301 | 422 | **487** | 551 | 365 | 422 | 487 | 551 |
| AF / CF | 0 | 0 | **149** / 0 | 339 / 290 | 0 | 0 | 149 / 0 | 339 / 290 |
| ARS (mensualisée) | 0 | 37 | **73** | 110 | 0 | 37 | 73 | 110 |
| ASF | 0 | 196 | **392** | 588 | 0 | 0 | 0 | 0 |
| **Revenu disponible** | 873 | 1 370 | **1 720** | 2 265 | 1 185 | 1 437 | 1 732 | 2 187 |
| Niveau de vie / seuil de pauvreté | 66 % | 80 % | **82 %** | 91 % | 60 % | 61 % | 63 % | 69 % |

Avec un SMIC net à temps plein (1 426 €) :

| | **Seul 0 enf.** | Seul 1 enf. | **Seul 2 enf.** | Seul 3 enf. | Couple 0 | Couple 1 | Couple 2 | Couple 3 |
|---|---|---|---|---|---|---|---|---|
| Prime d'activité | **246** | 303 | **201** | 0 | 483 | 558 | 595 | 460 |
| Aides au logement | **0** | 211 | **304** | 402 | 73 | 211 | 304 | 402 |
| AF / CF | 0 | 0 | **149** / 0 | 339 / 290 | 0 | 0 | 149 / 0 | 339 / 290 |
| ARS (mensualisée) | 0 | 37 | **73** | 110 | 0 | 37 | 73 | 110 |
| ASF | 0 | 196 | **392** | 588 | 0 | 0 | 0 | 0 |
| **Revenu disponible** | **1 673** | 2 173 | **2 544** | 3 154 | 1 983 | 2 232 | 2 547 | 3 026 |
| Niveau de vie / seuil | 127 % | 127 % | **121 %** | 126 % | 101 % | 94 % | 92 % | 96 % |

Avec un **demi-SMIC** (713 €) : seuls les niveaux de vie sont publiés (tableau 5) — personne seule 1 197 € ; parent isolé 1 enf. 1 359 € ;
**parent isolé 2 enf. 1 319 €** ; couple 2 enf. 1 031 €. Revenu disponible du parent isolé avec 2 enfants à 0,5 SMIC ≈ **2 110 €/mois**
[calcul : 1 319 × 1,6 UC ; ventilation par prestation non publiée].

Autres minima, sans ressources, personne seule (encadré 1) : ASS 591 + logement 301 = 892 € ; ASPA 1 034 + 301 = 1 335 € ;
**AAH + majoration vie autonome 1 121 + logement 301 = 1 422 €** (108 % du seuil) ; en couple (un seul allocataire AAH) 1 486 €.

Seuils de sortie (personne seule) : RSA à 40 % du SMIC ; prime d'activité à 142,5 % du SMIC ; aides au logement à 92,5 % du SMIC (S5).

### 5.3 Cas types du dossier de presse « prime d'activité » (après réforme au 1/4/2026) — **[officiel]** S16

| Cas | Revenu d'activité | PA avant réforme | PA après réforme |
|---|---|---|---|
| Personne seule | 1,15 SMIC / 1,2 / 1,4 | 158 / 130 / 16 € | **212 / 184 / 70 €** |
| Personne seule (« Vincent ») | 2 032 € net | 0 | 56 € |
| Couple biactif 2 enfants | 1,15 / 1,2 / 1,4 / 1,5 SMIC (3 566 € à 1,5) | 314 / 286 / 172 / 115 € | 369 / 340 / 226 / 169 € |
| Couple monoactif 2 enfants | 1,15 / 1,2 / 1,5 / 2 SMIC (1 854 € net cité) | 514 / 485 / 407 / 217 € | 568 / 539 / 461 / 271 € |
| **Parent isolé 2 enfants** | 1,15 / 1,2 / 1,5 SMIC (2 068 € net cité) | 113 / 85 / 0 € | **168 / 139 / 61 €** |

Hypothèses du dossier de presse non détaillées (SMIC de début 2026). La réforme ne toucherait pas la PA au niveau d'un SMIC ou moins
**[estimation]**, d'après la CAF (hausse de la bonification « pour les revenus compris entre le Smic et 1,15 fois le Smic », relayé ; page
CAF non lisible hors navigateur).

### 5.4 Correspondance avec les personas du simulateur

| Persona | Ce qui est publié | Lacune / indication |
|---|---|---|
| Parent isolé, 2 enfants, temps partiel « 16 k€ » | DREES 0,5 SMIC (≈ 2 110 €/mois de revenu disponible [calcul]) et 1 SMIC (2 544 €, dont PA 201, logement 304, AF 149, ASF 392, ARS 73) | **Aucun cas type publié à 16 k€.** Le montant est ambigu (brut ou net, annuel) : 16 k€ nets/an ≈ 1 333 €/mois ≈ 0,9 SMIC net ; 16 k€ bruts/an ≈ 0,7 SMIC. Une interpolation serait un [calcul] ou une [hypothèse], à formuler dans le modèle. RSA majoré et majoration PA isolement exclus des cas DREES ; ARS 2026 = 858 €/an pour 2 enfants de 6-10 ans [calcul : 2 × 429,01] |
| Salarié au SMIC, seul | DREES 2025 : PA 246 €/mois, pas d'aide au logement, revenu disponible 1 673 € | Réforme 2026 a priori sans effet à 1 SMIC [estimation] ; à 1,15 SMIC : 212 € (S16) |
| Chômeur | ARE nette moyenne 1 055 € (T1 2026), 1 152 € sans activité ; ASS en fin de droits 584 € ; RSA 652 € (forfaitaire) | Pas de cas type ménage avec ARE |
| Couple aisé, 2 enfants | AF 153,01 €/mois (base ; modulées selon les revenus, seuils 2026 non lus) ; quotient familial (plafond 1 759 € par demi-part, revenus 2024) ; prestations > D9 ≈ 210 €/UC/an (S9) | Seuils de modulation des AF 2026 non lus |
| Adulte handicapé | AAH 1 041,59 € ; cas DREES 2025 : AAH + MVA 1 121 + logement 301 = 1 422 €/mois | Déconjugalisée depuis 10/2023 |

---

## Données prêtes pour le modèle

```json
{
  "_meta": {
    "fichier": "06-protection-sociale-donnees.md", "version": "v1 2026-11-21", "unite_par_defaut": "Md€ courants",
    "sources": "codes S1-S20 du fichier ; tags dans le texte",
    "avertissement": "bloc COFOG hors retraites = 260.5 Md€ (2024), pas 286 ; pensions COFOG 10.2+10.3 = 432.6 Md€, pas 407"
  },
  "cofog_2024": {
    "total_10": 693.0, "vieillesse_10_2": 392.0, "survivants_10_3": 40.6, "bloc_retraites": 432.6,
    "bloc_autre_protection_sociale": 260.5,
    "detail": {"maladie_invalidite_10_1": 83.9, "famille_10_4": 66.7, "chomage_10_5": 48.5, "logement_10_6": 21.1, "exclusion_10_7": 36.5, "nca_10_9": 3.7},
    "serie_bloc_autre": {"2019": 222.2, "2020": 263.3, "2021": 250.1, "2022": 244.4, "2023": 250.3, "2024": 260.5},
    "ecart_si_pensions_407": 25.6,
    "src": "S1 ; bloc [calcul]", "cofog_2025_publication": "déc. 2026"
  },
  "prestations_drees_2024_meur": {
    "famille_total": 65807, "af": 13790, "cf": 2534, "asf": 3266, "paje_base": 3035, "paje_cmg": 7304, "prepare": 714, "ars": 2199, "ase": 11136, "credit_impot_garde": 1721,
    "chomage_total": 45569, "are": 32924, "are_formation": 1938, "asp": 1731, "ass_aer": 1680,
    "logement_total": 16059, "apl": 7111, "alf": 3323, "als": 5525,
    "pauvrete_total": 34013, "rsa_socle": 11984, "prime_noel": 392, "prime_activite": 10557, "hebergement": 3197, "cheque_energie": 789,
    "invalidite_total": 53809, "aah": 13797, "pensions_invalidite": 9523, "pch_moins_60": 2265, "asi": 322,
    "src": "S4", "note": "colonnes 2019, 2021-2024 seulement"
  },
  "beneficiaires": {
    "rsa_foyers": {"fin_2023": 1849700, "fin_2024": 1840200, "juin_2026": 1891000, "src": "S5,S6"},
    "prime_activite_foyers": {"fin_2023": 4683700, "fin_2024": 4812900, "t3_2025_allocataires": 4520000, "juin_2026": 4731000, "src": "S5,S16,S6", "note": "champs non réconciliés"},
    "aah": {"fin_2023": 1352800, "fin_2024": 1397800, "juin_2026": 1407000, "aah1_juin_2026": 641700, "aah2_juin_2026": 765500, "src": "S5,S6"},
    "ass": {"fin_2024": 265000, "mai_2026": 302300, "src": "S5,S6"},
    "aides_logement_foyers": {"fin_2023": 5871200, "fin_2024": 5809400, "juin_2026": 5540000, "src": "S5,S6", "note": "écart de champ non réconcilié"},
    "familles_prestations_familiales_fin_2023": 6587000,
    "chomeurs_indemnises_moyenne": {"2024": 2638000, "2025": 2624000, "2026p": 2631000, "2027p": 2640000, "2028p": 2611000, "src": "S10"},
    "minima_sociaux_allocataires_fin_2024": 4252000
  },
  "unedic": {
    "recettes": {"2024": 45.2, "2025": 45.4, "2026p": 44.3, "2027p": 49.4, "2028p": 50.9},
    "depenses": {"2024": 45.2, "2025": 45.3, "2026p": 46.6, "2027p": 48.1, "2028p": 48.5},
    "allocations_et_aides": {"2024": 37.1, "2025": 37.2, "2026p": 38.1, "2027p": 39.3, "2028p": 39.5},
    "financement_france_travail": {"2024": 4.8, "2025": 5.0, "2026p": 5.2, "2027p": 5.3, "2028p": 5.2},
    "prelevement_etat": {"2023_calcul": 1.9, "2024": 2.6, "2025": 3.4, "2026": 4.1, "2027_annonce": 2.0, "cumul_2023_2026": 12.0},
    "solde": {"2024": 0.0, "2025": 0.1, "2026p": -2.3, "2027p_sans_prelevement": 1.4, "2027p_avec_prelevement": -0.6, "2028p": 2.4},
    "dette_nette": {"2024": 59.4, "2025": 59.2, "2026p": 61.5, "2027p": 60.1, "2028p": 57.7, "2026_sans_prelevements": 49.4},
    "economies_reformes_par_an_des_2028": 9.0,
    "are_nette_moyenne_eur_mois": {"t4_2025": 1040, "t1_2026": 1055, "t1_2026_sans_activite": 1152, "t1_2026_avec_activite": 820},
    "are_journaliere_moyenne": null,
    "src": "S10,S11,S12"
  },
  "branche_famille": {
    "recettes": {"2025": 59.7, "2026p": 59.4, "2027p": 61.8, "2028p": 62.0, "2029p": 62.5, "2030p": 63.2},
    "depenses": {"2025": 58.5, "2026p": 59.1, "2027p": 60.2, "2028p": 60.4, "2029p": 60.9, "2030p": 61.6},
    "solde": {"2025": 1.2, "2026p": 0.3, "2026_ccss_mai": -0.5, "2027p": 1.6, "2028p": 1.6, "2029p": 1.6, "2030p": 1.6},
    "economies_2027": {"total": 1.6, "gel_prestations": 0.5, "fnas": 0.5, "ars": 0.6, "note": "tableau Sénat : fnas 0.6, ars 0.5"},
    "src": "S13,S14 ; CCSS via UNAF [estimation]"
  },
  "departements_rsa": {
    "depense_2025_departements": 9.6, "depense_2025_y_c_collectivites_similaires": 10.5, "ais_total_2025": 21.4,
    "reste_a_charge_officiel": null, "reste_a_charge_ais_departements_de_france_pct": 61,
    "src": "S19 ; reste à charge [estimation partisane]"
  },
  "distribution_ines_2024_eur_par_uc_an": {
    "tranches": ["<D1", "<Q1", "Q1-Q2", "Q2-Q3", "Q3-Q4", ">Q4", ">D9", "ensemble"],
    "niveau_vie_avant": [4710, 9090, 20970, 28690, 38060, 74980, 99300, 34360],
    "prestations_familiales": [2000, 1700, 860, 510, 300, 150, 120, 700],
    "allocations_familiales": [850, 740, 430, 320, 230, 100, 70, 360],
    "aides_logement": [1920, 1320, 150, 40, 30, 20, 20, 310],
    "prime_activite_et_minima": [3650, 2580, 710, 270, 170, 90, 70, 760],
    "total_prestations": [7570, 5600, 1720, 820, 500, 260, 210, 1770],
    "niveau_vie_apres": [11960, 14100, 21110, 26740, 33880, 58690, 74410, 30900],
    "parts_quintiles_approx_pct": {"prestations_familiales": [48, 24, 14, 9, 4], "aides_logement": [85, 10, 3, 2, 1], "prime_activite_et_minima": [68, 19, 7, 4, 2], "total": [63, 19, 9, 6, 3], "note": "[calcul] approximatif, même nombre d'UC par quintile supposé"},
    "src": "S9", "note": "quintiles de niveau de vie AVANT redistribution ; chômage hors champ"
  },
  "pauvrete": {
    "taux_2024": 15.4, "personnes_2024": 9817000, "seuil_2024_eur_mois": 1337, "mediane_2024_eur_an_uc": 26740,
    "taux_avant_transferts_2023": 21.7, "taux_apres_transferts_2023": 15.4, "personnes_avant_transferts_2023": 13800000,
    "taux_2024_par_groupe": {"familles_monoparentales": 34.0, "chomeurs": 36.1, "salaries": 6.9, "enfants_moins_18": 22.4, "retraites": 10.4, "personnes_seules_moins_65": 20.2, "couples_avec_enfants": 14.3},
    "src": "S7,S8"
  },
  "non_recours": {
    "rsa": {"value": 0.34, "annee": 2018, "src": "S18"},
    "prime_activite": {"bas": 0.48, "haut": 0.52, "annee": 2021, "src": "S17"},
    "assurance_chomage": null
  },
  "baremes_2026_eur_mois": {
    "smic_brut_janv": 1823.03, "smic_net_janv": 1443.11, "smic_brut_juin": 1867.02, "smic_net_juin": 1477.93,
    "rsa_seul": 651.69, "prime_activite_forfait_seul": 638.28, "aah_max": 1041.59, "ass": 584.40, "bmaf": 478.16,
    "af_2_enfants": 153.01, "ars_6_10": 429.01, "ars_11_14": 452.67, "ars_15_18": 468.36,
    "asf_par_enfant_estimation": 200.78, "cf_estimation": 198.16,
    "revalorisation_avril_2026_pct": 0.8, "src": "S15,S20 ; ASF/CF [estimation]"
  },
  "cas_types_drees_janv_2025_eur_mois": {
    "hypotheses": "locataire privé zone 2, enfants 6-13 ans, recours 100 %, sans RSA majoré ni majoration isolement PA, ASF sans pension, smic net 1426",
    "seul_0_enfant": {"sans_revenu": {"rsa": 572, "logement": 301, "revenu_disponible": 873}, "smic": {"prime_activite": 246, "logement": 0, "revenu_disponible": 1673}, "demi_smic_niveau_vie": 1197},
    "parent_isole_2_enfants": {"sans_revenu": {"rsa": 619, "logement": 487, "af": 149, "ars": 73, "asf": 392, "revenu_disponible": 1720}, "smic": {"prime_activite": 201, "logement": 304, "af": 149, "ars": 73, "asf": 392, "revenu_disponible": 2544}, "demi_smic_niveau_vie": 1319, "demi_smic_revenu_disponible_calcul": 2110},
    "couple_2_enfants_monoactif": {"sans_revenu": {"rsa": 1024, "logement": 487, "af": 149, "ars": 73, "revenu_disponible": 1732}, "smic": {"prime_activite": 595, "logement": 304, "af": 149, "ars": 73, "revenu_disponible": 2547}},
    "aah_seul_sans_ressources": {"aah_mva": 1121, "logement": 301, "revenu_disponible": 1422},
    "ass_seul_sans_ressources": {"ass": 591, "logement": 301, "revenu_disponible": 892},
    "src": "S5 fiche 04"
  },
  "cas_types_prime_activite_reforme_2026_eur_mois": {
    "seul": {"1.15": [158, 212], "1.2": [130, 184], "1.4": [16, 70]},
    "parent_isole_2_enfants": {"1.15": [113, 168], "1.2": [85, 139], "1.5": [0, 61]},
    "couple_monoactif_2_enfants": {"1.15": [514, 568], "1.2": [485, 539], "1.5": [407, 461], "2": [217, 271]},
    "couple_biactif_2_enfants": {"1.15": [314, 369], "1.2": [286, 340], "1.4": [172, 226], "1.5": [115, 169]},
    "format": "parts de SMIC -> [avant, après réforme]", "gain_moyen": 50, "menages_gagnants": 3000000, "src": "S16"
  },
  "mesures_2027_proposees": {
    "gel_prestations_familiales": 0.5, "ars_recentrage": 0.6, "fnas": 0.5,
    "gel_apl_et_prime_activite": {"statut": "art. 74 PLF 2027 supprimé par l'AN le 4/11/2026", "rendement": null},
    "prelevement_unedic": 2.0, "revalorisation_rsa_aah_avril_2027": "prévue (inflation)"
  }
}
```

---

## Toujours manquant

1. **Éditions 2026** des panoramas DREES *Minima sociaux* et *Protection sociale en France et en Europe* : inexistantes au 21/11/2026 (DREES
   indique qu'aucune édition 2026 du panorama minima sociaux n'est prévue). Dépenses par minimum social 2024-2025 : non lues (jeu de données
   DREES « barèmes, effectifs et dépenses 2024 » en open data, non téléchargé).
2. **COFOG 2025** : publication Insee en décembre 2026 ; composition fine de 10.2 (ASPA, APA) et classement exact des IJ, de l'AAH et de la
   PCH entre 10.1 et 10.7 non vérifiés.
3. **Allocation journalière moyenne ARE** (brute/nette) et taux de non-recours à l'assurance chômage : non trouvés (DARES/Unédic open data à
   explorer).
4. **Coût de la réforme 2026 de la prime d'activité** et crédits PLF 2027 des programmes 304 (prime d'activité), 157 (AAH), 109 (aides au
   logement) et 102 (ASS) : non lus (rapports spéciaux PLF 2027 non trouvés).
5. **Rendement du gel APL/prime d'activité 2027** : chiffres de presse discordants, aucun chiffre officiel lu.
6. **RSA conditionné à 15-20 h** : date de généralisation (1/1/2025), sanctions et effets chiffrés non relus dans un texte primaire (loi
   n° 2023-1196, décrets 2025). Coût de la **déconjugalisation de l'AAH** non lu.
7. **Reste à charge RSA des départements** : pas de chiffre officiel (Cour des comptes, DGCL/OFGL) ; seulement l'estimation de Départements de
   France.
8. **ASU (allocation sociale unifiée)** : statut législatif après mai 2026 inconnu ; aucune simulation de gagnants/perdants publiée lue.
9. **Distribution par décile** (et non par quintile) de chaque prestation, y compris les allocations chômage : non disponible dans Ines/FPS ;
   la demander à la DREES (Ines) ou l'estimer.
10. **Cas type « 16 k€ »** et cas types avec barèmes 2026 (après réforme PA, RSA majoré, APL du parc social) : à simuler (OpenFisca / Ines,
    ou simulateur CAF), non publiés.
11. Montants officiels 2026 de l'**ASF** et du **complément familial**, et seuils de modulation des AF : relayés par des sites tiers, non lus
    sur caf.fr / service-public.
12. Branche famille : **détail des prestations 2025-2027** par poste (rapport CCSS sept. 2026) non lu.

---

## Sources secondaires

- MoneyVox, « RSA, AAH, APL… la liste des versements CAF revalorisés en 2027 (ou pas) » (1er oct. 2026) — https://www.moneyvox.fr/votre-argent/actualites/110623/rsa-aah-apl-la-liste-des-versements-caf-revalorises-en-2027
- MoneyVox, « APL et prime d'activité : le gel… supprimé par les députés » (4 nov. 2026) — https://www.moneyvox.fr/votre-argent/actualites/111113/apl-et-prime-activite-le-gel-des-aides-versees-par-la-caf-en-2027-supprime-par-les-deputes
- Localtis, « Allocation sociale unifiée : que contient l'avant-projet de loi ? » (4 mars 2026) — https://www.banquedesterritoires.fr/allocation-sociale-unifiee-que-contient-lavant-projet-de-loi
- Localtis, « À la veille de leurs Assises, les départements voient rouge sur le budget » (AIS, reste à charge 61 %) — https://www.banquedesterritoires.fr/la-veille-de-leurs-assises-les-departements-voient-rouge-sur-le-budget
- UNAF, déclaration à la CCSS (28 mai 2026) — https://www.unaf.fr/app/uploads/sites/3/2026/06/26.05.28-declaration-unaf-ccss-vf.pdf
- DAJ Bercy, rapport Cour des comptes sur la prise en compte de la situation familiale dans l'imposition — https://www.economie.gouv.fr/daj/lettre-de-la-daj-rapport-cour-des-comptes-prise-en-compte-situation-familiale-imposition
- CAF, « Les réponses à vos questions sur l'évolution de la prime d'activité en 2026 » — https://caf.fr/allocataires/actualites/actualites-nationales/les-reponses-vos-questions-sur-l-evolution-de-la-prime-d-activite-en-2026
- DREES, ER 1379 page (non-recours PA) — https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/260708-non-recours-prime-dactivite-2021
- ASF/CF 2026 (sites tiers) — https://salerya.fr/aides/famille/allocation-soutien-familial/ ; barème CAF (non lu) https://www.caf.fr/professionnels/offres-et-services/accompagnement-des-allocataires/bareme-allocation-de-soutien-familial
- La finance pour tous, « Ce qui change au 1er avril 2026 » (annonce 0,9 %) — https://www.lafinancepourtous.com/2026/03/31/rsa-prime-dactivite-allocations-familiales-cheque-energie-frais-de-sante-ce-qui-change-au-1er-avril-2026/
