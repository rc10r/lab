# 11 — Fonction publique et collectivités locales : données, leviers, chiffrages et règles individuelles

> Recherche du 21 novembre 2026. Deux blocs « transversaux » de l'app : **masse salariale publique** (370 Md€ en 2025)
> et **collectivités locales** (dépenses APUL 335,5 Md€, déficit 15,6 Md€ en 2025). Objectif : remplacer les deux leviers
> rudimentaires (« 1 % des emplois publics ≈ 3,7 Md€ brut, 70 % net » ; « 1 % du fonctionnement local ≈ 1,6 Md€ ») par
> des leviers concrets chiffrés dans les deux sens, avec qui paie et une règle d'impact individuelle (persona).
> Tags : **[officiel]** = Insee, DGAFP, DGCL/OFGL, DGFiP, PLF/PAP, Cour des comptes, Sénat ; **[estimation]** = think tank,
> presse, association d'élus, chiffrage gouvernemental non publié ; **[calcul]** = calcul de notre part ; **[hypothèse]** =
> calibrage à défaut de source ; **[projet]** = texte en débat, non voté.
> Même structure que `04-sante-donnees.md` + `05-sante-leviers.md`. Ne répète pas `01-background.md`.

---

## 0. Où en sont les textes au 21 novembre 2026

| Étape | Date | Ce qui s'est passé | Source |
|---|---|---|---|
| Orientations PM (Figaro) | 17 sept. 2026 | 54 Md€ d'effort ; point d'indice gelé en 2027 ; dépenses de fonctionnement locales « ne devront pas dépasser l'inflation » (1,8 %) ; « augmentation spontanée de 7 Md€ » à freiner (non détaillée) | Maire-info, https://www.maire-info.com/imprimer2.php?param=31090 [estimation gouv.] |
| Présentation au CFL | 30 sept. 2026 | Effort collectivités 5,4–5,5 Md€ ; DILICO supprimé, remplacé par la **CPEB** | Localtis, https://www.banquedesterritoires.fr/budget-2027-les-collectivites-appelees-un-effort-de-54-milliards-deuros |
| Assemblée, 1re partie | 4 nov. 2026 | Partie recettes **rejetée** (458 contre, 0 pour). Le texte initial du gouvernement part au Sénat ; la partie dépenses n'est pas examinée à l'AN. Recours au 49.3 : simple hypothèse de presse | LCP, https://lcp.fr/actualites/budget-2027-l-assemblee-rejette-a-l-unanimite-la-partie-recettes-le-projet-de-loi-de ; https://www.toutsurmesfinances.com/actualites/?p=2840 |
| Commission des finances du Sénat | 12 nov. 2026 | Effort collectivités ramené à « 2 à 2,5 Md€ » : FCTVA (−2,1 Md€) supprimé ; CPEB 2,5 → 1,5 Md€ ; variables d'ajustement 24 → 395 M€ ; écrêtement TVA gardé pour 2027 seulement. Fonction publique : paquet de 900 M€ (voir A9) | Maire-info, https://www.maire-info.com/imprimer2.php?param=31285 ; Localtis, https://www.banquedesterritoires.fr/budget-2027-le-senat-entend-ramener-leffort-des-collectivites-entre-2-et-25-milliards-deuros ; Acteurs publics, https://acteurspublics.fr/articles/budget-2027-le-senat-rabote-le-supplement-familial-de-traitement-et-le-temps-partiel-therapeutique-des-fonctionnaires/ |
| Sénat, PLFSS (séance) | 12 nov. 2026 | Taux CNRACL 2027 plafonné à 40 % au lieu de 40,65 % (charge des employeurs 1,4 au lieu de 1,8 Md€), contre l'avis du gouvernement | Maire-info 31285 |
| Rendez-vous salarial | 13 nov. 2026 | Pas de hausse du point ; +8 points d'indice en bas de grille (IM 366 → 374) et répercussion du SMIC (+1,6 % au 1er déc.) : ≈ 1,3–1,35 M d'agents, gain moyen ≈ 350 € brut/an | Acteurs publics, https://acteurspublics.fr/articles/fonction-publique-350-euros-daugmentation-par-an-pour-13-million-dagents-mais-pas-de-degel-du-point-dindice/ ; Maire-info, https://www.maire-info.com/imprimer2.php?param=31286 |
| Sénat, séance | à partir du 20 nov. 2026 | Discussion en cours ; **aucun vote en séance trouvé** au 21 nov. | — |

**Pour l'interface** : toutes les mesures PLF 2027 ci-dessous sont **[projet]**. Ce qui est déjà acquis (ligne de base) :
gel du point depuis le 1er juillet 2023 ; jour de carence (1 j) ; maladie ordinaire à 90 % (LF 2025, cf. `05`) ;
hausse CNRACL de +3 pts/an 2025-2028 (déjà votée, 2027 seulement plafonnable par le PLFSS) ; DMTO jusqu'à 5 % (jusqu'au 31 mars 2028).

**Prémisses de la commande à corriger** :
1. Le point d'indice est gelé depuis le **1er juillet 2023** (+1,5 %), pas juillet 2024 (le libellé de `app.js` est aussi à corriger). Les +5 points du 1er janvier 2024 sont une mesure distincte.
2. +1 % de point coûte **2,4 Md€** (DGAFP, 8 juil. 2026, repris le 13 nov.), pas 2,2. Le chiffre Cour des comptes de 2,07 Md€ (2022) est périmé.
3. Le **DILICO est abandonné** dans le PLF 2027 et remplacé par la CPEB (2,5 Md€). Son remboursement 2025-2026 est étalé sur 5 ans au lieu de 3 (économie de 0,3 Md€).
4. Le PLF 2027 prévoit **+8 025 ETP nets pour l'État**. Il n'y a pas de suppression nette. Le chiffre affiché de −1 076 ETP inclut les caisses de Sécurité sociale.

---

# PARTIE 1 — DONNÉES

## A. Fonction publique

### A1. Effectifs fin 2024 (France hors Mayotte)

| Versant | Agents au 31/12/2024 (y.c. contrats aidés) | Évol. 2024 | ETP | Part contractuels | Source |
|---|---|---|---|---|---|
| État (FPE) | 2 587 400 | +0,8 % | 2 581 400 | 23 % | Insee Première 2094 (fév. 2026), https://www.insee.fr/fr/statistiques/8732435 [officiel] |
| Territoriale (FPT) | 2 039 400 | +0,3 % | 1 999 300 | 26 % | idem |
| Hospitalière (FPH) | 1 249 900 | +0,5 % | 1 223 600 | 22 % | idem |
| **Ensemble** | **5 876 700** (5,85 M hors contrats aidés) | +0,6 % (+32 800) | 5 804 200 | **24,0 %** (+7,6 pts en 10 ans) | idem |

