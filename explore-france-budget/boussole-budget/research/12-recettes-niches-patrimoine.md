# 12 — Recettes : niches fiscales, allègements de cotisations, hauts revenus et patrimoine, grands impôts

*Recherche du 21 novembre 2026. Ce fichier contient à la fois les données (partie 1) et les leviers chiffrés (partie 2).*

Conventions (identiques à [01-background.md](./01-background.md)) :
- **[officiel]** : PLF, Voies et moyens (VM), lois, Insee, DGFiP, Cour des comptes, CPO, rapports parlementaires.
- **[estimation]** : chiffrage d'un tiers ou du Gouvernement, contestable.
- **[calcul]** : dérivé par nous à partir de chiffres sourcés.
- **[hypothèse]** : calibrage du modèle, à remplacer dès qu'une donnée existe.

**Convention de signe pour tous les leviers : `+` = recette supplémentaire pour les APU (Md€, 2027, statique sauf mention).**
Une baisse d'impôt a donc un rendement négatif.

Blocs de l'app concernés :
- **Niches fiscales** : 88,3 Md€, valeur par défaut, PLF 2026.
- **Allègements de cotisations** : ≈ 78 Md€ ; la Cour retient 77,5 Md€ en 2026.
- **Très hauts patrimoines.**
- Les grands impôts (TVA, IR, CSG, IS) sont ajoutés pour être complet.

> **Hors périmètre de ce fichier : l'abattement de 10 % des retraités (4,7 Md€).** Il est déjà traité dans les fichiers pensions
> (02/03). Les chiffrages contradictoires du plafond à 3 000 € (0,88 / 1,1 / 1,4 Md€) sont signalés en §1.A.4 pour mémoire.

---

## 0. Où en sont les textes au 21 novembre 2026

