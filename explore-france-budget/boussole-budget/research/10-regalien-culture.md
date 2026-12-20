# 10 — Régalien et culture : données, leviers chiffrés, paramètres (v1, 21 nov. 2026)

Périmètre : **défense** (COFOG 02), **ordre et sécurité publics** (COFOG 03 : police, gendarmerie, sécurité civile, justice, prisons), **loisirs, culture et culte** (COFOG 08 : culture, sport, audiovisuel public).
L'environnement (05) et le logement (06) sont traités par un autre fichier, mais leurs montants COFOG figurent ici pour pouvoir découper le bloc « 222 Md€ » de l'application.

Conventions de [01-background.md](./01-background.md) :
- **[officiel]** : Insee, loi votée, PLF, rapport parlementaire citant les documents budgétaires.
- **[estimation]** : chiffrage d'un tiers ou du Gouvernement, qui peut être contesté.
- **[calcul]** : calcul fait par nous à partir de chiffres sourcés.
- **[hypothèse]** : calibrage fait par nous pour le modèle.

Les montants sont en Md€ courants. Les crédits budgétaires sont des **CP hors contributions au CAS « Pensions »**, sauf mention contraire.

---

## 0. Où en sont les textes au 21 novembre 2026

### 0.1 PLF 2027 (projet de loi n° 3210)