- Par statut (DGAFP, chiffres clés 2026) : 3 745 800 fonctionnaires, **1 407 700 contractuels**, 312 900 militaires, 381 900 « autres catégories et statuts » (médecins hospitaliers, internes…). Source : https://www.fonction-publique.gouv.fr/files/files/publications/publications-dgafp/cc-2026-web.pdf [officiel]
- Catégories (ensemble) : A 38,4 %, B 22,1 %, C 37,4 % (A > C pour la première fois). FPE : A 54,5 % ; **FPT : C 70,0 %** ; FPH : A 46,1 % (Insee IP 2094, fig. 3) [officiel].
- 77 agents pour 1 000 habitants (hors militaires) ; emploi public = 19,8 % de l'emploi total (DGAFP, rendez-vous salarial 8 juil. 2026, https://www.cfdt-ufetam.org/wp-content/uploads/2026/07/rdv_salarial_2026_diapo_presentation.pdf) [officiel].
- Flux 2024 : 528 800 entrées, 499 400 sorties (9,0 % des agents civils) (IP 2094) [officiel]. État 2027 : 164 311 sorties dont **42 707 départs en retraite** (PAP 2027 via IFRAP) [officiel via estimation].
- 2017-2024 : fonctionnaires −2,0 % (−85 000), contractuels +33 % (+339 000) (IFRAP, https://www.ifrap.org/etat-et-collectivites/entre-2017-et-2026-la-masse-salariale-publique-augmente-de-286) [estimation sur données Siasp].
- **Correction app** : le sous-titre « 5,7 M d'agents » est à remplacer par **5,88 M (fin 2024)**.

### A2. Masse salariale par sous-secteur et versant

| Agrégat | Montant | Périmètre | Source |
|---|---|---|---|
| Rémunération des salariés (D1) des APU 2025 | **370,0 Md€** (+1,9 %) | comptes nationaux, consolidé | Insee, https://www.insee.fr/fr/statistiques/2381404 [officiel] |
| dont administrations centrales | 184,9 Md€ (dont État 153,8) | ≈ FPE + opérateurs (ODAC) | idem |
| dont administrations locales (APUL) | 97,0 Md€ (+1,8 %) | ≈ FPT | idem |
| dont administrations de sécurité sociale | 88,2 Md€ (+3,4 %) | hôpitaux publics (FPH) **+ personnel des caisses** | idem |
| Titre 2 de l'État, PLF 2027 | **164,1 Md€** (+1,4 %), dont CAS Pensions 52,7 ; hors CAS ≈ 111,4 [calcul] | ministères + budgets annexes, hors opérateurs | IFRAP / PAP 2027, https://www.ifrap.org/etat-et-collectivites/encore-8-000-agents-en-plus-pour-letat-en-2027 [officiel via estimation] |
| Titre 2 LFI 2026 | 161,9 Md€ | idem | idem |
| Frais de personnel des collectivités 2025 | 78,1 Md€ hors syndicats ; 81,25 Md€ y.c. syndicats (+2,2 %) | budgets principaux | OFGL rapport 2026, annexe 2A, https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/OFGL/2026/Rapport%20OFGL%202026%20complet%20V24ao%C3%BBt2026.pdf [officiel] |
| FPH seule | **non trouvée** (ASSO = 88,2 est un majorant) | — | voir « Toujours incertain » |
| Salaires bruts versés par les APU | ≈ 248 Md€ en année glissante (T1 2026) | concept « salaires et traitements », hors cotisations employeurs | IFRAP [estimation] |

Lecture : les 370 Md€ (D1) **incluent les cotisations employeurs**, dont les cotisations retraite des fonctionnaires
(CAS Pensions de l'État, CNRACL), qui sont des **flux internes aux APU**. Supprimer un poste n'économise donc pas
100 % de son coût D1 pour le solde public (voir B1).

Coût moyen par agent [calcul] : APU 370 / 5,80 M ETP ≈ **63,7 k€** ; État : 54,8 k€ hors CAS par ETPT (PAP 2027 via IFRAP),
≈ 80,7 k€ CAS compris (164,1 / 2,033 M ETPT) ; FPT : 97,0 / 2,04 M ≈ 47,6 k€ (Insee) ou 81,25 / 2,04 M ≈ 39,8 k€ (OFGL budgets principaux).
L'écart vient du périmètre et des cotisations. Le chiffrage Cour des comptes (100 000 postes → 4,1 Md€, voir A6) implique ≈ 41 k€ par emploi territorial.

### A3. Salaires (2024, en EQTP)

- Salaire **net** mensuel moyen : **2 742 €** (FPE 3 018 ; FPT 2 317 ; FPH 2 896). Pouvoir d'achat 2024 : +1,7 % (FPE +2,6 ; FPT +1,3 ; FPH +0,7). D1 = 1 729 € ; D9 = 3 952 € net. Écart femmes-hommes −10,1 %. (DGAFP chiffres clés 2026) [officiel]
- Comparaison public-privé (2023) : favorable au public sur les 7 premiers déciles ; employés les moins qualifiés +115 €/mois net dans le public ; cadres +778 €/mois net dans le privé (DGAFP, rendez-vous salarial 2026) [officiel].
- **872 000 agents** ont un traitement indiciaire inférieur au SMIC (indemnité différentielle) ; ils seraient ≈ 1,1 M après la hausse du SMIC du 1er déc. 2026 sans mesure, et **650 000** avec les mesures du 13 nov. (Acteurs publics) [estimation gouv.].

### A4. Point d'indice, grilles, GVT, mesures catégorielles

| Paramètre | Valeur | Source |
|---|---|---|
| Valeur du point | **4,92278 €/mois** (5 907,34 € par an pour 100 points), depuis le **1er juil. 2023** (décret 2023-519) | Selectra, https://selectra.info/finance/actualites/marche/point-indice-gel-2027-fonctionnaires-salaire ; Maire-info 31286 [officiel] |
| Revalorisations depuis 2017 | +3,5 % (juil. 2022), +1,5 % (juil. 2023) ; +5 points pour tous au 1/1/2024 ; 2027 serait le **4e gel consécutif** | Weka, https://www.weka.fr/actualite/?p=218940 ; DGAFP 8 juil. 2026 [officiel] |
| Traitement indiciaire brut (TIB) | TIB mensuel = IM × 4,92278 ; IM minimum 366 → **1 801,74 €** brut (SMIC 1 867,01 € ; 1 897 € au 1/12/2026) | Maire-info 31286 [officiel] / [calcul] |
| **Coût de +1 % du point, 3 versants** | **2,4 Md€** pour les finances publiques ; **1,5 Md€** après déduction du prélèvement à la source de l'IR (cabinet du ministre) | DGAFP, diapo 9 et 19 ; Acteurs publics, https://acteurspublics.fr/articles/une-augmentation-de-1-du-point-dindice-des-fonctionnaires-couterait-24-milliards-deuros/ [officiel] |
| dont État | ≈ 0,7 Md€ hors CAS, > 1 Md€ CAS compris | IFRAP [estimation] |
| Gel 2027 « économie » | ≈ 2 Md€ selon la presse ; Bercy parle de « non-dépense » | Selectra [estimation] |
| GVT État 2027 | GVT positif +1 677 M€ ; effet de noria −1 008 M€ ; **solde +669 M€** | PAP 2027 via IFRAP [officiel via estimation] |
| Mesures générales État 2027 | 63 M€ (bas salaires, alignement SMIC) | idem |
| Mesures catégorielles État 2027 | 166 M€ (18 % pour la DGAC ; Défense : 18,6 M€ en 2027, 80,7 M€ en année pleine) | idem |
| Mesure « classement » (projet PLF 2027) | +25 à +75 points à la promotion ; > 30 000 agents FPE/an ; coût non publié | DGAFP 8 juil. 2026 [projet] |
| Point vs inflation | Point +5,7 % depuis 2017 contre 19,5 % d'inflation (T1 2017–T1 2026) : −11,5 % réel. Mais la RMPP progresse plus que l'inflation depuis 2012 (DGAFP) | IFRAP ; DGAFP [estimation / officiel] |

### A5. GIPA, PSC, SFT, temps partiel thérapeutique

- **GIPA** (garantie individuelle du pouvoir d'achat) : non versée en 2024 ni en 2025, aucun texte pour 2026 (Weka, https://www.weka.fr/actualite/remuneration/article/la-prime-gipa-sera-t-elle-versee-en-2026-216374/), suspendue dans le PLF 2027 (« 2e année consécutive » selon IFRAP ; **le décompte diverge** entre sources). Dernier coût connu : **GIPA 2023 ≈ 265 M€** (État 140,7 ; FPT 63,5 ; FPH 62,7), étude d'impact (https://www.cfdt-ufetam.org/wp-content/uploads/2024/10/fiche_impact_gipa_2023.pdf) ; 188 000 bénéficiaires dans les ministères, 663 € en moyenne (DGAFP) [officiel].
- **PSC** (protection sociale complémentaire) :
  - FPE : l'employeur finance 50 % de la cotisation santé (déploiement 2025-2026).
  - FPT : participation santé obligatoire depuis le 1/1/2026, prévoyance depuis le 1/1/2025. La loi 2025-1251 du 22 déc. 2025 rend la prévoyance obligatoire (≥ 50 % employeur).
  - FPH : participation ≥ 50 % santé au 1/1/2027.
  - Sources : https://www.fonction-publique.gouv.fr/toutes-les-actualites/le-point-sur-la-protection-sociale-complementaire-des-agents-publics [officiel].
  - Coût État 2027 : cotisations employeur +842 M€ « principalement PSC », compensées en partie par −492 M€ de prestations (reclassement comptable), soit ≈ +0,35 Md€ net [calcul sur IFRAP].
  - **Coût total 3 versants : non trouvé.**
- **SFT** (supplément familial de traitement) : part fixe + part proportionnelle au traitement, plafonnée ; il profite surtout en volume aux hauts traitements. Économie visée : ≈ 200 M€ (gouvernement, juil. 2025) ; forfaitisation adoptée en commission au Sénat ≈ **250 M€** (nov. 2026) [estimation / projet]. Coût total du SFT : non trouvé.
- **Temps partiel thérapeutique (TPT)** : payé à 100 % aujourd'hui ; Sénat (commission) : 90 % → ≈ 100 M€ [projet, « approximatif »]. Dans le 2nd degré, le TPT représente 10 % des absences en 2025 (3,4 % en 2021).

### A6. Temps de travail (référence légale : 1 607 h/an)

| Mesure | FPE | FPT | FPH | Ensemble FP | Privé | Source |
|---|---|---|---|---|---|---|
| Durée annuelle effective, temps complet hors enseignants, 2025 (déclarée) | 1 660 h | **1 590 h** | 1 626 h | 1 623 h | 1 680 h | DGAFP chiffres clés 2026 (Enquête Emploi) [officiel] |
| Congés + RTT (jours) | 40,1 | 32,7 | 26,8 | 34,0 | 25,9 | idem |
| Heures sup. dans l'année | 72 | 33 | 51 | 51 | 40 | idem |
| Durée effective FPT 2022 (Cour) | — | **1 564 h** | — | — | — | Cour des comptes, rapport finances publiques locales 2024, via https://www.moneyvox.fr/votre-argent/actualites/99885/collectivites-la-cour-des-comptes-suggere-de-supprimer-100000-postes-pour-generer-4,1-milliards-euros-par-an [officiel via presse] |

Chiffrage Cour des comptes (2024) : résorber l'écart de 43 h dans la FPT (1 564 → 1 607 h) permettrait **−2,7 % d'effectifs, soit 52 000 agents, ≈ 1,3 Md€/an**.
Retour des effectifs territoriaux au niveau du début des années 2010 : **−100 000 emplois (−5,5 %) → 4,1 Md€/an à partir de 2030** [officiel].
⚠️ **Conflit de mesure** : sur les données DGAFP 2025 (déclaratives, heures sup. comprises), l'écart FPT n'est plus que de 17 h. Les deux chiffres ne mesurent pas la même chose (règle délibérée contre heures déclarées).
Pour la FPE et la FPH, la moyenne déclarée dépasse déjà 1 607 h : le gain porte sur des régimes particuliers, pas sur la moyenne.

### A7. Absences et jour de carence

- Absences pour raison de santé, **2024 : 11,1 jours par agent** contre 10,6 dans le privé ; FPT 13,3, FPH 12,9 (DGAFP, via Acteurs publics, https://acteurspublics.fr/articles/labsenteisme-continue-de-baisser-dans-la-fonction-publique-en-2024-le-taux-dabsenteisme-dans-la-fonction-publique-se-rapproche-encore-du-prive-en-2024/). 2023 : 12,0 contre 10,3 [officiel via presse]. L'écart tient en partie à la structure (âge, part de femmes).
- **Jour de carence : 1 jour** dans la fonction publique depuis 2018 ; économie ≈ 134 M€ selon la mission IGF-IGAS (juil. 2024) [officiel via presse]. Maladie ordinaire payée à 90 % (LF 2025 ; texte non relu, cf. `04`/`05`).
- **Passage à 3 jours : ≈ 0,29 Md€** — déjà chiffré dans `05-sante-leviers.md` (levier `fp_carence`) : **ne pas le recompter ici**. Repris dans le paquet de la commission des finances du Sénat (nov. 2026).

### A8. PLF 2027 : emplois et masse salariale de l'État [projet]

| Élément | Valeur | Source |
|---|---|---|
| Schéma d'emplois État (ministères + BA) | **+8 025 ETP** (172 336 entrées, 164 311 sorties) ; Enseignement scolaire +3 303, Défense +2 090, Justice +1 301, Sécurités +1 234 | IFRAP / PAP 2027 ; Acteurs publics, https://acteurspublics.fr/articles/budget-2027-le-gouvernement-projette-la-creation-nette-de-8-000-postes-de-fonctionnaires-de-letat/ |
| Suppressions | −812 ETP en administration centrale ; −1 209 ETP chez les opérateurs (plafond opérateurs −4 107 ETPT, dont −3 248 ETPT d'« abattement de vacance ») | idem |
| Chiffre gouvernemental affiché | −1 076 ETP « fonction publique », **y compris ≈ −1 000 dans les caisses de Sécurité sociale** | Acteurs publics |
| Plafond d'emplois État | 2 016 588 → 2 032 750 ETPT (+16 162) ; consommation 2025 : 1 985 329 ETPT | IFRAP |
| Coût du schéma d'emplois | 317 M€ en 2027 (coût d'entrée, année partielle) ; ≈ 0,65 Md€/an à maturité, CAS compris | IFRAP [estimation] |
| Rappel PLF 2026 | ≈ 3 100 suppressions annoncées, dont la moitié chez les opérateurs (Sécu incluse pour la 1re fois) | Acteurs publics, https://acteurspublics.fr/articles/3100-suppressions-de-postes-de-fonctionnaires-en-2026-dont-la-moitie-dans-les-operateurs/ (titre) |

### A9. Mesures fonction publique : PLF 2027 et contre-propositions

| Mesure | Rendement | Statut au 21/11/2026 |
|---|---|---|
| Gel du point en 2027 | ≈ 2 Md€ de « non-dépense » selon la presse ; pour comparaison, indexer le point sur l'inflation (1,8 %) coûterait 1,8 × 2,4 ≈ 4,3 Md€ en année pleine, ≈ 2,2 Md€ si la hausse intervenait au 1er juillet [calcul] | [projet] ; le gel est un non-décret, il n'a pas besoin d'être voté |
| GIPA suspendue | ≈ 0 en base (non prévue depuis 2024) | [projet] |
| Bas de grille (+8 pts, IM min 374) + SMIC | gain moyen ≈ 350 €/an pour ≈ 1,3 M d'agents → **≈ 0,45–0,47 Md€ brut** [calcul : 1,3–1,35 M × 350 €] ; une partie est l'obligation légale SMIC | annoncé le 13 nov. 2026 |
| **Sénat, commission des finances (12 nov.)** : paquet « fonction publique » | **900 M€** au total, dont non-remplacement d'1 fonctionnaire sur 2 partant à la retraite, carence 3 jours, SFT forfaitisé (≈ 250 M€), TPT à 90 % (≈ 100 M€) | [projet] commission ; séance en cours |
| CNRACL 2027 : 40 % au lieu de 40,65 % | −0,4 Md€ de charge pour les employeurs locaux et hospitaliers (1,4 au lieu de 1,8 Md€) | voté au Sénat (PLFSS, 1re lecture) |

## B. Collectivités locales

### B1. Comptes 2025 : vue nationale (Insee, comptabilité nationale)

| Agrégat APUL 2025 | Valeur | Source |
|---|---|---|
| Dépenses totales | **335,5 Md€** (+1,5 %) | Insee, https://www.insee.fr/fr/statistiques/2381404 [officiel] |
| dont rémunérations | 97,0 | idem |
| dont consommations intermédiaires | 61,1 | idem |
| dont FBCF (investissement) | **70,7** (+3,4 %) | idem |
| dont prestations sociales | 31,4 | idem |
| dont intérêts | 6,0 | idem |
| Solde APUL | **−15,6 Md€** : collectivités locales −9,3 (communes −4,4 ; départements −2,0 ; régions −2,1) ; ODAL −6,2 (IDF Mobilités, Société des grands projets) | OFGL 2026, vue d'ensemble [officiel] |
| Recettes APUL | +2,3 % (impôts +3,6 % ; DMTO +19,8 % ; TVA affectée +1,3 %) | idem |

### B2. Budgets par niveau, 2025 (DGCL/DGFiP, budgets principaux, opérations réelles, Md€)

| 2025 | Bloc communal (communes + GFP) | Départements | Régions + CTU | **Ensemble hors syndicats** | Ensemble y.c. syndicats |
|---|---|---|---|---|---|
| Dépenses de fonctionnement | 117,6 | 66,56 | 25,34 | **209,49** (+1,4 %) | 221,23 |
| dont frais de personnel | 58,7 | 14,46 | 4,91 | 78,08 | 81,25 |
| dont achats et charges externes | 30,4 | 4,22 | 7,30 | 41,96 | 47,92 |
| dont dépenses d'intervention (aides sociales, subventions) | 21,5 | 46,12 | 11,69 | 79,24 | 80,32 |
| Recettes de fonctionnement | 139,7 | 73,06 | 31,67 | 244,35 | 259,47 |
| dont impôts locaux | 57,8 | 3,50 | −1,46 | 59,78 | 60,02 |
| dont fraction de TVA | 15,5 | 20,75 | 16,46 | — | — |
| dont DMTO | (communes, n.d. ici) | **11,87** (+20,4 %) | — | — | — |
| dont DGF | 19,1 | 7,80 | 0,30 | 27,20 | 27,22 |
| dont concours de l'État (total) | 26,6 | 9,91 | 1,75 | 38,22 | 38,28 |
| **Épargne brute** | 22,0 (15,8 %) | **6,51 (8,9 %**, après 4,88 et 6,9 % en 2024 ; 11,91 en 2022) | 6,33 (20,0 %) | 34,86 (14,3 %) | 38,24 |
| Dépenses d'investissement (hors dette) | 46,8 | 11,20 (−8,0 %) | 13,59 (−7,1 %) | **71,63** (+1,7 %) | 78,71 |
| FCTVA reçu | 5,1 | 1,21 | 0,63 | 6,94 | 7,21 |
| Besoin de financement | −5,4 | −1,49 | −1,44 | −8,36 | −9,18 |
| Dette au 31/12 | 101,5 | 34,56 | 39,09 | 175,11 | 190,81 |

Source : OFGL, rapport 2026, annexe 2A (tableaux A3 à A8), lien en A2 [officiel].

**Vérification du levier « 1 % du fonctionnement local ≈ 1,6 Md€ »** : la base de 161,7 Md€ citée dans `app.js` **n'a pas été retrouvée**.
Elle est proche d'un agrégat Insee étroit (consommations intermédiaires 61,1 + rémunérations 97,0 = 158,1 Md€) qui exclut prestations et transferts.
Selon la base retenue [calcul] :
- 1 % des dépenses de fonctionnement (OFGL hors syndicats, 209,5) ≈ **2,1 Md€** ;
- y compris syndicats (221,2) ≈ 2,2 Md€ ;
- 1 % des seules « dépenses de gestion » (personnel 78,1 + achats 42,0 = 120,0) ≈ **1,2 Md€**.

Recommandation : garder 1,6 seulement si le levier est renommé « hors prestations sociales et transferts ». Sinon, passer à **2,1 Md€**. Le net n'est pas de 100 % (voir B-levier `coll_fonct_norme`).

### B3. Départements : dépenses sociales et crise financière

Dépenses 2025 (fonctionnement + investissement, M€ ; OFGL annexe 2F, F3) [officiel] :

| Poste | Montant 2025 | Évol. | Part du budget |
|---|---|---|---|
| Santé, action sociale (total) | 47 344 | +2,0 % | 61,5 % |
| RSA (total) | 10 710, dont **allocations 9 199** | +1,8 % | 13,9 % |
| APA (personnes dépendantes) | **7 030** (domicile 4 453 ; versée aux établissements 2 218) | −0,8 % | 9,1 % |
| Famille et enfance (≈ **ASE**) | **11 384** | +2,8 % | 14,8 % |
| Personnes handicapées (dont PCH, hébergement) | 10 839 | +4,7 % | 14,1 % |
| PCH/ACTP seules | non isolées dans le tableau (+9,0 % en 2025, poste le plus dynamique depuis 2015) | — | — |

Les AIS (allocations individuelles de solidarité : RSA, APA, PCH) représentent « presque la moitié » des dépenses d'intervention sociale ; elles augmentent de +1,8 % en 2025 (OFGL).

Crise financière [officiel] :
- Taux d'épargne brute des départements : 16,7 % (2022) → 6,9 % (2024) → 8,9 % (2025).
- En 2025, **16 départements** ont une épargne brute sous le seuil d'alerte de 7 % ; 9 départements dépassent le seuil d'alerte d'endettement (Cour des comptes, *Les finances publiques locales*, juil. 2026, https://www.vie-publique.fr/files/rapport/pdf/304033.pdf).
- DMTO : −6,3 Md€ cumulés (−32,5 %) en 2023-2024 par rapport à 2022, puis 11,9 Md€ en 2025 (+2,0 Md€).
- Fonds de sauvegarde porté à **600 M€ en 2026** (58 départements). Le PLF 2027 le remplace par une « aide exceptionnelle » de 100 M€ ; le Sénat (commission) le recrée à 200 M€, financé par la CPEB départementale (Sénat a26-162-11, https://www.senat.fr/rap/a26-162-11/a26-162-11-syn.pdf).
- Les départements franciliens sont désormais en difficulté (chute des DMTO sur les bureaux) (Lavarde, Maire-info 31285).

### B4. Fiscalité locale

| Élément | Valeur | Source |
|---|---|---|
| Produit fiscalité directe locale + TVA affectée, 2025 | **121,3 Md€** (+1,3 %) : TVA 52,5 (43,3 %), fiscalité « ménages » 35,8, économique 32,2, coefficient correcteur 0,8 ; communes 39 %, GFP 29 %, départements 18 %, régions 14 % | DGCL, note REI 2025, https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/Taux%20de%20fiscalit%C3%A9%20directe%20locale%20vot%C3%A9s%20par%20les%20collectivit%C3%A9s/2025/Note%20REI%202025_synth%C3%A8se.pdf [officiel] |
| **Produit de TFB** (bloc communal) 2025 | +1,2 Md€ (+2,8 %) → **≈ 42,9 Md€** [calcul] ; communes ≈ 40,2–40,3 Md€ [estimation presse] ; TEOM ≈ 9,2 Md€ [calcul : +240 M€ = +2,6 %] | REI 2025 |
| Clé ménages / entreprises (TF, TEOM) | 61 % / 39 % (convention des annexes PLF) | REI 2025 |
| Taux moyen communal de TFB | **37,18 %** (37,16 % en 2024) ; 13 % des communes ont relevé leur taux en 2025 (17 % en 2024), 1 % l'ont baissé | REI 2025 |
| TFPB due (avec taxes annexes et frais de gestion) | **55,1 Md€** (+2,8 %) ; **moyenne par particulier : 1 117 €** | DGFiP Statistiques, https://www.impots.gouv.fr/dgfip-statistiques-en-2025-la-taxe-fonciere-progresse-de-24 [officiel] |
| Hausse 2025 | surtout l'effet « bases » (revalorisation des valeurs locatives) ; 2026 : TFPB +2,2 % prévu | DGFiP ; Banque postale via Maire-info, https://maire-info.com/article.php?id=31153 [estimation] |
| TH restante 2025 | 3,1 Md€ (TH résidences secondaires 2,6 ; majoration 0,4 ; logements vacants 0,1) | REI 2025 |
| Suppression TH résidences principales | coût pour l'État ≈ **21,8 Md€/an** (2023 par rapport à 2017, Cour via presse) ; produit 2017 du bloc communal 22,2 Md€ ; IPP : perte 21,6 Md€. Compensation : la TFB départementale va aux communes (+ coefficient correcteur) ; une **fraction de TVA** va aux EPCI et aux départements | https://www.jechange.fr/banques/news/taxe-habitation-cour-des-comptes-moitie-hausse-deficit-depuis-2017 [estimation] ; IPP R27 |
| DMTO | taux de droit commun 3,8 % ; plafond 4,5 % ; **plafond 5 % du 1/4/2025 au 31/3/2028** (hors primo-accédants) ; au 1/6/2025, seuls 17 départements n'étaient pas à 5 % ; effet du relèvement ≈ **0,7 Md€ en 2025** (année partielle) | Cour des comptes, juil. 2026 [officiel] |
| Fraction de TVA écrêtée par le PLF 2027 | croissance limitée à l'inflation : **0,55 Md€** (Sénat) / 0,5 (Maire-info) / 0,48 (Localtis) — **conflit de chiffres** | [projet] |

### B5. Transferts de l'État

| Agrégat | Valeur | Source |
|---|---|---|
| **Transferts financiers élargis** de l'État aux collectivités (PLF 2026) | **155 Md€** | Sénat, rapport spécial RCT PLF 2026, https://www.senat.fr/rap/l25-139-325/l25-139-325-syn.pdf [officiel] |
| **Concours financiers** de l'État, PLF 2027 | **53,9 Md€** (53,4 au PLF 2026 initial) | AMF, https://www.amf.asso.fr/documents-budget-2027-effort-impose-aux-collectivites-pourrait-finalement-representer-6-7-milliards-deuros-/43303 ; Localtis [estimation] |
| DGF | **27,4 Md€ en 2026** ; PLF 2027 **+150 M€** (+0,5 %, communes seulement), avec +290 M€ de péréquation (DSU +140, DSR +150) en partie autofinancés (≈ 270 M€ d'effort « caché » selon le rapporteur) | Sénat a26-162-11 [officiel] |
| FCTVA | > 8 Md€ en 2025 (Maire-info) ; 7,21 Md€ dans les budgets principaux 2025 (OFGL) — périmètres différents | — |
| Fonds vert | ≈ 1 Md€ ; crédits d'intervention vers les collectivités 782,6 M€ (835,5 en 2026) | Sénat a26-162-11 |

### B6. Contribution des collectivités au redressement (historique)

| Année | Montant | Source |
|---|---|---|
| 2025 | DILICO 1 Md€ ; contribution nette **4,3 Md€ en AE / 1,7 Md€ en CP**, absorbée **sans hausse du déficit local** | Cour des comptes, juil. 2026 [officiel] |
| 2026 | PLF initial 4,7 Md€ → LF 2026 ≈ 2 Md€ ; DILICO **740 M€** (141 EPCI, 25 départements, 12 régions ; communes exemptées) ; contribution nette **3,5 Md€ en AE / 2,4 Md€ en CP** ; fonds de sauvegarde 600 M€ | Cour ; Weka, https://www.weka.fr/actualite/finances-locales/article/plf-2027-55-mdse-d-efforts-demandes-aux-collectivites-locales-220506/ ; Localtis |
| **2027 (PLF)** | **5,45 Md€** = CPEB 2,5 + FCTVA 2,1 + écrêtement TVA 0,55 + étalement du remboursement DILICO 0,3. Effort « implicite » en plus : régions ≈ 0,88–0,9 (décroisement : apprentissage, PRIC −220 M€, TET −54 M€, Feader) ; CNRACL ≈ 1,0–1,2 Md€ ; péréquation autofinancée ≈ 0,27 | Sénat a26-162-11 ; Maire-info 31134, https://www.maire-info.com/imprimer2.php?param=31134 |

Totaux 2027 qui circulent (**conflit à afficher tel quel**) : 5,4 (Localtis) ; 5,45 (gouvernement, Sénat) ; 5,5 (Weka) ; 5,6 (Lavarde) ; 6,2 (Intercommunalités de France) ; 6–7 (AMF) ; ≥ 7 (CFL, CNRACL incluse) ; > 9 Md€ (associations d'élus).

**CPEB (contribution progressive des collectivités à l'effort budgétaire)** [projet] :
- 40 % des communes (≈ 14 000), tous les EPCI de métropole (1 230), 60 % des départements ; régions exemptées.
- Taux de 0 à 2 % des recettes réelles de fonctionnement 2024 selon un indice de richesse ; 3 % pour les 2 % de communes les plus riches.
- Les 10 % de communes les plus riches font 69 % du rendement communal ; les 10 % d'EPCI les plus riches, 50 %.
- Répartition : communes ≈ 1,4 Md€, EPCI > 0,55, départements > 0,55 (Maire-info).
- ⚠️ Localtis écrit « plus d'1,9 Md€ » pour les communes. C'est probablement communes + EPCI (1,4 + 0,55) — **réconciliation de notre part, non confirmée**.
- Pas de reversement ; fonds de soutien de 50 M€ pour les communes contributrices en difficulté.
- Version Sénat (commission) : **1,5 Md€** ; 4 000 communes, 550 EPCI, 50 départements ; taux plafonds 2 % / 1,5 % / 1 % ; seuil de recouvrement 10 000 €.

**FCTVA** [projet] : taux forfaitaire abaissé de 16,404 % à **11,404 %**, sauf investissements « verts » et de voirie. Économie **2,1 Md€** (−25 % du fonds selon Maire-info, −30 % des remboursements selon Localtis). Effet rétroactif : 98 % des versements portent sur des dépenses 2025-2026. **Supprimé par la commission des finances du Sénat.**

### B7. Cycle d'investissement

- 2024 : +8,1 % ; 2025 : +3,4 % (FBCF APUL 70,7 Md€). Les départements réduisent leurs investissements (−2,9 % puis −8,0 %).
- 2026, année des municipales : **78,5 Md€ (−2,6 %)** d'investissement local ; bloc communal 57,8 Md€ (−3,7 %), baisse « plus modérée que lors des mandats précédents ». **Nouvelle baisse attendue en 2027.** Fonctionnement 2026 : +2,2 % (personnel +2,3 %, poussé par la CNRACL) ; épargne brute +1,5 % (Banque postale, nov. 2026, Maire-info 31153) [estimation].
- Norme gouvernementale 2027 : fonctionnement ≤ inflation (+1,8 %) (Maire-info 31090) [projet].

---

# PARTIE 2 — LEVIERS ET CHIFFRAGES (les deux sens)

Règles générales :
- **Brut** = moindre dépense ou recette nouvelle pour le payeur direct.
- **Net APU** = effet sur le solde public consolidé après retours (impôts et cotisations sur salaires, cotisations retraite internes aux APU, réaction des collectivités).
- **Exclusivités** :
  - La masse salariale FPH est dans l'ONDAM : un levier FPH (effectifs, part FPH du point) **recoupe** `sante_ondam_global` / `hopital_*` de `05`.
  - La CNRACL recoupe les blocs retraites (`02`/`03`).
  - La carence est **déjà** dans `05` (`fp_carence`).
  - Une baisse de transferts aux collectivités (CPEB, DGF, FCTVA), une norme sur le fonctionnement local et une hausse de taxe foncière **ne s'additionnent pas un pour un** (voir le paramètre d'absorption).

## B-FP1. Point d'indice (gel, hausse)

- Rendement : **±2,4 Md€ par point de % sur les 3 versants** (brut, année pleine) [officiel DGAFP] ; net APU ≈ 1,5 Md€ (chiffre ministériel « après IR ») → ratio **0,625** [officiel/estimation].
  Ventilation indicative par versant **[hypothèse]**, faute de clé publiée : État ≈ 1,0 (ancré sur l'IFRAP, « > 1 Md€ » CAS compris), le reste (≈ 1,4) réparti entre FPT ≈ 0,65 et FPH + autres ≈ 0,75. Un prorata du D1 (≈ 1,2 / 0,63 / 0,57) n'est pas adapté : l'ASSO inclut le personnel des caisses de Sécu, dont la paie ne suit pas le point.
- Hausse au 1er juillet : 50 % du coût annuel l'année N. Indexation sur l'inflation 2027 (1,8 %) : ≈ 4,3 Md€ brut en année pleine [calcul].
- Qui paie : contribuables (État), collectivités, hôpitaux (ONDAM).
- Effets de bord : le gel creuse la grille (650 000 agents sous le SMIC indiciaire), pèse sur l'attractivité et accélère le recrutement de contractuels.
  Une hausse du point profite plus, en euros, aux indices élevés (argument de Bercy).
- **Persona fonctionnaire** (titulaire, ou contractuel indexé sur le point ; beaucoup de contractuels ne le sont pas, à déclarer) :
  - Si l'indice majoré IM est connu : TIB = IM × 4,92278 €/mois ; Δbrut/mois = TIB × x/100.
  - Sinon : TIB ≈ (1 − part_primes) × brut_mensuel, avec part_primes **[hypothèse 0,20 ; à vérifier par versant et catégorie]**.
  - Δnet ≈ 0,79 × Δbrut [calcul : retenue pension 11,10 % + CSG/CRDS 9,7 % × 98,25 %], avant IR.
  - S'y ajoutent l'indemnité de résidence (0/1/3 % du TIB) et la part proportionnelle du SFT.
  - Gel en 2027 : perte de pouvoir d'achat = TIB × 1,8 % (inflation prévue).

| IM | TIB brut/mois | +1 % de point (€/mois brut) | Gel 2027 : perte réelle (€/mois, à 1,8 %) |
|---|---|---|---|
| 366 (minimum) | 1 801,74 | 18,02 | 32,4 (couvert par l'indemnité différentielle SMIC) |
| 450 | 2 215,25 | 22,15 | 39,9 |
| 550 | 2 707,53 | 27,08 | 48,7 |
| 700 | 3 445,95 | 34,46 | 62,0 |
| 900 | 4 430,50 | 44,31 | 79,7 |

[calcul] ; ordre de grandeur cohérent avec Selectra (35 € à IM 400, 62 € à IM 700).

## B-FP2. Mesures ciblées de bas de grille (alternative au point)

- Mesure du 13 nov. 2026 (+8 points en bas de grille + alignement SMIC) : ≈ **0,45–0,47 Md€ brut/an** [calcul sur données gouv.] ; ≈ 1,3 M d'agents.
- Persona : si IM ≤ 374 ou rémunération indiciaire < SMIC → +8 × 4,92278 = **+39,38 €/mois brut** à IM 366 (1 801,74 → 1 841,12 €). Gain annuel moyen affiché 350 € brut (jusqu'à 600 €). Sinon 0.
- Levier paramétrique : « +k points uniformes pour tous » → coût ≈ k / IM_moyen × 2,4 Md€ par point de % (IM moyen inconnu → **[hypothèse IM_moyen ≈ 500]** : +5 points ≈ 1 % ≈ 2,4 Md€ ; cohérent avec les +5 points de 2024).

## B-FP3. Effectifs (−x % / +x %)

- **Brut en régime de croisière** = x/100 × 370 Md€ → **3,7 Md€ par point de %** : le chiffre de l'app **tient comme moyenne** [calcul confirmé].
  - Version par versant (préférable) : FPE x % × 164,1 (titre 2, CAS compris) ; FPT x % × 81,25 (OFGL) à 97,0 (Insee) ; FPH + caisses x % × 88,2.
- **Net APU : 0,60 (plage 0,55–0,70), pas 0,70** [calcul]. Raisons :
  1. Les cotisations retraite des fonctionnaires (CAS, CNRACL ≈ 25–30 % du coût) sont internes aux APU, et les pensions restent dues.
  2. CSG, CRDS, cotisations salariales et IR reviennent aux APU.
  - Repère : ratio gouvernemental 1,5 / 2,4 = 0,625 sur le point d'indice.
  - À très long terme, l'économie remonte : moins de pensions futures.
- **Montée en charge** : par non-remplacement, ≈ 0,4–0,5 la 1re année (départs étalés ; IFRAP : 317 M€ en 2027 pour 0,65 Md€ à maturité, soit 0,49). L'app utilise 0,3 : **prudent mais défendable** ; nous proposons 0,4 et 1,0 dès l'an 2.
- **Rythme faisable** : sorties ≈ 9 % des agents par an (499 400 en 2024), dont départs en retraite de l'État ≈ 42 700 en 2027.
  - Exemple : non-remplacement d'1 retraité sur 2 à l'État → ≈ −21 350 ETP/an.
  - Coût évité ≈ 21 350 × 54,8 k€ (hors CAS) ≈ **1,17 Md€ en année pleine**, ≈ 0,35–0,6 Md€ la 1re année [calcul].
  - ⚠️ **Ne pas déduire deux fois les pensions** : un coût hors CAS (54,8 k€) se combine avec un facteur net ≈ 0,8 (seuls les impôts et cotisations reviennent) → ≈ 0,94 Md€ net. Un coût CAS compris (≈ 80,7 k€) se combine avec 0,60. Le facteur 0,60 s'applique aux bases D1 ou titre 2 CAS compris.
  - Cour (FPT) : −100 000 emplois → 4,1 Md€/an en 2030 ; −52 000 → 1,3 Md€.
- **Sens inverse** : +8 025 ETP État (PLF 2027) ≈ +0,65 Md€/an à maturité (IFRAP).
- Qui paie : usagers (services), agents (charge de travail) ; diffus.
- Persona : **diffus**, sauf « agent public contractuel en CDD » (risque de non-renouvellement, non chiffrable individuellement).

## B-FP4. Temps de travail (alignement sur 1 607 h)

- Le rendement n'existe **que si les effectifs baissent** (sinon gain de service, pas de Md€).
- Formule : Md€ = max(0, 1 607 − h)/1 607 × N_versant × c_versant × réalisation.
  - **FPT** : Cour (h = 1 564 en 2022) → **1,3 Md€** (52 000 agents) [officiel].
  - Sur les heures DGAFP 2025 (h = 1 590) → ≈ 1,06 % × 2,04 M × 39,8 k€ ≈ **0,86 Md€** au maximum [calcul].
  - ⚠️ Le coût unitaire implicite de la Cour (25 k€/agent) est bas par rapport à 40–48 k€ : à signaler.
  - FPE et FPH : moyennes déclarées ≥ 1 607 h → gain moyen ≈ 0 (gains seulement sur des régimes dérogatoires, non chiffrés).
- Qui paie : agents territoriaux (RTT, congés extra-légaux). Persona : agent FPT dont le régime < 1 607 h → +Δh heures/an sans hausse de salaire (pas d'effet en € ; afficher la baisse du salaire horaire = Δh/1 607).

## B-FP5. GIPA (réactivation, sens dépense)

- Base : 0 (non versée depuis 2024).
- Réactiver : coût **non chiffré**. La GIPA 2023 (265 M€) n'est **pas** un bon repère, car le gel est long (point +1,5 % contre ≈ 10 % d'inflation sur 2023-2026) et la population au sommet de grille augmente.
  Fourchette prudente **0,3–1,0 Md€ [hypothèse, à remplacer par un chiffrage officiel]**.
- Persona (formule légale simplifiée) : GIPA ≈ TIB_annuel(début) × (1 + inflation_4ans) − TIB_annuel(fin), si > 0.
  - Ne concerne que les agents dont l'IM a peu bougé en 4 ans (sommet de grille).
  - Exemple [calcul] : IM 600 fin 2022 (TIB annuel 600 × 58,2004 = 34 920 €), seulement les +5 points de 2024 ensuite (IM 605 × 59,0734 = 35 739 € fin 2026), inflation cumulée 2023-2026 ≈ 9,9 % (4,9/2,0/0,9/1,8 %, chiffres DGAFP) → 34 920 × 1,099 − 35 739 ≈ **2 640 € brut**. Ordre de grandeur indicatif seulement : les règles exactes (période, indice de prix) sont à vérifier.

## B-FP6. Protection sociale complémentaire (PSC)

- Base : en cours de montée en charge (FPE 50 % santé ; FPT santé 2026 et prévoyance 2025 ; FPH 2027).
- Levier « +c €/mois de participation employeur » : coût = 12 × c × N_concernés.
  - Exemple : +10 €/mois FPT + FPH (3,29 M agents) ≈ **0,39 Md€** [calcul] ; sens inverse (geler le calendrier FPH 2027) = économie du même ordre, **non chiffrée officiellement**.
- Persona : agent public avec contrat collectif → +12 × c €/an (la participation employeur entre en principe dans le revenu imposable et l'assiette CSG : **[à vérifier]**) ; agents sans complémentaire : 0.

## B-FP7. SFT, TPT, carence (paquet Sénat)

- SFT forfaitisé : **0,25 Md€** (Sénat) [projet].
  - Persona : agent avec enfants et traitement élevé → perte ; catégorie C → gain possible.
  - Formule non publiée : **[non modélisable sans barème]**.
- TPT à 90 % : **0,1 Md€** [projet] ; persona agent en TPT : −10 % du traitement pendant le TPT.
- Carence 3 jours : **renvoi à `05` (0,29 Md€)**.
- Non-remplacement d'1 sur 2 : B-FP3.

## B-COL1. Transferts de l'État (CPEB, DGF, FCTVA, TVA)

- **Levier générique** « baisse des transferts de T Md€ » (base : concours financiers 53,9 Md€ ; DGF 27,4 Md€).
  - Brut État = T.
  - **Net APU = T × a**, avec a = part absorbée par les collectivités (baisse de dépenses ou hausse d'impôts) plutôt que par l'emprunt.
  - Défaut **a = 0,8 [hypothèse]**. Plage 0,5–1. En 2025, la Cour constate une contribution absorbée sans hausse du déficit local, ce qui plaide pour a ≈ 1 à court terme.
  - Ventilation de la réaction [hypothèse] : investissement 50 %, fonctionnement 30 %, fiscalité 20 % (la fiscalité alimente B-COL3).
- **Mesures PLF 2027 (paramètres on/off, version gouvernement / version Sénat)** :
  - `col_cpeb` : 2,5 / 1,5 Md€. Qui paie : communes et EPCI « riches » (10 % des communes = 69 %), 60 % des départements. Persona : diffus (option : « ma commune contribue » si l'utilisateur le sait).
  - `col_fctva` : 2,1 / 0 Md€. Qui paie : investissement local (BTP, voirie hors « vert ») ; effet récessif.
  - `col_tva_ecretement` : 0,55 (0,48–0,55) / idem pour 2027 seulement. Qui paie : départements, EPCI.
  - `col_dilico_etalement` : 0,3 / idem. Qui paie : contributeurs DILICO 2025-2026 (trésorerie).
  - `col_regions_decroisement` : 0,88 / 0,84 [calcul : Sénat −39 M€]. Qui paie : régions (apprentissage, formation).
  - `col_variables_ajustement` : 0,024 / 0,395.
  - `col_dgf` : +0,15 (hausse) / idem ; le gel de la DGF en valeur à l'inflation (1,8 %) vaudrait ≈ 0,49 Md€ [calcul : 27,4 × 1,8 %].
- **Sens inverse** : indexer la DGF sur l'inflation (+0,34 Md€ de plus que le PLF [calcul]) ; restaurer le fonds de sauvegarde à 600 M€ (+0,4–0,5 Md€ selon la version).

## B-COL2. Norme sur le fonctionnement local (gel, croissance ≤ inflation)

- Formule : économie = (g_tend − g_cible) × base.
  - Base = **209,5 Md€** (OFGL 2025 hors syndicats ; 2026 ≈ 214 [calcul : +2,2 %]).
  - g_tend 2027 ≈ 2,2 % [hypothèse sur 2026 Banque postale].
  - Une norme 2027 s'applique au niveau 2026 : base ≈ **214 Md€**.
  - Norme gouvernementale g = 1,8 % → (2,2 − 1,8) % × 214 ≈ **0,86 Md€** ; gel en valeur (g = 0) → ≈ **4,7 Md€** [calcul].
  - **1 point de % ≈ 2,1 Md€** (2,14 sur la base 2026 ; et non 1,6 ; 1,2 sur les seules dépenses de gestion).
- Net APU : la règle d'or des collectivités transforme une économie de fonctionnement en épargne, qui peut financer de l'investissement. Net ≈ 0,5–0,8 [hypothèse] ; **l'app met 1,0 : trop haut**.
  - L'État n'a pas de levier direct (libre administration) : il agit par la CPEB, des contrats (type Cahors) ou une reprise sur les dotations.
- Qui paie : usagers locaux (services, tarifs), agents territoriaux.
- Persona : **diffus**, par habitant = économie / 68,6 M [hypothèse de population, à aligner sur `app.js`].

## B-COL3. Taxe foncière (hausse ou baisse des taux)

- Le Parlement ne vote pas les taux ; les leviers sont (i) un scénario de réaction locale et (ii) des leviers nationaux (coefficient de revalorisation des bases, plafonds de taux).
- Rendement : **+1 % de produit TFB ≈ 0,43 Md€**, dont ménages ≈ 0,26 et entreprises ≈ 0,17 [calcul : 42,9 Md€ × 61/39 %].
  **+1 point de taux communal moyen** ≈ **1,08 Md€** sur les seules communes (base ≈ 40,2 / 0,3718 ≈ 108 Md€) ; ≈ 1,15 Md€ si on l'applique au produit du bloc communal (+2,69 % de 42,9) [calcul] : retenir 1,08–1,15.
- Qui paie : propriétaires (y compris bailleurs, avec un report partiel sur les loyers selon Lavarde) et entreprises.
- **Persona propriétaire** :
  - Δ€/an = TF_part_TFPB × y/100, avec TF_part_TFPB = 0,8 × TF_avis **[calcul : 42,9 / 55,1 ≈ 0,78 au niveau national ; varie selon la commune]**.
  - Défaut TF_avis = **1 117 €** (moyenne particulier 2025, DGFiP).
  - Exemples [calcul] : +1 % → ≈ +9 €/an ; +1 point de taux → +0,8 × 1 117 / 37,18 ≈ **+24 €/an** ; +10 % de produit → ≈ +89 €/an.
  - Locataire : 0 direct (sauf TEOM refacturée).
- Sens inverse : baisse ou plafonnement → coût symétrique pour les communes.

## B-COL4. Nouvelles ressources locales

- `col_dmto_5pct` :
  - Pérenniser le plafond 5 % au-delà du 31/3/2028 : ≈ **+0,9–1,0 Md€/an** [calcul : 0,7 Md€ sur ≈ 9 mois en 2025] ; le laisser expirer (base légale) : −0,9 à −1,0 à partir de 2028.
  - Qui paie : acheteurs non primo-accédants.
  - Persona acheteur : Δ = 0,005 × prix (300 000 € → **1 500 €**) ; primo-accédant résidence principale : 0.
- `col_th_rs` (TH résidences secondaires, 2,6 Md€) : +10 % de majoration ≈ +0,26 Md€ [calcul]. Persona propriétaire d'une résidence secondaire : Δ = TH_RS × y.
- `col_contribution_residentielle` (rétablir une TH partielle sur les résidences principales) :
  - Rendement = c × N_RP, avec N_RP ≈ 31 M **[hypothèse à vérifier, Insee]** ; 100 €/foyer ≈ 3,1 Md€ [calcul].
  - Plafond historique : ≈ 21,8–22,2 Md€ (coût de la suppression).
  - Persona : tout ménage occupant → +c €/an (modulable selon le revenu).
- `col_cnracl` (sens charge) : taux 2027 40,65 % (base) contre 40 % (Sénat) → −0,4 Md€ pour les employeurs, +0,4 Md€ de déficit CNRACL (**recoupe les retraites**).

---

## Paramètres prêts pour le modèle

```json
{
  "constantes_fp": {
    "masse_salariale_D1_2025": 370.0, "D1_APUC": 184.9, "D1_Etat": 153.8, "D1_APUL": 97.0, "D1_ASSO": 88.2,
    "titre2_Etat_PLF2027": 164.1, "CAS_pensions_2027": 52.7, "cout_ETPT_Etat_horsCAS_k": 54.8,
    "agents_fin2024": 5876700, "agents_FPE": 2587400, "agents_FPT": 2039400, "agents_FPH": 1249900,
    "ETP_fin2024": 5804200, "part_contractuels": 0.24,
    "valeur_point_mensuelle": 4.92278, "IM_min": 366, "IM_min_PLF2027": 374, "SMIC_brut_2026": 1867.01, "SMIC_brut_dec2026": 1897,
    "cout_1pct_point_brut": 2.4, "cout_1pct_point_net": 1.5, "ratio_net_masse_salariale": 0.60,
    "GVT_solde_Etat_2027": 0.669, "inflation_2027": 0.018,
    "taux_net_sur_TIB": 0.79, "part_primes_defaut": 0.20
  },
  "constantes_coll": {
    "depenses_APUL_2025": 335.5, "deficit_APUL_2025": -15.6, "FBCF_APUL_2025": 70.7,
    "fonct_collectivites_2025": 209.49, "fonct_y_c_syndicats_2025": 221.23, "depenses_gestion_2025": 120.04,
    "concours_financiers_PLF2027": 53.9, "transferts_elargis_PLF2026": 155, "DGF_2026": 27.4,
    "TFB_produit_2025": 42.9, "part_menages_TF": 0.61, "taux_moyen_TFB_communal": 0.3718, "TF_moyenne_particulier": 1117,
    "part_TFPB_dans_avis": 0.80, "DMTO_dep_2025": 11.87, "effet_DMTO_5pct_an_plein": 0.95,
    "TH_RS_2025": 2.6, "absorption_transferts_a": 0.8, "net_norme_fonct": 0.65, "g_tend_fonct_2027": 0.022
  }
}
```

```
# id | plage | rendement Md€ (2027, année pleine sauf mention) | qui paie | règle persona

fp_point          | x ∈ [−1 ; +5] % (base 0 = gel 2027) | coût = 2.4 × x brut ; net 1.5 × x ; × 0.5 si au 1er juillet | État ≈ 42 %, collectivités ≈ 27 %, hôpitaux ≈ 31 % [hypothèse ancrée sur l'IFRAP pour l'État]
   persona fonctionnaire : TIB = IM × 4.92278 (ou 0.80 × brut si IM inconnu) ; Δbrut/mois = TIB × x/100 ; Δnet ≈ 0.79 × Δbrut
   coût du gel (affichage) : TIB × 1.8 % par mois en euros constants
fp_bas_grille     | k ∈ {0, 6, 8*} points en bas de grille | 0.45–0.47 (k = 8, avec SMIC) | État + employeurs | persona : si IM ≤ 374 → +k × 4.92278 €/mois brut, sinon 0
fp_points_uniformes | k ∈ [0 ; 10] points pour tous | ≈ 2.4 × k/5 [hypothèse IM moyen 500] | idem | persona : +k × 4.92278 €/mois brut
fp_effectifs      | x ∈ [−3 ; +1] % des effectifs (par versant si possible) | brut = 3.7 × x ; net = 0.60 × brut ; an1 = 0.4, an2+ = 1.0 | usagers, agents (diffus) | FPH : EXCLUSIF de sante_ondam_global
   variante non_remplacement r ∈ {0, 1/3, 1/2} des retraités État : ETP = r × 42 700/an ; brut = ETP × 54.8 k€ (hors CAS, cumulatif) ; net = 0.8 × brut (PAS 0.60 : la part pension est déjà exclue)
fp_temps_travail  | on/off (FPT → 1 607 h) | 0.86 (DGAFP) à 1.3 (Cour) SI les effectifs baissent ; sinon 0 | agents FPT | persona agent FPT : +Δh h/an, salaire horaire −Δh/1607
fp_gipa           | on/off (base off) | coût 0.3–1.0 [hypothèse] | État/employeurs | persona : max(0, TIB_an_debut × (1 + infl_4ans) − TIB_an_fin)
fp_psc            | c ∈ [−15 ; +15] €/mois | 12 × c × N_concernés (FPT + FPH : 0.39 par 10 €) | employeurs publics | persona agent couvert : +12 × c €/an
fp_sft_forfait    | on/off | 0.25 [projet Sénat] | agents avec enfants (hauts traitements) | non modélisable sans barème → diffus
fp_tpt_90         | on/off | 0.10 [projet Sénat] | agents en TPT | persona : −10 % du traitement pendant le TPT
fp_carence        | → voir 05 (0.29 pour 3 jours) | NE PAS COMPTER ICI

col_transferts    | T ∈ [−2 ; +6] Md€ | brut État T ; net APU = a × T (a = 0.8) | collectivités → usagers / contribuables locaux | diffus ; 20 % de la réaction alimente col_tf
col_cpeb          | {0, 1.5 (Sénat), 2.5 (PLF)} | idem × a | communes et EPCI riches, 60 % des départements | diffus (option « ma commune contribue »)
col_fctva         | {0 (Sénat), 2.1 (PLF)} | × a ; effet surtout sur l'investissement | investissement local / BTP | diffus
col_tva_ecretement| {0, 0.55} | × a | départements, EPCI | diffus
col_regions       | {0, 0.84, 0.88} | × a | régions (apprentissage, formation) | diffus
col_dgf_indexation| g_DGF ∈ [0 ; 2] % (PLF ≈ 0.5 %) | coût (g − 0.5 %) × 27.4 | État | diffus
col_fonct_norme   | g ∈ [0 ; 2.5] % (tendanciel 2.2 %) | (0.022 − g) × 214 (base 2026 = 209.5 × 1.022) ; 1 pt = 2.14 brut ; net × 0.65 | usagers locaux, agents FPT | diffus : économie / population
   NE PAS cumuler avec col_transferts au-delà de la part « fonctionnement » de la réaction
col_tf            | y ∈ [−10 ; +20] % du produit TFB | 0.429 × y (ménages 0.26 × y) | propriétaires, entreprises | persona propriétaire : Δ = 0.8 × TF_avis × y/100 (défaut 1 117 €)
col_dmto_5pct     | {expiration 2028*, pérennisation} | ±0.95 à partir de 2028 | acheteurs non primo-accédants | persona acheteur : 0.005 × prix ; primo-accédant 0
col_th_rs         | y ∈ [0 ; +50] % | 0.026 × y | propriétaires de résidences secondaires | persona : TH_RS × y/100
col_contribution_res | c ∈ [0 ; 300] €/foyer | c × 31 M [hypothèse] | ménages occupants | persona : +c €/an
col_cnracl        | taux 2027 ∈ {40.0 (Sénat), 40.65*} | ±0.4 sur les employeurs ; neutre pour les APU (déficit CNRACL) | employeurs locaux et hospitaliers | recoupe retraites
```

**Corrections à apporter dans `app.js`** :
1. « Point d'indice (gelé depuis juillet 2024) » → **juillet 2023**.
2. « 5,7 M d'agents » → **5,88 M (fin 2024)**.
3. Effectifs : net 0,70 → **0,60** ; an1 0,30 → **0,40** (défendable de 0,3 à 0,5).
4. Collectivités : 1 % ≈ 1,6 → **2,1 Md€** (base OFGL 209,5), ou renommer « hors prestations sociales » ; net 1,0 → **≈ 0,65** ; la source « 161,7 Md€ » est introuvable.

## Toujours incertain

1. **Masse salariale FPH** en Md€ (l'ASSO à 88,2 Md€ inclut les caisses) ; clé officielle de répartition des 2,4 Md€ par versant.
2. **Coût total de la PSC** (FPT, FPH) et taux de participation minimaux exacts après la loi 2025-1251 ; traitement fiscal et social de la participation employeur.
3. **Barème et coût total du SFT** ; scénarios de forfaitisation de la DGAFP.
4. **Coût d'une GIPA réactivée** après 4 ans de gel (le chiffre de 2023, 265 M€, n'est pas transposable) ; décompte exact des années sans GIPA (2024-2026 ou 2025-2027).
5. **Part des primes** dans la rémunération brute par versant et catégorie (règle persona si l'IM est inconnu).
6. Écart **Cour (1 564 h) / DGAFP (1 590 h)** sur la durée FPT ; coût unitaire implicite de la Cour (25 k€) contre 40–48 k€.
7. **Répartition de la CPEB** (communes 1,4 Md€ contre « > 1,9 Md€ ») ; écrêtement de la TVA 0,48 / 0,5 / 0,55 ; CNRACL 1,0 / 1,2 / 1,8 → 1,4 Md€.
8. **Votes en séance au Sénat** (à partir du 20 nov.) puis CMP et éventuel 49.3 : rien d'acquis au 21 nov. 2026.
9. Source de la base « 161,7 Md€ » du prototype ; total consolidé OFGL (annexe 2D) non extrait.
10. Montant de la PCH seule ; DMTO communaux ; nombre exact de résidences principales.
11. Paramètre d'absorption **a** et ventilation de la réaction des collectivités : calibrage empirique (épisode de baisse de la DGF 2014-2017) non fait.
12. Absences 2024 : chiffres DGAFP lus via la presse ; texte des 90 % en maladie ordinaire (LF 2025) non relu.

## Sources principales

- Insee IP 2094, emploi public 2024 : https://www.insee.fr/fr/statistiques/8732435
- Insee, dépenses par administration publique 2025 : https://www.insee.fr/fr/statistiques/2381404
- DGAFP, chiffres clés 2026 : https://www.fonction-publique.gouv.fr/files/files/publications/publications-dgafp/cc-2026-web.pdf
- DGAFP, rendez-vous salarial 8 juil. 2026 : https://www.cfdt-ufetam.org/wp-content/uploads/2026/07/rdv_salarial_2026_diapo_presentation.pdf
- IFRAP, PLF 2027 emplois de l'État : https://www.ifrap.org/etat-et-collectivites/encore-8-000-agents-en-plus-pour-letat-en-2027
- Acteurs publics (8 000 postes ; 2,4 Md€ ; 13 nov. ; Sénat SFT/TPT) : liens en A4, A8, A9
- OFGL, rapport 2026 : https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/OFGL/2026/Rapport%20OFGL%202026%20complet%20V24ao%C3%BBt2026.pdf
- Cour des comptes, finances publiques locales, juil. 2026 : https://www.vie-publique.fr/files/rapport/pdf/304033.pdf
- Sénat, avis RCT PLF 2027 : https://www.senat.fr/rap/a26-162-11/a26-162-11-syn.pdf ; rapport spécial PLF 2026 : https://www.senat.fr/rap/l25-139-325/l25-139-325-syn.pdf
- DGCL, note REI 2025 ; DGFiP, taxe foncière 2025 : liens en B4
- Maire-info 31090, 31134, 31153, 31285, 31286 ; Localtis (30 sept., 13 nov. 2026) ; Weka 220506, 218940
