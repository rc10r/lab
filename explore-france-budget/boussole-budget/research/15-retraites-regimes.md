# 15 — Régimes de retraite : différences, coûts propres et fusion (v0, 22 nov. 2026)

Question d'utilisateur : *« Avoir plusieurs régimes, est-ce seulement une affaire de tuyauterie, ou certains
régimes ont-ils des coûts intrinsèques et des règles qui changent la façon dont l'argent est collecté et
redistribué ? Et si on les fusionnait ? »*

**Réponse courte.** La fusion ne fait **disparaître** qu'un flux interne : la compensation démographique
(6 Md€ en 2022). La « contribution d'équilibre » de l'État à son propre régime (49,3 Md€ en 2025) **change
de nature** sans disparaître. Une partie devient une cotisation employeur ordinaire. Le reste, 22 à 29 Md€
selon les auteurs, devient une subvention explicite de l'État. Tous ces flux sont à somme nulle pour le
solde public. La dépense ne change que si l'on **harmonise les règles** (salaire de
référence, primes, réversion, minima, catégories actives) ou les **frais de gestion**. Le gain de gestion
est réel mais modeste : aucun chiffrage officiel, borne haute de l'ordre de 2,5 Md€/an [calcul]. L'effet
des règles est incertain et dépend du paramétrage : il peut aller d'un petit coût à quelques Md€ d'économie.

Conventions : voir `01-background.md`. Tags : **[officiel]** chiffre publié par une administration ou une
institution publique ; **[estimation]** chiffrage d'un think tank, d'un chercheur ou d'un projet ;
**[calcul]** calcul de notre part à partir de sources citées ; **[hypothèse]** à confirmer.
Les masses par régime (2024) et la structure de financement 2025 sont dans `02-pensions-donnees.md` §2.
Les règles de calcul et les cas types COR sont dans `03-pensions-regles-leviers.md` (A1 à A7). Ce fichier
ne les répète que là où c'est nécessaire.

## Sources principales (téléchargées et lues)

| Code | Source | URL |
|---|---|---|
| R1 | Cour des comptes, *Les retraites des fonctionnaires de l'État*, sept. 2026 (enquête demandée par la commission des finances de l'AN) | https://www.vie-publique.fr/files/rapport/pdf/304718.pdf |
| R2 | CAE, Focus n° 121, H. Paris, *Retraites des fonctionnaires d'État : pas de déficit caché mais un coût salarial surévalué*, sept. 2025 | https://cae-eco.fr/static/pdf/Focus_121_pension_250919.pdf |
| R3 | COR, Rapport annuel, juin 2026 (version définitive) | https://www.cor-retraites.fr/sites/default/files/2026-07/RA_2026_def_0.pdf |
| R4 | Cour des comptes, RALFSS 2024, chap. III *La compensation démographique entre régimes de retraite : un dispositif complexe, artificiel et mal géré*, mai 2024 | https://www.vie-publique.fr/files/rapport/pdf/294422.pdf |
| R5 | Cour des comptes, *Situation financière et perspectives du système de retraites*, fév. 2025 | https://www.vie-publique.fr/files/rapport/pdf/297428.pdf |
| R6 | Étude d'impact des projets de loi instituant un système universel de retraite, 24 janv. 2020 (n° 2623) | https://www.assemblee-nationale.fr/dyn/15/textes/l15b2623_etude-impact.pdf |
| R7 | Conseil d'État, avis sur les projets de loi « système universel de retraite », 24 janv. 2020 | https://www.conseil-etat.fr/Media/actualites/documents/2020/01-janvier/avis_retraite/i-399528.pdf |
| R8 | Haut-commissaire à la réforme des retraites (J.-P. Delevoye), *Pour un système universel de retraite*, 18 juil. 2019 (copie lue : CNB ; lien officiel vie-publique 194000596 redirigé) | https://www.cnb.avocat.fr/sites/default/files/rapport_delevoye.pdf |
| R9 | Jaune budgétaire PLF 2026, *Rapport sur les pensions de retraite de la fonction publique* | https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/1090002/file/12-Jaune2026_Pensions.pdf |
| R10 | IGF/IGAS, *Les coûts de gestion des régimes de retraite publics* (synthèse en anglais), sept. 2023, données 2021 | https://igas.gouv.fr/The-costs-of-managing-public-pension-schemes |
| R11 | iFRAP, *Aligner les retraites public-privé*, Société civile n° 186, janv. 2018 | https://www.ifrap.org/sites/default/files/documents/import/etude_ifrap_aligner_les_retraites_public_prive.pdf |
| R12 | iFRAP, *Retraites des fonctionnaires : la Cour n'ouvre toujours pas la boîte noire* (2026) et *26 milliards de déficit pour le régime de retraite des agents de l'État* (données 2021) | https://www.ifrap.org/retraite/retraites-des-fonctionnaires-la-cour-nouvre-toujours-pas-la-boite-noire ; https://www.ifrap.org/retraite/26-milliards-de-deficit-pour-le-regime-de-retraite-des-agents-de-letat |
| R13 | Cour des comptes, *La retraite complémentaire Agirc-Arrco : des efforts…*, RPA 2020, tome I | https://www.ccomptes.fr/system/files/2020-02/20200225-13-TomeI-retraite-complementaire-Agirc-Arrco.pdf |
| R14 | iFRAP, *Fusion Ircantec/Arrco-Agirc* (ratios de gestion 2016) ; iFRAP Société civile n° 183 (2017) | https://www.ifrap.org/retraite/fusion-ircantecarrco-agirc-une-occasion-exceptionnelle |
| R15 | Previssima, abandon du transfert du recouvrement Agirc-Arrco aux Urssaf (LFSS 2024) | https://www.previssima.fr/actualite/retraite-le-plfss-2024-enterine-labandon-du-projet-de-transfert-du-recouvrement-des-cotisations-agirc-arrco-aux-urssaf.html |
| R16 | ERAFP, communiqué du 13 août 2026 (actifs du RAFP) | https://media.rafp.fr/s3fs-public/2026-08/CP_non_cote_2026.pdf |

