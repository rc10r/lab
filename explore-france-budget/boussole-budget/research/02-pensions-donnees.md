# Boussole budgétaire — Retraites : données détaillées (v1, 25 oct. 2026)

Complète `01-background.md` §2 et §4 (lacunes 1-3). Toutes les valeurs ont été lues dans les fichiers
sources (xlsx open data DREES/Insee, PDF COR) sauf mention contraire.

**Tags** : **[officiel]** = Insee, DREES, COR, DSS/CCSS, Cour des comptes, rapports parlementaires ;
**[calcul]** = calcul simple de notre part sur données officielles (effectif × montant moyen × 12, etc.) ;
**[estimation]** = tiers (IPP, presse, think tanks) ; **[hypothèse]** = paramètre de calibrage du modèle ;
**[interpolation]** = interpolation linéaire entre deux valeurs officielles.

**Attention au champ** (source principale d'écarts entre chiffres) :
- **« Ensemble »** = retraités résidant en France **ou à l'étranger** (17,3 M de droit direct fin 2024).
  À utiliser pour les leviers de *dépense* (indexation, gel, sous-indexation) : les pensions versées à
  l'étranger sont revalorisées aussi.
- **« France »** = résidents en France (16,4 M fin 2024). À utiliser pour les leviers *fiscaux/sociaux*
  (CSG, IR, abattement) : les non-résidents ne paient ni CSG ni IR français sur leur pension (ils paient
  une cotisation maladie spécifique).
- Les ancres de la fiche 05 DREES citées dans 01-background (34 % ≤ 1 000 €, 1 % > 5 150 €) sont sur le
  champ **France** ; la table EIR à 100 € ci-dessous est sur le champ **Ensemble** (d'où 37,7 % ≤ 1 000 €).

## Sources principales (téléchargées et lues)

| Code | Source | URL |
|---|---|---|
| S1 | DREES, *Distribution des pensions mensuelles*, EIR 2020 (xlsx, mis en ligne 16/07/2025) | https://data.drees.solidarites-sante.gouv.fr/explore/dataset/4178_distribution-des-pensions-mensuelles/information/ |
| S2 | DREES, *Caractéristiques de tous les retraités (résidant en France)*, EIR 2020 (xlsx : onglets TxCSG, Quintiles, Minima, Naissance-Résidence) | https://data.drees.solidarites-sante.gouv.fr/explore/dataset/3013_donnees-statistiques-sur-les-caracteristiques-des-retraites/information/ |
| S3 | DREES, *Données de l'enquête annuelle auprès des caisses de retraite* (EACR + modèle Ancêtre, données fin 2024, version du 26 mai 2026) + documentation | https://data.drees.solidarites-sante.gouv.fr/explore/dataset/donnes_eacr/information/ |
| S4 | DREES, *Le minimum vieillesse en 2024* (xlsx, mis en ligne déc. 2025) | https://data.drees.solidarites-sante.gouv.fr/explore/dataset/1377_le-minimum-vieillesse/information/ |
| S5 | COR, Rapport annuel juin 2026 (version définitive) | https://www.cor-retraites.fr/sites/default/files/2026-07/RA_2026_def_0.pdf |
| S6 | COR, séance du 5 fév. 2026, doc. 2 « Niveau de vie des retraités » | https://www.cor-retraites.fr/sites/default/files/2026-02/Doc_02_Niveau%20vie%20des%20retrait%C3%A9s_SGCOR.pdf |
| S7 | COR, séance du 5 fév. 2026, doc. 6 « Le patrimoine des retraités » | https://www.cor-retraites.fr/sites/default/files/2026-02/Doc_06_Patrimoine_SGCOR.pdf |
| S8 | Insee Focus 371 (déc. 2025), patrimoine des ménages début 2024 (HVP 2023-24) | https://www.insee.fr/fr/statistiques/8672665 |
| S9 | Insee, Montants de patrimoine brut 2024 (xlsx) | https://www.insee.fr/fr/statistiques/8894780 |
| S10 | Insee, Espérance de vie à divers âges 1994-2025 (xlsx, 13/01/2026) | https://www.insee.fr/fr/statistiques/2416631 |
| S11 | Insee Résultats ERFS 2023 (fév. 2026), tableau T03 composition du revenu disponible par âge | https://www.insee.fr/fr/statistiques/8731688 |
| S12 | IPP, *Comment mettre à contribution les retraités pour le redressement des finances publiques ?* (sept. 2026, TAXIPP) | https://www.ipp.eu/publication/comment-mettre-a-contribution-les-retraites-pour-le-redressement-des-finances-publiques/ |
| S13 | DREES, *Les retraités et les retraites* éd. 2026 — chiffres relayés (le PDF DREES est bloqué par le pare-feu du site depuis notre environnement) | https://www.sapiendo-retraite.fr/sapiendo-acteur-de-la-retraite/actualites-sapiendo-retraite/rapport-drees-2026 |
| S14 | Cour des comptes, RALFSS 2025 (pensions versées à l'étranger), via IFRAP | https://www.ifrap.org/retraite/fraude-aux-prestations-retraite-versees-letranger-28-des-indus-de-la-branche-vieillesse |
| S15 | Sénat, rapport PLF 2026, mission « Régimes sociaux et de retraite » | https://www.senat.fr/rap/l25-139-324/l25-139-324-syn.pdf |

Note : la fiche 04/05 de l'édition 2026 du panorama DREES n'a pas pu être lue directement (pare-feu
DREES). Les données détaillées 2024 viennent de l'EACR/Ancêtre (S3), qui alimente cette édition.

---

## 1. Distribution des pensions

### 1.1 Table EIR 2020 par tranche de 100 € — **[officiel]** S1
Champ **Ensemble** (France + étranger), bénéficiaires d'un droit direct dans au moins un régime de base,
vivants au 31/12/2020. Montants **bruts mensuels**, tous régimes (base + complémentaire), y compris
majoration pour 3 enfants. « Totale » = droit direct + réversion + majoration enfants.
Les tableaux nets et « carrière complète » (tab. 2, 3, 4, 6, 7, 8) existent aussi dans le même fichier.

Parts en % par tranche [0-100[, [100-200[, …, [4400-4500[, ≥ 4500 (46 tranches) :

```
DD brut  Ensemble : 2.98 3.75 3.76 3.40 3.05 3.09 3.45 4.33 5.24 4.65 | 4.02 4.32 4.25 4.44 4.48 4.15 3.74 3.38 3.24 3.11 | 3.02 2.53 2.20 1.93 1.66 1.43 1.24 1.09 0.97 0.81 | 0.72 0.59 0.54 0.43 0.38 0.33 0.31 0.29 0.25 0.23 | 0.21 0.17 0.15 0.15 0.13 | 1.42
DD brut  Femmes   : 2.32 5.17 5.83 5.34 4.77 4.78 5.25 6.53 6.69 5.67 | 4.50 4.63 4.14 3.91 3.57 3.12 2.75 2.48 2.40 2.33 | 2.32 1.89 1.58 1.36 1.13 0.91 0.76 0.69 0.56 0.44 | 0.39 0.26 0.25 0.17 0.15 0.13 0.11 0.10 0.08 0.08 | 0.06 0.06 0.04 0.04 0.03 | 0.24
DD brut  Hommes   : 3.72 2.17 1.45 1.23 1.13 1.20 1.43 1.88 3.61 3.52 | 3.48 3.98 4.36 5.03 5.50 5.31 4.85 4.40 4.18 3.98 | 3.79 3.25 2.89 2.56 2.26 2.00 1.78 1.54 1.44 1.22 | 1.08 0.95 0.87 0.72 0.64 0.56 0.52 0.50 0.43 0.39 | 0.37 0.31 0.28 0.27 0.23 | 2.74
Tot brut Ensemble : 2.43 2.46 2.35 2.17 2.00 2.06 2.28 2.94 4.36 4.44 | 4.20 4.40 4.59 4.82 4.90 4.75 4.47 4.23 4.00 3.76 | 3.63 2.99 2.60 2.30 1.99 1.73 1.53 1.33 1.17 1.01 | 0.90 0.76 0.67 0.57 0.51 0.46 0.40 0.38 0.31 0.29 | 0.26 0.22 0.20 0.19 0.18 | 1.82
Tot brut Femmes   : 1.41 2.76 3.18 3.05 2.82 2.90 3.17 4.10 5.72 5.47 | 5.05 5.10 5.12 5.05 4.76 4.42 4.06 3.81 3.64 3.43 | 3.24 2.60 2.19 1.93 1.64 1.32 1.14 1.02 0.88 0.71 | 0.64 0.49 0.42 0.35 0.30 0.29 0.24 0.22 0.17 0.15 | 0.12 0.11 0.10 0.09 0.09 | 0.55
Tot brut Hommes   : 3.57 2.12 1.43 1.18 1.08 1.11 1.29 1.65 2.83 3.30 | 3.25 3.63 4.00 4.57 5.05 5.10 4.92 4.71 4.40 4.13 | 4.06 3.42 3.05 2.71 2.39 2.19 1.97 1.69 1.50 1.34 | 1.19 1.06 0.95 0.82 0.73 0.66 0.57 0.55 0.48 0.44 | 0.42 0.35 0.32 0.31 0.28 | 3.24
```

Les petites pensions (< 300 €) correspondent surtout à des carrières courtes en France (polypensionnés
avec un régime étranger, résidents à l'étranger) : en tableau « carrière complète », la part < 500 € est ≈ 0,3 %.

Parts cumulées (champ Ensemble, 2020) [calcul sur S1] :

| ≤ seuil | DD F | DD H | DD Ens. | Totale F | Totale H | Totale Ens. |
|---|---|---|---|---|---|---|
| 500 € | 23,4 % | 9,7 % | 16,9 % | 13,2 % | 9,4 % | 11,4 % |
| 1 000 € | 52,4 % | 21,3 % | 37,7 % | 34,6 % | 19,6 % | 27,5 % |
| 1 200 € | 61,5 % | 28,8 % | 46,0 % | 44,7 % | 26,4 % | 36,1 % |
| 1 500 € | 73,1 % | 43,7 % | 59,2 % | 59,7 % | 40,1 % | 50,4 % |
| 2 000 € | 86,2 % | 66,4 % | 76,8 % | 79,0 % | 63,3 % | 71,6 % |
| 2 500 € | 94,5 % | 81,2 % | 88,2 % | 90,6 % | 78,9 % | 85,1 % |
| 3 000 € | 97,8 % | 89,1 % | 93,7 % | 95,7 % | 87,6 % | 91,9 % |
| 4 000 € | 99,5 % | 95,8 % | 97,8 % | 99,0 % | 95,1 % | 97,1 % |
| 4 500 € | 99,8 % | 97,3 % | 98,6 % | 99,5 % | 96,8 % | 98,2 % |

Déciles interpolés dans la table à 100 € (champ Ensemble, € brut/mois, 2020) [calcul sur S1] :

| | D1 | D2 | D3 | D4 | D5 | D6 | D7 | D8 | D9 |
|---|---|---|---|---|---|---|---|---|---|
| DD Ensemble | 287 | 599 | 842 | 1 057 | 1 293 | 1 519 | 1 786 | 2 106 | 2 632 |
| DD Femmes | 243 | 428 | 634 | 800 | 959 | 1 168 | 1 413 | 1 742 | 2 179 |
| DD Hommes | 525 | 962 | 1 228 | 1 433 | 1 621 | 1 842 | 2 095 | 2 449 | 3 080 |
| Totale Ensemble | 430 | 830 | 1 060 | 1 285 | 1 492 | 1 709 | 1 957 | 2 268 | 2 825 |

### 1.2 Déciles officiels, champ **France** (EIR 2020) — **[officiel]** S2 (onglet TxCSG, colonne Ensemble)

| € brut/mois, fin 2020 | D1 | D2 | D3 | D4 | Méd. | D6 | D7 | D8 | D9 | Moyenne |
|---|---|---|---|---|---|---|---|---|---|---|
| DD (y c. majoration enfants) | 402 | 729 | 933 | 1 156 | 1 382 | 1 604 | 1 872 | 2 190 | 2 730 | 1 536 |
| Totale (DD + réversion + maj.) | 610 | 910 | 1 136 | 1 344 | 1 540 | 1 753 | 1 994 | 2 304 | 2 861 | 1 689 |

- Pension totale moyenne y c. minimum vieillesse et accessoires : 1 711 € (France), 1 645 € (Ensemble) ; DD y c. maj. : 1 536 € (France), 1 476 € (Ensemble) ; Femmes / Hommes (Ensemble) 1 152 / 1 840 €. [officiel] S2
- Indices : D9/D1 des pensions totales = 4,7 ; D9/D1 droit direct = 6,8 (France). [officiel] S2
- **Quintiles de pension DD (France, 2020)** [officiel] S2, part de la masse [calcul] :

| Quintile | Effectif | DD moyen (y c. maj.) | Pension totale moyenne | Part de la masse DD | % minimum vieillesse | Âge moyen | Part complémentaire* |
|---|---|---|---|---|---|---|---|
| Q1 | 3,13 M | 403 € | 828 € | 5,2 % | 14,5 % | 77,2 | 35 % |
| Q2 | 3,13 M | 940 € | 1 133 € | 12,2 % | 3,0 % | 73,8 | 46 % |
| Q3 | 3,13 M | 1 381 € | 1 497 € | 18,0 % | 0,1 % | 72,7 | 43 % |
| Q4 | 3,13 M | 1 879 € | 1 952 € | 24,5 % | 0 % | 72,5 | 40 % |
| Q5 | 3,13 M | 3 076 € | 3 142 € | 40,1 % | 0 % | 73,1 | 38 % |

\* « Part de la complémentaire en % de la retraite de base et complémentaire » : définition exacte non
précisée dans le fichier (vraisemblablement moyenne sur les retraités) — **ce n'est pas une part de masse**, voir §2.3.

### 1.3 Données 2024 (pas de distribution fine publiée) — **[officiel]** S3/S13
| Indicateur (fin 2024) | Valeur | Source |
|---|---|---|
| Retraités de droit direct, Ensemble / France | 17 298 245 / 16 429 118 | S3 (Ancêtre 2024) |
| Avantage principal DD moyen (hors majorations, hors réversion), Ensemble / France | 1 646,9 € / 1 705,0 € brut | S3 |
| DD moyen y c. majorations, France | 1 752 € brut (1 626 € net) | S13 (DREES éd. 2026) |
| Femmes / Hommes, avantage DD moyen (Ensemble) | 1 320,4 € / 2 017,2 € | S3 |
| Femmes / Hommes, avantage DD moyen (France) | 1 349,1 € / 2 123,3 € | S3 |
| Tous retraités (DD et/ou réversion), Ensemble / France | 18 184 379 / 16 903 772 | S3 |
| Nouveaux retraités DD 2024 | 857 880 (Ensemble, Ancêtre) ; 718 000 primo-liquidants (DREES) | S3 / S13 |
| Pension DD moyenne primo-liquidants 2024 | 1 637 € brut | S13 |
| Masse des pensions de vieillesse 2024 | 395 Md€ (13,5 % PIB) | S13 |

Les « 1 705 € » de la presse = avantage principal DD (S3, hors majorations) ; « 1 752 € » = y c. majorations.

### 1.4 Remise à l'échelle 2020 → 2024 [calcul]
- Ratio d'avantage DD moyen 2024/2020 : France 1 705,0 / 1 487,9 = **×1,146** ; Ensemble 1 646,9 / 1 425,9 = **×1,155** (S3).
- Ratio effectifs DD 2024/2020 : 17 298 245 / 16 674 470 = ×1,037 (Ensemble).
- Pour la tranche ouverte ≥ 4 500 € (1,42 % des DD, champ Ensemble) : une moyenne de tranche calée
  pour retrouver la moyenne officielle (1 476 €) donnerait 8 600 € — implausible (pour les femmes, le
  même calage donnerait 17 700 €). L'écart de ~2,5 % entre la moyenne implicite de la table (point
  milieu) et la moyenne officielle n'est donc pas imputable à la seule tranche haute. Recommandation
  **[hypothèse]** : moyenne de tranche ≥ 4 500 € = 6 000 € (cohérent avec l'ancre France 1 % > 5 150 €,
  moyenne 6 470 €), puis facteur multiplicatif uniforme pour caler la moyenne de l'année cible.
  Avec 6 000 € : moyenne implicite 1 439 € (DD) et 1 628 € (totale) ; les retraités > 3 000 € (6,3 %)
  reçoivent ≈ 18 % de la masse DD ; ceux ≤ 1 000 € (37,7 %) ≈ 14 % [calcul].

---

## 2. Masse des pensions par régime (fin 2024)

### 2.1 Effectifs et masses par caisse — effectifs et montants moyens **[officiel]** S3 (A-Cadrage, EACR 2024) ; masses **[calcul]** = effectif × montant moyen mensuel × 12
Les effectifs **ne s'additionnent pas** entre régimes (polypensionnés). m1 = avantage principal DD
moyen (minima inclus, hors majorations/réversion) ; m2 = réversion moyenne.

| Régime | Retraités DD | m1 (€/mois) | Masse DD (Md€/an) | Bénéf. réversion | m2 (€/mois) | Masse réversion | Masse totale* |
|---|---|---|---|---|---|---|---|
| CNAV (régime général, y c. ex-SSI base) | 14 744 736 | 777,0 | 137,5 | 2 846 750 | 376,0 | 12,8 | 160,4 |
| Agirc-Arrco | 12 795 748 | 542,2 | 83,3 | 2 997 475 | 354,0 | 12,7 | 89,4** |
| FPE civils (SRE) | 1 641 380 | 2 341,8 | 46,1 | 317 539 | 1 057,9 | 4,0 | 52,1 |
| FPE militaires (SRE) | 376 810 | 1 907,4 | 8,6 | 135 138 | 856,0 | 1,4 | 10,5 |
| CNRACL | 1 393 246 | 1 470,2 | 24,6 | 196 309 | 665,8 | 1,6 | 27,7 |
| MSA salariés | 1 678 770 | 300,5 | 6,1 | 634 064 | 108,2 | 0,8 | 7,2 |
| MSA exploitants (base) | 1 023 064 | 437,7 | 5,4 | 311 055 | 233,3 | 0,9 | 6,6 |
| MSA exploitants compl. | 616 621 | 136,9 | 1,0 | 118 647 | 66,5 | 0,1 | 1,1 |
| SSI complémentaire (RCI) | 1 202 469 | 147,9 | 2,1 | 374 713 | 86,0 | 0,4 | 2,5 |
| Ircantec | 2 108 941 | 149,5 | 3,8 | 249 531 | 92,4 | 0,3 | 4,3 |
| ERAFP (RAFP) | 603 362 | 36,7 | 0,3 | 2 032 | 30,8 | 0,0 | 0,3 |
| CNIEG (IEG) | 136 781 | 3 154,5 | 5,2 | 38 503 | 1 335,3 | 0,6 | 6,0 |
| SNCF | 157 708 | 2 410,0 | 4,6 | 66 729 | 985,0 | 0,8 | 5,5 |
| RATP | 35 429 | 2 824,2 | 1,2 | 10 052 | 1 087,7 | 0,1 | 1,4 |
| FSPOEIE (ouvriers d'État) | 62 155 | 2 160,6 | 1,6 | 27 206 | 916,6 | 0,3 | 2,0 |
| ENIM (marins) | 62 598 | 965,4 | 0,7 | 39 565 | 493,0 | 0,2 | 1,0 |
| CANSSM (mines) | 86 133 | 609,9 | 0,6 | 86 620 | 313,4 | 0,3 | 1,0 |
| CRPCEN (clercs de notaire) | 70 377 | 1 036,0 | 0,9 | 9 202 | 651,3 | 0,1 | 1,0 |
| Banque de France | 14 769 | 2 890,6 | 0,5 | 2 835 | 1 473,8 | 0,05 | 0,6 |
| CNBF base / compl. (avocats) | 16 590 / 15 731 | 1 098 / 1 079 | 0,2 / 0,2 | — | — | — | 0,2 / 0,3 |
| CNAVPL base / compl. (prof. libérales) | 460 991 / 424 386 | **non publié** | n.d. | — | — | — | n.d. |
| **Tous régimes (Ancêtre), Ensemble** | **17 298 245** | **1 646,9** | **341,9** | **4 406 638** | **725,1** | **38,3** | — |
| Tous régimes, France | 16 429 118 | 1 705,0 | 336,1 | 3 861 502 | 784,7 | 36,4 | — |

\* masse totale = effectif « dtot » × montant total moyen (y c. majorations) × 12. \*\* Pour l'Agirc-Arrco,
« mont » n'inclut pas toutes les composantes (doc. EACR). Lacunes : montants CNAVPL non publiés, CRPNPAC
(navigants aériens) et petits régimes absents.
- Somme des masses par caisse : DD ≈ 334,6 Md€ (hors CNAVPL), totale ≈ 381 Md€ ; à comparer à 341,9 Md€
  de DD tous régimes (Ancêtre) + 38,3 Md€ de réversion ≈ 380 Md€, à 395 Md€ de « pensions de vieillesse »
  DREES 2024 (S13, inclut minimum vieillesse, majorations, etc.) et à 422 Md€ de dépenses COR 2025 (S5,
  périmètre plus large : FSV, gestion, autres charges, année suivante). Ordre de grandeur cohérent.

### 2.2 Financement — **[officiel]** S5 (COR RA 2026, tableau 2.2, année 2025)
| Ressource 2025 | Md€ | % |
|---|---|---|
| Cotisations (hors contribution d'équilibre) | 277,0 | 65,6 % |
| dont salariés / employeurs / non-salariés / opérateurs État | 100,9 / 154,6 / 14,5 / 7,1 | |
| **Contribution d'équilibre de l'État employeur (FPE, CAS Pensions)** | **49,3** | 11,7 % |
| **Subventions d'équilibre aux régimes spéciaux** (y c. subvention à la Cnav pour l'intégration financière des régimes en fermeture) | **7,7** | 1,8 % |
| Impôts et taxes affectés (ITAF), dont CSG 21,9 | 64,7 | 15,3 % |
| Transferts externes (CNAF 11,2 ; Unédic 3,9 ; autres 1,3) | 16,5 | 3,9 % |
| Produits financiers / autres | 5,6 / 1,4 | 1,6 % |
| **Total ressources (y c. produits financiers)** | **422,2** | 100 % |

- « Contributions et subventions d'équilibre » = 49,3 + 7,7 ≈ 57 Md€ ≈ **1,9 % du PIB en 2025** → 1,1 % en 2070 (S5).
- **Point contesté à afficher** : selon le CAE (Paris, Focus 121, sept. 2025, cité par le COR), la contribution
  « d'équilibre » réelle au régime des fonctionnaires d'État serait de 21,5 Md€ en 2023, contre 50,4 Md€
  inscrits au CAS Pensions (39,6 civils + 10,8 militaires) : l'écart reflète un taux de cotisation employeur
  implicite élevé, pas un « déficit caché ». [officiel S5 / estimation CAE]
- Subventions budgétaires de la mission « Régimes sociaux et de retraite » (SNCF, RATP, marins, mines,
  SEITA…) : 6,0 Md€ en PLF 2026 (6,2 Md€ en 2024). [officiel] S15 (périmètre plus étroit que les 7,7 Md€ du COR).
- Régimes spéciaux : subvention d'État = 75 à 80 % des ressources (marins, ouvriers d'État) ; apport Cnav =
  60 % (SNCF, RATP) à 80 % (mines). [officiel] S5

### 2.3 Part base / complémentaire
| Mesure | Valeur | Tag |
|---|---|---|
| Part des régimes complémentaires dans la masse DD tous régimes, 2024 (Agirc-Arrco 83,3 + Ircantec 3,8 + RCI 2,1 + MSA-RCO 1,0 + RAFP 0,3 + CNBF 0,2 ≈ 90,6 Md€ / 334,6 Md€) | **≈ 27 %** | [calcul] S3 (hors CNAVPL compl., CRPNPAC) |
| Même ratio, salariés du privé seuls : Agirc-Arrco / (CNAV + MSA sal. + Agirc-Arrco) | ≈ 37 % | [calcul] S3 |
| « Part de la complémentaire en % de la retraite de base et complémentaire », France 2020 | 40 % (F 38 %, H 43 %) | [officiel] S2 — indicateur individuel moyen, pas une part de masse |
Pour un levier « gel du régime de base seul », utiliser la part de masse (~73 % base), pas les 40 %.

---

## 3. Retraités par taux de CSG

### 3.1 Effectifs et masses, EIR 2020, champ **France** — **[officiel]** S2 (onglet TxCSG) ; masses [calcul]
| Statut CSG (fin 2020) | Effectif | Part | Pension totale brute moy. | DD moy. (y c. maj.) | Masse totale/an | Part de la masse | Âge moyen | % min. vieillesse |
|---|---|---|---|---|---|---|---|---|
| Exonérés (0 %) | 2 915 k | 18,6 % | 977 € | 741 € | 34,2 Md€ | 10,6 % | 76,6 | 17,2 % |
| Taux réduit 3,8 % | 2 418 k | 15,5 % | 1 360 € | 1 158 € | 39,5 Md€ | 12,3 % | 75,4 | 0,3 % |
| Taux médian 6,6 % | 4 301 k | 27,5 % | 1 614 € | 1 442 € | 83,3 Md€ | 25,9 % | 74,3 | 0 % |
| Taux plein 8,3 % | 6 014 k | 38,4 % | 2 276 € | 2 139 € | 164,3 Md€ | 51,1 % | 71,5 | 0,7 % |
| **Total** | **15 647 k** | 100 % | 1 711 € | 1 536 € | 321,2 Md€ | 100 % | 73,9 | 3,5 % |

Par sexe (effectifs) : femmes 1 746 / 1 352 / 2 354 / 2 999 k ; hommes 1 168 / 1 066 / 1 947 / 3 015 k. [officiel] S2
Champ Ensemble (avec résidents à l'étranger) : exonérés 3 819 k (les 0,9 M de non-résidents sont classés
« exonérés »), autres catégories identiques. [officiel] S2

Déciles de pension totale brute par statut (France 2020) : exonérés D1 284 / méd. 917 / D9 1 371 € ;
réduit 726 / 1 395 / 1 909 € ; médian 747 / 1 661 / 2 336 € ; plein 897 / 2 128 / 3 713 €. [officiel] S2
(La CSG dépend du revenu fiscal de référence du foyer, d'où le chevauchement des distributions.)

### 3.2 Effectifs 2024 (tous régimes, modèle Ancêtre) — **[officiel]** S3 (table A-Prelev_sociaux)
| Retraités de droit direct, fin 2024, champ Ensemble | Effectif | Part |
|---|---|---|
| Exonérés (y c. ≈ 0,87 M non-résidents) | 3 815 436 | 22,1 % |
| Taux réduit 3,8 % | 2 320 138 | 13,4 % |
| Taux médian 6,6 % | 3 742 249 | 21,6 % |
| Taux plein 8,3 % | 7 420 422 | 42,9 % |
| Total | 17 298 245 | 100 % |
Droits dérivés (réversion), fin 2024 : 1 516 823 / 734 526 / 502 775 / 1 652 513 (total 4 406 637).
Ces effectifs recoupent ceux du droit direct (3,52 M de personnes cumulent les deux) : ne pas les additionner.

**Rupture de série** : dans la même table, 2020-2022 donnent ≈ 5,2 M exonérés et ≈ 3,0 M au taux médian
(2020 : 5 247 518 / 2 424 587 / 2 963 234 / 6 039 132), incompatible avec l'onglet TxCSG de l'EIR 2020
(3,82 M / 2,42 M / 4,30 M / 6,01 M). 2023-2024 reviennent au niveau ≈ 3,8 M exonérés. La documentation
EACR cite ces chiffres comme « fin 2023 » avec 22,1 % au médian. C'est une coquille : ce sont les valeurs
de la ligne **2024** du tableau, et la part au médian y est de 21,6 %.
→ **Pour le modèle** : effectifs 2024 (tableau ci-dessus) × montants moyens par statut de l'EIR 2020 (§3.1)
remis à l'échelle ×1,146.

### 3.3 Rendements de l'alignement sur 9,2 %
| Mesure | Rendement | Tag / source |
|---|---|---|
| Alignement des **deux taux les plus hauts** (6,6 % et 8,3 %) sur 9,2 %, 2027 | **4,2 Md€/an** | [estimation] IPP S12 (TAXIPP) |
| Suppression de l'abattement fiscal de 10 % | 5,4 Md€/an | [estimation] IPP S12 |
| Désindexation complète des retraites de base (1 an) | 5,2 Md€/an (net) | [estimation] IPP S12 |
| Contrôle mécanique : masse 2024 au taux plein ≈ 232 Md€ × 0,9 pt = 2,1 Md€ ; masse au médian ≈ 83 Md€ × 2,6 pt = 2,2 Md€ ; total ≈ **4,25 Md€** brut | 4,25 Md€ | [calcul] S2 × S3 — cohérent avec l'IPP |
| Alignement du seul taux plein (8,3 → 9,2 %) | ≈ 2,1 Md€ brut (avant effets IR/CSG déductible) | [calcul] |
| Pas de chiffrage officiel (DSS/PLFSS/Cour des comptes) trouvé pour l'alignement | — | — |

---

## 4. Croisements pension × niveau de vie × patrimoine

### 4.1 Patrimoine par âge de la personne de référence, début 2024 — **[officiel]** S8/S9 (HVP 2023-24, patrimoine **brut**)
| Âge PR | Moyenne | D1 | Médiane | D9 |
|---|---|---|---|---|
| < 30 ans | 104 400 | 3 600 | 26 100 | 296 400 |
| 30-39 | 265 000 | 6 200 | 146 200 | 620 100 |
| 40-49 | 367 600 | 7 400 | 215 200 | 850 000 |
| 50-59 | 464 800 | 7 700 | 254 100 | 1 021 900 |
| 60-69 | 462 500 | 4 000 | 245 000 | 1 024 700 |
| 70 ans + | 420 300 | 7 800 | 247 600 | 900 500 |
| Ensemble | 374 900 | 6 200 | 205 100 | 857 700 |

- Patrimoine **net**, ensemble des ménages début 2024 : D1 4 600, médiane 148 100, D9 750 400, P95 1 151 500, P99 2 728 900 €. [officiel] S8
- Le patrimoine net par âge n'est pas publié dans l'Insee Focus 371.
- Patrimoine brut par CSP de la personne de référence (2024) [officiel] S8 :

| | Moyenne | D1 | Médiane | D9 |
|---|---|---|---|---|
| Retraité ancien cadre ou prof. libérale | 818 600 | 132 000 | 535 400 | 1 692 000 |
| Retraité ancien agriculteur, artisan, commerçant, chef d'entreprise | 586 200 | 41 700 | 318 900 | 1 134 500 |
| Retraité ancien autre salarié | 258 200 | 5 900 | 191 100 | 583 200 |

- Concentration (2024) : les 10 % les mieux dotés détiennent 48 % du patrimoine brut ; les 1 %, 15 %. [officiel] S8

### 4.2 Ménages retraités et haut patrimoine (HVP 2020-21) — **[officiel]** S7 (COR doc. 6, fév. 2026)
- Les ménages retraités = 36,2 % des ménages et détiennent 38,5 % du patrimoine brut. Patrimoine brut moyen 337 000 € (+2,5 % vs actifs).
- Patrimoine **net** moyen hors reste : 310 000 € (retraités) contre 240 000 € (actifs), soit +29 %.
- Patrimoine brut médian des ménages retraités : 217 900 € (actifs 173 200 €) ; D9 retraités 718 400 € (actifs 751 800 €).
- Dans le **dernier décile de patrimoine brut** (tous ménages) : 36 % de ménages retraités, 34 % actifs de 50 ans et plus, 29 % actifs de moins de 50 ans.
- Les 10 % de retraités les mieux dotés détiennent 42 % du patrimoine des retraités (actifs : 51 %).
- Ménages à la fois dans le top 10 % de patrimoine et le top 10 % de niveau de vie (1,6 M de ménages) :
  20,4 % retraités anciens cadres, 7,6 % retraités anciens indépendants, 5,1 % retraités anciens autres salariés, soit ≈ 33 % de retraités.

### 4.3 Revenus des ménages retraités — **[officiel]** S6 / S11 (ERFS 2023)
- Ménage dont la PR est retraitée (2023, €/mois) : pensions 2 641, revenus d'activité 138, revenus du patrimoine 555, prestations 59, moins impôts 120 et prélèvements sociaux 294, soit un **revenu disponible de 2 978 €** (actifs 4 263 €). Taille moyenne : 1,5 personne. S6
- Composition du revenu disponible selon l'âge de la PR (2023) : 65-74 ans, pensions 80,5 % et patrimoine 18,2 % ; 75 ans et plus, 88,8 % et 20,6 % ; ensemble des ménages, 26,9 % et 11,4 %. S11
- Retraités par tranche de niveau de vie (2022) : voir 01-background (DREES fiche 09).

### 4.4 Part de la masse des pensions par décile de niveau de vie des ménages
- **Aucune donnée plus récente que 2020 trouvée.** L'Insee ERFS 2023 ne publie pas de composition du revenu par décile.
  Dernière valeur : 10e décile 17 % de la masse (59 Md€), 1er décile 3 % (8,8 Md€), en 2020 [estimation, Observatoire des inégalités d'après DREES].
- Indicateur voisin : 40 % de la masse DD va au quintile supérieur des **pensions individuelles** (§1.2). Ce quintile de pension ne coïncide pas avec un quintile de niveau de vie.

---

## 5. Dispositifs et paramètres démographiques

### 5.1 Minimum vieillesse (ASV + ASPA) — **[officiel]** S4 (fin 2024, montants sur l'année 2024)
| Indicateur | Valeur |
|---|---|
| Allocataires ASV + ASPA | **754 460** (ASPA 652 470 ; ASV 101 990), +4,3 % sur un an |
| dont régime général / SASPA / salariés agricoles | 653 550 / 65 850 / 22 330 |
| Dépense ASV + ASPA 2024 | **4 586 M€** (ASPA 4 046 ; ASV 540) + 253 M€ d'allocations de premier étage |
| ASI (invalidité, pour info) | 66 940 allocataires ; 314 M€ |
| Profil | 56 % de femmes ; 77 % d'isolés ; âge moyen 73,5 ans |
| Nouveaux allocataires ASPA 2024 | 70 660 |
| EIR 2020 (France) : retraités DD au minimum vieillesse | 550 k (3,5 %), montant moyen 434 €/mois |

### 5.2 Minima de pension (minimum contributif, minimum garanti) — **[officiel]** S2 (EIR 2020, France)
- 5 649 k bénéficiaires d'un minimum de pension (36,1 % des retraités), dont 3 893 k dans leur régime principal (24,9 %).
  Leur DD moyen est de 988 € ; il tombe à 667 € pour ceux qui touchent le minimum dans leur régime principal.
- Par statut CSG : 61 % des exonérés, 46 % au taux réduit, 36 % au médian, 20 % au taux plein.
- Les tableaux EACR 2024 (onglet E-Minima) semblent porter sur les flux de nouveaux liquidants, pas sur le stock. Aucun stock 2024 publié n'a été trouvé.

### 5.3 Réversion — **[officiel]** S3 / S13 / S5
| Indicateur (fin 2024) | Valeur |
|---|---|
| Bénéficiaires d'une réversion (Ensemble) | **4 406 638** (France 3 861 502) ; 87 % de femmes |
| dont sans droit direct | 886 134 (France 474 654) |
| Réversion moyenne (avantage dérivé) | 725,1 €/mois (France 784,7 €) |
| Masse de réversion | **≈ 38,3 Md€/an** [calcul] |
| Part de la réversion dans la pension totale des femmes | 19,3 % (22,3 % en 2014) S5 |
| Écart F/H : DD −37 %, avec réversion −25 % | S13 |

### 5.4 Âges, espérance de vie, ratio démographique
| Indicateur | Valeur | Source |
|---|---|---|
| Âge conjoncturel de départ 2024 | 62 ans 11 mois (F 63 a 3 m, H 62 a 7 m) | [officiel] DREES via S13 |
| Âge conjoncturel de départ 2024, par caisse | CNAV 63,6 ; Agirc-Arrco 63,4 ; FPE civils 63,2 ; CNRACL 62,5 ; SNCF 59,2 ; RATP 56,9 ; CNIEG 60,2 | [officiel] S3 |
| Âge conjoncturel 2025 → projection | 63,1 ans → 64,6 ans dans les années 2040 | [officiel] S5 |
| Âge moyen des retraités DD (France, fin 2020) | 73,9 ans ; taux plein 71,5, exonérés 76,6 | [officiel] S2 |
| Espérance de vie à 60 ans, 2025 (provisoire) | F 27,9 ans ; H 23,9 ans | [officiel] S10 |
| Espérance de vie à 65 ans, 2025 | F 23,6 ; H 20,0 | [officiel] S10 |
| Espérance de vie à 62 ans, 2025 | F ≈ 26,2 ; H ≈ 22,3 | [interpolation] S10 |
| Espérance de vie à 64 ans, 2025 | F ≈ 24,5 ; H ≈ 20,8 | [interpolation] S10 |
| Rapport cotisants / retraités | 2,1 (2002), **1,8 (2025)**, 1,3 (2070) | [officiel] S5 |
| Personnes en emploi par retraité | 1,77 (2024) ; 2,02 (2004) | [officiel] DREES via S13 |
| Pension moyenne / revenu d'activité moyen | 54,6 % (2025) → 45,3 % (2070) | [officiel] S5 |
| Équilibre sur 5 ans par la seule masse des pensions | −1,4 % dès 2026 (−8,6 % pour l'équilibre moyen à 2070) ; ou +0,4 pt de prélèvement | [officiel] S5 tab. 2.11 |

---

## 6. Retraités résidant à l'étranger
| Indicateur | Valeur | Tag / source |
|---|---|---|
| Retraités DD résidant à l'étranger, fin 2020 | 905 k (5,5 %), dont 769 k nés à l'étranger | [officiel] S2 |
| Pension moyenne totale brute / DD médian (non-résidents, 2020) | 504 € / 179 €/mois | [officiel] S2 |
| Retraités DD à l'étranger, fin 2024 | 869 127 (17 298 245 − 16 429 118) | [calcul] S3 |
| Masse DD versée à l'étranger, 2024 | ≈ 5,7 Md€/an (moyenne ≈ 549 €/mois) | [calcul] S3 |
| Réversions à l'étranger, 2024 | ≈ 545 k bénéficiaires, ≈ 2,0 Md€/an | [calcul] S3 |
| **Tous retraités à l'étranger (DD et/ou réversion), 2024** | **1 280 607 personnes** (dtot 18 184 379 − 16 903 772), dont 411 480 avec une réversion seule (46 % des bénéficiaires de réversion sans droit direct) ; **masse ≈ 7,7 Md€/an** tous régimes | [calcul] S3 |
| Cour des comptes : fin 2022, 1,1 M de retraités du régime général et 853 k de l'Agirc-Arrco à l'étranger ; 5,9 Md€ versés en 2022 (≈ 2,7 % des retraites) ; 77 % dans 6 pays (Algérie, Portugal, Espagne, Italie, Maroc, Belgique) | 5,9 Md€ | [officiel] Cour des comptes RALFSS 2025 (via S14) |
Le chiffre de 869 k ne compte que les titulaires d'un droit direct. Les 1,1 M du régime général cités par la
Cour des comptes incluent les réversions seules. Les 7,7 Md€ (2024, tous régimes) sont cohérents avec les
5,9 Md€ de la Cour (2022, régime général + Agirc-Arrco seulement).
Les « 2 M de pensionnés » souvent cités additionnent des personnes dans deux régimes : ce sont des doublons.

---

## Données prêtes pour le modèle

```json
{
  "pension_distribution_eir2020": {
    "source": "DREES EIR 2020, data.drees 4178 (S1)",
    "champ": "Ensemble (France + étranger), droit direct dans un régime de base, vivants 31/12/2020",
    "unit": "€ brut/mois, base+complémentaire, y c. majoration 3 enfants",
    "bin_lower_bounds": [0,100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600,1700,1800,1900,2000,2100,2200,2300,2400,2500,2600,2700,2800,2900,3000,3100,3200,3300,3400,3500,3600,3700,3800,3900,4000,4100,4200,4300,4400,4500],
    "bin_upper_bounds": "lower+100 ; dernière tranche ouverte (≥4500)",
    "dd_share_pct_ensemble": [2.98,3.75,3.76,3.40,3.05,3.09,3.45,4.33,5.24,4.65,4.02,4.32,4.25,4.44,4.48,4.15,3.74,3.38,3.24,3.11,3.02,2.53,2.20,1.93,1.66,1.43,1.24,1.09,0.97,0.81,0.72,0.59,0.54,0.43,0.38,0.33,0.31,0.29,0.25,0.23,0.21,0.17,0.15,0.15,0.13,1.42],
    "dd_share_pct_femmes":   [2.32,5.17,5.83,5.34,4.77,4.78,5.25,6.53,6.69,5.67,4.50,4.63,4.14,3.91,3.57,3.12,2.75,2.48,2.40,2.33,2.32,1.89,1.58,1.36,1.13,0.91,0.76,0.69,0.56,0.44,0.39,0.26,0.25,0.17,0.15,0.13,0.11,0.10,0.08,0.08,0.06,0.06,0.04,0.04,0.03,0.24],
    "dd_share_pct_hommes":   [3.72,2.17,1.45,1.23,1.13,1.20,1.43,1.88,3.61,3.52,3.48,3.98,4.36,5.03,5.50,5.31,4.85,4.40,4.18,3.98,3.79,3.25,2.89,2.56,2.26,2.00,1.78,1.54,1.44,1.22,1.08,0.95,0.87,0.72,0.64,0.56,0.52,0.50,0.43,0.39,0.37,0.31,0.28,0.27,0.23,2.74],
    "total_share_pct_ensemble": [2.43,2.46,2.35,2.17,2.00,2.06,2.28,2.94,4.36,4.44,4.20,4.40,4.59,4.82,4.90,4.75,4.47,4.23,4.00,3.76,3.63,2.99,2.60,2.30,1.99,1.73,1.53,1.33,1.17,1.01,0.90,0.76,0.67,0.57,0.51,0.46,0.40,0.38,0.31,0.29,0.26,0.22,0.20,0.19,0.18,1.82],
    "total_share_pct_femmes":   [1.41,2.76,3.18,3.05,2.82,2.90,3.17,4.10,5.72,5.47,5.05,5.10,5.12,5.05,4.76,4.42,4.06,3.81,3.64,3.43,3.24,2.60,2.19,1.93,1.64,1.32,1.14,1.02,0.88,0.71,0.64,0.49,0.42,0.35,0.30,0.29,0.24,0.22,0.17,0.15,0.12,0.11,0.10,0.09,0.09,0.55],
    "total_share_pct_hommes":   [3.57,2.12,1.43,1.18,1.08,1.11,1.29,1.65,2.83,3.30,3.25,3.63,4.00,4.57,5.05,5.10,4.92,4.71,4.40,4.13,4.06,3.42,3.05,2.71,2.39,2.19,1.97,1.69,1.50,1.34,1.19,1.06,0.95,0.82,0.73,0.66,0.57,0.55,0.48,0.44,0.42,0.35,0.32,0.31,0.28,3.24],
    "within_bin_value": "point milieu ; tranche ≥4500 : 6000 € [hypothèse]",
    "implied_mean_2020": {"dd": 1439, "total": 1628},
    "calibration_factor_2020": {"dd": 1.026, "total": 1.0},
    "calibration_note": "étape 1 : multiplier les valeurs de la table DD par 1.026 pour retrouver la moyenne officielle 2020 (seule la table DD présente cet écart) ; étape 2 : appliquer mean_factor 2020→2024",
    "official_mean_2020_dd_ensemble": 1476,
    "official_mean_2020_total_ensemble": 1624,
    "rescale_to_2024": {"mean_factor_ensemble": 1.155, "mean_factor_france": 1.146, "count_factor": 1.037}
  },
  "deciles_france_2020_brut": {
    "source": "DREES EIR 2020 TxCSG (S2), champ France",
    "dd_incl_maj": [402,729,933,1156,1382,1604,1872,2190,2730],
    "total": [610,910,1136,1344,1540,1753,1994,2304,2861],
    "mean_dd_incl_maj": 1536, "mean_total": 1689
  },
  "csg_groups": {
    "rates": [0.0, 0.038, 0.066, 0.083],
    "labels": ["exonere","reduit","median","plein"],
    "count_2024_dd_ensemble": [3815436, 2320138, 3742249, 7420422],
    "count_2024_dd_france_approx": [2946309, 2320138, 3742249, 7420422],
    "count_2020_dd_france": [2915000, 2418000, 4301000, 6014000],
    "mean_total_brut_2020_france": [977, 1360, 1614, 2276],
    "mean_dd_incl_maj_2020_france": [741, 1158, 1442, 2139],
    "total_pension_mass_share_2020_france": [0.106, 0.123, 0.259, 0.511],
    "mass_2024_median_plein_mdeur_calc": [83.1, 232.3],
    "note": "exonérés Ensemble incluent ~0,87 M non-résidents (approx. France = 3 815 436 − 869 127)"
  },
  "csg_alignment_yield_mdeur": {"ipp_two_top_rates_to_9_2": 4.2, "mechanical_check": 4.25, "plein_only_mechanical": 2.1},
  "regimes_2024": {
    "unit": "Md€/an, masse droit direct (avantage principal) [calcul EACR]",
    "CNAV": 137.5, "AgircArrco": 83.3, "FPE_civils": 46.1, "FPE_militaires": 8.6, "CNRACL": 24.6,
    "MSA_salaries": 6.1, "MSA_exploitants_base": 5.4, "MSA_RCO": 1.0, "SSI_RCI": 2.1, "Ircantec": 3.8, "RAFP": 0.3,
    "CNIEG": 5.2, "SNCF": 4.6, "RATP": 1.2, "FSPOEIE": 1.6, "ENIM": 0.7, "CANSSM": 0.6, "CRPCEN": 0.9, "BdF": 0.5, "CNBF": 0.4,
    "CNAVPL": null,
    "total_dd_tous_regimes": 341.9, "total_reversion": 38.3,
    "share_complementaire_in_dd_mass": 0.27
  },
  "state_funding_2025_mdeur": {"fpe_contribution_equilibre": 49.3, "subventions_equilibre": 7.7, "pct_pib_total": 1.9, "cae_true_fpe_equilibrium_2023": 21.5},
  "aspa_2024": {"beneficiaries": 754460, "spending_mdeur": 4.586},
  "reversion_2024": {"beneficiaries": 4406638, "without_dd": 886134, "mean_eur_month": 725.1, "mass_mdeur": 38.3},
  "abroad_2024": {"dd_retirees": 869127, "all_retirees": 1280607, "reversion_only": 411480, "dd_mass_mdeur": 5.7, "reversion_mass_mdeur": 2.0, "total_mass_mdeur": 7.7},
  "demography": {"ratio_cotisants_retraites_2025": 1.8, "ratio_2070": 1.3, "age_conj_depart_2024": 62.92,
                  "ev60_2025": {"F": 27.9, "H": 23.9}, "ev65_2025": {"F": 23.6, "H": 20.0},
                  "ev62_2025_interp": {"F": 26.2, "H": 22.3}, "ev64_2025_interp": {"F": 24.5, "H": 20.8}}
}
```

## Toujours manquant
1. **Distribution fine 2024** (tranches de 100 €) : rien de plus récent que l'EIR 2020. Aucune diffusion de l'EIR 2024 n'a été trouvée. Fiches 04/05 de l'édition DREES 2026 non lues (pare-feu).
2. **Masse des pensions par décile de niveau de vie des ménages** après 2020 ; pas de croisement publié pension × niveau de vie × patrimoine au niveau individuel (seulement par CSP ou âge, §4).
3. **Patrimoine net** par âge ou statut retraité en 2024 (seulement le brut ; le net retraités date de 2021, COR).
4. **Montants CNAVPL** (base et sections complémentaires) et CRPNPAC ; stock 2024 des bénéficiaires du minimum contributif.
5. **Chiffrage officiel** (DSS / annexe PLFSS / Cour des comptes) de l'alignement de la CSG des retraités et rendement CSG par taux ; seul l'IPP (4,2 Md€) est disponible.
6. **Espérance de vie exacte à 62 et 64 ans** (tables de mortalité Insee non consultées ; valeurs interpolées).
7. Effet des **seuils de RFR** (lissage par parts) : pas de distribution des foyers retraités autour des seuils de CSG.
