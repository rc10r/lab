# 08 — Enseignement, services généraux, charge de la dette : données et leviers (v1, 21 nov. 2026)

Complète `01-background.md` §1 (blocs COFOG 2024 : Enseignement 149 Md€ ; Services généraux 181 Md€, dont intérêts).
Ce fichier réunit les **données** (partie 1) et les **leviers chiffrés** (partie 2), sur le modèle de `04-sante-donnees.md` et
`05-sante-leviers.md`.

**Tags** : **[officiel]** = Insee, Eurostat, DEPP, Cour des comptes, PLF et annexes, rapports parlementaires (lus dans la source) ;
**[calcul]** = calcul simple de notre part sur données officielles (formule donnée) ; **[estimation]** = tiers, presse, ministre,
chiffre officiel relayé mais pas lu dans la source primaire ; **[hypothèse]** = paramètre de calibrage du modèle.

**Statut des textes au 21/11/2026 (à afficher dans l'interface)** :
- L'Assemblée nationale a **rejeté à l'unanimité la 1re partie (recettes) du PLF 2027 le 4 nov. 2026**. Le texte initial du
  Gouvernement est donc parti au Sénat. Les députés **n'ont pas examiné la 2e partie** : aucune mission n'a été votée à l'Assemblée (LCP, 4-5 nov. 2026).
- Le Sénat examinait encore la 1re partie le 18 nov. 2026 (compte rendu de séance). Les missions Enseignement scolaire, MIRES,
  Engagements financiers et APD ont été examinées en commission des finances fin octobre et en novembre. **Le vote en séance reste à venir.**
- Échéances (Public Sénat, 3 nov. 2026) :
  - **11 déc.** : date limite pour demander un vote séparé de la partie dépenses ;
  - **17 déc. à minuit** : fin du délai de 70 jours (art. 47 C), après quoi un budget par ordonnances devient possible ;
  - **19 déc.** : date limite de dépôt d'une loi spéciale.
- Toutes les valeurs « 2027 » sont donc des **propositions**, pas du droit.

---

## 0. Attention au champ (source principale d'écarts)

| Agrégat | Montant | Année | Ce qu'il couvre | Source |
|---|---|---|---|---|
| COFOG 09 « Enseignement » (APU) | **148,6 Md€** | 2024 | Dépense publique d'enseignement, toutes APU, consolidée (État 106,1 ; collectivités 46,0) | Eurostat gov_10a_exp / Insee IP 2093 [officiel] |
| Mission « Enseignement scolaire » (État) | 65,5 Md€ CP hors CAS Pensions ; 90,9 Md€ avec CAS | PLF 2027 | Crédits budgétaires de l'État, 1er et 2nd degré, public et privé sous contrat | Sénat, note de présentation (NP) [officiel] |
| Mission « Recherche et enseignement supérieur » (MIRES) | 32,1 Md€ CP | PLF 2027 | Universités **et** organismes de recherche (CNRS, CEA, ANR…) | Sénat, NP MIRES [officiel] |
| Dépense intérieure d'éducation (DIE) | 199,2 Md€ (6,7 % du PIB) | 2025 | Tous financeurs : État 55 %, collectivités 23 %, entreprises 10 % (dont apprentissage), ménages 8 %, autres APU 4 % | DEPP NI 26.42 [officiel] |
| COFOG 01 « Services généraux » | 181,1 Md€, **dont 58,9 Md€ d'opérations sur la dette** | 2024 | Voir § B : comprend aussi **19,9 Md€ de recherche fondamentale** et la contribution à l'UE (probable) | Eurostat [officiel] |
| Services généraux hors dette | **122,2 Md€** | 2024 | = 181,1 − 58,9 [calcul] | — |
| Charge d'intérêts APU (D.41) | 58,2 Md€ (2024) ; 64,7 Md€ (2025) | | Comptabilité nationale | Insee IP 2106 [officiel ; 2024 déduit de +11,2 %] |
| Charge de la dette de l'État (budgétaire) | 71,9 Md€ | PLF 2027 | Programme 117, comptabilité budgétaire | Sénat, NP EFE [officiel] |
| Charge de la dette de l'État (comptabilité générale) | 74,9 Md€ | PLF 2027 | Comprend la provision d'indexation | Rapport sur la dette annexé au PLF 2027 [officiel] |

⚠ **Intérêts 2024 : trois chiffres circulent.** 58,2 Md€ (D.41 APU, Insee), 58,9 Md€ (COFOG 01.7, Eurostat) et « 60 Md€ »
(texte arrondi d'Insee IP 2093). Pour le bloc du simulateur, on retient **58,9 Md€** (COFOG 01.7), cohérent avec les 181,1 Md€ du bloc.

⚠ **Les montants par sous-secteur ne s'additionnent pas.** Par exemple, COFOG 01 vaut 160,0 Md€ pour l'État, 62,9 Md€ pour les
collectivités et 7,9 Md€ pour les ASSO, soit plus que 181,1 Md€. Le total APU est **consolidé** : il retire les transferts entre administrations.

---

# PARTIE 1 — DONNÉES

## A. Enseignement

### A1. Ventilation COFOG 09, 2024 — **[officiel]** Eurostat gov_10a_exp (mise à jour 21/10/2026), S13, Md€

| Code | Fonction | 2022 | 2023 | 2024 | Part 2024 |
|---|---|---|---|---|---|
| 09.1 | Préélémentaire et primaire | 37,0 | 39,3 | **42,2** | 28 % |
| 09.2 | Secondaire | 58,2 | 61,3 | **63,8** | 43 % |
| 09.3 | Post-secondaire non supérieur | 1,0 | 1,1 | 1,2 | 1 % |
| 09.4 | Supérieur | 12,4 | 13,2 | **12,3** | 8 % |
| 09.5 | Non ventilable par niveau | 8,6 | 8,4 | 8,6 | 6 % |
| 09.6 | Services annexes (cantine, transport, internats, bourses…) | 16,1 | 17,6 | **20,0** | 13 % |
| 09.8 | Enseignement n.c.a. | 0,6 | 0,6 | 0,6 | 0 % |
| **09** | **Total** | 134,0 | 141,6 | **148,6** | 100 % |

- **Par nature (2024)** : rémunérations (D.1) 103,8 Md€, soit **70 %** ; consommations intermédiaires 13,8 ; investissement 11,5 ;
  prestations sociales 10,6 ; transferts 5,2 ; subventions 1,2 Md€ **[officiel]**.
- **Par financeur (2024)** : État 106,1 Md€, collectivités 46,0 Md€ (avant consolidation) **[officiel]**.
- La hausse 2024 (+7 Md€, +5,0 %) vient pour 6 Md€ des rémunérations : revalorisation de sept. 2023 en année pleine
  et mesures générales (Insee IP 2093) **[officiel]**.
- ⚠ **Le supérieur ne pèse que 12,3 Md€ dans le bloc**, alors que le programme 150 (universités) dépasse 15,8 Md€. Les universités
  sont des opérateurs, et la **recherche universitaire et fondamentale est classée en 01.4 (Services généraux, 19,9 Md€)**.
  Un levier « recherche » touche donc le bloc Services généraux, pas Enseignement.

### A2. Dépense par élève et étudiant — **[officiel]** DEPP NI 26.42 (sept. 2026, données 2025)

| Niveau | Dépense moyenne 2025 |
|---|---|
| Tous niveaux (y c. apprentissage) | **11 140 €** |
| Premier degré | 9 440 € |
| Second degré | 11 780 € |
| Étudiant | 13 350 € |

- DIE 2025 : 199,2 Md€ (+1,2 % en euros courants ; +0,1 % en euros constants).
- Coût d'un étudiant à l'université : **12 500 €** (Sénat, NP MIRES PLF 2027) **[officiel]**.
- OCDE, données 2022 : 21 380 $ PPA par étudiant en France contre 21 440 $ en moyenne OCDE. La dépense totale du supérieur vaut
  1,7 % du PIB (OCDE 1,4 % ; Allemagne 1,3 %) (Sénat, NP MIRES) **[officiel]**.

### A3. Mission « Enseignement scolaire » (État) — **[officiel]** Sénat NP PLF 2027 (rapporteur spécial O. Paccaud), dossier de presse MENJ

| | LFI 2026 | PLF 2027 | Écart |
|---|---|---|---|
| CP hors CAS Pensions (structure courante) | 64,46 Md€ | **65,53 Md€** | +1,07 Md€ (+1,6 %) |
| CP y c. CAS Pensions | ≈ 89,6 Md€ [calcul] | **90,86 Md€** | +1,24 Md€ (+1,4 %) |
| dont contribution au CAS Pensions | 25,16 Md€ | 25,33 Md€ | +0,17 Md€ |
| Titre 2 (personnel) hors CAS | — | **60,43 Md€** | +1,2 % |
| Plafond d'emplois | 1 085 258 ETPT | **1 092 923 ETPT** | +7 665 |

- ⚠ **64 Md€ ou 65,5 Md€ ?** Le ministère affiche « 64 Md€ hors CAS, 89,1 Md€ avec CAS, +1,2 Md€ » **à format constant**.
  Le Sénat donne 65,5 / 90,9 Md€ **à structure courante**. On retient les montants du Sénat (crédits réellement demandés).
- **D'où vient la hausse 2027** (Sénat) :
  - GVT +419 M€ ;
  - protection sociale complémentaire en année pleine +223 M€ ;
  - CAS +168 M€ ;
  - schéma d'emplois +88 M€ ;
  - CDIsation des AED +84 M€ ;
  - mesures catégorielles +25 M€ seulement.
- Trajectoire : +0,2 % en 2028 et +0,6 % d'ici 2029, CAS compris (Sénat). +25 % (+13,2 Md€ CP) depuis 2019.
- **Personnes rémunérées** : près de 1,2 million, dont **860 000 enseignants** (Sénat) **[officiel]**.

**Schéma d'emplois 2027 (enseignants)** — **[officiel]** MENJ et Sénat :
- Reprise « 100 % démographique » théorique : **plus de 9 600 ETP** (public et privé).
- Postes effectivement repris au titre de la démographie : **−3 644 ETP**. Postes réalloués (inclusion, carte scolaire, formation initiale) : **+2 056 ETP**.
- **Solde net : −1 588 ETP enseignants** (public −1 250, privé −338). Pour comparaison, **−4 000 ETP en LFI 2026**.
- À côté : +3 341 postes d'enseignants stagiaires (réforme de la formation initiale), +1 300 AESH et +200 personnels médico-sociaux.
  Schéma total de la mission : +3 257 ETP (MENJ) ; IFRAP donne +3 303 ETP.
- ⚠ **Annonces du 26 oct. 2026 (« crise lycéenne »)**, non chiffrées et non encore inscrites dans le texte :
  - **+1 200 emplois d'enseignants du 2nd degré** pour plafonner les secondes à 28 élèves (50 % des lycées les plus défavorisés en 2027, tous en 2028) ;
  - +200 psychologues ;
  - 4 Md€ pour le bâti des lycées, via le Fonds vert et des prêts de la CDC (hors mission).
  - Si les 1 200 postes sont créés, la **reprise nette tombe à ≈ 390 ETP** [calcul : 1 588 − 1 200].
- ⚠ **Reprise « stricte » : deux chiffres.** 9 600 ETP (ministère, Cour des comptes) contre **14 777 ETP** (rapporteur spécial du
  Sénat ; Public Sénat parle de « près de 15 000 »). Le Sénat compte 34 837 ETP de 2024 à 2027 en application stricte, contre
  7 644 effectivement repris.

### A4. Démographie scolaire — **[officiel]** DEPP via Sénat NP et Cour des comptes (9/11/2026)

| Indicateur | Valeur |
|---|---|
| Élèves à la rentrée 2025 | 11 755 828 (DEPP en prévoyait 11 775 895, soit 19 993 de trop) |
| Rentrée 2026 | −161 568 élèves (−1,4 %) |
| Rentrée 2027 | **−178 300** (−1,5 %), dont 124 200 dans le premier degré et 54 100 dans le second (Cour) ; MENJ : « près de 180 000 » |
| 2025 → 2028 | −538 000 élèves |
| 2025 → 2035 | **−1,515 million (−13,1 %)** (Sénat, scénario intermédiaire DEPP) ; **−1,7 million** (Cour, scénario central du ministère) |
| Premier degré 2026 → 2035 | −807 633 (−13,4 %) : de 6,02 M à moins de 5,2 M. Préélémentaire −215 000 (−9,9 %), élémentaire −590 000 (−15,5 %) |
| Second degré 2025 → 2035 | −707 610 (−12,7 %) : collège −476 459 (−14,3 %), LGT −169 000 (−10,6 %), LP −7 % |
| Naissances 2014 → 2025 | −21,2 % (−168 000 par an) |

- **« −X élèves d'ici 2030 »** : pas de chiffre DEPP publié à cet horizon dans les sources lues. Interpolation **[calcul]** :
  −538 000 de 2025 à 2028, puis environ −180 000 par an, soit **≈ −0,9 million de 2025 à 2030**. À remplacer par la projection
  DEPP quand elle sera trouvée.
- **Supérieur** : 3,09 M d'étudiants en 2025 contre 2,57 M en 2015 (+15 % sur dix ans). Université : 1,67 M (2025) → 1,712 M (2028).
  La **baisse n'arrive qu'à partir de 2033** (Sénat NP MIRES) **[officiel]**.

### A5. Taille des classes et taux d'encadrement — **[officiel]** Sénat NP d'après OCDE *Regards sur l'éducation* 2026 et DEPP

| Indicateur | France | Comparaison |
|---|---|---|
| Élèves par classe, primaire (OCDE 2024) | **21** | Royaume-Uni et Japon 26 ; Portugal, Finlande et États-Unis plus bas. Moyenne OCDE non donnée dans la source lue |
| Élémentaire public (2025) | 21,1 (−10,9 % depuis 2015, 9e année de baisse) | — |
| Préélémentaire public (2025) | 21,7 | — |
| Élèves par classe, secondaire (OCDE 2024) | **25,9** | Seul le Japon (31,9) est au-dessus parmi les pays cités. France > Pologne, États-Unis, Italie, Allemagne, Royaume-Uni |
| Collège / LGT / LP (2025) | 25,7 / **30,2** / 18,4 | 77,4 % des classes de seconde GT ont plus de 29 élèves (≈ 13 800 classes) |
| Élèves par enseignant, collège (2024) | 15 | Allemagne 13, Japon 12, Portugal 10, Royaume-Uni 17 |

- Écoles publiques de plus de 25 élèves par classe : 11,3 % (2025). Éducation prioritaire : **2,6 Md€ par an**. Le dédoublement a
  coûté 1,3 Md€ de plus en 2023 qu'en 2021 et réduit de 26 % la taille des classes en REP/REP+ **[officiel]**.

### A6. Rémunération des enseignants — **[officiel]** Sénat NP d'après DEPP et OCDE 2025-2026

- **Net mensuel moyen 2024** : professeur des écoles **2 880 €**, certifié **3 180 €**, agrégé **4 010 €**.
- **Salaire effectif brut annuel, $ PPA (2023-24)** :

  | Niveau | France | Moyenne OCDE | Moyenne UE |
  |---|---|---|---|
  | Élémentaire | **58 436** | 62 930 | 62 175 |
  | Collège | 65 133 | 65 463 | — |
  | Lycée | 70 756 | 69 209 | — |

- Rapport au salaire des diplômés du supérieur : 74 % au primaire (OCDE 83 %), 80 % au collège (87 %), 87 % au lycée (91 %).
- **Écart en milieu de carrière (15 ans d'ancienneté)** : ≈ 13 000 $ PPA par an au primaire, ≈ 12 000 $ au collège, par rapport à l'UE et à l'OCDE.
- **Coût des revalorisations depuis 2022** :
  - **6,44 Md€** dans le PLF 2027, point d'indice compris ;
  - dont socle 2023 : 1,905 Md€ ;
  - dont primes et Grenelle : 1,17 Md€.
- **Pacte enseignant** : 480 M€ en 2026 (Sénat NP) ; Public Sénat parle de 420 M€ **[conflit mineur]**.
- **Point d'indice** : gelé, sans hausse prévue en 2027 (annonces Lecornu du 17/09/2026, Maire-info) **[estimation]**.

### A7. Enseignement supérieur et recherche (MIRES) — **[officiel]** Sénat NP et Essentiel MIRES PLF 2027

| Élément | PLF 2027 |
|---|---|
| Mission MIRES | 32,04 Md€ AE / **32,055 Md€ CP** (+1,3 % en CP, +420,6 M€) |
| Programme 150 (formations supérieures, universités) | 15,64 Md€ AE / **15,786 Md€ CP**, dont 14,749 Md€ de SCSP aux opérateurs |
| Programme 231 (vie étudiante, CROUS) | 3,36 Md€ AE / 3,33 Md€ CP (+55,8 M€, extension des repas à 1 €) |
| Bourses sur critères sociaux | **2,279 Md€** (−1,8 %) ; boursiers = 34,5 % des inscrits (37,2 % à l'université) |
| Droits d'inscription 2026 | 178 € en licence, 255 € en master ; total ≈ 430 M€ (2 % des ressources des établissements) |
| LPR | 13 M€ inscrits contre 91 M€ prévus (−133 M€ d'écart cumulé) |
| Universités | 16 établissements en plan de retour à l'équilibre (2026). Déficit possible de 2 Md€ dès 2030 (Assises du financement, citées par le Sénat) |
| 2e étape de la réforme des bourses | coût 350 M€, **reportée** |

---

## B. Services généraux (COFOG 01 hors dette)

### B1. Ce qu'il y a dedans — **[officiel]** Eurostat gov_10a_exp, S13, Md€

| Code | Fonction | 2022 | 2023 | 2024 | Commentaire |
|---|---|---|---|---|---|
| 01.1 | Exécutif et législatif, affaires financières et fiscales, affaires étrangères | 44,5 | 45,3 | **42,8** | Dont 23,9 Md€ de transferts (D.7) : **probablement la contribution RNB/TVA à l'UE** **[hypothèse]**. Le reste : DGFiP, Quai d'Orsay, Parlement, Élysée |
| 01.2 | Aide économique extérieure (APD bilatérale) | 7,9 | 5,9 | **4,9** | En baisse continue |
| 01.3 | Services généraux | 48,8 | 51,8 | **53,8** | **53,3 Md€ portés par les collectivités** (administration générale des communes, départements, régions) |
| 01.4 | Recherche fondamentale | 18,1 | 19,5 | **19,9** | Organismes de recherche et universités (État) |
| 01.6 | Services généraux n.c.a. | 1,0 | 0,7 | 0,9 | |
| 01.7 | Opérations concernant la dette publique | 53,0 | 51,7 | **58,9** | Bloc « Intérêts » du simulateur |
| 01.8 | Transferts entre niveaux d'administration | 0,0 | 0,0 | 0,0 | Consolidés |
| **01** | **Total** | 173,2 | 174,8 | **181,1** | **Hors 01.7 : 122,2 Md€** [calcul] |

- Par nature (COFOG 01, 2024) : rémunérations 47,6 ; transferts courants 30,9 ; investissement 21,3 ; consommations intermédiaires 15,8 Md€.
- **Conséquence pour l'interface** : le bloc « Services généraux » de 122 Md€ **n'est pas de la « bureaucratie d'État »**. Il se compose de :
  - ≈ 54 Md€ d'administration générale locale ;
  - ≈ 20 Md€ de recherche ;
  - ≈ 24 Md€ de transferts, contribution UE probable ;
  - ≈ 5 Md€ d'APD.
  - Les leviers « agences/opérateurs » et « APD » ne touchent qu'une petite partie de ce bloc.
- **Contribution à l'UE (PSR-UE)** : exécutée à 23,0 Md€ en 2025 ; 28,4 Md€ en LFI 2026 [calcul : 30,906 − 2,466] ; **30,9 Md€ en PLF 2027** (art. 55, +2,47 Md€).
  Montant fixé par les règles européennes, **pas un levier national** (Sénat, IFRAP, Banque des territoires) **[officiel/estimation]**.

### B2. Opérateurs et agences de l'État

| Indicateur | Valeur | Source |
|---|---|---|
| Nombre d'opérateurs | **431 en 2026** (49 % ont moins de 250 emplois) ; **423 en 2027** (3 dissolutions, plusieurs fusions dont les 5 IRA réunis dans le G-ISP, 1 création) | Cour des comptes 9/11/2026 ; « jaune » PLF 2027 via Acteurs publics (14/10/2026) [officiel / estimation] |
| ⚠ « ≈ 434 opérateurs » (consigne) | non retrouvé | Le chiffre de 434 correspond à une édition antérieure du jaune |
| Taxes affectées aux opérateurs | 21,7 Md€ sur 73,3 Md€ de ressources publiques (PLF 2026) ; **2,3 Md€ de taxes affectées non plafonnées** (7 opérateurs, 2026) | Cour 9/11/2026 [officiel] |
| Plafond d'emplois des opérateurs | 401 389 → **397 282 ETPT** (−4 107, dont −3 248 d'abattement de vacance) ; schéma **−1 209 ETP** ; ≈ 80 000 ETPT hors plafond | PLF 2027 art. 64 via IFRAP [estimation] |
| État (ministères) | Schéma **+8 025 ETP** ; plafond 2 016 588 → 2 032 750 ETPT | PLF 2027 art. 63 via IFRAP [estimation] |
| Plan 2025 (A. de Montchalin, avril-mai 2025) | Supprimer ou fusionner ≈ 1/3 des agences hors universités : **2 à 3 Md€** annoncés, **sans méthode de calcul** communiquée à la commission d'enquête du Sénat | Sénat r24-807 [officiel] |
| Gisements, commission d'enquête du Sénat (2025) | −20 % sur les fonctions support ≈ **0,54 Md€** ; −8 % sur personnel et fonctionnement ≈ 2,2 Md€ (« pas à missions constantes ») ; −20 % des commissions consultatives ≈ 10 M€ | Sénat r24-807-15 [officiel] |
| Revues de dépenses (inspections) | Trésorerie des opérateurs : **2,5 Md€** (vague 1, 2023, largement *one-off*) ; rationalisation des interventions des opérateurs : 0,3 Md€ (vague 4, printemps 2025) | Cour 9/11/2026, annexe 3 [officiel] |

### B3. Aide publique au développement (APD)

| Indicateur | Valeur | Source |
|---|---|---|
| Mission APD (programmes 110, 209…) | LFI 2026 : 4,33 Md€ AE / 3,57 Md€ CP → **PLF 2027 : 2,47 Md€ AE / 3,17 Md€ CP** (−43 % AE, −11 % CP) | Sénat, Essentiel APD PLF 2027 [officiel] |
| Évolution | CP **divisés par deux depuis la LFI 2024** ; retour au niveau d'exécution de 2017 (+4 %) | idem |
| APD totale (mesure OCDE) | **12,9 Md€ en 2025** (−1,4 Md€ par rapport à 2024) ; 0,49 % du RNB (2023) → 0,48 % (2024) → **0,42 %** (2025) → ≈ **0,37 %** prévu pour 2026 | idem |
| Rang | 5e en volume ; 11e en % du RNB | idem |
| Revue de dépenses APD (vague 4, 2025) | 0,3 Md€ (scénario 1) / 0,5 Md€ (scénario 2) | Cour, annexe 3 [officiel] |
| COFOG 01.2 | 7,9 (2022) → 4,9 Md€ (2024) | Eurostat [officiel] |

### B4. Fonction publique transversale et modernisation (champ partagé avec les autres blocs)

- **Masse salariale publique** : 370 Md€ en 2025, cotisations retraite incluses (+2,4 % par an depuis 2012). GVT positif ≈ 3,8 Md€ par an
  (Cour, via IFRAP) **[officiel relayé]**.
- **Absentéisme dans la fonction publique** (revue de dépenses, vague 3, automne 2024) : 3,2 Md€. Jour de carence FP :
  voir `05-sante-leviers.md` (`fp_carence`, 0,29 Md€). **Ne pas recompter.**
- **Gestion des finances publiques (DGFiP)** : 11,05 Md€ au PLF 2026 ; −34 500 ETP depuis 2008. Le montant PLF 2027 n'a pas été trouvé.
- **Modernisation administrative** : aucun chiffrage récent et sourcé d'un « plan de modernisation » au PLF 2027 n'a été trouvé.
  À traiter comme non chiffré.

---

## C. Charge de la dette

### C1. Niveaux — **[officiel]** sauf mention

| Indicateur | 2024 | 2025 | 2026 | 2027 | Source |
|---|---|---|---|---|---|
| Intérêts APU (compta nationale), % PIB | 2,0 | 2,2 | **2,6** | **2,9** | Rapport dette PLF 2027, tableau 2 (2028 : 3,2 ; 2029 : 3,5 ; 2030 : 3,7) |
| Intérêts APU, Md€ | 58,2 (D.41) / 58,9 (COFOG) | **64,7** | **≈ 79** [calcul] | **≈ 91** [calcul, ±1,6] | Insee ; % × PIB nominal |
| Charge État, comptabilité générale, Md€ | 44,5 | 51,8 | 64,9 | **74,9** | Rapport dette, tableau 5 (2028 : 86,8 ; 2029 : 97,1) |
| Charge État, budgétaire (programme 117), Md€ | — | — | 58,0 LFI / 61,6 révisé | **71,9** (+13,9 sur la LFI ; +10,3 sur le révisé) | Sénat NP EFE |
| Mission « Engagements financiers de l'État » | — | — | 60,4 [calcul] | **74,5 Md€ CP** (+23,4 %) : **1er poste du budget de l'État**, devant Enseignement scolaire (65,5) et Défense (63,4) | Sénat, Essentiel EFE |
| Dette APU (Maastricht), Md€ | ≈ 3 305 [calcul] | **3 460,1** (115,7 %) | ≈ 3 639 (119,3 %) [calcul] | ≈ 3 813 (121,7 %) [calcul] | Insee ; Rapport dette, tableau 1 |
| Dette APU, fin du 2e trim. 2026 | | | 3 595,5 Md€ (119,0 %) | | Insee via Rapport dette |
| Dette négociable de l'État, fin sept. 2026 | | | **2 896 Md€** | | AFT via Sénat |
| Programme de financement MLT net des rachats | | 300 | 310 | **340 Md€** (besoin 339,7 ; amortissements 189,2 ; déficit 156,4) | Sénat NP EFE |
| Taux apparent APU | | **≈ 1,9 %** [calcul] | | ≈ 2,4 % [calcul] | intérêts / dette moyenne |

- PIB nominal utilisé **[calcul]** : 2025 = 3 460,1 / 1,157 = 2 991 Md€ ; 2026 = ×1,020 = 3 050 Md€ ; 2027 = ×1,027 = 3 133 Md€
  (croissances nominales du tableau 1 du Rapport dette).
- ⚠ **Conflit : « 72,9 Md€ » pour l'État en 2027** (consigne et `01-background.md`). La note du Sénat donne **71,9 Md€ budgétaire**,
  avec « +10,3 Md€ par rapport au révisé 2026 (61,6) ». Or 61,6 + 10,3 = 71,9 : le « 72,9 » est **vraisemblablement une coquille**.
  En comptabilité générale, le chiffre est 74,9 Md€. **Retenir 71,9 (budgétaire) ou 74,9 (générale) selon le périmètre** et corriger le background.
- ⚠ **Conflit : « ≈ 87 Md€ APU attendus en 2026 »** (consigne). Le Rapport dette donne 2,6 % du PIB en 2026, soit **≈ 79 Md€**.
  La fourchette 87-91 Md€ correspond à **2027** (2,9 % du PIB ≈ 91 Md€).
- **Décomposition de la hausse budgétaire 2027 (+10 Md€ sur le révisé 2026)** : volume +4,7 ; taux +4,7 (dont +3,6 sur les taux longs) ;
  inflation +0,8 ; calendrier +0,1 Md€ (PAP EFE via Sénat).

### C2. Taux, maturité, indexation — **[officiel]** Rapport dette PLF 2027 et Sénat NP EFE

- **Hypothèses du PLF 2027** : taux 3 mois à 3,0 % fin 2026 puis stable. **OAT 10 ans à 4,2 % fin 2026 et 4,3 % fin 2027**, puis stable.
- **Observé** :
  - OAT 10 ans à **3,58 % au 1er janv. 2026** ;
  - 3,80 % fin mars (guerre États-Unis–Iran, détroit d'Ormuz) ;
  - **≈ 4,5 % mi-septembre 2026** ;
  - le 12 oct. 2026 : Bund ≈ 3,5 % et écart OAT-Bund ≈ 140 pb, soit **OAT ≈ 4,9 %** [calcul] ;
  - le DG de l'AFT évoque « des taux atteignant 5 % » (audition du 20/10/2026).
- **Maturité moyenne** de la dette de l'État : **8,5 ans** (BTF compris). Maturité moyenne à l'émission des OAT : 10,1 ans (2026, fin août).
- **Dette indexée** : encours hors indexation de 56,6 Md€ d'OATi et 182,3 Md€ d'OAT€i, soit **≈ 239 Md€** (fin juillet 2026). Part dans la dette
  de l'État, provision d'indexation comprise : **11-13 %**. L'AFT émet environ 10 % de son programme en titres indexés.
- **Sensibilité à l'inflation** : ±0,1 pt d'IPC → **±0,3 Md€** de charge d'indexation (État).

### C3. Sensibilité aux taux — **[officiel]**, deux séries non identiques (à afficher toutes les deux)

Choc **pérenne de +1 point (+100 pb) sur toute la courbe**, par rapport au scénario de référence :

| Horizon | Rapport sur la dette annexé (graphique 13, compta maastrichtienne) | AFT via la note du Sénat (EFE) |
|---|---|---|
| Année 1 | **+3,4 Md€** | +3,4 Md€ (1,4 court terme + 2,0 moyen-long terme) |
| Année 2 | +8,1 Md€ | — |
| Année 3 | **non publié** | — |
| Année 5 | **+19,2 Md€** (« environ ») | **+22,5 Md€** (2,0 CT + 20,5 MLT) |
| Année 9 | — | +33,0 Md€ |

- L'écart à 5 ans (19,2 contre 22,5) n'est pas expliqué. Hypothèses : périmètre (APU Maastricht contre État) ou convention d'horizon.
  **Ne pas trancher** ; afficher la fourchette 19-22,5 Md€.
- Interpolation pour l'année 3, **à défaut de chiffre publié** **[calcul, indicatif]** : ≈ 12-13 Md€ (milieu entre 8,1 et 19,2, en tenant compte de la
  montée en charge). À marquer « estimation de la Boussole ».
- Ordre de grandeur de l'année 1 : 1 % × 340 Md€ de programme annuel ≈ 3,4 Md€ [calcul]. Le choc ne touche d'abord que les nouvelles émissions.
- Symétrie : un taux plus bas d'un point entraînerait une baisse « de même ampleur » (Rapport dette).

---

# PARTIE 2 — LEVIERS ET CHIFFRAGES

Convention : rendement > 0 = économie (baisse du déficit) ; < 0 = dépense supplémentaire. **Année 2027** et **année pleine** (AP).
Un emploi d'enseignant supprimé ou créé à la rentrée de septembre ne pèse qu'**1/3 de l'année** la première année.

### D1. Adapter les postes d'enseignants à la démographie

Rendements **bruts** (toute la reprise) et **écart au PLF** (ce que le simulateur ajoute à la base, qui contient déjà −1 588 ETP).
Écart AP = (ETP − 1 588) × 40 k€ ; écart 2027 = écart AP / 3 [calcul].

| Option | ETP | Brut 2027 | Brut AP | **Écart au PLF, 2027 / AP** | Source |
|---|---|---|---|---|---|
| PLF 2027 (référence) | −1 588 net | base | ≈ 0,06-0,09 Md€ [calcul] | 0 / 0 | MENJ |
| PLF + annonces du 26 oct. (+1 200 en 2nd degré) | ≈ −390 net | — | — | **−0,02 / −0,05** (−0,07 à 55 k€) | Sénat NP (non chiffré par le Gouvernement) |
| **Cour des comptes, mesure 3** | **−5 000** | **0,1 Md€** | **0,2 Md€** | **+0,05 / +0,14** | Cour 9/11/2026, tableau 30 |
| Reprise démographique totale (ministère) | −9 600 | ≈ 0,13 | ≈ 0,38 [calcul, 40 k€/ETP] | **+0,11 / +0,32** | MENJ, Cour |
| Reprise stricte (rapporteur du Sénat) | −14 777 | ≈ 0,20 | ≈ 0,59 [calcul] | **+0,18 / +0,53** | Sénat NP |
| Commission des finances du Sénat, PLF 2026 (pour mémoire) | −4 000 de plus | — | — | — | Sénat |
| IFRAP | reprise des 9 600 en 2027, puis programmation sur dix ans | — | — | voir ligne −9 600 | IFRAP 2026 [estimation] |

- **Coût unitaire** : la Cour chiffre 5 000 ETP à 0,2 Md€ en année pleine, soit **≈ 40 k€ par ETP** (dépense hors CAS, coût d'entrée probable)
  [calcul]. Coût moyen d'un ETPT de la mission : 60,43 Md€ / 1 092 921 = **55 k€ hors CAS ; 78 k€ avec CAS** [calcul].
- **Effet de cumul** : la baisse se poursuit jusqu'en 2035. Reprendre chaque année l'équivalent démographique (≈ 9 600 ETP) pendant
  8 ans représente ≈ 77 000 ETP, soit **≈ 3,1 Md€ hors CAS en 2035** [calcul, ordre de grandeur].
- **Contrepartie** : les deux tiers des postes libérés servent aujourd'hui à baisser la taille des classes (choix du ministère).
  Reprendre les postes revient à **renoncer à cette baisse**.
- **IGF-IGESR** (revue de dépenses citée par le Sénat, 2026), scénarios non chiffrés en euros :
  - (1) fermer les petites classes : ≈ 600 classes dans le premier degré, 1 005 à 1 436 classes de collège, 1 387 à 1 823 ETP au lycée ;
  - (2) seuil de dédoublement en REP porté de 12 à 15 élèves : 839 classes fermées ;
  - (3) maillage : 1 925 écoles (4 927 ETP) et 33 collèges (796 ETP) fermables.
  - Avec 40-55 k€ par ETP, (3) vaut ≈ **0,23-0,31 Md€** en année pleine [calcul].
- **Qui supporte** : diffus (élèves, communes rurales, territoires en déprise). Pas d'effet monétaire sur les ménages.

### D2. Taille des classes (sens dépense ou économie)

- Formule [calcul, ordre de grandeur théorique] : ΔETP = N_ens × (1 − T0/T1), avec N_ens ≈ 860 000 et T = élèves par classe.
  +1 élève par classe en moyenne (T0 = 23) ≈ −35 800 ETP ≈ **+1,4 à +2,0 Md€ d'économie** en année pleine.
  À l'inverse, −1 élève par classe coûte autant.
  En pratique, la **carte scolaire** (petites écoles rurales) empêche une relation linéaire. Plafonner le levier à ±1 élève.
- **Plafond de 28 élèves en seconde** (annonce du 26 oct.) : +1 200 ETP, soit **−0,05 à −0,07 Md€** en année pleine ; −0,02 Md€ en 2027 [calcul].
- **Dédoublement en REP/REP+** : coût observé de 1,3 Md€ (2023 par rapport à 2021) ; le relèvement du seuil de 12 à 15 élèves ferme 839 classes
  (≈ 0,03-0,05 Md€ [calcul] si 1 ETP par classe).
- **Carte de l'éducation prioritaire** (2,6 Md€ par an, non révisée depuis 2015) : la Cour et le Sénat demandent une révision. Rendement non chiffré.

### D3. Rémunération des enseignants (sens dépense surtout)

- **+1 % sur les rémunérations des enseignants** ≈ **−0,52 Md€** par an hors CAS (assiette : 52,5 Md€ de dépenses « enseignants » exécutées en 2025
  selon le tableau 30 de la Cour). Pour le budget de l'État, le CAS Pensions ajoute **×1,42**, soit ≈ −0,75 Md€
  [calcul : 25,33 / 60,43 = 0,42]. Le CAS est neutre au niveau APU consolidé, mais il **augmente les pensions futures**.
- **Décret « milieux de carrière »** négocié en 2025 (O. Paccaud, Public Sénat) : **22 M€ la 1re année, 106 M€ cumulés en 2030**.
  Financement proposé : baisse du Pacte enseignant (420-480 M€).
- **Rattrapage OCDE en milieu de carrière** (≈ 12-13 k$ PPA par an) : **non chiffré officiellement**. Ordre de grandeur **[hypothèse]** :
  +10 % sur la moitié du corps enseignant ≈ −2,6 Md€ hors CAS.
- **Gel du GVT** (Cour, mesure 2) : 3,9 Md€ pour toute la fonction publique. Répartition :
  - **1,9 Md€ pour l'État et ses opérateurs**, dont ≈ 0,42 Md€ pour la mission Enseignement scolaire (son GVT 2027) ;
  - 1,1 Md€ pour la fonction publique territoriale (FPT) ;
  - 0,8 Md€ pour les hôpitaux (FPH).
  - **Risque de double compte entre blocs** : la part FPH relève de l'enveloppe ONDAM (bloc Santé). `05-sante-leviers.md` ne contient pas de levier GVT
    à ce jour, mais son levier `sante_ondam_global` couvre implicitement la masse salariale hospitalière. La part FPT relève des collectivités (COFOG 01.3 et autres).
    Ici, le levier `fp_gel_gvt` est **limité à 1,9 Md€ (État et opérateurs)**. FPT et FPH doivent être déclarés une seule fois, dans leurs blocs.
  - Un gel du GVT et une revalorisation (`ens_remuneration` > 0) se cumulent sans double compte.
- Qui supporte : 860 000 enseignants (diffus du point de vue des personas ménages, **sauf si la persona est enseignante** ; hors champ v1).

### D4. Droits d'inscription à l'université (recette)

| Option | Paramètres | Rendement brut | Source |
|---|---|---|---|
| Statu quo | 178 € en licence / 255 € en master | 0 (≈ 430 M€ perçus) | Sénat NP MIRES |
| **Forfait** (commission d'enquête du Sénat, d'après les Assises) | 900 € en licence / 1 300 € en master ; boursiers exonérés | **+1,5 Md€** (droits = 10 % des ressources) | Sénat NP MIRES |
| **Modulé selon le revenu** (rapporteure spéciale Paoli-Gagin) | barème selon le RFR du foyer de rattachement, plafonné à **3 738 €** (30 % de 12 500 €) | **+0,6 Md€**, dont 0,2 Md€ affectés aux bourses | Sénat NP / Essentiel MIRES |

- Recette pour les **universités** (opérateurs). Elle n'améliore le solde APU que si la SCSP baisse d'autant. **[hypothèse]** : 100 % d'effet sur le solde
  si l'utilisateur choisit « réduire la SCSP », 0 % s'il choisit « laisser aux universités ».
- Contrainte juridique : le Conseil constitutionnel (2019-809 QPC) exige des droits « modiques » ; le Conseil d'État a admis 30 % du coût de formation.
- Qui supporte : familles d'étudiants non boursiers (voir la règle persona).

### D5. Vie étudiante (sens dépense)

- 2e étape de la réforme des bourses : **−0,35 Md€** (Sénat NP).
- Repas CROUS à 1 € étendus à tous les étudiants (amendement LFI 2026, effet à la rentrée 2026) :
  - compensation de 50 M€ prévue pour la fin 2026 ;
  - crédits « repas à 1 € » de **203,4 M€ en 2027** (+93 M€ par rapport à 2026) ;
  - l'État compense la différence avec un repas à 3,30 €, alors qu'un repas coûte ≈ 8 € (Sénat NP MIRES) **[officiel]**.
  - Coût de l'extension en année pleine ≈ **0,14 Md€** [calcul : 50 + 93 M€, en supposant le coût des boursiers inchangé].
  - Revenir aux seuls boursiers (proposition de la rapporteure du Sénat) : **+0,14 Md€**.

### D6. Opérateurs et agences (bloc Services généraux, mais aussi Écologie, Travail, Culture…)

| Option | Rendement | Remarque |
|---|---|---|
| Plan gouvernemental 2025 (−1/3 des agences hors universités) | 2-3 Md€ annoncés | Méthode non communiquée **[estimation contestée]** |
| −20 % sur les fonctions support | 0,54 Md€ | Commission d'enquête du Sénat |
| −8 % sur personnel et fonctionnement | 2,2 Md€ | Pas à missions constantes |
| Plafonnement des taxes affectées non plafonnées | jusqu'à 2,3 Md€ pour **le budget de l'État** (assiette) | Cour : à faire dès la LF 2027. ⚠ **Neutre en APU** (transfert d'un opérateur vers l'État, tous deux dans les APU), sauf baisse effective de dépense de l'opérateur |
| Prélèvement sur la trésorerie des opérateurs | 2,5 Md€ pour **le budget de l'État** | Revue de dépenses 2023 : **ponctuel**. ⚠ **≈ 0 en APU** (la trésorerie change de poche) ; ne réduit que le besoin de financement de l'État |
| Rationalisation des interventions des opérateurs | 0,3 Md€ | Revue de dépenses 2025 |
| Schéma PLF 2027 opérateurs (−1 209 ETP) | inclus dans la base | ≈ 0,02-0,03 Md€ en 2027 [calcul, 1/3 × 1 209 × 55-75 k€] |

- Qui supporte : diffus (agents, usagers des services concernés).

### D7. Aide publique au développement

| Option | Rendement | Source |
|---|---|---|
| PLF 2027 (référence) | −0,40 Md€ de CP par rapport à la LFI 2026 (inclus dans la base) | Sénat |
| Revue de dépenses | +0,3 (sc. 1) / +0,5 Md€ (sc. 2) | Cour, annexe 3 |
| Suppression des CP de la mission (borne théorique) | ≤ 3,17 Md€, dont 87 % sont **des restes à payer** déjà engagés | Sénat ; irréaliste en 2027 |
| Remonter à 0,42 % du RNB (niveau 2025) | ≈ −1,5 Md€ [calcul : (0,42 − 0,37) % × 3 070 Md€] | |
| Objectif de 0,7 % du RNB (loi de 2021, cible ONU) | ≈ **−10 Md€** par rapport à 2026 [calcul : (0,70 − 0,37) % × 3 070] | |

- Qui supporte : bénéficiaires à l'étranger. Pas de persona.

### D8. Charge de la dette — pas de levier direct, une règle

Le simulateur ne propose **pas** de bouton « intérêts ». Il **calcule** les intérêts évités par une trajectoire de déficit plus basse,
et propose en option un **choc de taux** (scénario).

- **Règle des intérêts évités** **[calcul ; paramètre en hypothèse]** :
  - ΔD_t = baisse du déficit de l'année t (Md€) produite par les leviers de l'utilisateur ; ΔDette_cum(t) = Σ ΔD jusqu'à t.
  - Intérêts évités(t) = r_marg × [ΔDette_cum(t−1) + 0,5 × ΔD_t], l'année t comptant pour une demi-année d'émission moyenne.
  - **r_marg = coût marginal de financement**, **pas le taux apparent** (≈ 1,9-2,4 %, qui reflète les titres anciens).
    Par défaut **3,8 %**, fourchette [3,0 ; 4,9] : BTF 3 mois à 3,0 %, OAT 10 ans 4,2-4,3 % (hypothèse PLF) à ≈ 4,9 % (marché, oct. 2026).
  - **Exemple : −10 Md€ de déficit en 2027** → ≈ 0,19 Md€ d'intérêts évités en 2027, puis ≈ 0,38 Md€ chaque année suivante.
    Avec des baisses de 10 Md€ répétées chaque année : 0,19 → 0,57 → 0,95 Md€ (années 1, 2, 3).
  - Effet sur le ratio de dette : −10 Md€ = **−0,32 pt de PIB** en 2027 [calcul : 10 / 3 133].
  - Simplification : la réduction des émissions MLT ne joue que progressivement sur les coupons, ce qui donne une borne supérieure à court terme.
    L'économie la plus rapide porte sur les BTF à 3 %.
- **Scénario choc de taux** (pas un levier) : +1 pt → +3,4 Md€ en année 1, +8,1 en année 2, +19,2 à 22,5 Md€ en année 5 (voir C3).
  Proportionnel pour ±0,5 pt. Inflation +0,1 pt → +0,3 Md€.
- Qui supporte : diffus (contribuables futurs). Pas de persona.

### D9. Cour des comptes, « Contribution au rétablissement des finances publiques » (9/11/2026) — mesures touchant ces blocs

18 mesures de court terme, **32 à 38 Md€** au total (délibéré le 4/11/2026). Celles qui concernent ces blocs :

| N° | Mesure | 2027 | AP |
|---|---|---|---|
| 2 | Suspension d'un an des avancements et promotions dans la fonction publique (gel du GVT) | 3,9 | 3,9 |
| 3 | Adaptation des effectifs enseignants à la démographie (−5 000 ETP) | 0,1 | 0,2 |
| Levier 5 (moyen terme) | Revue des opérateurs de moins de 250 emplois ; fin des taxes affectées non plafonnées (2,3 Md€) ; désaffectation | non chiffré | |
| Annexe 3 | Revues de dépenses : APD 0,3-0,5 ; trésorerie des opérateurs 2,5 ; interventions des opérateurs 0,3 ; absentéisme FP 3,2 ; dépenses immobilières des ministères 0,2 | — | |

La Cour annonce une note « L'enseignement scolaire : tirer parti du dividende démographique pour améliorer la performance
éducative » (**à paraître**, non publiée au 21/11/2026).

---

## Paramètres prêts pour le modèle

```json
{
  "_meta": {"version": "2026-11-21", "unite": "Md€", "signe": "rendement > 0 = baisse du déficit"},
  "constantes": {
    "COFOG_2024": {"enseignement": 148.6, "ens_primaire": 42.2, "ens_secondaire": 63.8, "ens_superieur": 12.3,
                   "ens_services_annexes": 20.0, "ens_autres": 10.4,
                   "services_generaux_total": 181.1, "dette_0107": 58.9, "services_generaux_hors_dette": 122.2,
                   "sg_executif_fin_fiscal_ext": 42.8, "sg_apd_0102": 4.9, "sg_services_generaux_0103": 53.8,
                   "sg_recherche_fondamentale_0104": 19.9, "sg_autres": 0.9},
    "mission_ens_scolaire_2027": {"CP_hors_CAS": 65.53, "CP_avec_CAS": 90.86, "T2_hors_CAS": 60.43, "ETPT": 1092923},
    "MIRES_2027_CP": 32.055, "P150_2027_CP": 15.786, "bourses_2027": 2.279,
    "N_enseignants": 860000, "cout_ETP_keur": {"defaut": 40, "min": 40, "max": 55, "avec_CAS": 78},
    "multiplicateur_CAS": 1.42, "masse_enseignants_hors_CAS": 52.5,
    "reprise_demo_100pct_ETP_2027": 9600, "schema_PLF2027_enseignants_ETP": -1588,
    "eleves_2025": 11755828, "delta_eleves_2027": -178300,
    "droits_2026_eur": {"licence": 178, "master": 255}, "part_boursiers_universite": 0.372,
    "APD_mission_2027_CP": 3.17, "APD_2025_total": 12.9, "RNB_2025": 3070,
    "PIB_nominal": {"2025": 2991, "2026": 3050, "2027": 3133},
    "dette_APU": {"2025": 3460.1, "2026": 3639, "2027": 3813},
    "interets_APU": {"2024": 58.9, "2025": 64.7, "2026": 79.3, "2027": 90.8},
    "interets_Etat_budgetaire_2027": 71.9, "interets_Etat_compta_generale_2027": 74.9,
    "r_marg_defaut": 0.038, "r_marg_plage": [0.030, 0.049],
    "choc_taux_1pt": {"an1": 3.4, "an2": 8.1, "an3": null, "an3_interp_boussole": 12.5, "an4_interp_boussole": 16.0, "an5": [19.2, 22.5], "an9": 33.0},
    "choc_inflation_0_1pt": 0.3
  },
  "leviers": [
    {"id": "ens_reprise_demo", "plage": "part de la reprise démographique p ∈ [0 ; 1.5] de 9 600 ETP/an (PLF ≈ 0,17)",
     "formule": "ETP = 9600 × p − 1588 (écart au PLF) ; rendement_AP = ETP × cout_ETP / 1e6 ; rendement_2027 = rendement_AP / 3",
     "supporte_par": "diffus (élèves, territoires)", "persona": "diffus"},
    {"id": "ens_taille_classes", "plage": "ΔT ∈ [−1 ; +1] élève par classe (T0 = 23)",
     "formule": "ETP = 860000 × (1 − T0/(T0+ΔT)) ; rendement_AP = ETP × cout_ETP / 1e6 ; 2027 = AP/3",
     "supporte_par": "élèves et familles (qualité), diffus", "persona": "diffus ; afficher l'effet qualitatif si enfant scolarisé"},
    {"id": "ens_plafond_seconde_28", "plage": "on/off", "formule": "−1200 × cout_ETP / 1e6 (AP) ; /3 en 2027",
     "supporte_par": "contribuables", "persona": "diffus (lycéen en seconde : classe ≤ 28)"},
    {"id": "ens_remuneration", "plage": "x ∈ [−2 ; +10] % (0 = gel)",
     "formule": "rendement = −x/100 × 52.5 (APU) ; budget État : × 1.42",
     "supporte_par": "enseignants (si x < 0) / contribuables (si x > 0)", "persona": "diffus (hors persona enseignant)"},
    {"id": "ens_milieu_carriere", "plage": "on/off", "formule": "−0.022 en 2027 ; −0.106 cumulé en 2030",
     "supporte_par": "contribuables", "persona": "diffus"},
    {"id": "ens_education_prioritaire_seuil15", "plage": "on/off", "formule": "839 × cout_ETP / 1e6 (AP)",
     "supporte_par": "élèves en REP/REP+", "persona": "diffus"},
    {"id": "sup_droits_inscription", "plage": "{statu quo, forfait 900/1300, modulé ≤ 3738}",
     "formule": "forfait : +1.5 ; modulé : +0.6 (dont 0.2 réaffectés aux bourses si option) ; × part_SCSP_reduite ∈ [0 ; 1]",
     "supporte_par": "familles d'étudiants non boursiers",
     "persona": "si étudiant non boursier : Δ€/an = droit_nouveau − 178 (licence) ou − 255 (master) ; boursier : 0 ; modulé : barème selon RFR non publié → [hypothèse] linéaire de 178 € (RFR ≤ seuil bourse) à 3 738 € (RFR ≥ 150 k€)"},
    {"id": "sup_bourses_etape2", "plage": "on/off", "formule": "−0.35",
     "supporte_par": "contribuables", "persona": "étudiant boursier ou proche du seuil : + montant d'échelon (barème non publié)"},
    {"id": "sup_repas_1euro", "plage": "{étendu à tous*, boursiers seulement}", "formule": "boursiers seulement : +0.14 en AP [calcul : 50 + 93 M€]",
     "supporte_par": "étudiants non boursiers", "persona": "étudiant non boursier : Δ€ = 2.30 × repas_CROUS/an"},
    {"id": "sg_operateurs", "plage": "{0 ; support −20 % ; plan 2025 ; −8 % personnel et fonctionnement}",
     "formule": "0 / 0.54 / 2.5 (milieu de 2-3, contesté) / 2.2", "supporte_par": "agents et usagers", "persona": "diffus"},
    {"id": "sg_taxes_affectees", "plage": "on/off", "formule": "APU : 0 (défaut) ; budget État : ≤ 2.3 (info) ; APU > 0 seulement si l'opérateur baisse sa dépense",
     "supporte_par": "opérateurs", "persona": "diffus"},
    {"id": "sg_tresorerie_operateurs", "plage": "on/off (une seule fois)", "formule": "APU : 0 ; budget État : 2.5 l'année 1 (info), 0 ensuite",
     "supporte_par": "opérateurs", "persona": "diffus"},
    {"id": "sg_apd", "plage": "APD/RNB ∈ [0.30 ; 0.70] % (base = 0.37 %, projection 2026 ; niveau 2027 du PLF probablement plus bas)",
     "formule": "rendement = (0.37 − cible)/100 × 3070 ; si rendement > 0 (coupe), plafonner à 0.5 en 2027 (restes à payer) ; pas de plafond pour une hausse",
     "supporte_par": "pays bénéficiaires", "persona": "diffus"},
    {"id": "fp_gel_gvt", "plage": "on/off", "formule": "1.9 (État et opérateurs seulement, dont ≈ 0.42 Enseignement scolaire) ; FPT 1.1 et FPH 0.8 à déclarer dans leurs blocs, une seule fois",
     "supporte_par": "agents publics", "persona": "diffus ; cumulable avec ens_remuneration"},
    {"id": "dette_interets_evites", "plage": "calculé (pas de bouton)",
     "formule": "I(t) = r_marg × (ΣΔD jusqu'à t−1 + 0.5 × ΔD_t)", "supporte_par": "—", "persona": "diffus"},
    {"id": "dette_choc_taux", "plage": "scénario Δr ∈ [−1 ; +2] pt",
     "formule": "Δcharge = Δr × {an1 ; an2 ; an3_interp_boussole ; an4_interp_boussole ; an5} (années 1 à 5)",
     "supporte_par": "—", "persona": "diffus"}
  ]
}
```

**Contrôles de cohérence**
1. 42,2 + 63,8 + 1,2 + 12,3 + 8,6 + 20,0 + 0,6 = 148,6 Md€ ✓ ; 181,1 − 58,9 = 122,2 Md€ ✓ (blocs du simulateur : 149 / ≈ 123 / ≈ 58).
2. Cour, mesure 3 : 5 000 ETP × 40 k€ = 0,20 Md€ en année pleine ; 1/3 la première année = 0,07, arrondi à 0,1 ✓.
3. Sensibilité de l'année 1 : 1 % × 340 Md€ ≈ 3,4 Md€, cohérent avec l'AFT ✓.
4. Intérêts 2027 : 2,9 % × 3 133 = 90,8 Md€ (APU). État budgétaire 71,9 + ASSO et APUL (≈ 6 + 6 en 2024) + écarts de comptabilité → ordre de grandeur cohérent.
5. Persona étudiant en licence non boursier, forfait 900 € : +722 €/an ; modulé, famille aisée : jusqu'à +3 560 €/an ; boursier : 0 €.

---

## Toujours incertain

- **Votes** : aucune mission n'a été votée ; la fin de la procédure (CMP, 49.3, loi spéciale, ordonnances) est inconnue au 21/11.
  Les **1 200 postes en seconde** et les **200 psychologues** ne sont pas encore traduits par amendement gouvernemental (à vérifier dans le dérouleur du Sénat).
- **72,9 contre 71,9 Md€** (intérêts de l'État en 2027) : coquille probable dans le background. **87 Md€ APU** : c'est 2027, pas 2026.
- **Sensibilité aux taux** : écart à 5 ans (19,2 contre 22,5 Md€) non expliqué ; année 3 non publiée (interpolation de notre part).
- **Coût par ETP enseignant** : la Cour implique 40 k€ ; la moyenne de la mission donne 55 k€ hors CAS. L'écart vient de la différence entre coût d'entrée et coût moyen.
- **Projection DEPP à 2030** : non trouvée (interpolation ≈ −0,9 M d'élèves de 2025 à 2030). Deux scénarios à 2035 (−1,5 M et −1,7 M).
- **Nombre d'opérateurs** : 431 (2026) et 423 (2027). Le « 434 » de la consigne n'a pas été retrouvé.
  Les 2-3 Md€ du plan agences restent sans méthode ; le bilan réel des fusions 2025-2026 n'a pas été publié.
- **Contenu de COFOG 01.1** : les 23,9 Md€ de transferts sont attribués à la contribution UE par **hypothèse**, à confirmer avec le tableau Insee 3.305 détaillé.
- **Droits modulés** : barème par RFR non publié (seuls le plafond de 3 738 € et le rendement de 0,6 Md€ sont connus).
- **Repas à 1 €** : coût en année pleine de l'extension non isolé.
- **Gestion des finances publiques et modernisation administrative** : montants PLF 2027 non trouvés.
- **OCDE** : moyennes OCDE de la taille des classes non extraites (seules les comparaisons pays sont citées par le Sénat).
- **COFOG 2025** : publication Insee attendue (2026-2027) ; tous les blocs restent en données 2024.

---

## Sources principales (lues)

- Eurostat, gov_10a_exp (COFOG, France, S13 et sous-secteurs, mise à jour 21/10/2026) — https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_exp?geo=FR&sector=S13&na_item=TE&unit=MIO_EUR
- Insee Première 2093, Dépenses publiques par fonction 2024 — https://www.insee.fr/fr/statistiques/8735252
- Sénat, note de présentation PLF 2027 « Enseignement scolaire » (O. Paccaud) — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/PLF_2027_NP_Enseignement_scolaire.pdf
- MENJ, dossier de presse « Budget 2027 pour l'École » — https://www.education.gouv.fr/sites/default/files/document/budget-2027-pour-l-cole-le-dossier-de-presse-521314.pdf
- DEPP, Note d'information 26.42 (sept. 2026), DIE 2025 — https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-42pdf-520993.pdf
- Sénat, NP MIRES PLF 2027 — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_MIRES_PLF_2027.pdf ; Essentiel — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/ESSENTIEL_RECH_PLF27_Post-commission.pdf
- Cour des comptes, Contribution au rétablissement des finances publiques (9/11/2026) — https://www.ccomptes.fr/sites/default/files/2026-11/20261109-Contribution-retablissement-finances-publiques.pdf
- Rapport sur la dette des administrations publiques, annexe au PLF 2027 — https://www.tresor.economie.gouv.fr/Articles/2026/10/06/le-rapport-sur-la-dette-des-administrations-publiques-2027-est-publie (PDF : https://www.vie-publique.fr/files/rapport/pdf/304888.pdf)
- Sénat, NP « Engagements financiers de l'État » PLF 2027 — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_EFE_PLF_2027.pdf ; Essentiel — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_EFE_PLF_2027_post-commission.pdf
- Sénat, Essentiel APD PLF 2027 — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_APD_PLF_2027__post_commission.pdf
- Sénat, commission d'enquête sur les agences (r24-807), « Des gains potentiels mais pas de miracle arithmétique » — https://www.senat.fr/rap/r24-807-1/r24-807-15.html

## Sources secondaires
- IFRAP, « La Cour des comptes identifie plus de 30 milliards d'économies » (nov. 2026) — https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies
- IFRAP, « Encore 8 000 agents en plus pour l'État en 2027 » — https://www.ifrap.org/etat-et-collectivites/encore-8-000-agents-en-plus-pour-letat-en-2027
- Acteurs publics, « Huit opérateurs de l'État en moins en 2027 » — https://acteurspublics.fr/articles/huit-operateurs-de-letat-en-moins-en-2027/ ; « La Cour propose de geler les avancements » — https://acteurspublics.fr/articles/fonction-publique-la-cour-des-comptes-propose-de-geler-les-avancements-pendant-un-an/
- Public Sénat, revalorisation des milieux de carrière (O. Paccaud) — https://www.publicsenat.fr/actualites/education/education-nationale-le-rapporteur-lr-au-senat-veut-obtenir-une-revalorisation-plus-importante-des-salaires-des-professeurs-en-milieu-de-carriere
- Public Sénat, calendrier budgétaire 2027 (3/11/2026) — https://www.publicsenat.fr/actualites/politique/budget-2027-calendrier-49-3-ordonnancesquelles-sont-les-echeances-a-venir-et-les-scenarios-possibles
- LCP, rejet de la 1re partie du PLF 2027 (4/11/2026) — https://lcp.fr/actualites/budget-2027-l-assemblee-rejette-a-l-unanimite-la-partie-recettes-le-projet-de-loi-de
- Sénat, compte rendu de séance du 18/11/2026 — https://www.senat.fr/cra/s20261118/s20261118.pdf
- Maire-info, annonces Lecornu du 17/09/2026 (point d'indice, agences) — https://www.maire-info.com/imprimer2.php?param=31090
- PSR-UE PLF 2027 : Banque des territoires — https://www.banquedesterritoires.fr/budget-2027-la-facture-europeenne-continue-de-gonfler ; Sénat NP Affaires européennes — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_Affaires_europeennes_PLF_2027.pdf
- Plan agences 2025 : Journal du Net — https://www.journaldunet.com/business/1541211-deficit-public-l-executif-s-attaque-aux-agences-pour-economiser-3-milliards/ ; Public Sénat — https://www.publicsenat.fr/actualites/politique/info-public-senat-les-pistes-du-gouvernement-pour-reduire-le-nombre-dagences-de-letat