| Étape | Date | Résultat | Source |
|---|---|---|---|
| Dépôt du PLF 2027 (AN n° 3210) | 1/10/2026 | Effort de 54 Md€, dont 43 Md€ de mesures nouvelles ; déficit visé de 5,0 % du PIB | [Légifiscal synthèse](https://www.legifiscal.fr/actualites-fiscales/4658-plf-2027-plfss-2027-tableau-synthese-principales-mesures.html) |
| AN, 1re partie, votes intermédiaires | 16/10 et 27/10/2026 | Zucman (am. 2566) **rejetée 35–70** ; ISF rejeté. Suppression de la surtaxe IS (art. 15) **79–77**. Am. I-3807 (holdings, trésorerie) adopté | [datan 8859](https://datan.fr/votes/legislature-17/vote_8859), [datan 8860](https://datan.fr/votes/legislature-17/vote_8860), [Légifiscal 4706](https://www.legifiscal.fr/actualites-fiscales/4706-contribution-exceptionnelle-benefices-grandes-entreprises-deputes-suppriment-reconduction-2027.html), [Légifiscal 4709](https://www.legifiscal.fr/actualites-fiscales/4709-plf-2027-taxe-holdings-deputes-veulent-entrer-tresorerie-dormante.html) |
| AN, vote sur l'ensemble de la 1re partie | **4/11/2026** | **Rejet.** Tous les votes intermédiaires tombent. Le Sénat est saisi du **texte initial du Gouvernement** | [Légifiscal 4722](https://www.legifiscal.fr/actualites-fiscales/4722-plf-2027-rejete-assemblee-amendements-pourraient-revenir-senat.html), [Légifiscal 4735](https://www.legifiscal.fr/actualites-fiscales/4735-plf-2027-principaux-articles-adoptes-commission-finances-senat.html) |
| Sénat, commission des finances | 12/11/2026 | Positions de la rapporteure générale (C. Lavarde), détaillées en §1.A.4 | [Légifiscal 4735](https://www.legifiscal.fr/actualites-fiscales/4735-plf-2027-principaux-articles-adoptes-commission-finances-senat.html) ; [liasse RG](https://www.senat.fr/fileadmin/cru-1794475262/Presse/Documents_pdf/PLF2027_Liasse_amdts_RG.pdf) |
| Sénat, séance publique | ouverte le 20/11 ; amendements de séance 1re partie le 23/11 ; **vote solennel le 9/12** ; CMP mi-décembre | **Aucun article de recettes n'est encore voté en séance au 21/11** | [Sénat, calendrier](https://www.senat.fr/ordre-du-jour/files/02_Calendrier_budgetaire_PLF2027_20261029.pdf) ; Légifiscal 4722 |
| PLFSS 2027, art. 7 (compléments de salaire intégrés à la RGDU) | Sénat, 12/11/2026 | **Adopté 184–16 (142 abst.)**, avec entrée en vigueur **reportée au 1/4/2027**. PLFSS adopté au Sénat le 18/11. CMP prévue le 26/11 (cf. [05 §0.1](./05-sante-leviers.md)) | [Public Sénat](https://www.publicsenat.fr/actualites/economie/budget-de-la-secu-le-senat-reporte-au-1er-avril-la-baisse-des-allegements-de-cotisations-patronales) |

**Pour l'interface :**
- Aucune mesure fiscale du PLF 2027 n'est votée définitivement.
- La CDHR, la surtaxe IS 2026, la taxe holdings « somptuaire », la CSG capital à 10,6 % et la RGDU sont **en vigueur (ligne de base)**, par la LF 2026 (loi 2026-103 du 19/2/2026), la LFSS 2026 et le décret de juin 2026.

---

# PARTIE 1 — DONNÉES

## 1.A Niches fiscales (dépenses fiscales)

### 1.A.1 Montant total : quatre chiffres qui ne mesurent pas la même chose

| Chiffre | Année | Périmètre | Source |
|---|---|---|---|
| **88,3 Md€** (465 dispositifs) | 2026 (prévision) | Périmètre courant du PLF 2026. Depuis le PLF 2024, une partie des taux réduits de TVA est sortie du classement | [VM tome II PLF 2026, p. 13](https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087933/file/Voies_et_moyens_Tome_2_2026.pdf) [officiel] |
| 89,4 / 91,8 Md€ | 2024 (définitif) / 2025 (révisé) | Même périmètre | idem [officiel] |
| « > 91 Md€, stable 2025-2027 » | 2025-2027 | VM PLF 2027, relayé par la presse | [Meilleurtaux, oct. 2026](https://placement.meilleurtaux.com/placement-financier/actualites/2026-octobre/impot-2027-3-niches-ir-les-plus-couteuses.html) [estimation, source secondaire] |
| **103,4 Md€** (459 dispositifs) | PLF 2027 | « Documentation budgétaire », citée sans plus de détail | [Amendement RG Sénat FINC.5](https://www.senat.fr/fileadmin/cru-1794475262/Presse/Documents_pdf/PLF2027_Liasse_amdts_RG.pdf) |
| **105,6 Md€** (474 dispositifs) | 2025 | **Périmètre constant**, ancienne convention TVA | [Cour des comptes, note du 9/11/2026, p. 7 et 11](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-note-structurelle-Depenses-fiscales.pdf) [officiel] |

**Réconciliation [estimation]**
- Selon la Cour (p. 17), la nouvelle convention TVA « minore optiquement » le ratio d'environ 5 points de recettes fiscales, soit environ 12 à 17 Md€.
- Le chiffre de 103-106 Md€ correspond donc à l'ancien périmètre, et celui de 88-92 Md€ au périmètre affiché.
- **Défaut de l'app : 88,3 Md€.** Afficher en info-bulle « 105,6 Md€ à périmètre constant (Cour) ».
- Le tome II du PLF 2027 n'a pas pu être téléchargé : budget.gouv.fr ne répondait pas aux requêtes automatisées. Les valeurs 2027 ci-dessous sont celles relayées par des sources secondaires.

Autres repères [officiel, Cour 9/11/2026] :
- L'IR concentre 44 Md€ de niches (48 %) en 2025.
- Le trio IR + IS + TVA en représente environ 90 %.
- 22 dispositifs de plus de 1 Md€ pèsent environ 60 % du coût.
- 13 % des dispositifs ne sont pas chiffrés.
- Les bénéficiaires ne sont connus que pour 42 % d'entre eux.
- Les réductions et crédits d'impôt sur le revenu ont coûté 15 Md€ en 2024 ([JeChange](https://www.jechange.fr/banques/news/plafond-niches-fiscales-10000-euros-surplus-efface-exceptions), qui cite la Cour).

### 1.A.2 Les 20+ niches les plus coûteuses (M€)

Sources des colonnes :
- 2024 et 2025 : [Cour, note du 9/11/2026, tableau 1](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-note-structurelle-Depenses-fiscales.pdf), à partir des VM.
- 2026 : [VM tome II PLF 2026, « dépenses fiscales les plus coûteuses » p. 25, et liste détaillée](https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087933/file/Voies_et_moyens_Tome_2_2026.pdf) [officiel].
- 2027 : PLF 2027, via la presse ou le Sénat, uniquement là où le chiffre a été trouvé.

| # | Dispositif (code VM) | 2024 | 2025 | 2026 | 2027 (PLF 27) | Bénéficiaires / qui en profite | Bloc / persona |
|---|---|---|---|---|---|---|---|
| 1 | Crédit d'impôt recherche (200302) | 7 800 | 8 068 (exéc. **7,3 Md€**, Sénat) | 8 041 | **> 7 400** ([Sénat NP R&D PLF 2027](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_Remboursements_et_degrevements_PLF_2027.pdf)) | 17 079 entreprises (2025). Grandes entreprises = 42 % des créances (2021). 28 groupes captent 27 % du CIR. PME = 80 % des bénéficiaires mais 27 % des montants | Entreprises ; persona : 0 direct |
| 2 | Crédit d'impôt emploi à domicile, CISAP (110246) | 6 420 | 7 029 | 7 208 | **7 100** pour **5,2 M** ménages, soit 1 365 €/foyer ([JeChange](https://www.jechange.fr/banques/news/plafond-niches-fiscales-10000-euros-surplus-efface-exceptions)) | 4,9 M ménages (Cour 2026). **D10 = 44 % de l'avantage** ([Cour, contribution 9/11/2026, mesure 15](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-Contribution-retablissement-finances-publiques_0.pdf)). Garde d'enfants et autonomie = 27 % du coût (CPO 2023) | Persona (entrée « dépenses emploi à domicile ») |
| 3 | Abattement 10 % pensions (120401) | 4 803 | 5 322 | 4 665 | 4 715 avec plafond à 3 000 € (5 598 en 2026 selon le PLF 27) | 15,3 M bénéficiaires, 308 €/an en moyenne | **Exclu : voir 02/03** |
| 4 | Pacte Dutreil, DMTG (520110) | 5 000 (Cour : **5 500**) | 4 000 | 4 000 | « préservé » (PLF 27) | Transmissions d'entreprises. Taux effectif sur donation 5,625 % au lieu de 45 % | Successions ; persona : 0 sauf entrée « transmission d'entreprise » |
| 5 | Participation, intéressement, épargne salariale (120108) | 2 890 | 2 890 | 2 890 | ≈ 3 000, bénéficiaires « non déterminés » | Salariés des grandes entreprises (non chiffré) | Persona (entrée « primes épargnées ») |
| 6 | TVA 10 % travaux dans les logements (730213) | 2 195 | 2 205 | 2 465 | n.d. | Propriétaires | TVA |
| 7 | TVA 10 % restauration (730221) | 2 025 | 2 035 | 2 275 | n.d. | Consommateurs et restaurateurs (incidence partagée) | TVA |
| 8 | Exonération IR des heures supplémentaires (120146) | 2 144 | 2 212 | 2 250 | n.d. | Salariés faisant des heures sup (plafond 7 500 €/an) | Persona (entrée « heures sup €/an ») |
| 9 | Réduction d'impôt pour dons des particuliers (110201) | 1 990 | 2 204 | 2 204 | n.d. | Hors plafond global. 66 %, ou 75 % jusqu'à 2 000 € (« Coluche ») | Persona (dons €/an) |
| 10 | Déduction travaux, revenus fonciers (130201) | 1 990 | 1 990 | 1 990 | n.d. | Bailleurs | Persona (revenus fonciers) |
| 11 | Crédit d'impôt garde d'enfants < 6 ans (110203) | 1 737 | 1 799 | 1 799 | **1 800** pour 1,9 M foyers, soit 947 € | Familles avec enfants de moins de 6 ans | Persona (enfants < 6 ans) |
| 12 | Mécénat des entreprises (210309) | 1 635 | 1 730 | 1 730 | n.d. | Entreprises | 0 direct |
| 13 | Gazole non routier agricole (800229) | 1 754 | 2 147 | 1 693 | « maintenu » | Agriculteurs | 0 direct |
| 14 | Exonération IR des prestations familiales et de l'AAH (120202) | 1 503 | 1 558 | 1 558 | n.d. | Familles, personnes handicapées | Persona (non retenu comme levier) |
| 15 | Accises carburants outre-mer (800401) | 1 466 | 1 466 | 1 466 | « maintenu » | DOM | 0 |
| 16 | Duflot/Pinel (110261) | 1 469 | n.d. | 1 349 | en extinction | Investisseurs locatifs, très concentré en haut | Persona (réduction « investissement ») |
| 17 | Taux TVA DOM 8,5 % / 2,1 % (710103) | | | 1 300 | | DOM | 0 |
| 18 | Remboursement gazole transport routier (800221) | | | 1 178 | | Transporteurs | 0 |
| 19 | TVA 5,5 % rénovation énergétique (730223) | | | 1 050 | | Propriétaires | TVA |
| 20 | Demi-part enfants à charge, parent isolé (110110) | | | 865 | | Familles monoparentales | Persona (quotient familial) |
| 21 | PTZ (210313) | | | 838 | | Primo-accédants | 0 |
| 22 | RI investissements productifs outre-mer (110224) | | | 831 | | 84 % des 28 935 bénéficiaires dans D10, 52 % dans les deux derniers centiles ; 14 560 €/bénéficiaire ([CPO 2024](https://vie-publique.fr/files/rapport/pdf/295784.pdf)) | Persona (réductions « placement ») |
| 23 | Exonération des intérêts du livret A (140102) | | | 793 | | Épargnants | 0 |

Lignes retenues sous le top 20, utiles aux leviers (2026, VM PLF 2026) :
- **Assurance-vie, régime IR des produits (140119) : 569 M€.**
- LDDS : 326 M€. LEP : 108 M€.
- **PEA (140117, 150708) : non chiffré (nc).**
- Exonération des salaires des apprentis (120109) : 526 M€.
- PER individuel, déduction des versements (art. 163 quatervicies, 100112) : non extrait du VM. La Cour l'estime à **1,8 Md€ (2024), 2,2 Md€ (2025)** ([note patrimoine du 21/9/2026](https://www.ccomptes.fr/sites/default/files/2026-09/20260921-note-structurelle-Fiscalite-du-patrimoine_1.pdf)). Elle chiffre l'ensemble « épargne retraite » à 2,8 Md€ en 2024.

**Niches hors classement officiel** (non comptées dans les 88,3 Md€) :
- **Niche Copé** (exonération à 88 % des plus-values sur titres de participation, IS) : **≈ 7,1 Md€/an en moyenne 2019-2024**, plus de 12 000 sociétés. La Cour (observations définitives, juin 2026) recommande de la **maintenir** pour cause de concurrence fiscale européenne ([Le Journal des Entreprises](https://www.lejournaldesentreprises.com/article/la-cour-des-comptes-veut-preserver-la-niche-cope-pour-les-entreprises-2144611)) [estimation, chiffre relayé par la presse].
- **Régime successoral de l'assurance-vie** (abattement de 152 500 € par bénéficiaire) : **≈ 5 Md€ en 2024** (DG Trésor, cité par la [Cour, note patrimoine p. 30](https://www.ccomptes.fr/sites/default/files/2026-09/20260921-note-structurelle-Fiscalite-du-patrimoine_1.pdf)). Ce régime est classé comme dépense fiscale à l'IR mais pas aux DMTG.
- **Démembrement de propriété** : 0,6 à 3,2 Md€ (2019, démembrements immobiliers) ; dons familiaux d'argent : 0,6 Md€ (Cour, idem).
- **Compléments de salaire exemptés** (niches sociales) : assiette de 80,5 Md€, **coût net de 16,7 Md€ en 2026**. Dont aides directes (titres-restaurant, chèques vacances, CSE, CESU) : assiette 11,9 Md€, coût 5,5 Md€ ([Cour, contribution, p. 42](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-Contribution-retablissement-finances-publiques_0.pdf)).

### 1.A.3 Plafonnement global (art. 200-0 A CGI) [officiel]

- **10 000 €/foyer**, porté à 18 000 € pour l'outre-mer et les Sofica.
- Sont **hors plafond** : les dons, la scolarité, les situations familiales (QF, demi-parts), les déductions du revenu (PER, déficit foncier), Malraux et monuments historiques.
- Le PLF 2027 **ne modifie pas** le plafond.

Impact mesuré :
- Revenus 2021 : **17 041 foyers** dépassent le plafond, pour un supplément d'impôt total d'**environ 45 M€** (moyenne 2 630 €, médiane 1 421 €).
- C'est un **minorant**, car les foyers ajustent leurs dépenses au plafond ([CPO, oct. 2024, p. 136](https://vie-publique.fr/files/rapport/pdf/295784.pdf)).
- Selon la Cour, environ 200 foyers tirent plus de 100 000 € d'avantage, surtout grâce à des dispositifs non plafonnés ([MoneyVox](https://www.moneyvox.fr/impot/actualites/110591/impot-sur-le-revenu-le-taux-moyen-imposition-a-recule-selon-la-cour-des-comptes)).
- **Aucun chiffrage officiel** n'existe pour un abaissement du plafond à 8 000 € (cf. « Toujours incertain »).

### 1.A.4 Mesures « niches » du PLF 2027 et leur statut au 21/11/2026

Selon [JeChange](https://www.jechange.fr/banques/news/plafond-niches-fiscales-10000-euros-surplus-efface-exceptions), le PLF 2027 « ne récupère que 3,985 Md€ sur les niches, environ 4,5 % de leur coût, avec quatre mesures ciblées » [estimation, source secondaire].

| Mesure (article PLF 27) | Rendement 2027 | Statut au 21/11 |
|---|---|---|
| Plafond spécifique de 3 000 € pour l'abattement de 10 % des retraités (art. 3) | **Conflit** : 0,88 Md€ (VM : 5 598 → 4 715) / 1,1 Md€ ([MoneyVox](https://www.moneyvox.fr/impot/actualites/110747/impots-ptz-donations-tout-ce-qui-va-changer-si-le-budget-2027-reste-en-etat)) / 1,4 Md€ pour 4,6 M foyers ([Deloitte](https://blog.avocats.deloitte.fr/plf-2027-qui-supportera-leffort-budgetaire/)) | Texte initial au Sénat. **Voir 02/03** |
| Fiscalisation des IJ : AT/MP en totalité, ALD à 50 % (art. 2) + CSG sur IJ alignée (PLFSS) | 1,4 Md€ en tout (fiscal + CSG, Deloitte) ; 0,9 Md€ de recette IR affectée à la Sécu (Sénat) | Commission du Sénat : **ALD fiscalisées en totalité** |
| Indemnités de rupture : exonération plafonnée à 1 PASS (48 060 €) (art. 2 + PLFSS art. 6) | 0,8 Md€ (fiscal + social, Deloitte) ; 0,3 Md€ social (Sénat) | Commission du Sénat : ruptures notifiées à partir du 1/10/2026 seulement |
| LMNP : amortissements plafonnés à 2,5 % et 7 000 €/an, suppression du report (art. 7) | non trouvé | Supprimé à l'AN (tombé). Commission du Sénat : exclut les locations commencées avant le 1/10/2026 |
| Assurance-vie : 3 conditions pour le régime successoral (art. 6) | non trouvé | Commission : PER d'entreprise exclus |
| Apport-cession (art. 5) | non trouvé | Commission : fin du report seulement si la holding a vendu les titres |
| Fenêtre donations à 6 % (5 % avec don associatif), 18-50 ans, ≤ 100 k€ ; dons familiaux exonérés 31 865 → 50 000 € (art. 4) | **coût** non trouvé | Commission : fenêtre prolongée |
| CIR et Dutreil | « préservés » (0) | — |
| Sofica : taux de 48 % supprimé, plafond 18 000 → 15 000 € | faible | Commission du Sénat (nouveau) |
| **Commission du Sénat, art. additionnel après l'art. 2** : suppression de la RI frais de scolarité, de la demi-part des parents isolés d'enfants majeurs, alignement des apprentis sur les étudiants (3 SMIC mensuels), fin des exonérations réservistes / service civique / VIE | RI scolarité **+0,4 Md€** ; demi-part **+0,6 Md€** ([CPO 2024, tableau 17](https://vie-publique.fr/files/rapport/pdf/295784.pdf)). Pour la demi-part, 58 % des bénéficiaires et 71 % de la dépense sont dans les 4 déciles supérieurs (2023, Sénat). Apprentis : partie des 526 M€ | Commission seulement ; **séance à venir** |

---

## 1.B Allègements généraux de cotisations

### 1.B.1 Coût : des chiffres très différents selon le périmètre

| Chiffre | Année | Périmètre | Source |
|---|---|---|---|
| **75,6 Md€** | 2025 | Allègements généraux, tous régimes (y compris Agirc-Arrco et Unédic) | [Cour, contribution 9/11/2026, tableau 19](https://www.ccomptes.fr/sites/default/files/2026-11/20261109-Contribution-retablissement-finances-publiques_0.pdf) [officiel] |
| **77,5 Md€**, dont 61,8 Md€ pour les régimes de base | 2026 (prévision) | idem | idem — **défaut de l'app (≈ 78)** |
| 74 Md€ | 2026 | « allègements généraux » | [CAE, note n° 91, juin 2026](https://cae-eco.fr/static/pdf/CAE091_Strategie-emploi-salaires_260623.pdf) (Bozio, Wasmer) |
| 75 Md€ | — | Ordre de grandeur du ministre du Travail | presse ([MoneyVox](https://www.moneyvox.fr/votre-argent/actualites/110700/bas-salaires-farandou-envisage-une-reforme-de-fond-des-allegements-de-charges)) |
| ≈ 52 Md€ | 2027 | Part **compensée par l'affectation de TVA**, régimes de base | [Sénat, avis PLFSS 2027 n° 139, p. 63](https://www.senat.fr/rap/a26-139/a26-1391.pdf) |
| 75 Md€ | 2023 | « exonérations patronales » (rapport Bozio-Wasmer) | [vie-publique](https://www.vie-publique.fr/en-bref/295634-exonerations-de-cotisations-patronales-75-milliards-euros-en-2023) |
| 211 Md€ | 2023 | Toutes aides aux entreprises (Sénat), cf. 01 | — |

Dynamique :
- +271 % depuis 2014 (Cour).
- Sans le gel de juin 2026, la hausse du SMIC de 2,41 % au 1/6/2026 aurait coûté +2,2 Md€ en 2026 (Cour).
- Le taux de cotisation employeur au SMIC est passé de 45 % (1993) à 6,9 % (2024) ([Bozio-Wasmer, rapport d'étape](https://www.strategie.gouv.fr/sites/strategie.gouv.fr/files/atoms/files/rapport_detape_final_-_7_mai_2024.pdf)).

### 1.B.2 Réformes 2025-2027 [officiel]

1. **LFSS 2025 et décret du 4/9/2025.** Création de la **réduction générale dégressive unique (RGDU)** au 1/1/2026.
   - Elle remplace les « bandeaux » maladie (sortie à ≈ 2,5 SMIC) et famille (≈ 3,5 SMIC).
   - Sortie à **3 SMIC**.
   - Surcroît de cotisations de **1,9 Md€ en 2026** (Cour, note 66).
   - Le Sénat parle de 1,6 Md€ laissés à la Sécurité sociale.
2. **Décret n° 2026-509 du 12/6/2026 : gel du barème RGDU** sur le SMIC du 1/1/2026.
   - Gain de 2,1 Md€ de cotisations et 2,8 Md€ sur le solde en 2026.
   - Effet année pleine de 2,1 Md€ dans le tendanciel 2027.
   - L'État récupère 5,6 Md€ de TVA (gain 2026 + 2027) via l'art. 49 du PLF 2027 ([Sénat avis PLFSS, p. 13 et 27-28](https://www.senat.fr/rap/a26-139/a26-1391.pdf)).
   - **La Cour chiffre la poursuite du gel sur toute l'année 2027 à +2,5 Md€** (net des retours fiscaux). Le Gouvernement l'a retenue dans le PLFSS 2027.
3. **PLFSS 2027, art. 7 : intéressement, participation, abondement et PPV intégrés au salaire servant au calcul de la RGDU.**
   - **+3,7 Md€** en 2027, à comportements inchangés. Annexe 9 : 3,3 + 0,4.
   - Sénat : adopté le 12/11, mais **au 1/4/2027**. Le rendement 2027 serait d'environ 2,8 Md€ [calcul : 3,7 × 9/12] ; 3,4 Md€ sont cités en séance.
   - Le MEDEF chiffre l'ensemble à « plus de 11 Md€, dont 9,3 Md€ d'allègements en moins » (cumul avec les mesures 2025-2026) [estimation partisane].
4. **Cour, mesure 13** (3,5 Md€) = gel 2027 (+2,5) + forfait social à 8 % sur les aides directes (+0,8) + tarif agent IEG (+0,2).

### 1.B.3 Effets sur l'emploi : évaluations

- **Rapport Bozio-Wasmer** (3/10/2024, [vie-publique](https://vie-publique.fr/files/rapport/pdf/295596.pdf)), avant la RGDU :
  - Élasticité emploi / coût du travail retenue : **−0,6 au SMIC**, décroissante jusqu'à 2 SMIC. Pour mémoire, −0,4 à −0,5 pour les plus de 25 ans, −0,8 à −1,5 pour les moins de 25 ans ; les ex-post du CICE impliquent environ −0,3.
  - Scénario « **suppression des bandeaux sans recyclage** » (sortie ≈ 1,9 SMIC) : **+12,1 Md€** statique, **−61 000 ETP**, dont 52 000 au-delà de 1,2 SMIC.
  - Variante avec recyclage (sortie à 2,2 SMIC) : **+50 000 ETP** à coût constant.
- **CAE n° 91 (juin 2026)** :
  - Effets d'emploi aujourd'hui plus faibles qu'en 1990, mais forts pour les bas salaires et les jeunes.
  - « Effet de pente » : pour +100 € de revenu disponible sous le salaire médian, l'employeur doit payer **300 à 400 €** de plus.
  - Les deux tiers des salariés ont un salaire compris entre 1 et 1,6 SMIC.
  - Recommandation : désindexer les allègements du SMIC.
- **COR / Trésor / OFCE** (dans 01) : une hausse des cotisations employeurs de ≈ 6 Md€ coûte −20 000 à −75 000 emplois à 10 ans, soit ≈ 3 300 à 12 500 emplois par Md€ [calcul].
- Ordre de grandeur Bozio-Wasmer : 61 000 / 12,1 ≈ **5 000 ETP par Md€** retiré au-dessus de 1,2 SMIC [calcul]. Ce ratio dépend d'une **base pré-RGDU** : la RGDU a déjà absorbé les bandeaux.

---

## 1.C Hauts revenus, très hauts patrimoines, capital

### 1.C.1 Contribution différentielle sur les hauts revenus (CDHR) [officiel]

**Règle** (CGI art. 224) :
- Taux plancher de 20 % du RFR retraité.
- S'applique si le RFR dépasse **250 000 €** (personne seule) ou **500 000 €** (couple).
- CDHR = 20 % × RFR − (IR + CEHR + prélèvements libératoires, majorés de 1 500 € par personne à charge et de 12 500 € pour un couple).
- Acompte de 95 % versé en décembre.

| Année | Prévu | Réalisé ou révisé | Source |
|---|---|---|---|
| 2025 | 2,0 Md€ (PLF 25), puis 1,9 → 1,5 → 1,4 | **Acomptes 369,4 M€** ; total estimé **520 M€** (÷ 4). 7 117 foyers, acompte moyen 52 190 €, RFR moyen 1,95 M€, taux moyen d'imposition 14,9 % | [AN, rapport d'information n° 3189 (Juvin, 23/9/2026)](https://www.assemblee-nationale.fr/dyn/opendata/RINFANR5L17B3189.html) |
| 2026 | 1,5 Md€ (PLF 26), puis **0,65 Md€** (janvier 2026) | IPP : rendement mécanique de 1,8 Md€, mais ≈ 0,5 Md€ si les foyers suppriment leurs revenus au PFU | [IPP, chap. fiscalité 2026](https://www.ipp.eu/wp-content/uploads/2026/06/chapitre_fiscalite_2026-2.pdf) |
| 2027 | **≈ 0,6 Md€** (PLF 27) | — | [MoneyVox](https://www.moneyvox.fr/impot/actualites/110660/impot-sur-le-revenu-3-mauvaises-surprises-et-une-bonne-nouvelle-dans-le-budget-2027) |

- **Durée** : la LF 2026 (art. 2) l'a prorogée **jusqu'à l'année où le déficit public repasse sous 3 % du PIB**. Elle fait donc partie de la **ligne de base 2027**.
- La presse écrit que le PLF 27 la « prolonge » : c'est sans objet juridique.
- Pistes non retenues : un passage à 30 % (amendement écologiste CF627) a été **rejeté** en commission à l'AN.
- Cause de la faiblesse du rendement : le **pilotage des dividendes**.
  - +138 % de distributions en décembre 2024.
  - −16 % de dividendes au PFU au 1er semestre 2025 (DLF).
- Sources : AN 3189 ; [LCL](https://www.lcl.fr/banque-privee/actualites/juridique-fiscalite/prorogation-de-la-contribution-differentielle-sur-les-hauts-revenus).

### 1.C.2 CEHR (pour mémoire, art. 223 sexies CGI) [officiel]

- Taux : 3 % puis 4 % au-delà de 250 000 / 500 000 € de RFR. Pour un couple : 3 % de 500 000 € à 1 M€, 4 % au-delà.
- Rendement ≈ **2 Md€** (Cour, note patrimoine, n. 50, qui cite aussi la CDHR à 0,4 Md€).

### 1.C.3 Taxe Zucman (impôt plancher de 2 % sur les patrimoines ≥ 100 M€)

**Fourchette de rendement [estimation]**
- 15 à 25 Md€ selon ses défenseurs ([MoneyVox, 17/10/2026](https://www.moneyvox.fr/impot/actualites/110879/budget-2027-le-retour-de-isf-et-la-taxe-zucman-sur-les-ultrariches-rejettes)).
- « Jusqu'à 20 Md€ selon ses promoteurs, avec le risque d'un niveau très inférieur » une fois pris en compte les comportements et la mobilité du capital ([Cour, note patrimoine, encadré p. 26](https://www.ccomptes.fr/sites/default/files/2026-09/20260921-note-structurelle-Fiscalite-du-patrimoine_1.pdf)).
- 5 à 25 Md€ selon les hypothèses (01).
- Assiette : environ 1 800 foyers.

**Votes**
- Proposition de loi adoptée à l'AN en février 2025, puis rejetée au Sénat.
- Rejetée à l'AN (PLF 2026) le 31/10/2025.
- **Rejetée à l'AN (PLF 2027) le 16/10/2026 : 35 pour, 70 contre** (am. 2566 Coquerel). Am. 471 rejeté 35–68.
- **Non reprise par la commission des finances du Sénat** ; Légifiscal ne la cite pas parmi les mesures susceptibles de revenir.

**Alternative de la Cour et du CPO** : impôt différentiel sur la fortune personnelle de **0,5 %**, hors biens professionnels, sans plafonnement : **≈ 1,4 Md€** (CPO). Le Gouvernement l'a écarté.

### 1.C.4 Taxe sur les holdings patrimoniales [officiel]

- **PLF 2026 initial** : 2 % sur les actifs non professionnels, y compris la trésorerie, pour les holdings dont l'actif atteint 5 M€. Rendement attendu ≈ **1 Md€**.
- **LF 2026, art. 7 (art. 235 ter C)** :
  - Champ : sociétés à l'IS, actif ≥ 5 M€, contrôle ≥ 50 % par une personne physique, revenus passifs > 50 % des produits.
  - Assiette : uniquement des biens **somptuaires** (yachts, aéronefs, véhicules, chevaux, vins, bijoux, logements mis à disposition des associés).
  - Taux de **20 %** de la valeur vénale, pour les exercices clos à partir du 31/12/2026.
  - Rendement ≈ **0,1 Md€** ([Légifiscal 4709](https://www.legifiscal.fr/actualites-fiscales/4709-plf-2027-taxe-holdings-deputes-veulent-entrer-tresorerie-dormante.html)).
- **PLF 2027 : amendement I-3807 (Mattei)**, adopté à l'AN puis **tombé** le 4/11. Il prévoyait une taxe de 2 % sur les dépôts, OPC, contrats de capitalisation et créances, avec exclusions : participations ≥ 5 % dans des sociétés opérationnelles, PEA-PME, FCPR, et sommes réinvesties sous 3 ans. Légifiscal le juge « peu de chances » de revenir au Sénat.
- La Cour propose de revenir au projet initial, pour ≈ **+1 Md€**.

### 1.C.5 IFI [officiel]

- Rendement **2,7 Md€** (2024), contre 26,1 Md€ pour la taxe foncière (Cour, note patrimoine).
- Barème (CGI art. 977, inchangé depuis 2018) :
  - Seuil d'entrée : 1,3 M€ de patrimoine immobilier net.
  - Tranches : 0,5 % de 0,8 à 1,3 M€ ; 0,7 % jusqu'à 2,57 M€ ; 1 % jusqu'à 5 M€ ; 1,25 % jusqu'à 10 M€ ; 1,5 % au-delà.
  - Abattement de 30 % sur la résidence principale.
  - Décote entre 1,3 et 1,4 M€ (17 500 € − 1,25 % × P).
  - Plafonnement IR + IFI ≤ 75 % des revenus.
- Rétablissement de l'ISF rejeté à l'AN le 16/10/2026.

### 1.C.6 Capital : PFU, CSG sur le capital [officiel]

- **LFSS 2026** : CSG sur la plupart des revenus du capital portée de **9,2 à 10,6 %**.
  - Le PFU passe de 30 % à **31,4 %** (12,8 % d'IR + 18,6 % de prélèvements sociaux).
  - Sont **exclus** (restent à 9,2 %, soit 30 % au total) : assurance-vie, revenus fonciers, livrets logement (PEL/CEL), rentes viagères, plus-values immobilières.
  - Rendement **1,2 Md€** ([Sénat avis PLFSS 27, p. 13](https://www.senat.fr/rap/a26-139/a26-1391.pdf)) ; ≈ 1 Md€ selon l'IPP. Version AN initiale : 2,8 Md€.
- **Produit du PFU en 2024 : 7,5 Md€ d'IR + 10,1 Md€ de prélèvements sociaux** (Cour, note patrimoine, p. 35).
  - Assiette implicite ≈ 7,5 / 0,128 ≈ **58,6 Md€** [calcul].
  - Cohérent avec 10,1 / 0,172 ≈ 58,7 Md€ [calcul].
- Option pour le barème avec abattement de 40 % sur les dividendes : avantageuse si le taux marginal est inférieur à 21,3 %.
- La Cour plaide pour la **stabilité du PFU** et le retour à un taux unique.
- Plus-values immobilières (résidences secondaires) : 2,8 Md€, dont 0,9 Md€ d'IR.

### 1.C.7 Droits de succession et de donation (DMTG) [officiel]

- Produit **21,5 Md€ (2024), y compris les prélèvements annexes**, affecté à l'État. C'est pourquoi il dépasse la fourchette de 16-20 Md€ du brief ([Cour, note patrimoine, p. 20](https://www.ccomptes.fr/sites/default/files/2026-09/20260921-note-structurelle-Fiscalite-du-patrimoine_1.pdf)).
- Ensemble du patrimoine :
  - 117,4 Md€ de prélèvements en 2024 (9,4 % des prélèvements obligatoires), dont 68,5 Md€ sur le stock et 48,9 Md€ sur les revenus.
  - CPO : 113,2 Md€.
  - Patrimoine brut des ménages : 16 844 Md€ (2024).
  - Part héritée : 55 % en 2025.
- Barème en ligne directe : 5 % à 45 % (au-delà de 1,8 M€), après un abattement de 100 000 € par enfant, **gelé jusqu'en 2028**. Hors famille : 60 %.
- Dutreil : abattement de 75 % + réduction de 50 % pour une donation avant 70 ans. Coût **5,5 Md€ (2024) / 4 Md€ (2026)** (Cour) ; 5,0 Md€ (2024) dans le VM. La LF 2026 a resserré l'assiette (biens non professionnels exclus).
- Paquet de la Cour (21/9/2026), solde **+1,83 Md€** :
  - DMTG −5 points sur toutes les tranches : **−2,1 Md€**.
  - DMTO : **−1,1 Md€**.
  - Impôt différentiel de 0,5 % : **+1,4**.
  - Dutreil de 75 à 50 % : **+1,3**.
  - Assurance-vie au barème à partir de la tranche de 20 % : **+1,25**.
  - Holdings : **+1,0**.
  - Divers : +0,08.
- Le Gouvernement a écarté le nouvel impôt et la révision du Dutreil ([Auguste Patrimoine](https://www.auguste-patrimoine.fr/blog/cour-des-comptes-impot-fortune-personnelle)).

### 1.C.8 Contribution exceptionnelle sur les bénéfices des grandes entreprises (CEBGE, « surtaxe IS ») [officiel]

| Exercice | Champ et taux | Rendement | Source |
|---|---|---|---|
| 2025 | CA ≥ 1 Md€ ; 20,6 % de l'IS (CA 1-3 Md€) ; 41,2 % (CA > 3 Md€) | **7,2 Md€ net** (7,4 avant crédits étrangers) ; 7,52 Md€ en comptabilité budgétaire (prévu 7,84). 135 groupes > 3 Md€ = 6,45 Md€ ; 5 premiers = 29 % | [AN 3189](https://www.assemblee-nationale.fr/dyn/opendata/RINFANR5L17B3189.html) |
| 2026 (LF 26, art. 12) | Seuil relevé à 1,5 Md€, mêmes taux ; ≈ 300 groupes | **7,3 Md€** (LFI 26) ; 7,5 Md€ selon le Gouvernement en octobre 2026 | AN 3189 ; [Légifiscal 4660](https://www.legifiscal.fr/actualites-fiscales/4660-plf-2027-prorogation-contribution-exceptionnelle-benefices-grandes-entreprises-taux-bas.html) |
| 2027 (PLF 27, art. 15) | **15,7 % / 31,4 %** (−≈ 30 %) ; taux global d'IS 30,98 % → 29,75 % / 36,13 % → 33,68 % [calcul : 25 % × (1 + 3,3 % + taux CEB)]. Armateurs : 8 % du résultat d'exploitation | **≈ 5 Md€** | Légifiscal 4660 |

Statut 2027 :
- Supprimée à l'AN le 27/10 (79–77), mais le vote est **tombé**.
- L'article est donc **dans le texte transmis au Sénat**.
- En 2025, le Sénat avait supprimé la prorogation en séance ([Public Sénat](https://www.publicsenat.fr/actualites/parlementaire/impot-sur-les-societes-le-senat-supprime-la-contribution-exceptionnelle-des-grandes-entreprises)).

---

## 1.D Grands impôts (référence)

| Impôt | Données | Source |
|---|---|---|
| **TVA**, point de taux | 1 pt sur **tous les taux** : **11,4 Md€ net** (13,7 brut) en 2025. **Taux normal 20 % : 7,5 Md€ net** (8,9 brut). 10 % : 1,6 ; 5,5 % : 2,0 ; 2,1 % : 0,4 | [DG Trésor, Trésor-Éco n° 371, sept. 2025](https://www.tresor.economie.gouv.fr/Articles/c462ac7f-76db-4c33-9bb3-dcc6886ed898/files/f4d0d1ac-fc61-4cf3-ab3f-094385b218bd) [officiel] |
| TVA, redistribution | Pour +1 pt sur tous les taux : Q1 supporte 12 % du rendement, Q5 31 %. Perte de pouvoir d'achat : **−0,7 % du revenu disponible pour Q1, −0,4 % pour Q5, −0,5 % en moyenne** (hors revalorisation SMIC / minima). Sur le cycle de vie, la TVA est deux fois moins régressive (Insee) | idem |
| TVA, bases 2024 | 76 % au taux normal, 6 % à 10 %, 15 % à 5,5 %, 2 % à 2,1 % | Cour, contribution, p. 43 |
| TVA, 10 % → 13 % | **+4,3 Md€** ; variante 20 % sur la restauration et les SAP (hors garde et autonomie) : **+4,6 Md€** | Cour, mesure 14 |
| **IR** 2026 → 2027 | Recettes 96,8 → 102,5 Md€ (PLF 27) ; recettes fiscales nettes de l'État : 375,7 Md€ | [MoneyVox 110599](https://www.moneyvox.fr/actu/110599/budget-2027-le-gouvernement-prevoit-des-recettes-en-hausse-sur-la-tva-et-impot-sur-le-revenu) |
| Barème 2026 (revenus 2025, +0,9 %) | 0 % ≤ 11 600 ; 11 % ≤ 29 579 ; 30 % ≤ 84 577 ; 41 % ≤ 181 917 ; 45 % au-delà | [MoneyVox 110611](https://www.moneyvox.fr/impot/actualites/110611/impot-sur-le-revenu-2027-les-nouvelles-tranches-du-bareme-revalorise-de-2-1-par-le-gouvernement) |
| Barème 2027 proposé (revenus 2026, +2,1 %) | 0 % ≤ 11 844 ; 11 % ≤ 30 200 ; 30 % ≤ 86 353 ; 41 % ≤ 185 737 ; 45 % au-delà. L'indexation évite **≈ 4 Md€** de hausse (évaluation préalable : 4,2) et 500 000 entrants | idem ; [Journal de l'économie](https://www.journaldeleconomie.fr/impot-revenu-2027-gouvernement-renonce-gel-bareme/) |
| Gel 2026 (envisagé, non retenu) | +1,9 Md€, 200 000 nouveaux imposables | [Public Sénat](https://www.publicsenat.fr/actualites/economie/budget-2026-avec-le-gel-du-bareme-de-limpot-sur-le-revenu-200-000-nouveaux-foyers-pourraient-devenir-imposables) |
| **CSG** | ≈ 157 Md€ encaissés en 2025 ; 155,6 Md€ prévus en 2026 (presse). Taux sur l'activité 9,2 %, sur le capital 10,6 % / 9,2 %, sur les pensions 0 / 3,8 / 6,6 / 8,3 % | [JeChange](https://www.jechange.fr/banques/news/csg-1991-2026-hausses-salaire-moyen) [estimation, source secondaire] |
| **IS** | Recette 2027 en baisse de 1,8 Md€ par rapport à 2026 (PLF 27). **Niveau net 2026-2027 non obtenu** (VM tome I non lu) | MoneyVox 110599 |

---

# PARTIE 2 — LEVIERS ET CHIFFRAGES

Les rendements sont des **rendements 2027 statiques, avant effets de comportement**, sauf mention contraire.

Règle générale de prudence pour l'interface :
- Pour toute hausse touchant le haut de la distribution (PFU, CDHR, holdings, Zucman), afficher la **fourchette « avec comportements »**.
- Raison : l'expérience de la CDHR, dont le rendement réel a été 4 fois plus faible que prévu.

## 2.A Niches fiscales

| id | Levier | Plage | Rendement (Md€) | Source / tag | Qui paie |
|---|---|---|---|---|---|
| `niche_rabot` | Rabot uniforme sur les réductions et crédits d'IR et d'IS **hors** abattement retraités, CIR (traité à part) et niches TVA | r ∈ [−10 ; +20] % | r × B_rabot, avec B_rabot ≈ 15 Md€ (RI-CI à l'IR 2024) + 1,73 (mécénat) ≈ 16,7 → **+1,7 Md€ pour 10 %** | [calcul] sur Cour/VM | Ménages utilisateurs de crédits, concentrés en D9-D10 |
| `niche_cisap_40` | CISAP à 40 % pour les activités de la vie quotidienne (hors garde et autonomie) | on/off | **+1,1** (Cour 2026) ; +0,8 (CPO 2024) | [officiel] | Ménages utilisateurs ; 44 % de l'avantage en D10 |
| `niche_cisap_taux` | Taux du CISAP (paramétrique) | t ∈ [30 ; 50] % | (50 − t)/50 × 7,2 × 0,73 (part hors garde et autonomie) | [calcul] | idem |
| `niche_dons_50` | Réduction pour dons de 66 % à 50 % | on/off | +0,53 statique [calcul : 2,204 × 16/66]. CPO : **0** net (compensé par une subvention aux associations). Élasticité des dons : 0,3 à 0,9 € de dons par € d'incitation | [calcul] / CPO | Donateurs, puis associations |
| `niche_hs_suppr` | Suppression de l'exonération IR des heures sup | 0 / 50 / 100 % | jusqu'à **+2,25** | VM 2026 [officiel] | Salariés faisant des heures sup |
| `niche_epsal` | Fin de l'exonération IR de l'épargne salariale | 0-100 % | jusqu'à **+2,9** | VM [officiel] | Salariés des grandes entreprises |
| `niche_scolarite` | Suppression de la RI frais de scolarité (commission du Sénat) | on/off | **+0,4** | CPO 2024 | Familles imposables avec enfants scolarisés (61 / 153 / 183 €) |
| `niche_demipart_isoles` | Suppression de la demi-part « parents isolés d'enfants majeurs » (commission du Sénat) | on/off | **+0,6** | CPO 2024 | Personnes seules ; 71 % de la dépense dans les 4 déciles supérieurs |
| `niche_outremer_ri` | Suppression de la RI investissements outre-mer (IR) | on/off | **+0,3** (CPO) | [officiel] | 84 % en D10 |
| `niche_dutreil_50` | Dutreil 75 % → 50 % | on/off | **+1,34** | Cour [officiel] | Héritiers d'entreprises familiales |
| `niche_tva10_13` | Taux intermédiaire de TVA 10 % → 13 % | x ∈ [10 ; 15] % | (x − 10) × 1,43 (Cour : 4,3 pour 3 pt) ; Trésor : 1,6 par pt | Cour / Trésor | Tous les consommateurs (restauration, travaux, transports, hôtellerie) |
| `niche_tva_resto_sap_20` | Restauration et SAP (hors garde et autonomie) à 20 % | on/off | **+4,6** | Cour | Consommateurs et restaurateurs |
| `niche_logement` | Réexamen des niches logement à effets faibles | on/off | **+0,6** (1,0 en année pleine) | Cour, mesure 17 | Bailleurs |
| `niche_ik` | Barème kilométrique ajusté au prix des carburants | on/off | +0,5 | Cour, mesure 18 | Salariés aux frais réels |
| `niche_plafond_global` | Plafond global de 10 000 € abaissé à P | P ∈ [6 000 ; 12 000] | **non chiffrable de façon fiable** : 17 041 foyers au-delà du plafond pour 45 M€ ; abaisser à 8 000 € rapporterait probablement < 0,2 Md€ [hypothèse] | CPO 2024 | Très hauts revenus |
| `niche_cir` | CIR : rabot ou plafonnement au niveau du groupe | r ∈ [0 ; 30] % | r × 7,4 | Sénat NP 2027 ; [calcul] | Entreprises ; 42 % aux grandes entreprises |
| `niche_cope` | Quote-part de frais et charges de la niche Copé portée de 12 % à q | q ∈ [12 ; 30] % | ≈ 7,1 × (q − 12)/88 [calcul grossier, hypothèse d'assiette constante] | presse/Cour [estimation] | Groupes ; **la Cour recommande le statu quo** |
| `niche_gnr` | Fin du tarif réduit du GNR agricole | 0-100 % | jusqu'à +1,7 | VM | Agriculteurs |
| `niche_compl_salaire_fs` | Forfait social de 8 % sur les aides directes (titres-restaurant, chèques vacances, CSE) | on/off | **+0,8** | Cour, mesure 13 | Employeurs, puis salariés |
| **Baisses** | | | | | |
| `niche_cisap_hausse` | CISAP porté à t > 50 %, ou plafond relevé | t ∈ [50 ; 60] | −(t − 50)/50 × 7,2 | [calcul] | Utilisateurs (D10 surreprésentés) |
| `niche_donation_fenetre` | Fenêtre donations à 6 % (PLF 27, art. 4) | on/off | **coût non chiffré** (effet d'aubaine et avancement de recettes) | PLF 27 | Familles aisées |

**Non-cumul**
- `niche_rabot` **exclut** `niche_cisap_*`, `niche_dons_50`, `niche_scolarite` et `niche_outremer_ri`. Si ces leviers sont activés, retirer leur coût de B_rabot.
- `niche_tva10_13` exclut `niche_tva_resto_sap_20`.

## 2.B Allègements de cotisations

| id | Levier | Plage | Rendement 2027 (Md€) | Effet emploi | Source |
|---|---|---|---|---|---|
| `ag_gel_2027` | Poursuite du gel du barème RGDU en 2027 | on (scénario du Gouvernement) / off | **+2,5** ; dégel = **−2,5** | ≈ −12 000 ETP [calcul, 5 000/Md€] | Cour, mesure 13 |
| `ag_complements` | Compléments de salaire dans le calcul de la RGDU (PLFSS art. 7) | off / 1/1 / 1/4 | **+3,7** au 1/1 ; ≈ +2,8 au 1/4 [calcul] | non évalué ; « pourrait peser sur l'emploi » (Sénat) | PLFSS 27 ; Sénat |
| `ag_sortie` | Point de sortie de la RGDU abaissé de 3 SMIC à S | S ∈ [1,6 ; 3,0] | **[hypothèse] ≈ 12,1 × (3 − S)/1,1 pour S ≥ 1,9**, d'après Bozio-Wasmer (sortie à 1,9 SMIC = +12,1, base 2024 pré-RGDU). À recalibrer : la RGDU a déjà absorbé environ 1,9 Md€ | −5 000 ETP par Md€ (central), plage 3 000 à 12 500 | Bozio-Wasmer ; COR |
| `ag_recentrage_16` | Recentrage sur les salaires < 1,6 SMIC | on/off | **non chiffré officiellement** ; > 12,1 Md€ [hypothèse] | > 61 000 ETP détruits [hypothèse] | — |
| `ag_hausse` | Hausse des allègements (baisse du coût du travail) | −x Md€ | −x | + 3 000 à 12 500 emplois par Md€ (plus forts au SMIC et chez les jeunes) | CAE, COR |

**Règle persona : 0 direct.** Il s'agit de cotisations patronales.
- Incidence à moyen terme partiellement sur les salaires [hypothèse].
- L'app peut afficher « effet sur l'emploi » à la place.

## 2.C Hauts revenus et patrimoine

| id | Levier | Plage | Rendement 2027 (Md€) | Tag / source | Qui paie |
|---|---|---|---|---|---|
| `hr_cdhr_fin` | Suppression de la CDHR (baisse) | on/off | **−0,6** | PLF 27 | ≈ 7 000 foyers à RFR > 250 / 500 k€ |
| `hr_cdhr_taux` | Taux plancher porté à τ | τ ∈ [20 ; 30] % | **non linéaire, non chiffré** ; affichage indicatif [0,6 ; 0,6 + 1,2 × (τ − 20)/10] [hypothèse], borne haute = rendement mécanique IPP (1,8) | [hypothèse] | idem |
| `hr_zucman` | Impôt plancher de τ % sur les patrimoines ≥ seuil (100 M€) | τ ∈ [0 ; 3] %, seuil ∈ [50 ; 1 000] M€ | Pour τ = 2 % : **bas 5 / central 10 / haut 20 (25)** | [estimation] promoteurs / Cour / 01 | ≈ 1 800 foyers |
| `hr_ifp_05` | Impôt différentiel sur la fortune personnelle de 0,5 % (Cour/CPO) | on/off | **+1,4** | CPO [estimation] | Patrimoines nets élevés, hors biens professionnels |
| `hr_holding_fin` | Holdings : actifs financiers taxés à 2 % (retour au PLF 26 initial / I-3807) | on/off | **+1,0** (projet initial) ; I-3807 non chiffré | Cour ; Légifiscal | Holdings patrimoniales ≥ 5 M€ |
| `hr_pfu` | Taux du PFU (part IR) 12,8 % → 12,8 + Δ | taux global ∈ [30 ; 36] % | **statique : Δ(pt) × 0,59** ; « avec comportements » × 0,6 [hypothèse]. Ex. **31,4 → 33,4 % : +1,2 statique / ≈ +0,7**. Réduit la CDHR (voir l'ordre de calcul) | [calcul] sur Cour p. 35 | Détenteurs de valeurs mobilières, très concentré en D10 et au dernier centile |
| `hr_csg_capital` | CSG sur les revenus du capital +Δ pt (champ déjà relevé) | Δ ∈ [−1,4 ; +2] pt | **Δ × 0,7 à 0,86** (IPP 1,0 et Sénat 1,2 pour 1,4 pt) | [calcul] | idem ; **ne pas cumuler sans ajustement** avec `hr_pfu` (même assiette) |
| `hr_csg_av_foncier` | Aligner assurance-vie et revenus fonciers sur 10,6 % | on/off | **non chiffré** (assiette exclue de la LFSS 26) | — | Épargnants en assurance-vie, bailleurs |
| `hr_dmtg_bareme` | DMTG : tous les taux à ±δ point | δ ∈ [−5 ; +5] | **±0,42 par point** [calcul : Cour −2,1 pour −5 pt] | Cour | Héritiers (ligne directe au-delà de 100 k€) |
| `hr_dmtg_av` | Assurance-vie soumise au barème successoral à partir de la tranche de 20 % | on/off | **+1,25** | Cour | Bénéficiaires de contrats importants |
| `hr_dmtg_abatt` | Abattement en ligne directe 100 k€ → A | A ∈ [50 ; 200] k€ | non chiffré [à combler] | — | Héritiers |
| `hr_dmto` | Baisse des « frais de notaire » (DMTO) | on/off | **−1,1** (recette des départements) | Cour | Acquéreurs immobiliers |
| `hr_cebge` | Surtaxe IS grandes entreprises 2027 | **0** (supprimée) / **PLF : 15,7 / 31,4 %** / 2026 : 20,6 / 41,2 % | **0 / +5,0 / ≈ +7,3** | PLF 27 ; LFI 26 | ≈ 300 groupes (CA ≥ 1,5 Md€) |
| `hr_isf` | Rétablissement d'un ISF | — | **non chiffré dans les sources lues** | — | — |

## 2.D Grands impôts

| id | Levier | Plage | Rendement 2027 (Md€) | Tag | Qui paie |
|---|---|---|---|---|---|
| `tva_normal` | Taux normal 20 % ± Δ | Δ ∈ [−2 ; +3] pt | **Δ × 7,5** (net de la TVA payée par les APU, base 2025 ; × 1,02 pour 2027 [hypothèse]) | Trésor [officiel] | Consommateurs, plus lourd en Q1 en part du revenu |
| `tva_tous` | Tous les taux ± Δ | Δ ∈ [−1 ; +2] | Δ × 11,4 | Trésor | idem |
| `ir_indexation` | Revalorisation du barème = inflation (2,1 %) − u | u ∈ [−1 ; +2,1] pt (u = 2,1 : gel) | **u × 1,95** (4,1 Md€ pour 2,1 pt) ; gel = **+4,0 à +4,2**, avec 500 000 entrants | PLF 27 [officiel] ; [calcul] | ≈ 20 M foyers imposables |
| `ir_taux` | Taux d'une tranche ± d (ex. 11 % → 12 %) | d ∈ [−2 ; +2] pt | **non sourcé**. La persona le calcule ; l'agrégat est à calibrer sur LexImpact [à combler] | — | Imposables de la tranche et au-delà |
| `csg_tout` | CSG +Δ pt sur tous les revenus (activité, remplacement à taux plein, capital) | Δ ∈ [−1 ; +2] | **≈ 13 à 17 Md€ par point [calcul grossier, low confidence]** (≈ 157 Md€ / taux moyen ≈ 9 %) ; presse : 10 à 13 | [calcul] / [estimation] | Tous ; pour les retraités, seulement à taux plein |
| `is_taux` | Taux normal d'IS 25 % ± d | d ∈ [−3 ; +3] pt | **non sourcé**. Si l'IS net ≈ 55-60 Md€ : ≈ 2,2 à 2,4 Md€/pt [calcul, à vérifier dans le VM tome I] | [calcul] | Entreprises (incidence partagée) |

---

## Paramètres prêts pour le modèle

```
# ===================== CONSTANTES 2026-2027 =====================
NICHES_TOTAL_2026 = 88.3            # Md€, VM PLF 2026 (périmètre courant) ; info-bulle 105.6 (Cour, périmètre constant 2025)
AG_TOTAL_2026 = 77.5                # Md€, Cour (tous régimes) ; dont régimes de base 61.8
PLAF_GLOBAL_NICHES = 10000          # €/foyer (18 000 outre-mer/Sofica) ; hors plafond : dons, scolarité, QF, PER, déficit foncier
BAREME_2026 = [[11600,0],[29579,.11],[84577,.30],[181917,.41],[inf,.45]]     # revenus 2025
BAREME_2027_PLF = [[11844,0],[30200,.11],[86353,.30],[185737,.41],[inf,.45]] # revenus 2026, +2.1 %
PT_BAREME = 1.95                    # Md€ par point de sous-indexation [calcul : 4.1 / 2.1]
PFU = {IR: .128, PS_std: .186, PS_exclus: .172}   # 31.4 % ou 30 % (assurance-vie, fonciers, PEL, rentes, PVI)
PFU_BASE_IR = 58.6                  # Md€ 2024 [calcul : 7.5 / 0.128]
CSG_CAP_PT = 0.7..0.86              # Md€ / pt sur le champ relevé [calcul IPP / Sénat]
TVA_PT_NORMAL = 7.5 ; TVA_PT_TOUS = 11.4 ; TVA_PT_10 = 1.6 ; TVA_PT_55 = 2.0     # Md€ net, 2025 (Trésor)
TVA_EFFORT_PCT_RDB_PER_PT_TOUS = {Q1:.7, Q2:.6, Q3:.5, Q4:.45, Q5:.4}  # % du revenu disponible ; Q1, Q5 et moyenne 0.5 = Trésor ; Q2-Q4 interpolés [hypothèse]
TVA_NORMAL_SHARE = 0.658            # 7.5 / 11.4 [calcul]
CDHR = {seuil: {seul:250000, couple:500000}, taux:.20, maj_pac:1500, maj_couple:12500, rendement_2027:0.6}
CEHR = {seul: [[250000,.03],[500000,.04]], couple: [[500000,.03],[1000000,.04]], rendement:2.0}
IFI = {seuil:1.3e6, bareme:[[0.8e6,.005],[1.3e6,.007],[2.57e6,.01],[5e6,.0125],[10e6,.015]], abatt_RP:.30, decote:"17500 - 1.25%×P si 1.3–1.4 M€", rendement:2.7}
DMTG = {rendement_2024:21.5, abatt_enfant:100000, pt:0.42}   # Md€ par point sur toutes les tranches [calcul]
CEBGE = {2025:7.2, 2026:7.3, 2027_PLF:5.0}
EMPLOI_PAR_MD_AG = 5000 (plage 3000–12500)   # ETP par Md€ d'allègements retirés au-dessus de 1.2 SMIC [calcul]

# ===================== INPUTS PERSONA =====================
# (existants) salaires, pensions, revenus_capital (€/an), patrimoine_net, credits_impot_utilises (€/an), foyer (parts, enfants)
# (supplémentaires, défauts entre crochets)
part_cap_PFU31_4 [0.6]   # part des revenus du capital : dividendes, intérêts, plus-values mobilières
part_cap_AV_foncier [0.4]  # assurance-vie, revenus fonciers : PS 17.2 %
dep_emploi_domicile (€/an) [0 ; 2 730 si "utilise CISAP" : 1 365 € de crédit moyen × 2]
part_SAP_garde_autonomie [0.27]
dons (€/an) [0] ; credits_sous_plafond (€/an) [= credits_impot_utilises − dons×0.66]
heures_sup (€/an) [0 ; plafond 7 500]
primes_epargne_salariale (€/an) [0]
versements_PER (€/an) [0]
quintile_niveau_de_vie [calculé] ; revenu_disponible (€/an) [calculé]
heritage_attendu (€) [0] ; holding_actifs_financiers (€) [0]
part_immo_patrimoine [0.6 ; >1.3 M€ → IFI] ; patrimoine_professionnel [0]

# ===================== ORDRE DE CALCUL (impôts différentiels) =====================
# 1. IR barème (QF, décote, réductions/crédits) → 2. PFU (IR + PS) → 3. CEHR → 4. CDHR = max(0, τ×RFR − IR − CEHR − PFU_IR − majorations)
# → 5. IFI → 6. Zucman/IFP = max(0, τ_z × W − (IR + CEHR + CDHR + IFI + PFU_IR)) si W ≥ seuil
# Une hausse du PFU ou de l'IR RÉDUIT mécaniquement la CDHR et la Zucman : les rendements agrégés ne s'additionnent pas.
```

```json
{
  "convention": "+ = recette supplémentaire APU, Md€ 2027 statique",
  "levers": [
    {"id":"niche_rabot","block":"niches","range":[-0.10,0.20],"default":0,"yield":"r*16.7","exclusive_with":["niche_cisap_40","niche_cisap_taux","niche_dons_50","niche_scolarite","niche_outremer_ri"],"persona":"-r*credits_impot_utilises (hors abattement retraités)","bearer":"utilisateurs RI/CI, D9-D10"},
    {"id":"niche_cisap_40","block":"niches","range":[0,1],"yield":"1.1*x","persona":"0.10*dep_emploi_domicile*(1-part_SAP_garde_autonomie)","bearer":"ménages employeurs à domicile, 44% D10"},
    {"id":"niche_cisap_taux","block":"niches","range":[0.30,0.60],"default":0.50,"yield":"(0.50-t)/0.50*7.2*0.73","persona":"(0.50-t)*dep_emploi_domicile*(1-part_SAP_garde_autonomie)"},
    {"id":"niche_dons_50","block":"niches","range":[0,1],"yield":"0.53*x (statique) ; CPO: 0 net","persona":"0.16*dons (hors Coluche)"},
    {"id":"niche_hs_suppr","block":"niches","range":[0,1],"yield":"2.25*x","persona":"x*TMI*min(heures_sup,7500)"},
    {"id":"niche_epsal","block":"niches","range":[0,1],"yield":"2.9*x","persona":"x*TMI*primes_epargne_salariale"},
    {"id":"niche_scolarite","block":"niches","range":[0,1],"yield":"0.4*x","persona":"x*(61*n_college+153*n_lycee+183*n_sup) si imposable"},
    {"id":"niche_demipart_isoles","block":"niches","range":[0,1],"yield":"0.6*x","persona":"recalcul IR sans la demi-part (case L)"},
    {"id":"niche_outremer_ri","block":"niches","range":[0,1],"yield":"0.3*x","persona":"input spécifique (rare)"},
    {"id":"niche_dutreil_50","block":"patrimoine","range":[0,1],"yield":"1.34*x","persona":"0 sauf transmission d'entreprise"},
    {"id":"niche_tva10_13","block":"tva","range":[10,15],"default":10,"yield":"(x-10)*1.43","persona":"(x-10)*TVA_EFFORT_PCT_RDB_PER_PT_TOUS[q]*(1.6/11.4)*revenu_disponible/100"},
    {"id":"niche_tva_resto_sap_20","block":"tva","range":[0,1],"yield":"4.6*x","exclusive_with":["niche_tva10_13"],"persona":"[hypothèse] 0.4%*revenu_disponible*x"},
    {"id":"niche_logement","block":"niches","range":[0,1],"yield":"0.6*x","persona":"0 (bailleurs : input)"},
    {"id":"niche_plafond_global","block":"niches","range":[6000,12000],"default":10000,"yield":"≈0 à 0.2 (non chiffré)","persona":"max(0, credits_sous_plafond - P) - max(0, credits_sous_plafond - 10000)"},
    {"id":"niche_cir","block":"niches","range":[0,0.30],"yield":"r*7.4","persona":"0 direct"},
    {"id":"niche_cope","block":"niches","range":[12,30],"default":12,"yield":"7.1*(q-12)/88 [hypothèse]","persona":"0 direct"},
    {"id":"niche_gnr","block":"niches","range":[0,1],"yield":"1.7*x","persona":"0 direct"},
    {"id":"niche_compl_salaire_fs","block":"allegements","range":[0,1],"yield":"0.8*x","persona":"0 direct"},
    {"id":"ag_gel_2027","block":"allegements","range":[0,1],"default":1,"yield":"2.5*(x-1) relatif au PLF ; vs 2026 : +2.5*x","jobs":"-5000/Md€","persona":"0 direct"},
    {"id":"ag_complements","block":"allegements","options":["off","01-01","01-04"],"default":"01-01","yield":{"off":0,"01-01":3.7,"01-04":2.8},"persona":"0 direct"},
    {"id":"ag_sortie","block":"allegements","range":[1.6,3.0],"default":3.0,"yield":"12.1*(3-S)/1.1 [hypothèse, S≥1.9]","jobs":"-5000*yield (plage 3000-12500)","persona":"0 direct"},
    {"id":"hr_cdhr_fin","block":"patrimoine","range":[0,1],"yield":"-0.6*x","persona":"-CDHR_persona"},
    {"id":"hr_cdhr_taux","block":"patrimoine","range":[0.20,0.30],"default":0.20,"yield":"[0.6 ; 0.6+1.2*(t-0.20)/0.10] non linéaire","persona":"max(0,t*RFR - IR - CEHR - PFU_IR - maj) si RFR>seuil"},
    {"id":"hr_zucman","block":"tres_hauts_patrimoines","range":{"taux":[0,0.03],"seuil_MEUR":[50,1000]},"default":{"taux":0,"seuil_MEUR":100},"yield":{"bas":5,"central":10,"haut":20,"pour":"2% ≥100 M€; ∝ taux [hypothèse]"},"persona":"max(0,taux*W - (IR+CEHR+CDHR+IFI+PFU_IR)) si W≥seuil"},
    {"id":"hr_ifp_05","block":"tres_hauts_patrimoines","range":[0,1],"yield":"1.4*x","persona":"0.005*(W - patrimoine_professionnel) au-delà d'un seuil [hypothèse : 1.3 M€, à préciser]"},
    {"id":"hr_holding_fin","block":"tres_hauts_patrimoines","range":[0,1],"yield":"1.0*x","persona":"0.02*holding_actifs_financiers"},
    {"id":"hr_pfu","block":"patrimoine","range":[0.30,0.36],"default":0.314,"yield":"(t-0.314)*100*0.59 statique ; *0.6 avec comportements","persona":"(t-0.314)*revenus_capital*part_cap_PFU31_4","interacts":["hr_cdhr_*","hr_zucman"]},
    {"id":"hr_csg_capital","block":"patrimoine","range":[-1.4,2],"default":0,"yield":"d*0.78 (0.70-0.86)","persona":"d/100*revenus_capital*part_cap_PFU31_4","exclusive_with_note":"même assiette que hr_pfu : additionner les taux, pas les rendements"},
    {"id":"hr_dmtg_bareme","block":"patrimoine","range":[-5,5],"default":0,"yield":"0.42*d","persona":"d/100 * base taxable héritée (heritage_attendu - 100000 par enfant), annualisé /30 [hypothèse]"},
    {"id":"hr_dmtg_av","block":"patrimoine","range":[0,1],"yield":"1.25*x","persona":"input assurance-vie transmise"},
    {"id":"hr_dmto","block":"patrimoine","range":[0,1],"yield":"-1.1*x","persona":"0 sauf achat immobilier"},
    {"id":"hr_cebge","block":"entreprises","options":["0","PLF","2026"],"default":"PLF","yield":{"0":0,"PLF":5.0,"2026":7.3},"persona":"0 direct"},
    {"id":"tva_normal","block":"tva","range":[-2,3],"default":0,"yield":"7.5*d","persona":"d*TVA_EFFORT_PCT_RDB_PER_PT_TOUS[q]*0.658*revenu_disponible/100"},
    {"id":"ir_indexation","block":"ir","range":[-1,2.1],"default":0,"yield":"1.95*u","persona":"recalcul IR avec seuils_2027*(1-u/102.1)"},
    {"id":"csg_tout","block":"csg","range":[-1,2],"default":0,"yield":"15*d (13-17) [calcul, low confidence]","persona":"d/100*(salaires_bruts*0.9825 + pensions si taux plein + revenus_capital)"},
    {"id":"is_taux","block":"entreprises","range":[-3,3],"default":0,"yield":"2.3*d [calcul, à vérifier]","persona":"0 direct"}
  ]
}
```

### Règles persona détaillées (texte)

- **`niche_rabot`** : Δimpôt = r × (crédits et réductions utilisés hors abattement retraités).
  - Si les dons sont saisis séparément, appliquer le rabot aussi aux dons, sauf si `niche_dons_50` est actif.
- **`niche_plafond_global`** : ne s'applique qu'à `credits_sous_plafond` (CISAP, garde, investissements). Les dons sont hors plafond.
- **`niche_hs_suppr`** : TMI = taux marginal du barème de la persona. Pour être exact, recalculer l'IR avec `salaires + heures_sup`.
- **TVA**
  - Défaut : Δ€ = Δpt × effort_q × 0,658 × revenu disponible.
  - La persona doit connaître son **quintile de niveau de vie**, calculé à partir des revenus et des parts.
  - Entrée alternative : « consommation taxable au taux normal (€/an) », avec Δ€ = Δpt / 120 × conso_TTC_20.
- **`ir_indexation`** : appliquer aux seuils 2027 un facteur (1 − u/102,1). Recalculer l'IR complet (QF, décote).
  - Effet nul sous le seuil d'imposition, mais **des entrants existent**.
- **CDHR et Zucman** : suivre l'ordre de calcul. Exemple LCL : couple, 1 M€ de dividendes → PFU-IR 128 000 € + CEHR 15 000 € + **CDHR 44 500 €**.
- **Corporate** (`niche_cir`, `niche_cope`, `hr_cebge`, `is_taux`, `ag_*`, `niche_compl_salaire_fs`) :
  - **0 euro direct pour le ménage.**
  - Afficher « supporté par les entreprises ; incidence finale (prix, salaires, dividendes) incertaine » [hypothèse].
  - Ne jamais inventer d'impact ménage.

---

## Toujours incertain

1. **Tome II du VM PLF 2027 non obtenu**, budget.gouv.fr ne répondant pas aux requêtes automatisées. Conséquences :
   - Les valeurs 2027 par niche sont partielles (CIR > 7,4 ; CISAP 7,1 ; garde 1,8 ; abattement 4,7).
   - Le total 2027 est contradictoire : « > 91 Md€ » (presse) contre 103,4 Md€ (Sénat RG). Hypothèse : différence de convention TVA, à vérifier.
2. **Totaux des allègements** : 74 (CAE), 75,6 (2025) / 77,5 (2026, Cour), 61,8 (régimes de base), 52 (part compensée par la TVA, 2027). Périmètres différents ; l'app retient 77,5.
3. **Rendement du PLFSS art. 7** : 3,7 (Gouvernement), 3,4 (séance au Sénat), « près de 3 » (Public Sénat). Le report au 1/4 réduit le rendement 2027 (≈ 2,8 [calcul]). La CMP du 26/11 est incertaine.
4. **Plafond de l'abattement retraités à 3 000 €** : 0,88 / 1,1 / 1,4 Md€ selon les sources (voir 02/03).
5. **CDHR** : rendement très instable (2 → 0,52 Md€ en 2025). Un relèvement du taux ne se chiffre **pas** linéairement ; aucun chiffrage officiel.
6. **Zucman** : de 5 à 25 Md€. La constitutionnalité (taux élevé sans plafonnement) et l'exil fiscal ne sont pas modélisés. Afficher bas / central / haut.
7. **Plafonnement global** : seul repère, 45 M€ et 17 041 foyers (revenus 2021, minorant). Aucun chiffrage officiel pour 8 000 €.
8. **Niche Copé** : 7,1 Md€/an, relayé par la presse sans accès au rapport de la Cour (juin 2026). Hors classement des dépenses fiscales ; la formule de rendement est une hypothèse d'assiette constante.
9. **Point d'IS et point de CSG « tous revenus »** : aucun chiffrage officiel récent lu. Les valeurs 2,3 et 15 Md€ par point sont des **[calcul] grossiers**. À remplacer par le VM tome I PLF 2027 et le rapport CCSS de septembre 2026.
10. **Recentrage des allègements sous 1,6 ou 2 SMIC** : seule référence chiffrée, Bozio-Wasmer (2024, avant la RGDU). Le barème actuel diffère ; les ratios emploi par Md€ (3 000 à 12 500) varient du simple au quadruple.
11. **Distribution par décile** : connue seulement pour le CISAP (44 % en D10), la RI outre-mer (84 % en D10), la demi-part (71 % dans les 4 déciles supérieurs) et la TVA (par quintile). Inconnue pour heures sup, épargne salariale, PER, dons : 42 % seulement des bénéficiaires de niches sont connus (Cour).
12. **Coûts des mesures PLF 27 non chiffrés** dans les sources lues : LMNP, assurance-vie (art. 6), apport-cession, fenêtre donations à 6 %.
13. **Statut** : au 21/11, le Sénat n'a voté **aucun** article de recettes du PLF en séance. Les positions de commission (scolarité, demi-part, apprentis, IJ ALD, avoirs en déshérence à 35 %, soit 2,9 Md€) restent à confirmer. Vote solennel le 9/12.
14. **Incidence des leviers « entreprises »** (surtaxe, CIR, allègements) sur les ménages : non modélisée, volontairement.

---

## Sources principales

**Cour des comptes et CPO**
- Cour des comptes, *Les dépenses fiscales : maîtriser leur nombre et leur coût*, note du 9/11/2026 — https://www.ccomptes.fr/sites/default/files/2026-11/20261109-note-structurelle-Depenses-fiscales.pdf
- Cour des comptes, *Contribution au rétablissement des finances publiques*, 9/11/2026 (rapport et synthèse) — https://www.ccomptes.fr/sites/default/files/2026-11/20261109-Contribution-retablissement-finances-publiques_0.pdf ; https://www.ccomptes.fr/sites/default/files/2026-11/20261109-synthese-Contribution-retablissement-finances-publiques.pdf
- Cour des comptes, *La fiscalité du patrimoine des ménages*, note du 21/9/2026 — https://www.ccomptes.fr/sites/default/files/2026-09/20260921-note-structurelle-Fiscalite-du-patrimoine_1.pdf
- CPO, *Conforter l'égalité des citoyens devant l'imposition des revenus*, oct. 2024 — https://vie-publique.fr/files/rapport/pdf/295784.pdf
- CPO, *Corriger les principales distorsions de l'imposition du patrimoine*, déc. 2025 (synthèse) — https://www.ccomptes.fr/sites/default/files/2025-11/20251201-synthese-Corriger-les-principales-distorsions-de-l-imposition-du-patrimoine.pdf

**Documents budgétaires et parlementaires**
- VM tome II PLF 2026 — https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087933/file/Voies_et_moyens_Tome_2_2026.pdf
- AN, rapport d'information n° 3189 sur l'application des mesures fiscales (CDHR, CEBGE), 23/9/2026 — https://www.assemblee-nationale.fr/dyn/opendata/RINFANR5L17B3189.html
- Sénat, avis n° 139 sur le PLFSS 2027 (Delahaye), 3/11/2026 — https://www.senat.fr/rap/a26-139/a26-1391.pdf
- Sénat, NP Remboursements et dégrèvements PLF 2027 (CIR) — https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_Remboursements_et_degrevements_PLF_2027.pdf
- Sénat, liasse des amendements de la RG, PLF 2027 — https://www.senat.fr/fileadmin/cru-1794475262/Presse/Documents_pdf/PLF2027_Liasse_amdts_RG.pdf
- AN, scrutins Zucman / ISF (PLF 2027) — https://datan.fr/votes/legislature-17/vote_8859 ; https://datan.fr/votes/legislature-17/vote_8860

**Études**
- DG Trésor, Trésor-Éco n° 371 (point de TVA) — https://www.tresor.economie.gouv.fr/Articles/c462ac7f-76db-4c33-9bb3-dcc6886ed898/files/f4d0d1ac-fc61-4cf3-ab3f-094385b218bd
- IPP, *Effets budgétaires et redistributifs des mesures socio-fiscales 2026* — https://www.ipp.eu/wp-content/uploads/2026/06/chapitre_fiscalite_2026-2.pdf
- CAE, note n° 91 (Bozio, Wasmer), juin 2026 — https://cae-eco.fr/static/pdf/CAE091_Strategie-emploi-salaires_260623.pdf
- Bozio, Wasmer, *Les politiques d'exonérations de cotisations sociales*, 2024 — https://vie-publique.fr/files/rapport/pdf/295596.pdf

**Presse spécialisée**
- Légifiscal : 4658 (synthèse PLF 27), 4660 (CEBGE 2027), 4706, 4709 (holdings), 4722 (AN), 4730, 4734 (Cour), 4735 (commission du Sénat) — https://www.legifiscal.fr/actualites-fiscales/
- MoneyVox : 110599, 110611, 110660, 110747, 110879 — https://www.moneyvox.fr/
- Meilleurtaux (niches IR 2027) — https://placement.meilleurtaux.com/placement-financier/actualites/2026-octobre/impot-2027-3-niches-ir-les-plus-couteuses.html
- JeChange (plafond des niches, PLF 27) — https://www.jechange.fr/banques/news/plafond-niches-fiscales-10000-euros-surplus-efface-exceptions
- Deloitte, *PLF 2027 : qui supportera l'effort ?* — https://blog.avocats.deloitte.fr/plf-2027-qui-supportera-leffort-budgetaire/
- Auguste Patrimoine (note patrimoine de la Cour) — https://www.auguste-patrimoine.fr/blog/cour-des-comptes-impot-fortune-personnelle
- Public Sénat (PLFSS art. 7) — https://www.publicsenat.fr/actualites/economie/budget-de-la-secu-le-senat-reporte-au-1er-avril-la-baisse-des-allegements-de-cotisations-patronales
- LCL (CDHR) — https://www.lcl.fr/banque-privee/actualites/juridique-fiscalite/prorogation-de-la-contribution-differentielle-sur-les-hauts-revenus
- Le Journal des Entreprises (niche Copé) — https://www.lejournaldesentreprises.com/article/la-cour-des-comptes-veut-preserver-la-niche-cope-pour-les-entreprises-2144611
