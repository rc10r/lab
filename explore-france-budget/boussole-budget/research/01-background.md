# Boussole budgétaire — recherche de cadrage (v0, 25 oct. 2026)

Objectif : réunir les chiffres de référence pour un premier prototype interactif.
Chaque chiffre est tagué : **[officiel]** (Insee, DREES, COR, PLF), **[estimation]** (chiffrage
d'un tiers ou du gouvernement, contestable), **[hypothèse]** (calibrage fait par nous pour le modèle).

## 1. Situation d'ensemble des finances publiques

| Indicateur | Valeur | Source |
|---|---|---|
| Déficit public 2024 | 169,1 Md€ — 5,8 % du PIB | Insee Première 2106 [officiel] |
| Déficit public 2025 | 152,5 Md€ — 5,1 % du PIB | Insee Première 2106 [officiel] |
| dont État / ASSO / APUL | −128,1 / −6,7 / −15,6 Md€ | Insee [officiel] |
| Dépenses publiques 2025 | 1 714,2 Md€ — 57,3 % du PIB | Insee [officiel] |
| Recettes publiques 2025 | 52,2 % du PIB ; PO 43,6 % | Insee [officiel] |
| Dette fin 2025 | 3 460 Md€ — 115,7 % du PIB | Insee [officiel] |
| Charges d'intérêts APU 2025 | 64,7 Md€ (+11,2 %) | Insee [officiel] |
| Déficit 2026 (prévision révisée) | 5,4 % du PIB | PLF 2027 [estimation gouv.] |
| Cible 2027 | 5,0 % du PIB, effort 54 Md€ (43 Md€ de mesures nouvelles) | PLF 2027 [estimation gouv.] |
| Dette 2026 → 2027 | 119,3 % → 121,7 % du PIB | PLF 2027 [estimation gouv.] |
| Intérêts État 2027 | 72,9 Md€ (+10,3 Md€) ; APU ≈ 87–90 Md€ | PLF 2027 / iFRAP [estimation] |
| Croissance / inflation | 2026 : 0,5 % / 2,1 % ; 2027 : 1,0 % / 1,8 % | PLF 2027 [estimation gouv.] |

Dépenses 2024 par fonction (COFOG, total 1 672 Md€) [officiel, Insee IP 2093] :
protection sociale hors santé 693 (41 %), santé 261 (16 %), services généraux (dont intérêts) 181 (11 %),
affaires économiques 166 (10 %), enseignement 149 (9 %), reste 222 Md€ (défense, ordre public,
culture, environnement, logement — ventilation fine **[hypothèse]** dans le prototype, à vérifier).

## 2. Retraites — le premier poste

| Indicateur | Valeur | Source |
|---|---|---|
| Dépenses de retraite 2025 | 422 Md€ — 14,1 % du PIB | COR RA juin 2026 [officiel] |
| Ressources 2025 | 417 Md€ hors produits financiers, dont 277 Md€ de cotisations | COR [officiel] |
| Solde 2025 | −5,1 Md€ (−0,2 % PIB) ; −1,3 Md€ en intégrant produits financiers | COR / UNSA |
| Projection | −0,2 % PIB 2030 (6,8 Md€), −0,9 % 2045, −2,4 % 2070 | COR [officiel] |
| Suspension réforme 2023 | ≈ 1,8 Md€/an jusqu'en 2032 | COR [estimation] |
| Retraités de droit direct | 17,3 M fin 2024 (17,2 M fin 2023) | DREES éd. 2026 / 2025 |
| Pension moyenne droit direct | 1 752 € brut / 1 626 € net (fin 2024) | DREES éd. 2026 via Sapiendo |
| Pension moyenne fin 2023 | 1 666 € brut / 1 541 € net ; 1 827 € brut avec réversion | DREES éd. 2025 [officiel] |
| Écart femmes/hommes | −37,5 % droit direct ; −25 % avec réversion | DREES [officiel] |

### Distribution des pensions (DREES, EIR fin 2020, droit direct brut)
- 34 % des retraités ≤ 1 000 €/mois (49 % des femmes, 15 % des hommes)
- 8 % > 3 000 €/mois (3 % des femmes, 14 % des hommes)
- 1 % > 5 150 €/mois, moyenne 6 470 € ; 93 % d'hommes
- Moyenne 1 532 € brut (fin 2020)
- Ménages : le décile aux pensions les plus élevées reçoit 17 % de la masse (59 Md€, 2020), le premier 3 % (8,8 Md€) — Observatoire des inégalités d'après DREES.

La ventilation par tranche intermédiaire du prototype est **[hypothèse]** calibrée sur ces points
d'ancrage, puis remise à l'échelle 2024 (×1 752/1 532). À remplacer par les données EIR détaillées.

### Retraités selon le niveau de vie (DREES fiche 09, éd. 2025, données 2022)
Position des 15,5 M retraités (métropole, ménages ordinaires) dans la distribution du niveau de vie
de l'ensemble de la population :

| Tranche | Effectif | Part | Niveau de vie moyen/mois | Pension dans revenu dispo | Patrimoine dans revenu dispo |
|---|---|---|---|---|---|
| < D2 | 2,45 M | 16 % | 1 100 € | 84,8 % | 4,1 % |
| D2–D4 | 3,57 M | 23 % | 1 600 € | 88,4 % | 5,2 % |
| D4–D6 | 3,47 M | 22 % | 2 030 € | 90,2 % | 6,5 % |
| D6–D8 | 3,18 M | 20 % | 2 550 € | 85,8 % | 9,1 % |
| ≥ D8 | 2,88 M | 19 % | 4 470 € | 65,6 % | 29,6 % |

- Niveau de vie médian des retraités = celui de l'ensemble (2 030 €/mois en 2022 ; COR : 2 473 € vs 2 468 € en 2023).
- Taux de pauvreté retraités 10,0 % (DREES 2022) / 10,4 % (Insee 2024) vs 14,4–15,4 % ensemble.
- 70 % des ménages retraités propriétaires de leur résidence principale vs 57 % ensemble (Insee HVP 2023-24).
- → Environ **2,9 M retraités** vivent dans les 20 % de ménages les plus aisés ; pour eux le patrimoine
  pèse ~30 % du revenu disponible. C'est la cible naturelle d'un levier « retraités aisés ».

### Fiscalité / prélèvements des retraités
- CSG sur pensions : 0 / 3,8 / 6,6 / 8,3 % selon RFR (seuil taux plein ≈ 26 472 € pour 1 part en 2026) ; actifs 9,2 %.
  Répartition des retraités par taux : **non trouvée** → hypothèse dans le prototype.
- Abattement fiscal de 10 % (plafonné ≈ 4 399 €/foyer) : coût 4,7 Md€ (PLF 2026), 4,96 Md€ (Bercy 2025), 5,3 Md€ (rapporteur) ;
  30 % du coût bénéficie au dernier décile. Forfait de 2 000 € proposé en 2026 : rendement 1,2 Md€ (rejeté).

### Mesures du PLF/PLFSS 2027 (en discussion, oct. 2026)
- Effort retraités annoncé < 6 Md€ (≈ 5,5 Md€) : gel partiel / sous-indexation au-delà de 1 260 € (≈ 4,1 Md€),
  variante gel du régime de base au-delà de 2 034 € ; alternative : rabot de l'abattement de 10 %.
- Indexer toutes les pensions sur l'inflation coûterait > 6 Md€ en 2027.
- Commission des finances a rejeté une partie le 7 oct. ; recettes PLFSS rejetées le 23 oct.

### Effets macro des leviers (COR RA 2026, synthèse Trésor / OFCE / I-MIP)
| Levier (≈ 6 Md€) | PIB à 10 ans | Emploi à 10 ans | Solde primaire APU |
|---|---|---|---|
| Modération des pensions | −0,1 à −0,2 % | −10 à −25 k | +0,1 pt |
| Cotisations employeurs | −0,1 à −0,3 % | −20 à −75 k | 0 à +0,1 pt |
| Cotisations salariés | −0,1 à −0,2 % | −20 à −70 k | +0,1 pt |
| +1 an d'âge d'ouverture des droits | +0,5 à +0,7 % | +160 à +250 k | +0,3 à +0,6 pt |

## 3. Autres « poches » identifiées (à approfondir)
- **Niches fiscales** : 88,3 Md€ (PLF 2026), 465 dispositifs ; top : CIR 8,1, emploi à domicile 7,2, abattement 10 % retraités 4,7,
  épargne salariale 2,9, heures sup 2,25, dons 2,2 Md€. Sénat : périmètre sous-estimé (niche Copé ≈ 7 Md€).
- **Aides aux entreprises** : 211 Md€ (Sénat 2025, données 2023) dont allègements de cotisations 75, dépenses fiscales 88, Bpifrance 41,
  subventions 7 ; Haut-commissariat au Plan : 187 Md€. Périmètres contestés.
- **Santé** : 261 Md€ (fonction santé 2024).
- **Masse salariale publique** : 370 Md€ (2025).
- **Collectivités** : dépenses 335,5 Md€, déficit 15,6 Md€ (2025).
- **Très hauts patrimoines** : taxe Zucman (2 % au-delà de 100 M€, ~1 800 foyers) : 5 à 25 Md€ selon hypothèses d'évasion/assiette — rejetée en 2025.

## 4. Lacunes à combler pendant la recherche approfondie

> Mise à jour 25/10/2026 : les lacunes 1 à 4 sont en grande partie comblées pour les retraites.
> Voir [02-pensions-donnees.md](./02-pensions-donnees.md) (distribution EIR 2020 par tranche de 100 €, CSG par taux, masses par régime)
> et [03-pensions-regles-leviers.md](./03-pensions-regles-leviers.md) (règles de calcul, âge par génération, chiffrages des leviers).
> Santé (21/11/2026) : [04-sante-donnees.md](./04-sante-donnees.md) (ONDAM, comptes de la santé 2025, dépense et reste à charge par âge et décile, primes)
> et [05-sante-leviers.md](./05-sante-leviers.md) (≈ 30 leviers chiffrés, règles par profil, état du PLFSS 2027).
> Autres blocs (21/11/2026) : [06](./06-protection-sociale-donnees.md) et [07](./07-protection-sociale-leviers.md) protection sociale,
> [08](./08-enseignement-services-dette.md) enseignement, services généraux, dette, [09](./09-affaires-eco-logement-environnement.md) affaires économiques, logement, environnement,
> [10](./10-regalien-culture.md) défense, sécurité, justice, culture, [11](./11-fonction-publique-collectivites.md) fonction publique et collectivités,
> [12](./12-recettes-niches-patrimoine.md) recettes (niches, allègements, patrimoine, grands impôts).
> Corrections : intérêts de l'État 2027 = 71,9 Md€ (budgétaire), pas 72,9 ; retraites COFOG 2024 = 432,6 Md€ et autre protection sociale 260,5 Md€.
> Retraites approfondies (22/11/2026) : [13](./13-distributions-personas.md) distributions Insee pour les profils, [14](./14-retraites-propositions.md) 32 propositions,
> [15](./15-retraites-regimes.md) régimes et fusion, [16](./16-retraites-prelevements.md) CSG et prélèvements des retraités.
> Corrections à 02 : les 21,5 Md€ du CAE (2023) sont la cotisation employeur « normale » de l'État ; la part de solidarité et de démographie est 28,9 Md€.
> Les 4,2 Md€ de l'IPP (alignement de la CSG à 9,2 %) sont nets ; le calcul mécanique de 4,25 Md€ est brut (IPP brut 2027 : 4,8). CNRACL : 43,65 % en 2028 (40,65 % en 2027).
> Point d'indice gelé depuis juillet 2023 (et non 2024).
1. Distribution EIR détaillée des pensions par tranche de 100 € (DREES open data) et croisement pension × niveau de vie × patrimoine.
2. Répartition des retraités par taux de CSG (DSS / PLFSS annexe).
3. Masse des pensions par régime (CNAV, Agirc-Arrco, FPE, CNRACL, régimes spéciaux) et subventions d'équilibre (1,9 % PIB).
4. Chiffrages officiels par point de sous-indexation (base vs complémentaire).
5. Ventilation fine des 222 Md€ « autres fonctions » et données COFOG 2025 (publication déc. 2026).
6. Effets de second tour (élasticités) pour chaque poche hors retraites.

## Sources
- Insee Première 2106, Le compte des APU en 2025 — https://www.insee.fr/fr/statistiques/8997691
- Insee Première 2093, Dépenses par fonction 2024 — https://www.insee.fr/fr/statistiques/8735252
- COR, Rapport annuel juin 2026 (synthèse) — https://www.cor-retraites.fr/sites/default/files/2026-06/Synth%C3%A8se_RA_2026_0.pdf
- DREES, Les retraités et les retraites éd. 2025, fiche 05 (niveau des pensions) — https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Fiche%2005%20-%20Le%20niveau%20des%20pensions.pdf
- DREES éd. 2025, fiche 09 (niveau de vie des retraités) — https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Fiche%2009%20-%20Le%20niveau%20de%20vie%20des%20retrait%C3%A9s.pdf
- DREES éd. 2025, vue d'ensemble — https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Vue%20d%27ensemble.pdf
- DREES éd. 2026 (chiffres relayés) — https://www.sapiendo-retraite.fr/sapiendo-acteur-de-la-retraite/actualites-rh/rapport-drees-2026
- Observatoire des inégalités, Retraites : qui reçoit combien ? — https://www.inegalites.fr/Retraites-qui-recoit-combien
- PLF 2027 (Toute l'Europe, Legifiscal, La finance pour tous) — https://www.touteleurope.eu/economie-et-social/budget-2027-ce-qu-il-faut-retenir-des-mesures-annoncees-par-le-gouvernement-lecornu/ ; https://www.legifiscal.fr/actualites-fiscales/4658-plf-2027-plfss-2027-tableau-synthese-principales-mesures.html
- Mesures retraites 2027 — https://www.toutsurmesfinances.com/actualites/a/retraites-2027-gel-des-pensions-ou-abattement-rabote-lecornu-s-en-remet-au-parlement ; https://www.sorenir.com/articles/gel-pensions-base-2034-euros-plfss-2027/
- Abattement 10 % — https://lcp.fr/node/410270 ; https://selectra.info/finance/actualites/marche/budget-2027-abattement-fiscal-retraites-forfait-2000-euros
- Niches fiscales PLF 2026 — https://www.moneyvox.fr/votre-argent/actualites/110542/les-niches-fiscales-une-nebuleuse-de-pres-de-470-derogations-au-cout-eleve
- Aides aux entreprises — https://www.publicsenat.fr/actualites/economie/211-milliards-deuros-daides-publiques-aux-entreprises-sur-quoi-repose-le-calcul-de-la-commission-denquete-du-senat
- Charge de la dette 2027 — https://www.jechange.fr/credit/news/charge-dette-ministere-2027-budget-hausse-10-3-milliards ; https://www.ifrap.org/budget-et-fiscalite/dette-publique-et-ses-charges-quoi-sattendre-dici-2027
- CSG retraités 2026 — https://manouvellevie.groupama.fr/s-informer-retraite/essentiel-montant-pension-retraite/csg-retraite-taux-bareme-exoneration-plafond
- Pauvreté 2024 — https://www.insee.fr/fr/statistiques/9019316
- Taxe Zucman — https://datan.fr/votes/legislature-17/vote_3300/explication_PA795516