Cités via R1, R2 ou R3, sans lecture directe : IPP, *Retraites des fonctionnaires d'État : faut-il changer la
convention comptable ?* (Aubert, Pedrono, Tô, Tochev, juin 2025, https://www.ipp.eu/wp-content/uploads/2025/06/chapitre_3_CAS_PENSION-_web.pdf, PDF non téléchargeable) ;
DREES, *Les dossiers de la Drees* n° 103 (nov. 2022) ; DREES, *Études et résultats* n° 1116 (2019).

---

## 1. Carte des régimes

### 1.1 Combien de régimes ?
- **« 42 régimes »** de retraite obligatoires, de base ou complémentaires (rapport Delevoye 2019, étude
  d'impact 2020) [officiel R6, R8]. La Cour des comptes parle d'**« une quarantaine »** (fév. 2025) et les
  range en six groupes [officiel R5].
- **17 régimes spéciaux** financés par l'État en 2023 : 435 295 cotisants, 998 619 pensionnés, financements
  publics = 41 % de leurs ressources, « un peu moins de 8 Md€ » [officiel R5].
- La CNAVPL compte 10 sections professionnelles, et il existe en plus la CNBF (avocats). Les effectifs et
  masses 2024 par caisse sont dans `02` §2.1 [officiel S3].
- Poids dans les pensions (Cour, fév. 2025) : régime général + salariés agricoles 42 %, fonctionnaires de
  l'État 16 %, CNRACL 7 % ; « plus d'un quart » pour les complémentaires [officiel R5].
- Les régimes que l'État équilibre (FPE et régimes spéciaux) représentent « près d'un quart » des dépenses
  du système [officiel R3].

### 1.2 Tableau des principaux régimes

Masses 2024 : `02` §2.1 (DREES EACR) [officiel/calcul]. Les ratios démographiques suivent **trois
définitions différentes**, d'où trois colonnes séparées.

| Régime | Masse totale 2024 (Md€) | Cotisants | Retraités DD | Ratio cotisants/retraités DD (Cour 2026) | Ratio « corrigé »* (Jaune 2026, 2024) | Ratio EQCC (IPP via COR, 2020) | Financement dominant |
|---|---|---|---|---|---|---|---|
| CNAV (y c. ex-SSI base) | 160,4 | ≈ 22 M [calcul : 1,5 × 14,7 M] | 14,74 M | **1,5** | 1,4 | 2,25 | ≈ 2/3 cotisations ; ITAF (compensation des allègements) ; FSV et CNAF pour la solidarité (CNAF → CNAV **10,7 Md€** en 2025) ; depuis 2025, contribution de l'État pour les régimes spéciaux fermés [officiel R1, R3] |
| Agirc-Arrco | 89,4 | n.d. | 12,80 M | — | 1,4 | — | Cotisations ; ITAF depuis 2019 (fraction de TVA compensant les allègements employeurs) [officiel R3] |
| FPE civils + militaires (SRE, CAS Pensions) | 62,6 (52,1 + 10,5) ; **65,1 Md€ de prestations 2025** y c. invalidité [R1] | **1,9 M** (fin 2025) | **2,0 M** (1,64 M civils + 0,38 M militaires) | **0,94** (2025) ; ≈ 0,9 civils, 0,7 militaires avec réversion à 1/2 | 0,9 | **1,29** (vs 2,05 tous régimes) | Cotisations salariales + **contribution employeur d'équilibre** (55 Md€ en 2025, tous employeurs) ; les cotisations salariales font « un peu moins d'un quart » [officiel R1, R3] |
| — dont La Poste / Orange | n.d. | — | — | **0,17** (2026) | — | — | Statuts changés en 1991, 1997 et 2010 ; soultes de 5,7 et 2 Md€ comptées comme recettes publiques l'année du versement [officiel R1, R3] |
| CNRACL (territoriaux, hospitaliers) | 27,7 | **2,2 M** (fin 2023) | 1,39 M (DREES) ; 1,6 M (Jaune, y c. réversion ?) | — | **1,41** (2024) → 1,3 (2030) → 0,9 (2070) | — | Cotisations ≈ 90 % ; **déficit de 2,5 Md€ en 2023** ; aucune réserve depuis 2020, dette reprise par la Cades [officiel R3, R5, R9] |
| MSA salariés | 7,2 | n.d. | 1,68 M | — | — | — | ≈ 30 % de transferts de compensation [officiel R3] |
| MSA exploitants | 6,6 + 1,1 | n.d. | 1,02 M | — | — | — | « Principalement » compensation démographique et ITAF [officiel R3] |
| Régimes spéciaux (SNCF, RATP, IEG, mines, marins, BdF…) | ≈ 18 (somme 02) | 0,435 M (2023) | 0,999 M (2023) | — | — | — | Subvention de l'État 75–80 % (marins, ouvriers d'État) ; apport Cnav 60 % (SNCF, RATP) à 80 % (mines) [officiel R3 via 02] |
| CNAVPL, CNBF, SSI-RCI, Ircantec | voir 02 | n.d. | voir 02 | — | — | — | Cotisations ; réserves importantes (§3.4) |

\* Ratio « corrigé » = cotisants / (retraités DD + ½ réversataires) (R9). Le ratio EQCC (équivalent carrière
complète) pondère par la durée de cotisation (R3, note 83). **Ne pas mélanger ces colonnes.**

### 1.3 Comment l'argent circule (financement 2025, COR, en Md€)
Détail dans `02` §2.2 : cotisations 277,0 ; contribution d'équilibre de l'État employeur 49,3 ; subventions
d'équilibre aux régimes spéciaux 7,7 ; ITAF 64,7 (dont CSG 21,9) ; transferts externes 16,5 (CNAF 11,2,
Unédic 3,9) ; total 422,2 [officiel R3].

**Compensation démographique inter-régimes** [officiel R4] :
- En 2022 : **3,4 Md€** au premier étage (entre régimes de salariés) et **2,8 Md€** au second (salariés
  vers non-salariés). Le total net est de **6 Md€**, avec 9 régimes bénéficiaires et 8 contributeurs.
  Projection COR : 7 Md€ constants en 2035.
- La FPE n'a reçu que **0,5 Md€** (2021). Avec sa démographie réelle, elle aurait reçu **≈ 11 Md€**
  (+10,4 Md€). Dans le scénario « complet » de la Cour, les transferts atteindraient **15 Md€** et la Cnav
  paierait 11 Md€ au lieu de 1,6 Md€ [officiel R4, R3].
- Avis de la Cour : dispositif « à supprimer, une solidarité à repenser » [officiel R4].

**Rapprochement des chiffres de « contribution de l'État »** (périmètres différents, à ne pas additionner) :

| Montant | Année | Périmètre | Source |
|---|---|---|---|
| 45 Md€ | 2023 | Contribution de l'État à ses fonctionnaires civils et militaires | R5 [officiel] |
| 50,4 Md€ (39,6 civils + 10,8 militaires) | 2023 | Contribution employeur au programme 741, État **et opérateurs** | R2 [officiel] |
| 48,2 Md€ | 2024 | « Contribution d'équilibre », rapport AN | via recherche, non lu [officiel] |
| 49,3 Md€ | 2025 | « Contribution d'équilibre de l'État employeur » dans le tableau des ressources du COR | R3 [officiel] |
| 55 Md€ | 2025 | Contributions employeurs au CAS, **tous employeurs** (ministères, opérateurs, La Poste et Orange) | R1 [officiel] |
| 7,7 Md€ / 6,0 Md€ | 2025 / PLF 2026 | Subventions aux régimes spéciaux : périmètre COR (y c. Cnav-intégration) / mission budgétaire RSR | R3 / S15 (02) |

### 1.4 Polypensionnés et liquidation
- **≈ 1/4** des retraités de droit direct sont polypensionnés (fin 2022 et fin 2023, régimes de base,
  DREES éd. 2024–2025, via recherche) [officiel]. L'édition 2016 titrait « un retraité sur trois » (2014).
  La baisse s'explique **probablement** par la LURA et l'intégration du RSI dans la Cnav : on compte
  désormais une seule pension [hypothèse].
- Le chiffre « 1/3 » de l'étude d'impact est **un autre concept** : chaque assuré est affilié **en moyenne à
  3 régimes** (base ou complémentaire) et **1/3 l'est à 4 régimes ou plus**. 90 % des retraités de la SSI sont
  polypensionnés [officiel R6].
- **Liquidation unique (LURA)** : depuis le **1er juillet 2017**, une seule pension de base est calculée pour
  les régimes alignés (Cnav, MSA salariés, SSI). Le calcul se fait sur une carrière unifiée, avec un
  plafond global. La LURA **ne couvre ni** les carrières privé/fonctionnaire **ni** privé/libéral [officiel R6].
  Correction de la commande : la « liquidation unique » ne date pas de 2023.
- **Recouvrement** : l'Urssaf collecte pour la Cnav. Le transfert du recouvrement Agirc-Arrco aux Urssaf,
  décidé par la LFSS 2020 et reporté à 2023, a été **abandonné** dans la LFSS 2024 [officiel R15]. La FPE
  prélève à la source sur la paie de l'État ; la CNRACL est gérée par la CDC.

