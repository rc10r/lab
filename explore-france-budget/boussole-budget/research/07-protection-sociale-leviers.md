# 07 — Protection sociale (hors retraites et santé) : règles 2026 et leviers chiffrés

> Recherche du 21 novembre 2026. Objectif : donner au simulateur des règles 2026 simplifiées mais correctes pour
> l'assurance chômage, le RSA, la prime d'activité, les prestations familiales, les aides au logement, l'AAH et le
> quotient familial, plus un jeu de leviers chiffrés dans les deux sens (économies et dépenses supplémentaires), avec
> pour chacun : rendement (année, horizon, source), qui paie, règle d'impact sur un ménage « persona » et effets de bord.
> Tags : **[officiel]** = loi, décret, PLF/PLFSS et annexes, Cour des comptes, IGF/IGAS, DREES, CNAF, Unédic,
> service-public.fr, Sénat ; **[estimation]** = think tank, presse, fédération, chiffrage gouvernemental relayé par la presse ;
> **[calcul]** = calcul de notre part ; **[hypothèse]** = simplification de modélisation ; **[projet]** = texte non voté ;
> **[en vigueur]** = texte publié ; **[à vérifier]** = non recoupé dans une source primaire pendant cette recherche.
> Même structure que `05-sante-leviers.md`. Ne répète pas `01-background.md` (protection sociale hors santé :
> 693 Md€ en COFOG 2024, dont environ 420 Md€ de retraites, traitées dans `03-pensions-regles-leviers.md`).

---

## 0. Où en sont les textes au 21 novembre 2026 (indispensable pour l'interface)

### 0.1 Calendrier parlementaire