| Étape | Date | Statut | Source |
|---|---|---|---|
| Assemblée nationale, 1re partie | 4 nov. 2026 | **Rejetée par 458 voix contre 0** (scrutin n° 9759). En application de l'art. 119 du Règlement, l'ensemble du projet est **considéré comme rejeté en première lecture**. Aucun crédit de mission n'a donc été voté en séance à l'AN ; seuls existent les avis et rapports de commission. [officiel] | [datan](https://datan.fr/votes/legislature-17/vote_9759), [TA 362](https://www.assemblee-nationale.fr/dyn/opendata/PRJLANR5L17BTA0362.html) |
| Sénat, discussion générale et 1re partie | 20 au 29 nov. 2026 | **En cours** | [calendrier Sénat](https://www.senat.fr/ordre-du-jour/files/Calendrier_budgetaire_2027.pdf) |
| Sénat, mission Sécurités (et CAS radars) | 2 ou 3 déc. 2026 | À venir | idem |
| Sénat, mission Justice (3 h) | 4 déc. 2026 | À venir | idem |
| Sénat, mission Défense (+ art. 79 et 80) | 6 ou 7 déc. 2026 (2 h 30) | À venir | idem |
| Sénat, missions Culture, puis Sport, jeunesse et vie associative | 7 déc. 2026 | À venir | idem |
| Sénat, mission Médias, livre et industries culturelles et compte « Avances à l'audiovisuel public » | 8 déc. 2026 | À venir. La commission des finances a proposé, le 27 oct., d'adopter les crédits **sans modification**. | [Essentiel MLIC](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_mission_MLIC_post_commission.pdf) |
| Sénat, vote sur l'ensemble | 9 déc. 2026 | À venir | calendrier Sénat |
| CMP, nouvelle lecture, 49.3 ou loi spéciale | Après le 9 déc. | Inconnu | — |

**Règle pour l'interface** : aucun crédit 2027 de ces missions n'est voté. Tous les montants « 2027 » sont des montants **PLF [projet]**.

Pour la mission Défense, la ministre des Armées a averti devant la commission du Sénat (27 oct. 2026) qu'une loi spéciale « suspendrait de très nombreux investissements jusqu'à l'été 2027 ». Le compte rendu a été vu via la recherche ; la page [vie-publique](https://www.vie-publique.fr/discours/305194-catherine-vautrin-alice-rufo-27102026-credits-des-armees-pour-2027) est inaccessible aux robots.

Précédent : le budget 2026 a été adopté en janvier 2026 via l'article 49.3 ([Légifiscal](https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html), rubrique « En lien », synthèse du 23/01/2026).

### 0.2 Cour des comptes, « Contribution au rétablissement des finances publiques » (9 nov. 2026)

Le rapport propose 18 mesures, pour un rendement de 32 à 38 Md€ dès 2027 ([Légifiscal](https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html) ; PDF Cour lu localement). Pour notre périmètre :

| Mesure Cour | Contenu | Économie 2027 | Année pleine | Tag |
|---|---|---|---|---|
| **n° 5 : culture et jeunesse** | Service civique ramené à 100 000 jeunes | 0,07 (67 M€) | 0,13 (126 M€) | [estimation Cour] |
| | Plafonnement des taxes affectées au CNC à 690 M€ (rendement prévu 2026 : 847 M€) | 0,16 (157 M€) | 0,16 | [estimation Cour] |
| | **Pass Culture sous condition de ressources** (bénéficiaires divisés par deux par génération ; nécessite de modifier le décret 2021-628) | 0,02 (18 M€) | 0,07 (65 M€ à 4 ans) | [estimation Cour] |
| | Total mesure 5 | **0,25** | **0,36** | |
| **n° 2 : gel d'un an des avancements** (toute la fonction publique, « GVT positif ») | Transversal, donc aussi militaires, policiers, gendarmes, magistrats et surveillants | 3,9 au total | 3,9 | [estimation Cour] |

- La Cour ne propose **aucune mesure spécifique à la défense, à la sécurité ou à la justice**.
- Elle note que les lois de programmation sectorielles (défense, intérieur, justice, recherche) expliquent une partie de la progression des dépenses de l'État.
- Elle rappelle que la **LOPMI et la LOPJ expirent en 2027**, et que la future loi de programmation des finances publiques (LPFP) doit « prévaloir » sur ces programmations et fixer des plafonds d'emplois par ministère.

Ventilation [calcul] de la mesure 2 au prorata des rémunérations COFOG 2024 (Insee IP 2093 : défense 22, ordre et sécurité 36, loisirs et culture 15, sur un total de 362 Md€) :
- défense ≈ 0,24 Md€ ;
- ordre et sécurité ≈ 0,39 Md€ ;
- loisirs et culture ≈ 0,16 Md€ (surtout les collectivités, donc hors État).

⚠ Cette mesure ne se cumule **pas** avec un levier « masse salariale publique » traité ailleurs.

---

# PARTIE 1 — DONNÉES

## 1.1 Découpage COFOG 2024 du bloc « 222 Md€ » [officiel]

Sources :
- [Insee Première 2093](https://www.insee.fr/fr/statistiques/8735252) (fig. 2a et 2b, xlsx) ;
- tableau [T_3301](https://www.insee.fr/fr/statistiques/fichier/8574707/T_3301.xlsx) des comptes nationaux 2024, base 2020, [page 8574707](https://www.insee.fr/fr/statistiques/8574707).

Ce sont des données **provisoires**. Elles seront révisées à l'automne 2026 ; les données COFOG 2025 paraîtront en décembre 2026.

La consigne parle de « six sous-fonctions », mais elle en énumère **cinq** : 02, 03, 05, 06 et 08. Ce sont bien les cinq qui composent le bloc.

| Fonction COFOG 2024 | Total (Md€) | APU centrales | APU locales | Rémunérations | Investissement | Fichier |
|---|---|---|---|---|---|---|
| **02 Défense** | **54,2** (1,9 % du PIB) | 54 | 0 | 22 | 11 | ce fichier |
| **03 Ordre et sécurité publics** | **52,1** | 42 | 10 | 36 | 4 | ce fichier |
| 05 Protection de l'environnement | 30,3 | 5 | 26 | 6 | 7 | autre agent |
| 06 Logement et équipements collectifs | 42,1 | 6 | 36 | 9 | 18 | autre agent |
| **08 Loisirs, culture et culte** | **43,1** | 13 | 30 | 15 | 10 | ce fichier |
| **Total du bloc** | **221,8** | 120 | 102 | 88 | 50 | |

**Contrôle** :
- 54,199 + 52,113 + 30,285 + 42,129 + 43,068 = **221,79 Md€**.
- Par différence avec le total APU, on obtient 1 671,8 − (181,1 + 166,1 + 261,2 + 149,1 + 693,0) ≈ 222. L'écart avec 222 vient des arrondis.
- Part de ce fichier : 02 + 03 + 08 = **149,4 Md€**. Part de l'autre agent : 05 + 06 = **72,4 Md€**.

### Détail au niveau 2 (Md€ 2024, T_3301) [officiel]

| Code | Libellé | 2022 | 2023 | 2024 |
|---|---|---|---|---|
| 02.1 | Défense militaire | 41,8 | 45,1 | **47,7** |
| 02.2 | Défense civile | 0,3 | 0,3 | 0,2 |
| 02.3 | Aide militaire à des pays étrangers | 1,9 | 1,9 | **2,0** |
| 02.4 | R-D défense | 1,5 | 1,6 | 1,7 |
| 02.5 | Défense n.c.a. | 2,2 | 2,3 | 2,6 |
| 03.1 | Services de police (police, gendarmerie, polices municipales) | 24,6 | 26,3 | **28,9** |
| 03.2 | Protection civile (SDIS, sécurité civile) | 7,1 | 7,5 | 7,9 |
| 03.3 | Tribunaux | 7,4 | 8,1 | **8,3** |
| 03.4 | Administration pénitentiaire | 4,7 | 4,9 | **5,1** |
| 03.6 | Ordre et sécurité n.c.a. | 1,7 | 1,9 | 1,9 |
| 08.1 | Services récréatifs et sportifs | — | — | **15,6** |
| 08.2 | Services culturels | — | — | **19,0** |
| 08.3 | Radiodiffusion, télévision, édition | — | — | **7,6** |
| 08.4 | Culte et autres services communautaires | — | — | 0,7 |
| 08.6 | Loisirs, culture, culte n.c.a. | — | — | 0,2 |

Pour le 08, seule l'année 2024 a été extraite (dernière colonne du tableau). Somme 08.x = 43,07 ✔.

Encadré défense de l'Insee :
- dépenses de défense 2024 : 54,2 Md€, dont 21,5 de rémunérations, 19,5 de consommations intermédiaires et 11,3 d'investissement ;
- hausse moyenne de +7,8 %/an entre 2021 et 2024 ;
- PIB 2024 : 2 919,9 Md€.

**Important** : l'Insee classe la gendarmerie en « services de police », alors que l'**OTAN l'inclut en partie dans la défense**, ainsi que les pensions militaires. Les objectifs « % du PIB » ne se comparent donc **pas** directement à COFOG 02.

### Pont missions budgétaires ↔ COFOG (règle pour l'application)

Un levier d'État (mission) ne doit **jamais** être appliqué en pourcentage d'un montant COFOG entier.

| Mission ou compte (État) | CP PLF 2027 | Fonction COFOG | Ce que la COFOG contient en plus |
|---|---|---|---|
| Défense (hors pensions) | 63,4 | 02 (54,2 en 2024) | Comptabilité en droits constatés : les livraisons d'équipement sont comptées à la livraison, pas au paiement ; cotisations retraite imputées. Une partie de la gendarmerie va en 03.1. |
| Sécurités (police, gendarmerie, sécurité routière, sécurité civile) | 26,6 (y c. CAS pensions) | 03.1 et 03.2 | Polices municipales et SDIS (≈ 10 Md€ d'APU locales). |
| Justice (hors pensions) | 10,96 | 03.3 et 03.4 | Juridictions administratives (programme 165), etc. |
| Culture (État) | ≈ 3,4 à 4,4 selon le périmètre | 08.2 | Collectivités (≈ 30 Md€ d'APU locales sur le 08). |
| Avances à l'audiovisuel public | 3,82 | 08.3 | Presse (≈ 0,36), CNC, etc. |
| Sport, jeunesse et vie associative (sport) | ≈ 1,45 (y c. taxes affectées) | 08.1 | Équipements sportifs communaux (l'essentiel). |

**Règle de modélisation [hypothèse]** : un levier chiffré en CP d'État modifie le montant COFOG correspondant de Δ, au premier ordre de 1 pour 1. Le décalage entre caisse et droits constatés pour les équipements militaires est ignoré en v1.

---

## 1.2 Défense

### Trajectoire de la mission « Défense » : LPM 2024-2030 initiale et actualisée [officiel]

Source : art. 4 de la loi n° 2023-703 du 1er août 2023, modifié par la **loi n° 2026-791 du 16 août 2026** actualisant la programmation militaire (JO du 18 août 2026). Texte définitif : [TA 325](https://www.assemblee-nationale.fr/dyn/opendata/PRJLANR5L17BTA0325.html) ; [Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFSCTA000054694833).

| CP mission Défense, hors pensions (Md€ courants) | 2024 | 2025 | 2026 | 2027 | 2028 | 2029 | 2030 | Total |
|---|---|---|---|---|---|---|---|---|
| LPM initiale (2023) | 47,2 | 50,5 | 53,7 | 56,9 | 60,4 | 63,9 | 67,4 | 400 |
| **LPM actualisée (loi du 16/08/2026), BASE** | 47,2 | 50,5 | **57,1** | **63,3** | **69,5** | **72,6** | **75,7** | **436** (435,7) |
| Variation annuelle | +3,3 | +3,3 | +6,7 | +6,2 | +6,2 | +3,1 | +3,1 | |
| Surplus par rapport à la LPM initiale (ligne de la loi) | 0 | 0 | +3,5 | +6,5 | +9,1 | +8,7 | +8,2 | +36 |
| *Version du projet de loi (version AN, dépassée)* | 47,2 | 50,5 | 57,1 | 63,3 | 68,3 | 72,8 | 76,3 | 436 |
| *Amendement de la commission défense du Sénat (+6,7/an, non retenu)* | 47,2 | 50,5 | 57,1 | 63,8 | 70,5 | 77,2 | 83,9 | 450 |

Repères sur cette trajectoire :
- **Pas de conflit** sur les années 2028 à 2030. La série 68,3 / 72,8 / 76,3 du [rapport du Sénat](https://www.senat.fr/rap/l25-666/l25-666-syn.pdf) correspond au projet de loi. Le texte promulgué retient **69,5 / 72,6 / 75,7**. Le rapport général du Sénat sur le PLF 2027 confirme « +12,4 Md€ entre 2027 et 2030 », soit 75,7 − 63,3.
- La ligne « surplus » de la loi se calcule à l'euro près. Les soustractions de lignes arrondies donnent 3,4 / 6,4 / 9,1 / 8,7 / 8,3.
- Besoins physico-financiers 2024-2030 : 413,3 Md€ en 2023, portés à **≈ 441,6 Md€** selon le Sénat. Le Sénat signale que seuls 5,9 Md€ des 13,3 Md€ de recettes extrabudgétaires attendues sont documentés.
- La mission Défense **n'est pas soumise à la mise en réserve** de crédits (LOLF, 4° bis de l'art. 51), selon la loi actualisée.
- Le report de charges doit être ramené à **13 % au plus des crédits hors titre 2 en 2030**.
- Le nouveau **service national** coûte 2,3 Md€ sur 2026-2030 et est inclus dans la trajectoire.

### Annonce présidentielle du 13 juillet 2025 [officiel]

Source : [Élysée](https://www.elysee.fr/emmanuel-macron/2025/07/13/discours-aux-armees-depuis-lhotel-de-brienne).
- +3,5 Md€ en 2026 et +3 Md€ en 2027 au-delà de la LPM, pour « 64 Md€ en 2027 », soit le double de 2017 (32,2 Md€).
- La loi du 16 août 2026 a traduit cette annonce : 57,1 en 2026 et 63,3 en 2027.

### PLF 2027, mission Défense [projet]

Source : [avis AN n° 3394 t. IV](https://www.assemblee-nationale.fr/dyn/docs/AVISANR5L17B3394-tIV.raw) ; Sénat, rapport général n° 156 t. I ([PDF](https://www.senat.fr/rap/l26-156-1/l26-156-11.pdf)).
- **63,4 Md€** hors pensions, soit **+6,5 Md€** par rapport à la LFI 2026 : +3,2 de marche LPM initiale et +3,3 de marche d'accélération.
- Programme 178 « Préparation et emploi des forces » : 17,8 Md€ (+10,6 %).
- En euros constants, +9,4 % selon le Sénat. La mission devrait dépasser « Enseignement scolaire » (65,5 Md€ hors pensions) **dès 2028**.
- ⚠ Écarts mineurs à signaler :
  - PLF 63,4 contre 63,3 dans la loi ;
  - LFI 2026 implicite (63,4 − 6,5 = 56,9) contre 57,1 dans le tableau de la loi.
  - Cause probable : périmètre ou arrondis. Non résolu.
- Surcoûts des opérations extérieures et intérieures (Opex et Missint) : moyenne de **1,6 Md€** constatée sur 2022-2024, provisionnés de façon insuffisante selon un amendement LFI (avis AN). [estimation]
- Effectifs : cible de **275 000 en 2030** dans la LPM, reprise par l'actualisation (avis AN).
- Mission « Monde combattant, mémoire et liens avec la Nation » (anciens combattants) : 1,6 Md€ (−7,4 %), hors périmètre COFOG 02 pour l'essentiel.

### Cibles en % du PIB [officiel]

| Repère | Valeur | Source |
|---|---|---|
| Effort de défense France 2025, au sens OTAN | **2,05 % du PIB** | Rapport annuel du secrétaire général de l'OTAN (26 mars 2026), via [NATO](https://www.nato.int/fr/news-and-events/articles/news/2026/03/26/nato-secretary-generals-annual-report-shows-significant-increase-in-defence-investment-from-europe-and-canada) et [vie-publique](https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-les-etapes-pour-le-porter-5-du-pib) |
| Moyenne OTAN 2025 | 2,76 % | idem |
| Sommet de La Haye (juin 2025) | **5 % en 2035**, dont ≥ 3,5 % de défense « cœur » et ≤ 1,5 % de dépenses liées (infrastructures, cyber, résilience) | OTAN |
| LPM actualisée (art. 2) | « de 2 % du PIB en 2025 à **2,5 % au minimum en 2030**, avec l'objectif d'atteindre **3,5 % à l'horizon 2035** » | TA 325 |
| Effort 2030 selon le Sénat | 2,5 % avec 76,3 Md€ ; 2,7 % avec 83,9 Md€ (amendement) | [Sénat](https://www.senat.fr/rap/l25-666/l25-666-syn.pdf) |

⚠ Les correspondances du Sénat (76,3 ↔ 2,5 % et 83,9 ↔ 2,7 %) impliquent un PIB 2030 peu plausible : environ 3 700 à 4 000 Md€ si on y ajoute le périmètre OTAN, ou 3 100 si on ne le fait pas. Elles montrent seulement que la conversion entre mission et % du PIB est **approximative**. Nous ne calibrons pas sur elles.

### Coût d'une cible en % du PIB : méthode du « coin » [calcul + hypothèse]

**Écart de périmètre** : l'effort au sens OTAN est plus large que la mission Défense hors pensions (pensions militaires, part de la gendarmerie, etc.). On note W ce « coin » :

- W = 0,0205 × PIB_2025 − CP_2025 = 0,0205 × 2 990 − 50,5 ≈ **10,8 Md€**, supposé constant en euros courants [hypothèse].
- PIB 2025 ≈ 2 990 Md€ [calcul : 1 714,2 / 0,573 ou 3 460 / 1,157].
- Trajectoire du PIB [hypothèse] :
  - croissance nominale de +2,4 % en 2026 (0,5 % réel + ≈ 1,9 %) et de +2,8 % en 2027 (1,0 % + 1,8 %, PLF) ;
  - puis +3,0 %/an ;
  - soit **3 062 / 3 147 / 3 242 / 3 339 / 3 439 Md€ pour 2026 à 2030**, et 3 987 en 2035.

**Vérification** : avec W = 10,8, la LPM actualisée donne un effort de **2,51 % du PIB en 2030**, cohérent avec le « 2,5 % au minimum » de la loi ✔. Les années intermédiaires donnent 2,22 % (2026), 2,35 % (2027), 2,48 % (2028) et 2,50 % (2029).

**Coût d'une cible x** par rapport à la LPM : coût_t = x × PIB_t − (CP_t^LPM + W).

| Scénario (montée linéaire à partir du niveau LPM 2027) | 2028 | 2029 | 2030 | Cumul 2027-2030 |
|---|---|---|---|---|
| **3,0 % du PIB en 2030** | +3,0 | +9,6 | **+16,7** | ≈ +29 |
| **3,5 % du PIB en 2030** | +8,4 | +20,7 | **+33,9** | ≈ +63 |
| 3,5 % en 2035 (cible officielle), par rapport au maintien de 2,51 % après 2030 | — | — | — | +39 Md€/an en 2035 |

Ordre de grandeur à retenir : **1 point de PIB ≈ 31 Md€ en 2027 et ≈ 34 Md€ en 2030** [calcul].

### Prêts européens SAFE [officiel]

- Le règlement SAFE (Conseil, 27 mai 2025) prévoit jusqu'à 150 Md€ de prêts garantis par le budget de l'UE.
- Allocation indicative pour la France : 16,22 Md€ (9 sept. 2025). Plan validé : 15,09 Md€ (25 mars 2026).
- **Accord de prêt signé le 17 juin 2026 : ≈ 15,1 Md€, dont 2,3 Md€ de préfinancement.** Il cofinance 29 projets d'armement en coopération et 6 projets de recherche et spatial.
- Sources : [lepetitjournal](https://lepetitjournal.com/expat-politique/actualites/defense-europeenne-la-france-signe-un-pret-de-151-milliards-deuros-safe-446718) ; rapport général du Sénat n° 156, qui note que « des remboursements devront être prévus ».
- **Nature** : c'est un **financement (dette)**, pas une économie. SAFE ne réduit ni la dépense ni le déficit maastrichtien. Il peut seulement abaisser légèrement le coût d'emprunt, si le taux UE est inférieur à celui de l'OAT [hypothèse non chiffrée].

---

## 1.3 Sécurités : police et gendarmerie

Source principale : Sénat, commission des finances, [note de présentation PLF 2027 Sécurités (PN-GN-SR-CAS)](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_securites_PN-GN-SR-CAS_PLF_2027__VF.pdf). [officiel / projet]

| Indicateur | Valeur |
|---|---|
| Mission Sécurités, PLF 2027 | **29,1 Md€ d'AE** (+9,8 %) ; **26,6 Md€ de CP** (+3,1 %, soit +791 M€ par rapport à la LFI 2026) |
| Hors CAS « Pensions » | CP +3,4 %, soit **+605 M€** (Sénat, rapport général : +607,0 M€, surtout des dépenses de personnel) |
| Répartition des CP 2027 | programme 176 Police : 53,1 % ; programme 152 Gendarmerie : 42,5 % ; programme 207 Sécurité routière : 0,3 % ; programme 161 Sécurité civile : 4,1 % |
| Programme 176 Police nationale | CP 13,84 en LFI 2026, **14,15 en PLF 2027**, dont titre 2 = 12,36 (y c. CAS) ; hors CAS : 9,92 (contre 9,82 prévu par la LOPMI) |
| Programme 152 Gendarmerie | CP 11,05 en LFI 2026, **11,31 en PLF 2027** (AE 12,45) ; hors CAS : 7,18 (contre 6,93 prévu par la LOPMI) |
| Programme 161 Sécurité civile | ≈ 2,1 d'AE et 1,1 de CP ([note du Sénat](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_PLF_2027_Securite_civile.pdf)) |
| Schéma d'emplois 2027 | **+970 ETP police** (700 en investigation, 300 contre l'immigration irrégulière, etc.) ; **+235 ETP gendarmerie** (25 nouvelles brigades) |
| LOPMI 2023-2027 (loi du 24 janv. 2023) | Budget du ministère hors CAS : de 20,78 Md€ (2022) à **25,35 Md€ (2027)** ; +15,3 Md€ cumulés. Les programmes 176 et 152 ont reçu **+2,97 Md€ de plus que la LOPMI** sur 2023-2027 (82,82 contre 79,85). |
| Emplois prévus par la LOPMI sur 2023-2027 | 3 872 (police) et 3 540 (gendarmerie). Réalisé ou prévu : +5 048 et +2 649. La gendarmerie est en retrait (gel en 2025 ; 2027 sous la cible). |

La LOPMI **expire en 2027**. Il n'existe pas encore de trajectoire au-delà de 2027 (Cour des comptes, 9/11/2026).

## 1.4 Justice

| Indicateur | Valeur | Source |
|---|---|---|
| Mission Justice, PLF 2027 | **10,964 Md€ hors CAS**, en plus de nouvelles taxes affectées (art. 27 du PLF) ; **+425,7 M€** ; création de **1 300 postes** | Sénat, rapport général n° 156 t. I [projet] |
| Plafond LOPJ 2027 (loi n° 2023-1059 du 20 nov. 2023, art. 1er) | **10,681 Md€** selon le rapport général du Sénat. ⚠ Un rapport AN cite **10,748** pour 2027 (10,681 serait la valeur 2025). **Conflit non résolu.** Dans les deux cas, le PLF 2027 dépasse la LOPJ. | Sénat RG ; [rapport AN PLF 2026](https://www.assemblee-nationale.fr/dyn/17/rapports/cion_fin/l17b1996-tiii-a29_rapport-fond.pdf) |
| PLF 2026 | 10,63 Md€ hors CAS, soit ≈ 60 M€ sous la LOPJ | rapport AN PLF 2026 |
| Objectifs LOPJ 2023-2027 | 10 000 ETP, dont **1 500 magistrats** et 1 800 greffiers | idem |
| Administration pénitentiaire 2027 | **+580 emplois** ; places modulaires portées de 800 à près de **2 000 par an** ; 2027 est la dernière année du protocole d'Incarville | G. Darmanin, AN, 19 oct. 2026 (via la recherche) |
| Plan immobilier pénitentiaire | **15 000 places nettes entre 2018 et 2027** (en retard) | Sénat, avis PLF 2026 |
| Détenus au 1er oct. 2026 | **90 937** (84 862 un an plus tôt, +7,2 %) pour **63 452 places opérationnelles**, soit une densité de **≈ 143 %** ; 7 608 matelas au sol (1er juin 2026) | [Club des juristes](https://www.leclubdesjuristes.com/?p=18197), [mesure mensuelle du ministère](https://www.justice.gouv.fr/sites/default/files/2026-11/mesure_mensuelle_01102026.pdf) |
| Coût moyen d'une journée de détention | **105 €** (Cour des comptes 2023) à **128 €** (ministère, 2025, ≈ 3,8 Md€/an). Ce sont des moyennes, pas un coût marginal. | QE AN, PPL 1409 (via [24matins](https://www.24matins.fr/combien-coute-un-detenu-par-jour-en-france-la-proposition-controversee-de-darmanin-1389528)) [estimation] |
| Coût de construction d'une place | 150 000 à 190 000 € (OIP 2020, cité dans un amendement) : **confiance faible** | [estimation] |

## 1.5 Culture, audiovisuel public, sport

| Indicateur | Valeur | Source |
|---|---|---|
| Budget du ministère de la Culture, PLF 2027 | **4,39 Md€ d'AE / 4,36 Md€ de CP**, « quasiment stable » | C. Pégard, 22 oct. 2026 (vie-publique, via la recherche) |
| Mission Culture (après transferts, hors personnel et CAS) | **3,44 Md€** (−2,9 %, −100 M€ par rapport à la LFI 2026 à 3,54) | [Artcena](https://www.artcena.fr/en/node/4699624) [estimation de presse spécialisée] |
| Écart entre 4,36 et 3,44 | Différence de périmètre : personnel, autres missions. Non réconcilié. | — |
| Mission Médias, livre et industries culturelles | 703,0 M€ (stable) ; presse (programme 180) 362,3 M€ de CP ; livre 328,7 M€ de CP | [Essentiel du Sénat](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_mission_MLIC_post_commission.pdf) |
| CNC | Taxes affectées 2027 : 836,4 M€ ; dépenses du fonds de soutien : 810,6 M€ ; prélèvement de 500 M€ par l'État en 2025 | idem ; Cour |
| Sport (périmètre du ministère) | **1,45 Md€ de CP**, taxes affectées comprises (−0,6 %) ; transfert du **Pass'Sport à la CNAF** (39,2 M€) | M. Ferrari, 20 oct. 2026 (via la recherche) |
| Service civique | 549 M€ en 2025 ; **494 M€ en 2026** (cible de 135 000 jeunes) | Cour des comptes, 9/11/2026 |

### Audiovisuel public [officiel]

Source : [note de présentation du Sénat MLIC-AAP 2027](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_MLIC_AAP_2027.pdf) et Essentiel.

| Société (M€) | LFI 2026 | PLF 2027 | Écart |
|---|---|---|---|
| France Télévisions | 2 425,58 | 2 378,65 | −46,93 (−1,93 %) |
| Radio France | 648,03 | 645,60 | −2,43 |
| ARTE France | 298,11 | 298,11 | 0 |
| France Médias Monde | 303,88 | 306,98 | +3,10 |
| INA | 103,46 | 102,92 | −0,54 |
| TV5 Monde | 84,24 | 84,24 | 0 |
| **Total « Avances à l'audiovisuel public »** | **3 863,31** | **3 816,51** | **−46,80 (−1,21 %)** |

- **Financement**. La contribution à l'audiovisuel public (redevance de **138 €/an** en métropole et 88 € en outre-mer en 2022) a été **supprimée** par la LFR du 16 août 2022 (loi n° 2022-1157). Elle a été remplacée par une **fraction de TVA d'un montant fixé chaque année en loi de finances** : 4,026 Md€ en LFI 2024 (art. 162) et 4,029 Md€ en PLF 2025, sur un périmètre un peu plus large.
- La **loi organique du 13 décembre 2024** a pérennisé ce mode de financement : un montant déterminé et non une fraction dynamique ([vie-publique](https://www.vie-publique.fr/loi/295883-reforme-financement-de-laudiovisuel-public-loi-organique)).
- **Conséquence pour le modèle** : une baisse de dotation ne rend **rien directement aux ménages**. Elle réduit la dépense de l'État, et la part de TVA affectée retourne au budget général.
- **Gouvernance (« holding » France Médias)** : la proposition de loi sénatoriale a été rejetée par l'AN en juin 2025, réadoptée par le Sénat en juillet 2025, et **attend toujours la 2e lecture à l'AN** (nov. 2026). Il n'y a pas de holding en 2025 ou 2026. Les contrats d'objectifs et de moyens 2026-2028 ne sont pas encore présentés.
- France Télévisions estime son effort nécessaire en 2027 à ≈ 90 M€ (recul de la publicité). Entre 2018 et 2027, France Télévisions a absorbé 81 % de l'effort, soit une baisse de 24 % en euros constants.

### Pass Culture [officiel / estimation Cour]

- Coût : **220 M€ en 2024, puis 188 M€ en 2025**. Coût « à terme » après réforme : **≈ 130 M€/an**. Le Sénat note que la consommation dépasse régulièrement les crédits votés.
- **Réforme de mars 2025** :
  - part individuelle des 15-17 ans (80 €) remplacée par **50 € à 17 ans seulement** ;
  - crédit à 18 ans ramené de **300 € à 150 €**, avec **+100 € pour les boursiers** ou assimilés ;
  - les élèves gardent la **part collective** (offre scolaire).
- Cour des comptes (bilan de déc. 2024) : effet surtout d'intensification de pratiques existantes, « sans diversification ni démocratisation notables ».
- Montant PLF 2027 de l'action Pass Culture : **non trouvé** (PAP 2027 non extrait).

---

# PARTIE 2 — LEVIERS ET CHIFFRAGES (deux sens)

Convention de signe : **économie > 0** et **coût < 0** pour le solde public, par rapport à la ligne de base (LPM actualisée, PLF 2027).

## 2.1 Défense (la pression va surtout à la hausse)

| Levier | Paramètre | Effet sur le solde (Md€) | Tag |
|---|---|---|---|
| **def_base** : suivre la LPM actualisée | — | 0 (BASE : 63,3 en 2027, puis 69,5 / 72,6 / 75,7) | [officiel] |
| **def_retour_LPM2023** : revenir à la trajectoire initiale | on/off | **+6,5** en 2027 (+3,5 en 2026, déjà dépensé) ; +9,1 en 2028 ; +8,7 en 2029 ; +8,2 en 2030 | [officiel, ligne de la loi] |
| **def_gel_2026** : geler à 57,1 | on/off | **+6,2** en 2027 ; +12,4 ; +15,5 ; +18,6 en 2030 | [calcul] |
| **def_ralentir_pct** : réduire la marche annuelle de s % | s ∈ [0 ; 100] % de la marche 2027 (6,2) | s × 6,2 en 2027 (s = 50 % donne +3,1) | [calcul] |
| **def_senat_67** : marche de +6,7/an (commission du Sénat) | on/off | −0,5 en 2027 ; −1,0 ; −4,6 ; **−8,2** en 2030 ; −14 cumulés | [officiel, amendement] |
| **def_cible_pib_2030** : atteindre x % du PIB (sens OTAN) en 2030, montée linéaire | x ∈ {2,5 (base) ; 3,0 ; 3,5} | 3,0 % : 0 / −3,0 / −9,6 / **−16,7** (2027 à 2030) ; 3,5 % : 0 / −8,4 / −20,7 / **−33,9** | [calcul + hypothèse PIB] |
| **def_cible_2035** : 3,5 % en 2035 | — | ≈ **−39 Md€/an en 2035** par rapport au maintien de 2,51 % | [calcul] |
| **def_opex_provision** : provisionner les surcoûts Opex et Missint (sincérité) | on/off | ≈ −1,0 (surcoût moyen de 1,6, moins la provision ; provision 2027 non trouvée) [hypothèse] | [estimation] |
| **safe** (pas un levier de solde) | 15,1 Md€ de prêts | 0 sur la dépense. Ajoute à la dette ≈ 15,1 sur 2026-2030 (dont 2,3 de préfinancement). Intérêts : taux UE en remplacement de l'OAT, quasi neutre. | [officiel] |

- **Qui supporte** : effet **diffus** (contribuable et dette). Une baisse touche la base industrielle et technologique de défense (BITD ; effet non chiffré ici) et les effectifs militaires.
- **Effets macro** : multiplicateur discuté. Le Sénat (rapport général) note un « certain effet multiplicateur » grâce à la base industrielle nationale, mais aussi des fuites par les importations. Non modélisé en v1.
- **Règle d'affichage** : une coupe de la défense est en contradiction avec une loi votée (LPM) et avec l'engagement OTAN de La Haye. L'interface doit l'indiquer, sans juger.

## 2.2 Sécurités (police, gendarmerie)

| Levier | Paramètre | Effet (Md€, 2027) | Tag |
|---|---|---|---|
| **sec_enveloppe** : évolution de la mission par rapport au PLF | Δ ∈ [−5 % ; +5 %] sur 26,6 (y c. CAS) | ±0,27 par point | [calcul] |
| **sec_emplois_zero** : schéma d'emplois nul en 2027 (annule +970 et +235) | on/off | ≈ +0,03 en 2027 (demi-année), ≈ +0,07 en année pleine | [calcul + hypothèse : 60 k€ chargés/ETP, non sourcé] |
| **sec_retour_lopmi** : ramener les programmes 176 et 152 hors CAS au niveau LOPMI 2027 (9,824 + 6,931 contre 9,924 + 7,176) | on/off | **+0,35** | [calcul, officiel] |
| **sec_lopmi2** : nouvelle loi de programmation 2028-2032 au même rythme (+≈ 0,6 Md€/an) | on/off | 0 en 2027 ; ≈ −0,6/an cumulatif à partir de 2028 | [hypothèse] |
| **fp_gel_avancement_regalien** (part régalienne de la mesure Cour n° 2) | on/off | +0,24 (défense) + 0,39 (ordre et sécurité), **non cumulable** avec le levier transversal | [calcul] |

Qui supporte : diffus (sécurité perçue). Pour les agents, le gel d'avancement touche le revenu (persona « agent public » éventuel, défini ailleurs).

## 2.3 Justice et prisons

| Levier | Paramètre | Effet (Md€) | Tag |
|---|---|---|---|
| **jus_enveloppe** | Δ ∈ [−5 % ; +5 %] sur 10,96 | ±0,11 par point | [calcul] |
| **jus_retour_lopj** : ramener au plafond LOPJ 2027 | 10,681 ou 10,748 | **+0,28** (si 10,681) ou **+0,22** (si 10,748) | [calcul, conflit de source] |
| **prison_places** : programme de places supplémentaires | n places ∈ [0 ; 15 000] | investissement ≈ −n × 0,17 M€, étalé sur 3 à 5 ans ; fonctionnement ≈ −n × 128 € × 365 par an une fois ouvertes | [estimation faible + calcul] |
| **prison_regulation** : régulation carcérale (aménagements de peine, réduction de la détention provisoire) | Δ détenus ∈ [0 ; −15 000] | Borne haute : +Δ × 105 à 128 € × 365. **10 000 détenus en moins ≈ +0,38 à +0,47 Md€/an.** Coût réel bien plus faible, car le coût marginal est inférieur au coût moyen (personnel fixe) et il faut financer le milieu ouvert. | [calcul, borne] |
| **jus_magistrats** : +1 000 magistrats au-delà de la LOPJ | on/off | ≈ −0,1/an [hypothèse : ≈ 100 k€ chargés/ETP, non sourcé] | [hypothèse] |

Qui supporte : diffus. Les détenus et les victimes ne sont pas modélisés comme des personas.

## 2.4 Culture, audiovisuel public, sport

| Levier | Paramètre | Effet (Md€, 2027) | Tag |
|---|---|---|---|
| **av_dotation** : variation de la dotation audiovisuelle | Δ ∈ [−30 % ; +10 %] sur 3,817 | ±0,038 par point. −10 % donne **+0,38**. | [calcul] |
| **av_privatisation_partielle** (ex. vente d'une chaîne) | — | **Non chiffré** : recette en capital (ne réduit pas le déficit maastrichtien) et perte de dotation à préciser | — |
| **av_redevance_retour** : rétablir une contribution forfaitaire | montant € par foyer | Recette ≈ montant × N_foyers. Avec 138 € et N ≈ 23 M de foyers redevables [hypothèse, non sourcé], ≈ +3,2. Effet sur le solde nul si la fraction de TVA est rendue à l'État en même temps. | [hypothèse] |
| **pass_culture_cond_ressources** (Cour) | on/off | **+0,018** en 2027 ; +0,065 à 4 ans | [estimation Cour] |
| **pass_culture_suppression** (part individuelle) | on/off | ≈ +0,13 à +0,19/an (coût 2025 de 188 M€, cible de 130 M€) ; moins en 2027 du fait des droits en cours | [calcul] |
| **pass_culture_restaurer_300** (sens inverse) | on/off | ≈ −0,1 (retour vers le coût de 2024 : 220 M€ contre 130 M€ à terme) | [calcul] |
| **cnc_plafond** (Cour) | plafond ∈ [690 ; 847] M€ | jusqu'à **+0,157** | [estimation Cour] |
| **service_civique_100k** (Cour ; mission Sport, jeunesse, hors COFOG 08 strict) | on/off | +0,067 en 2027 ; +0,126 en année pleine | [estimation Cour] |
| **culture_enveloppe** | Δ ∈ [−10 % ; +10 %] sur 4,36 | ±0,044 par point | [calcul] |
| **sport_enveloppe** | Δ ∈ [−10 % ; +10 %] sur 1,45 | ±0,015 par point | [calcul] |
| **presse_aides** | Δ % sur 0,362 (programme 180) | ±0,004 par point ; enquête de la Cour en cours | [calcul] |

### Règles persona

- **Audiovisuel** : **diffus**, sans facture directe depuis 2022. À titre pédagogique seulement, on peut afficher un « équivalent par ménage » = dotation / N_ménages. Avec 3,817 Md€ et N ≈ 30,6 M de ménages [hypothèse], cela donne **≈ 125 €/ménage/an**, contre 138 € de redevance en 2022.
- **Pass Culture** : persona *jeune*.
  - à 17 ans : 50 € ;
  - à 18 ans : 150 €, plus 100 € si boursier.
  - Sous condition de ressources : la Cour **ne fixe pas de seuil**. Il faut un paramètre `seuil_rfr_pass` [hypothèse] ; si le revenu fiscal de référence du foyer dépasse le seuil, alors Δ = −150 € (ou −50 € à 17 ans).
  - Suppression : Δ = −(crédit dû selon l'âge).
- **Défense, sécurité, justice, CNC, sport** : **diffus**.

---

## Paramètres prêts pour le modèle

```json
{
  "meta": { "version": "10-regalien-culture v1", "date": "2026-11-21", "unite": "Md€ courants", "signe": "economie>0" },
  "cofog_2024": {
    "02_defense": 54.199, "03_ordre_securite": 52.113, "05_environnement": 30.285,
    "06_logement_equipements": 42.129, "08_loisirs_culture_culte": 43.068, "total_bloc": 221.794,
    "detail": {
      "02.1": 47.702, "02.3": 2.007, "02.4": 1.682, "02.5": 2.580, "02.2": 0.229,
      "03.1_police": 28.896, "03.2_protection_civile": 7.937, "03.3_tribunaux": 8.295, "03.4_penitentiaire": 5.120, "03.6": 1.865,
      "08.1_sport": 15.569, "08.2_culture": 18.963, "08.3_audiovisuel_edition": 7.560, "08.4_culte": 0.744, "08.6": 0.232
    },
    "apul_part": { "02": 0, "03": 10, "08": 30 }
  },
  "pib": { "2025": 2990, "2026": 3062, "2027": 3147, "2028": 3242, "2029": 3339, "2030": 3439, "2035": 3987, "tag": "hypothese" },
  "defense": {
    "cp_lpm_actualisee": { "2024": 47.2, "2025": 50.5, "2026": 57.1, "2027": 63.3, "2028": 69.5, "2029": 72.6, "2030": 75.7 },
    "cp_lpm_2023": { "2026": 53.7, "2027": 56.9, "2028": 60.4, "2029": 63.9, "2030": 67.4 },
    "surplus_loi": { "2026": 3.5, "2027": 6.5, "2028": 9.1, "2029": 8.7, "2030": 8.2 },
    "plf_2027": 63.4,
    "coin_otan_W": 10.8,
    "effort_otan_2025_pct_pib": 2.05,
    "safe_pret": 15.1, "safe_prefinancement": 2.3
  },
  "securites": { "plf_2027_cp_yc_cas": 26.6, "plf_2027_ae": 29.1, "p176_cp": 14.145, "p152_cp": 11.3145,
                 "hors_cas_plf": { "p176": 9.924, "p152": 7.176 }, "hors_cas_lopmi_2027": { "p176": 9.824, "p152": 6.931 },
                 "etp_2027": { "police": 970, "gendarmerie": 235 } },
  "justice": { "plf_2027_hors_cas": 10.964, "lopj_2027": [10.681, 10.748], "detenus_2026_10": 90937, "places_2026_10": 63452,
               "cout_jour_detention_eur": [105, 128] },
  "culture": { "ministere_cp_2027": 4.36, "mission_culture_hors_t2": 3.44, "mlic": 0.703, "audiovisuel_plf_2027": 3.8165,
               "audiovisuel_lfi_2026": 3.8633, "sport_cp_2027": 1.45, "pass_culture_2025": 0.188, "pass_culture_cible": 0.13,
               "cnc_taxes_2027": 0.8364, "service_civique_2026": 0.494, "redevance_2022_eur": 138 }
}
```

### Leviers (id | plage | formule de rendement en Md€ | qui supporte | règle persona)

```
def_trajectoire | {lpm_base*, lpm_2023, gel_2026, senat_67, cible_pib} | Δ_t = CP_base_t − CP_scen_t
   lpm_2023 : surplus_loi_t (6.5 / 9.1 / 8.7 / 8.2 pour 2027 à 2030)
   gel_2026 : CP_base_t − 57.1
   senat_67 : −(0.5, 1.0, 4.6, 8.2)
   | diffus (contribuable et dette ; BITD et emploi industriel si baisse) | diffus
def_ralentir | s ∈ [0;1] | Δ_2027 = s × 6.2 ; Δ_t = s × (CP_base_t − 57.1) | diffus | diffus
def_cible_pib | x ∈ [2.5;3.5] %, horizon H ∈ {2030, 2035}, montée linéaire depuis 2027
   | Δ_t = −max(0, share_t × PIB_t − (CP_base_t + W)) avec share_t = s27 + (x − s27) × (t − 2027)/(H − 2027), s27 = 2.35 %
   | diffus | diffus
def_opex_sincerite | on/off | −1.0 [hypothèse] | diffus | diffus
safe_dette | info | dette += 15.1 (2026-2030) ; solde 0 | diffus | —
sec_enveloppe | δ ∈ [−5;+5] % | Δ = −δ × 26.6 | diffus | diffus
sec_retour_lopmi | on/off | +0.345 | agents et usagers (diffus) | diffus
sec_emplois_zero | on/off | +0.07 en année pleine [hypothèse 60 k€/ETP] | diffus | diffus
sec_lopmi2 | on/off | 0 en 2027 ; −0.6 × (t − 2027) à partir de 2028 [hypothèse] | diffus | diffus
jus_enveloppe | δ ∈ [−5;+5] % | Δ = −δ × 10.964 | diffus | diffus
jus_retour_lopj | {10.681, 10.748} | Δ = 10.964 − plafond | diffus | diffus
prison_places | n ∈ [0;15000] | invest = −n × 0.17e-3 sur 4 ans ; fonctionnement = −n × 128 × 365 / 1e9 par an après ouverture | diffus | diffus
prison_regulation | d ∈ [0;15000] détenus en moins | borne haute Δ = d × [105;128] × 365 / 1e9 ; central [hypothèse] = 0.4 × borne haute | diffus | diffus
fp_gel_avancement_regalien | on/off | +0.24 (défense) + 0.39 (ordre et sécurité) ; EXCLUSIF du levier transversal Cour n° 2 (3.9) | agents publics | agent public : perte d'un échelon (règle définie ailleurs)
av_dotation | δ ∈ [−30;+10] % | Δ = −δ × 3.8165 | diffus (salariés de l'audiovisuel, producteurs) | équivalent pédagogique par ménage = 3.8165e9 × (1 + δ) / N_menages [N = 30.6 M, hypothèse]
av_redevance_retour | montant ∈ [0;138] € | recette = montant × N_foyers [23 M, hypothèse] ; neutre si la fraction de TVA est rendue au budget général | ménages redevables | Δ€ = −montant si le foyer est redevable
pass_culture | {base*, cond_ressources, suppression, restaurer_300} | cond : +0.018 (2027), +0.065 (à 4 ans) ; supp : +0.13 à 0.19 ; restaurer : −0.09 | jeunes de 17-18 ans | 17 ans : 50 € ; 18 ans : 150 € (+100 si boursier) ; cond : 0 si RFR > seuil_rfr_pass [hypothèse] ; supp : 0
cnc_plafond | P ∈ [690;847] M€ | Δ = (847 − P) / 1000 | filière cinéma | diffus
service_civique | n ∈ [100k;150k] | Δ ≈ (135k − n) / 35k × 0.126 (année pleine) | jeunes volontaires | diffus
culture_enveloppe | δ ∈ [−10;+10] % | Δ = −δ × 4.36 | diffus (acteurs culturels) | diffus
sport_enveloppe | δ ∈ [−10;+10] % | Δ = −δ × 1.45 | diffus (clubs, fédérations) | diffus
```

### Contrôles de cohérence

1. 54,2 + 52,1 + 30,3 + 42,1 + 43,1 = 221,8 ≈ 222 ✔. La part de ce fichier (149,4) plus celle de l'autre agent (72,4) donne 221,8.
2. LPM : 47,2 + 50,5 + 57,1 + 63,3 + 69,5 + 72,6 + 75,7 = **435,9**, arrondi à 436. La loi indique 435,7 (calcul à l'euro près) ✔.
3. Coin OTAN : 2025 → 2,05 % ; 2030 → 2,51 % (la loi dit « 2,5 % au minimum ») ✔.
4. Audiovisuel : 2 378,65 + 645,60 + 298,11 + 306,98 + 102,92 + 84,24 = 3 816,50 ✔.
5. Sécurités : 14,145 (programme 176) + 11,315 (programme 152) = 25,46 ; avec 0,3 % (programme 207) et 4,1 % (programme 161) de 26,6, soit ≈ 1,17, on obtient 26,6 ✔.
6. Cour, mesure n° 5 : 0,07 + 0,16 + 0,02 = 0,25 ✔.

---

## Toujours incertain

1. **Issue du PLF 2027** : le Sénat vote le 9 déc., puis CMP. Un rejet, une loi spéciale ou un 49.3 restent possibles. En cas de loi spéciale, les investissements de défense seraient gelés jusqu'à l'été 2027 (ministre, 27/10/2026). Les amendements du Sénat sur ces missions ne sont pas encore connus.
2. **Défense 2027 : 63,4 (PLF) ou 63,3 (loi)**, et LFI 2026 implicite de 56,9 contre 57,1. Écarts de périmètre non résolus.
3. **Conversion entre mission et % du PIB** : le coin W de 10,8 Md€ est calibré sur une seule année (OTAN 2025) et supposé constant. Le PIB futur est une hypothèse. Les chiffres du Sénat (76,3 ↔ 2,5 %) ne se recoupent pas avec un PIB plausible.
4. **LOPJ 2027 : 10,681 ou 10,748 Md€** ; la LOPMI et la LOPJ s'arrêtent en 2027, et rien n'est voté pour 2028 et au-delà.
5. **Coûts unitaires non sourcés** (coût chargé d'un ETP de policier ou de magistrat, place de prison) : hypothèses ou estimations faibles.
6. **Pass Culture 2027** (montant du PAP non extrait) et **seuil de ressources** (non défini par la Cour).
7. **Mission Culture : 3,44 ou 4,36 Md€** selon le périmètre (presse spécialisée contre ministre) ; non réconcilié avec le PAP.
8. **COFOG 2025** publiée en déc. 2026 ; les données 2024 sont provisoires (révision semi-définitive à l'automne 2026).
9. **SAFE** : taux, calendrier de tirage et de remboursement, et traitement en comptabilité nationale (dépense comptée à la livraison) non précisés.
10. Nombre de foyers anciennement redevables (≈ 23 M) et de ménages (≈ 30,6 M) : **hypothèses non sourcées ici**.

## Sources principales

- Insee Première 2093 (5 févr. 2026) et xlsx : https://www.insee.fr/fr/statistiques/8735252
- Insee, comptes nationaux 2024, T_3301 (COFOG niveau 2) : https://www.insee.fr/fr/statistiques/8574707
- Loi n° 2026-791 du 16 août 2026 (actualisation de la LPM), texte adopté TA 325 : https://www.assemblee-nationale.fr/dyn/opendata/PRJLANR5L17BTA0325.html ; Légifrance : https://www.legifrance.gouv.fr/jorf/id/JORFSCTA000054694833
- Sénat, synthèse du rapport sur l'actualisation de la LPM : https://www.senat.fr/rap/l25-666/l25-666-syn.pdf
- AN, avis n° 3394 t. IV (Défense, PLF 2027) : https://www.assemblee-nationale.fr/dyn/docs/AVISANR5L17B3394-tIV.raw
- Sénat, rapport général PLF 2027 n° 156 t. I (19 nov. 2026) : https://www.senat.fr/rap/l26-156-1/l26-156-11.pdf
- Sénat, note de présentation Sécurités PLF 2027 : https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_securites_PN-GN-SR-CAS_PLF_2027__VF.pdf
- Sénat, note de présentation et Essentiel MLIC-AAP PLF 2027 : https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_MLIC_AAP_2027.pdf ; https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_mission_MLIC_post_commission.pdf
- Sénat, calendrier budgétaire 2027 : https://www.senat.fr/ordre-du-jour/files/Calendrier_budgetaire_2027.pdf
- AN, scrutin de la 1re partie (4 nov. 2026) : https://datan.fr/votes/legislature-17/vote_9759
- Cour des comptes, « Contribution au rétablissement des finances publiques » (9 nov. 2026), synthèse : https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html ; https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies
- Élysée, discours aux armées (13 juill. 2025) : https://www.elysee.fr/emmanuel-macron/2025/07/13/discours-aux-armees-depuis-lhotel-de-brienne
- SAFE : https://lepetitjournal.com/expat-politique/actualites/defense-europeenne-la-france-signe-un-pret-de-151-milliards-deuros-safe-446718 ; https://www.consilium.europa.eu/fr/policies/safe/
- OTAN, rapport annuel 2025 : https://www.nato.int/fr/news-and-events/articles/news/2026/03/26/nato-secretary-generals-annual-report-shows-significant-increase-in-defence-investment-from-europe-and-canada
- Financement de l'audiovisuel (loi organique 2024) : https://www.vie-publique.fr/loi/295883-reforme-financement-de-laudiovisuel-public-loi-organique
- Culture PLF 2027 (Artcena) : https://www.artcena.fr/en/node/4699624
- Prisons : https://www.leclubdesjuristes.com/?p=18197 ; https://www.justice.gouv.fr/sites/default/files/2026-11/mesure_mensuelle_01102026.pdf
- Justice, PLF 2026 (trajectoire LOPJ) : https://www.assemblee-nationale.fr/dyn/17/rapports/cion_fin/l17b1996-tiii-a29_rapport-fond.pdf