---

## 2. Différences de règles qui changent la redistribution

### 2.1 Tableau des règles

| Paramètre | Privé (Cnav + Agirc-Arrco) | Fonctionnaires (SRE / CNRACL) | Effet redistributif | Source |
|---|---|---|---|---|
| Salaire de référence | 25 meilleures années, plafonnées au PASS, revalorisées sur les prix (base) ; points sur **toute** la carrière (complémentaire) | **Traitement indiciaire détenu depuis 6 mois**, sans plafond, **hors primes** (sauf RAFP : 10 % sur les primes dans la limite de 20 % du TIB) | Favorise les carrières ascendantes et les faibles taux de primes ; pénalise les forts taux de primes | R1 [officiel] ; `03` A1-A3 |
| Primes | Intégrées à l'assiette | Exclues ; **22 % de la rémunération des civils**, 36 % des militaires (2023) ; 24 % selon le RAEFP 2024 | Fait baisser le taux de remplacement des agents à forte prime (cas type A+ : 39,9 % à l'AOD, contre 62,3 % pour un A à faible prime) | R1, R2 ; `03` A7 |
| Taux de cotisation salarié | **11,31 %** sous le PASS | **11,10 %** sur le TIB depuis 2020 ; l'aligner rapporterait **+140 M€** | Écart faible | R1 [officiel] |
| Taux employeur | **16,67 %** sous le PASS en 2026 (16,46 % en 2023) ; total salarié + employeur ≈ **27,77 %** (2023) | FPE civils : **74,28 %** (2014–2024), **78,28 %** (2025), **82,28 %** (2026). Militaires : **126,07 %**. CNRACL : 31,65 % (2024), **34,65 %** (2025), **37,65 %** (2026), **43,65 % dès 2028**. Contractuels : ≈ 15 % (14,77 % en 2024) | Le taux FPE est un **taux d'équilibre**, pas un taux de « générosité » (§4) | R1, R3, R9 [officiel] |
| Âge (sédentaires) | Mêmes AOD et durées depuis 2003 | Idem pour les sédentaires (≈ 63,5 ans en 2025) | — | R1 |
| Catégories actives / super-actives | Carrières longues ; C2P | Départ **5 ans** plus tôt (actifs) ; 12 % (actifs, 61,9 ans en moyenne) et 7 % (super-actifs, 58,3 ans) des départs FPE 2025 ; bonification du cinquième (≤ 5 annuités) ; militaires : 17 à 27 ans de services | Surcoût estimé à **850 M€ en 2025** ; dépense de départs anticipés propres à certaines professions : 3,9 Md€ | R1 [officiel] ; R12 pour les âges moyens |
| Réversion | Cnav **54 %**, âge ≥ 55 ans, **sous conditions de ressources** ; Agirc-Arrco **60 %**, sans condition de ressources | **50 %**, **sans condition d'âge ni de ressources**, suspendue en cas de remise en couple ; 480 000 bénéficiaires FPE | Convergence « souhaitable » mais « très complexe » selon la Cour | R1 [officiel] ; `03` A5 |
| Minimum de pension | MiCo **756,29 €** / majoré 903,93 € (2026), **base seulement**, condition de pension tous régimes ≤ 1 410,89 €, indexé sur le SMIC depuis 2023 | **Minimum garanti 1 366,35 €** (2026), couvre la pension intégrée, **sans** condition tous régimes appliquée, indexé sur les prix, proratisation plus favorable | Minima = **0,7 %** de la pension FPE civile contre **5,5 %** à la Cnav (2020) ; nouveaux retraités au minimum : < 4 % (FPE) contre 18 % (RG) en 2022 | R1 [officiel] |
| Droits familiaux | MDA, AVPF, majoration de 10 % financées par la **CNAF** (10,7 Md€ en 2025) | Majorations pour enfants et bonifications financées **par le régime lui-même** (1,7 Md€) | Charge de solidarité « cachée » dans le taux FPE | R1 [officiel] |
| Plafond (PASS) | Base plafonnée à 50 % du PASS ; Agirc-Arrco jusqu'à 8 PASS ; cotisation déplafonnée sans droits | Pas de plafond sur le TIB | Les hauts salaires du privé ont un taux de remplacement plus bas | `03` A1-A2 |
| Invalidité | Branche maladie avant l'AOD | Pensions d'invalidité **dans** le régime (0,4 Md€ avant l'AOD en 2025) | Périmètre plus large du régime FPE | R1 |

**Effet global, à salaire brut égal (primes comprises).** Avec les règles du privé, la pension des
fonctionnaires **sédentaires** nés en 1958 serait **+1,5 %** plus élevée en moyenne (DREES, dossier
n° 103, 2022) [officiel, cité par R1, R2, R3]. La Cour conclut que la pension serait « guère différente »
[officiel R1].

**Taux de remplacement** (cas types COR, génération 1964) : voir `03` A7. Le fonctionnaire B est à 58,3 % à
l'AOD, le non-cadre privé à 75,2 %. Pour la génération 2000, l'écart est d'environ 13 points : ≈ 56 %
contre > 66,6 % [officiel R3 via 03].

### 2.2 Solidarité (droits non contributifs)
- Les dispositifs explicites de solidarité représentent **≈ 20 %** des droits propres en 2016 (**16 % à
  23 %** selon les conventions ; DREES ER 1116 : 16 %). Détail : départs anticipés 6,0 %, droits familiaux
  5,6 %, minima 3,2 %, accidents de carrière 2,9 % [officiel R6].
- Leur part est plus forte dans les régimes de fonctionnaires, à cause des catégories actives [officiel R6].
  L'iFRAP cite la DREES : **24,8 %** des droits directs en FP contre 21,5 % dans le privé (définition large,
  2021), soit **11,7 Md€** en FP [estimation R12].
- Projet universel : solidarité ≈ **1/4** des pensions, **22,8 %** en 2050 (contre 22,5 % sans réforme)
  [officiel R6].
- **Asymétrie de financement** : au régime général, une partie de la solidarité est financée **hors du
  régime** (FSV, CNAF, ITAF). En FPE, elle est noyée dans la contribution employeur [officiel R1, R2, R3].

### 2.3 Régimes spéciaux fermés
- **SNCF** fermée aux nouveaux embauchés depuis le 1/1/2020. **RATP, IEG, Banque de France, CRPCEN, CESE**
  fermés depuis le **1/9/2023** (LFRSS 2023). Les nouveaux entrants relèvent du RG et de l'Agirc-Arrco
  [officiel, Cour 2025 via `03` A4].
- Transition : les droits acquis sont maintenus et les régimes s'éteignent sur ≈ 60 ans. Depuis 2025, la
  **Cnav reprend financièrement** les déficits des régimes fermés, « en principe compensés par l'État »
  [officiel R3, R5].
- Conséquence : le solde de ces régimes ne dit rien de leur coût. Leur besoin apparaît dans la subvention
  de l'État (7,7 Md€ au sens COR) [officiel R3].

---

## 3. Coûts intrinsèques : gestion, recouvrement, doublons, réserves

### 3.1 Frais de gestion par régime