| Texte | Étape | Résultat | Source |
|---|---|---|---|
| PLF 2027 | AN, 1re lecture, 4/11/2026 | La 1re partie (recettes) est rejetée par 458 voix contre 0. Le texte est considéré comme rejeté ; aucun vote sur l'ensemble | [Gazette des communes](https://www.lagazettedescommunes.com/club-finances/finances-publiques/lois-de-finances/plf-2027-lassemblee-nationale-rejette-unanimement-le-texte.6TUSRJ7DEZFQ5C376ICRNE6NKI.html) ; [Kohen avocats](https://kohenavocats.fr/2026/11/19/plf-2027-rejete-assemblee-senat-19-novembre-2026-deficit-impots-navette/) [estimation] |
| PLF 2027 | Sénat | Transmis le 19/11. Le Sénat examine le **texte initial du Gouvernement** du 20/11 au 8/12, vote solennel le 9/12 | [Rydge](https://www.rydge.fr/articles-analyses/plf-2027-examen) [estimation] |
| PLF 2027, art. 74 (gel de la prime d'activité et des APL) | AN, 4/11/2026 | Des amendements de suppression (SOC, RN, LFI) ont été adoptés selon MoneyVox. Comme le texte est rejeté, **l'article 74 revient dans le texte initial examiné par le Sénat**. Conflit : la 2e partie n'a pas été discutée en séance, donc ces amendements ont sans doute été votés en commission | [MoneyVox 4/11](https://www.moneyvox.fr/votre-argent/actualites/111113/apl-et-prime-activite-le-gel-des-aides-versees-par-la-caf-en-2027-supprime-par-les-deputes) [à vérifier] |
| PLFSS 2027 | AN 23/10 ; Sénat 18/11 ; CMP 26/11 | Rejeté par l'AN. Le Sénat adopte le texte (201–124). Déficit −14,0 Md€ après le Sénat. Voir `05-sante-leviers.md` §0.1 | [Sénat, L'essentiel PLFSS 2027](https://www.senat.fr/lessentiel/plfss2027.pdf) [officiel] |

**Pour l'interface** : aucune mesure 2027 de ce fichier n'est votée définitivement. Mais **plusieurs mesures n'ont pas
besoin de vote**, parce qu'elles passent par décret ou arrêté : gel des prestations familiales via la BMAF, recentrage de l'ARS,
prélèvement sur l'Unédic. Elles doivent être affichées comme « annoncé (voie réglementaire) », pas comme « en débat ».

### 0.2 Ce qui est déjà en vigueur en 2026 (à traiter comme *ligne de base*)

| Mesure | Date | Effet | Source |
|---|---|---|---|
| Revalorisation des minima et prestations | 1/4/2026 | +0,8 % (RSA, prime d'activité, AAH, BMAF) | [solidarites.gouv.fr](https://solidarites.gouv.fr/revalorisation-annuelle-des-prestations-sociales-au-1er-avril-2026) [officiel] |
| Réforme de la bonification de la prime d'activité (LFI 2026, décret 2026-222) | 1/4/2026, effet visible à partir de juin–juillet | Bonus maximal porté de 184,27 € à **240,63 €** (37,7 % du montant forfaitaire), atteint à 1,15 SMIC ; environ +44 € à +50 € pour 2,8 à 3 M de foyers. Coût 0,7 Md€ en 2026 et **1,8 Md€ en année pleine** | [Sénat, rapport 728 (2025-26)](https://www.senat.fr/rap/r25-728/r25-7281.pdf) [officiel] |
| Pente de la prime d'activité | depuis 29/3/2025 | **59,85 %** des revenus professionnels (au lieu de 61 %), soit 290 M€ d'économie en 2025. **Le taux de 61 % souvent cité est périmé** | Sénat r25-728 ; [service-public F2882](https://www.service-public.gouv.fr/particuliers/vosdroits/F2882) [officiel] |
| Majoration pour âge des AF repoussée de 14 à 18 ans (décret 2026-138) | 1/3/2026 | Pour les enfants nés à partir du 1/3/2012. Environ 700 000 familles touchées en 2026 et 1,2 M en 2029 (HCFEA). Finance le congé de naissance | [Banque des territoires](https://www.banquedesterritoires.fr/le-coup-de-rabot-sur-la-majoration-des-allocations-familiales-est-entre-en-vigueur) ; [service-public F13213](https://www.service-public.gouv.fr/particuliers/vosdroits/F13213) [officiel] |
| ARE non revalorisée | 1/7/2026 | Partie fixe et plancher inchangés (13,18 € et 32,13 €). Aucune majorité au CA de l'Unédic, alors que les syndicats demandaient +2,41 % | [Unédic CP 30/6/2026](https://www.unedic.org/actualites/allocations-dassurance-chomage-pas-de-revalorisation-au-1er-juillet-2026) [officiel] |
| Paramètre R0 des aides au logement non revalorisé (décret 2025-1401) | 1/1/2026 | R0 personne seule maintenu à 5 235 € ; forfaits étudiants gelés | presse spécialisée [à vérifier] |
| Primo-demandeurs d'emploi indemnisables dès 5 mois d'affiliation | 1/4/2026 | Durée minimale de 152 jours | [Weka](https://www.weka.fr/actualite/?p=212835) [estimation] |
| Ruptures conventionnelles : durée maximale réduite (avenant n° 3 du 25/2/2026, loi de transposition) | fins de contrat à partir du 1/9/2026 | 15 mois au lieu de 18 pour les moins de 55 ans ; 20,5 mois pour les 55 ans et plus (au lieu de 22,5 à 27). Conflit de dates sur la loi : adoptée définitivement le 2/6 selon certaines sources, « loi 2026-470 du 11/6 » selon d'autres | [Cerfrance](https://gascogne-occitane.cerfrance.fr/actualites/rupture-conventionnelle-ce-qui-change) [estimation] |
| Aides au logement revalorisées | 1/10/2026 | +1,15 % (IRL du T2) sur les loyers plafonds, le forfait de charges et P0 | [SeLoger](https://edito.seloger.com/financement/aides-financieres/apl-augmenter-1er-octobre-gel-2027-article-23783.html) [estimation] |
| Lettre de cadrage « Bayrou » sur l'assurance chômage (août 2025) retirée | 27/1/2026 | Elle demandait 2 à 2,5 Md€ d'économies par an sur 2026-2029. Elle est remplacée par une demande d'au moins 400 M€ par an, qui a abouti à l'avenant sur les ruptures conventionnelles | [FO](https://www.force-ouvriere.fr/assurance-chomage-le-retrait-de-la-lettre-de-cadrage-confirme) [estimation] |
| Projet d'allocation sociale unifiée (ASU) | retiré en mai 2026 | Le texte a été retiré de l'ordre du jour du Conseil d'État pour être « retravaillé ». Aucun dépôt au Parlement à ce jour | [Banque des territoires 26/5](https://www.banquedesterritoires.fr/allocation-de-solidarite-unifiee-nouveau-report-pour-le-projet-de-loi) [officiel via presse] |

### 0.3 Mesures 2027 annoncées (« année blanche » ciblée) et leur statut

| Mesure | Rendement 2027 annoncé | Véhicule | Statut au 21/11 | Source |
|---|---|---|---|---|
| Stabilisation du barème des **prestations familiales** au 1/4/2027 (BMAF baissée par décret puis revalorisée, ou taux revus) | 0,5 Md€ | **Décret** (annexe PLFSS) : pas d'article de loi | Annoncé. Le Sénat « déplore la méthode » mais n'a pas de prise sur le décret | [HCFEA, note oct. 2026](https://hcfea.gouv.fr/sites/hcfea/files/2026-10/Note%20d'analyse%20PLFSS%20et%20PLF_Conseil%20de%20la%20famille.pdf) ; Sénat [officiel] |
| Recentrage de l'**ARS** (−30 % de la dépense) | 0,6 Md€ (HCFEA) / 0,5 Md€ (Sénat) | Réglementaire, après concertation | Annoncé, paramètres inconnus | HCFEA ; Sénat [officiel] — **conflit 0,5 / 0,6** |
| Ralentissement du **Fnas** (action sociale CAF) | 0,5 à 0,6 Md€ | Gestion | Annoncé | HCFEA ; Sénat |
| Non-revalorisation de la **prime d'activité** au 1/4/2027 | **332 M€** | PLF, art. 74 | En débat au Sénat (texte initial) | [Legifiscal](https://www.legifiscal.fr/actualites-fiscales/4673-plf-2027-prime-activite-ne-revalorisee-2027.html) [estimation gouv.] |
| Non-revalorisation des **paramètres APL** au 1/10/2027 | **101 M€** | PLF, art. 74 | En débat au Sénat | HCFEA ; Legifiscal |
| Droit d'option APL étudiant / avantage fiscal des parents (TMI ≥ 30 %) | 217 M€ en année pleine | PLF, art. 78 | En débat au Sénat | HCFEA [officiel] |
| Condition de résidence régulière d'un an (étrangers hors UE sans droit au travail) pour les PF et les APL | non chiffré trouvé | PLFSS, art. 37 | Approuvé par la commission du Sénat | Sénat ; HCFEA |
| **RSA, AAH, ASPA, ASS** | — | — | **Revalorisés** selon l'inflation au 1/4/2027 (exclus du gel) | HCFEA [officiel] |
| Prélèvement de l'État sur l'Unédic | **2,0 Md€** (2,1 Md€ selon le ministre, 4/10) | **Arrêté** fondé sur le 7° bis de l'art. L. 225-1-1 CSS (minoration de la compensation des allègements) ; pas de vote nécessaire selon l'IFRAP | Annoncé, non intégré par l'Unédic | [Unédic CP 21/10](https://www.unedic.org/actualites/previsions-financieres-de-lassurance-chomage-lunedic-confirme-quun-prelevement-de-2-mdeur-maintiendrait-lassurance-chomage-dans-le-rouge-en-2027) ; [IFRAP 2/11](https://www.ifrap.org/budget-et-fiscalite/assurance-chomage-letat-sapprete-prelever-en-2027-un-excedent-qui-nexiste-deja-plus) |

Total « année blanche » hors pensions dans les projets 2027 : PF 0,5 + PA 0,33 + APL 0,10, soit **≈ 0,93 Md€ en 2027** [calcul],
plus l'ARS (0,5–0,6) et le Fnas (0,5–0,6) qui ne relèvent pas de l'indexation.

---

## Partie A — Règles individuelles 2026

### A0. Ordres de grandeur (dépense annuelle)

| Prestation | Dépense | Bénéficiaires | Source |
|---|---|---|---|
| Allocations chômage (Unédic) | dépenses totales 46,6 Md€ (2026) et 48,1 Md€ (2027) ; allocations et aides ≈ 39,3 Md€ (2027) | 2,6 M d'indemnisés | Unédic oct. 2026 [officiel] |
| RSA | 12,2 Md€ (2023) | 1,89 M de foyers (juin 2026) | DREES via [Élysée Conseils](https://elysee-conseils.fr/allocation-sociale-unique-etat-lieux/) [estimation] |
| Prime d'activité | 10,7 Md€ (2025) ; 10,9 prévus en 2026, plus la réforme de la bonification (+0,7 en 2026, +1,8 en année pleine) | 4,6–4,7 M de foyers | Cour des comptes 9/11/2026 ; Sénat r25-728 [officiel] |
| AAH | 14,6 Md€ (crédits 2026) ; 14,5 Md€ (2025) | +7,4 % de bénéficiaires en 2024-2025 | Sénat, PLF 2026 [officiel] |
| Aides au logement | 16,6 Md€ (2025) | 5,5–5,8 M de ménages | Cour des comptes [officiel] |
| Prestations familiales (champ Cour) | 34,2 Md€ (2025 et 2026) | — | Cour des comptes [officiel] |
| Branche famille 2027 | dépenses 60,2 Md€ ; excédent +1,6 Md€ | — | Sénat [officiel] |
| Politique familiale au sens large (36 dispositifs, y compris fiscalité et retraites) | 122,1 Md€ (2024) | — | IGF-IGAS 2026 via presse [estimation] |
| ARS | 2,2 Md€ (2024) | 2,95 M de foyers, ≈ 5 M d'enfants | HCFEA [officiel] |

### A1. Assurance chômage (ARE), règles 2026

**Éligibilité** [officiel, convention du 15/11/2024 et avenants]
- Avoir travaillé 6 mois (130 jours ou 910 heures) sur les 24 derniers mois. La période de référence est de 36 mois à partir de 55 ans.
- **Primo-demandeurs** (jamais indemnisés, ou pas depuis 20 ans) : 5 mois d'affiliation depuis le 1/4/2026.
- Démission non légitime : pas de droit. La rupture conventionnelle ouvre droit, avec une durée réduite (voir plus bas).

**Montant journalier brut** [officiel, service-public F14860, valeurs du 1/7/2025, inchangées au 1/7/2026]
- `SJR` = salaire journalier de référence = salaires bruts de la période de référence divisés par les jours calendaires de la période. Plafond : 4 PASS/365.
  Persona en CDI continu : `SJR ≈ brut_mensuel × 12 / 365` [hypothèse].
- `ARE = max(0,404 × SJR + 13,18 ; 0,57 × SJR)`, plafonnée à `0,75 × SJR` et au moins égale à **32,13 €**, sauf si ce plancher dépasse 75 % du SJR.
- **Net** : retenue retraite complémentaire de 3 % du SJR, sans pouvoir descendre sous 32,13 €. CSG 6,2 % et CRDS 0,5 % sur 98,25 % de l'allocation, seulement si l'ARE brute dépasse le SMIC journalier (61,55 €). Versement sur 30 jours par mois.
- **Dégressivité** : −30 % à partir du 7e mois (183e jour) si le SJR dépasse **159,68 €** (≈ 4 857,81 € brut par mois), avec un plancher de 92,57 € brut par jour.
  Pas de dégressivité au-delà d'un âge seuil : 57 ans avant 2025, **55 ans** selon la convention 2025 [à vérifier].
- Délai d'attente de 7 jours. Différé spécifique pour les indemnités supra-légales (indemnité / 107,9, plafonné à 150 jours) et différé congés payés.

**Durée** [officiel, règles des 1/2/2023 et 1/4/2025]
- Durée = jours calendaires d'affiliation × **0,75** (coefficient de contracyclicité, appliqué tant que le chômage reste sous 9 % sans hausse de 0,8 point en un trimestre).
  Minimum 182 jours (152 pour les primo-demandeurs).
- Maximum : **548 jours** (18 mois) avant 55 ans ; **685 jours** (22,5 mois) à 55-56 ans ; **822 jours** (27 mois) à partir de 57 ans.
  Allongements possibles en formation : 913 / 1 095 jours.
- Si le chômage passe au-dessus de 9 %, un « complément de fin de droits » rétablit la durée pleine (730 jours pour les moins de 55 ans).
  Taux de chômage BIT : 8,1 % au T1 2026 (Insee via Cour), 8,6 % fin 2026 et 8,8 % en 2027 (prévision Unédic).
- **Rupture conventionnelle** (fins de contrat à partir du 1/9/2026) : maximum **15 mois** (environ 456 jours) avant 55 ans et **20,5 mois** à partir de 55 ans.
  Examen de situation au 12e mois. Pour les 55 ans et plus, prolongation possible.

**Cumul** : ARE et activité réduite cumulables (allocation réduite de 70 % du salaire repris) [officiel, règle générale, non détaillée ici].

### A2. RSA (au 1/4/2026)

[officiel, [service-public F19778](https://www.service-public.gouv.fr/particuliers/vosdroits/F19778), décret 2026-220]

| Foyer | 0 enfant | 1 enfant | 2 enfants | par enfant en plus |
|---|---|---|---|---|
| Personne seule | **651,69** | 977,54 | 1 173,05 | +260,68 |
| Couple | 977,54 | 1 173,05 | 1 368,55 | +260,68 |
| Parent isolé (RSA majoré) | 836,85 (grossesse) | 1 115,80 | 1 394,75 | +278,95 |

- Règle de composition : +50 % pour la 2e personne, +30 % pour la 3e et la 4e, +40 % par enfant à partir du 3e.
  Majoré = 128,412 % du montant forfaitaire + 42,804 % par enfant.
- **Forfait logement**, déduit en cas d'aide au logement, de logement gratuit ou de propriété : 78,20 € (1 personne), 156,41 € (2), 193,55 € (3 et plus).
  Soit 12 % du MF à une personne, 16 % du MF à deux personnes, 16,5 % du MF à trois personnes.
- **RSA = montant forfaitaire − ressources du foyer − forfait logement**.
  Ressources comptées : revenus d'activité, ARE, AF, CF, ASF, PAJE de base, AAH, pensions alimentaires. Non comptées : ARS, APL (remplacée par le forfait).
  Calcul trimestriel. Pas de versement sous 6 €.
  Test : couple avec 2 enfants, AF et APL → 1 368,55 − 152,25 − 193,55 = **1 022,75 €** [officiel, exemple service-public].
- **Obligation d'activité** (loi plein emploi 2023, généralisée le 1/1/2025) : inscription automatique à France Travail et contrat d'engagement avec **15 à 20 h d'activité par semaine** (modulable : handicap, parent isolé sans garde…).
  Sanction « suspension-remobilisation » : jusqu'à −80 % pendant 1 à 3 mois (au plus −50 % si le foyer compte d'autres personnes).
- Mayotte : montants divisés environ par deux (325,85 €). Hors champ du simulateur.

### A3. Prime d'activité (au 1/4/2026)

[officiel, service-public F2882 ; décrets 2026-222 et 2025 « pente »]

- **Montant forfaitaire (MF)** : 638,28 € pour une personne seule ; 957,42 € (2 personnes) ; 1 148,90 € (3) ; 1 340,39 € (4) ; +255,31 € par enfant au-delà de 2.
  Même règle 50 / 30 / 40 % que le RSA.
  Majoré (parent isolé) : 128,412 % + 42,804 % par enfant, soit 819,63 € / 1 092,84 € / 1 366,05 € / +273,21 €.
- **Formule** : `PA = MF + 0,5985 × revenus_pro_foyer + Σ bonifications − max(MF ; ressources_foyer + forfait_logement)`.
  Les ressources du foyer incluent les revenus professionnels, l'ARE, les AF de base, le CF, l'ASF (forfait) et l'AAH.
- **Forfait logement PA** [calcul, mêmes taux que le RSA] : 76,59 € / 153,19 € / 189,57 €.
- **Bonification individuelle** (par travailleur, sur son revenu professionnel mensuel moyen) :
  - nulle jusqu'à 59 × SMIC horaire brut (**726,29 €**) ;
  - linéaire jusqu'à 138 × SMIC horaire brut (**1 698,78 €**, ≈ 1,15 SMIC), où elle atteint **240,63 €** (37,7 % du MF) ;
  - constante au-delà.
  La pente (0,2474 € par €) est identique à celle de l'ancien barème, qui allait de 0,5 à 1 SMIC jusqu'à 29,101 % du MF [calcul]. La réforme a donc simplement prolongé le segment.
  Conflit : service-public cite « 26,29 € pour 700 € », incohérent avec son propre seuil de 726,29 € (exemple périmé). Une autre source situe 1,15 SMIC à 1 658,76 €, sur la base du SMIC net. On retient 1 698,78 €, chiffre de service-public.
- Non versée sous 15 €. Calcul trimestriel (les revalorisations d'avril apparaissent vers juin ou juillet). Non imposable.
- **Point de sortie** : personne seule locataire ≈ 1 970 € net par mois [calcul, paramètres 2026] ; environ 1,5 SMIC selon le Sénat (sans forfait logement).
  Montant pour une personne seule locataire au SMIC net (≈ 1 443 €) : ≈ **160 € par mois** [calcul].
- **Tests de non-régression** (paramètres 2025 : MF 633,21, SMIC horaire 11,88, bonus maximal à 120 h ; cas du Sénat r25-728), reproduits au centime [calcul] :
  - personne seule, 800 € de revenus, forfait logement 75,99 € → **261,22 €** (dont bonus 25,19 €) ;
  - couple, 1 000 + 400 €, propriétaire (forfait 151,97 €) → **311,79 €** (bonus 76,05 + 0) ;
  - couple avec 2 enfants, 750 + 900 €, AF 151,80 € comptées, forfait logement 188,06 € → **390,50 €**.
    Pour 4 personnes, le forfait logement est le taux 3+ appliqué au **MF à 3 personnes**.
- **Articulation RSA + PA** : les deux se **cumulent**. Le RSA n'entre pas dans la base ressources de la PA, comme dans l'implémentation de référence [OpenFisca-France `ppa.py`](https://github.com/openfisca/openfisca-france/blob/master/openfisca_france/model/prestations/minima_sociaux/ppa.py) [officiel via OpenFisca].
  Pour un salaire faible, `RSA + PA ≈ MF_RSA − FL + 0,5985 × w + bonus`, ce qui garantit environ 60 % de gain au travail.

### A4. Prestations familiales (BMAF = 478,16 € au 1/4/2026)

[officiel, service-public F13213 / F815 / F13214 / F2552, solidarites.gouv.fr]

**Allocations familiales (AF)**, enfants à charge de moins de 20 ans :

| Enfants | Taux plein (tranche 1) | Brut | Versé (net de CRDS 0,5 %) |
|---|---|---|---|
| 2 | 32 % BMAF | 153,01 € | 152,25 € |
| 3 | 73 % | 349,06 € [calcul] | 347,32 € |
| 4 | 114 % | 545,10 € [calcul] | 542,39 € |
| par enfant en plus | +41 % | +196,05 € [calcul] | — |
| Majoration pour âge, par enfant | 16 % | 76,51 € [calcul] | 76,13 € |

- **Modulation** selon les ressources N-2 (revenus 2024 pour 2026) :
  - tranche 1 (taux plein) jusqu'à **79 980 €** pour 2 enfants ;
  - tranche 2 (÷2) jusqu'à **106 604 €** ;
  - tranche 3 (÷4) au-delà ;
  - **+6 664 €** par enfant supplémentaire sur chaque seuil (3 enfants : 86 644 € / 113 268 € ; 4 enfants : 93 308 € / 119 932 €).
  Un complément dégressif lisse le passage des seuils (ignoré ici).
- **Majoration pour âge** : à 14 ans pour un enfant né avant le 1/3/2012, à 18 ans pour un enfant né à partir de cette date. Jamais pour l'aîné d'une famille de 2 enfants.
  **Règle persona 2027** [hypothèse] : enfant de 15 ans ou plus en 2027 → majoré ; enfant de 14 ans ou moins → seulement à partir de 18 ans.
  Allocation forfaitaire « 20 ans » pour les familles de 3 enfants et plus : 96,27 € versés.
- Les « montants versés » de service-public sont nets de CRDS (152,25 = 153,01 × 0,995). **Le modèle utilise les montants versés.**

**Autres prestations familiales**

| Prestation | Montant versé 2026 | Conditions principales |
|---|---|---|
| ASF (allocation de soutien familial) | **200,78 € par mois et par enfant** | Parent isolé sans pension alimentaire, ou pension inférieure à ce montant (ASF différentielle). Non versée sous 15 € |
| Complément familial (CF) | **198,16 €** (base) ; **297,27 €** (majoré) | 3 enfants ou plus de 3 à 21 ans. Plafond base 3 enfants : 44 735 € (1 revenu) / 54 724 € (2 revenus ou isolé) ; +7 456 € par enfant. Majoré sous 22 372 € / 27 367 € |
| PAJE allocation de base | **198,16 €** (taux plein) / 99,08 € (partiel) | Enfant de moins de 3 ans. Plafonds 1 enfant, 1 revenu : 31 066 € taux plein / 37 118 € taux partiel ; 2 revenus : 49 054 € (plafond partiel) |
| ARS (rentrée 2026) | **429,01 €** (6-10 ans) ; **452,67 €** (11-14) ; **468,36 €** (15-18) | Plafond 2026 : 28 956 € pour 1 enfant, 35 638 € pour 2 (CLEISS, [à vérifier]) |
| AEEH (enfant handicapé) | base 153,01 € + compléments | Sans condition de ressources |

Conversion du revenu mensuel du persona en ressources N-2 pour les plafonds :
`R_N2 ≈ 12 × net_mensuel × 0,9` (net imposable après abattement de 10 %), sans actualisation. C'est une **[hypothèse]**.

### A5. Aides personnelles au logement (APL / ALF / ALS), locatif ordinaire

[officiel, brochure « Les aides personnelles au logement, éléments de calcul », avril 2024 (barème au 1/10/2023), arrêté du 27/9/2019]

Formule : `Aide = L + C − Pp − 5 €`, avec `Pp = P0 + (TF + TL) × (R − R0)` (R et R0 annuels, Pp mensuel).
- `L` = min(loyer réel, loyer plafond). Meublé : 2/3 du loyer. Chambre : 90 % du plafond « personne seule ». Colocation : 75 %.
- `C` = forfait de charges ; `P0` = max(8,5 % × (L + C) ; 40,01 €) ; `R` = ressources annuelles des 12 derniers mois glissants (contemporanéisation depuis 2021).
- **−5 €** : baisse forfaitaire de 2017. Pas de versement sous 10 € pour les AL (0 € pour l'APL en locatif ordinaire).
- **Propriétaire occupant** : aide = 0 (sauf accession, cas résiduel). **Étudiant** : R forfaitaire de 8 600 € (6 900 € pour un boursier). Étudiants rattachés à des parents redevables de l'IFI : exclus.
- Dégressivité pour loyer excessif : si loyer > cd × plafond, l'aide est multipliée par (cs − loyer/plafond)/(cs − cd), avec cd = 3,4 et cs = 4 en zone I, cd = 2,5 et cs = 3,1 en zones II et III.
  Non appliquée aux allocataires de l'AAH ou de l'AEEH.
- `TL` : avec RL = L / loyer plafond de la zone II pour le même ménage, TL = 0 si RL < 45 % ; 0,45 % × (RL − 45 %) entre 45 et 75 % ; 0,135 % + 0,68 % × (RL − 75 %) au-delà.
- `TF` : 2,83 % (personne seule) ; 3,15 % (couple sans enfant) ; 2,70 % (1 personne à charge) ; 2,38 % (2) ; 2,01 % (3) ; 1,85 % (4) ; 1,79 % (5) ; 1,73 % (6) ; −0,06 point par personne supplémentaire.

**Paramètres au 1/10/2026** [calcul] : valeurs du 1/10/2023 × 1,0326 (IRL octobre 2024, implicite) × 1,0104 (octobre 2025) × 1,0115 (octobre 2026), arrondies chaque année.
Contrôles : le plafond « chambre » zone I donne 303,28 € (303,27 € publié par Kohen avocats d'après l'arrêté du 28/9/2026) ; le plafond personne seule zone I au 1/10/2025 donne 333,14 € (Selectra). La méthode est validée.

| Loyer plafond (€/mois) | Seul | Couple | 1 pàc | 2 pàc | 3 pàc | 4 pàc | 5 pàc | par pàc en plus |
|---|---|---|---|---|---|---|---|---|
| Zone I | 336,97 | 406,40 | 459,32 | 525,97 | 592,62 | 659,26 | 725,90 | +66,65 |
| Zone II | 293,68 | 359,47 | 404,49 | 463,37 | 522,24 | 581,12 | 640,00 | +58,88 |
| Zone III | 275,25 | 333,67 | 374,13 | 427,74 | 481,37 | 534,99 | 588,61 | +53,63 |

- Forfait de charges C : 61,29 € (personne seule **ou couple** sans personne à charge) ; 75,19 € (1 personne à charge) ; 89,09 € (2) ; 102,99 € (3) ; +13,90 € par personne à charge supplémentaire. P0 minimal : 40,01 €.
  `TF` à 6 personnes à charge : 1,73 % ; R0 à 6 personnes à charge : 10 553 € [calcul].
- **R0 2026** (gelé, valeurs de 2025) : seul **5 235 €** ; couple 7 500 € (presse : 7 501 €) ; 1 pàc 8 946 € ; 2 pàc 9 147 € ; 3 pàc 9 497 € ; 4 pàc 9 850 € ; +346 € par pàc [calcul : 2024 × 5 235/5 186].
- **Zones** : I = Île-de-France et villes nouvelles les plus tendues ; II = agglomérations de plus de 100 000 habitants et Corse ; III = reste du territoire.
- **Ressources R** : revenus nets imposables des 12 derniers mois (salaires après 10 %, ARE, pensions). Ne sont **pas** comptés : RSA, prime d'activité, AF, AAH (non imposable) [hypothèse, à affiner].
- **Exemples** (personne seule, zone II, loyer 500 €) [calcul] :
  - R = 0 (RSA) → **≈ 310 €** (DREES cas-type 2025 : 301 €) ;
  - R = 10 800 € (≈ 1 000 € net par mois) → ≈ **135 €** ;
  - au SMIC à temps plein → **0** (cohérent avec le cas-type DREES).
- APL moyenne ≈ 219 € puis 221,50 € après octobre 2026 (SeLoger) [estimation].

### A6. AAH (au 1/4/2026)

[officiel, [service-public F12242](https://www.service-public.gouv.fr/particuliers/vosdroits/F12242), décret 2026-229]
- Montant maximal : **1 041,59 € par mois**, avec un taux d'incapacité ≥ 80 % ou de 50 à 79 % avec restriction substantielle et durable d'accès à l'emploi.
  Réduit à 30 % (312 €) après 60 jours d'hospitalisation, de MAS ou d'incarcération, sauf exceptions.
- **Déconjugalisation** depuis le 1/10/2023 : seules les ressources propres comptent. Le calcul conjugalisé est conservé s'il est plus favorable (cas d'un conjoint aux ressources plus faibles).
  Plafond de ressources annuel : 12 499 € (seul) ; 18 749 € (1 enfant) ; 24 998 € (2) ; +6 250 € par enfant.
- `AAH = max(0 ; 1 041,59 − ressources_mensuelles_retenues)`.
  Sans activité : ressources N-2 (revenus nets catégoriels).
  En emploi en milieu ordinaire : déclaration trimestrielle et **abattement de 80 % sur la part des revenus d'activité jusqu'à 30 % du SMIC brut, puis de 40 % au-delà** [à vérifier, art. R. 821-4 CSS, non recoupé ici].
- Cumul avec la PA : l'AAH est traitée comme un revenu professionnel dans la PA (art. L. 842-8 CSS, régime dérogatoire critiqué par la Cour).
- Retraite : avec une incapacité ≥ 80 %, cumul différentiel avec la pension. De 50 à 79 %, l'AAH s'arrête à l'âge légal (relais par l'ASPA).

### A7. Quotient familial (côté impôt, levier « famille » connexe)

- Plafonnement de l'avantage par demi-part : **1 807 €** (IR 2026 sur revenus 2025, barème +0,9 %). Quart de part : 904 €.
  Parent isolé, part du 1er enfant : 4 262 €. PLF 2027 : 1 845 € (+2,1 %) [projet]. Source : [economie.gouv.fr](https://www.economie.gouv.fr/particuliers/gerer-mon-impot-sur-le-revenu/quotient-familial-et-impot-sur-le-revenu-comment-ca) [officiel].
- Coût de la composante familiale de l'IR : ≈ 19 Md€ (Insee 2018) ; prise en compte de la famille dans l'IR ≈ 27,6 Md€ (Bercy 2021). Ce sont des **ordres de grandeur anciens**, pas des dépenses fiscales [estimation].
- Règle persona : la baisse d'impôt liée aux enfants vaut `min(IR(parts_sans_enfants) − IR(parts_avec_enfants) ; plafond × nb_demi_parts_enfants)`. Il faut le barème de l'IR, non fourni ici.

---

## Partie B — Chiffrage des leviers

### B0. Indexation : « année blanche », gel, sous-indexation (levier transversal)

**Rendement d'un point d'indexation non appliqué, hors pensions** (brut ; année pleine ; 2027 = effet partiel selon la date de revalorisation) :

| Prestation | Date de revalorisation | Base | 1 pt, année pleine | 2027 | Source / méthode |
|---|---|---|---|---|---|
| Prestations familiales (BMAF) | 1/4 | 34,2 Md€ | ≈ 0,33 Md€ | ≈ 0,24 | Cour : gel 2027 = 0,5 (2027) / 0,7 (année pleine) pour une inflation ≈ 2,1 % [calcul] |
| Prime d'activité | 1/4 (effet ≈ juin, calcul trimestriel) | ≈ 11–12,5 Md€ | ≈ 0,3 Md€ | ≈ 0,16 | Gouv. : 332 M€ en 2027 pour ≈ 2 %. Effet de levier : le MF entre en entier dans la formule [calcul] |
| Aides au logement | 1/10 (IRL) | 16,6 Md€ | 0,1 à 0,2 Md€ | ≈ 0,05 | Cour 0,1 / 0,2 ; gouv. 101 M€ pour le seul T4 2027, soit ≈ 0,4 en année pleine. **Conflit Cour / gouvernement** |
| RSA | 1/4 | ≈ 12,5 Md€ | ≈ 0,15 Md€ | ≈ 0,1 | [calcul] (exclu des projets 2027) |
| AAH | 1/4 | 14,6 Md€ | ≈ 0,15 Md€ | ≈ 0,11 | [calcul] (exclue) |
| ARE (paritaire) | 1/7 (décision du CA de l'Unédic) | ≈ 39 Md€ | ≈ 0,39 Md€ | ≈ 0,2 | [calcul]. Déjà gelée en juillet 2026 |
| **Total hors pensions, levier « État » (sans ARE)** | | | **≈ 1,05 Md€ par point** | ≈ 0,66 | [calcul] ; Cour : 4,5 Md€ par point **pensions comprises** |
| Total y compris ARE (si les partenaires sociaux gèlent aussi) | | | ≈ 1,45 Md€ par point | ≈ 0,86 | [calcul] ; l'ARE n'est pas indexée par la loi (L. 161-25) : décision du CA de l'Unédic, exclue par la Cour |

- **Effet retour** : la DG Trésor estime à environ 25 % l'effet retour (IR et CSG), mais il porte surtout sur les pensions.
  PF, PA, APL, RSA et AAH ne sont ni imposables ni soumis à CSG (CRDS exceptée) : effet retour ≈ 0 pour eux.
  L'ARE supporte la CSG : retour ≈ 7 % [calcul].
- **Proposition de la Cour (mesure 1, 9/11/2026)** : non-revalorisation en 2027 des pensions de base, des PF et des APL (minima et PA exclus).
  Partie hors pensions : PF 0,5 / 0,7 Md€ + APL 0,1 / 0,2 Md€, soit **0,6 Md€ en 2027 et 0,9 Md€ en année pleine (brut)** [officiel].
  Levier de moyen terme n° 9 : renvoyer au pouvoir réglementaire le coefficient de revalorisation, avec un plancher fixé par la loi.
- **Qui paie** : les ménages modestes et les familles. 86 % de la masse des aides au logement va aux trois premiers déciles de niveau de vie (HCFEA).
  Le taux de pauvreté des enfants atteint 22,4 % en 2024 (Insee via HCFEA).
- **Persona** : `Δ€/mois = montant_prestation_base × (1 − 1/(1+π)) ≈ montant × π` pour PF, ASF, CF, AB et ARS.
  Pour RSA et PA : `ΔRSA = MF × π` (ressources inchangées) ; `ΔPA ≈ (MF + bonus) × π`, sauf si la PA est déjà nulle.
  Pour l'APL : `ΔAPL ≈ (L + C) × π` si le loyer dépasse le plafond, sinon `≈ C × π`. R0 n'est pas concerné.
- **Exclusivité** : le levier global « année blanche » est **exclusif** des gels par prestation (même logique que le levier ONDAM global de 05).

### B1. Assurance chômage

| id | Mesure | Rendement | Qui paie / effets | Source |
|---|---|---|---|---|
| ac_prelevement_etat | Prélèvement de l'État sur les recettes de l'Unédic (minoration de la compensation des allègements) | 2023 : 2,0 ; 2024 : 2,6 ; 2025 : 3,35 ; 2026 : **4,1** ; cumul 2023-2026 : **12,05 Md€** ; 2027 annoncé : **2,0** (2,1 selon le ministre) | **Neutre pour le solde des APU** : transfert État → ASSO. Le solde Unédic 2027 passerait de +1,4 à −0,6 Md€ et la dette à 62,1 Md€. Coût d'intérêts induit ≈ 1,5 Md€ sur 2023-2028. Aucun effet sur les ménages | Unédic 21/10/2026 ; IFRAP 2/11/2026 [officiel / estimation]. Répartition 2023/2024 [calcul : 12,05 − 3,35 − 4,1 = 4,6 ; ventilation 2,0 / 2,6 selon l'arrêté du 27/12/2023, à vérifier] |
| ac_rupture_conv | Durée maximale RC à 15 mois / 20,5 mois (déjà en vigueur, base) | **0,73 à 0,9 Md€ par an** en régime de croisière (≈ 0,8 Md€ à partir de 2029) | Personnes en RC qui épuisent leurs droits ; montée en charge lente | IFRAP ; presse [estimation] |
| ac_reformes_cumul | Effet cumulé des réformes 2019-2026 | **9 Md€ par an d'économies dès 2028** | — | Unédic CP 21/10/2026 [officiel] |
| ac_cadrage_2025 | Lettre de cadrage Bayrou (retirée) | 2 à 2,5 Md€ par an en moyenne 2026-2029 | Durée, affiliation, seniors, RC. Option politique toujours disponible | FO, citant le document de cadrage [estimation] |
| ac_duree_coef | Coefficient de durée 0,75 → c | `ΔMd€ ≈ allocations × part_épuisant_droits × (0,75 − c)/0,75` : **non chiffré officiellement** | Chômeurs de longue durée, report partiel vers ASS et RSA (État, départements) | — |
| ac_degressivite | Dégressivité élargie (seuil abaissé, taux > 30 %, ou âge seuil supprimé) | non chiffré trouvé | Cadres. Effet incitatif débattu (Dares 2022 : effet faible) [à vérifier] | — |
| ac_seniors | Bornes 55 / 57 ans relevées de 2 ans, ou durée senior alignée sur 548 jours | non chiffré trouvé | Seniors, avec report vers l'ASS et la retraite anticipée | — |
| ac_affiliation | Affiliation 6 → 8 mois sur 24 | non chiffré trouvé | Jeunes, précaires, contrats courts | — |
| ac_revalo | Revalorisation de l'ARE de x % au 1/7 | **+0,39 Md€ par point par an** [calcul] | Sens dépense. Décidée par le CA paritaire, hors État | — |
| ifrap_indemnisation | « Réformes d'indemnisation » | 3 à 4 Md€ par an (estimation IFRAP 2023) | — | IFRAP [estimation] |

- **Effets de bord** : un report vers le RSA est possible si les droits ARE s'épuisent (RSA : 1 pt ≈ 0,15 Md€ ; coût départements).
  Avec un chômage prévu en hausse (8,8 % en 2027), les économies estimées à emploi constant sont fragiles.
- **Persona (chômeur)** :
  - réduction de durée : `Δdroits_totaux = ARE_mensuelle × Δmois`. Afficher la perte « si encore au chômage à la fin des droits » ; l'allocation mensuelle est inchangée ;
  - dégressivité : `ΔARE = −0,3 × ARE` à partir du 7e mois si SJR > seuil ;
  - gel : `ΔARE = −ARE × π`.

### B2. Famille (prestations et quotient familial)

| id | Mesure | Rendement | Qui paie / effets | Source |
|---|---|---|---|---|
| pf_gel_2027 | Stabilisation du barème des PF au 1/4/2027 | **0,5 Md€** (2027) ; 0,7 Md€ en année pleine (Cour, hors plafonds) | Toutes les familles allocataires | PLFSS 2027 (annexe) ; Cour [officiel] |
| pf_ars_recentrage | Recentrage de l'ARS (−30 %) | **0,5–0,6 Md€** | Familles très modestes (moitié monoparentales). L'ARS couvre ≈ 400 € de dépenses de rentrée par enfant | HCFEA ; Sénat [officiel] |
| af_tranches_moins20 | Seuils des tranches 2 et 3 des AF abaissés de 20 % | **530 M€** | ≈ 591 000 ménages (classes moyennes et aisées) | IGF-IGAS, juin ou juillet 2026 (date en conflit), via presse [estimation, source secondaire] |
| af_suppr_tranche3 | Suppression des AF en tranche 3 | **370 M€** | Ménages au-delà de 106 604 € (2 enfants) | IGF-IGAS via presse [estimation, secondaire] |
| af_universelles (sens dépense) | Retour à des AF non modulées | non chiffré trouvé (l'inverse de la modulation de 2015) | Gains pour les tranches 2 et 3 | — |
| af_maj_14ans (sens dépense) | Retour de la majoration à 14 ans | non chiffré trouvé. Perte évitée d'environ 900 € par an pour une famille de 2 enfants de 14 et 16 ans (presse) | 0,7 à 1,2 M de familles | HCFEA ; Weka [estimation] |
| af_1er_enfant (sens dépense) | AF dès le 1er enfant | non chiffré trouvé | — | — |
| qf_plafond | Plafond de la demi-part du QF | Sens dépense : à 2 000 € ≈ **0,8 Md€** ; à 2 500 € ≈ **2,1 Md€** (CPO, année de base non précisée). Sens économie : divisé par deux pour les parts supplémentaires des derniers déciles ≈ **460 M€** (IGF-IGAS) | Seuls les foyers plafonnés (hauts revenus). **Conflit d'ordre de grandeur** CPO / IGF-IGAS : ne pas en tirer de pente | presse citant CPO ; IGF-IGAS via presse [estimation] |
| qf_parent_isole_ancien | Suppression de la demi-part des « anciens parents isolés » | **690 M€** | Retraités ayant élevé seuls un enfant | IGF-IGAS via presse [estimation] |
| fisc_frais_scolarite | Suppression de la réduction d'impôt pour frais de scolarité | **450 M€** | Foyers imposables avec collégiens, lycéens ou étudiants | IGF-IGAS via presse [estimation] |
| pf_residence_1an | Condition de résidence d'un an (art. 37 PLFSS) | non chiffré trouvé | Étrangers hors UE sans titre autorisant le travail. Risque d'inconstitutionnalité et de pauvreté infantile (HCFEA) | PLFSS 2027 [projet] |

- Ensemble de la revue IGF-IGAS : **2,5 Md€ à court terme, 4,2 Md€ à 10 ans** (dont la forfaitisation de la majoration de pension à 125 €, ≈ 1,1 Md€ à 10 ans : voir 03).
  Cumul maximal estimé : −1 346 € par an pour un couple du 8e décile avec 3 enfants ; −2 257 € par an si l'on ajoute la mesure QF.
- **Persona** :
  - AF : recalcul avec les nouveaux seuils ou la suppression d'une tranche (fonction `af()` ci-dessous) ;
  - ARS : `ΔARS = −0,3 × ARS_base` par défaut, paramètres réels inconnus ;
  - QF : `ΔIR = Δplafond × nb_demi_parts_enfants`, seulement si le foyer est plafonné. Il faut le barème IR.

### B3. Logement

| id | Mesure | Rendement | Qui paie / effets | Source |
|---|---|---|---|---|
| apl_gel_2027 | Pas de revalorisation des paramètres au 1/10/2027 (art. 74) | **101 M€** en 2027 (gouv.) ; Cour : 0,1 (2027) / 0,2 (année pleine) | Locataires modestes, familles monoparentales | PLF 2027 [projet] |
| apl_r0_gel | Gel de R0 (fait en 2026) ; à reconduire en 2027 ? | non chiffré trouvé | Allocataires avec ressources (pas ceux au RSA) | décret 2025-1401 [à vérifier] |
| apl_etudiants_option | Droit d'option APL étudiant / QF des parents (TMI ≥ 30 %) | **217 M€** en année pleine | Familles aisées d'étudiants | PLF 2027 art. 78 [projet] |
| apl_etudiants_parents | APL étudiant calculée sur les ressources des parents | **550 M€** | Étudiants de familles moyennes et aisées | IGF-IGAS via presse [estimation] |
| apl_5euros (sens dépense) | Suppression de la baisse forfaitaire de 5 € | ≈ 5 € × 12 × 5,5 M ≈ **0,33 Md€** [calcul] | Tous les allocataires | — |
| apl_contemporaneisation | Calcul sur les ressources des 12 derniers mois (en vigueur depuis 2021) | économie de l'ordre du milliard annoncée à l'époque, **non revérifiée** | Jeunes actifs dont les revenus augmentent | [à vérifier] |

- **Persona (locataire)** : recalcul de `apl()` avec les loyers plafonds, C et P0 non revalorisés (×1/(1+π)). Propriétaire : 0.
- Effet de bord : environ 86 % de la masse des AL va aux trois premiers déciles. Un gel pèse sur le taux d'effort, pas sur l'incitation au travail.

### B4. RSA, prime d'activité, ASU, non-recours

| id | Mesure | Rendement | Qui paie / effets | Source |
|---|---|---|---|---|
| pa_gel_2027 | Prime d'activité non revalorisée au 1/4/2027 (art. 74) | **332 M€** (2027) | 4,6 M de foyers de travailleurs modestes | PLF 2027 [projet] |
| pa_base_ressources | ASF comptée à son montant réel et AAH traitée comme une prestation dans la PA | **0,7 Md€** | 326 000 foyers (familles monoparentales, travailleurs handicapés). Rétablit un gain au travail pour les AAH | Cour 9/11/2026 [officiel] |
| pa_eligibilite | Exclusion des apprentis (135 000) et des cumul emploi-retraite (13 000) | **0,3 Md€** | 148 000 foyers. Pas d'effet désincitatif selon la Cour | Cour [officiel] |
| pa_pente | Pente 59,85 % → p | ≈ **0,25 Md€ par point de pente** [calcul sur 61 → 59,85 = 290 M€]. DGCS : sortie à 1,25 SMIC (pente 53,35 %) → **3,3 Md€**. Le rapport annonce une baisse de 4,5 points, alors que 59,85 → 53,35 fait 6,5 points (**incohérence**) | Tous les bénéficiaires, surtout autour de 1 à 1,5 SMIC. Moins de gain au travail | Sénat r25-728 [officiel] |
| pa_bonus_retour | Annulation de la revalorisation 2026 de la bonification | **1,8 Md€** en année pleine | 2,8 M de foyers (≈ −44 € par mois) | Sénat r25-728 [officiel] |
| pa_bonus_1er_euro (sens dépense) | Bonus individuel dès le 1er euro | non chiffré (à compenser par la pente) | Temps partiels | Sénat r25-728 |
| sas_solidarite_source | « Solidarité à la source » (préremplissage, généralisé en mars 2025) | **1,1 Md€ par an** de moindres indus, dont 790 M€ sur la PA. **Économie de gestion, pas un coût de recours** | Neutre pour les droits ; 96 % des déclarations validées sans modification | Sénat r25-728 (audition CNAF) ; IFRAP [officiel] |
| asu | Allocation de solidarité unifiée (base ressources, foyer et période communs à RSA, PA et APL ; pas de fusion) | À budget constant : 3,9 M de gagnants / 4,0 M de perdants, pauvreté −0,3 à −0,4 pt. Avec **+2 Md€ par an** : 4,6 M / 2,9 M, pauvreté jusqu'à −1,1 pt. Hausse du recours : +**1,8 Md€** (Départements de France). Transition : « plusieurs Md€ » sur 3 ans | Perdants : selon la base ressources (APL comme aide affectée). Avis défavorables de la Cnaf et du CNH (avril 2026) | CAE Focus 145 (oct. 2026) via Élysée Conseils [estimation, secondaire] ; Sénat r25-728 |
| rsa_activite_15h | 15-20 h d'activité obligatoires (en vigueur depuis 2025) | non chiffré (sanctions) | Allocataires sans activité. Hausse du chômage BIT inscrit | loi plein emploi [officiel] |

**Non-recours, coût de la pleine utilisation (sens dépense)** :
- **RSA** : 33 à 37 % de non-recours fin 2021 (DREES, ER 1370, mai 2026).
  Ancienne estimation DREES (2022) : ≈ 330 € par mois et par foyer non recourant, **≈ 3 Md€ par an** [officiel, millésime ancien].
- **Prime d'activité** : 51 % de non-recours (3,4 M de foyers sur 6,6 M d'éligibles, DREES ER 1379, juillet 2026).
  Montants non réclamés : 32 % < 50 €, 29 % de 50 à 100 €, 17 % de 100 à 150 €, 12 % de 150 à 200 €, ≈ 10 % > 200 €.
  Soit ≈ 97 € par mois en moyenne et **≈ 3,9 Md€ par an** [calcul, très incertain : le modèle DREES rate 39 % des recourants actuels].
- Pleine utilisation RSA + PA : pauvreté **−0,7 pt** (DREES). PA seule : 500 000 foyers pauvres gagnants, dont 135 000 sortent de la pauvreté.
- **Persona** : ces leviers ne changent pas les droits. Le simulateur suppose le recours (le persona « touche ce à quoi il a droit »).
  Afficher une note : « environ un tiers des éligibles au RSA et la moitié des éligibles à la PA ne la demandent pas ».

### B5. AAH et handicap

| id | Mesure | Rendement | Effets | Source |
|---|---|---|---|---|
| aah_gel | AAH non revalorisée de π | ≈ 0,15 Md€ par point [calcul] | Exclue des projets 2027 (comme en 2026 après débat) | — |
| aah_pa | AAH traitée comme une prestation dans la PA | inclus dans pa_base_ressources (0,7) | Supprime un avantage, mais rétablit un gain au travail | Cour |
| aah_reconjugalisation | Retour à la prise en compte du conjoint | non chiffré trouvé. Coût de la déconjugalisation « plus faible qu'attendu » (Sénat) | Couples dont le conjoint a des revenus | Sénat PLF 2026 |
| aah_revalo (sens dépense) | AAH au seuil de pauvreté (≈ 1 300 € ?) | `(cible − 1 041,59)/1 041,59 × 14,6 Md€` [calcul] ; seuil de pauvreté à prendre dans 01 | — | — |

### B6. Fraude

- **CNAF** : 508,8 M€ de fraudes détectées en 2025 (+13 %), 449 M€ en 2024 ; 48 863 dossiers ; préjudice moyen 10 412 €.
- **Fraude estimée** de la branche famille : **4,27 Md€** en 2024 (HCFiPS). Taux de détection 10,5 à 12 % [officiel via IFRAP].
- Indus et rappels issus des contrôles automatisés : impact 1,68 Md€ ; rappels 409 M€.
- **Levier** `fraude_detection` : `rendement ≈ Δtaux_détection × 4,27 × taux_recouvrement` (recouvrement non publié ; prendre 50 à 70 % [hypothèse]).
  +5 points de détection ≈ 0,1 à 0,15 Md€ [calcul]. **Aucun effet persona.**
  Attention aux confusions fréquentes : fraude ≠ indus ≠ non-recours. Le non-recours (≈ 7 Md€ RSA + PA) dépasse la fraude estimée.

### B7. Options de hausse (sens dépense)

| id | Mesure | Coût | Source |
|---|---|---|---|
| minima_revalo | RSA + x % | ≈ 0,15 Md€ par point (RSA seul), à quoi s'ajoute la hausse de la PA si son MF suit | [calcul] |
| rsa_jeunes | RSA dès 18 ans | **2,5 à 6,8 Md€** selon le périmètre (Observatoire des inégalités / France Stratégie, 2021 : 420 000 jeunes × 500 € ≈ 2,5 Md€, ≈ 4 Md€ avec l'accompagnement) ; Trésor (2016) : 6,6 Md€ dès 18 ans, 3,1 Md€ dès 21 ans | [estimation, anciennes] |
| recours_plein | Recours automatique (RSA + PA) | ≈ 3 + 3,9 ≈ **7 Md€** [estimation + calcul] ; ASU partielle +1,8 Md€ | DREES ; Départements de France |
| asu_plus2 | ASU avec moyens supplémentaires | **+2 Md€ par an** | CAE (oct. 2026) |
| indexation_pleine | Annuler les gels 2027 | PF 0,5 + PA 0,33 + APL 0,10 = 0,93 Md€ (2027) | B0 |
| ac_revalo_2026 | Rattrapage de l'ARE non revalorisée en 2026 | +0,39 Md€ par point par an (paritaire) | [calcul] |

### B8. Sources « think tanks » demandées : ce qui a été trouvé

- **Cour des comptes** (9/11/2026) : mesures 1 (indexation) et 4 (prime d'activité), levier 9 (indexation réglementaire). Primaire, intégré.
- **IGF-IGAS** (revue des politiques familiales, juin ou juillet 2026) : seulement via la presse (Selectra, Tribunal du Net). Le PDF n'a pas été lu. **À lire en priorité.**
- **HCFEA** (note d'octobre 2026 sur le PLF et le PLFSS 2027) : primaire, intégré.
- **Sénat** (rapport 728, prime d'activité) : primaire, intégré.
- **IFRAP** (Unédic, fraude) : intégré [estimation].
- **CAE** (Focus 145, Note 95, octobre 2026) : seulement via Élysée Conseils. À lire.
- **IPP, OFCE, Institut Montaigne, Terra Nova, France Stratégie** : aucun chiffrage 2026 spécifique trouvé sur ces leviers. Seule une ancienne estimation France Stratégie sur le RSA jeunes a été trouvée (Terra Nova : chapitre de février 2026, non lu).

---

## Paramètres prêts pour le modèle

```
# --- Constantes 2026 (montants mensuels, versés) ---
SMIC_H_BRUT = 12.31 ; SMIC_M_BRUT = 1867.01 ; SMIC_M_NET ≈ 1443 [à vérifier] ; SMIC_J_ARE = 61.55
BMAF = 478.16 ; CRDS = 0.005
RSA_MF = 651.69 ; PA_MF = 638.28 ; PA_PENTE = 0.5985 ; PA_BONUS_MAX_TAUX = 0.377 (= 240.63)
PA_BONUS_SEUIL = 59 × SMIC_H (726.29) ; PA_BONUS_PLEIN = 138 × SMIC_H (1698.78) ; PA_MIN = 15 ; RSA_MIN = 6
AAH_MAX = 1041.59 ; AAH_PLAF_AN = 12499 (+6250/enfant)
ARE_FIXE = 13.18 ; ARE_T1 = 0.404 ; ARE_T2 = 0.57 ; ARE_CAP = 0.75 ; ARE_MIN = 32.13
ARE_DEGR_SJR = 159.68 ; ARE_DEGR_PLANCHER = 92.57 ; ARE_COEF = 0.75 ; ARE_MAX_J = {<55:548, 55-56:685, 57+:822} ; RC_MAX_J = {<55:456, 55+:624}
AF_T1 = 79980 ; AF_T2 = 106604 ; AF_PAR_ENFANT = 6664 ; QF_PLAFOND = 1807
APL : tables A5 (zones I/II/III), C, P0_MIN = 40.01, R0 (5235 seul), TF, cd/cs ; réduction 5 €
ASF = 200.78 ; CF = 198.16 / 297.27 ; PAJE_AB = 198.16 / 99.08 ; ARS = 429.01 / 452.67 / 468.36

# --- Inputs persona (défauts entre crochets) ---
statut ∈ {salarié, chômeur, sans emploi, handicapé, retraité} ; age ; net_mensuel (par adulte) ; brut_mensuel [net/0.78]
couple ∈ {non, oui} ; enfants = [âges] ; parent_isole ; logement ∈ {locataire, propriétaire, hébergé} ; loyer ; meublé [non] ; zone ∈ {I, II, III}
chomage : sjr (dérivé du brut antérieur), mois_affiliation_24 [24], fin_contrat ∈ {licenciement, RC, fin CDD}, mois_indemnisés_à_date [0]
handicap : taux ∈ {<50, 50-79, ≥80} ; étudiant [non] ; boursier [non]
R_N2 (ressources N-2 pour les plafonds) = 12 × Σ net_mensuel × 0.9 [hypothèse]

# ===================== LEVIERS =====================
# id | plage | rendement Md€ (2027 / année pleine) | net / effets | règle persona

indexation_globale_hors_pensions | π_non_appliqué ∈ [0 ; 3] pts ; inclure_ARE ∈ {non*, oui (paritaire)} | sans ARE : ≈ 1.05 × π (année pleine), ≈ 0.66 × π en 2027 ; avec ARE : 1.45 × π / 0.86 × π | EXCLUSIF des gels par prestation ; effet retour ≈ 0 (ARE : ≈ 7 %)
   persona : chaque prestation × (1 − 1/(1+π/100)) ; pour la PA : (MF + bonus) × π/100 tant que PA > 0 ; ARE seulement si inclure_ARE
pf_gel | π ∈ [0 ; 2.1] | 0.24 × π (2027) ; 0.33 × π (pleine) ; défaut 2027 = 0.5 [projet, décret] | familles
   persona : AF, CF, ASF, PAJE, ARS × (1 − 1/(1+π))
pa_gel | π ∈ [0 ; 2.1] | 0.16 × π (2027) ; ≈ 0.3 × π (pleine) ; défaut 0.33 | persona : ΔPA = −(MF_foyer + Σbonus) × π/100 (si PA > 0)
apl_gel | π ∈ [0 ; 2] | 0.05 × π (2027) ; 0.1–0.2 × π (pleine) ; défaut 0.10 | persona : recalcul de apl() avec L_plaf, C, P0 ÷ (1+π)
rsa_revalo (deux sens) | x ∈ [−2 ; +20] % | 0.15 × x par point (pleine) | persona : RSA_MF × (1 + x) ; si PA_MF est lié : idem
aah_revalo (deux sens) | x ∈ [−2 ; +25] % | 0.146 × x | persona : AAH_MAX × (1 + x)

ac_prelevement_etat | P ∈ [0 ; 4.1] Md€ (défaut 2027 : 2.0) | +P pour l'État, −P pour l'Unédic | **0 pour le solde APU** ; aucun effet ménage
ac_duree_max | mois_max_<55 ∈ {12, 15, 18*, 24} | non chiffré officiellement ; seul point d'ancrage : −3 mois pour les seules RC ≈ 0.73–0.9 Md€/an en régime de croisière (ne pas extrapoler sans chiffrage Unédic) | effet emploi incertain ; report vers RSA et ASS
   persona chômeur : Δdroits_totaux = ARE_mensuelle × (min(durée_droit, new_max) − durée_droit)
ac_coef_duree | c ∈ {0.6, 0.75*, 1.0} | non chiffré | persona : durée = min(max_age, jours_affil × c)
ac_degressivite | seuil_SJR ∈ {120, 159.68*} ; taux ∈ {0.3*, 0.4} ; age_exempt ∈ {55*, aucun} | non chiffré | persona : si SJR > seuil, ARE × (1 − taux) à partir du mois 7
ac_revalo | x % | 0.39 × x | décision paritaire ; persona : ARE × (1 + x)

af_tranches | baisse des seuils ∈ {0*, 10, 20} % | 20 % → 0.53 (IGF-IGAS, via presse) ; linéaire [hypothèse] | persona : af() avec T1, T2 × (1 − baisse)
af_tranche3 | {maintien*, suppression} | 0.37 | persona : af = 0 si R_N2 > T2
af_universelle (sens dépense) | on/off | non chiffré | persona : af() sans modulation
af_maj_age | âge ∈ {14, 18*} | non chiffré | persona : majoration pour les enfants ≥ âge (sauf l'aîné de 2)
ars_recentrage | baisse ∈ {0*, 30} % | 0.5–0.6 | persona : ARS × (1 − baisse)
qf_plafond (deux sens) | plafond ∈ [900 ; 2500] € (base 1807) | hausse : 2000 → −0.8, 2500 → −2.1 (CPO) ; baisse : ≈ +0.46 pour ÷2 (IGF-IGAS) — conflit, ne pas interpoler | persona : ΔIR = (1807 − plafond) × nb_demi_parts_enfants si le foyer est plafonné (barème IR requis)

apl_etudiants | {statu quo*, option TMI≥30 % (0.217), ressources parents (0.55)} | persona étudiant : APL = 0 si les parents ont une TMI ≥ 30 % et le rattachent
pa_pente | p ∈ [0.50 ; 0.62] (base 0.5985) | (0.5985 − p) × 100 × 0.25 Md€ [calcul] | persona : PA recalculée
pa_bonus_2026 | {maintien*, annulation} | 1.8 | persona : bonus max 29.101 % MF à 120 h au lieu de 37.7 % à 138 h
pa_base_ressources_cour | on/off | 0.7 | persona : ASF réelle comptée ; AAH sortie des revenus pro (sans pente)
pa_eligibilite_cour | on/off | 0.3 | persona : PA = 0 si apprenti ou en cumul emploi-retraite
recours_plein (sens dépense) | taux_recours_cible ∈ [actuel ; 100 %] | RSA ≈ 3 Md€ + PA ≈ 3.9 Md€ à 100 % | aucun effet sur les droits du persona
asu | {non*, budget constant, +2 Md€} | 0 / −2 | persona : non modélisable (barème non publié) ; afficher « gagnant ou perdant possible »
fraude_detection | +Δ pts ∈ [0 ; 10] | Δ/100 × 4.27 × 0.6 [hypothèse] | aucun effet persona
rsa_jeunes (sens dépense) | âge_min ∈ {25*, 21, 18} | 21 → −3.1 ; 18 → −2.5 à −6.8 | persona 18-24 sans ressources : RSA = rsa()
```

### Formules compactes (JS)

```js
// ---------- Constantes 2026 ----------
const P = {
  SMIC_H: 12.31, BMAF: 478.16, CRDS: 0.005,
  RSA_MF: 651.69, PA_MF: 638.28, PA_PENTE: 0.5985, PA_BONUS_TAUX: 0.377,
  AAH_MAX: 1041.59,
  ARE: { fixe: 13.18, t1: 0.404, t2: 0.57, cap: 0.75, min: 32.13, degrSJR: 159.68, degrPlancher: 92.57,
         coef: 0.75, maxJ: a => (a < 55 ? 548 : a < 57 ? 685 : 822), rcMaxJ: a => (a < 55 ? 456 : 624) },
  AF: { T1: 79980, T2: 106604, parEnfant: 6664 },
};

// Coefficient familial commun RSA / PA (50 % 2e personne, 30 % 3e-4e, 40 % par enfant au-delà de 2)
function coefFoyer(adultes, nEnf) {
  const n = adultes + nEnf;
  let c = 1 + (n >= 2 ? 0.5 : 0);
  c += 0.3 * Math.max(0, Math.min(n, adultes + Math.min(nEnf, 2)) - 2);
  c += 0.4 * Math.max(0, nEnf - 2);
  return c;
}
function mf(base, adultes, nEnf, parentIsole) {
  return parentIsole ? base * (1.28412 + 0.42804 * nEnf) : base * coefFoyer(adultes, nEnf);
}
// Forfait logement (si aide au logement, propriétaire ou hébergé gratuitement)
function forfaitLogement(base, nPers) {
  if (nPers <= 1) return 0.12 * base;
  if (nPers === 2) return 0.16 * base * 1.5;
  return 0.165 * base * 1.8;
}

// ---------- RSA ----------
// autresRes = ARE + AF (montant versé) + CF + ASF + PAJE AB + AAH + pensions (pas ARS, pas APL)
function rsa({ adultes, nEnf, parentIsole, revenusPro, autresRes, flApplicable }) {
  const MF = mf(P.RSA_MF, adultes, nEnf, parentIsole);
  const FL = flApplicable ? forfaitLogement(P.RSA_MF, adultes + nEnf) : 0;
  const v = MF - revenusPro - autresRes - FL;
  return v >= 6 ? v : 0;
}

// ---------- Prime d'activité ----------
function bonusPA(revIndiv) {
  const lo = 59 * P.SMIC_H, hi = 138 * P.SMIC_H;
  if (revIndiv <= lo) return 0;
  return P.PA_MF * P.PA_BONUS_TAUX * Math.min(1, (revIndiv - lo) / (hi - lo));
}
// revenusIndiv : tableau des revenus pro mensuels nets de chaque adulte (salaires réels uniquement)
// autresRes : ARE + AF de base + CF + ASF
// aahFoyer : AAH perçue ; règle dérogatoire L. 842-8 : traitée comme un revenu pro (pente 59,85 %)
//            uniquement si le foyer a une activité (W > 0). Effet sur le bonus individuel [à vérifier]
function primeActivite({ adultes, nEnf, parentIsole, revenusIndiv, autresRes, flApplicable, aahFoyer = 0 }) {
  const W = revenusIndiv.reduce((a, b) => a + b, 0);
  if (W <= 0) return 0; // pas d'activité → pas de PA (même avec AAH)
  const MF = mf(P.PA_MF, adultes, nEnf, parentIsole);
  const FL = flApplicable ? forfaitLogement(P.PA_MF, adultes + nEnf) : 0;
  const B = revenusIndiv.reduce((s, w) => s + bonusPA(w), 0);
  const base = W + aahFoyer;
  const v = MF + P.PA_PENTE * base + B - Math.max(MF, base + autresRes + FL);
  return v >= 15 ? v : 0;
}
// RSA et PA se cumulent : total = rsa(...) + primeActivite(...)

// ---------- Allocations familiales ----------
// agesEnfants : âges en 2027 ; R_N2 : ressources N-2 (hypothèse 12 × net × 0,9)
function af(agesEnfants, R_N2, annee = 2027) {
  const enf = agesEnfants.filter(a => a < 20);
  const n = enf.length;
  if (n < 2) return 0;
  const base = n === 2 ? 0.32 : 0.73 + 0.41 * (n - 3);
  const ageNeAvantMars2012 = 14 + (annee - 2026); // enfant né avant le 1/3/2012 → majoré dès 14 ans
  const trie = [...enf].sort((a, b) => b - a);
  let maj = 0;
  trie.forEach((a, i) => {
    if (n === 2 && i === 0) return; // jamais pour l'aîné d'une famille de 2 enfants
    if (a >= ageNeAvantMars2012 || a >= 18) maj += 0.16;
  });
  const T1 = P.AF.T1 + P.AF.parEnfant * (n - 2), T2 = P.AF.T2 + P.AF.parEnfant * (n - 2);
  const k = R_N2 <= T1 ? 1 : R_N2 <= T2 ? 0.5 : 0.25;
  return (base + maj) * P.BMAF * k * (1 - P.CRDS);
}

// ---------- APL (locatif ordinaire, au 1/10/2026) ----------
const LPLAF = { I: [336.97, 406.40, 459.32, 525.97, 592.62, 659.26, 725.90, 66.65],
                II: [293.68, 359.47, 404.49, 463.37, 522.24, 581.12, 640.00, 58.88],
                III: [275.25, 333.67, 374.13, 427.74, 481.37, 534.99, 588.61, 53.63] };
const R0 = [5235, 7500, 8946, 9147, 9497, 9850, 10200, 10553, 346]; // seul, couple, 1..6 pàc, +pàc au-delà de 6
const TF = [0.0283, 0.0315, 0.0270, 0.0238, 0.0201, 0.0185, 0.0179, 0.0173, -0.0006]; // idem
const CD = { I: [3.4, 4], II: [2.5, 3.1], III: [2.5, 3.1] };
function idx(couple, pac) { return pac === 0 ? (couple ? 1 : 0) : 1 + Math.min(pac, 5); }
function tab(t, couple, pac) { const i = idx(couple, pac); return pac > 5 ? t[6] + (pac - 5) * t[7] : t[i]; }
function apl({ zone, couple, pac, loyer, meuble = false, R, proprietaire = false, etudiant = false, boursier = false }) {
  if (proprietaire) return 0;
  if (etudiant) R = boursier ? 6900 : 8600;
  const loyerPris = meuble ? loyer * 2 / 3 : loyer;
  const Lp = tab(LPLAF[zone], couple, pac);
  const L = Math.min(loyerPris, Lp);
  const C = pac === 0 ? 61.29 : 75.19 + 13.90 * (pac - 1); // seul et couple sans pàc : même forfait
  const P0 = Math.max(0.085 * (L + C), 40.01);
  const RL = L / tab(LPLAF.II, couple, pac);
  const TL = RL < 0.45 ? 0 : RL < 0.75 ? 0.0045 * (RL - 0.45) : 0.0045 * 0.30 + 0.0068 * (RL - 0.75);
  const i6 = pac === 0 ? (couple ? 1 : 0) : 1 + pac; // index 0..7 pour 0..6 pàc
  const tf = pac > 6 ? TF[7] + (pac - 6) * TF[8] : TF[i6];
  const r0 = pac > 6 ? R0[7] + (pac - 6) * R0[8] : R0[i6];
  let aide = L + C - (P0 + (tf + TL) * Math.max(0, R - r0)) - 5;
  const [cd, cs] = CD[zone];
  const ratio = loyerPris / Lp;
  if (ratio > cs) aide = 0; else if (ratio > cd) aide *= (cs - ratio) / (cs - cd);
  return aide >= 10 ? aide : 0;
}
// R : ressources annuelles des 12 derniers mois ≈ 12 × net × 0,9, hors RSA, PA, AF et AAH [hypothèse]

// ---------- ARE ----------
function are({ brutMensuelAnterieur, age, finContrat = 'licenciement', joursAffil = 730 }) {
  const SJR = brutMensuelAnterieur * 12 / 365;
  let j = Math.max(P.ARE.t1 * SJR + P.ARE.fixe, P.ARE.t2 * SJR);
  j = Math.min(j, P.ARE.cap * SJR);
  j = Math.max(j, Math.min(P.ARE.min, P.ARE.cap * SJR));
  const net = j - Math.min(0.03 * SJR, Math.max(0, j - P.ARE.min))
            - (j > 61.55 ? 0.067 * 0.9825 * j : 0);
  let duree = Math.max(182, Math.round(joursAffil * P.ARE.coef));
  duree = Math.min(duree, finContrat === 'RC' ? P.ARE.rcMaxJ(age) : P.ARE.maxJ(age));
  const degressive = SJR > P.ARE.degrSJR && age < 55; // âge d'exemption 55 ans [à vérifier]
  const jApres = degressive ? Math.max(P.ARE.degrPlancher, 0.7 * j) : j;
  return { brutJour: j, netMois: 30 * net, dureeJours: duree, netMoisApres6: degressive ? 30 * net * jApres / j : 30 * net };
}

// ---------- AAH (déconjugalisée) ----------
function aah({ tauxIncapacite, revenusActiviteMensuels = 0, autresRessourcesMensuelles = 0 }) {
  if (tauxIncapacite < 50) return 0;
  const seuil = 0.3 * 1867.01; // 30 % du SMIC brut mensuel [à vérifier]
  const w = revenusActiviteMensuels;
  const retenu = w <= seuil ? 0.2 * w : 0.2 * seuil + 0.6 * (w - seuil); // abattements 80 % puis 40 % [à vérifier]
  return Math.max(0, P.AAH_MAX - retenu - autresRessourcesMensuelles);
}
```

Tests à intégrer (JS) :
- `rsa` pour un couple avec 2 enfants, AF 152,25 et forfait logement → 1 022,75 €.
- `primeActivite` avec les paramètres 2025 sur les trois cas du Sénat → 261,22 / 311,79 / 390,50 €.
  Ce test ne passe qu'avec `P.PA_MF = 633.21`, `P.SMIC_H = 11.88`, un bonus maximal de 29,101 % du MF atteint à 120 h (au lieu de 37,7 % à 138 h) et `autresRes = 151.80` (AF avant CRDS) pour le 3e cas.
  Avec les paramètres 2026, le 3e cas donne 384,94 €, ce qui est normal.
- `apl` pour une personne seule en zone II, loyer 500 € et R = 0 → ≈ 310 €.
- `af([10, 12], 50000)` → 152,25 € ; `af([16, 12], 50000)` → 152,25 € (l'aîné d'une famille de 2 enfants n'a pas de majoration) ;
  `af([16, 15, 12], 50000)` → 499,56 € ; `af([16, 15, 12], 200000)` → 124,89 € (tranche 3).
- Autres sorties de contrôle, paramètres 2026 [calcul] :
  - `rsa` pour une personne seule avec forfait logement → 573,49 € ;
  - `primeActivite` pour une personne seule au SMIC net de 1 443 € → 159,66 € ;
  - `are` pour un brut antérieur de 2 500 € à 40 ans → 46,85 € brut par jour, ≈ 1 332 € net par mois, 548 jours ;
  - `aah` à 80 % avec 800 € de salaire → 785,63 €.

---

## Toujours incertain

1. **Statut final des mesures 2027.** Article 74 (PA et APL) devant le Sénat jusqu'au 9/12, puis CMP, 49.3 ou ordonnances. Le gel des PF et le recentrage de l'ARS dépendent d'un **décret** dont le contenu n'est pas publié. Le prélèvement Unédic passe par un arrêté.
2. **Rendements APL** : gouvernement 101 M€ en 2027 (≈ 0,4 Md€ en année pleine implicite) contre Cour 0,1 / 0,2 Md€.
3. **Pente de la PA** : la variante DGCS à 3,3 Md€ affiche « 4,5 points » pour une baisse effective de 6,5 points (59,85 → 53,35).
4. **Quotient familial** : chiffrages CPO (hausse) et IGF-IGAS (baisse) incompatibles en pente ; année de base CPO inconnue. Le barème IR n'est pas dans ce fichier.
5. **Revue IGF-IGAS** : chiffres repris de la presse (530 M€, 591 000 ménages, 370 M€, 460 M€, 550 M€, 690 M€, 450 M€) ; date juin ou 24 juillet 2026. Le PDF officiel n'a pas été lu.
6. **ASU** : chiffres CAE et DREES-IGAS lus via un site secondaire ; barème non publié, donc non modélisable par persona.
7. **Non-recours** : le chiffre RSA (3 Md€, 330 €) date d'un ancien millésime DREES ; le chiffre PA (3,9 Md€) est notre calcul sur une distribution relayée par un site non officiel.
8. **Chômage** : l'Unédic prévoit 8,8 % en 2027. Au-delà de 9 % (ou +0,8 point en un trimestre), le coefficient 0,75 tombe et la durée remonte à 730 jours pour les moins de 55 ans : un **coût automatique** non chiffré. L'âge d'exemption de la dégressivité (55 ou 57 ans) reste à vérifier. Les leviers durée, affiliation et seniors n'ont **pas de chiffrage officiel récent**.
9. **AAH** : les abattements 80 % / 40 % sur les revenus d'activité sont à recouper (art. R. 821-4 CSS). Dépense 2027 inconnue (PAP 2027 non lu).
10. **APL** : R0 couple 7 500 € (calcul) contre 7 501 € (presse) ; définition de R simplifiée (net imposable après 10 %) ; tables issues du calcul et non de l'arrêté du 28/9/2026 lui-même (une seule valeur contrôlée).
11. **ARS 2026** : plafonds de ressources (28 956 € / 35 638 €) via CLEISS, non recoupés.
12. **Dates** : loi de transposition RC (2 ou 11 juin 2026) ; décret majoration AF (27 ou 28 février 2026).
13. **Prélèvements Unédic 2023 et 2024** : seule la somme 4,6 Md€ est solidement dérivée ; la ventilation 2,0 / 2,6 est à vérifier dans l'arrêté du 27/12/2023.
14. **Persona** : conversion du revenu mensuel en ressources N-2 (AF, CF, ARS) et en R (APL) : simplification sans actualisation.

## Sources principales

- Cour des comptes, *Contribution au rétablissement des finances publiques*, 9/11/2026 : [rapport](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-Contribution-retablissement-finances-publiques.pdf), [synthèse](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-synthese-Contribution-retablissement-finances-publiques.pdf)
- HCFEA, Conseil de la famille, *Note d'analyse PLFSS et PLF 2027*, oct. 2026 : https://hcfea.gouv.fr/sites/hcfea/files/2026-10/Note%20d'analyse%20PLFSS%20et%20PLF_Conseil%20de%20la%20famille.pdf
- Sénat, *L'essentiel PLFSS 2027* : https://www.senat.fr/lessentiel/plfss2027.pdf ; rapport d'information n° 728 (2025-2026) sur la prime d'activité : https://www.senat.fr/rap/r25-728/r25-7281.pdf
- Unédic, prévisions d'octobre 2026 : https://www.unedic.org/publications/previsions-financieres-de-lunedic-octobre-2026 ; CP du 21/10/2026 et CP du 30/6/2026 (pas de revalorisation)
- IFRAP, Unédic (2/11/2026) : https://www.ifrap.org/budget-et-fiscalite/assurance-chomage-letat-sapprete-prelever-en-2027-un-excedent-qui-nexiste-deja-plus ; fraude CAF : https://www.ifrap.org/emploi-et-politiques-sociales/fraudes-la-caf-509-meu-detectes-en-2025
- solidarites.gouv.fr, revalorisation au 1/4/2026 : https://solidarites.gouv.fr/revalorisation-annuelle-des-prestations-sociales-au-1er-avril-2026
- service-public.fr : RSA F19778, prime d'activité F2882, AF F13213, ASF F815, CF F13214, PAJE F2552, AAH F12242, ARE F14860
- Ministère du Logement, *Les aides personnelles au logement – éléments de calcul* (avril 2024) : https://www.ecologie.gouv.fr/sites/default/files/documents/Brochure-bareme-2024-APL.pdf
- OpenFisca-France, `ppa.py` (articulation RSA / PA) : https://github.com/openfisca/openfisca-france
- Presse et sites spécialisés (statut, chiffres relayés) : MoneyVox (art. 74), Legifiscal (332 M€ / 101 M€), Selectra et Tribunal du Net (IGF-IGAS), Banque des territoires (ASU, majoration AF, non-recours), Élysée Conseils (ASU, CAE), ADCF (non-recours PA), Cerfrance (RC), FO (lettre de cadrage), SeLoger et Kohen avocats (APL octobre 2026), economie.gouv.fr (QF)
