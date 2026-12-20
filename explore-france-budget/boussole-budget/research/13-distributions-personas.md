# Boussole budgétaire — Distributions officielles et calage des personas (v1, 21 nov. 2026)

Objectif : placer correctement les 11 personas du simulateur (`app/index.html`, `PERSONAS` et `DISTRIB`) dans les distributions
nationales de **niveau de vie**, de **salaires**, de **patrimoine** et de **loyers**. Ce fichier complète `01-background.md`,
`02-pensions-donnees.md` (pensions) et `06-protection-sociale-donnees.md` (minima sociaux).

**Tags** : **[officiel]** = Insee, DREES, DEPP, SDES, DGFiP (lu dans le PDF ou le xlsx source) ; **[officiel, relayé]** = chiffre officiel
lu via un relais (presse, moteur de recherche) et non dans la source primaire ; **[calcul]** = calcul simple de notre part (formule donnée) ;
**[estimation]** = chiffrage d'un tiers, contestable ; **[hypothèse]** = paramètre de calibrage du modèle.

## Avertissements de champ (à lire avant d'utiliser les seuils)

| Point | Conséquence pour le modèle |
|---|---|
| **Années** : niveaux de vie **2024** (ERFS, paru juillet 2026) ; patrimoine **début 2024** (HVP 2023-2024) ; salaires du privé **2024 et 2025** ; personas en **valeurs 2026** (SMIC, AAH 2026) | Comparer des revenus 2026 à des seuils 2024 surclasse un peu les personas. On propose de revaloriser les seuils de revenu de **×1,030** [hypothèse] = inflation 2025 (+0,9 %, [officiel, relayé] DGFiP) × prévision 2026 (+2,1 %, PLF 2027, `01`). Le déclenchement d'une revalorisation automatique du SMIC au 1er juin 2026 (inflation ≥ 2 % depuis janvier) suggère que +2,1 % est un minimum. Ne **pas** revaloriser les seuils de patrimoine (pas d'indice pertinent). |
| **Champs géographiques** : ERFS = France **métropolitaine**, ménages ordinaires, revenu déclaré ≥ 0, personne de référence non étudiante ; HVP = France **hors Mayotte** ; Base Tous salariés = France y compris DOM | Écarts mineurs, à mentionner dans la méthode. |
| **Unités** : niveau de vie = **par UC et par personne** (chaque membre du ménage a le niveau de vie du ménage ; les déciles partagent des **personnes**) ; patrimoine = **par ménage** (déciles de **ménages**, pas d'UC) | Ne jamais diviser le patrimoine par les UC pour le classer. |
| **Seuil du 1 % de niveau de vie** : non publié par l'ERFS. Seul Filosofi 2021 le donne (autre source, autre champ) | Valeur 2024 **calculée** (§1.3) ; à ne pas présenter comme officielle. |
| **Structure des ménages** : IP 2090 = parts de **ménages** ; IP 2117 = parts de **personnes** | Préciser lequel on affiche. |

## Sources principales (téléchargées et lues)

| Code | Source | URL |
|---|---|---|
| S1 | Insee Première n° 2117, *Niveau de vie et pauvreté en 2024* (juillet 2026), PDF + xlsx (figures 1 à 4, tableaux complémentaires 1 à 4) | https://www.insee.fr/fr/statistiques/9019316 ; https://www.insee.fr/fr/statistiques/fichier/9019316/ip2117.xlsx |
| S2 | Insee, chiffres-clés *Distribution des niveaux de vie 1996-2024* (xlsx, juillet 2026) | https://www.insee.fr/fr/statistiques/2416808 |
| S3 | Insee, chiffres-clés *Niveau de vie et indicateurs d'inégalités 1975-2024* | https://www.insee.fr/fr/statistiques/2491918 |
| S4 | Insee, chiffres-clés *Niveau de vie moyen par décile 1996-2024* | https://www.insee.fr/fr/statistiques/2417897 |
| S5 | Insee, *France, portrait social* éd. 2025, fiche *Redistribution monétaire* (F20, données 2024) | https://www.insee.fr/fr/statistiques/8612544 |
| S6 | Insee, *Revenus et patrimoine des ménages* éd. 2024, fiche *Très hauts revenus* (Filosofi 2021) | https://www.insee.fr/fr/statistiques/7941389 |
| S7 | Insee Première n° 2079, *Salaires dans le secteur privé en 2024* (oct. 2025) | https://www.insee.fr/fr/statistiques/8657156 |
| S8 | Insee Première n° 2132, *Salaires dans le secteur privé en 2025* (2026) | https://www.insee.fr/fr/statistiques/fichier/9087193/ip2132.pdf |
| S9 | Insee Première n° 2100, *Salaires dans la fonction publique de l'État en 2024* (mai 2026) | https://www.insee.fr/fr/statistiques/8986474 |
| S10 | DEPP, Note d'information n° 2026-36, *Rémunérations des enseignants en 2024* | https://www.education.gouv.fr/sites/default/files/document/depp-ni-2026-36pdf-519727.pdf |
| S11 | Insee Première n° 2114, *Revenus d'activité des non-salariés en 2024* (juin 2026) | https://www.insee.fr/fr/statistiques/9013403 |
| S12 | SMIC 2026 : Service-public (1er janvier), code du travail numérique et vie-publique (1er juin) | https://www.service-public.gouv.fr/particuliers/actualites/A17008 ; https://code.travail.gouv.fr/actualite/le-smic-augmente-au-1er-juin-2026-etes-vous-concerne ; https://www.vie-publique.fr/questions-reponses/281551-le-smic-en-quatre-questions |
| S13 | Insee, chiffres-clés *Distribution du patrimoine des ménages début 2024* (HVP 2023-2024) | https://www.insee.fr/fr/statistiques/2388851 |
| S14 | Insee Focus n° 371, *Les montants de patrimoine détenus par les ménages en 2024* (xlsx) | https://www.insee.fr/fr/statistiques/8672665 |
| S15 | Insee Focus n° 354, *La détention de patrimoine des ménages en 2024* (xlsx) | https://www.insee.fr/fr/statistiques/8569009 |
| S16 | Insee Résultats, *Patrimoine et endettement des ménages en 2024 et en séries longues* (hvp_series_longues_FHM.xlsx) | https://www.insee.fr/fr/statistiques/8736844 |
| S17 | Insee Première n° 2090, *Conditions de logement début 2024* (janv. 2026, enquête Logement 2023-2024) + xlsx | https://www.insee.fr/fr/statistiques/8727513 |
| S18 | SDES, *Rapport du compte du logement 2024* | https://www.statistiques.developpement-durable.gouv.fr/rapport-du-compte-du-logement-2024 (PDF : /media/8828/download) |
| S19 | SDES, *RPLS au 1er janvier 2025* (Datalab Essentiel) | https://www.statistiques.developpement-durable.gouv.fr/54-millions-de-logements-locatifs-sociaux-en-france-au-1er-janvier-2025 (PDF : /media/8939/download) |
| S20 | ANIL / réseau des OLL, *Les loyers du parc privé en France*, éd. 2026 (données 2024) | https://www.journaldelagence.com/wp-content/uploads/2026/02/Les_loyers_du_parc_prive_en_France_2026.pdf ; page ANIL : https://www.anil.org/etudes-loyers-parc-prive-en-france-oll-edition-2025/ |
| S21 | OLAP, loyers au 1er janvier 2024, repris par CCI Paris IDF, *Chiffres-clés 2025* | https://www.cci-paris-idf.fr/sites/default/files/2025-06/CC2025-logements.pdf |
| S22 | DGFiP Statistiques n° 46, *En 2025, la taxe foncière progresse de 2,4 %* (mai 2026) | https://www.impots.gouv.fr/dgfip-statistiques-en-2025-la-taxe-fonciere-progresse-de-24 |
| S23 | Code de l'app : `app/index.html` (fonctions `ucOf`, `dispoOf`, `positionOf`, `rankIn`, constantes `PERSONAS`, `DISTRIB`) ; PRD `docs/prd/et-moi.md` | local |

---

## 1. Niveau de vie 2024 (revenu disponible par UC)

**Définitions** [officiel] S1 :
- *Niveau de vie* = revenu disponible du ménage ÷ nombre d'**unités de consommation (UC)**, échelle **OCDE modifiée** :
  **1** UC pour le premier adulte, **0,5** pour chaque autre personne de **14 ans ou plus**, **0,3** pour chaque enfant de **moins de 14 ans**.
- *Revenu disponible* = revenus d'activité nets de cotisations, chômage, retraites et pensions, revenus du patrimoine (fonciers et financiers),
  prestations non contributives, **moins les impôts directs** (IR, CSG/CRDS, taxe d'habitation résiduelle, IFI…).
- *Revenu avant redistribution* = revenus avant impôts directs et avant prestations non contributives, mais **nets de cotisations sociales**
  (pensions et chômage inclus).
- Note app : `ucOf` applique 0,3 à **tous** les enfants. Pour des adolescents de 14 ans ou plus, il faudrait 0,5.

### 1.1 Seuils de niveau de vie (euros 2024, annuels, par UC) — **[officiel]** S2, S3, S1

| Indicateur | 2023 (€ 2024 constants) | **2024** | Mensuel 2024 [calcul ÷12] |
|---|---|---|---|
| D1 | 13 730 | **13 970** | 1 164 |
| D2 | 17 330 | **17 700** | 1 475 |
| D3 | 20 610 | **20 980** | 1 748 |
| D4 | 23 490 | **23 880** | 1 990 |
| **Médiane (D5)** | 26 280 | **26 740** | **2 228** |
| D6 | 29 230 | **29 880** | 2 490 |
| D7 | 32 920 | **33 680** | 2 807 |
| D8 | 38 170 | **38 780** | 3 232 |
| D9 | 47 900 | **48 580** | 4 048 |
| **P95** | 60 050 | **61 220** | 5 102 |
| P99 | — | **non publié** (voir §1.3) | — |
| **Moyenne** | 30 210 | **30 900** | 2 575 |
| D9/D1 ; Gini ; (100−S80)/S20 | 3,49 ; 0,297 ; 4,53 | **3,48 ; 0,302 ; 4,62** | |
| Parts de masse : S20 / S50 / S80 / S90 | | 8,4 % / 30,1 % / 61,2 % / 75,1 % | |

- **Seuil de pauvreté (60 % de la médiane)** : **1 337 €/mois**, soit **16 044 €/an** [calcul 0,6 × 26 740]. En revenu disponible :
  1 337 € (personne seule), 2 005 € (couple), + 401 € par enfant de moins de 14 ans, + 669 € par enfant plus âgé [officiel] S1.
- Taux de pauvreté 2024 : **15,4 %** (9,82 M de personnes) ; niveau de vie médian des pauvres 1 074 €/mois ; intensité 19,7 % [officiel] S1.
- La médiane correspond à **2 228 €/mois** pour une personne seule et **4 011 €/mois** pour un couple avec un enfant de moins de 14 ans [officiel] S1.
- Niveau de vie **moyen par tranche** (2024) [officiel] S4 : < D1 9 960 ; D1–D2 15 890 ; D2–D3 19 400 ; … ; D8–D9 43 010 ; > D9 **76 970** ; ensemble 30 900.

**Seuils en revenu disponible du ménage (2024, €/an)** [calcul : seuil × UC]

| Ménage (UC) | D1 | Médiane | D9 | P95 |
|---|---|---|---|---|
| Personne seule (1) | 13 970 | 26 740 | 48 580 | 61 220 |
| Couple sans enfant (1,5) | 20 955 | 40 110 | 72 870 | 91 830 |
| Parent seul + 2 enfants < 14 ans (1,6) | 22 352 | 42 784 | 77 728 | 97 952 |
| Couple + 1 enfant < 14 ans (1,8) | 25 146 | 48 132 | 87 444 | 110 196 |
| Couple + 2 enfants < 14 ans (2,1) | 29 337 | 56 154 | 102 018 | **128 562** |
| Couple + 2 enfants ≥ 14 ans (2,5) | 34 925 | 66 850 | 121 450 | 153 050 |

### 1.2 Niveau de vie médian par catégorie (2024, €/an par UC) — **[officiel]** S1 figure 4

| Catégorie (personnes) | Part de la pop. | Médiane 2024 | Taux de pauvreté |
|---|---|---|---|
| Salariés | 37,1 % | 29 940 | 6,9 % |
| Indépendants | 5,9 % | 28 860 | 18,4 % |
| Chômeurs | 3,3 % | **19 540** | 36,1 % |
| Retraités | 24,1 % | **26 830** | 10,4 % |
| Autres inactifs (dont étudiants) | 9,2 % | 18 940 | 37,6 % |
| Enfants < 18 ans | 20,4 % | 23 820 | 22,4 % |
| PR < 65 ans : personnes seules | 10,3 % | 24 980 | 20,2 % |
| PR < 65 ans : familles monoparentales | 9,1 % | **19 040** | 34,0 % |
| PR < 65 ans : couples sans enfant | 12,2 % | 33 890 | 6,9 % |
| PR < 65 ans : couples avec enfant(s) | 41,6 % | 27 520 | 14,3 % |
| PR ≥ 65 ans : personnes seules | 8,0 % | **23 970** | 17,0 % |
| PR ≥ 65 ans : couples | 13,7 % | **28 640** | 6,7 % |
| Ensemble | 100 % | 26 740 | 15,4 % |

### 1.3 Seuil du 1 % le plus aisé — **[calcul]** (non publié pour 2024)

- Dernier chiffre officiel : **Filosofi 2021** (champ « ménages fiscaux », autre source que l'ERFS) [officiel] S6 :
  Q99 = **90 140 €** de niveau de vie, Q99,9 = 234 170 €, Q99,99 = 850 550 € ; D9 = 41 220 €, médiane = 23 070 €.
  En revenu **avant redistribution** par UC : D9 50 140 €, Q99 121 370 €, Q99,9 332 420 €.
  Attention : le D9 Filosofi 2021 (41 220 €) **n'est pas** le D9 ERFS 2021 (47 140 € en euros 2024). On ne peut donc pas juxtaposer les deux séries.
- **Méthode A (rapport Filosofi)** : P99₂₀₂₄ ≈ D9 ERFS 2024 × (Q99 / D9)₍Filosofi 2021₎ = 48 580 × (90 140 / 41 220) = 48 580 × 2,187 = **≈ 106 200 €**.
- **Méthode B (Pareto entre D9 et P95 ERFS 2024)** : α = ln 2 / ln(61 220 / 48 580) = 3,00 ; P99 = 61 220 × 5^(1/3,00) = **≈ 104 700 €**.
- **Valeur retenue pour l'app : 106 000 €/an par UC** [calcul], fourchette 104 700 à 106 200. La valeur ne doit **pas** rester `null`,
  car `rankIn` lit `null` comme 0 et classerait alors tout le monde dans le « 1 % ».
- Les ménages du top 1 % (Filosofi 2021) : 86 % propriétaires ; revenus du patrimoine = 49 % de leur niveau de vie ; impôts et prestations = −41 % [officiel] S6.

### 1.4 Avant / après redistribution (2024, € par UC et par an) — **[officiel]** S5

Classement par niveau de vie **avant** redistribution. Prélèvements = cotisations famille, CSG/CRDS hors part maladie, IR, IFI.

| Tranche (avant redistribution) | < D1 | < Q1 | Q1–Q2 | Q2–Q3 | Q3–Q4 | > Q4 | > D9 | Ensemble |
|---|---|---|---|---|---|---|---|---|
| Niveau de vie avant redistribution [A] | 4 710 | 9 090 | 20 970 | 28 690 | 38 060 | 74 980 | **99 300** | 34 360 |
| Prélèvements [B] | −320 | −590 | −1 570 | −2 780 | −4 690 | −16 550 | −25 090 | −5 240 |
| dont impôt sur le revenu | +20 | +20 | +20 | −260 | −1 170 | −8 500 | −13 900 | −1 980 |
| Prestations [C] | 7 570 | 5 600 | 1 720 | 820 | 500 | 260 | 210 | 1 770 |
| dont aides au logement | 1 920 | 1 320 | 150 | 40 | 30 | 20 | 20 | 310 |
| dont prime d'activité et minima | 3 650 | 2 580 | 710 | 270 | 170 | 90 | 70 | 760 |
| **Niveau de vie [A+B+C]** | 11 960 | 14 100 | 21 110 | 26 740 | 33 880 | 58 690 | 74 410 | 30 900 |
| Taux de redistribution (B+C)/A | +153,9 % | +55,1 % | +0,7 % | −6,8 % | −11,0 % | −21,7 % | −25,1 % | −10,1 % |

- Les prestations contribuent pour 59,7 % à la réduction des inégalités ; les impôts directs pour 32,3 % (dont IR 31,7 %) [officiel] S5.
- **Seuils (et non moyennes) avant redistribution en euros 2024** : **non publiés**. Seules des séries en indice (base 100 en 2008) existent :
  D1 93,3 ; D5 110,6 ; D9 109,3 (avant) contre 102,9 ; 107,8 ; 106,0 (après) [officiel] S1. Seuils 2021 Filosofi : voir §1.3.
- **Revenu déclaré** (distribution des RFR) : non recherché ici ; voir les statistiques IR de la DGFiP dans `12-recettes-niches-patrimoine.md`.

---

## 2. Salaires et revenus d'activité

### 2.1 Salaires du privé en EQTP — **[officiel]** S7 (2024), S8 (2025)

Salaire **mensuel net** (net de cotisations et de CSG/CRDS, avant impôt sur le revenu), en équivalent temps plein, France, y compris apprentis et stagiaires.

| € net / mois | 2024 | 2025 | Annuel net 2024 [calcul ×12] |
|---|---|---|---|
| D1 | 1 492 | 1 519 | 17 904 |
| D2 | 1 669 | 1 702 | 20 028 |
| D3 | 1 823 | 1 861 | 21 876 |
| D4 | 1 992 | 2 034 | 23 904 |
| **Médiane** | **2 190** | **2 238** | 26 280 |
| D6 | 2 442 | 2 497 | 29 304 |
| D7 | 2 785 | 2 850 | 33 420 |
| D8 | 3 305 | 3 386 | 39 660 |
| D9 | 4 334 | 4 441 | 52 008 |
| P95 | 5 593 | 5 730 | 67 116 |
| **P99** | **10 261** | **10 552** | 123 132 |
| Moyenne nette | 2 733 | 2 797 | 32 796 |
| Moyenne brute | 3 604 (texte : 3 602) | 3 693 | 43 248 |

- **Ratio net / brut** [calcul] : ensemble **0,758** (2024 : 2 733 / 3 604 ; 2025 : 2 797 / 3 693 = 0,757) ; cadres 2025 **0,743** (4 711 / 6 342) ;
  professions intermédiaires 0,756 ; employés 0,775 ; ouvriers 0,770. L'app applique **0,78** à tous : un peu trop favorable pour les cadres.
- Moyennes nettes 2025 par catégorie : cadres 4 711 €, professions intermédiaires 2 681 €, employés 1 979 €, ouvriers 2 092 € [officiel] S8.
- Le P99 2025 vaut 7,4 SMIC nets (SMIC net 2025 : 1 426 €) [officiel] S8.

### 2.2 SMIC 2026 — **[officiel]** S12

| Date | Horaire brut | Mensuel brut (35 h) | Mensuel net estimé |
|---|---|---|---|
| 1er janv. 2026 (+1,18 %) | 12,02 € | 1 823,03 € | 1 443,11 € |
| **1er juin 2026** (+2,41 %, revalorisation automatique, inflation ≥ 2 %) | **12,31 €** | **1 867,02 €** | **1 477,93 €** |

- SMIC annuel brut 2026 [calcul] : 5 × 1 823,03 + 7 × 1 867,02 = **22 184 €** ; en année pleine au taux de juin : 22 404 €.
- Ratio net / brut au SMIC : 0,792 [calcul].

### 2.3 Fonction publique de l'État 2024 (EQTP, € net / mois) — **[officiel]** S9, S10

| Population | Net moyen | Source |
|---|---|---|
| Ensemble FPE (agents civils, y c. contrats aidés) | 3 018 (brut 3 736 ; ratio **0,808** [calcul]) | S9 |
| Fonctionnaires FPE | 3 267 | S9 |
| Catégorie A / B / C | **3 543** / 2 837 / 2 266 | S9 |
| Enseignants fonctionnaires de catégorie A | **3 314** | S9 |
| Enseignants titulaires de l'Éducation nationale (DEPP) | **3 090** ; 3 180 à temps complet ; 2 340 à temps partiel | S10 |
| Professeurs des écoles / certifiés / EPS / PLP / agrégés | 2 850 / 3 130 / 3 180 / 3 390 / 4 080 | S10 |

**Conflit** : la DEPP (S10) cite pour l'Insee un salaire moyen des enseignants de « 3 190 € » en 2024, alors que l'IP 2100 donne 3 314 € pour les enseignants
fonctionnaires de catégorie A. Les écarts tiennent au champ (ministères, titulaires seuls ou non, temps partiel). On retient **3 090 € (DEPP)** pour un·e enseignant·e moyen·ne.

### 2.4 Non-salariés 2024 — **[officiel]** S11

Le **revenu d'activité** est net des cotisations sociales payées, mais **brut de CSG non déductible et de CRDS** (environ 2,9 points).

| Population (hors agriculture) | Effectifs fin 2024 | Revenu moyen (€ / mois) |
|---|---|---|
| Non-salariés « classiques » (hors micro) | 1 864 k | **4 150** (4 120 en comptant les déficits) ; près d'un sur deux > 3 000 € ; 8 % > 10 000 € |
| Construction | 230 k | **3 050** |
| Industrie (hors artisanat commercial) | 64 k | 3 320 |
| Commerce et artisanat commercial | 306 k | 3 100 |
| Coiffure et soins de beauté | 56 k | 1 690 |
| Taxis / VTC | 37 k | 1 540 |
| Médecins et dentistes | 166 k | 10 180 |
| Micro-entrepreneurs économiquement actifs | 2 047 k | 680 |

- Pas de moyenne publiée pour « les artisans » en tant que tels. La **construction (3 050 €/mois, soit 36 600 €/an)** est le meilleur proxy pour un artisan.
- Conséquence pour l'app : `dispoOf` applique **×0,78** au `sal1` d'un indépendant, comme pour un brut salarial. Or le revenu Insee est **déjà net de cotisations** :
  saisir 36 600 € conduirait à une double déduction. Il faut soit saisir un « équivalent brut » (36 600 × 0,971 / 0,78 ≈ **45 600 €**) [calcul],
  soit appliquer ≈ **0,97** aux indépendants dans `dispoOf` [hypothèse].

---

## 3. Patrimoine des ménages (début 2024, HVP 2023-2024)

### 3.1 Distribution (€ par ménage) — **[officiel]** S13, S14, S16

| Seuil | Patrimoine brut | **Patrimoine net** | Net 2021 (€ 2024) |
|---|---|---|---|
| D1 | 6 200 | **4 600** | 3 400 |
| D2 | 16 500 | **13 200** | 11 700 |
| D3 | 40 100 | **34 100** | 29 700 |
| D4 | 112 100 | **77 900** | 75 300 |
| **Médiane** | 205 100 | **148 100** | 140 100 |
| D6 | 283 200 | **224 200** | 215 700 |
| D7 | 381 800 | **317 400** | 308 300 |
| D8 | 530 000 | **457 900** | 442 600 |
| D9 | 857 700 | **750 400** | 710 800 |
| **P95** | 1 268 200 | **1 151 500** | 1 073 200 |
| **P99** | 3 020 900 | **2 728 900** | 2 326 400 |
| Moyenne brute | 374 900 | — | |

- Concentration (brut) : le top 1 % détient 15 % de la masse, le top 5 % 34 %, le top 10 % 48 % ; Gini 0,652 [officiel] S14.
  Le top 1 % détient 68 % du patrimoine professionnel et 25 % du patrimoine financier.
- Endettement : 45,6 % des ménages sont endettés [officiel] S15.

### 3.2 Patrimoine **brut** par âge de la personne de référence (€) — **[officiel]** S14 figure 3a

Le patrimoine **net** médian par âge n'est **pas publié** dans ces fichiers. Seuls des montants bruts sont disponibles. Ordre de grandeur de l'écart :
l'endettement moyen représente 42 % du brut chez les propriétaires de moins de 40 ans, et 1 % chez ceux de 70 ans ou plus (S14, TC4).

| Âge PR | Moyenne | D1 | **Médiane** | D9 |
|---|---|---|---|---|
| < 30 ans | 104 400 | 3 600 | 26 100 | 296 400 |
| 30–39 ans | 265 000 | 6 200 | 146 200 | 620 100 |
| 40–49 ans | 367 600 | 7 400 | 215 200 | 850 000 |
| 50–59 ans | 464 800 | 7 700 | 254 100 | 1 021 900 |
| 60–69 ans | 462 500 | 4 000 | 245 000 | 1 024 700 |
| 70 ans ou plus | 420 300 | 7 800 | **247 600** | 900 500 |
| Ensemble | 374 900 | 6 200 | 205 100 | 857 700 |

Par niveau de vie (brut) : quartile inférieur, médiane 18 600 € ; Q1–Q2 133 300 € ; Q2–Q3 262 800 € ; quartile supérieur 569 100 € (D9 1 683 200 €) [officiel] S14.
Par CSP (médiane brute) : cadres 416 200 € ; employés 46 200 € ; ouvriers 44 400 € ; artisans, commerçants et chefs d'entreprise 436 900 € ;
retraités anciens cadres 535 400 € ; retraités anciens autres salariés 191 100 € [officiel] S14.

### 3.3 Propriétaires de leur résidence principale — **[officiel]** S15, S17

| Groupe | % propriétaires (y c. usufruitiers) |
|---|---|
| Ensemble début 2024 | **57,2 %** (S15) ; 57,4 % (S17 : 37,4 % non accédants + 20,0 % accédants) |
| < 30 / 30–39 / 40–49 / 50–59 / 60–69 / 70+ ans | 17,2 / 47,7 / 57,0 / 61,6 / 63,1 / **71,3** |
| Personne seule / famille monoparentale / couple sans enfant / couple avec enfants | 42,3 / 36,1 / 75,6 / 70,9 |
| Cadre / profession intermédiaire / employé / ouvrier | 67,4 / 58,4 / 38,2 / 38,2 |
| Artisan, commerçant, chef d'entreprise / retraité ancien cadre / retraité ancien autre salarié | 71,7 / 89,2 / 63,7 |
| Top 1 % de niveau de vie / 9 % suivants / 90 % restants (Filosofi 2021, S6) | 86 / 83 / 57 |

**Par décile de niveau de vie** : non trouvé dans les fichiers 2024 lus (voir « Toujours manquant »).

### 3.4 Très hauts patrimoines

| Indicateur | Valeur | Tag / source |
|---|---|---|
| Ménages au-dessus de **1 M€ net** | **≈ 6,3 % des ménages, soit ≈ 2,0 M** (interpolation de Pareto entre D9 et P95 : α = ln 2 / ln(1 151 500 / 750 400) = 1,62 ; part = 5 % × (1 151 500 / 1 000 000)^1,62 = 6,3 %) ; une interpolation linéaire donne 6,9 %, soit 2,2 M | [calcul] S13 ; 31,4 M de résidences principales début 2024 [officiel, relayé] Insee Focus https://insee.fr/fr/statistiques/8251576 |
| Foyers redevables de l'IFI (patrimoine **immobilier** net > 1,3 M€) | 193 600 en 2025 (186 100 en 2024) ; impôt total 2,3 Md€ | [officiel, relayé] DGFiP Statistiques n° 45, https://www.impots.gouv.fr/dgfip-statistiques-limpot-sur-la-fortune-immobiliere-en-2025 |
| Ménages au-dessus de **100 M€** | **≈ 1 800 foyers fiscaux** (chiffre de G. Zucman, repris par la presse et les débats parlementaires ; voir `12` §1.C.3) | [estimation] |
| — conflit | « quelque 4 000 contribuables » au-dessus de 100 M€ (0,01 %) dans une proposition de loi à l'AN | [estimation] https://www.assemblee-nationale.fr/17/pdf/propositions/pion0768.pdf (relayé, non lu) |
| Poids de 1 800 ménages | 1 800 / 31,4 M = **0,006 %** des ménages | [calcul] |

Les enquêtes HVP ne couvrent pas correctement le très haut de la distribution : aucun seuil P99,9 n'est publié. Le seuil des 100 M€ reste donc une estimation.

---

## 4. Logement : loyers, statut d'occupation, taxe foncière

### 4.1 Statut d'occupation par type de ménage (début 2024, % des ménages) — **[officiel]** S17 figure 1

| Type de ménage | Part des ménages | Propriétaire | Locataire HLM | Locataire privé | Logé gratuitement |
|---|---|---|---|---|---|
| PR < 65 ans : personne seule | 22,6 | 32,7 | 21,0 | **42,5** | 3,8 |
| PR < 65 ans : famille monoparentale | 8,8 | 36,9 | **35,9** | 24,5 | 2,6 |
| PR < 65 ans : couple sans enfant | 12,8 | 61,9 | 9,1 | 26,7 | 2,3 |
| PR < 65 ans : couple avec 1 ou 2 enfants | 18,1 | **70,9** | 11,5 | 15,8 | 1,7 |
| PR < 65 ans : couple avec 3 enfants ou plus | 4,7 | 55,5 | 29,3 | 14,3 | 0,9 |
| PR ≥ 65 ans : personne seule | 16,4 | 64,3 | 17,3 | 16,4 | 2,1 |
| PR ≥ 65 ans : couple | 13,5 | **85,0** | 7,5 | 6,7 | 0,8 |
| Autres ménages | 3,1 | 45,0 | 18,0 | 34,5 | 2,6 |
| **Ensemble** | 100 | **57,4** | **16,9** | **23,4** | 2,3 |

Surfaces moyennes : propriétaires 112,8 m² ; locataires HLM **66,4 m²** ; locataires du privé **62,7 m²** ; logements collectifs 62,6 m² [officiel] S17 figure 2.

### 4.2 Loyers

| Indicateur | Valeur | Année | Tag / source |
|---|---|---|---|
| Loyer moyen annuel par logement, **secteur libre** (compte du logement) | **7 900 €/an** (≈ **658 €/mois**) ; dépense courante totale 11 484 € | 2024 | [officiel] S18 fig. 3.3 |
| Loyer moyen annuel par logement, **secteur social** | **5 754 €/an** (≈ **480 €/mois**) ; dépense courante totale 9 496 € | 2024 | [officiel] S18 |
| Loyer implicite au m², privé | 7 900 / 12 / 62,7 = **10,5 €/m²/mois** | 2024 | [calcul] S18 × S17 |
| Loyer implicite au m², social | 5 754 / 12 / 66,4 = **7,2 €/m²/mois** | 2024 | [calcul] S18 × S17 |
| Loyer moyen du parc social conventionné (RPLS, **brut de RLS**) | **6,76 €/m²** (France) ; **7,95** Île-de-France ; **6,37** province ; PLAI 6,35 | 1/1/2025 | [officiel] S19 |
| **Paris**, parc privé (OLAP, **moyenne**, baux en cours) | **25,5 €/m²**, 50 m², **1 276 €/mois** | 1/1/2024 | [officiel] S21 |
| Petite couronne / grande couronne / agglomération parisienne (OLAP) | 18,5 €/m² (52 m², 965 €) / 15,1 €/m² (58 m², 873 €) / 19,7 €/m² (53 m², 1 043 €) | 1/1/2024 | [officiel] S21 |
| Paris, **médiane** OLL, appartements de 3 pièces | **24,2 €/m²** ; reste de l'agglomération parisienne 15,9 €/m² | 2024 | [officiel] S20 |
| Fourchette des médianes OLL (3 pièces) entre agglomérations | 6,8 à 24,2 €/m² ; < 9 €/m² à Montbéliard, Châteauroux, Alençon | 2024 | [officiel] S20 |

- Les montants OLAP (moyenne au 1er janvier) et OLL (médiane annuelle, 3 pièces) n'ont pas le même concept. Ils ne sont pas additionnables.
- Le compte du logement donne un loyer social (7,2 €/m²) supérieur au RPLS (6,76 €/m², brut de RLS). L'écart tient probablement au champ (logements sociaux non conventionnés, DOM) et aux surfaces de l'enquête Logement. Non résolu.
- Taux de couverture de la dépense courante par les aides au logement (2024) : voir l'xlsx FPS F32, https://www.insee.fr/fr/statistiques/8612568 [officiel].

**Loyers proposés pour les personas** [calcul / hypothèse : surface × €/m²]

| Cas | Calcul | Loyer mensuel hors charges |
|---|---|---|
| Personne seule, privé, reste de la France | 10,5 €/m² × 45 m² [hypothèse de surface] | ≈ 470 € (moyenne tous ménages : 658 €) |
| Famille, privé, reste de la France | moyenne secteur libre, 62,7 m² | **≈ 660 €** |
| HLM, personne seule | 6,76 €/m² × 50 m² [hypothèse] | ≈ 340 € (moyenne HLM : 480 €) |
| HLM, famille | moyenne secteur social, 66,4 m² | **≈ 480 €** |
| Paris, privé, 50 m² | OLAP | **1 276 €** |
| Paris, privé, famille 4 personnes, 80 m² | 25,5 × 80 [hypothèse de surface] | ≈ 2 040 € |

Le `loyerOf` actuel de l'app donne : seul privé 550 € ; seul HLM 385 € ; parent isolé HLM avec 2 enfants 525 € (0,7 × 750). Ces valeurs restent dans les ordres de grandeur ci-dessus.
Il ne distingue pas Paris : une ville « Paris » devrait multiplier le loyer privé par ≈ 2,4 (25,5 / 10,5) [calcul].

### 4.3 Taxe foncière — **[officiel]** S22

- **Montant moyen de TFPB payé par un particulier en 2025 : 1 117 €** (taxes annexes et frais de gestion compris). Produit total de la TFPB : 55,1 Md€ (+2,8 %).
- Valeurs 2024 relayées par la presse (1 082 € en moyenne ; maison 1 072 €, appartement 851 €) [officiel, relayé].

---

## 5. Pensions : contrôles de cohérence

| Indicateur | Valeur | Tag / source |
|---|---|---|
| Niveau de vie médian des retraités (2024) | **26 830 €/UC/an** (> médiane d'ensemble) | [officiel] S1 |
| Couple, PR ≥ 65 ans : niveau de vie médian | **28 640 €/UC** → revenu disponible **42 960 €/an = 3 580 €/mois** | [officiel] S1 ; [calcul] × 1,5 UC |
| Personne seule, PR ≥ 65 ans : niveau de vie médian | **23 970 €/an = 1 998 €/mois** ; taux de pauvreté 17,0 % | [officiel] S1 |
| Pension totale individuelle (droit direct + réversion + majoration), déciles fin 2020, € brut/mois, France | D1 610 ; D2 910 ; D3 1 136 ; médiane 1 540 ; D9 **2 861** | [officiel] `02` §1.2 (DREES EIR 2020) |
| Revalorisation 2020 → 2024 du droit direct moyen | × 1 752 / 1 532 = 1,144 → D9 ≈ 3 270 €, médiane ≈ 1 760 € en 2024 | [calcul] `01` |
| Réversion moyenne (avantage dérivé, fin 2024) | 725 €/mois (France : 785 €) ; 4,41 M de bénéficiaires, 87 % de femmes | [officiel] `02` §5.3 |
| Retraités par tranche de niveau de vie (2022) | ≥ D8 : 19 % des retraités, dont 29,6 % du revenu disponible tiré du patrimoine ; D4–D6 : 6,5 % | [officiel] `01` (DREES fiche 09) |
| Part des propriétaires parmi les couples ≥ 65 ans / personnes seules ≥ 65 ans | 85,0 % / 64,3 % | [officiel] S17 |
| Minima (2026) : ASPA 1 034 € ; AAH 1 041,59 € (+ MVA → 1 121 €) ; RSA 651,69 € ; ARE nette moyenne 1 055 € | | [officiel] `06` §5 |

**Veuve avec réversion** : il n'existe pas de distribution publiée de la pension « droit direct + réversion » des veuves.
L'ordre de grandeur se reconstitue [calcul] : droit direct médian des femmes (959 € brut en 2020, champ « Ensemble » ; `02` §1.1) × 1,144 + réversion moyenne 725 € ≈ **1 820 € brut**.
C'est une veuve **médiane**. Une veuve « à petite pension » se situe sous le D3 des pensions totales (≈ 1 300 € en 2024).

---

## 6. Structure des ménages

**Parts de ménages, début 2024** [officiel] S17 (enquête Logement 2023-2024) :

| Type | % des ménages |
|---|---|
| Personnes seules | **39,0** (22,6 de moins de 65 ans + 16,4 de 65 ans ou plus) |
| Couples sans enfant | **26,3** (12,8 + 13,5 de 65 ans ou plus) |
| Couples avec enfant(s) | **22,8** (18,1 avec 1 ou 2 enfants + 4,7 avec 3 enfants ou plus) |
| Familles monoparentales | **8,8** |
| Autres ménages | 3,1 |

**Parts de personnes (2024)** [officiel] S1 figure 4 : couples avec enfant(s) 41,6 % ; couples ≥ 65 ans 13,7 % ; couples < 65 ans sans enfant 12,2 % ;
personnes seules < 65 ans 10,3 % ; familles monoparentales 9,1 % ; personnes seules ≥ 65 ans 8,0 %.

---

## 7. Calage des 11 personas

**Méthode.** Les valeurs « actuelles » viennent du code de l'app (`PERSONAS`, puis `dispoOf`, `ucOf` et `positionOf`), exécuté dans le navigateur le 21/11/2026 [calcul].
Rappel : `dispoOf` = salaires bruts × 0,78 + pensions nettes de CSG + capital × 0,686 + prestations simulées − IR.
Les seuils de comparaison sont les seuils 2024 × 1,03 [hypothèse] (D1 14 390 ; D2 18 230 ; D3 21 610 ; D4 24 600 ; D5 27 540 ; D6 30 780 ; D7 34 690 ;
D8 39 940 ; D9 50 040 ; P95 63 060 ; P99 109 200). Les seuils de patrimoine ne sont pas revalorisés. Les variantes proposées ont été recalculées avec les mêmes fonctions.

**Quel jeu de seuils charger dans `DISTRIB` ?** Les personas sont en euros 2026. Il faut donc charger `DISTRIB_2026_revalorise` (revenu) avec `DISTRIB.patDeciles` et `DISTRIB.patTop` (patrimoine) du bloc JSON.
Le bloc `DISTRIB` contient les seuils **officiels 2024**, à afficher comme référence. Deux personas changent de rang selon le jeu de seuils :
le foyer précaire (18 013 : 2e décile en 2026, 3e en 2024) et l'artisan (27 483 : 5e décile en 2026, 6e en 2024).

| # | Persona (intention) | Valeurs actuelles | Revenu disponible / UC (app) | Position actuelle | Recommandation | Position avec la recommandation |
|---|---|---|---|---|---|---|
| 1 | **Cadre aisé à Paris** (couple de cadres, 2 enfants ; PRD : « top 5 % des revenus ») | sal 120 k + 60 k brut ; capital 15 k ; patrimoine 1,5 M€ | 119 830 € / 2,1 = **57 062** | 10e décile, **pas** le top 5 % (P95 × 2,1 = 132 430 € requis) ; patrimoine : top 5 % (≥ 1,15 M€) | **Option A** : garder les salaires et libeller « 10 % les plus aisés ». **Option B** : sal1 **150 000**, sal2 **70 000** (bruts) → 136 891 / 2,1 = 65 186 | B : **top 5 %** (≥ 63 060, < P99) ; salaire 1 : 150 k × 0,743 / 12 ≈ 9 290 € net/mois, entre P95 et P99 des salaires ; patrimoine 1,5 M€ conservé (top 5 %, < P99 2,73 M€) |
| 2 | **Retraités du top 10 %** | pensions 3 600 + 1 800 €/mois brut ; capital 12 k ; patrimoine 900 k | 62 696 / 1,5 = **41 797** | 9e décile de niveau de vie ; pension 1 (3 600 €) > D9 des pensions (≈ 3 270 € en 2024) ✓ ; patrimoine 10e décile ✓ | Si l'intention est « pension du top 10 % » : **garder**. Si c'est « niveau de vie du top 10 % » : pensions **4 600 + 2 300**, capital **20 000** (cohérent avec ≈ 30 % du revenu tiré du patrimoine chez les retraités ≥ D8) → 79 146 / 1,5 = **52 764** | Top 10 % (≥ 50 040) ✓ |
| 3 | **Couple de retraités médian** | 1 750 + 1 300 €/mois ; capital 2 k ; patrimoine 250 k | 35 144 / 1,5 = **23 430** | **4e décile**, sous la médiane des retraités (26 830 × 1,03 = 27 630) et loin de la médiane des couples ≥ 65 ans (29 500) | pensions **2 150 + 1 500**, capital **4 000** → 42 148 / 1,5 = **28 099** (variante plus basse : 2 050 + 1 450 + 3 000 → 26 703) | Entre la médiane des retraités et celle des couples ≥ 65 ans ✓ ; patrimoine 250 k ≈ médiane brute des 70+ (247 600) ; propriétaires (85 % des couples ≥ 65 ans) ✓ |
| 4 | **Retraitée modeste** (veuve seule) | pension 1 050 €/mois ; capital 300 ; patrimoine 40 k ; HLM | 14 655 / 1 = **14 655** | 2e décile, juste au-dessus du D1 ; **sous le seuil de pauvreté** (16 525 revalorisé) | **Garder** (pension totale < D2–D3 des pensions). Préciser que 1 050 € inclut la réversion. Loyer HLM seule ≈ 340–385 € | Bas de distribution ✓ (≈ 15–20 % les plus modestes) |
| 5 | **Foyer précaire** (mère seule, 2 enfants, temps partiel) | sal 16 000 brut ; HLM ; patrimoine 3 k | 28 820 / 1,6 = **18 013** | **2e décile** avec les seuils revalorisés (D2 = 18 230), mais **3e décile** avec les seuils 2024 bruts (D2 = 17 700) : persona **à la frontière** | sal1 **14 000** → 17 589, sous le D2 dans les deux jeux de seuils. Loyer HLM famille ≈ 480–525 € | 2e décile (20 % les plus modestes) ✓ ; sous la médiane des familles monoparentales ✓ |
| 6 | **Salarié au SMIC** (seul) | sal 22 000 brut ; locataire privé | 19 582 → **19 676** avec 22 184 | **3e décile** | sal1 = **22 184 €** (SMIC 2026 effectif) ; loyer privé seul ≈ 470–550 € | 3e décile (20 à 30 % les plus modestes) ✓ |
| 7 | **Enseignante fonctionnaire** (couple, 2 enfants) | sal 38 000 + 35 000 brut ; propriétaire ; patrimoine 180 k | 55 883 / 2,1 = **26 611** | **5e décile** (≈ médiane) ✓ | 38 k brut ≈ 2 560 € net/mois (× 0,808), **sous** la moyenne des professeurs des écoles (2 850 €) : c'est un profil junior. Pour une enseignante moyenne (DEPP 3 090 € net) : sal1 **45 000** → 28 790 | 6e décile ; « classes moyennes » ✓ dans les deux cas |
| 8 | **Artisan indépendant** (couple, 1 enfant) | sal 40 000 ; conjointe 28 000 ; patrimoine 300 k | 49 470 / 1,8 = **27 483** | 5e décile | Revenu Insee construction 3 050 €/mois = 36 600 €/an, déjà net de cotisations. L'app le réduit encore de 22 %. Saisir **≈ 45 600–47 000** en « équivalent brut », ou corriger le coefficient indépendants (≈ 0,97). Test avec 47 000 → **29 848** | 6e décile ; médiane des indépendants 28 860 (×1,03 = 29 730) ✓ ; patrimoine 300 k = 7e décile, proche de la médiane brute des artisans (436 900) — on peut monter à ≈ 400 k |
| 9 | **Très grande fortune** | patrimoine 500 M€ ; capital 2 M€/an | 1 372 000 / 1,5 = **914 667** | **Top 1 %** du niveau de vie (> Q99,99 Filosofi 2021 = 850 550) ; patrimoine top 1 % ✓ | **Garder**. 500 M€ > 100 M€ : il fait partie des ≈ 1 800 foyers (0,006 % des ménages) [estimation]. Un rendement imposable de 0,4 % du patrimoine est l'hypothèse « Zucman » : elle est à afficher | ✓ |
| 10 | **Demandeur d'emploi** (seul, ancien salaire 30 k brut) | ARE simulée ≈ 1 355 €/mois ; loyer 650 € | 14 669 / 1 = **14 669** | 2e décile ; sous la médiane des chômeurs (19 540 × 1,03 = 20 130) | Garder, mais **vérifier l'IR = 1 588 €** calculé par l'app : il semble porter sur `sal1` alors que le statut exclut le salaire de `dispoOf`. L'ARE nette (1 055–1 152 €, `06`) est plus faible que 1 355 € | 10 à 20 % les plus modestes ✓ |
| 11 | **Adulte handicapé** (seul, AAH, HLM) | AAH + prestations ≈ 1 352 €/mois ; loyer 420 € | 16 219 / 1 = **16 219** | **2e décile** ; juste sous le seuil de pauvreté | **Garder** (cas DREES : AAH + MVA + aide au logement = 1 422 €/mois, soit 17 064 €/an, 108 % du seuil, `06`) | ✓ |

**Patrimoine des personas** (rang dans la distribution nette, en € début 2024) : précaire 3 k et handicap 2 k → D1 ; SMIC 8 k → D2 ; modeste 40 k → D4 ;
enseignante 180 k → D6 ; couple médian 250 k → D7 ; artisan 300 k → D7 ; top 10 900 k → D10 ; Paris 1,5 M€ → top 5 % ; ultra 500 M€ → top 1 % (et top 0,01 %).

**Points de code repérés** (à transmettre au développement ; aucun fichier modifié ici) :
1. `DISTRIB.nvTop.p99` ne doit jamais être `null` (sinon `rankIn` classe tout le monde dans le « 1 % »).
2. Le coefficient 0,78 est appliqué à tous les revenus d'activité. Valeurs officielles : 0,743 pour les cadres du privé, 0,758 pour l'ensemble du privé, 0,808 pour la FPE ; les revenus d'indépendants sont déjà nets de cotisations.
3. `ucOf` compte 0,3 UC par enfant, quel que soit l'âge (0,5 si 14 ans ou plus).
4. L'IR du persona chômeur porte sur `sal1` (à vérifier).
5. Les seuils sont en euros 2024 : soit les revaloriser (× 1,03), soit l'indiquer dans l'interface.

---

## Données prêtes pour le modèle

```json
{
  "_meta": {
    "fichier": "13-distributions-personas.md", "version": "v1 2026-11-21",
    "unites": "€ annuels courants ; niveau de vie par UC (OCDE modifiée 1/0,5/0,3, seuil d'âge 14 ans) ; patrimoine par ménage",
    "champs": "niveau de vie : France métropolitaine, ERFS 2024 ; patrimoine : France hors Mayotte, HVP début 2024",
    "revalorisation_2024_2026": {"value": 1.03, "tag": "hypothèse", "calc": "1,009 (inflation 2025) x 1,021 (prévision 2026 PLF 2027)", "applique_a": "seuils de revenu seulement"},
    "a_charger_dans_app": "nvDeciles et nvTop de DISTRIB_2026_revalorise ; patDeciles et patTop de DISTRIB (non revalorisés). DISTRIB = seuils officiels 2024, pour affichage."
  },
  "DISTRIB": {
    "nvDeciles": [13970, 17700, 20980, 23880, 26740, 29880, 33680, 38780, 48580],
    "nvTop": {"p95": 61220, "p99": 106000},
    "patDeciles": [4600, 13200, 34100, 77900, 148100, 224200, 317400, 457900, 750400],
    "patTop": {"p95": 1151500, "p99": 2728900}
  },
  "DISTRIB_2026_revalorise": {
    "nvDeciles": [14390, 18230, 21610, 24600, 27540, 30780, 34690, 39940, 50040],
    "nvTop": {"p95": 63060, "p99": 109200},
    "tag": "calcul (x1,03)"
  },
  "niveau_de_vie_2024": {
    "annee": 2024, "src": "Insee IP 2117 + chiffres-clés 2416808 / 2491918 / 2417897",
    "deciles": {"D1": 13970, "D2": 17700, "D3": 20980, "D4": 23880, "D5": 26740, "D6": 29880, "D7": 33680, "D8": 38780, "D9": 48580},
    "p95": 61220, "p99": {"value": 106000, "tag": "calcul", "fourchette": [104700, 106200], "base_officielle": "Filosofi 2021 Q99 = 90140"},
    "moyenne": 30900, "mediane_mensuelle": 2228,
    "seuil_pauvrete": {"annuel": 16044, "mensuel": 1337, "taux_pct": 15.4, "personnes_k": 9817},
    "moyenne_par_tranche": {"lt_D1": 9960, "D1_D2": 15890, "D2_D3": 19400, "D8_D9": 43010, "gt_D9": 76970},
    "indicateurs": {"gini": 0.302, "D9_D1": 3.48, "S80_S20": 4.62, "S20_pct": 8.4, "S90_pct": 75.1},
    "medianes_par_categorie": {"salaries": 29940, "independants": 28860, "chomeurs": 19540, "retraites": 26830, "seul_lt65": 24980, "monoparentale": 19040, "couple_sans_enfant_lt65": 33890, "couple_avec_enfants": 27520, "seul_65plus": 23970, "couple_65plus": 28640}
  },
  "redistribution_2024_par_uc": {
    "src": "Insee FPS 2025 F20", "classement": "niveau de vie avant redistribution",
    "tranches": ["lt_D1", "lt_Q1", "Q1_Q2", "Q2_Q3", "Q3_Q4", "gt_Q4", "gt_D9", "ensemble"],
    "avant": [4710, 9090, 20970, 28690, 38060, 74980, 99300, 34360],
    "prelevements": [-320, -590, -1570, -2780, -4690, -16550, -25090, -5240],
    "ir": [20, 20, 20, -260, -1170, -8500, -13900, -1980],
    "prestations": [7570, 5600, 1720, 820, 500, 260, 210, 1770],
    "apres": [11960, 14100, 21110, 26740, 33880, 58690, 74410, 30900]
  },
  "hauts_revenus_filosofi_2021": {"nv": {"D5": 23070, "D9": 41220, "Q99": 90140, "Q99_9": 234170, "Q99_99": 850550}, "avant_redistribution": {"D5": 24800, "D9": 50140, "Q99": 121370, "Q99_9": 332420, "Q99_99": 1160070}, "src": "Insee RPM 2024 F10"},
  "salaires_prives_net_mensuel_eqtp": {
    "2024": {"D1": 1492, "D2": 1669, "D3": 1823, "D4": 1992, "D5": 2190, "D6": 2442, "D7": 2785, "D8": 3305, "D9": 4334, "P95": 5593, "P99": 10261, "moyenne_nette": 2733, "moyenne_brute": 3604, "src": "Insee IP 2079"},
    "2025": {"D1": 1519, "D2": 1702, "D3": 1861, "D4": 2034, "D5": 2238, "D6": 2497, "D7": 2850, "D8": 3386, "D9": 4441, "P95": 5730, "P99": 10552, "moyenne_nette": 2797, "moyenne_brute": 3693, "src": "Insee IP 2132"},
    "ratio_net_brut": {"prive_ensemble": 0.758, "cadres": 0.743, "prof_intermediaires": 0.756, "employes": 0.775, "ouvriers": 0.770, "fpe": 0.808, "smic": 0.792, "app_actuel": 0.78, "tag": "calcul"}
  },
  "smic_2026": {"janvier": {"horaire_brut": 12.02, "mensuel_brut": 1823.03, "mensuel_net": 1443.11}, "juin": {"horaire_brut": 12.31, "mensuel_brut": 1867.02, "mensuel_net": 1477.93}, "annuel_brut_2026": 22184},
  "fonction_publique_etat_2024_net_mensuel": {"ensemble": 3018, "fonctionnaires": 3267, "cat_A": 3543, "cat_B": 2837, "cat_C": 2266, "enseignants_catA_insee": 3314, "enseignants_titulaires_depp": 3090, "enseignants_temps_complet_depp": 3180, "prof_ecoles": 2850, "certifies": 3130, "agreges": 4080, "conflit": "DEPP cite 3190 pour l'Insee"},
  "non_salaries_2024_mensuel": {"classiques_moyenne": 4150, "classiques_avec_deficits": 4120, "construction": 3050, "industrie": 3320, "commerce_artisanat_commercial": 3100, "coiffure": 1690, "micro_entrepreneurs": 680, "note": "net de cotisations, brut de CSG non déductible et CRDS"},
  "patrimoine_debut_2024": {
    "net": {"D1": 4600, "D2": 13200, "D3": 34100, "D4": 77900, "D5": 148100, "D6": 224200, "D7": 317400, "D8": 457900, "D9": 750400, "P95": 1151500, "P99": 2728900},
    "brut": {"D1": 6200, "D2": 16500, "D3": 40100, "D4": 112100, "D5": 205100, "D6": 283200, "D7": 381800, "D8": 530000, "D9": 857700, "P95": 1268200, "P99": 3020900, "moyenne": 374900},
    "brut_median_par_age": {"lt30": 26100, "30_39": 146200, "40_49": 215200, "50_59": 254100, "60_69": 245000, "70plus": 247600},
    "parts_masse_brute_pct": {"top1": 15, "top5": 34, "top10": 48}, "gini_brut": 0.652,
    "proprietaires_pct": {"ensemble": 57.2, "lt30": 17.2, "30_39": 47.7, "40_49": 57.0, "50_59": 61.6, "60_69": 63.1, "70plus": 71.3, "seul": 42.3, "monoparentale": 36.1, "couple_sans_enfant": 75.6, "couple_avec_enfants": 70.9},
    "menages_total_M": 31.4,
    "menages_plus_1M_net": {"part_pct": 6.3, "nombre_M": 2.0, "tag": "calcul Pareto D9-P95", "variante_lineaire_pct": 6.9},
    "foyers_ifi_2025": 193600,
    "foyers_plus_100M": {"value": 1800, "tag": "estimation (Zucman)", "conflit": 4000}
  },
  "logement": {
    "statut_pct_menages": {"proprietaire": 57.4, "hlm": 16.9, "prive": 23.4, "gratuit": 2.3},
    "surface_m2": {"proprietaire": 112.8, "hlm": 66.4, "prive": 62.7},
    "loyer_annuel_par_logement_2024": {"prive": 7900, "social": 5754, "src": "SDES CSL 2024"},
    "loyer_m2_mensuel": {"prive_france_implicite": 10.5, "social_france_implicite": 7.2, "rpls_2025": {"france": 6.76, "idf": 7.95, "province": 6.37}, "paris_olap_2024_moyenne": 25.5, "petite_couronne": 18.5, "grande_couronne": 15.1, "agglo_paris": 19.7, "paris_oll_2024_mediane_3p": 24.2},
    "loyer_mensuel_paris_olap_50m2": 1276,
    "loyers_personas_proposes": {"seul_prive_province": 470, "famille_prive_province": 660, "seul_hlm": 340, "famille_hlm": 480, "paris_50m2": 1276, "paris_80m2": 2040, "tag": "calcul/hypothèse de surface"},
    "taxe_fonciere_moyenne_particulier_2025": 1117
  },
  "menages_types_pct_menages_2024": {"seul_lt65": 22.6, "seul_65plus": 16.4, "monoparentale": 8.8, "couple_sans_enfant_lt65": 12.8, "couple_65plus": 13.5, "couple_1_2_enfants": 18.1, "couple_3plus_enfants": 4.7, "autres": 3.1, "src": "Insee IP 2090"},
  "personas_recommandations": {
    "paris": {"sal1": 150000, "sal2": 70000, "attendu": "top 5 % (nv ≈ 65 200)", "alternative": "garder 120k+60k et libeller top 10 %"},
    "top10": {"garder_si": "pension top 10 %", "sinon": {"pen1": 4600, "pen2": 2300, "capital": 20000}, "attendu": "nv ≈ 52 800, top 10 %"},
    "median": {"pen1": 2150, "pen2": 1500, "capital": 4000, "attendu": "nv ≈ 28 100 (médiane retraités 27 630 – couples 65+ 29 500, en 2026)"},
    "modeste": "garder (2e décile, sous le seuil de pauvreté)",
    "precaire": {"sal1": 14000, "attendu": "nv ≈ 17 600, 2e décile dans les deux jeux de seuils (16 000 est à la frontière du D2)"},
    "smic": {"sal1": 22184},
    "prof": {"sal1": 45000, "note": "38000 = profil junior ; les deux restent autour de la médiane"},
    "artisan": {"sal1": 47000, "note": "ou coefficient indépendants ≈ 0,97 au lieu de 0,78"},
    "ultra": "garder (top 1 % ; > 100 M€)",
    "chomeur": "garder ; vérifier l'IR calculé sur sal1",
    "handicap": "garder (2e décile)"
  }
}
```

## Toujours manquant

1. **P99 du niveau de vie 2024** (ERFS) : non publié ; la valeur de 106 000 € est un **calcul**. À remplacer si l'Insee publie Filosofi 2023-2024 (fiche « Très hauts revenus » de l'édition 2026 de *Revenus et patrimoine des ménages*, non trouvée).
2. **Seuils de revenu avant redistribution en euros 2024** (seules les moyennes par tranche et les indices sont publiés) ; distribution du **revenu déclaré / RFR** par décile (DGFiP).
3. **Patrimoine net médian par âge** (seul le brut est publié dans les fichiers lus) et **taux de propriétaires / locataires par décile de niveau de vie** pour 2024 (l'enquête Logement 2023-2024 et l'ERFS devraient permettre ce croisement ; aucun tableau trouvé).
4. **Loyers par taille de ménage ou par nombre de pièces au niveau national** (enquête Logement 2023-2024 : loyers non encore publiés dans les tableaux lus) ; résultats **OLAP au 1er janvier 2025 et 2026** (Paris : 25,5 €/m² au 1/1/2024 est le dernier chiffre lu) ; écart entre le loyer social du compte du logement (7,2 €/m²) et le RPLS (6,76 €/m²) non expliqué.
5. **Distribution de la pension « droit direct + réversion » des veuves** (DREES) ; pension médiane d'un **ménage** de retraités (seul le niveau de vie médian est disponible).
6. **Nombre de foyers au-dessus de 100 M€** : 1 800 (Zucman) contre ≈ 4 000 (PPL à l'AN) ; aucune source administrative (DGFiP/CAE) lue. Le bulletin IFI 2025 n'a été lu que via des relais.
7. **Taxe foncière par décile ou par type de bien en 2025** (seule la moyenne de 1 117 € a été lue dans la source).
8. Revenu moyen des **artisans** au sens strict (seuls les secteurs sont publiés ; la construction sert de proxy).

## Sources secondaires
- Inflation 2025 (+0,9 %) citée par la DGFiP (IR 2025) : https://www.impots.gouv.fr/node/28753
- Nombre de résidences principales début 2024 (31,4 M) : Insee Focus, https://insee.fr/fr/statistiques/8251576 (relayé)
- IFI 2025 (193 600 foyers) : https://www.impots.gouv.fr/dgfip-statistiques-limpot-sur-la-fortune-immobiliere-en-2025 (relayé)
- Taxe Zucman, 1 800 foyers : https://www.lafinancepourtous.com/2025/09/05/la-taxe-zucman-au-coeur-du-debat-economique/ ; rapport Sénat l24-689 : https://www.senat.fr/rap/l24-689/l24-6891.pdf
- AAH, RSA et prime d'activité au 1er avril 2026 : https://www.monparcourshandicap.gouv.fr/actualite/montant-aah ; montants détaillés dans `06-protection-sociale-donnees.md`
- France, portrait social 2025, *Dépenses de logement* (F32) : https://www.insee.fr/fr/statistiques/8612568