| Régime | Coût de gestion | Année | % des prestations | Source |
|---|---|---|---|---|
| FPE (PCMR / SRE) | **96 M€** (sous-estimé de ≈ 20 %, fonctions DGFiP non refacturées) | 2021 | ≈ **0,15 %** [calcul : 96 M€ / 62,6 Md€, masse 2024]. La Cour écrit « 0,15 centimes pour 100 € » et **21,26 € par ressortissant** (2024). Il s'agit très probablement de 0,15 **€** pour 100 €, soit 0,15 % : coquille probable | R10 [officiel] ; R1 note 160 |
| CNRACL | **122 M€** | 2021 | ≈ 0,44 % [calcul] ; **deux fois** le coût par euro versé du PCMR, à fonctionnement similaire | R10 [officiel] |
| Ircantec | **102 M€** | 2021 | ≈ 2,4 % [calcul] | R10 |
| RAFP | **33 M€** | 2021 | non pertinent (régime jeune, en capitalisation) | R10 |
| Régime général (Cnav) | **≈ 1,09 Md€** (gonflé par les missions inter-régimes de la Cnav) | 2021 | ≈ 0,68 % [calcul] | R10 |
| Agirc-Arrco | **≈ 1,28 Md€** | 2021 | ≈ 1,43 % [calcul] | R10 |
| **Somme des 6** | **≈ 2,72 Md€** | 2021 | ≈ **0,79 %** de ≈ 345 Md€ [calcul] | R10 |
| Ratios anciens (iFRAP, 2016) | Ircantec 3,93 % ; Arrco 3,11 % ; Agirc 2,50 % ; MSA 2,14 % ; Cnav 1,17 % (hors recouvrement Acoss) | 2016 | — | R14 [estimation] |
| Système entier | **5,87 Md€** = **1,84 %** des prestations (charges de gestion courante) | 2015 | 1,84 % | iFRAP SC 183 via R14 [estimation] |
| Système entier | **4,5 à 6 Md€/an** (étude Accenture 2013) ; « 1,6–2 % des prestations, contre ≈ 1,2 % en moyenne européenne » (iFRAP) | 2013 | — | R6 (note 1, p. 73) [estimation] ; iFRAP |

Les pourcentages [calcul] rapportent des coûts **2021** à des masses **2024**. Ils sont donc sous-estimés
d'environ 10–15 %.

Mises en garde :
- L'IGF/IGAS rattache les écarts de coût **à l'organisation de chaque caisse** (masse salariale par agent,
  informatique, immobilier), **pas seulement** au nombre de régimes [officiel R10].
- L'étude d'impact 2020 reconnaît que les surcoûts de la multiplicité sont « probablement importants » mais
  « difficiles à évaluer précisément ». Elle ne contient **aucun chiffrage d'économie de gestion** [officiel R6].
- La Cour (2014) recommandait de réduire d'au moins 25 % les coûts de gestion de l'Agirc-Arrco. Elle
  pointait aussi ≈ 4 Md€ de réserves de gestion et d'action sociale injustifiées (fin 2018) [officiel R13].
- Recouvrement Urssaf : ≈ 0,26–0,27 € pour 100 € recouvrés (chiffres 2010-2013 et 2019, non mis à jour)
  [officiel ancien, via recherche].

### 3.2 Doublons liés à la polypension
Il n'existe **pas de chiffrage** du surcoût de gestion propre aux polypensionnés. Les effets connus portent
sur les **montants** : écrêtements et proratisations différents selon l'ordre des régimes. La LURA traite
les régimes alignés seulement (§1.4) [officiel R6].

### 3.3 Réserves et propriétaires (fin 2025, valeur de marché)

| Détenteur | Montant | Mois de prestations | Propriété / usage | Source |
|---|---|---|---|---|
| Agirc-Arrco | **92,1 Md€** de réserves techniques (86,5 Md€ fin 2024) ; **113,6 Md€** avec le fonds de roulement | ≈ 11 (14 avec FdR) | Régime paritaire de droit privé ; règle de pilotage ≥ 6 mois | R3 [officiel] |
| CNAVPL (10 sections) | 39 Md€ | ≈ 71 | Sections professionnelles | R3 |
| SSI complémentaire (RCI) | 23,4 Md€ | ≈ 107 | Régime des indépendants | R3 |
| Ircantec | 19,2 Md€ | ≈ 50 | — | R3 |
| Banque de France | 13,4 Md€ | ≈ 277 | Régime fermé, entièrement provisionné | R3 |
| **Total des régimes en répartition** | **223,9 Md€** (7,5 % du PIB), dont 91 % aux complémentaires | — | — | R3 |
| FRR | **20,7 Md€** ; verse 1,45 Md€/an à la Cades jusqu'en 2033 | — | État (établissement public) | R3 |
| Dette retraite portée par la Cades | 29,3 Md€ → **situation nette 215,4 Md€** (7,2 % du PIB) | — | — | R3 |
| RAFP (capitalisation, hors total ci-dessus) | **> 57 Md€** d'actifs (août 2026) | — | ERAFP, établissement public | R16 [officiel] |
| Cnav, CNRACL, FPE | **0** (dettes reprises par la Cades ; le « solde cumulé » du CAS, 2,1 Md€, est une convention) | — | — | R3 |

Dans le projet de 2020, le fonds de réserve universel était doté du FRR (≈ 35 Md€ à l'époque). Il
**n'absorbait pas** les réserves des régimes : celles-ci restaient « destinées à être utilisées pour la
profession qui les a accumulées », pour financer la transition, des points supplémentaires, un taux
d'appel < 1 ou l'action sociale [officiel R6, R8].

---

## 4. La contribution de l'État à la FPE : déficit ou convention comptable ?

### 4.1 Ce qui est établi
- Le CAS Pensions est **équilibré par construction**. La contribution employeur est la variable
  d'ajustement (art. 21 LOLF, LFI 2006) [officiel R1, R3].
- C'est un **versement interne aux APU**, **neutre pour le solde public** [officiel R1, R2, R5]. La Cour
  (2025) : « ces différents modes de présentation des soldes sont sans incidence sur la charge qui, au
  final, pèse sur les finances publiques » [officiel R5].
- Le taux élevé **ne vient pas d'une générosité** du régime (+1,5 % seulement, DREES 2022). Il vient d'une
  **démographie dégradée** : contractuels (18 % → 26 % des effectifs, 40 % de la baisse du ratio
  2015-2025), La Poste et Orange, décentralisation. S'y ajoutent une **assiette étroite** (primes exclues),
  la modération du point d'indice et des **dépenses de solidarité et d'invalidité internalisées**
  [officiel R1, R3].
- Effet pervers relevé par la Cour : environ 80 % pour un titulaire contre ≈ 15 % pour un contractuel, ce
  qui **pousse à recruter des contractuels**. Sur 2013–2025, **9,1 Md€** de pensions civiles ont été
  financés par des crédits militaires, faute de révision des taux [officiel R1].

### 4.2 Les décompositions concurrentes (à afficher côte à côte)

| Auteur | Année des données | Part « cotisation employeur normale » | Part « solidarité + démographie + équilibre » | Taux employeur implicite « normal » | Tag |
|---|---|---|---|---|---|
| **Cour des comptes, sept. 2026** (R1) | 2025 | Dépenses de retraite **stricto sensu : 37,1 Md€** (31,4 civils + 5,7 militaires), à équilibrer par l'employeur après cotisations salariales | **28,1 Md€** : déséquilibre démographique **22,1**, départs anticipés 3,9, majorations pour enfants 1,7, invalidité avant l'AOD 0,4 | **44,1 %** civils ; **51,2 %** militaires (contre 78,28 % et 126,07 % affichés) | [officiel] |
| **CAE, Focus 121** (R2) | 2023 | Cotisations employeur imputées : **21,5 Md€** (18,5 civils + 3,0 militaires) au taux IPP de 34,7 % | Transfert du budget général : **28,9 Md€** (21,1 civils + 7,8 militaires) | 34,7 % (borne haute selon le CAE) ; 25,44 % en variante d'assiette « privé » | [estimation] |
| **IPP** (via R2, R3) | 2020 | — | Démographie + solidarité : **25,8 Md€** (1,1 % du PIB) | **34,7 %** (droits hors invalidité et départs anticipés) | [estimation] |
| **De Courson** (via R1) | — | — | Dispositifs non contributifs au sens large : 26 Md€ | 41,8 % | [estimation] |
| **iFRAP** (R12) | 2021 / 2026 | — | « Déficit » de **26,3 Md€** (2021, 46 % de la dépense du CAS) ; **≈ 15 Md€** « après neutralisation des différences de périmètre » (2026) | Comparaison avec 16,67 % | [estimation] |
| Référence « taux privé » (HCP 2022, via R2) | 2022 | — | — | 16,5 % employeur | [estimation] |

**Correction importante.** Dans la commande et dans `02-pensions-donnees.md` (l. 195-198), les **21,5 Md€**
du CAE sont présentés comme le « besoin d'équilibre réel ». C'est **l'inverse** : 21,5 Md€ est la **part
« cotisation normale »** de l'État employeur. Les **28,9 Md€** sont la part solidarité, démographie et
équilibre. Le CAE en tire une **baisse de 28,9 Md€ (1 pt de PIB) de la dépense publique affichée** par
consolidation, sans aucun effet sur le solde [estimation R2]. À corriger dans `02`.

### 4.3 Conventions du COR et lecture du déficit
- Le COR raisonne en **« convention conforme à la législation »**, équivalente à l'**EPR** (équilibre
  permanent des régimes) : l'État équilibre chaque année la FPE et les régimes spéciaux. Ces régimes sont
  donc **à l'équilibre par construction**, et le solde du système (−5,1 Md€ en 2025) ne contient **aucune
  information** sur eux [officiel R3].
