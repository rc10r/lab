# 14 — Retraites : propositions de réforme (partis, think tanks, institutions), 2023 → nov. 2026

> Recherche du 22 novembre 2026. Objectif : présenter **neutralement** chaque option avec son porteur, son
> mécanisme, son chiffrage (déclaré et indépendant) et, quand c'est possible, un **réglage des leviers existants**
> du simulateur, sinon la description d'un **nouveau levier**.
> Tags : **[officiel]** = Cour des comptes, COR, CSR, DREES, Sénat/AN, textes ; **[estimation]** = think tank, presse,
> ou calcul de notre part (signalé « calcul ») ; **[déclaratif]** = chiffrage avancé par le porteur lui-même
> (même s'il vient d'un discours officiel ou d'un document de campagne).
> Complète `03-pensions-regles-leviers.md` (rendements par levier, IPP note 129, Cour 2025) sans le répéter :
> les rendements « génériques » d'un levier sont dans 03 §B ; ici on documente **qui propose quoi**.

---

## 0. Repères indispensables

### 0.1 Où en est-on au 22 novembre 2026

| Élément | Statut | Source |
|---|---|---|
| Réforme 2023 (64 ans, 43 ans) | **Suspendue** par la LFSS 2026 (décalage d'une génération ; 62 ans 9 mois pour 1964–65T1 ; 64 ans dès 1969) | 03 §0 ; COR RA 2026 [officiel] |
| Coût de la suspension | COR : ≈ 1,8 Md€/an 2027–2032 (système) ; CSR : ≈ 2 Md€ en 2030, **dette cumulée 13 Md€ 2026–2033** (DREES) ; sénatrice Aeschlimann (LR) : « 10 Md€ en tout 2026–2032 » | CSR avis 9/7/2026 [officiel] ; Public Sénat 4/11/2026 [déclaratif] |
| Conférence Travail Emploi Retraites (TER) | **Close le 18/9/2026** ; document final (~184 p.) des garants Combrexelle, Couderc, Ferracci remis au PM. Pas de chiffrage ; « voies de passage » : **âge d'équilibre**, cartographie de la pénibilité, pilotage paritaire, débat sur une capitalisation additive. Medef absent ; CGT, FO, FSU, Solidaires se dissocient | vie-publique 304660 ; AFP/Fortuneo [officiel] |
| PLFSS 2027, art. 35 (sous-indexation > 1 260 €, 4 Md€) | **Supprimé au Sénat** le 17/11 (329 voix contre 0). Le ministre Farandou se dit « prêt à suivre ». PLFSS adopté au Sénat le 18/11 ; **CMP le 26/11** | Public Sénat 17 et 18/11/2026 [officiel] |
| Sénat, réforme 2023 | Amendement adopté **rétablissant la réforme 2023** (+0,6 Md€ en 2027), contre l'avis du gouvernement | Public Sénat 18/11/2026 |
| PLF 2027, abattement 10 % | Plafond à 3 000 € supprimé à l'AN (15/10) ; PLF rejeté à l'AN (4/11). Au Sénat, amendement de la commission des finances **I-1106 : suppression totale de l'abattement sur les pensions**, présenté comme le financement de l'indexation complète | Économie Matin 20/11/2026 ; 03 §0 |
| Majoration +10 % pour 3 enfants → forfait (PLFSS 2027) | **Rejeté** par le Sénat | Public Sénat 18/11/2026 |

### 0.2 Leviers existants du simulateur (clés de `S0` dans `app/index.html`)

| Clé | Plage | Sens |
|---|---|---|
| `idx_mode` | `none` / `plfss` / `gel` / `sous` | Revalorisation 2027 des pensions de base (référence +1,7 %) |
| `idx_seuil` | 0–4 000 € brut/mois | Seuil de pension totale au-delà duquel on gèle/sous-indexe |
| `idx_pts` | 0,1–1,7 pt | Points de sous-indexation (mode `sous`) |
| `idx_scope` | `totale` / `part` | Toute la pension ou la seule part au-dessus du seuil |
| `idx_compl` | bool | Inclure Agirc-Arrco |
| `rab_seuil`, `rab_taux` | 2 000–6 000 € ; 0–30 % | Contribution sur la part de pension au-dessus du seuil |
| `csg_delta`, `csg_med` | 0–1,7 pt ; bool | Hausse du taux normal (8,3 %) ; alignement du taux médian |
| `abat` | `none` / `plaf3000` / `forfait` / `suppr` | Abattement fiscal de 10 % |
| `age` | −1 à +2 ans (pas 0,25) | Décalage de l'AOD par rapport à la loi actuelle (post-suspension) |
| `cot` | 0 à +2 pts | Cotisations vieillesse |
| Hors bloc retraites | `csg_all` (−1..+2 pt), `pfu` (30–36 %), `zuc_taux`, `cdhr`, `dmtg`, `ag_sortie` (allègements, 1,9–3 SMIC), `ag_compl` | Utiles pour les propositions « financer les retraites par le capital / les exonérations » |

### 0.3 Nouveaux leviers que les propositions exigent (récapitulatif, détails en §10)

`duree` (durée requise), `age` élargi à −4 (retour à 60 ans), `aad` (âge d'annulation de la décote), `decote_taux`,
`idx_pluri` (sous-indexation pluriannuelle / coefficient de soutenabilité), `crds_ret` (CRDS des retraités),
`cap_pilier` (pilier de capitalisation et son financement), `fp_align` (règles FP), `fp_cot` (taux salarial FP),
`fp_actives` (catégories actives), `reversion`, `egal_sal` (égalité salariale), `cot_deplaf` (cotisation au-delà du PASS),
`cot_capital` (cotisation sur revenus financiers), `transfert_asso` (Unédic, réserves Agirc-Arrco/FRR : neutre APU).

### 0.4 Pièges de périmètre (à afficher dans l'interface)

- **Système de retraite vs APU** : Cour 2025, AOD +1 an = **+8,4 Md€ (système) / +17,7 Md€ (APU)** en 2035. Ne pas mélanger.
- **Suspension** : 1,8 Md€/an (COR, système) ≠ 3 Md€ en 2027 (gouvernement, tous régimes) ≠ 0,6 Md€ en 2027 (Sénat, rétablissement).
- **IPP note 129** suppose 2,5 % d'inflation, le simulateur 1,7 % → multiplier les variantes IPP par ≈ 0,68 (03 §B1).
- **Transferts internes aux ASSO** (Unédic → retraites, réserves Agirc-Arrco ou FRR → Cnav) : améliorent le solde **affiché** du système, **pas le solde public (APU, Maastricht)**.
- **Capitalisation obligatoire** : selon Fipeco, des primes obligatoires versées à des fonds individuels ne sont pas comptées en prélèvements obligatoires mais en ont les effets ; la transition crée un double financement.
- **Chiffrages déclaratifs non additifs** : âge et durée interagissent ; les effets Cour 2025 ±1 an ne s'additionnent pas linéairement.

---

## 1. Âge et durée d'assurance

### 1.1 Rassemblement national — réforme présentée le 17/11/2026 (Marine Le Pen, Jordan Bardella, J.-P. Tanguy)

- **Mécanisme** : départ de **60 à 62 ans** en 5 paliers de 6 mois selon l'âge d'entrée dans la vie active ; **40 annuités** (160 trimestres) pour un début avant 20 ans, **42** (168) après 23 ans ; paliers intermédiaires non détaillés. Carrières longues conservées si plus favorables ; taux plein à 67 ans et 8 trimestres enfants maintenus. Abrogation de la réforme 2023 au **1/1/2028**, montée en charge jusqu'en 2032.
- **Contreparties annoncées** : décote portée à **5 % par trimestre manquant, plafonnée à 50 %** (≈ +2,7 Md€) ; un trimestre = au moins un mi-temps sur le trimestre (au lieu de 150 h au SMIC) ; moins de droits au titre du chômage ; « plancher de 160 trimestres » (≈ +5,8 Md€) ; majoration de 10 % pour 3 enfants supprimée pour les pères, portée à 12 % pour les mères ; **moitié des excédents de l'Unédic** affectée aux retraites ; **suspension de l'APA et de l'ASPA au-delà de 3 000 € de pension** (Unédic + allocations : ≈ 9,7 Md€).
- **Chiffrage** : coût brut **18,6 Md€ en 2032**, **solde net +4,7 Md€ en 2032** [déclaratif]. En septembre 2026, la candidate chiffrait sa réforme à **9 Md€/an en année pleine** [déclaratif, version antérieure]. Jordan Bardella : retour à 62 ans + 42 annuités ≈ 14,3 Md€/an (24matins, non vérifié) [déclaratif].
- **Contrôle de cohérence [calcul]** : la somme des postes publiés (5,8 + 2,7 + 9,7 = 18,2 Md€) est inférieure au coût brut de 18,6 Md€. Les postes qui portent le solde à +4,7 Md€ (validation des trimestres, droits chômage, majorations) ne sont pas chiffrés publiquement. L'**ASPA** est déjà soumise à condition de ressources (plafond 1 043,59 €/mois pour une personne seule). L'APA relève de l'autonomie, pas des retraites. L'affectation des excédents de l'Unédic est **neutre pour le solde APU**.
- **Chiffrage indépendant** : aucun sur la version de nov. 2026. Pour la version 2024 (abrogation + 60 ans avant 20 ans), Institut Montaigne : **31,5 à 44,7 Md€/an en 2027** (34,7 au centre, régime général) [estimation]. Une source de presse cite « 23 à 38 Md€ » sans origine identifiée.
- **Qui supporte** : carrières incomplètes (décote ×4), temps partiels courts, chômeurs ; pères de familles nombreuses ; gagnants : débuts de carrière précoces.
- **Statut** : programme présidentiel. PPL d'abrogation déposée en 2024 (n° 284, rejetée).
- **Simulateur** : partiellement `age=-1` (pour les débuts après 20 ans, le retour à 62 ans vaut −2 ans à terme, **hors plage**). Le reste demande `age` élargi, `duree=-1 à -2 ans`, `decote_taux=5 %/trim`, `transfert_asso`.
- Sources : https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen ; https://www.economiematin.fr/?p=242342 ; https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/abroger-la-reforme-des-retraites-et-pour-ceux-ayant-commence-a-travailler-avant-20-ans-partir-a-40-annuites-de-cotisations

### 1.2 La France insoumise / NFP (Jean-Luc Mélenchon)

- **Mécanisme** : abrogation 2023 → **62 ans « dans un premier temps »**, puis **60 ans avec 40 annuités** « le plus vite possible » ; pension au prorata possible à 60 ans ; minimum de pension = SMIC pour une carrière complète ; minimum vieillesse au seuil de pauvreté ; indexation de toutes les pensions. Financement mis en avant : égalité salariale femmes-hommes (« euro pour euro »), hausse des salaires, recettes du contre-budget (ISF climatique 10, fin de la flat tax 9, Zucman 15, successions 20, niches 22 Md€).
- **Chiffrage** : retour à 62 ans **≈ 9 Md€** dans le « budget rectificatif 2027 » LFI du 14/10/2026 (106,4 Md€ de recettes, 81,7 Md€ de dépenses nouvelles) [déclaratif]. Le chiffrage complet est annoncé pour début 2027.
- **Chiffrages indépendants** : annulation de la réforme 2023 : **9,7 Md€ en 2030** (Montaigne 2026, système) ; 8,2 Md€ en 2027 (Montaigne 2024) ; Cour 2025 : la réforme 2023 rapporte ≈ 10 Md€ d'ici 2030 [officiel]. Public Sénat attribue à la Cour « 10,4 Md€/an en 2035 » pour le retour à 62 ans : **chiffre non retrouvé** dans le rapport de février 2025. **Programme NFP 2024 complet** (60 ans, MiCo au SMIC, RSA validé) : **58 Md€/an en 2027 (49–67)** (Montaigne) [estimation]. Retour à 60 ans : **> 80 Md€/an en 2030** pour les APU avec effets indirects, ≈ 50 Md€ de coût direct (Montaigne 2026) [estimation].
- **Égalité salariale** : selon la DREES (via le document TER), combler l'écart inexpliqué (≈ 4 %) apporterait **+4,2 Md€ de recettes** et **+3,1 Md€ de solde vers 2030**, effet qui s'annule après 2040 [officiel]. L'affirmation « euro pour euro » de LFI n'a pas de chiffrage publié ; elle suppose un alignement complet des salaires, au-delà de l'écart inexpliqué.
- **Statut** : programme ; contre-budget.
- **Simulateur** : 62 ans = `age=-1` (générations 1964–68) à `-2` (1969+, hors plage) ; 60 ans = `-4` (hors plage) + `duree` ; `egal_sal` ; recettes via `zuc_taux`, `pfu`, `dmtg`.
- Sources : https://lcp.fr/actualites/contre-budget-lfi-propose-1064-milliards-d-euros-de-recettes-supplementaires-et-817 ; https://www.publicsenat.fr/actualites/politique/presidentielle-2027-jean-luc-melenchon-table-sur-106-milliards-de-recettes-supplementaires-et-82-milliards-de-depenses-nouvelles-pour-2027 ; https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/abroger-la-reforme-des-retraites-restaurer-la-retraite-a-60-ans-en-prenant-en-compte-le-rsa-en-portant-le-minimum-contributif-au-smic

### 1.3 Parti socialiste et primaire sociale-démocrate

- **PS, projet du 22/4/2026** : abrogation 2023 ; **62 ans**, « pas le critère central » ; **43 annuités réductibles** selon la pénibilité et les carrières hachées ; répartition maintenue. Contre-budget de Blois (août 2026) : négociation « pour le retour et le financement de la retraite à 62 ans », −2,9 Md€ d'exonérations de cotisations, Zucman 15 Md€, PFU de 30 à 32 %. **Pas de chiffrage du volet retraites** [déclaratif].
- **Raphaël Glucksmann (Place publique)** : abrogation 2023, réforme fondée sur la pénibilité et l'espérance de vie, **Haut Conseil du pilotage des retraites**, convergence des régimes ; pas d'âge fixé, pas de chiffrage.
- **François Hollande (livre, sept. 2026)** : âge « aux alentours de 63 ans » en 2028, durée indexée sur l'espérance de vie (à la main des partenaires sociaux), capitalisation sans toucher aux recettes de la répartition.
- **Philippe Brun (PS)** : forte dose de **capitalisation publique** gérée par les syndicats.
- **Simulateur** : retour à 62 ans comme LFI ; durée modulée = `duree` + nouveau `penibilite` (non chiffré).
- Sources : https://lcp.fr/actualites/smic-retraites-immigration-le-ps-presente-un-projet-de-144-pages-pour-preparer-2027 ; https://www.publicsenat.fr/actualites/politique/retraite-a-62-ans-900-euros-de-plus-pour-les-bas-salaires-economies-reduites-a-21-milliards-deuros-lautre-chemin-du-ps-pour-le-budget ; https://lcp.fr/actualites/presidentielle-que-proposent-les-candidats-a-l-elysee-sur-les-retraites-441751

### 1.4 Les Écologistes (Marine Tondelier)

- **Mécanisme** : abrogation immédiate → 62 ans ; **60 ans** en priorité pour les débuts précoces et les métiers pénibles ; référence à la durée plutôt qu'à l'âge (Votons 2027).
- **Financement** : récupérer **10 % d'exonérations de cotisations patronales estimées à 77 Md€**, soit ≈ 7,7 Md€ [calcul sur un déclaratif rapporté par la presse, source secondaire].
- **Simulateur** : `age=-1` ; financement approché par le levier allègements (`ag_sortie` abaissé ; valeur à calibrer pour ≈ 7,7 Md€).
- Sources : https://www.parlons-politique.fr/actualite-nationale/retraites-ce-que-les-choix-des-candidats-changeraient-concretement-pour-lage-de-depart-et-le-montant-des-pensions_28210/ ; https://votons-2027.fr/themes/retraite

### 1.5 PCF (Fabien Roussel)

- **Mécanisme** : retour à **60 ans** (programme 2022 : taux plein, 75 % du revenu net, plancher 1 200 € net). Le 17/11/2026, capitalisation **facultative** acceptée, **obligatoire refusée**. Financement : cotisations sur les revenus financiers et dividendes, « 30 Md€ tout de suite » (déclaration de **2019**, non actualisée) ; Ian Brossat : la mesure « coûte 40 Md€ » [déclaratif].
- **Statut** : programme 2027 non détaillé.
- **Simulateur** : `age=-4` (hors plage) ; `cot_capital` (nouveau levier) ou `pfu` en approximation.
- Sources : https://www.economiematin.fr/?p=242325 ; https://www.publicsenat.fr/actualites/politique/retraites-roussel-pcf-juge-possible-de-recuperer-tout-de-suite-30-milliards-d ; https://www.publicsenat.fr/article/politique/presidentielle-la-retraite-a-65-ans-n-est-pas-soutenable-humainement-defend-ian

### 1.6 Horizons (Édouard Philippe) — 29/9/2026, puis projet global en 142 mesures (date de présentation non vérifiée)

- **Mécanisme** : reprendre la réforme 2023 (64 ans, 43 ans), puis **65 ans et 45 annuités en moins de 10 ans** ; âge d'annulation de la décote maintenu à 67 ans ; « un Français sur trois » partirait entre 60 et 64 ans (carrières longues, pénibilité) ; âges dérogatoires santé et handicap inchangés (55, 60, 62 ans). Ensuite : pilotage confié aux partenaires sociaux avec **règle d'or d'équilibre**. Capitalisation : **fonds collectif obligatoire « neutre sur le coût du travail »** et généralisation du PER avec **abondement de l'État de 500 €** au premier contrat de travail.
- **Chiffrage** : **30 Md€ en année pleine** pour le volet paramétrique [déclaratif, périmètre non précisé].
- **Repères indépendants [officiel, Cour 2025, horizon 2035]** : AOD +1 an = +8,4 (système) / +17,7 Md€ (APU) ; durée +1 an = +5,2 / +9,7 Md€. Ces effets ne s'additionnent pas et n'ont été chiffrés que pour ±1 an ; aucun chiffrage indépendant de la combinaison 65 ans + 45 annuités n'a été trouvé.
- **Qui supporte** : actifs nés après le milieu des années 1960, surtout les carrières tardives (diplômés) ; le maintien de l'âge d'annulation à 67 ans touche les carrières incomplètes.
- **Simulateur** : `age=+1` + `duree=+2 ans` (nouveau levier) ; capitalisation via `cap_pilier`.
- Sources : https://www.publicsenat.fr/actualites/politique/reculer-ou-avancer-lage-legal-avec-ou-sans-capitalisation-ce-que-proposent-les-principaux-candidats-a-lelection-presidentielle-sur-les-retraites ; https://www.moneyvox.fr/retraite/actualites/110563/reforme-des-retraites-depart-a-65-ans-45-annuites-de-cotisation-edouard-philippe-devoile-son-projet-de-reforme-des-retraites ; https://www.publicsenat.fr/actualites/politique/capitalisation-suppression-de-250-000-postes-de-fonctionnaires-autonomie-des-ecoles-fin-des-35-heures-aides-pour-les-familles-edouard-philippe-presente-son-projet-massif-et

### 1.7 Les Républicains (Bruno Retailleau) — 22/9/2026

- **Mécanisme** : **âge minimal de départ 63 ans** (non indexé) ; **taux plein automatique à 65 ans** même sans tous les trimestres (âge d'annulation de la décote ramené de 67 à 65 ans, puis indexé sur l'espérance de vie) ; **décote de 7 % par an** avant 65 ans ; carrière complète commencée jeune : taux plein à 63 ans, avec exonération de cotisations pour continuer jusqu'à 65 ans ; pénibilité négociée. Capitalisation pour les **nouveaux entrants**, 25 à 30 % de leur retraite « dans un premier temps », alimentée par **0,5 pt salarié + 0,5 pt employeur** issus de baisses de cotisations ; suppression du forfait social.
- **Chiffrage** : **40 Md€ d'économies cumulées sur 5 ans** [déclaratif]. Pas de chiffrage indépendant.
- **Point d'attention [calcul]** : si le point de cotisation fléché vers la capitalisation est pris sur les cotisations vieillesse, la répartition perd ≈ 6–7 Md€/an (1 pt ≈ 6,2 à 7,1 Md€, 03 §B5), sauf compensation. Les articles ne précisent pas l'assiette.
- **Positions récentes** : demande de rétablir la réforme 2023 dans le PLFSS 2027 ; au Sénat, la majorité LR-centriste a voté ce rétablissement (+0,6 Md€ en 2027) et supprimé la sous-indexation de l'art. 35.
- **Simulateur** : pas de correspondance directe (l'âge passe de 64 à 63 ans, mais une décote de 7 %/an s'applique jusqu'à 65 ans) → `aad=65`, `decote_taux=7 %/an`, `age=-1` ; `cap_pilier` avec `cot=-1` côté répartition.
- Sources : https://lcp.fr/actualites/retraites-bruno-retailleau-veut-un-age-minimal-de-depart-a-63-ans-et-un-taux-plein-a-65 ; Public Sénat (synthèse candidats, ci-dessus)

### 1.8 Renaissance / EPR (Gabriel Attal)

- **Mécanisme** : **suppression de l'âge légal** ; seule la durée compte, avec une « vraie décote » et une « vraie surcote » ; **condition de montant minimal de pension** pour liquider ; **système universel** (« un euro cotisé ouvre les mêmes droits »), régimes convergents ; « vrai pilier de capitalisation » ; **1 000 € versés par l'État à chaque naissance** sur un compte de capitalisation.
- **Chiffrage** : compte de naissance **0,66 Md€/an** [déclaratif]. Pas de chiffrage global.
- **Statut** : PPL annoncée en novembre 2025, amendement au PLF 2026 (« fonds de capitalisation retraite ») ; programme présidentiel.
- **Simulateur** : nouveaux leviers `aad`, `decote_taux`, `cap_pilier` (dépense d'État 0,66 Md€/an).
- Sources : https://lcp.fr/actualites/retraites-avant-le-debat-sur-la-suspension-de-la-reforme-gabriel-attal-prone-une ; https://placement.meilleurtaux.com/retraite/actualites/2026-mai/plan-de-gabriel-attal-retraites-supprimer-age-legal-instaurer-place-modele-hybride.html

### 1.9 Reconquête (Éric Zemmour)

- **Mécanisme** : 2022, **64 ans d'ici 2030** et alignement public-privé. En 2026, selon la presse : **64 ou 65 ans**, capitalisation progressive (CNews, 3/10/2026). **Faible confiance** : sources secondaires contradictoires, programme 2027 non lu.
- **Simulateur** : `age=0` à `+1`, `cap_pilier`.
- Source : https://www.parlons-politique.fr/actualite-nationale/retraites-ce-que-les-choix-des-candidats-changeraient-concretement-pour-lage-de-depart-et-le-montant-des-pensions_28210/

### 1.10 Gouvernement Lecornu et Sénat (suspension, puis rétablissement voté au Sénat)

- **Suspension (LFSS 2026)** : coût 0,4 Md€ (2026) / 1,8 Md€ (2027) pour le système ; COR ≈ 1,8 Md€/an 2027–2032 ; **3 Md€ en 2027 tous régimes** (S. Lecornu) [officiel, périmètres différents].
- **Rétablissement voté au Sénat (18/11/2026)** : **+0,6 Md€ en 2027** [déclaratif, Sénat]. Écart avec 1,8 Md€ (COR) : année de montée en charge vs régime de croisière.
- **Simulateur** : nouvelle option `suspension: maintenue | levée` ; levée = +0,6 Md€ en 2027, ≈ +1,8 Md€/an 2028–2032, 0 dès 2033.

### 1.10 bis MoDem (François Bayrou) — « conclave » 2025 et positions

- **Conclave (février–juin 2025)** : concertation des partenaires sociaux voulue par F. Bayrou, alors Premier ministre ; **échec sans accord**. Le Medef a refusé de toucher aux 64 ans ; FO, la CGT et l'U2P sont partis avant la fin. Aucun chiffrage de l'âge pivot ni des variantes de décote n'a été publié (03 §B4).
- **Retombées dans la LFSS 2026** : trimestres enfants (2, par décret) comptés pour les carrières longues (§9) ; SAM des mères sur 24 ans (1 enfant) ou 23 ans (2 et plus), renvoyé à un décret **dont la publication n'est pas confirmée** (§8) ; puis suspension de la réforme 2023 par le gouvernement Lecornu.
- **Plan budgétaire Bayrou (juillet 2025)** : « année blanche » 2026 (gel des pensions de base) et remplacement de l'abattement par un forfait de 2 000 €. **Abandonné** (§2, §3).
- **Diagnostic de 2022** (Bayrou, Haut-commissaire au Plan) sur un « déficit caché » : voir §11.
- **2027** : pas de programme retraites MoDem distinct trouvé.
- Source : https://www.info.gouv.fr/actualite/conclave-sur-la-reforme-des-retraites-francois-bayrou-souligne-les-avancees ; 03 §B4

### 1.11 Conférence Travail Emploi Retraites (garants, document final de sept. 2026)

- **« Âge d'équilibre »** : conserver l'AOD comme plancher ; un âge de référence remplace l'âge du taux plein ; décote en deçà et surcote au-delà, asymétriques (neutralité actuarielle) ; taux et écart à l'AOD **non fixés** (« choix de société »). La durée requise ne sert plus qu'à proratiser.
- **Pénibilité** : cartographie interprofessionnelle des métiers exposés, points de prévention ; jusqu'à **2 ans** de retraite anticipée pour une incapacité ≥ 10 % constatée.
- **Pilotage** : plus de place aux partenaires sociaux (modèle Agirc-Arrco), règle d'or à concerter.
- **Chiffrage** : aucun.
- **Simulateur** : `aad` + `decote_taux` (l'âge d'équilibre revient à fixer ces deux paramètres).
- Source : https://www.vie-publique.fr/files/rapport/pdf/304660.pdf

---

## 2. Niveau des pensions (indexation, modération)

| Proposition | Porteur, date | Mécanisme | Chiffrage | Statut | Leviers |
|---|---|---|---|---|---|
| Sous-indexation > 1 260 € (art. 35) | Gouvernement Lecornu, PLFSS 2027 (oct. 2026) | Base seule ; pension totale > 1 260 € ; paliers 1 260–2 034 € | **4 Md€** (gel) ; 3,4 Md€ (illustration étude d'impact) [officiel] | **Supprimé au Sénat** le 17/11 ; CMP le 26/11 | preset existant `idx_mode=gel, idx_seuil=1260` ou `idx_mode=plfss` |
| Variante Sénat (commission, 4/11) | Commission des affaires sociales du Sénat | Indexation pleine jusqu'à **1 500 €** | non chiffré | Abandonnée en séance (indexation complète) | `idx_mode=gel, idx_seuil=1500` |
| Indexation complète + suppression de l'abattement | Majorité sénatoriale LR-centriste (17–18/11/2026) | Art. 35 supprimé (coût ≈ 4 Md€) compensé par l'amendement PLF I-1106 | abattement : 5,8 Md€ (Cour, 2027 année pleine) / 5,4 (IPP) | Voté (PLFSS) ; PLF en cours | `idx_mode=none, abat=suppr` |
| **Non-revalorisation 2027 des prestations hors minima** | **Cour des comptes, 9/11/2026** (mesure 1) | Gel au 1/1/2027 des pensions de base (État et autres), des PF et des aides au logement ; sans rattrapage ; complémentaires exclues | Brut pensions **1,3 (État) + 4,6 (autres base) = 5,9 Md€** (inflation 1,8 %) ; total net mesure 1 **4,8 Md€ en 2027, 5,2 Md€ en année pleine** (retour IR-CSG ≈ 25 %) [officiel] | Proposition | `idx_mode=gel, idx_seuil=0, idx_scope=totale, idx_compl=false` (part pensions ≈ 4,4 Md€ net [calcul : 5,9 × 0,75]) |
| Coefficient de soutenabilité | Cour des comptes, 9/11/2026 (levier 9) | Revalorisation des pensions de base par voie réglementaire avec un coefficient, sur le modèle de l'Agirc-Arrco (−0,4 pt/an) ou de l'Allemagne | non chiffré ; repère : 0,4 pt × 2,7–2,9 ≈ **1,1–1,2 Md€ la 1re année, cumulatif** [calcul] | Levier à moyen terme | `idx_mode=sous, idx_seuil=0, idx_pts=0.4` + `idx_pluri` |
| Sous-indexation cumulée ≥ 2 pts d'ici 2030 | **Comité de suivi des retraites**, avis 9/7/2026 | Toutes pensions ; « un peu plus de 2 % » cumulés sur 4 ans ramènerait le système à l'équilibre en 2030 (déficit projeté 6,8 Md€), mais pas les seuls régimes de base (−12 Md€) | ordre de grandeur **≈ 8,4 Md€ brut en 2030** (2 × 4,2 Md€/pt tous régimes) ; ≈ 6,7 Md€ net (×0,8) [calcul] | Recommandation | `idx_mode=sous, idx_seuil=0, idx_pts=0.5, idx_compl=true` + `idx_pluri` (4 ans) |
| Modération des pensions : quasi-désindexation sur le quinquennat | **Institut Montaigne**, Repères, oct. 2026 | Recalcul « pension compatible avec l'équilibre » à la liquidation, sous-indexations successives avec un plafond ; à terme, indexation sur les salaires corrigée du ratio cotisants/retraités ; moitié de l'effort affectée au déficit, moitié à la baisse des cotisations des jeunes | non chiffré | Recommandation | `idx_mode=gel, idx_seuil=0` (an 1) + `idx_pluri` + `cap_pilier` |
| Pilotage sur le niveau de vie relatif | **Institut Avant-garde**, juin 2026 | Cible de niveau de vie relatif retraités/actifs, modulation des taux de remplacement | **3,5 Md€** [estimation] | Rapport | `idx_mode=sous` (approx.) ; nouveau `pilotage` |
| Indexation ½ inflation + rattrapage < SMIC | Laurent Wauquiez (DR), « compromis » LFSS 2025 (nov. 2024) | +0,9 % au 1/1 pour tous ; au 1/7, seconde revalorisation et compensation pour les pensions totales < SMIC net (1 426 €) | gouvernement : report de 6 mois = 3,6 Md€ ; compromis non chiffré dans la source | Historique (LFSS 2025) | `idx_mode=sous, idx_pts=0.9, idx_seuil=1430` (approx. ; pas de 10 €) |
| Année blanche 2026 | Bayrou (MoDem), plan juillet 2025 ; PLFSS 2026 art. 44 | Gel 2026, puis −0,9 pt en 2027 et −0,4 pt/an 2028–2030 | IPP 3,0 Md€ ; OFCE 3,7 Md€ ; CSR : 2,7 Md€ en 2027, 7,5 Md€ en 2029 [estimation/officiel] | **Abandonné** (+0,9 % au 1/1/2026) | `idx_mode=gel, idx_seuil=0` (an 1) |
| Indexation de toutes les pensions | LFI (contre-budget oct. 2026) ; RN (2024) | Inflation pour tous (droit commun) | Montaigne 2024 : coût de l'indexation stricte 27,4 Md€ sur 3 ans (scénario médian) vs pratiques passées [estimation] | Programme | `idx_mode=none` (= référence du simulateur) |
| Sous-indexation de 0,8 pt de l'Agirc-Arrco | Gouvernement (hypothèse intégrée au budget 2027, selon iFRAP) | Décision des partenaires sociaux | **0,4 Md€** [estimation iFRAP, non recoupée ; l'Agirc-Arrco a revalorisé de +1,4 % au 1/11/2026] | Hypothèse | `idx_compl=true` |

Variantes de **ciblage** chiffrées par l'IPP (note 129, sept. 2026) : gel au-delà de 2 000 € = 2,8 Md€ net ; au-delà de 3 000 € = 1,2 ; au-delà de la médiane = 3,7 ; −1 pt au-delà de la médiane = 1,5 ; désindexation complète = 5,2 Md€ net. Inflation supposée 2,5 % → ×0,68 dans le simulateur (03 §B1). Sources : https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies ; https://www.vie-publique.fr/files/rapport/pdf/304047.pdf ; https://www.publicsenat.fr/actualites/politique/retraites-le-senat-vote-lindexation-complete-des-pensions-sur-linflation-en-2027 ; https://www.publicsenat.fr/actualites/economie/revalorisation-des-pensions-une-majorite-de-retraites-seront-perdants-avec-la-proposition-de-laurent-wauquiez ; https://www.institutavantgarde.fr/wp-content/uploads/2026/06/IAG_Lajustement_sans_les_larmes_SYNTHESE.pdf

---

## 3. Prélèvements sur les retraités (CSG, abattement, CRDS, contribution des retraités aisés)

| Proposition | Porteur, date | Chiffrage | Leviers |
|---|---|---|---|
| **Suppression de l'abattement de 10 %** | Cour des comptes 9/11/2026 (alternative à la mesure 1) ; majorité sénatoriale (PLF 2027, amendement I-1106, 18/11/2026) ; Institut Montaigne (oct. 2026) ; Institut Avant-garde (juin 2026) ; Fondapol (2024, recyclé vers la capitalisation) | Cour : **7,3 Md€ en 2027, 5,8 Md€ en année pleine** (coût 2027 de l'abattement) ; 28 % du coût va au dernier décile [officiel]. IPP : 5,4 Md€ [estimation]. IAG : **4,4** ; Fondapol : 4,5 (valeur 2025) [estimation] | `abat=suppr` |
| Plafond de l'abattement à 3 000 € | Gouvernement, PLF 2027 art. 3 | 0,88 / 1,1 / 1,4 Md€ selon les sources (03, 12) | `abat=plaf3000` |
| Forfait de 2 000 € par retraité | Bayrou (2025) ; amendement Juvin PLF 2026 | 1,2 Md€ (gouv.) ; **0,92 Md€ en croisière, 62 % sur les deux derniers déciles de RFR** (amendement Juvin) [déclaratif] | `abat=forfait` |
| Alignement de la CSG des retraités sur les actifs (9,2 %) | **Institut Montaigne** (suppression des taux réduits, oct. 2026) ; **Institut Avant-garde** (« harmoniser », juin 2026) ; IPP note 129 (variante) | IPP : 6,6 et 8,3 → 9,2 % = **4,2 Md€** ; 8,3 → 9,2 % seul = 1,5 Md€ [estimation]. IAG : **1,9 Md€** (périmètre exact non précisé ; proche de la variante « taux normal seul ») [estimation] | `csg_delta=0.9, csg_med=true` (Montaigne) ; `csg_delta=0.9, csg_med=false` (≈ IAG) |
| Transfert de la dette sociale vers les retraités (hausse de CRDS) | **Institut Montaigne**, oct. 2026 | non chiffré. Repère [calcul grossier] : +0,1 pt de CRDS sur les seules pensions imposables à la CRDS (≈ 350–400 Md€ d'assiette) ≈ 0,35–0,4 Md€ | nouveau `crds_ret` (Δ pt × assiette des pensions soumises à CRDS) |
| Contribution spécifique sur les hautes pensions (« taxe sur les retraités aisés ») | Aucun porteur 2023–2026 trouvé avec un paramétrage chiffré. Proches : PLFSS 2026, amendements sur les **retraites chapeau** (contribution de 24 % au-delà de 24 000 €/an de rente, proposition de la porter à 40 %) ; R. Lescure (2025) : « contribution des retraités aisés » via une indexation modérée | non chiffré | `rab_seuil`, `rab_taux` (preset « Cibler les retraités aisés ») |

Sources : https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html ; https://www.economiematin.fr/?p=243090 ; https://www.institutmontaigne.org/npp-admin/uploads/notes/retraite-les-reperes-de-montaigne-6abb8579121a1408751536.pdf ; https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/3419

---

## 4. Cotisations et recettes

| Proposition | Porteur | Mécanisme | Chiffrage | Leviers |
|---|---|---|---|---|
| Hausse générale des cotisations vieillesse | Aucun grand parti ne la met en avant. Le CSR ne peut pas la proposer (plafond de 28 % fixé par décret en 2014) | +x pt | Cour 2025 : **4,8–7,6 Md€/pt** ; vieillesse plafonnée 6,2 / déplafonnée 7,1 Md€ [officiel] | `cot` |
| Cotisations sur les revenus financiers et dividendes | PCF (Roussel, déclaration 2019, reprise en 2026) | Assiette élargie au capital | « 30 Md€ » [déclaratif, 2019] | nouveau `cot_capital` ; approximation `pfu` |
| Réduire les exonérations de cotisations patronales | Écologistes (10 % de 77 Md€ ≈ 7,7) ; PS (−2,9 Md€, contre-budget 2026) ; LFI (aides aux entreprises) | Recentrage des allègements | déclaratifs | `ag_sortie` (bloc allègements) |
| Relever ou supprimer le plafond (PASS) des cotisations vieillesse | Pas de porteur chiffré trouvé | Cotisation vieillesse déplafonnée sur la part > PASS | Repère [calcul] : écart entre 1 pt déplafonné et 1 pt plafonné ≈ **0,9 Md€ par point** sur la part au-delà du PASS (7,1 − 6,2) | nouveau `cot_deplaf` |
| Aligner le taux salarial des fonctionnaires d'État sur le privé | **Cour des comptes**, sept. 2026 (recommandation 1, dès 2027) | 11,10 % → 11,31 % | **+0,14 Md€** [officiel] | nouveau `fp_cot` |
| Égalité salariale femmes-hommes | LFI (financement de la retraite à 60 ans) ; garants TER (sept. 2026) | Combler l'écart inexpliqué (≈ 4 %) | **+4,2 Md€ de recettes, +3,1 Md€ de solde vers 2030**, effet nul après 2040 (DREES, modèle Trajectoire) [officiel] | nouveau `egal_sal` |
| Affecter la moitié des excédents de l'Unédic | RN (17/11/2026) | Transfert entre ASSO | inclus dans les 9,7 Md€ RN [déclaratif] ; **neutre APU** | nouveau `transfert_asso` |
| Ponction sur les réserves de l'Agirc-Arrco (91,2 Md€ fin 2025) | Option évoquée par des ministres du Travail (≈ 1 Md€, OFCE) ; Fondapol (pour la capitalisation) | Transfert | **neutre APU** | `transfert_asso` |
| Recettes générales (Zucman, PFU, successions) affectées | LFI, PS | Fiscalité du capital | voir 12 | `zuc_taux`, `pfu`, `dmtg` |

Sources : https://www.vie-publique.fr/files/rapport/pdf/304718.pdf ; https://www.vie-publique.fr/files/rapport/pdf/304660.pdf ; https://ofce.sciences-po.fr/blog/excedent-agirc-arrco-vs-deficit-cnav-une-mutualisation-entre-regimes-de-retraite-est-elle-legitime/

---

## 5. Capitalisation

| Porteur, date | Mécanisme | Financement annoncé | Chiffrage | Statut |
|---|---|---|---|---|
| **RN** (17/11/2026, avec l'UDR) | Pilier **obligatoire et universel**, d'abord pour les actifs de 52 ans au plus ; fonds de « quasi 900 Md€ en une génération » ; ≈ 500 €/an par compte (Acteurs publics) | Fonds existants « logement et formation professionnelle » ; « sans hausse de prélèvements » | mécanisme non détaillé [déclaratif] | Programme |
| **Horizons** (sept. 2026) | Fonds collectif obligatoire + PER généralisé | Abondement de l'État de 500 € au premier contrat ; « neutre sur le coût du travail » | non chiffré | Programme |
| **LR** (sept. 2026) | Nouveaux entrants, 25–30 % des pensions à terme | 0,5 + 0,5 pt de cotisations ; suppression du forfait social | non chiffré (voir §1.7) | Programme |
| **Renaissance** (nov. 2025 – 2026) | 1 000 € par naissance + fonds de capitalisation | Budget de l'État ; abattement fiscal sur les abondements familiaux | **0,66 Md€/an** [déclaratif] | PPL / amendement |
| **Institut Montaigne** (oct. 2026) | Épargne retraite **obligatoire**, gérée par des fonds agréés ; retrait possible pour l'achat de la résidence principale | Moitié des économies sur les retraités → baisse des cotisations retraite jusqu'à **8 pts** pour les moins de 30 ans (152 €/mois en moyenne) versée sur le compte | non chiffré | Recommandation |
| **Fondapol** (B. Martinot, nov. 2024 ; présenté au COR le 18/12/2025) | Système mixte pour le privé (base + Agirc-Arrco) ; pilier capitalisation de **4–4,5 % du brut**, 33 % des pensions en croisière (≈ 2105), 24 % en 2070 | Apport initial **121 Md€** (FRR + réserves Agirc-Arrco), sous-indexation temporaire, suppression de l'abattement (≈ 4,5 Md€/an), baisse des impôts de production | Simulations : taux de cotisation total jusqu'à +3,2 pts au début, puis −6,9 pts en 2070 (scénario 1) [estimation] | Étude |
| **CPME** (via TER) | Capitalisation additive, non substitutive | Cotisation supplémentaire | non chiffré | Position |
| PS (Philippe Brun), F. Hollande | Capitalisation publique gérée par les syndicats / dose sans toucher aux recettes de la répartition | — | non chiffré | Positions |
| Contre : PCF, LFI, CGT, FO, FSU, Solidaires | Pas d'étage obligatoire (Roussel : facultatif oui, obligatoire non) | — | — | — |
| **Fipeco** (F. Ecalle, 5/3/2026) | Analyse : la capitalisation obligatoire équivaut à un nouvel impôt ; les marges de prélèvements doivent d'abord réduire le déficit ; **FRR ≈ 20 Md€ d'actifs** ; la capitalisation représente 2 % des retraites en France contre 18 % dans l'OCDE | — | — | Analyse |

**Conflit de chiffres** : réserves mobilisables **121 Md€** (Fondapol 2024 : FRR + Agirc-Arrco) contre **FRR ≈ 20 Md€** (Fipeco 2026) + **Agirc-Arrco 91,2 Md€** (fin 2025). Le FRR verse à la Cades et ne finance plus de pensions (COR, déc. 2025).

**Levier `cap_pilier` proposé** : paramètres `taux` (% du brut), `source` (`cot_existantes` | `nouvelle_cot` | `budget_etat` | `reserves`), `public` (nouveaux entrants / ≤ 52 ans / tous). Effet sur le solde 2027 :
`Δsolde = −(taux × masse salariale soumise) si source=cot_existantes ; 0 sur le solde mais +PO effectifs si nouvelle_cot ; −dépense si budget_etat ; 0 APU si reserves`.
Les pensions futures ne sont pas modélisées (horizon > 2040). Afficher « double financement » et « pas de chiffrage officiel » (03 §B7).

Sources : https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen ; https://acteurspublics.fr/articles/reforme-des-retraites-le-rn-nenvisage-pas-de-convergence-entre-les-regles-de-calcul-du-prive-et-de-la-fonction-publique/ ; https://www.cor-retraites.fr/sites/default/files/2025-12/Doc_09_capitalisation_sortir%20par%20le%20haut%20de%20la%20crise.pdf ; https://fipeco.fr/pdf/CapitalisationNote.pdf

---

## 6. Réforme systémique

- **Système universel par points (projet 2019–2020)** : 42 régimes remplacés, âge d'équilibre, adopté en 1re lecture par 49.3 (mars 2020), puis abandonné. **Aucun chiffrage récent** (03 §B4).
- **Renaissance (Attal)** : système universel, sans âge légal, condition de pension minimale (§1.8).
- **Institut Montaigne (oct. 2026)** : régime universel par répartition, avec unification verticale (base + complémentaire) et horizontale (régimes) ; pension proportionnelle aux cotisations ; âge libre sous condition de pension minimale ; décote croissante et surcote « exponentielle » ; âge d'annulation de la décote à 65 ans puis indexé sur l'espérance de vie (65,5 ans en fin de quinquennat) ; carrières longues et catégories actives resserrées ; règles dérogatoires des seniors à l'assurance chômage supprimées ; revalorisation des enseignants **3–5 Md€ sur le quinquennat** pour compenser la fin de la règle des 6 derniers mois ; « vérité des comptes » (déficit « réel » ≈ **140 Md€** hors subventions, **contesté**, voir §11).
- **Wauquiez (LR, positions répétées)** : système universel à points, fin des régimes spéciaux et égalité public-privé comme préalables (questions écrites, années 2010).
- **iFRAP (2018, rappelé en 2026)** : régime unique en points avec 65 ans (13,8 Md€ d'ici 2025, chiffrage de 2018).
- **Garants TER** : âge d'équilibre et pilotage paritaire, sans régime universel.
- **Simulateur** : hors champ budgétaire d'une année ; à présenter comme une **fiche** (pas de levier), avec les sous-mesures chiffrables renvoyées vers `aad`, `decote_taux`, `fp_align`.

---

## 7. Équité public-privé

| Proposition | Porteur | Chiffrage | Leviers |
|---|---|---|---|
| Salaire de référence sur les **25 meilleures années** (au lieu des 6 derniers mois) | Cour des comptes, sept. 2026 (piste, sans recommandation) ; Institut Montaigne ; Wauquiez ; iFRAP ; Reconquête (2022) | Cour : « effets financiers **très incertains**, ils dépendent du point d'indice par rapport aux prix » ; pour les départs 2015–2023, la règle des 25 ans **aurait été plus favorable** au fonctionnaire au profil moyen [officiel]. Pour les sédentaires, la pension serait « en moyenne guère différente » avec les règles du privé | nouveau `fp_align` (effet ± incertain, signe inconnu) |
| Alignement des calculs et report de l'âge des catégories actives et super-actives | iFRAP (20/10/2026) | **≈ 2 Md€/an à l'horizon 2037** [estimation] | `fp_actives` + `fp_align` |
| Fermeture des catégories actives et super-actives | Cour des comptes, sept. 2026 (recommande un réexamen du périmètre, pas la fermeture) | Économie maximale **0,9 Md€ vers 2035**, 0,7 Md€ en 2045 (€ 2025), plus ≈ 0,3 Md€ de masse salariale en 2035 [officiel] | nouveau `fp_actives` |
| Taux salarial FP aligné (11,10 → 11,31 %) | Cour des comptes, sept. 2026 (reco. 1) | +0,14 Md€ [officiel] | `fp_cot` |
| Clarifier le CAS Pensions (taux employeur d'équilibre 44,1 % civils / 51,2 % militaires au lieu de 78,28 / 126,07 %) | Cour des comptes, sept. 2026 ; CAE Focus 121 (sept. 2025 ; taux IPP 34,7 %) | **Neutre sur le solde public** ; CAE : −28,9 Md€ de dépenses **et** de recettes (2023) par consolidation | aucun (affichage) |
| RN : **pas de convergence** des règles public-privé | RN (nov. 2026) | — | — |

Sources : https://www.vie-publique.fr/files/rapport/pdf/304718.pdf ; https://www.ifrap.org/retraite/cout-des-retraites-par-ministere-la-preuve-quil-faut-notamment-aligner-sur-le-prive ; https://cae-eco.fr/static/pdf/Focus_121_pension_250919.pdf

---

## 8. Femmes, droits familiaux et réversion

- **Réversion, variantes COR et Insee (séance du 20/3/2025, modèle Destinie, application dès 2026)** [officiel] : taux unique de 50 % → **−8 %** de dépenses de réversion en 2070 ; 55 % → neutre ; 60 % → **+7 %** ; **condition de ressources généralisée → −17 %** en 2070 (forte baisse dans la FP). Variante plus ancienne (03 §B7) : 2/3 du droit du défunt moins 1/3 des ressources du survivant. Des membres demandent de réinvestir les économies dans la politique familiale. **Aucune réforme portée par un parti.** Ordre de grandeur [calcul] : sur une masse de ≈ 37–39 Md€, −8 % ≈ −3 Md€ et −17 % ≈ −6,5 Md€, **à l'horizon 2070** (flux de nouveaux veufs seulement ; effet quasi nul en 2027).
- **SAM des mères** (retombée du conclave, §1.10 bis) : 24 ans pour 1 enfant, 23 ans pour 2 et plus, décret non confirmé ; non chiffré.
- **Majorations pour enfants** : PLFSS 2027 → forfait (neutre au global, **rejeté par le Sénat**) ; RN : suppression pour les pères, 12 % pour les mères ; garants TER et Cour (sept. 2026) : harmoniser public-privé et financer les droits familiaux par l'impôt.
- **Âge d'annulation de la décote ramené à 65 ans**, présenté comme protecteur des carrières hachées (souvent féminines) : LR, Institut Montaigne. Coût non chiffré.
- **Égalité salariale** : voir §4 (+4,2 Md€ de recettes, +3,1 Md€ de solde en 2030, DREES).
- **Simulateur** : nouveaux `reversion` (`taux` 50/54/60 %, `cond_ressources` bool ; rendement = masse × Δ% × montée en charge ≈ 1/45 par an [hypothèse]) et `egal_sal`.

Sources : https://www.cor-retraites.fr/sites/default/files/2025-03/20.03.2025_Dossier_en_bref.pdf ; https://www.vie-publique.fr/rapport/301012-droits-familiaux-et-conjugaux-de-retraite-16e-rapport-thematique-du-cor

---

## 9. Emploi des seniors, carrières longues, pénibilité

- **RN** et **LR** : exonérer de cotisations les seniors qui ont leurs trimestres et continuent à travailler. **Non chiffré** ; coût = cotisations perdues, moins les éventuels gains d'activité.
- **Institut Montaigne** : supprimer les règles dérogatoires des seniors à l'assurance chômage, resserrer les carrières longues.
- **Horizons** : chômage limité à 12 mois **sauf** pour les seniors.
- **Glucksmann** : augmenter le nombre de cotisants via l'emploi des seniors.
- **Carrières longues (LFSS 2026, retombée du conclave)** : 2 trimestres enfants comptés pour l'éligibilité (03 §A1) ; non chiffré séparément.
- **Garants TER** : pénibilité par cartographie des métiers et points ; jusqu'à 2 ans de départ anticipé pour incapacité ≥ 10 %.
- **Cumul emploi-retraite** : plafonnement voté en LFSS 2026, **≈ +2 Md€ pour les régimes en 2030** (CSR) [officiel] ; la Cour (sept. 2026) suggère d'examiner le cumul des militaires.
- **Macro (COR RA 2026)** : +1 an d'AOD = PIB +0,5 à +0,7 % et +160 à +250 k emplois à 10 ans (01 §2). Le document du COR du 26/3/2026 (simulations Trésor, OFCE, I-MIP, 6 Md€ ex ante par levier) donne **210 000 à 240 000 emplois** et un solde public amélioré de 0,3 à 0,7 pt de PIB ; baisse des pensions et hausse des cotisations sont récessives. Source : https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf
- **Simulateur** : pas de levier budgétaire direct. Afficher les effets macro de `age` ; nouveau `seniors_exo` éventuel (Δ = −taux de cotisation × masse salariale des cumulants concernés, assiette inconnue).

---

## 10. Nouveaux leviers à créer (paramètres et formules)

| Levier | Paramètres | Formule de rendement (Md€) | Source du calibrage |
|---|---|---|---|
| `age` (plage élargie) | −4 à +2 ans | ±1 an ≈ ±5,8–8,4 (système) / 13–17,7 (APU) en 2035 ; au-delà de −1 : extrapolation linéaire **signalée** ; retour à 60 ans : utiliser Montaigne (≈ 50 Md€ direct, > 80 Md€ APU en 2030) plutôt que l'extrapolation | Cour 2025 ; Montaigne 2026 |
| `duree` | −2 à +2 ans | +1 an = +5,2 (système) / +9,7 (APU) en 2035 ; −1 an = −3,9 / −7,1 | Cour 2025 (03 §B4) |
| `suspension` | maintenue / levée | levée : +0,6 (2027, Sénat) ; ≈ +1,8/an 2028–2032 (COR) ; 0 dès 2033 | COR, CSR, Sénat |
| `aad` | 63–67 ans | non chiffré ; à afficher sans montant (ou demander un chiffrage au COR) | — |
| `decote_taux` | 1,25 %/trim (actuel) à 5 %/trim | RN : 5 %/trim plafonnée à 50 % = +2,7 [déclaratif] ; pas de chiffrage indépendant | RN |
| `idx_pluri` | n années × pts | Σ_t pts_t × 4,2 × (1+…) cumulés ; base seule 2,7–2,9/pt ; net ×0,8 | 03 §B1 ; CSR ; Cour |
| `crds_ret` | +0 à +1 pt | Δ × assiette des pensions soumises à CRDS (≈ 350–400 Md€ [hypothèse]) | Montaigne (mécanisme) |
| `cap_pilier` | taux, source, public | voir §5 | — |
| `fp_cot` | taux salarial FP | +0,14 pour +0,21 pt | Cour sept. 2026 |
| `fp_actives` | ouverte / resserrée / fermée | fermeture : jusqu'à 0,9 vers 2035 ; ≈ 0 en 2027 | Cour sept. 2026 |
| `fp_align` | 6 mois / 25 meilleures années | **signe incertain** ; iFRAP ≈ 2 en 2037 (avec catégories actives) | Cour, iFRAP |
| `reversion` | taux, condition de ressources | masse 37–39 × Δ% × montée en charge | COR 2025 |
| `egal_sal` | % de l'écart comblé | 100 % de l'écart inexpliqué (≈ 4 %) : +4,2 de recettes / +3,1 de solde en 2030, décroissant ensuite | DREES via TER |
| `cot_deplaf` | +x pt au-delà du PASS | ≈ 0,9 par point [calcul] | CCSS via iFRAP |
| `cot_capital` | taux sur dividendes et intérêts | à calibrer sur l'assiette des revenus du capital (12) | — |
| `transfert_asso` | Unédic, Agirc-Arrco, FRR | **0 sur le solde APU** ; affiché seulement en solde du système | — |

---

## 11. Diagnostics contestés (à afficher comme des débats, pas comme des faits)

- **« Déficit caché »** : F. Bayrou (Haut-commissaire au Plan, note du 8/12/2022) évoquait **45–55 Md€** (≈ 71 Md€ selon une autre lecture de la note) en excluant de ses recettes les contributions de l'État employeur ; Institut Montaigne (oct. 2026) : ≈ **140 Md€** hors impôts et subventions ; iFRAP (oct. 2026) : déficit masqué des pensions de l'État **15–20 Md€/an**. En face : la **Cour des comptes (février 2025)** conclut qu'il n'y a **pas de déficit caché** (régime de l'État équilibré par construction) ; le **CAE (Focus 121, sept. 2025)** parle de « pas de déficit caché mais un coût salarial surévalué ». Le COR retient −5,1 Md€ en 2025 et −6,8 Md€ en 2030. Écart de **convention comptable**, pas de mesure.
- **Haut-commissariat à la Stratégie et au Plan** (strategie-plan.gouv.fr ; le nom suggère qu'il réunit France Stratégie et le Haut-commissariat au Plan, ce que le document ne précise pas ; C. Beaune, Focus finances publiques, juillet 2026) : pas de proposition retraites chiffrée ; reprend les projections COR 2026 (+0,2 pt de PIB de dépense de retraite) et appelle à examiner les dépenses sociales « dans le cadre d'un débat démocratique ».

---

## Propositions prêtes pour le modèle

Convention : `chiffrage_mdeur` est un **nombre signé en Md€, + = amélioration du solde** (convention `brut` du simulateur), ou `null` s'il n'existe pas de chiffrage sourcé. Nos calculs, les chiffres concurrents et le périmètre (système/APU) sont dans `resume` et `horizon`. Le `tag` qualifie le chiffrage retenu.

```json
[
  {"id":"rn_2026_60_62","titre":"Départ de 60 à 62 ans selon l'âge d'entrée, contreparties sur la décote et les trimestres","porteur":"Rassemblement national (M. Le Pen, J. Bardella, J.-P. Tanguy)","type":"parti","date":"2026-11-17","resume":"Paliers 60–62 ans, 160–168 trimestres ; décote 5 %/trim plafonnée à 50 % ; trimestre = mi-temps ; moitié des excédents Unédic ; APA/ASPA suspendues au-delà de 3 000 € ; majoration enfants 12 % mères, 0 pères ; abrogation 2023 au 1/1/2028. Coût brut 18,6 Md€ en 2032 ; postes d'économies et recettes publiés : 5,8 + 2,7 + 9,7 = 18,2 Md€ ; solde net annoncé +4,7 Md€. Version de sept. 2026 : coût 9 Md€/an.","chiffrage_mdeur":4.7,"horizon":"2032, solde net, périmètre non précisé","source_url":"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen","leviers":{"age":-1},"nouveau_levier":"age élargi (−2 pour 62 ans à terme, −4 pour 60 ans) ; duree −1 à −2 ans ; decote_taux=5 %/trim (cap 50 %) ; transfert_asso (Unédic, neutre APU)","tag":"déclaratif"},
  {"id":"rn_2026_capitalisation","titre":"Pilier de capitalisation obligatoire (≤ 52 ans)","porteur":"Rassemblement national / UDR","type":"parti","date":"2026-11-17","resume":"Fonds obligatoire et universel visant « quasi 900 Md€ en une génération », alimenté par des fonds logement et formation ; ≈ 500 €/an par compte selon la presse.","chiffrage_mdeur":null,"horizon":"une génération","source_url":"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen","leviers":null,"nouveau_levier":"cap_pilier (source=budget_etat ou réaffectation de dépenses logement/formation ; public ≤ 52 ans)","tag":"déclaratif"},
  {"id":"lfi_2026_62_puis_60","titre":"Retour à 62 ans puis à 60 ans avec 40 annuités","porteur":"La France insoumise (J.-L. Mélenchon, É. Coquerel)","type":"parti","date":"2026-10-14","resume":"Abrogation 2023 (62 ans) dès 2027, puis 60 ans/40 annuités ; MiCo au SMIC ; minimum vieillesse au seuil de pauvreté ; indexation de toutes les pensions ; financement par égalité salariale et fiscalité du capital. Coût déclaré du retour à 62 ans : 9 Md€. Chiffrages indépendants : abrogation 2023 9,7 Md€ en 2030 (Montaigne 2026, système) ; programme NFP 2024 complet 58 Md€ (49–67) en 2027 ; retour à 60 ans > 80 Md€ APU en 2030 (Montaigne 2026).","chiffrage_mdeur":-9,"horizon":"2027, retour à 62 ans seul","source_url":"https://lcp.fr/actualites/contre-budget-lfi-propose-1064-milliards-d-euros-de-recettes-supplementaires-et-817","leviers":{"age":-1,"idx_mode":"none"},"nouveau_levier":"age élargi jusqu'à −4 ; duree −3 ans (43 → 40) ; egal_sal ; minimum de pension","tag":"déclaratif"},
  {"id":"ps_2026_62_43","titre":"62 ans non central, 43 annuités modulées par la pénibilité","porteur":"Parti socialiste","type":"parti","date":"2026-04-22","resume":"Abrogation de la réforme 2023 ; âge légal à 62 ans ; 43 annuités réductibles selon la pénibilité et les carrières hachées ; financement négocié avec les partenaires sociaux.","chiffrage_mdeur":null,"horizon":null,"source_url":"https://lcp.fr/actualites/smic-retraites-immigration-le-ps-presente-un-projet-de-144-pages-pour-preparer-2027","leviers":{"age":-1},"nouveau_levier":"age élargi (−2 à terme) ; penibilite (durée réduite par métier, non chiffrée)","tag":"déclaratif"},
  {"id":"eco_2026_62_60","titre":"Abrogation, 60 ans pour les débuts précoces et métiers pénibles","porteur":"Les Écologistes (M. Tondelier)","type":"parti","date":"2026-09","resume":"Retour immédiat à 62 ans, puis 60 ans ciblé ; financement par la récupération de 10 % des exonérations patronales (77 Md€), soit ≈ 7,7 Md€ de recettes [calcul sur un déclaratif rapporté par la presse]. Coût du volet âge non chiffré.","chiffrage_mdeur":null,"horizon":null,"source_url":"https://www.parlons-politique.fr/actualite-nationale/retraites-ce-que-les-choix-des-candidats-changeraient-concretement-pour-lage-de-depart-et-le-montant-des-pensions_28210/","leviers":{"age":-1},"nouveau_levier":"recentrage des allègements via ag_sortie (à calibrer pour ≈ 7,7 Md€)","tag":"déclaratif"},
  {"id":"pcf_60","titre":"Retraite à 60 ans financée par des cotisations sur les revenus financiers","porteur":"PCF (F. Roussel)","type":"parti","date":"2026-11-17","resume":"60 ans ; capitalisation facultative oui, obligatoire non ; cotisations sur dividendes et revenus financiers. Coût évoqué : 40 Md€ (I. Brossat) ; recette évoquée : 30 Md€ (déclaration de 2019). Solde net non établi.","chiffrage_mdeur":null,"horizon":null,"source_url":"https://www.economiematin.fr/?p=242325","leviers":null,"nouveau_levier":"age élargi −4 ; cot_capital","tag":"déclaratif"},
  {"id":"horizons_65_45","titre":"65 ans et 45 annuités en moins de 10 ans, puis règle d'or","porteur":"Horizons (É. Philippe)","type":"parti","date":"2026-09-29","resume":"Reprise de la réforme 2023, puis 65 ans/45 ans ; âge d'annulation de la décote à 67 ans ; 1 Français sur 3 part entre 60 et 64 ans ; pilotage par les partenaires sociaux avec règle d'or ; fonds de capitalisation collectif et PER avec 500 € de l'État. Repères Cour 2025 (2035) : +1 an d'AOD = +8,4 Md€ système / +17,7 Md€ APU ; +1 an de durée = +5,2 / +9,7 Md€.","chiffrage_mdeur":30,"horizon":"année pleine, périmètre non précisé","source_url":"https://www.publicsenat.fr/actualites/politique/reculer-ou-avancer-lage-legal-avec-ou-sans-capitalisation-ce-que-proposent-les-principaux-candidats-a-lelection-presidentielle-sur-les-retraites","leviers":{"age":1},"nouveau_levier":"duree +2 ans ; cap_pilier (source=nouvelle_cot « neutre sur le coût du travail » + budget_etat 500 €/premier contrat)","tag":"déclaratif"},
  {"id":"lr_63_65","titre":"Âge minimal 63 ans, taux plein automatique à 65 ans, décote 7 %/an","porteur":"Les Républicains (B. Retailleau)","type":"parti","date":"2026-09-22","resume":"AOD 63 ans ; âge d'annulation de la décote 65 ans indexé sur l'espérance de vie ; décote 7 %/an ; capitalisation pour les nouveaux entrants (25–30 % des pensions) financée par 0,5 + 0,5 pt de cotisations ; suppression du forfait social.","chiffrage_mdeur":40,"horizon":"cumulé sur 5 ans, périmètre non précisé","source_url":"https://lcp.fr/actualites/retraites-bruno-retailleau-veut-un-age-minimal-de-depart-a-63-ans-et-un-taux-plein-a-65","leviers":{"age":-1},"nouveau_levier":"aad=65 ; decote_taux=7 %/an (le levier age=-1 ne traduit que l'AOD à 63 ans) ; cap_pilier (source=cot_existantes, 1 pt ≈ −6 à −7 Md€/an pour la répartition si pris sur la vieillesse)","tag":"déclaratif"},
  {"id":"senat_2027_indexation_abattement","titre":"Indexation complète financée par la suppression de l'abattement ; rétablissement de la réforme 2023","porteur":"Majorité sénatoriale LR-centriste","type":"institution","date":"2026-11-18","resume":"Art. 35 PLFSS supprimé (329-0) ; amendement PLF I-1106 supprimant l'abattement de 10 % sur les pensions ; rétablissement de la réforme 2023 (traité à part : suspension_levee). Composantes : indexation complète −4 Md€ ; suppression de l'abattement +5,8 Md€ (Cour, année pleine ; 7,3 Md€ en 2027). Solde = −4 + 5,8 [calcul].","chiffrage_mdeur":1.8,"horizon":"année pleine (2027 : ≈ +3,3 avec 7,3) [calcul]","source_url":"https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-securite-sociale-les-modifications-a-retenir-apres-le-passage-du-projet-de-loi-au-senat","leviers":{"idx_mode":"none","abat":"suppr"},"nouveau_levier":null,"tag":"estimation"},
  {"id":"gouv_plfss2027_art35","titre":"Sous-indexation des pensions de base au-delà de 1 260 €","porteur":"Gouvernement Lecornu","type":"institution","date":"2026-10","resume":"Revalorisation pleine jusqu'à 1 260 € de pension totale, paliers jusqu'à 2 034 €, gel au-delà (base seule). 4 Md€ (gel > 1 260 €) ; 3,4 Md€ (illustration de l'étude d'impact, nette). Supprimé au Sénat le 17/11/2026.","chiffrage_mdeur":4,"horizon":"2027","source_url":"https://www.publicsenat.fr/actualites/politique/retraites-le-senat-vote-lindexation-complete-des-pensions-sur-linflation-en-2027","leviers":{"idx_mode":"plfss","idx_compl":false},"nouveau_levier":null,"tag":"officiel"},
  {"id":"attal_universel_sans_age","titre":"Système universel sans âge légal, 1 000 € de capitalisation par naissance","porteur":"Renaissance / EPR (G. Attal)","type":"parti","date":"2026-05","resume":"Suppression de l'âge légal ; durée + décote/surcote ; pension minimale pour liquider ; convergence des régimes ; compte de capitalisation de 1 000 € à la naissance (coût déclaré 0,66 Md€/an) ; reste non chiffré.","chiffrage_mdeur":-0.66,"horizon":"annuel, compte de naissance seul","source_url":"https://lcp.fr/actualites/retraites-avant-le-debat-sur-la-suspension-de-la-reforme-gabriel-attal-prone-une","leviers":null,"nouveau_levier":"aad, decote_taux, cap_pilier (budget_etat 0,66)","tag":"déclaratif"},
  {"id":"zemmour_64_65","titre":"64–65 ans et capitalisation progressive","porteur":"Reconquête (É. Zemmour)","type":"parti","date":"2026-10-03","resume":"Report à 64 ou 65 ans ; développement de la capitalisation. Faible confiance (sources secondaires).","chiffrage_mdeur":null,"horizon":null,"source_url":"https://www.parlons-politique.fr/actualite-nationale/retraites-ce-que-les-choix-des-candidats-changeraient-concretement-pour-lage-de-depart-et-le-montant-des-pensions_28210/","leviers":{"age":1},"nouveau_levier":"cap_pilier","tag":"déclaratif"},
  {"id":"wauquiez_2024_idx","titre":"Revalorisation ½ inflation au 1er janvier, complément pour les pensions < SMIC","porteur":"L. Wauquiez (Droite républicaine)","type":"parti","date":"2024-11","resume":"+0,9 % au 1/1/2025 pour tous ; au 1/7, seconde revalorisation et compensation pour les pensions totales < SMIC net (1 426 €).","chiffrage_mdeur":null,"horizon":"2025","source_url":"https://www.publicsenat.fr/actualites/economie/revalorisation-des-pensions-une-majorite-de-retraites-seront-perdants-avec-la-proposition-de-laurent-wauquiez","leviers":{"idx_mode":"sous","idx_pts":0.9,"idx_seuil":1430,"idx_scope":"totale"},"nouveau_levier":null,"tag":"déclaratif"},
  {"id":"cour_2026_gel_prestations","titre":"Non-revalorisation 2027 des pensions de base (et des PF et AL)","porteur":"Cour des comptes","type":"institution","date":"2026-11-09","resume":"Gel 2027 des pensions de base (État et autres), sans rattrapage ; minima, prime d'activité et complémentaires exclus. Pensions brut 5,9 Md€ (1,3 État + 4,6 autres base) ; mesure 1 nette (avec PF et AL) 4,8 Md€ en 2027, 5,2 en année pleine ; part pensions ≈ 4,4 net [calcul].","chiffrage_mdeur":4.8,"horizon":"2027, mesure 1 entière (pensions + PF + AL), nette","source_url":"https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies","leviers":{"idx_mode":"gel","idx_seuil":0,"idx_scope":"totale","idx_compl":false},"nouveau_levier":null,"tag":"officiel"},
  {"id":"cour_2026_abattement","titre":"Alternative : suppression de l'abattement de 10 % sur les pensions","porteur":"Cour des comptes","type":"institution","date":"2026-11-09","resume":"Suppression de l'abattement (art. 158-5-a CGI) à la place du gel ; 28 % du coût va au dernier décile. 7,3 Md€ en 2027.","chiffrage_mdeur":5.8,"horizon":"année pleine","source_url":"https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html","leviers":{"abat":"suppr"},"nouveau_levier":null,"tag":"officiel"},
  {"id":"cour_2026_coef_soutenabilite","titre":"Coefficient de soutenabilité sur les retraites de base","porteur":"Cour des comptes","type":"institution","date":"2026-11-09","resume":"Fixation réglementaire de la revalorisation avec un coefficient (modèle Agirc-Arrco −0,4 pt/an ou Allemagne). Non chiffré par la Cour ; repère ≈ 1,1–1,2 Md€ la 1re année pour −0,4 pt sur la base, cumulatif [calcul].","chiffrage_mdeur":null,"horizon":"moyen terme","source_url":"https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies","leviers":{"idx_mode":"sous","idx_seuil":0,"idx_pts":0.4},"nouveau_levier":"idx_pluri (règle permanente)","tag":"officiel"},
  {"id":"csr_2026_sous_idx_2pts","titre":"Sous-indexer d'au moins 2 points cumulés d'ici 2030","porteur":"Comité de suivi des retraites","type":"institution","date":"2026-07-09","resume":"Ramener le système à l'équilibre en 2030 (pas les régimes de base seuls) ; pas de hausse de cotisations (plafond 28 %). Besoin visé : déficit COR 2030 de 6,8 Md€ ; ordre de grandeur de 2 pts sur toutes les pensions ≈ 8,4 brut / 6,7 net en 2030 [calcul].","chiffrage_mdeur":null,"horizon":"2030","source_url":"https://www.vie-publique.fr/files/rapport/pdf/304047.pdf","leviers":{"idx_mode":"sous","idx_seuil":0,"idx_pts":0.5,"idx_compl":true},"nouveau_levier":"idx_pluri sur 4 ans","tag":"officiel"},
  {"id":"cour_2026_fp_cot","titre":"Aligner le taux de cotisation salariale des fonctionnaires d'État","porteur":"Cour des comptes","type":"institution","date":"2026-09","resume":"11,10 % → 11,31 % dès 2027.","chiffrage_mdeur":0.14,"horizon":"2027","source_url":"https://www.vie-publique.fr/files/rapport/pdf/304718.pdf","leviers":null,"nouveau_levier":"fp_cot","tag":"officiel"},
  {"id":"cour_2026_fp_actives","titre":"Réexaminer (ou fermer) les catégories actives et super-actives","porteur":"Cour des comptes","type":"institution","date":"2026-09","resume":"Réexamen du périmètre à chaque négociation ; fermeture chiffrée à titre illustratif : jusqu'à 0,9 Md€ vers 2035, 0,7 en 2045 (€ 2025).","chiffrage_mdeur":0.9,"horizon":"vers 2035, fermeture, maximum","source_url":"https://www.vie-publique.fr/files/rapport/pdf/304718.pdf","leviers":null,"nouveau_levier":"fp_actives","tag":"officiel"},
  {"id":"cour_2026_fp_25ans","titre":"Pension FP sur les 25 meilleures années","porteur":"Cour des comptes (piste) ; Institut Montaigne ; iFRAP","type":"institution","date":"2026-09","resume":"Rapprochement du régime général ; réduit les écarts entre catégories ; effets financiers très incertains (aurait été plus favorable au profil moyen 2015–2023). Signe de l'effet incertain selon la Cour ; voir ifrap_2026_alignement.","chiffrage_mdeur":null,"horizon":null,"source_url":"https://www.vie-publique.fr/files/rapport/pdf/304718.pdf","leviers":null,"nouveau_levier":"fp_align","tag":"officiel"},
  {"id":"montaigne_2026_pacte","titre":"Régime universel + épargne obligatoire, contribution des retraités actuels","porteur":"Institut Montaigne","type":"think-tank","date":"2026-10-06","resume":"Universel par répartition ; âge libre sous condition de pension minimale ; âge d'annulation de la décote 65 ans puis indexé ; suppression du taux réduit de CSG et de l'abattement ; hausse de CRDS pour les retraités ; quasi-désindexation sur le quinquennat ; moitié au déficit, moitié à la baisse des cotisations des moins de 30 ans (jusqu'à 8 pts) versée en capitalisation.","chiffrage_mdeur":null,"horizon":"quinquennat 2027–2032","source_url":"https://www.institutmontaigne.org/npp-admin/uploads/notes/retraite-les-reperes-de-montaigne-6abb8579121a1408751536.pdf","leviers":{"csg_delta":0.9,"csg_med":true,"abat":"suppr","idx_mode":"gel","idx_seuil":0},"nouveau_levier":"crds_ret ; idx_pluri ; aad ; cap_pilier (source=cot_existantes jusqu'à −8 pts pour < 30 ans)","tag":"déclaratif"},
  {"id":"iag_2026_retraites","titre":"Abattement supprimé, CSG harmonisée, pilotage sur le niveau de vie","porteur":"Institut Avant-garde","type":"think-tank","date":"2026-06","resume":"Trois mesures : suppression de l'abattement ; harmonisation de la CSG retraités/actifs ; modulation des taux de remplacement selon une cible de niveau de vie relatif. Détail : 4,4 + 1,9 + 3,5 Md€.","chiffrage_mdeur":9.8,"horizon":"non précisé","source_url":"https://www.institutavantgarde.fr/wp-content/uploads/2026/06/IAG_Lajustement_sans_les_larmes_SYNTHESE.pdf","leviers":{"abat":"suppr","csg_delta":0.9},"nouveau_levier":"pilotage (cible de niveau de vie relatif) ≈ 3,5","tag":"déclaratif"},
  {"id":"ipp_129_ciblage","titre":"Gel des pensions au-delà de 2 000 € (variante IPP D3)","porteur":"Institut des politiques publiques","type":"think-tank","date":"2026-09","resume":"Gel de la base au-delà de 2 000 € de pension ; autres variantes : > 3 000 € (1,2), > médiane (3,7), −1 pt > médiane (1,5). Chiffré avec 2,5 % d'inflation ; ≈ 1,9 Md€ avec la revalorisation de 1,7 % du simulateur [calcul ×0,68].","chiffrage_mdeur":2.8,"horizon":"2027, net, inflation 2,5 %","source_url":"https://www.ipp.eu/wp-content/uploads/2026/09/Note_contribution_retraites_129.pdf","leviers":{"idx_mode":"gel","idx_seuil":2000,"idx_scope":"totale","idx_compl":false},"nouveau_levier":null,"tag":"estimation"},
  {"id":"ifrap_2026_alignement","titre":"Aligner les règles FP sur le privé et reporter l'âge des catégories actives","porteur":"Fondation iFRAP","type":"think-tank","date":"2026-10-20","resume":"Convergence des modes de calcul et report des départs (54–57 ans) des catégories actives et super-actives ; préfère la sous-indexation temporaire avec coefficient de soutenabilité à la suppression de l'abattement.","chiffrage_mdeur":2,"horizon":"annuel, à l'horizon 2037","source_url":"https://www.ifrap.org/retraite/cout-des-retraites-par-ministere-la-preuve-quil-faut-notamment-aligner-sur-le-prive","leviers":null,"nouveau_levier":"fp_align + fp_actives","tag":"déclaratif"},
  {"id":"fondapol_capitalisation","titre":"Système mixte répartition + capitalisation pour le privé","porteur":"Fondapol (B. Martinot)","type":"think-tank","date":"2024-11","resume":"Pilier capitalisation de 4–4,5 % du brut, 33 % des pensions en croisière ; transition financée par 121 Md€ de réserves (FRR + Agirc-Arrco), une sous-indexation temporaire, la suppression de l'abattement (4,5 Md€/an recyclés) et une baisse des impôts de production. Simulations de l'auteur : taux de cotisation total +3,2 pts au départ, −6,9 pts en 2070.","chiffrage_mdeur":null,"horizon":"2070–2105","source_url":"https://www.cor-retraites.fr/sites/default/files/2025-12/Doc_09_capitalisation_sortir%20par%20le%20haut%20de%20la%20crise.pdf","leviers":{"abat":"suppr"},"nouveau_levier":"cap_pilier (taux 4–4,5 %, source=reserves + nouvelle_cot)","tag":"déclaratif"},
  {"id":"ter_2026_age_equilibre","titre":"Âge d'équilibre et cartographie de la pénibilité","porteur":"Garants de la Conférence Travail Emploi Retraites","type":"institution","date":"2026-09-18","resume":"AOD plancher ; âge d'équilibre avec décote et surcote asymétriques ; durée réduite à un rôle de proratisation ; points de pénibilité et jusqu'à 2 ans d'anticipation pour une incapacité ≥ 10 % ; pilotage paritaire.","chiffrage_mdeur":null,"horizon":null,"source_url":"https://www.vie-publique.fr/files/rapport/pdf/304660.pdf","leviers":null,"nouveau_levier":"aad + decote_taux ; penibilite","tag":"officiel"},
  {"id":"egalite_salariale","titre":"Combler l'écart salarial inexpliqué femmes-hommes (≈ 4 %)","porteur":"DREES via les garants TER ; LFI (argument de financement)","type":"institution","date":"2026-09","resume":"Hausse des cotisations immédiate (+4,2 Md€ de recettes), puis hausse des pensions futures des femmes ; effet sur le solde nul après 2040.","chiffrage_mdeur":3.1,"horizon":"vers 2030, solde du système","source_url":"https://www.vie-publique.fr/files/rapport/pdf/304660.pdf","leviers":null,"nouveau_levier":"egal_sal (% de l'écart comblé)","tag":"officiel"},
  {"id":"cor_reversion_2025","titre":"Harmoniser la réversion (taux unique, condition de ressources)","porteur":"COR / Insee (variantes)","type":"institution","date":"2025-03-20","resume":"Taux unique 50 % (−8 % de dépenses de réversion en 2070), 55 % (neutre), 60 % (+7 %) ; condition de ressources généralisée (−17 %). Ordre de grandeur ≈ 3 / 6,5 Md€ d'économies à l'horizon 2070 sur une masse de 37–39 Md€ [calcul] ; ≈ 0 en 2027.","chiffrage_mdeur":null,"horizon":"2070","source_url":"https://www.cor-retraites.fr/sites/default/files/2025-03/20.03.2025_Dossier_en_bref.pdf","leviers":null,"nouveau_levier":"reversion (taux, cond_ressources)","tag":"officiel"},
  {"id":"bayrou_annee_blanche_2026","titre":"Année blanche 2026 et forfait de 2 000 €","porteur":"F. Bayrou (MoDem), gouvernement 2025","type":"parti","date":"2025-07-15","resume":"Gel des pensions de base en 2026, puis sous-indexation 2027–2030 ; remplacement de l'abattement par un forfait de 2 000 €. Abandonné (revalorisation de +0,9 % au 1/1/2026). Gel des pensions : 3,0 Md€ (IPP) à 3,7 Md€ (OFCE) ; forfait : 1,2 Md€.","chiffrage_mdeur":3.7,"horizon":"2026, gel des pensions seul (OFCE)","source_url":"https://ofce.sciences-po.fr/blog2024/fr/2025/20250630_PIM/Post_AnneeBlanche.fr.pdf","leviers":{"idx_mode":"gel","idx_seuil":0,"abat":"forfait"},"nouveau_levier":"idx_pluri (2027–2030)","tag":"estimation"},
  {"id":"suspension_levee","titre":"Lever la suspension de la réforme 2023","porteur":"Sénat (LR-centristes) ; Horizons ; LR","type":"institution","date":"2026-11-18","resume":"Retour au calendrier 2023 (64 ans dès 1968, 172 trimestres dès 1965). +0,6 Md€ en 2027 (Sénat) ; ≈ +1,8 Md€/an 2028–2032 (COR, système) ; 0 dès 2033.","chiffrage_mdeur":0.6,"horizon":"2027","source_url":"https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-securite-sociale-les-modifications-a-retenir-apres-le-passage-du-projet-de-loi-au-senat","leviers":null,"nouveau_levier":"suspension (maintenue/levée)","tag":"officiel"},
  {"id":"conclave_2025","titre":"Conclave sur les retraites (partenaires sociaux)","porteur":"F. Bayrou (MoDem), Premier ministre","type":"institution","date":"2025-06","resume":"Concertation de février à juin 2025, terminée sans accord : le Medef refuse de toucher aux 64 ans ; FO, la CGT et l'U2P quittent la table avant la fin. Retombées dans la LFSS 2026 : trimestres enfants comptés pour les carrières longues, SAM des mères sur 24 ou 23 ans (décret non confirmé), puis suspension de la réforme 2023 (gouvernement Lecornu).","chiffrage_mdeur":null,"horizon":null,"source_url":"https://www.info.gouv.fr/actualite/conclave-sur-la-reforme-des-retraites-francois-bayrou-souligne-les-avancees","leviers":null,"nouveau_levier":"aucun ; les retombées relèvent de l'estimateur individuel (03 §A1)","tag":"officiel"},
  {"id":"cor_leviers_2026","titre":"Trois familles de leviers d'équilibre et leurs effets macroéconomiques","porteur":"COR (secrétariat général ; modèles Trésor, OFCE, I-MIP)","type":"institution","date":"2026-03-26","resume":"Pour 0,2 pt de PIB (6 Md€ ex ante) : baisse du niveau des pensions, hausse des cotisations salariales ou employeurs, ou +1 an d'AOD. Les deux premières sont récessives. L'âge est expansif : 210 000 à 240 000 emplois et solde public amélioré de 0,3 à 0,7 pt de PIB.","chiffrage_mdeur":6,"horizon":"ex ante, par levier, effets à 10 ans","source_url":"https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf","leviers":null,"nouveau_levier":"coefficients macro par levier (déjà dans 01 §2 ; le simulateur les applique via le mode macro)","tag":"officiel"}
]
```

---

## Toujours incertain

1. **CMP du PLFSS 2027 (26/11)** et sort de l'amendement PLF I-1106 (suppression de l'abattement) : rien n'est adopté définitivement. Le gouvernement est opposé au rétablissement de la réforme 2023 voté au Sénat.
2. **RN** : passage de 9 Md€/an (sept. 2026) à 18,6 Md€ brut / +4,7 Md€ net (nov. 2026) ; une partie des postes n'est pas publiée ; aucun chiffrage indépendant de la version de novembre. L'ASPA visée est déjà sous condition de ressources.
3. **Horizons 30 Md€, LR 40 Md€ cumulés, LFI 9 Md€** : périmètres (système, APU) et horizons non précisés ; les chiffrages indépendants de l'Institut Montaigne pour 2027 sont annoncés pour le **1er trimestre 2027**.
4. **« Cour des comptes : 10,4 Md€/an en 2035 pour le retour à 62 ans »** (Public Sénat) : non retrouvé dans le rapport de février 2025. Valeurs vérifiées : ≈ 10 Md€ d'effet de la réforme 2023 en 2030 (Cour) ; 9,7 Md€ en 2030 (Montaigne).
5. **Retailleau** : assiette des 0,5 + 0,5 pt fléchés vers la capitalisation (cotisations vieillesse ou autres ?) non précisée.
6. **Écologistes 77 Md€ d'exonérations / 7,7 Md€** : source secondaire ; programme officiel non lu.
7. **Reconquête, Lisnard, Villepin, Glucksmann** : programmes retraites 2027 non publiés ou contradictoires. Lisnard est classé à 65 ans par une source, sans nouvel âge légal par une autre. Non intégrés au JSON, sauf Zemmour (faible confiance).
8. **Réserves** : 121 Md€ (Fondapol, FRR + Agirc-Arrco) contre FRR ≈ 20 Md€ (Fipeco) ; dans tous les cas, utiliser ces réserves est neutre pour le solde APU.
9. **Réversion** : économies COR exprimées en % de la dépense 2070 ; conversion en Md€ = calcul grossier, montée en charge non modélisée.
10. **Fondation Jean-Jaurès, Terra Nova, OFCE, CAE** : aucune proposition retraites chiffrée **2025–2026** trouvée. Terra Nova (déc. 2022, hors période) : sous-indexation au-delà d'un seuil ≈ 4 Md€ ; OFCE : analyses (année blanche 3,7 Md€, suspension) mais pas de proposition ; CAE : Focus 121 (comptabilité FP).
11. **Sous-indexation Agirc-Arrco de 0,8 pt (0,4 Md€) « intégrée par le gouvernement »** : rapportée par l'iFRAP, contradictoire avec la revalorisation de +1,4 % au 1/11/2026 (03) ; à vérifier.
12. **Âge d'annulation de la décote à 65 ans** (LR, Montaigne, TER) : aucun chiffrage trouvé ; c'est un **coût** à court terme, que les porteurs compensent par une décote plus forte.

---

## Sources principales

- Public Sénat, réforme RN (17/11/2026) — https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen ; critiques — https://www.publicsenat.fr/actualites/politique/catalogue-de-contradictions-vaste-arnaque-financiere-la-reforme-des-retraites-du-rn-suscite-la-critique-de-certains-candidats
- Économie Matin, RN 18,6 Md€ — https://www.economiematin.fr/?p=242342
- Public Sénat, synthèse des candidats (oct. 2026) — https://www.publicsenat.fr/actualites/politique/reculer-ou-avancer-lage-legal-avec-ou-sans-capitalisation-ce-que-proposent-les-principaux-candidats-a-lelection-presidentielle-sur-les-retraites
- LCP, candidats (16/9/2026) — https://lcp.fr/actualites/presidentielle-que-proposent-les-candidats-a-l-elysee-sur-les-retraites-441751
- LCP, Retailleau — https://lcp.fr/actualites/retraites-bruno-retailleau-veut-un-age-minimal-de-depart-a-63-ans-et-un-taux-plein-a-65 ; Philippe — https://lcp.fr/actualites/retraites-edouard-philippe-veut-porter-l-age-de-depart-a-65-ans-et-la-duree-de
- LCP / Public Sénat, contre-budget LFI (14/10/2026) — https://lcp.fr/actualites/contre-budget-lfi-propose-1064-milliards-d-euros-de-recettes-supplementaires-et-817
- Parlons politique, comparatif (2026) — https://www.parlons-politique.fr/actualite-nationale/retraites-ce-que-les-choix-des-candidats-changeraient-concretement-pour-lage-de-depart-et-le-montant-des-pensions_28210/
- Conférence TER, document final — https://www.vie-publique.fr/files/rapport/pdf/304660.pdf ; AFP — https://bourse.fortuneo.fr/actualites/fin-de-la-conference-travail-emploi-retraites-des-pistes-sur-la-table-pour-candidats-et-partenaires-sociaux-7750968
- Cour des comptes, Retraites des fonctionnaires de l'État (sept. 2026) — https://www.vie-publique.fr/files/rapport/pdf/304718.pdf
- Cour des comptes, Contribution au rétablissement des finances publiques (9/11/2026), via iFRAP — https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies ; Légifiscal — https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html ; Public Sénat — https://www.publicsenat.fr/actualites/politique/gel-dun-an-des-promotions-des-fonctionnaires-non-revalorisation-des-prestations-baisse-des-dotations-la-cour-des-comptes-avance-ses-idees-deconomies
- Cour des comptes, février 2025 — https://www.vie-publique.fr/files/rapport/pdf/297428.pdf
- Comité de suivi des retraites, avis 2026 — https://www.vie-publique.fr/files/rapport/pdf/304047.pdf
- Institut Montaigne, Repères retraites (oct. 2026) — https://www.institutmontaigne.org/npp-admin/uploads/notes/retraite-les-reperes-de-montaigne-6abb8579121a1408751536.pdf ; chiffrages législatives 2024 — https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/abroger-la-reforme-des-retraites-restaurer-la-retraite-a-60-ans-en-prenant-en-compte-le-rsa-en-portant-le-minimum-contributif-au-smic
- iFRAP, coût des retraites par ministère (20/10/2026) — https://www.ifrap.org/retraite/cout-des-retraites-par-ministere-la-preuve-quil-faut-notamment-aligner-sur-le-prive
- Institut Avant-garde, L'ajustement sans les larmes (juin 2026) — https://www.institutavantgarde.fr/wp-content/uploads/2026/06/IAG_Lajustement_sans_les_larmes_SYNTHESE.pdf
- Fondapol (Martinot), présenté au COR le 18/12/2025 — https://www.cor-retraites.fr/sites/default/files/2025-12/Doc_09_capitalisation_sortir%20par%20le%20haut%20de%20la%20crise.pdf
- Fipeco, capitalisation (5/3/2026) — https://fipeco.fr/pdf/CapitalisationNote.pdf
- CAE Focus 121 (sept. 2025) — https://cae-eco.fr/static/pdf/Focus_121_pension_250919.pdf
- Haut-commissariat à la Stratégie et au Plan, Focus finances publiques (juillet 2026) — https://www.strategie-plan.gouv.fr/files/files/Publications/2026/2026-07-17%20-%20Focus%20Finances%20publiques/HCSP-2026-FRANCE%202035-2050_Focus-Finances%20publiques_0.pdf
- Sénat, PLFSS 2027 — https://www.publicsenat.fr/actualites/politique/retraites-le-senat-vote-lindexation-complete-des-pensions-sur-linflation-en-2027 ; https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-securite-sociale-les-modifications-a-retenir-apres-le-passage-du-projet-de-loi-au-senat ; https://www.economiematin.fr/?p=243090
- COR, réversion (20/3/2025) — https://www.cor-retraites.fr/sites/default/files/2025-03/20.03.2025_Dossier_en_bref.pdf
- PS, projet 2026 — https://lcp.fr/actualites/smic-retraites-immigration-le-ps-presente-un-projet-de-144-pages-pour-preparer-2027
- PCF — https://www.economiematin.fr/?p=242325
- Attal — https://lcp.fr/actualites/retraites-avant-le-debat-sur-la-suspension-de-la-reforme-gabriel-attal-prone-une
- Wauquiez 2024 — https://www.publicsenat.fr/actualites/economie/revalorisation-des-pensions-une-majorite-de-retraites-seront-perdants-avec-la-proposition-de-laurent-wauquiez
