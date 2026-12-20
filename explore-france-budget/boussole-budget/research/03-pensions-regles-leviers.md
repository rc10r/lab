# 03 — Retraites : règles individuelles et chiffrage des leviers

> Recherche du 25 octobre 2026. Objectif : (A) des règles assez précises pour qu'« Et moi ? » estime
> dans le navigateur une pension individuelle approximative ; (B) des chiffrages sourcés pour chaque levier du simulateur.
> Tags : **[officiel]** = loi, décret, COR, Cour des comptes, Cnav/Agirc-Arrco, PLF/PLFSS, service-public ;
> **[estimation]** = think tank, presse ou calcul de notre part (signalé « calcul »). **[projet]** = texte en débat, pas en vigueur.
> Complète `01-background.md` (macro COR, distribution des pensions, coût de l'abattement), sans le répéter.

---

## 0. Où en sont les textes au 25 octobre 2026 (indispensable pour l'interface)

| Élément | Statut | Source |
|---|---|---|
| Suspension de la réforme 2023 (LFSS 2026, loi n° 2025-1403 du 30/12/2025) | **En vigueur** pour les pensions liquidées **à partir du 1/9/2026** | COR RA 2026 §1.2 [officiel] ; service-public A18825 |
| Revalorisation des pensions de base au 1/1/2026 | **+0,9 %** (coefficient 1,009). Le gel « année blanche » a été abandonné | Instruction DSS/3A/DB/6BRS/2025/174 du 15/12/2025 via Légifiscal [officiel] |
| Agirc-Arrco au 1/11/2025 | **Gelé** (pas d'accord) | LFPT, Meilleurtaux [estimation, concordant] |
| Agirc-Arrco au 1/11/2026 | **+1,4 %** (valeur de service 1,4386 → 1,4587 €) | La finance pour tous, 19/10/2026, citant le communiqué Agirc-Arrco |
| PLFSS 2027, art. 35 (sous-indexation au-delà de 1 260 €) | **[projet]**. Rejeté en commission des affaires sociales le 16/10. Selon 01-background, la partie recettes a été rejetée en séance le 23/10, donc le texte part au Sénat. Sort de l'art. 35 inconnu | LCP, AFP/Fortuneo |
| PLF 2027, art. 3 (plafond de l'abattement ramené à 3 000 €) | **[projet], supprimé** en commission (7/10) puis en séance (15/10, 116 voix contre 30). Peut être rétabli plus tard | Selectra, LCP, MoneyVox |
| PLFSS 2027 : majoration de 10 % pour 3 enfants remplacée par un forfait (pensions liquidées dès le 1/7/2027) | **[projet]**, à coût global neutre selon l'étude d'impact | MoneyVox (étude d'impact) |
| Cumul emploi-retraite plafonné (LFSS 2026) | En vigueur pour les premières pensions prenant effet **dès le 1/1/2027** ; seuil fixé par décret | CFE-CGC, décryptage LFSS 2026 |

---

## Partie A — Règles pour un estimateur individuel (droit en vigueur, octobre 2026)

### A1. Régime général (Cnav), salariés du privé et indépendants pour la base

**Formule** [officiel] : `Pension_base = SAM × taux × min(1, D_RG / D_req)`, puis majorations éventuelles.

| Paramètre | Valeur | Source / tag |
|---|---|---|
| SAM | Moyenne des **25 meilleures années** de salaires, chaque année plafonnée au PASS, revalorisée par des coefficients (prix) | IPP barèmes [officiel] |
| SAM des mères (24 ans pour 1 enfant, 23 ans pour 2 ou plus) | **Annoncé** après le conclave, renvoyé à un décret ; publication **non confirmée**. Estimateur : **25 ans par défaut** | CFE-CGC janv. 2026 ; service-public A19025 (« changements dans les bonifications liées aux enfants ») à vérifier |
| Taux plein | 50 % | [officiel] |
| Décote | −0,625 point de taux par trimestre manquant (soit −1,25 % en relatif), **au plus 20 trimestres** (taux plancher 37,5 %). On retient le nombre de trimestres le plus favorable : manquants à D_req ou manquants jusqu'à 67 ans | DREES fiche 18 ; aide-sociale.fr [officiel] |
| Âge d'annulation de la décote | **67 ans**, inchangé par la réforme 2023 et la suspension | [officiel] |
| Surcote | +1,25 % de pension par trimestre cotisé au-delà de l'AOD **et** de D_req, sans plafond | [officiel] |
| Plafond de la pension de base | 50 % du PASS, soit **2 002,50 €/mois** (24 030 €/an) en 2026 | Groupama / Harmonie, mémento 2026 |
| **PASS 2026** | **48 060 €/an**, soit 4 005 €/mois (+2 %) | Arrêté du 22/12/2025 via Previssima [officiel] |
| Minimum contributif (MiCo), 2026 | **756,29 €/mois** (9 075,50 €/an) ; **MiCo majoré 903,93 €/mois** (majoration réservée à ≥ 120 trimestres cotisés) ; versé seulement au taux plein ; proratisé par D/D_req | Meilleurtaux / MoneyVox citant la circulaire Cnav du 23/12/2025 |
| Plafond d'écrêtement du MiCo (toutes pensions personnelles) | **1 410,89 €/mois** au 1/1/2026 | idem ; Énim annexe 3F |
| ASPA (minimum vieillesse, personne seule) | 1 043,59 €/mois en 2026 | MoneyVox |

**Âge d'ouverture des droits (AOD) et durée requise (D_req) après la suspension.** Source de référence : COR RA 2026, Tableau 1.4, repris de la LFSS 2026 [officiel]. Applicable aux pensions **liquidées à partir du 1/9/2026**. Concerne les salariés du privé, les non-salariés et les fonctionnaires sédentaires.

| Génération | AOD avant suspension (réf. 2023) | **AOD après suspension** | D_req réf. 2023 | **D_req après suspension** |
|---|---|---|---|---|
| 1960 | 62 ans | 62 ans | 167 | 167 |
| 1/1–31/8/1961 | 62 ans | 62 ans | 168 | 168 |
| 1/9–31/12/1961 | 62 ans 3 mois | 62 ans 3 mois | 169 | 169 |
| 1962 | 62 ans 6 mois | 62 ans 6 mois | 169 | 169 |
| 1963 | 62 ans 9 mois | 62 ans 9 mois | 170 | 170 |
| **1964** | 63 ans | **62 ans 9 mois** | 171 | **170** |
| **1/1–31/3/1965** | 63 ans 3 mois | **62 ans 9 mois** | 172 | **170** |
| 1/4–31/12/1965 | 63 ans 3 mois | **63 ans** | 172 | **171** |
| 1966 | 63 ans 6 mois | **63 ans 3 mois** | 172 | 172 |
| 1967 | 63 ans 9 mois | **63 ans 6 mois** | 172 | 172 |
| 1968 | 64 ans | **63 ans 9 mois** | 172 | 172 |
| 1969 et après | 64 ans | 64 ans | 172 | 172 |

- **Mécanisme** : la loi décale d'une génération le calendrier de 2023 (64 ans à partir de la génération 1969, 172 trimestres à partir de 1966). Ce n'est pas un gel jusqu'à une date. Service-public et la presse disent « suspendu jusqu'en 2028 » : c'est un raccourci, puisque les générations 1964 et 1965T1 atteignent leur AOD en 2026-2027. Pour la génération 1969 et suivantes, la suspension ne change rien (COR : sans effet sur l'âge à partir de 2033).
- **Conflit de sources** : la table FNEM-FO (janv. 2026) donne 171 trimestres pour 1965T1. COR, service-public, CFE-CGC et Groupama donnent **170** : on retient 170.
- **Carrières longues** (CFE-CGC, LFSS 2026) : début avant 16 ans, départ à 58 ans ; avant 18 ans, 60 ans ; avant 20 ans, de 60 ans 3 mois (1963 sept.–déc., 1964, 1965T1) à 61 ans 9 mois (1969) ; avant 21 ans, 63 ans. Les générations nées d'avril à décembre 1965 perdent la borne 21 ans, car AOD et âge carrière longue sont tous deux à 63 ans. Les trimestres enfants (2, par décret) sont désormais pris en compte pour la carrière longue.
- **Catégories actives de la FP** : la progression est aussi suspendue. AOD de **59 ans** atteint à la génération 1974 au lieu de 1973 ; 172 trimestres à la génération 1971 au lieu de 1970 (COR RA 2026) [officiel]. Le détail génération par génération n'a pas été extrait : c'est une lacune.

### A2. Agirc-Arrco (complémentaire des salariés du privé)

| Paramètre | Valeur | Source |
|---|---|---|
| Valeur d'achat (prix du point) 2026 | **20,1877 €**, identique en 2025 et 2026. La valeur 2027 sera fixée dans l'ANI 2027-2030, pas encore décidée | Chiffr'Agirc-Arrco 2026, Lefebvre Dalloz [officiel] ; MoneyVox |
| Valeur de service | **1,4386 €** du 1/11/2024 au 31/10/2026 ; **1,4587 € dès le 1/11/2026** (+1,4 %) | LFPT, 19/10/2026 [estimation : source secondaire qui cite le communiqué] |
| Règle d'indexation 2024-2026 (ANI d'octobre 2023) | Inflation hors tabac **−0,4 pt**, dans la limite de l'évolution du salaire moyen ; la valeur de service ne peut pas baisser en valeur absolue | LFPT [officiel, via accord] |
| Taux contractuels, **seuls générateurs de points** | **T1 (jusqu'à 1 PASS) : 6,20 % ; T2 (de 1 à 8 PASS) : 17,00 %** | Chiffr'AA 2026 [officiel] |
| Taux d'appel | 127 % : T1 = 7,87 % (3,15 % salarié + 4,72 % employeur) ; T2 = 21,59 % (8,64 % + 12,95 %). La part au-delà de 100 % **ne crée pas de points** | idem ; Altis |
| CEG / CET (pas de points) | CEG 2,15 % sur T1, 2,70 % sur T2 ; CET 0,35 % (T1+T2) | Chiffr'AA 2026 |
| Rendement technique | 1,4587 / 20,1877 ≈ **7,23 %** par an du coût contractuel ; ≈ 5,69 % du coût appelé | calcul |
| Coefficient de solidarité (malus de −10 % pendant 3 ans) | **Supprimé** pour les retraites prenant effet à partir du 1/12/2023, et pour toutes dès le 1/4/2024. Les majorants ne subsistent que pour les droits déjà acquis | COR RA 2026, note 131 [officiel] |
| Masse 2025 | Allocations **100,95 Md€** ; ressources 103,3 Md€ ; réserves 91,2 Md€ ; résultat +1,4 Md€ | CP Agirc-Arrco du 31/3/2026 via recherche [officiel] |

Points acquis par an : `pts = [6,20 % × min(S, PASS) + 17 % × max(0, min(S, 8·PASS) − PASS)] / VA`. Pension annuelle : `Σ pts × VS`. En cas de départ avant le taux plein, des coefficients d'anticipation s'appliquent : ils n'ont pas été extraits.

### A3. Fonction publique (SRE pour l'État ; CNRACL pour les territoriaux et hospitaliers)

| Paramètre | Valeur | Source |
|---|---|---|
| Formule | **75 % × traitement indiciaire brut détenu depuis au moins 6 mois** × min(1, trimestres FP / D_req), décote ou surcote de 1,25 % par trimestre (décote plafonnée à 20 trimestres) | Cour des comptes 2025 ; service-public [officiel ; décote et surcote FP issues de connaissances générales, non re-sourcées] |
| Primes | **Exclues** de la pension principale, sauf exceptions. Elles représentent 22 % de la rémunération des civils et 36 % de celle des militaires (2023) | Cour des comptes, fév. 2025 [officiel] |
| RAFP | Cotisation **10 %** (5 % agent + 5 % employeur) sur les primes, **dans la limite de 20 % du traitement indiciaire**. Valeur d'acquisition 2026 **1,45960 €** ; valeur de service 2026 **0,05671 €** (+1,4 %) | COR RA 2026, note 135 ; ERAFP (BO) [officiel] |
| Cotisation salariale | 11,10 % depuis 2020 | Cour des comptes [officiel] |
| AOD et durée (sédentaires) | Mêmes tables qu'en A1 | COR [officiel] |
| Pension moyenne CNRACL | 1 390 € brut/mois | Cour des comptes |
| Minimum garanti FP | **Non extrait**, lacune | — |

### A4. Indépendants, professions libérales, régimes spéciaux

- **Artisans et commerçants (SSI)** : la base est alignée sur le régime général (mêmes AOD, D_req, SAM et taux), gérée par la Cnav depuis 2019-2020 selon la Cour des comptes [officiel]. **Complémentaire RCI par points : valeurs non extraites** (lacune). Pour l'estimateur, base RG plus un complément forfaitaire faible, signalé comme approximatif.
- **Professions libérales (CNAVPL et 10 sections, ainsi que la CNBF pour les avocats)** : base par points et complémentaires propres à chaque section. **Non modélisable finement** avec ce qu'on a ; à signaler comme hors champ. Repère : le cas type COR n° 13 (médecin) a un taux de remplacement de 44,9 % à 62 ans.
- **Régimes spéciaux** : fermés aux nouveaux embauchés de la RATP, des IEG, de la Banque de France, des clercs de notaire et du CESE depuis septembre 2023, et de la SNCF depuis 2020. Ces recrues relèvent du régime général et de l'Agirc-Arrco (Cour des comptes 2025) [officiel]. En 2023, 17 régimes spéciaux comptaient 435 295 cotisants et 998 619 pensionnés.

### A5. Pensions de réversion

| Régime | Taux | Conditions | Source |
|---|---|---|---|
| Régime général | **54 %** de la base du défunt | Âge ≥ 55 ans ; ressources annuelles ≤ **25 001,60 €** (seul) ou **40 002,56 €** (si vie en couple), soit 2 080 et 3 328 × SMIC horaire 2026 (12,02 €) ; écrêtement au-delà. Minimum **334,92 €/mois** (si ≥ 60 trimestres), maximum **1 081,35 €/mois** | Meilleurtaux, Capretraite [concordant ; non lu sur le site de l'Assurance retraite] |
| Agirc-Arrco | **60 %** des points du défunt | Âge ≥ 55 ans, **sans condition de ressources**, perdue en cas de remariage | connaissances générales, non re-sourcé |
| Fonction publique | **50 %** | Sans condition d'âge ni de ressources ; perdue en cas de remariage, PACS ou concubinage | connaissances générales, non re-sourcé |
| Masse | ≈ 37 Md€ (fin 2021) ; 1,4 % du PIB (2022) ; 4,4 M bénéficiaires ; 19,3 % de la pension moyenne des femmes (2024) | IPP/COR 2024 ; COR RA 2026 [officiel] |

### A6. Revalorisation et prélèvements sur les pensions

**Revalorisation** [officiel] : pensions de base au 1er janvier, selon la moyenne sur 12 mois des prix hors tabac (novembre N-2 à octobre N-1), art. L.161-25 CSS. Elles ne peuvent pas baisser. Agirc-Arrco : décision du conseil d'administration chaque automne (voir A2). Précédents de sous-indexation : 0,3 % en 2019, puis en 2020 pour les pensions de plus de 2 000 € (IPP note 129).

**Revalorisation attendue au 1/1/2027, conflit de chiffres** : MoneyVox calcule **1,7 %** (règle légale) ; LFPT cite une inflation Insee de 2,0 % pour 2026 ; la note IPP 129 suppose **2,5 %**. Les chiffrages IPP en dépendent (voir B1).

**CSG, CRDS et Casa sur les pensions en 2026.** Le taux dépend du **RFR de 2024** (avis 2025) et du nombre de parts. Les seuils 2026 sont revalorisés de +1,8 % (Groupama, Meilleurtaux, CFDT retraités, bourseinside ; concordants) :

| Taux CSG | Déductible IR | 1 part | 1,5 part | 2 parts | Incrément par demi-part | + CRDS | + Casa | Total |
|---|---|---|---|---|---|---|---|---|
| 0 % (exonéré) | — | RFR ≤ 13 048 € | ≤ 16 532 | ≤ 20 016 | +3 484 | — | — | 0 % |
| 3,8 % (réduit) | 3,8 | ≤ 17 057 € | ≤ 21 612 | ≤ 26 167 | +4 555 | 0,5 % | — | 4,3 % |
| 6,6 % (médian) | 4,2 | ≤ 26 471 € | ≤ 33 537 | ≤ 40 603 | +7 066 | 0,5 % | 0,3 % | 7,4 % |
| 8,3 % (normal) | 5,9 | > 26 471 € | > 33 537 | > 40 603 | — | 0,5 % | 0,3 % | 9,1 % |

- Actifs : CSG de 9,2 % (6,8 points déductibles).
- Seuils 2025 pour 1 part (IPP) : 12 817 / 16 755 / 26 004 €.
- La plupart des sources ajoutent une **cotisation maladie de 1 % sur les complémentaires** ; son champ exact est à vérifier.
- **Lissage** : le passage au taux médian ou normal n'est effectif que si le seuil est dépassé deux années de suite. La CFDT signale que ce lissage ne vaut pas pour tous les paliers. À vérifier.

**Abattement fiscal de 10 % sur les pensions** (art. 158-5-a CGI) [officiel, IPP note 129] : revenus 2025 déclarés en 2026, plancher **454 € par pensionné**, plafond **4 439 € par foyer**. Revenus 2024 : 450 et 4 399 €. Revalorisé comme la 1re tranche du barème. MoneyVox estime le plafond 2027 à ≈ 4 528 € [estimation]. Abattement spécial distinct pour les plus de 65 ans modestes (jusqu'à 2 820 €), non détaillé.

### A7. Taux de remplacement de référence (COR cas types) pour valider l'estimateur

COR RA 2026, Tableau 3.3 [officiel]. Génération 1964, scénario de référence (productivité 0,7 %). TR net, en % du dernier salaire net, base et complémentaires (RAFP incluse).

| Cas type | Salaire fin de carrière | TR à l'AOD | TR au taux plein | TR à 67 ans |
|---|---|---|---|---|
| n°1 Cadre privé | 2,51 × RMPT | 51,9 % (62,75 ans) | 51,9 % (62,75) | 58,6 % |
| n°2 Non-cadre privé | 0,74 × RMPT | 75,2 % (62,75) | 74,7 % (62, carrière longue) | 86,8 % |
| n°3 Non-cadre avec chômage | 0,62 × RMPT à 55 ans | 66,7 % | 66,7 % | 63,1 % |
| n°4 Femme, 2 enfants | 0,62 × RMPT | 80,9 % | 80,9 % | 92,5 % |
| n°5 Fonctionnaire B sédentaire (30 % de primes) | 0,99 × RMPT | 58,3 % | 61,4 % (63) | 71,4 % |
| n°6 A, faible prime (15 %) | 1,51 × RMPT | 62,3 % | 72,6 % (64,75) | 80,2 % |
| n°7 A+, forte prime (44 %) | 2,31 × RMPT | 39,9 % | 46,5 % (64,75) | 51,9 % |
| n°10 Adjoint technique territorial | 0,79 × RMPT | 70,9 % | 70,2 % (61,5) | 87,3 % |
| n°11 Attaché territorial | 1,48 × RMPT | 60,1 % | 61,0 % (63) | 72,9 % |
| n°9 Aide-soignant (actif, gén. 1969) | 0,83 × RMPT | 63,4 % (57,75) | 67,1 % (58,5) | 73,1 % (62) |
| n°8 Policier (super-actif, gén. 1974) | 1,02 × RMPT | 40,4 % (52,75) | 56,5 % (57) | 56,5 % |
| n°12 Exploitant agricole | 0,52 × RMPT | 78,3 % | 78,3 % | 94,7 % |
| n°13 Médecin (gén. 1960) | 2,66 × RMPT | 44,9 % (62) | 62,5 % (66,75) | 64,1 % |

- **Générations futures** (COR RA 2026) : le non-cadre reste **au-dessus de 66,6 % jusqu'à la génération 2000**. Le fonctionnaire B se stabiliserait **autour de 56 %** à partir de la génération 1975, soit un écart d'environ **13 points** avec le non-cadre pour la génération 2000. Presse (Acteurs publics) : 61 % pour les fonctionnaires nés de 1964 à 2000 si la part de primes est stable, 56 % si elle augmente.
- Règle empirique : le TR baisse avec le salaire (plafond PASS, T2 moins rémunératrice) et avec la part de primes.

---

## Partie B — Chiffrage des leviers

### B1. Indexation : gel ou sous-indexation

**Rendement par point (paramètres du levier)**

| Périmètre | Md€ pour 1 point de sous-indexation | Année | Source |
|---|---|---|---|
| Pensions des **régimes de base** (brut, système de retraite) | **2,9 Md€** | 2025 | Cour des comptes, fév. 2025 [officiel] |
| Régimes de base (économie nette pour le système) | **≈ 2,7 Md€** (−0,37 pt uniforme = 1 Md€) | 2026 | IPP, Perspectives budgétaires 2027, chap. 3 [estimation] |
| Agirc-Arrco | **≈ 1,0 Md€** (1 % de 100,95 Md€) | 2025 | calcul sur données Agirc-Arrco |
| Toutes pensions (422 Md€, base et complémentaires) | ≈ 4,2 Md€ brut | 2025 | calcul sur COR RA 2026 |
| Effets de second tour (IR, CSG, ASPA, aides au logement) | Ils réduisent le gain net d'**environ 20 %** | 2027 | IPP note 129 [estimation] |

Le gel complet d'une année n'est pas un « gel par point ». Une sous-indexation reste dans la base les années suivantes : son effet est permanent et cumulatif.

**Versions du PLFSS 2027 et variantes** [projet]. Le seuil s'apprécie sur la **pension totale par personne**, réversion comprise, **au 31/12/2026**, jamais par couple. Il est probablement brut (MoneyVox ; l'IPP simule en brut), mais le texte ne le précise pas. **Seule la base est sous-indexée.** Dans le cadrage IPP, les régimes de la fonction publique et les régimes spéciaux comptent comme régimes de base. Pour un fonctionnaire, c'est donc **toute la pension** (hors RAFP) qui est sous-indexée ; pour un ancien salarié du privé, seulement la part Cnav (≈ 60–75 %). Paliers de lissage : 1 260 / 1 265 / 1 270 / 1 275 / 1 281 € et 2 000 / 2 007 / 2 014 / 2 021 / 2 028 / 2 034 €. Aucune pension ne baisse. Un décret peut revaloriser davantage, rétroactivement, en 2027. Le texte ne dit pas si le seuil est brut ou net.

| Variante | Rendement 2027 | Qui est touché | Source |
|---|---|---|---|
| Gel total au-delà de 1 260 € (85 % du SMIC) | **4,1 Md€** | ≈ 2/3 des retraités | Exécutif via Vidal / AFP |
| Illustration de l'étude d'impact : inflation sous 1 260 €, moitié de l'inflation de 1 260 à 2 000 €, gel au-delà | **3,4 Md€**, net de l'effet retour CSG et Casa, tous régimes | Pensions totales > 1 260 € | Étude d'impact PLFSS 2027 via presse [officiel, non lu directement] |
| « Gel de la base au-delà de 2 034 € » | **Pas de chiffrage officiel trouvé.** Repère : IPP D3 (> 2 000 €) = 2,8 Md€ net avec 2,5 % d'inflation ; ≈ 1,9 Md€ à 1,7 % (calcul) | 35 % des retraités désindexés, 46 % de perdants | IPP note 129 [estimation] |
| Désindexation complète de la base (D1) | 6,6 Md€ brut ; **5,2 Md€ net** | 93 % désindexés ; −27 €/mois en moyenne ; anti-redistributive | IPP 129 (inflation 2,5 %) |
| Gel au-delà de la médiane, 1 639 € (D2) | 3,7 Md€ net | 49 % désindexés, 61 % de perdants | IPP 129 |
| Gel au-delà de 3 000 € (D4) | 1,2 Md€ net | 13 % désindexés ; −33 €/mois par perdant | IPP 129 |
| Sous-indexation de −1 pt au-delà de la médiane (D5) | 1,5 Md€ net | 61 % de perdants ; −12 €/mois | IPP 129 |
| Effort total demandé aux retraités (désindexation + abattement) | **5,5 Md€** (« moins de 6 ») | — | PLFSS/PLF 2027 via Vidal, AFP |

Les variantes IPP supposent une inflation de 2,5 %. Si la revalorisation légale est de 1,7 %, il faut les multiplier par ≈ 0,68 (calcul).

**Historique de l'« année blanche » 2026**
- Le PLFSS 2026 (art. 44) proposait un gel des pensions de base en 2026, puis une sous-indexation de 0,9 pt en 2027 et de 0,4 pt par an de 2028 à 2030 (CGT, Meilleurtaux).
- Les députés ont supprimé le gel. Le Sénat l'a rétabli pour les pensions totales **au-dessus de 1 400 €** brut/mois (une source le formule à l'inverse, probablement par erreur).
- **Texte final : pas de gel, +0,9 %**, et la sous-indexation 2027-2030 n'a pas été reprise.
- Chiffrages de l'époque : IPP (juin 2025) **3,0 Md€** pour les pensions, sur 5,7 Md€ d'année blanche totale, avec 1,3 % d'inflation ; OFCE 3,7 Md€ ; un amendement AN 2,8 Md€ pour la branche vieillesse ; Sénat 0,6 Md€ (CAS Pensions) + 0,1 Md€ (RSR).

### B2. Contribution ou prélèvement sur les hautes pensions

- **Aucun chiffrage officiel trouvé** (ni Cour des comptes, ni DSS) d'une contribution spécifique sur les hautes pensions. Rien non plus de Terra Nova, de l'Institut Montaigne ou de l'OFCE sur ce point précis. Terra Nova a chiffré +1 pt de CSG sur tous les revenus à environ 16 Md€, mais ce n'est pas ciblé.
- Meilleurs repères : IPP D3 et D4 (désindexation au-delà de 2 000 € : 2,8 Md€ ; au-delà de 3 000 € : 1,2 Md€), ainsi que la CSG au taux plein seul (C2, ci-dessous). Les chiffres de JeChange (rabot au-delà de 3 000 €) ne sont pas des chiffrages : écartés.
- Assiette (01-background) : le décile supérieur des ménages reçoit 17 % de la masse des pensions (59 Md€ en 2020).
- COR : une sous-indexation **ciblée** sur les hautes pensions aurait des effets récessifs moindres qu'une sous-indexation uniforme.

### B3. CSG des retraités et abattement de 10 %

| Mesure | Rendement net | Année | Perdants | Source |
|---|---|---|---|---|
| Taux médian et normal portés à 9,2 % (C1) | **4,2 Md€** (second tour d'environ −0,6 Md€) | 2027 | 69 % des retraités ; −32 €/mois par perdant ; effort concentré au milieu de la distribution | IPP note 129 [estimation] |
| Taux normal seul de 8,3 à 9,2 % (C2) | **1,5 Md€** | 2027 | 38 % ; −20 €/mois ; moitié haute | IPP 129 |
| **Suppression de l'abattement** (A1) | **5,4 Md€** (5,0 d'IR + 0,4 d'aides au logement) | 2027 | 65 % ; −41 €/mois ; progressive mais touche des modestes via les APL | IPP 129 |
| Plafond ramené à 2 545 € (A2) | 1,5 Md€ | 2027 | 40 % ; −19 €/mois | IPP 129 |
| Plafond ramené à 3 000 € (PLF 2027, art. 3) | **1,1 / 1,2 / 1,4 Md€** selon les sources | 2027 | Foyers déclarant plus d'environ 30 000 € de pensions | MoneyVox (annexes : 1,1 et 1,2), Vidal / Gazette (1,4) [projet, supprimé le 15/10] |
| Coût de l'abattement (dépense fiscale) | 4,7 Md€ (PLF 2026) ; 4,96 (Bercy 2025) ; 5,3 (rapporteur) ; **5,598 Md€ pour 2026** (annexes PLF 2027) | — | — | 01-background ; MoneyVox |
| Forfait de 2 000 € par retraité | 1,2 Md€ | 2026 | — | Rejeté en 2025, puis écarté à nouveau en commission le 7/10/2026 (01-background ; Selectra) |

### B4. Âge légal et durée d'assurance

| Levier | Effet | Horizon | Source |
|---|---|---|---|
| **Suspension (LFSS 2026)** | ≈ **1,8 Md€ courants par an**, limité à **2026-2032**, nul ensuite. Profil retenu : 2026 ≈ 0,3–0,4 Md€ (applicable dès septembre seulement, d'après le Sénat et l'OFCE) ; 2027–2032 ≈ 1,8 Md€/an ; 0 à partir de 2033 | 2026-2032 | COR RA 2026 (chiffrage Drees) [officiel] |
| Suspension, chiffrages gouvernementaux successifs | 0,1 Md€ (2026) / 1,4 Md€ (2027) au départ ; puis **0,4 / 1,8 Md€** (système de retraite) ; 0,3 / 1,9 Md€ avec carrières longues et catégories actives (presse) ; **3 Md€ en 2027, tous régimes** (S. Lecornu) | 2026-2027 | Rapport Sénat PLF 2026 ; IFRAP |
| Suspension, population active | +103 k actifs en 2026 avec la seule réforme, +69 k avec la suspension ; effet de la réforme 2027 annulé ; **−88 k en 2030** ; quasi nul à long terme (+602 k contre +604 k) | 2026-2033 | OFCE, 29/1/2026 [estimation] |
| *Les lignes Cour des comptes ci-dessous datent de février 2025 et supposent le calendrier d'avant la suspension (64 ans dès la génération 1968).* | | | |
| AOD −1 an (63 ans) | −5,8 Md€ (système) / **−13 Md€ (APU)** en 2035 ; −4,3 Md€ (système) en 2045 | 2035 / 2045 | Cour des comptes, fév. 2025 [officiel] |
| **AOD +1 an (65 ans, dès la génération 1968)** | **+8,4 Md€ (système) / +17,7 Md€ (APU)** en 2035 ; +8,4 Md€ en 2045 (dès la gén. 1972) | 2035 / 2045 | Cour des comptes 2025 |
| D_req −1 an (42 ans) | −3,9 Md€ (système) / −7,1 Md€ (APU) en 2035 ; −7,7 Md€ en 2045 | idem | Cour des comptes 2025 |
| D_req +1 an (44 ans) | +5,2 / +9,7 Md€ en 2035 ; +8 Md€ en 2045 | idem | Cour des comptes 2025 |
| Effet de la réforme 2023 | ≈ +10 Md€ d'ici 2030, décroissant ensuite | 2030 | Cour des comptes 2025 |
| Abrogation de la réforme 2023 | 8,2 Md€/an en 2027 (scénario médian) | 2027 | Institut Montaigne 2024 [estimation] |
| Macro (+1 an d'AOD) | PIB +0,5 à +0,7 % à 10 ans ; voir 01-background | 10 ans | COR RA 2026 |

**Conclave 2025** (février–juin 2025) : échec sans accord. Le Medef a refusé de toucher aux 64 ans ; FO, la CGT et l'U2P étaient partis avant la fin. Retombées dans la LFSS 2026 : trimestres enfants pour la carrière longue, SAM des mères ramené à 24 ou 23 ans (par décret, en attente), suspension. Aucun chiffrage de l'âge pivot ni des variantes de décote trouvé.
**Système universel ou retraite par points** : **aucun chiffrage récent trouvé**.

### B5. Cotisations

| Mesure | Rendement | Source |
|---|---|---|
| +1 pt de taux de cotisation | **4,8 à 7,6 Md€**, selon part patronale ou salariale et assiette plafonnée ou déplafonnée | Cour des comptes 2025 [officiel] |
| +1 pt de cotisation vieillesse plafonnée / déplafonnée | **6,2 / 7,1 Md€** (2024) | CCSS 2024 via IFRAP [officiel, relayé] |
| → +0,1 pt | ≈ **0,5 à 0,75 Md€** | calcul |
| +0,12 pt de cotisation salariale sur l'assiette de base (PASS ou TI) | ≈ 1 Md€ net pour le système en 2026, soit environ 0,83 Md€ pour +0,1 pt | IPP Perspectives 2027 [estimation] |
| Désocialisation | La compensation imparfaite des allègements généraux a coûté **2,2 Md€** à la branche vieillesse en 2024 (hors effets sur l'emploi). Au PLFSS 2027, une mesure de 3,7 Md€ sur les cotisations patronales a été écartée en commission (champ non spécifique aux retraites) | COR synthèse 2026, citant la Cour des comptes ; AFP |
| Macro | Cotisations employeurs : PIB −0,1 à −0,3 % ; cotisations salariés : PIB −0,1 à −0,2 % (pour 6 Md€) | COR RA 2026 (01-background) |

### B6. Fonction publique et régimes spéciaux (financement par l'État)

| Élément | Valeur | Source |
|---|---|---|
| Contribution de l'État au régime SRE | **45,1 Md€** (2023, convention CCSS), soit 7,6 % des dépenses de l'État ; 49,4 Md€ en 2025 (€ 2024) ; 52,1 à 52,4 Md€ en 2035 | Cour des comptes 2025 [officiel] |
| Taux employeur de l'État | Civils **78,28 %** (depuis le 1/1/2025, contre 74,28 % avant) ; militaires 126,07 % | idem |
| « Surcotisations » si l'on prend le taux RG (16,46 %) comme référence | **42 Md€** en 2023, dont 35 pour l'État. La Cour juge la comparaison peu pertinente (assiette sans primes, ratio démographique de 1,02 contre 1,52) | idem |
| Subventions d'équilibre aux régimes spéciaux | **7,6 Md€** (2023), dont SNCF 3,2 et FSPOEIE 1,6 ; stable jusqu'en 2045 (7,6 à 7,8). À partir de 2025, les régimes fermés (RATP, SNCF, mines) sont équilibrés par la Cnav, avec compensation de l'État | idem |
| CNRACL | Déficit −2,5 Md€ (2023) ; −5,1 Md€ en 2035 ; taux employeur **+12 pts de 2025 à 2028** ; dette de 7,1 Md€ | idem |
| Alignement public-privé (intégration des primes, calcul sur 25 ans) | Le COR relance le débat (2026). **Pas de chiffrage budgétaire trouvé** | Acteurs publics, Weka |
| PLFSS 2027, majoration enfants forfaitaire | Neutre au global, mais économie pour le SRE au détriment des autres régimes | Étude d'impact via MoneyVox [projet] |

### B7. Capitalisation et réversion

- **Capitalisation** : **aucun chiffrage officiel** d'une « dose de capitalisation » obligatoire. Existant : RAFP, régimes en capitalisation provisionnés à 1,4 % du PIB fin 2025 (COR RA 2026) ; retraite supplémentaire d'environ 250 Md€ d'encours en 2020 (DREES via IFRAP). Propositions politiques (Philippe, Attal, Darmanin) et plaidoyer IFRAP : le chiffre de « 20 Md€/an » (BDOR citant La Grande Conversation) n'est **pas vérifié**. La transition crée un double financement pendant plusieurs décennies : à présenter comme un levier sans chiffrage fiable.
- **Réversion** : la variante du COR (2025) prévoit **2/3 du droit du défunt moins 1/3 des ressources du survivant**, ouverture aux concubins et écrêtement à 3 000 €/mois en 2026, convergeant vers le plafond du MiCo en 2050. Économie relayée par la presse : environ −13 % de dépenses de réversion en 2070 (non vérifiée dans le texte du COR). Droits familiaux et conjugaux : 63,6 Md€ en 2024 (16,2 % des pensions). Aucune réforme votée.

### B8. Effets macro (au-delà du tableau COR de 01-background)

- COR RA 2026 : la baisse des pensions et la hausse des cotisations sont **récessives** et dégradent le solde hors retraites ; le report de l'âge est **expansif**, mais fait monter le chômage à court terme et reporte des dépenses vers d'autres prestations.
- OFCE (janv. 2026) : la suspension retire environ 88 000 actifs en 2030, sans effet de long terme. Aucun autre résultat de modèle (Trésor, Banque de France) n'a été trouvé en propre.

---

## Paramètres prêts pour le modèle

```
# --- Constantes 2026 ---
PASS = 48060 ; PMSS = 4005
SMIC_h_2026_jan = 12.02            # revalorisation au 1/6/2026 annoncée, valeur non relevée
REVAL_BASE_2026 = +0.9% ; REVAL_BASE_2027_ref = 1.7% (MoneyVox ; IPP suppose 2.5%)
AGIRC_VA = 20.1877 ; AGIRC_VS = 1.4386 (jusqu'au 31/10/2026) → 1.4587 (dès le 1/11/2026)
RAFP_VA = 1.45960 ; RAFP_VS = 0.05671
MICO = 756.29 ; MICO_MAJ = 903.93 ; MICO_ECRETEMENT = 1410.89  (€/mois)
ASPA_seul = 1043.59 €/mois
PLAFOND_BASE = 0.5*PASS/12 = 2002.50 €/mois

# --- AOD / D_req (pensions liquidées dès le 1/9/2026) ---
gen 1958–1960: 62a, 167 (générations antérieures hors champ : un retraité saisit sa pension actuelle) | 1961 (jan.–août): 62a, 168 | 1961 (sept.–déc.): 62a3m, 169 | 1962: 62a6m, 169
1963: 62a9m, 170 | 1964: 62a9m, 170 | 1965T1: 62a9m, 170 | 1965T2-T4: 63a, 171
1966: 63a3m, 172 | 1967: 63a6m, 172 | 1968: 63a9m, 172 | ≥1969: 64a, 172
AGE_ANNULATION_DECOTE = 67

# --- Base RG (salarié privé, indépendant SSI pour la base) ---
SAM = moyenne des 25 meilleures années de min(salaire, PASS), en € constants
n_manq = min(20, max(0, min(D_req - D_tous_regimes, trimestres_jusqu_a_67)))
taux = 0.50 - 0.00625 * n_manq
surcote = 1 + 0.0125 * trimestres_cotisés_après(AOD et D_req)     # additif, pas composé
base = SAM * taux * min(1, D_RG/D_req) * surcote ; base = min(base, PLAFOND_BASE*12)
si taux plein :
   cible = MICO*min(1,D/D_req) + (MICO_MAJ-MICO)*min(1,D_cot/D_req) si D_cot ≥ 120     # approx.
   supplement = max(0, cible - base)
   supplement = min(supplement, max(0, MICO_ECRETEMENT - (base + autres_pensions)))   # écrêtement progressif, sans effet de seuil
   base += supplement
+10 % si 3 enfants ou plus (règle actuelle ; forfait proposé dans le PLFSS 2027)

# --- Agirc-Arrco ---
pts_an = (0.062*min(S,PASS) + 0.17*max(0, min(S,8*PASS)-PASS)) / AGIRC_VA
compl = Σ pts_an * AGIRC_VS   # pas de malus ; coefficients d'anticipation hors taux plein non modélisés

# --- Fonctionnaire (SRE/CNRACL, sédentaire) ---
pension = 0.75 * TI_brut_6_derniers_mois * min(1, D_FP/D_req) * (1 - 0.0125*n_manq)   # n_manq ≤ 20
rafp = Σ [0.10 * min(primes, 0.20*TI)] / RAFP_VA * RAFP_VS

# --- Réversion ---
RG: 0.54 * base_defunt si âge ≥ 55 et ressources ≤ 25001.60 (seul) / 40002.56 (couple) ; min 334.92, max 1081.35 €/mois
AA: 0.60 * points_defunt * VS (≥ 55 ans, sans condition de ressources) ; FP: 0.50 (sans condition)

# --- Prélèvements sur la pension brute (RFR N-2, parts P) ---
seuil0 = 13048 + 3484*(2P-2) ; seuil1 = 17057 + 4555*(2P-2) ; seuil2 = 26471 + 7066*(2P-2)
CSG = 0 | 3.8% | 6.6% | 8.3% ; CRDS 0.5% (si CSG > 0) ; Casa 0.3% (6.6 et 8.3) ; maladie 1% sur les complémentaires (à vérifier)
Abattement_IR = min(4439 par foyer, max(10% * pensions, 454 par pensionné, plafonné au montant de la pension))

# --- Leviers : impact individuel ---
indexation  : Δ€ = base_brute * (r_ref - r_appliqué) ; PLFSS 2027 : r par tranche de pension TOTALE par personne
              base_brute = part Cnav/SSI pour un ancien salarié du privé (≈ 60–75 % de sa pension)
                         = TOUTE la pension SRE/CNRACL ou du régime spécial pour un fonctionnaire (régime intégré, RAFP exclue)
              (≤1260 : r_ref ; 1260–2000 : ≈ r_ref/2 ; >2000/2034 : 0 ; paliers de lissage)
CSG_9.2     : Δ€ = pension_brute * (9.2% - taux_actuel) si taux ∈ {6.6, 8.3} (effet IR de la part déductible ignoré)
abattement  : ΔIR ≈ TMI * (abatt_actuel - abatt_nouveau)   (ignore décote et quotient familial)
âge         : nouvel AOD ; départ à l'AOD → décote si D < D_req

# --- Leviers : agrégats (Md€) ---
1 pt de sous-indexation, base = 2.7–2.9 ; Agirc-Arrco ≈ 1.0 ; tous régimes ≈ 4.2 ; net APU ≈ ×0.8
Gel >1260 = 4.1 ; illustration PLFSS (½ inflation 1260–2000, gel >2000) = 3.4 ; IPP gel >2000 = 2.8 (infl. 2.5 %)
CSG 6.6/8.3 → 9.2 = 4.2 ; 8.3 → 9.2 seul = 1.5 ; suppression de l'abattement = 5.4 ; plafond 3000 = 1.1–1.4
Suspension : 2026 ≈ 0.3–0.4 (dès sept. seulement) ; 2027–2032 ≈ 1.8/an ; 2033+ = 0 ; AOD +1 an = +8.4 (système) / +17.7 (APU) en 2035 ; −1 an = −5.8 / −13
D_req ±1 an = +5.2 / −3.9 (système, 2035)
+1 pt de cotisation = 4.8–7.6 (vieillesse : 6.2 plafonnée, 7.1 déplafonnée) ; +0.1 pt ≈ 0.6–0.8
État : SRE 45–49 ; régimes spéciaux 7.6 ; réversion ≈ 37–39 (1.4 % du PIB)
```

**Contrôles de cohérence** : appliquer le moteur aux cas COR n°1, 2 et 5 de la génération 1964 (A7). On doit retrouver environ 52 %, 75 % et 58 % de taux de remplacement net. **Comparer du net au net**, comme le COR : pension nette de CSG, au taux intermédiaire pour les cas 2 et 5, rapportée à la moyenne des 12 derniers salaires nets de cotisations, de CSG et de CRDS, sur le profil de carrière du cas type. Un ratio brut sur brut sort nettement plus bas : ce n'est pas un bug du moteur. Un écart de plus de 10 points signale un bug ou une carrière atypique. Simplification à afficher : une projection Agirc-Arrco à valeur d'achat constante **sous-estime** les droits des générations anciennes, qui ont acheté des points moins chers.

---

## Toujours incertain

1. **Sort du PLFSS 2027 (art. 35)** et de l'art. 3 du PLF : texte rejeté ou supprimé à l'Assemblée, examen au Sénat, possible 49.3 ou ordonnances. Le seuil (1 260 € ou un autre), les taux par palier (fixés par décret) et la question brut ou net restent ouverts.
2. **Revalorisation légale au 1/1/2027** : 1,7 % (MoneyVox), 2,0 % (Insee via LFPT) ou 2,5 % (IPP). Tous les rendements de désindexation en dépendent.
3. **Rendement du plafond à 3 000 €** : 1,1, 1,2 ou 1,4 Md€ ; **coût de l'abattement** : de 4,7 à 5,6 Md€ selon la source et le millésime.
4. **Valeur de service Agirc-Arrco à 1,4587 €** : vue en source secondaire (LFPT) ; communiqué officiel non lu (antibot sur agirc-arrco.fr). La valeur d'achat 2027 n'est pas fixée.
5. **SAM des mères sur 23 ou 24 ans** : décret non confirmé.
6. **Non extraits** : complémentaire RCI des indépendants, régimes CNAVPL, minimum garanti FP, détail des catégories actives par génération, coefficients d'anticipation Agirc-Arrco, majoration enfants Agirc-Arrco et son plafond, valeur du SMIC au 1/6/2026.
7. **Réversion Agirc-Arrco (60 %) et FP (50 %)** : connaissances générales, non re-sourcées.
8. **CSG** : portée exacte du lissage sur deux ans et de la cotisation maladie de 1 % ; aucune répartition des retraités par taux trouvée (voir 01-background).
9. **Pas de chiffrage trouvé** pour une contribution spécifique sur les hautes pensions, la dose de capitalisation, le système universel par points, l'alignement des règles FP sur le privé, ni de chiffrage officiel de la réforme de la réversion.
10. **Coût de la suspension** : « 1,8 Md€/an » (COR, système de retraite) ou « 3 Md€ en 2027 » (gouvernement, tous régimes, probablement finances publiques au sens large). Ce sont des périmètres différents, à ne pas additionner.

---

## Sources principales

- COR, Rapport annuel juin 2026 (Tableau 1.4 suspension ; Tableau 3.3 cas types ; §2.2) — https://www.cor-retraites.fr/sites/default/files/2026-07/RA_2026_def_1.pdf ; synthèse — https://www.cor-retraites.fr/sites/default/files/2026-06/Synth%C3%A8se_RA_2026_0.pdf
- Cour des comptes, Situation financière et perspectives du système de retraites, fév. 2025 — https://www.vie-publique.fr/files/rapport/pdf/297428.pdf
- IPP, Note n°129 (sept. 2026), Mise à contribution des retraités — https://www.ipp.eu/wp-content/uploads/2026/09/Note_contribution_retraites_129.pdf
- IPP, Perspectives budgétaires 2027, chap. 3 Sous-indexer les retraites — https://www.ipp.eu/wp-content/uploads/2026/06/Chapitre_Desindexation_retraite___Rapport_Perspectives_Budgetaires_2027-3.pdf
- Service-public A18825, suspension — https://www.service-public.gouv.fr/particuliers/actualites/A18825
- CFE-CGC, Décryptage LFSS 2026 retraites — https://cfecgc.org/uploads/media/696763293acc5/lfss-2026-decryptage-mesures-retraite.pdf
- OFCE, Réforme et suspension : population active (29/1/2026) — https://www.ofce.sciences-po.fr/blog2024/fr/2026/20260129_MD/20260129_MD.fr.pdf
- Légifiscal, revalorisation 1/1/2026 — https://www.legifiscal.fr/actualites-fiscales/4365-revalorisation-1er-janvier-2026-pensions-retraite.html
- La finance pour tous, Agirc-Arrco +1,4 % — https://www.lafinancepourtous.com/2026/10/19/retraites-complementaires-agirc-arrco-hausse-de-14-au-1er-novembre-2026/
- Chiffr'Agirc-Arrco 2026 (via recherche ; PDF bloqué par antibot) — https://www.agirc-arrco.fr/storage/chiffrAA_2026_VF.pdf
- MoneyVox, seuils 1 260–2 034 € — https://www.moneyvox.fr/retraite/actualites/110604/retraites-seuils-de-1-260-euros-a-2-034-euros-ce-qui-est-prevu-pour-la-hausse-de-janvier-2027 ; 3 coupes — https://www.moneyvox.fr/retraite/actualites/110674/retraites-les-3-coupes-du-budget-2027-pour-faire-des-economies-sur-vos-pensions-ou-futures-pensions ; PLFSS 2027 — https://www.moneyvox.fr/retraite/actualites/110888/pension-de-retraite-desindexee-aides-caf-rabotees-ce-que-change-le-projet-de-budget-2027-de-la-secu
- Vidal, PLFSS 2027 — https://www.vidal.fr/actualites/38384-plfss-quelles-mesures-prevues-pour-2027.html
- Selectra, art. 3 supprimé en commission — https://selectra.info/finance/actualites/marche/impot-retraites-plafond-3000-supprime-commission ; LCP, rejet en séance — https://lcp.fr/actualites/budget-2027-les-deputes-rejettent-la-reduction-de-l-abattement-fiscal-de-10-sur-les
- IFRAP, coût de la suspension et rendement d'un point de cotisation — https://www.ifrap.org/retraite/retraites-la-suspension-va-couter-des-milliards
- Sénat, rapport PLF 2026 (chiffrage de la suspension) — https://www.senat.fr/rap/l25-139-324/l25-139-324-syn.pdf
- Meilleurtaux, MiCo 2026 — https://placement.meilleurtaux.com/retraite/actualites/2025-decembre/retraite-2026-nouveaux-montants-minimum-contributif.html ; réversion 2026 — https://placement.meilleurtaux.com/retraite/actualites/2026-aout/pension-de-reversion-plafonds-2026-et-montant-minimum.html
- Groupama, CSG 2026 — https://manouvellevie.groupama.fr/s-informer-retraite/essentiel-montant-pension-retraite/csg-retraite-taux-bareme-exoneration-plafond
- Previssima, PASS 2026 — https://www.previssima.fr/actualite/cest-officiel-le-pass-setablira-bien-a-48-060-au-1er-janvier-2026.html
- ERAFP / BO, valeurs RAFP 2026 — https://www.economie.gouv.fr/files/actes-BOAC/2026-01/ECOY2533950X_0_0.pdf
- COR, propositions réversion (2024) — https://www.cor-retraites.fr/sites/default/files/2024-01/Doc_09_propositions_reversion.pdf ; bascule Cnav (mars 2025) — https://www.cor-retraites.fr/sites/default/files/2025-03/Doc_15_B1_Bascule_Cnav.pdf