- **EEC** (effort de l'État constant) : la part de la contribution de l'État dans le PIB reste figée
  (1,9 % du PIB en 2025, au lieu de baisser à 1,1 % en 2070). Les soldes sont alors « significativement
  améliorés » [officiel R3].
- **TCC** (taux de cotisation constant) : les taux implicites de l'État restent figés à leur dernier niveau.
  L'étude d'impact 2020 retenait **la moyenne EPR/EEC** [officiel R6].
- Lecture pour le simulateur : le **« déficit des retraites » n'a pas de valeur unique**. On peut afficher :
  - le solde COR légal (−5,1 Md€) ;
  - le solde « hors contribution d'équilibre », qui ajoute la part non contributive selon la décomposition
    choisie (22,1 à 28,9 Md€ ; ≈ 15 Md€ selon l'iFRAP).

  Dans **tous** les cas, le **déficit public (APU) est inchangé**.

---

## 5. Fusionner : le projet 2019-2020 et les étapes partielles

### 5.1 Le système universel par points (2019-2020)
- **Principe** : un euro cotisé donne les mêmes droits ; comptes en points ; caisse nationale (CNRU) ;
  remplacement des 42 régimes [officiel R6, R8].
- **Cotisations** : **28,12 %** jusqu'à 3 PASS (11,25 % salarié / 16,87 % employeur, répartition 40/60) ;
  **2,81 %** déplafonnés au-delà, sans droits. Pour les indépendants : 28,12 % jusqu'à 1 PASS, puis 12,94 %
  de 1 à 3 PASS. **Primes des fonctionnaires dans l'assiette dès 2025**, avec une prise en charge
  transitoire par l'employeur (taux salarial sur les primes à 5 % au départ) [officiel R6].
- **Calendrier** :
  - génération **2004** dans le système dès **2022** ;
  - génération **1975** à partir de **2025**, avec les droits acquis avant 2025 conservés à 100 % ;
  - fonctionnaires et agents statutaires à moins de 17 ans de la retraite (nés avant 1975, 1980 ou 1985
    selon l'âge de départ) **non concernés** ;
  - derniers départs aux anciennes règles en **2042** ;
  - convergence des taux et assiettes en 15 ans (régime permanent en **2040**) ;
  - extinction des droits des anciens régimes « à partir de 2037 » [officiel R6].
- **Finances** : contribution globale de l'État **maintenue en 2025**, puis évolutive. Mesure
  conventionnelle de retour à l'équilibre en 2027, renvoyée à la « conférence de financement ». **Aucun
  chiffrage d'économies de gestion** [officiel R6].
- **Gagnants / perdants** (étude d'impact, Cnav-PRISME) [officiel R6] :
  - génération 1980, pension moyenne par quartile : **Q1 +29 %**, Q2 +5 %, Q3 et Q4 ≈ +1 % (l'âge de départ
    recule d'environ 6 mois) ;
  - génération 1990 : **6 assurés sur 10** gagnent au moins 5 %, **1 sur 6** perd au moins 5 %.

  Pour les fonctionnaires, le résultat dépend du **taux de primes** et de la **pente de fin de carrière**.
  Les enseignants (peu de primes) étaient perdants sans compensation, d'où une « revalorisation progressive
  et significative » promise, sans montant chiffré dans le texte lu [officiel R6].
- **Avis du Conseil d'État (24 janv. 2020)** [officiel R7] :
  - le texte **ne crée pas un « régime universel »**, défini comme une population unique, des règles
    uniformes et une caisse unique ;
  - il crée un « système » contenant **cinq régimes** : général, fonctionnaires-magistrats-militaires,
    salariés agricoles, non-salariés agricoles, marins ; les navigants aériens gardent un complémentaire ;
  - il comporte des règles dérogatoires et **plusieurs caisses distinctes** ;
  - les projections financières restent « **lacunaires** » ;
  - **29 ordonnances**, ce qui fragilise la sécurité juridique ;
  - le contentieux des fonctionnaires est transféré au juge judiciaire, sans obstacle constitutionnel.
- **Sort** : examen parlementaire **suspendu le 16 mars 2020** (Covid), jamais repris. La réforme de 2023 est
  paramétrique (AOD 64 ans, aujourd'hui suspendue) [officiel ; source : recherche OFCE et Public Sénat].

### 5.2 Ce que changerait une fusion

| Catégorie | Poste | Montant | Effet sur le solde APU | Source |
|---|---|---|---|---|
| **Disparaît, mais c'était à somme nulle** | Compensation démographique inter-régimes | 6 Md€ (2022), 7 Md€ en 2035 | 0 (transferts internes) | R4 [officiel] |
| | Contribution d'équilibre FPE comme flux interne (budget général → CAS) | 49,3 Md€ (2025) ; part non « normale » 28,1 à 28,9 Md€ | 0 ; la dépense publique affichée **baisse** de 28,9 Md€ par consolidation (CAE) | R2, R1, R3 |
| | Reprise des régimes spéciaux fermés par la Cnav, puis compensation par l'État | inclus dans 7,7 Md€ | 0 | R3 |
| **Ne fait que bouger** | Démographie FPE (fonctionnaires partis, contractuels, La Poste/Orange) | **22,1 Md€** (2025) | 0 : la charge passe du « taux employeur » au budget général ou aux cotisants communs | R1 |
| | Subventions aux régimes spéciaux | 7,7 Md€ | 0 : charge de l'État | R3 |
| | Solidarité (≈ 16–23 % des droits) | — | 0 si le financement reste à l'impôt | R6 |
| | Réserves des régimes (Agirc-Arrco, CNAVPL, RCI…) | 224 Md€ | 0 : propriété professionnelle, non mutualisée en 2020 | R3, R6 |
| **Change vraiment le coût (signe incertain)** | Salaire de référence (25 ans contre 6 mois) et primes dans l'assiette | −21 % à +5 % sur la pension FP selon le paramétrage (§5.3) | ± quelques Md€ à long terme | R1, R11 |
| | Réversion harmonisée (FP 50 % sans condition contre RG 54 % sous conditions et AA 60 %) | Pas de chiffrage trouvé | ? | R1 |
| | Minima (minimum garanti contre MiCo) | Minima = 0,7 % de la pension FPE civile | faible | R1 |
| | Catégories actives fermées | **jusqu'à 0,9 Md€** (2035) | + | R1 |
| | Taux salarial FP aligné | **+0,14 Md€/an** | + | R1 |
| | Frais de gestion (caisse unique) | Borne haute ≈ 2,5 Md€/an [calcul], **moins les coûts informatiques de transition (inconnus)** | + à long terme, − pendant la transition | R10, R14 |

### 5.3 « Aligner le calcul des fonctionnaires sur le privé » : chiffrages et conflit

| Source | Hypothèse | Effet sur la pension FP | Effet budgétaire | Tag |
|---|---|---|---|---|
| DREES 2022 (via R1, R2, R3) | Règles du privé, **à salaire brut égal y c. primes**, sédentaires, génération 1958 | **+1,5 %** (plus favorable à l'agent) | Léger **coût** | [officiel] |
| Cour, sept. 2026 (R1) | 25 meilleurs traitements **indiciaires** revalorisés sur les prix, fins de carrière 2015–2023 | **+5 %** sur le salaire de référence (point gelé ou peu dynamique) | Coût. Si le point évolue comme les salaires (hypothèse COR fin des années 2030) : **≈ −30 %** sur le salaire de référence, donc économie. « Effets financiers très incertains » | [officiel] |
| iFRAP 2018 (R11) | Règles du privé, **hors primes**, carrières complètes, hors actifs | **−21 %** (95 % de perdants) ; **−7 %** avec primes (66 % de perdants) ; −17 % sur cas types | Économie montant en charge : FPE **0,3 Md€ (2025) → 1 Md€ (2030)** ; 3 FP : 0,6 Md€ (2025) → **2–3 Md€ (2030)** ; régime permanent ≈ 6 Md€ (FPE, −21 %) | [estimation] |

**Conclusion.** Il n'y a pas de chiffrage officiel en Md€. Le signe dépend de **deux paramètres** : les
primes entrent-elles dans l'assiette, et comment évolue le point d'indice ? L'iFRAP ne doit **pas** être
présenté comme *le* chiffrage. C'est une borne haute d'économie, hors primes.

### 5.4 Étapes partielles possibles (sans fusion des caisses)
1. **Clarifier le CAS Pensions** : décomposer la contribution (taux d'équilibre 44,1 % / 51,2 %), financer
   la démographie par une mission budgétaire dédiée, les majorations pour enfants par l'impôt et les départs
   anticipés par les employeurs concernés, à partir de **2029**. La Cour estime qu'une **caisse FPE n'est pas
   nécessaire** (option défendue par la DSS et Ch. de Courson) [officiel R1].
2. **Aligner le taux salarial** FP sur le privé dès 2027 : +140 M€ [officiel R1].
3. **Réexaminer les catégories actives** métier par métier [officiel R1].
4. **Harmoniser réversion, minima et droits familiaux** entre régimes : recommandé, non chiffré [officiel R1].
5. **Compensation démographique** : la supprimer ou la refondre ; l'option « complète » transférerait
   ≈ 10 Md€ vers l'État [officiel R4].
6. **Recouvrement unique** : abandonné pour l'Agirc-Arrco en 2023-2024 [officiel R15].
7. **Liquidation unique** étendue au-delà des régimes alignés : non engagée [officiel R6].

---

## 6. Propositions pour le simulateur

### 6.1 Encadré « Qu'est-ce qui change si on fusionne ? »
Reprendre le tableau §5.2 tel quel, en trois couleurs : **gris** (somme nulle), **bleu** (déplacé),
**orange** (change le coût, signe et montant incertains). Message clé : « *La fusion supprime environ 6 Md€
de transferts croisés. Elle transforme en subvention explicite 22 à 29 Md€ que l'État paie aujourd'hui sous
forme de "cotisation employeur" (chiffres 2023-2025). Elle ne réduit pas le déficit public par elle-même.* »

### 6.2 Leviers

**L0 — Convention de lecture de la contribution de l'État** (sans effet sur le solde APU)
- Paramètre `convention` ∈ {`COR_legal` (0), `IPP_2020` (25,8), `Cour_2026` (28,1, données 2025),
  `CAE_2023` (28,9), `iFRAP_2026` (15)} en Md€. **Ces valeurs portent sur des années (2020 à 2025) et des
  périmètres différents.**
- Sortie principale, neutre : `part_contribution_État_non_assimilable_à_une_cotisation_employeur =
  valeur[convention]`. On l'affiche à côté du solde COR (−5,1 Md€ en 2025), **sans les additionner**.
  - Raison : soustraire cette part au solde COR reviendrait à retirer à la FPE son financement de type
    impôt, tout en le laissant à la Cnav (ITAF 64,7 Md€, FSV, CNAF 10,7 Md€).
  - Le CAE prévient que ce type de choix de tuyauterie fabrique un déficit dans le sous-ensemble isolé.
- Le libellé « déficit » est réservé à l'option `iFRAP_2026` et affiché comme « selon l'iFRAP ».
- Effet sur `dépense_publique_affichée` : −28,9 Md€ si `CAE_2023` (consolidation) ; 0 sinon.
  `solde_APU` : 0.

**L1 — Aligner le calcul des fonctionnaires sur le privé** (nouveaux liquidants à partir de `t0`)
- Paramètres :
  - `primes_dans_assiette` ∈ {oui, non} ;
  - `δ` = effet sur la pension FP d'un nouveau liquidant : par défaut **+0,015** si primes = oui
    (DREES/Cour) ; **−0,21** si non (iFRAP ; −0,07 en variante iFRAP avec primes) ;
  - `t0` (défaut 2028) ;
  - `montee_en_charge` ∈ {immédiate, prorata de la carrière après `t0` sur 40 ans}.
- Rendement (une économie est positive) :
  `rendement(t) ≈ −δ × N_liq × P_moy × 12 × Σ_{k=t0..t} φ(k)`, plafonné au stock.
  Δdépense = −rendement : δ > 0 signifie des pensions plus hautes, donc un coût.
  - `N_liq` FPE civils ≈ **45 800/an** [calcul : 5 500 départs = 12 %, chiffres de R1 cités par R12] ;
  - `P_moy` = 2 341,8 €/mois (FPE civils, stock 2024, `02`) ;
  - `φ` = 1 (immédiat) ou (k − t0 + 1)/40 (prorata).
  - Contrôle : δ = −0,21 et φ = 1 donnent **≈ 0,27 Md€ par cohorte**. C'est le même ordre de grandeur que
    les 0,3 Md€ (2025) de l'iFRAP pour la première année. Six cohortes cumulées donnent ≈ 1,6 Md€ en 2030,
    contre 1 Md€ chez l'iFRAP [calcul].
  - Étendre à la CNRACL avec `N_liq` et `P_moy` CNRACL (1 470 €/mois) : `N_liq` CNRACL **non trouvé**.
- Recettes : si les primes entrent dans l'assiette, les cotisations salariales augmentent. Assiette de
  primes FPE civils ≈ **15 Md€** [calcul : TIB ≈ 39,6/0,7428 = 53,3 Md€ en 2023 ; primes = 22 % de la
  rémunération]. Le côté employeur est **neutre APU**. En 2020, une compensation salariale était prévue.
- Horizon : effet de 0 à quelques centaines de M€ à 5 ans ; montée sur 20–40 ans. **Signe incertain** :
  afficher une plage.
- **Règle persona (« fonctionnaire »)** : calculer les deux pensions et afficher l'écart.
  - Pension privé = `Cnav(SAM_25 de min(S, PASS))` + `AgircArrco(points sur S)`, avec
    S = TIB × (1 + p × [primes_dans_assiette]) et les formules de `03` A1-A2.
  - Pension FP = `0,75 × TIB_6mois × min(1, D/D_req) × (1 ± décote/surcote)` + RAFP.
  - RAFP annuelle = `Σ_années [0,10 × min(p, 0,2) × TIB_année / VA] × VS`, avec VA = 1,45960 € et
    VS = 0,05671 € (2026, `03` A3). Sur 40 ans, cela fait ≈ 3 % du TIB [calcul].
  - Paramètres persona : `p` (taux de primes : 0,15 enseignant, 0,30 B, 0,44 A+ ; cas types COR) ; profil de
    carrière (pente de fin de carrière) ; scénario du point d'indice.

**L2 — Réexaminer ou fermer les catégories actives** (FPE)
- Paramètre `part_fermée` ∈ [0, 1].
- Rendement net = `part_fermée × [économie brute − surcroît de masse salariale]`. Économie brute :
  **0,9 Md€ (2035)**, **0,7 Md€ (2045)** (euros 2025). Masse salariale en plus : 0,3 Md€ (2035), 0,1 Md€
  (2040). Cotisations : + quelques dizaines de M€ [officiel R1].
- Montée en charge linéaire de 0 (année 1) au pic de 2035.
- Persona « policier / surveillant » : départ +5 ans (super-actif) ou +2 ans (actif) ; perte de la
  bonification du cinquième.

**L3 — Caisse unique / mutualisation de la gestion**
- Paramètres :
  - `taux_gestion_cible` (défaut 1,2 % ; plage 0,8–1,6 %) ;
  - `taux_gestion_actuel` (défaut 1,84 %, iFRAP 2015 ; **alternative** 0,79 % sur les 6 caisses IGF/IGAS) ;
  - `coût_transition` (défaut inconnu ; saisi par l'utilisateur) ;
  - `années_transition` (défaut 10).
- Rendement en régime permanent = `max(0, taux_actuel − taux_cible) × masse_pensions` (≈ 395 Md€ en 2024).
  Avec les défauts : **≈ 2,5 Md€/an** [calcul, **borne haute**]. Avec la base IGF/IGAS (0,79 %), le gain est
  **nul ou négatif**.
- Afficher les deux, en précisant qu'**aucun chiffrage officiel n'existe**.

**Mini-leviers** (cases à cocher) :
- taux salarial FP 11,10 → 11,31 % : **+0,14 Md€/an**, immédiat [officiel R1] ;
- réversion harmonisée : **pas de chiffrage**, à afficher comme « effet non chiffré ».

---

## Données prêtes pour le modèle

```json
{
  "meta": {"fichier": "15-retraites-regimes", "date": "2026-11-22", "unite": "Md€ courants sauf mention"},
  "nombre_regimes": {"valeur": 42, "source": "Delevoye 2019 / étude d'impact 2020", "tag": "officiel",
                     "regimes_speciaux_2023": {"n": 17, "cotisants": 435295, "pensionnes": 998619, "financement_public_part": 0.41}},
  "regimes": [
    {"id": "CNAV", "masse_2024": 160.4, "retraites_DD": 14744736, "ratio_cour2026": 1.5, "ratio_corrige_2024": 1.4, "ratio_EQCC_2020": 2.25, "cotisants_calc": 22.1e6, "reserves": 0},
    {"id": "AGIRC_ARRCO", "masse_2024": 89.4, "retraites_DD": 12795748, "ratio_corrige_2024": 1.4, "reserves_fin2025": 92.1, "reserves_avec_FdR": 113.6},
    {"id": "FPE", "masse_2024": 62.6, "prestations_2025": 65.1, "cotisants_2025": 1.9e6, "retraites_DD_2025": 2.02e6, "ratio_cour2026": 0.94, "ratio_corrige_2024": 0.9, "ratio_EQCC_2020": 1.29, "ratio_laposte_orange_2026": 0.17, "reserves": 0},
    {"id": "CNRACL", "masse_2024": 27.7, "cotisants_2023": 2.2e6, "ratio_corrige_2024": 1.41, "ratio_corrige_2070": 0.9, "deficit_2023": -2.5, "reserves": 0},
    {"id": "CNAVPL", "reserves_fin2025": 39.0},
    {"id": "SSI_RCI", "masse_2024": 2.5, "reserves_fin2025": 23.4},
    {"id": "IRCANTEC", "masse_2024": 4.3, "reserves_fin2025": 19.2},
    {"id": "BANQUE_DE_FRANCE", "masse_2024": 0.6, "reserves_fin2025": 13.4},
    {"id": "FRR", "actif_net_fin2025": 20.7, "versement_cades_an": 1.45},
    {"id": "RAFP", "actifs_2026": 57, "note": "capitalisation, hors réserves répartition"}
  ],
  "flux": {
    "contribution_equilibre_FPE_2025": 49.3, "contributions_employeurs_CAS_2025_tous": 55,
    "subventions_regimes_speciaux_2025": 7.7, "compensation_demo_2022": {"total": 6.0, "etage1": 3.4, "etage2": 2.8},
    "compensation_FPE_2021_recue": 0.5, "compensation_FPE_si_demo_reelle": 11.0,
    "CNAF_vers_CNAV_2025": 10.7
  },
  "decomposition_contribution_FPE": {
    "cour_2026": {"annee": 2025, "retraite_stricto_sensu": 37.1, "hors_stricto_sensu": 28.1, "dont_demographie": 22.1, "dont_departs_anticipes": 3.9, "dont_majorations_enfants": 1.7, "dont_invalidite_avant_AOD": 0.4, "taux_equilibre_civils": 0.441, "taux_equilibre_militaires": 0.512, "tag": "officiel"},
    "cae_2023": {"cotisation_imputee": 21.5, "transfert_solidarite_equilibre": 28.9, "taux_ref": 0.347, "effet_depense_publique_affichee": -28.9, "effet_solde_APU": 0, "tag": "estimation"},
    "ipp_2020": {"demo_plus_solidarite": 25.8, "taux_ref": 0.347, "tag": "estimation"},
    "ifrap": {"deficit_2021": 26.3, "deficit_2026": 15, "tag": "estimation"}
  },
  "taux": {
    "prive_employeur_sous_PASS_2026": 0.1667, "prive_salarie_sous_PASS": 0.1131, "prive_total_2023": 0.2777,
    "FP_salarie": 0.1110,
    "FPE_civils_employeur": {"2014_2024": 0.7428, "2025": 0.7828, "2026": 0.8228},
    "FPE_militaires_employeur": 1.2607,
    "CNRACL_employeur": {"2024": 0.3165, "2025": 0.3465, "2026": 0.3765, "2028": 0.4365},
    "contractuels_employeur_approx": 0.15,
    "SUR_2020": {"jusqu_3PASS": 0.2812, "salarie": 0.1125, "employeur": 0.1687, "au_dela_3PASS": 0.0281}
  },
  "regles": {
    "salaire_reference": {"prive": "25 meilleures années plafonnées PASS + points AA toute carrière", "FP": "TIB 6 derniers mois, hors primes"},
    "primes_part_remuneration": {"civils": 0.22, "militaires": 0.36},
    "RAFP": {"taux_total": 0.10, "plafond_assiette_part_TIB": 0.20, "VA_2026": 1.45960, "VS_2026": 0.05671},
    "reversion": {"CNAV": {"taux": 0.54, "condition_ressources": true, "age_min": 55}, "AGIRC_ARRCO": {"taux": 0.60, "condition_ressources": false, "age_min": 55}, "FP": {"taux": 0.50, "condition_ressources": false, "age_min": null, "beneficiaires_FPE": 480000}},
    "minimum": {"MiCo_2026": 756.29, "MiCo_majore_2026": 903.93, "minimum_garanti_FP_2026": 1366.35, "part_minima_pension_FPE_civile_2020": 0.007, "part_minima_CNAV_2020": 0.055},
    "categories_actives": {"part_departs_FPE_2025_actifs": 0.12, "part_super_actifs": 0.07, "surcout_2025": 0.85},
    "solidarite_part_droits_propres_2016": {"central": 0.20, "min": 0.16, "max": 0.23},
    "alignement_prive_effet_pension_DREES2022": 0.015,
    "polypensionnes_part": 0.25, "LURA_depuis": "2017-07-01"
  },
  "gestion": {
    "IGF_IGAS_2021_MEUR": {"PCMR": 96, "CNRACL": 122, "IRCANTEC": 102, "RAFP": 33, "RG": 1090, "AGIRC_ARRCO": 1280, "somme": 2723},
    "taux_calc_sur_masse_2024": {"PCMR": 0.0015, "CNRACL": 0.0044, "IRCANTEC": 0.024, "RG": 0.0068, "AGIRC_ARRCO": 0.0143, "six_caisses": 0.0079},
    "systeme_ifrap_2015": {"MdEUR": 5.869, "taux": 0.0184},
    "accenture_2013_MdEUR": [4.5, 6.0], "moyenne_UE_ifrap": 0.012,
    "urssaf_cout_recouvrement_pour_100": 0.26
  },
  "leviers": [
    {"id": "L0_convention_lecture_contribution_Etat", "param": {"convention": ["COR_legal", "IPP_2020", "Cour_2026", "CAE_2023", "iFRAP_2026"]}, "valeurs_MdEUR": [0, 25.8, 28.1, 28.9, 15], "annees_donnees": [null, 2020, 2025, 2023, 2026], "sortie": "part de la contribution de l'Etat non assimilable a une cotisation employeur (ne pas soustraire au solde COR)", "effet_solde_APU": 0, "effet_depense_affichee_CAE": -28.9},
    {"id": "L1_alignement_calcul_FP", "param": {"primes_dans_assiette": [true, false], "delta": {"primes_oui": 0.015, "primes_non": -0.21, "variante_ifrap_primes_oui": -0.07}, "t0": 2028, "montee_en_charge": ["immediate", "prorata_40ans"]},
     "formule": "rendement(t) = -delta * N_liq * P_moy * 12 * sum_{k=t0..t} phi(k) ; dDep = -rendement ; delta>0 = pensions plus hautes = cout", "N_liq_FPE_civils": 45800, "P_moy_FPE_civils_mois": 2341.8,
     "reperes_ifrap_MdEUR": {"FPE_2025": 0.3, "FPE_2030": 1.0, "3FP_2025": 0.6, "3FP_2030": [2, 3]}, "signe": "incertain"},
    {"id": "L2_categories_actives", "param": {"part_fermee": [0, 1]}, "economie_brute_MdEUR": {"2035": 0.9, "2045": 0.7}, "masse_salariale_en_plus_MdEUR": {"2035": 0.3, "2040": 0.1}, "tag": "officiel Cour 2026"},
    {"id": "L3_caisse_unique_gestion", "param": {"taux_actuel": 0.0184, "taux_actuel_alt": 0.0079, "taux_cible": 0.012, "cout_transition": null, "annees_transition": 10}, "formule": "max(0, taux_actuel - taux_cible) * masse_pensions", "masse_pensions_2024": 395, "rendement_borne_haute_MdEUR": 2.5, "tag": "calcul"},
    {"id": "mini_taux_salarial_FP", "rendement_MdEUR_an": 0.14, "tag": "officiel"},
    {"id": "mini_reversion_harmonisee", "rendement": null, "note": "non chiffré"}
  ]
}
```

## Toujours incertain

1. **Erreur dans `02-pensions-donnees.md` l. 195-198** : les 21,5 Md€ du CAE y sont décrits comme la
   contribution « d'équilibre » réelle. Ce sont les **cotisations employeur imputées**. La part solidarité,
   démographie et équilibre est de **28,9 Md€** (2023). À corriger, ce fichier ne modifie pas `02`.
2. **Commande** : CNRACL « 40,65 % en 2028 » → **43,65 % en 2028** (40,65 % correspond à 2027 si la hausse
   est de +3 pts/an). « Privé ≈ 28 % » est un taux **salarié + employeur** : la part employeur seule est
   16,67 %. « Liquidation unique 2023 » → c'est la **LURA de 2017**. « ≈ 1/3 polypensionnés » → ≈ **1/4**
   aujourd'hui selon la DREES. Agirc-Arrco « ≈ 85 Md€ » → 86,5 (fin 2024) et 92,1 Md€ (fin 2025).
3. **Économies de gestion d'une fusion** : aucun chiffrage officiel. Les ratios iFRAP (1,84 % en 2015 ;
   moyenne UE 1,2 %) et la base IGF/IGAS (0,79 % sur six caisses, 2021) donnent des conclusions
   **opposées**. Les coûts informatiques de transition sont inconnus. Rapports annuels récents des caisses
   non lus.
4. **Coquille probable** de la Cour (R1, note 160) : « 0,15 centimes pour 100 € ». Notre calcul donne
   0,15–0,16 € pour 100 €.
5. **Alignement du calcul FP** : conflit DREES/Cour (+1,5 % ; +5 % à −30 % selon le point d'indice) contre
   iFRAP (−21 % hors primes). Aucun chiffrage officiel en Md€. Flux annuel de liquidants CNRACL non trouvé.
6. **Réversion harmonisée** : pas de chiffrage. La variante COR 2025 (−13 % en 2070, cf. `03` B7) n'a pas
   été vérifiée.
7. **Montant de la revalorisation des enseignants** promise en 2020 : non trouvé dans les textes lus. Les
   conditions précises de l'abandon (au-delà de la suspension du 16 mars 2020) ne sont pas sourcées ici.
8. **Cotisants par régime** : seuls la FPE (1,9 M), la CNRACL (2,2 M) et les régimes spéciaux (0,435 M) sont
   sourcés. Les ≈ 22 M de la Cnav sont un [calcul] fondé sur un ratio arrondi (1,5).
9. **Sources non consultées** : Fipeco, Terra Nova, France Stratégie, HCRR (Haut-commissariat à la réforme
   des retraites, hors rapport Delevoye), PDF IPP juin 2025 (non téléchargeable), DREES dossier n° 103
   (lu via les citations), rapports annuels de l'Agirc-Arrco et de la Cnav (coûts de gestion 2024-2025).
10. **Le chiffre de 48,2 Md€** (2024, rapport AN) n'est connu que par un extrait de recherche.
11. **Coût du recouvrement Urssaf** : les chiffres datent de 2010-2013 et 2019.
