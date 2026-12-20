# 09 — Affaires économiques, logement, environnement : données, leviers et règles individuelles (v1, 21 nov. 2026)

Périmètre : bloc **« Affaires économiques »** de l'app (COFOG 04, 166 Md€ en 2024) et, dans le bloc
**« Défense, sécurité, culture, environnement, logement »** (222 Md€), seulement les parts **environnement (COFOG 05)**
et **logement et équipements collectifs (COFOG 06)**. Défense, ordre public, justice et culture sont traités ailleurs.

Conventions (voir `01-background.md`) : **[officiel]** = Insee, Eurostat, PLF, CRE, Cour des comptes, documents parlementaires ;
**[estimation]** = chiffrage d'un tiers ou du gouvernement, contestable ; **[calcul]** = calcul fait par nous à partir de
chiffres sourcés ; **[hypothèse]** = calibrage à remplacer dès qu'une source existe. Montants en Md€ courants sauf mention.
Les conflits entre sources sont **signalés**, pas tranchés en silence.

Trois règles de modélisation, valables pour tout le fichier :

1. **Dépense ou recette ?** Les dépenses fiscales (gazole non routier agricole, TVA à 10 % sur les travaux, PTZ, crédit
   d'impôt…) et les taxes (accise, TEITLD) ne sont **pas** des dépenses COFOG. Un levier sur elles agit sur les **recettes**.
   On ne le retranche jamais des blocs 166 ou 72,4 Md€.
2. **Hors budget = 0 € sur le déficit.** Les aides financées par les certificats d'économies d'énergie (CEE) ne passent pas
   par le budget : leasing social, « coup de pouce » véhicules électriques, pompes à chaleur à partir de 2027, part CEE
   de MaPrimeRénov'. Les couper ne réduit **pas** le déficit. Le coût est porté par les **factures d'énergie** de tous les ménages.
3. **Crédits de paiement (CP), pas autorisations d'engagement (AE).** Une coupe d'AE (engagements nouveaux) ne réduit
   le déficit de l'année qu'à hauteur des CP qui auraient été décaissés cette année-là. Pour les aides pluriannuelles
   (apprentissage, MaPrimeRénov', Fonds vert, France 2030), le rendement 2027 est donc **bien inférieur** au rendement en
   année pleine.

---

## 0. Où en sont les textes au 21 novembre 2026 (indispensable pour l'interface)

### 0.1 PLF 2027 : calendrier

| Étape | Date | Résultat | Source |
|---|---|---|---|
| Dépôt (AN n° 3210) | 1/10/2026 | Effort annoncé 54 Md€ ; dépenses État + opérateurs 708,4 Md€ | [PLF 2027](https://www.assemblee-nationale.fr/dyn/opendata/PRJLANR5L17B3210.html) ; plafonds juillet 2026 [officiel] |
| AN, 1re partie (recettes) | 4/11/2026 | **Rejetée à l'unanimité** (458 voix contre, 0 pour). Le texte est considéré comme rejeté : les députés **n'examinent pas** la 2e partie (dépenses). Selon le ministre Amiel, la 1re partie adoptée en l'état aurait donné un déficit budgétaire de 177,1 Md€ | [LCP](https://lcp.fr/actualites/budget-2027-l-assemblee-rejette-a-l-unanimite-la-partie-recettes-le-projet-de-loi-de) ; [Toutsurmesfinances](https://www.toutsurmesfinances.com/actualites/?p=2840) |
| Transmission au Sénat | 19/11/2026 | Le Sénat examine le **texte initial du Gouvernement** (n° 155) | [Sénat, dossier législatif](https://www.senat.fr/dossierleg/pjlf2027.html) ; [texte déposé](https://www.senat.fr/leg/pjl26-155.html) |
| Sénat, 1re partie | 23 → 28-29/11/2026 (prévu) | Puis les missions de dépenses (début décembre) | [Programme de travail commission des finances](https://www.senat.fr/fileadmin/cru-1794475262/Commissions/Finances/programme_de_travail.pdf) |
| Délai de 70 jours (art. 47 C.) | **17/12/2026** à minuit | Au-delà, le Gouvernement peut mettre en vigueur le PLF par **ordonnance** (jamais fait sous la Ve République). Autres voies : 49.3 en nouvelle lecture, loi spéciale | [Public Sénat, 3/11](https://www.publicsenat.fr/actualites/politique/budget-2027-calendrier-49-3-ordonnancesquelles-sont-les-echeances-a-venir-et-les-scenarios-possibles) |
| PLFSS 2027 (pour mémoire) | CMP 26/11/2026 | Voir `05-sante-leviers.md` §0.1 | — |

**Pour l'interface** : **aucune** mesure du PLF 2027 n'est votée. Les mesures ci-dessous sont **[projet]**. Si le Gouvernement
recourt aux ordonnances ou au 49.3, c'est en principe le **texte initial** qui servira de base (Public Sénat).

### 0.2 Déjà en vigueur hors vote (à traiter comme *ligne de base*)

| Mesure | Texte | Effet | Source |
|---|---|---|---|
| Barème de l'aide à l'embauche d'apprentis (contrats depuis le 7/3/2026) : < 250 salariés : **4 500 €** jusqu'à bac + 2, **2 000 €** à partir de bac + 3 ; ≥ 250 salariés : **2 000 €** infra-bac, **1 500 €** bac à bac + 2, **750 €** à partir de bac + 3 ; 1re année seulement ; apprenti handicapé jusqu'à 6 000 € | Décret n° 2026-168 du 6/3/2026 | CP −1 063 M€ (−31 %) en LFI 2026, avec l'effet en année pleine du barème 2025 | [Sénat, NP PLF 2027 Travail et emploi](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_PLF_2027_Travail_et_emploi.pdf), p. 42-43 [officiel] |
| Leasing social 2026 (guichet ouvert le 16/7/2026), financé par les CEE | Hors budget | ≥ 50 000 ménages ; enveloppe 401 M€ (relais presse, page officielle non lue) | [Service-public F39711](https://www.service-public.gouv.fr/particuliers/vosdroits/F39711) [officiel] ; [info.gouv](https://www.info.gouv.fr/actualite/leasing-social-le-guichet-ouvre-le-16-juillet-2026) (non lu, 403) |
| « Coup de pouce véhicules particuliers électriques » (CEE) : remplace le bonus écologique depuis le 1/7/2025 | Hors budget | Montant fixé par le marché des CEE, non réglementé | [Service-public F34014](https://www.service-public.gouv.fr/particuliers/vosdroits/F34014) (vérifié le 20/11/2026) [officiel] |
| Taux de DMTO porté jusqu'à 5 % (actes du 1/4/2025 au 31/3/2028) | LF 2025 | 80 départements (83 %) l'appliquent | [DGCL, note REI 2025](https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/Taux%20de%20fiscalit%C3%A9%20directe%20locale%20vot%C3%A9s%20par%20les%20collectivit%C3%A9s/2025/Note%20REI%202025_synth%C3%A8se.pdf) [officiel] |
| Trajectoire de hausse de l'accise sur le GNR agricole **annulée** : tarif figé à 3,86 €/MWh | Art. 72 LF 2025 | La hausse de 2,85 €/MWh par an jusqu'en 2030 (LF 2024) ne s'applique pas | [Guide 2026 fiscalité des énergies](https://www.ecologie.gouv.fr/sites/default/files/documents/Guide%202026%20sur%20fiscalit%C3%A9%20des%20%C3%A9nergies.pdf), p. ~38 [officiel] |

---

# PARTIE 1 — DONNÉES

## 1. Cadrage COFOG : ce que couvrent les blocs de l'app

Source principale : Eurostat, table `gov_10a_exp` (APU = S13, dépense totale TE, M€), extraite le 21/11/2026 via l'API :
`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_exp?geo=FR&time=2024&unit=MIO_EUR&sector=S13&na_item=TE&cofog99=GF04…`
Le total GF04 2024 (166,07 Md€) recoupe exactement le chiffre Insee de l'app ([Insee Première 2093](https://www.insee.fr/fr/statistiques/8735252)). [officiel]

### 1.1 Affaires économiques (COFOG 04) — 166,1 Md€ en 2024

| Code | Sous-fonction | 2023 | 2024 | Part 2024 |
|---|---|---|---|---|
| 04.01 | Affaires économiques, commerciales et du travail (aides à l'emploi et à l'embauche, apprentissage, aides générales aux entreprises) | 44,0 | **45,3** | 27 % |
| 04.02 | Agriculture, sylviculture, pêche | 6,8 | **6,2** | 4 % |
| 04.03 | Combustibles et énergie (dont soutien aux ENR et boucliers) | 27,1 | **15,5** | 9 % |
| 04.04 | Industries extractives, manufacturières, construction | 2,7 | **1,6** | 1 % |
| 04.05 | Transports (ferroviaire, routes, transports collectifs) | 61,7 | **60,7** | 37 % |
| 04.06 | Communications | 1,6 | **1,6** | 1 % |
| 04.07 | Autres branches | 10,6 | **11,2** | 7 % |
| 04.08 | R&D affaires économiques (dont une partie de France 2030) | 20,6 | **21,4** | 13 % |
| 04.09 | Non classé ailleurs | 2,6 | **2,6** | 2 % |
| **04** | **Total** | **177,6** | **166,1** | 100 % |

Lecture [calcul] : la baisse de −11,5 Md€ entre 2023 et 2024 vient presque entièrement de l'**énergie** (−11,6 Md€),
avec la fin des boucliers tarifaires.

Par nature de dépense (2024, M€) [officiel, même table] :

| | Subventions (D3) | Transferts en capital (D9) | Investissement (P51G) | Rémunérations (D1) | Consommations intermédiaires (P2) | Total |
|---|---|---|---|---|---|---|
| 04 total | 51 108 | 26 475 | 32 083 | 20 341 | 27 286 | 166 073 |
| 04.01 travail / général | 19 951 | 15 556 | 755 | 3 752 | 2 840 | 45 257 |
| 04.03 énergie | 10 532 | 986 | 1 851 | 476 | 1 415 | 15 461 |
| 04.05 transports | 13 636 | 5 381 | 16 668 | 8 064 | 14 784 | 60 689 |

Lecture : les leviers « subventions » portent sur ≈ 51 Md€ de subventions et ≈ 26 Md€ de transferts en capital. Les
transports sont surtout de l'**investissement** (16,7 Md€) et du fonctionnement de réseaux.

### 1.2 Environnement (COFOG 05) et logement / équipements collectifs (COFOG 06)

| Code | Sous-fonction | 2023 | 2024 |
|---|---|---|---|
| 05.01 | Gestion des déchets | 15,1 | **15,9** |
| 05.02 | Eaux usées | 5,1 | **5,2** |
| 05.03 | Lutte contre la pollution | 4,0 | **4,3** |
| 05.04 | Biodiversité et paysages | 2,0 | **1,7** |
| 05.05 | R&D environnement | 1,3 | **1,8** |
| 05.06 | Non classé ailleurs | 1,5 | **1,5** |
| **05** | **Environnement** | **28,9** | **30,3** |
| 06.01 | Logement (aides à la construction, aides à la pierre) | 8,5 | **8,4** |
| 06.02 | Aménagement / développement collectif (surtout urbanisme local) | 21,2 | **27,2** |
| 06.03 | Alimentation en eau | 3,0 | **2,8** |
| 06.04 | Éclairage public | 1,8 | **1,8** |
| 06.06 | Non classé ailleurs | 1,1 | **1,8** |
| **06** | **Logement et équipements collectifs** | **35,6** | **42,1** |
| *10.6* | *Logement : aides personnelles (APL…) — **bloc protection sociale, pas ici*** | *20,5* | *21,1* |

Source : Eurostat `gov_10a_exp`, extrait le 21/11/2026 [officiel].

**Partage du bloc 222 Md€** [calcul] : environnement 30,3 + logement/équipements 42,1 = **72,4 Md€** pour ce fichier.
Il reste **≈ 149,6 Md€** pour défense, ordre public et sécurité, culture (et loisirs, cultes), qui relèvent de l'autre fichier.
**Vérification Eurostat (même extraction)** : GF02 défense 54,2 + GF03 ordre public 52,1 + GF08 loisirs/culture/cultes 43,1
= 149,4 Md€ ; avec 30,3 + 42,1, le total fait **221,8 ≈ 222 Md€**. La composition du bloc Insee est donc confirmée [officiel / calcul].
Total des dépenses APU 2024 (Eurostat) : 1 671,8 Md€.

Points d'attention :
- Dans COFOG 06, **seul 06.01 (8,4 Md€) est de l'aide au logement** au sens courant. Le 06.02 (27,2 Md€) est principalement
  de l'aménagement et de l'investissement local (voirie urbaine, ZAC…).
- Plus de la moitié de l'environnement est la **gestion des déchets** (15,9 Md€), financée surtout par les collectivités
  et la TEOM/REOM. Ce n'est pas un poste de l'État.
- Investissement (P51G) 2024 : environnement 6,9 Md€ ; logement/équipements 17,3 Md€ [officiel].

## 2. Affaires économiques : postes détaillés

### 2.1 Apprentissage et aides à l'embauche

Source principale : Sénat, commission des finances, **note de présentation PLF 2027 « Travail et emploi »** (nov. 2026)
[lien](https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_PLF_2027_Travail_et_emploi.pdf) [officiel].

| Poste (M€) | LFI 2026 AE | LFI 2026 CP | PLF 2027 AE | PLF 2027 CP | Évol. CP |
|---|---|---|---|---|---|
| Aide exceptionnelle à l'embauche d'apprentis | 2 255 | **2 464** | 2 394 | **2 003** | −18,7 % |
| Dotation à France compétences | 516 | 516 | 0 | 0 | −100 % |
| Exonération de cotisations sociales des apprentis (compensée par la mission) | 1 360 | 1 360 | 1 229 | **1 229** | −9,6 % |
| Exonération d'IR du salaire des apprentis (dépense fiscale, recette) | — | 702 | — | **717** | +2,1 % |
| **Total « alternance » mission** | 4 833 | 4 340 | 4 340 | **3 232** | −25,5 % |

- Historique de l'aide à l'embauche : LFI 2024 **3 906 M€ AE / 3 394 M€ CP** (+67 % sur la LFI 2023)
  ([Sénat, rapport PLF 2024](https://www.senat.fr/rap/l23-128-332/l23-128-33211.html)) [officiel]. 2025 : barème 6 000 → 5 000 € (< 250 sal.)
  et 6 000 → 2 000 € (≥ 250 sal.) par le décret 2025-174 ; **AE −663 M€ (−17 %) mais CP −65 M€ seulement (−1,8 %)** la
  1re année. 2026 : AE −969 M€, CP −1 063 M€ (−31 %) [officiel, NP Sénat]. CP LFI 2025 ≈ 2 464 + 1 063 = **3,53 Md€** [calcul].
- **Effet de retard** : les contrats durent 13 mois en moyenne, donc l'essentiel de la dépense d'une génération tombe en N+1
  et N+2 (B. Coquet, cité par le Sénat). La baisse 2027 est un effet en année pleine des coupes passées, **pas** un nouvel
  effort : le Gouvernement **stabilise** le barème en 2027 [projet].
- **Coût global de l'apprentissage** (au sens large, allègements généraux compris) : **24,1 Md€ en 2024**, 22,2 Md€ en 2025,
  **20,5 Md€ en 2026** (OFCE PB n° 157, mai 2026, cité par le Sénat) [estimation].
- Entrées : −5 % de contrats en 2025 ; 137 000 contrats entre janvier et fin juillet 2026 (−4,3 % sur un an). L'OFCE prévoit
  **−60 000 apprentis** entre fin 2025 et fin 2027 [estimation].
- Coûts pédagogiques (France compétences / Opco) : trois baisses des niveaux de prise en charge (≈ 1 Md€ cumulé) ; reste à
  charge employeur pour les niveaux bac + 3 et plus (art. 192 LF 2025) : −375 M€ de CP en 2025 [officiel].
- Mission « Travail et emploi » : **−2 Md€ de CP** dans le PLF 2027 (la plus forte baisse de toutes les missions ;
  −2,8 Md€ selon les plafonds de juillet), dont 1,5 Md€ d'effets en année pleine des économies passées [officiel].
- Autres aides à l'emploi (CP PLF 2027) : subvention France Travail 952 M€ (−18,1 %) ; IAE 1 317 M€ ; CEJ 708 M€ ;
  contrats aidés (PEC) 31 M€ ; activité partielle 152 M€ (−30,9 %) [officiel].

### 2.2 Énergie : soutien aux ENR (charges de service public de l'énergie, CSPE)

Source : CRE, [délibération n° 2026-149 du 15/7/2026](https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-149_CSPE_2026-2027.pdf)
et [communiqué du 20/7/2026](https://www.cre.fr/fileadmin/Documents/Communiques_de_presse/2026/260720_CP_CSPE.pdf) [officiel].

| Charges (M€) | Constatées 2024 | Constatées 2025 | Prévision 2026 (màj) | Prévision 2027 |
|---|---|---|---|---|
| Éolien terrestre | −68,9 | 901,5 | 1 157,1 | 1 404,6 |
| Éolien en mer | 227,7 | 655,8 | 965,6 | 1 306,7 |
| Photovoltaïque | 2 408,5 | 3 755,7 | 4 125,5 | **4 579,2** |
| Bio-énergies | 394,0 | 739,0 | 827,3 | 855,1 |
| Autres | −61,0 | 129,1 | 211,0 | 232,9 |
| **Sous-total ENR électriques métropole** | 2 900,3 | 6 181,0 | 7 286,6 | **8 378,5** |
| Biométhane injecté | 1 029,3 | 1 151,4 | 1 109,8 | 1 373,3 |
| Zones non interconnectées (ZNI) | 2 470,2 | 3 177,3 | 3 268,9 | 3 512,5 |
| Cogénération et autres thermiques | 354,9 | 684,7 | 653,1 | 600,7 |
| Effacement, dispositifs sociaux, frais | 319,6 | 269,0 | 314,4 | 263,1 |
| **Total « au titre de l'année »** | 7 223,5 | 11 463,3 | **12 632,8** | **14 128,2** |

- **Charges à compenser** (intègrent les régularisations des années passées) : **12,3 Md€ en 2026**, dont 9,06 Md€ par le
  budget de l'État et 3,25 Md€ (ZNI) par une part de l'accise ; **14,2 Md€ en 2027**, dont **10,67 Md€ par le budget de l'État**
  et 3,56 Md€ (ZNI) par l'accise [officiel].
  ⚠ Ne pas confondre « charges au titre de 2026 » (12,63) et « charges à compenser en 2026 » (12,3).
- Volumes soutenus : 89 TWh en 2026, **98 TWh en 2027** ; surcoût unitaire stabilisé **≈ 90 €/MWh** [officiel]. La hausse
  2026-2027 est un **effet volume** (+0,9 Md€) de la programmation pluriannuelle de l'énergie (PPE3 2026-2035).
- ⚠ **Conflit** : le PLF 2027 inscrit **9,5 Md€ de CP** sur le programme 345 « Service public de l'énergie »
  ([AN, rapport d'information n° 3278](https://www.assemblee-nationale.fr/dyn/docs/RINFANR5L17B3278.pdf), oct. 2026), contre 10,67 Md€
  de charges État évaluées par la CRE. Écart possible : hypothèse de prix de marché différente ou décalage de compensation. Non résolu.
- **Article 82 PLF 2027** [projet] (mission Tuot-Lévy, avril 2026) : six mesures, **≈ 120 M€ d'économies en 2027**, dont
  100 M€ grâce à la modulation pendant les prix négatifs (513 h de prix négatifs en 2025). Résiliation anticipée des
  contrats photovoltaïques S06-S10 de plus de 250 kWc (270-600 €/MWh, ≈ 2 Md€/an sur le programme 345) : 13 M€ en 2027,
  **500 M€ en 2030**, 1 à 1,5 Md€ cumulés. S'y ajoute la baisse des tarifs S21 (98-130 €/MWh, contre 88 € à l'appel d'offres 2025).
- Chèque énergie : **700 M€** dans le PLF 2027 (+7 %) pour 5,1 M de ménages (art. 81 : meilleure détection, +100 000
  bénéficiaires pour 12,2 M€/an) [projet] (AN n° 3278).

### 2.3 Transports

- COFOG 04.05 : **60,7 Md€** (2024) [officiel].
- Mission « Écologie, développement et mobilité durables » : budget général 22,14 → **22,47 Md€** ; taxes affectées
  plafonnées 6,59 → 6,71 Md€ ; total **29,2 Md€ (+1,6 %)** [projet] (AN n° 3278). Budget du ministère de la Transition
  écologique : **11,4 Md€** (M. Barbut, 1/10/2026 ; [Moneyvox/AFP](https://www.moneyvox.fr/votre-argent/actualites/110636/budget-2027-les-moyens-de-ecologie-dans-ensemble-preserves-en-attendant-le-plan-adaptation)).
- **TEITLD** (taxe sur les grandes infrastructures de transport, surtout les autoroutes) : rendement ≈ 600 M€/an.
  L'**art. 22 PLF 2027** module le taux jusqu'à 12,2 % au-delà de 30 % de rentabilité : **+800 M€** (produit total 1 443 M€),
  payés à 87 % par les sociétés d'autoroutes. Le plafond affecté à l'AFIT France reste à 550 M€ : l'excédent (893 M€ en 2027)
  va au budget général, puis à un fonds « Ambition France Transports » en 2028-2029 [projet] (AN n° 3278). C'est une **recette**.
- Accise sur les produits pétroliers affectée à l'AFIT France : 1,9 (2023), 1,7 (2024), 1,2 Md€ (2025 prév.) [officiel, Guide 2026].
- **Île-de-France Mobilités** : versement mobilité **6 636 M€** prévus en 2026 (1re recette, payée par les employeurs) ;
  contribution de la Région **823 M€** en 2026 (+30 M€) ; suppression au 1/1/2026 de la majoration d'accise affectée à IDFM
  (LF 2025) ([IDFM, DM1 BP 2026](https://www.iledefrance-mobilites.fr/medias/portail-idfm/B4hwJ31SzM3I6YGO_DM1BP2026rapport.pdf) ;
  [Région IdF](https://www.iledefrance.fr/toutes-les-actualites/projet-de-budget-2026-de-la-region-ile-de-france-ambition-inclusion-et-protection)) [officiel, non relu en détail].
  Selon la Région, l'État retient en 2027 plus de 90 M€ de recettes d'IDFM (point de vue régional).
- **TER** : les régions contribuent ≈ **5,5 Md€** (2023, Vie publique / Statista) ; contributions d'exploitation régionales
  ≈ 7,2 Md€ en 2024 IDFM comprise (iFRAP) ; redevances d'infrastructure TER 2024 : État 1,8 Md€, régions 1,0 Md€ (iFRAP) [estimation].
  Ces sommes sont surtout de la dépense **régionale** (APUL), dans 04.05.

### 2.4 Agriculture

- COFOG 04.02 : **6,2 Md€** (2024) [officiel]. ⚠ En comptabilité nationale, les aides PAC financées par l'UE ne sont
  normalement pas des dépenses des APU françaises (à vérifier dans la méthodologie Eurostat).
- **Cour des comptes, note du 16/11/2026** : **25,6 Md€** de soutiens à l'agriculture en 2025 = PAC 9,4 + allègements sociaux
  et fiscaux nationaux 8,6 + crédits budgétaires de l'État 7,2 + régions 0,4 ([Economie Matin, relais](https://www.economiematin.fr/?p=242260)) [estimation, note non lue].
  Part nationale ≈ 16,2 Md€ [calcul]. ⚠ Le Sénat chiffre à **23 Md€** les concours publics 2025 (dont 9,4 PAC) : périmètre différent.
- **Gazole non routier (GNR) agricole**, dépense fiscale (**recette**) : **1 754 M€ (2024), 2 147 M€ (2025), 1 693 M€ (2026)**,
  9e niche la plus coûteuse ([Cour des comptes, note niches du 9/11/2026, via Legifiscal](https://www.legifiscal.fr/actualites-fiscales/4730-niches-fiscales-1056-md-2025-cour-comptes-conseille-plafonner-cout-evaluer.html)) [officiel].
  Tarif réduit figé à **3,86 €/MWh** (trajectoire de hausse jusqu'à 23,81 €/MWh en 2030 annulée par la LF 2025) [officiel, Guide 2026].
- PLF 2027 : la mission devient « Agriculture et alimentation » ; le programme 386 « Forêt » passe dans la mission Écologie
  [projet] (plafonds juillet 2026).

### 2.5 Industrie, France 2030, Bpifrance

- **France 2030** (Cour des comptes, [rapport du 28/10/2026](https://www.artcena.fr/sites/default/files/medias/20261028-France%202030.pdf), miroir du PDF ccomptes.fr) [officiel] :
  enveloppe **54 Md€** (dont 20 Md€ du PIA 4) : 44 Md€ de soutien dirigé, 10 Md€ de soutien structurel. AE ouvertes 50,8 Md€
  fin 2025. Fin 2025 : **48,9 Md€ d'AE consommées, 22,0 Md€ couverts par des CP, 13,3 Md€ décaissés** par les opérateurs.
  Environ 33 Md€ sont contractualisés. Moins de 10 % des projets (642) étaient terminés fin 2025.
  CP versés / décaissements : 2023 5,62 / 2,89 ; 2024 6,02 / 5,43 ; **2025 2,56 / 4,77**. Trésorerie des opérateurs : 5,82 Md€
  (fin 2024) puis **4,15 Md€** (fin 2025).
  ⚠ **Conflit** : le SGPI (Q1 2026) annonce 42 Md€ engagés et **18,1 Md€ décaissés**, contre 13,3 Md€ pour la Cour fin 2025.
  Date et périmètre diffèrent.
  CP restant à couvrir sur les AE consommées ≈ 48,9 − 22,0 = **26,9 Md€** [calcul].
- Plafond de la mission « Investir pour la France de 2030 » : **4,0 Md€ en 2027**, contre 4,4 Md€ en LFI 2026, celle-ci ayant
  déjà réduit les CP de 1,1 Md€ [estimation : chiffre relayé par la recherche, attribué au document « plafonds » de juillet 2026,
  ligne non retrouvée dans notre copie].
- **Bpifrance** : 41 Md€ dans le total « 211 Md€ » du Sénat. Ce sont des **flux de financement** (prêts, garanties,
  participations), **pas un coût budgétaire**. Ne pas les additionner à COFOG 04.

### 2.6 Aides aux entreprises : les périmètres (pour les leviers de « revue »)

| Source | Année des données | Montant | Périmètre |
|---|---|---|---|
| Sénat, commission d'enquête (juil. 2025) | 2023 | **211 Md€** | Très large : allègements de cotisations 75, dépenses fiscales 88, Bpifrance 41, subventions 7 (voir `01-background.md`) |
| HCSP, rapport du 16-17/7/2026 | 2023 | **82 Md€** (périmètre 1, « aides ») / **187 Md€** (périmètre 2, « soutiens économiques ») | Le P2 ajoute les exonérations générales de cotisations, les taux réduits de TVA sectoriels et les interventions indirectes des collectivités |
| IGF, revue de dépenses (publiée le 4/9/2024) | 2022 | **88 Md€** (État + Sécurité sociale, ≈ 380 dispositifs) | Pistes : **≈ 10 Md€** d'économies (3 Md€ sur les aides de l'État, 7 Md€ sur la TVA) |
| Trésor | — | Fourchette **88 à 211 Md€/an** selon la définition | Nouveau « jaune » budgétaire sur les aides aux entreprises annexé au PLF 2027 (oct. 2026) |

Sources : [HCSP 2026](https://www.strategie-plan.gouv.fr/files/files/Publications/2026/2026-07-16%20-%20Rapport%20Aides%20aux%20entreprises/HCSP-2026-RAPPORT-AIDES-ENTREPRISES.pdf) [officiel] ;
[Vie publique, revue IGF](https://www.vie-publique.fr/rapport/295437-revue-de-depenses-les-aides-aux-entreprises) [officiel] ;
[Trésor, 14/10/2026](https://www.tresor.economie.gouv.fr/Articles/2026/10/14/aides-publiques-aux-entreprises-un-nouveau-jaune-budgetaire-pour-mieux-les-recenser) [officiel].

⚠ La **majeure partie** de ces montants n'est pas dans COFOG 04 : les allègements de cotisations sont des moindres recettes
sociales, les dépenses fiscales des moindres recettes. Seules les subventions budgétaires et les transferts y figurent
(D3 + D9 = 77,6 Md€ en 2024 dans 04 [officiel]).

### 2.7 Cour des comptes, « Contribution au rétablissement des finances publiques » (9/11/2026)

18 mesures, **32 à 38 Md€ dès 2027**, dont **11 à 14 Md€ déjà dans les PLF/PLFSS 2027** ; ce n'est « pas un contre-budget ».
Mesures qui touchent ce fichier ([Legifiscal, tableau des 18 mesures](https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html) ;
[iFRAP](https://www.ifrap.org/budget-et-fiscalite/la-cour-des-comptes-identifie-plus-de-30-milliards-deconomies) ;
[Moneyvox/AFP](https://www.moneyvox.fr/votre-argent/actualites/111162/gel-des-prestations-sociales-hausse-de-la-tva-le-plan-de-la-cour-des-comptes-pour-economiser-jusqua-38-milliards-euros)) [officiel, via relais ; rapport non lu en direct] :

| N° | Mesure | 2027 | Nature | Bloc |
|---|---|---|---|---|
| 4 | Emploi et formation professionnelle : baisse de l'aide à l'apprentissage en licence et master **+** reste à charge CPF de 200 € (au lieu de 150 €) | **1,8 Md€** (non séparable) | Dépense | Affaires éco (04.01) |
| 13 | Meilleure maîtrise des allègements de prélèvements sociaux | 3,5 Md€ | Recette sociale | Hors de ce fichier |
| 14 | TVA intermédiaire 10 % → 13 % (variante : 20 % sur la restauration et les services à la personne) | 4,3 Md€ (variante 4,6) | Recette | Touche les travaux dans le logement |
| 17 | Réexamen des dépenses fiscales logement « aux effets faibles ou distorsifs » | 0,6 Md€ (+0,4 de montée en charge) | Recette | Logement |
| 18 | Barème des indemnités kilométriques ajusté à la baisse des carburants | 0,5 Md€ (0,7 en 2e année, 0,4 en année pleine) | Recette (IR) | Automobilistes aux frais réels |

Note associée : les dépenses fiscales passent de 54,6 Md€ (2005) à **105,6 Md€ (2025)** à périmètre constant ; la Cour
recommande d'en plafonner le coût et de conditionner leur reconduction à une évaluation.

## 3. Logement

### 3.1 Total des aides publiques (Compte du logement, SDES, éd. 2026, publié le 14/9/2026)

[Ministère, communiqué](https://www.ecologie.gouv.fr/presse/depenses-logement-2025-resultats-du-compte-du-logement-edition-2026) ;
[SDES, rapport 2025](https://www.statistiques.developpement-durable.gouv.fr/rapport-du-compte-du-logement-2025) [officiel].

| | 2024 | 2025 |
|---|---|---|
| **Aides publiques au logement** | 43,1 Md€ | **45,9 Md€ (+5,5 %)** |
| dont aides aux occupants | — | 23,0, dont **aides personnelles 16,4** (APL, ALS, ALF) |
| dont aides aux producteurs / propriétaires | — | 22,9, dont **avantages fiscaux 13,5** et **MaPrimeRénov' 2,1** (+52 %) |
| Par nature | — | prestations 43,8 %, avantages fiscaux 35,8 %, subventions d'investissement 12,7 % |
| Dépense nationale de logement | — | 620,7 Md€ (+0,4 %) |
| Prélèvements fiscaux liés au logement | — | +4,9 % (fin du bouclier électricité, rebond des DMTO) |

⚠ **Ne pas compter deux fois.** La consigne indiquait « ≈ 40 Md€ » ; la source donne **45,9 Md€** (2025). Ce total mélange trois
choses :
- les **APL (16,4)**, dans le bloc protection sociale (COFOG 10.6 = 21,1 Md€ en 2024) ;
- les **avantages fiscaux (13,5)**, des moindres recettes ;
- le reste (subventions, aides à la pierre, MaPrimeRénov', avantages de taux), qui seul relève en partie de COFOG 06.01
  (8,4 Md€), le reste allant à 04 ou 05.

Le compte du logement sert donc de **contexte**, pas de montant de bloc.

### 3.2 MaPrimeRénov' (MPR) et Anah

| Année | Budget / exécution | Source |
|---|---|---|
| 2023 | ≈ 3,4 Md€ | Hellowatt (relais) [estimation] |
| 2024 | 5 Md€ prévus (dont 1 Md€ copropriétés), ramenés à ≈ 4 Md€ par l'annulation de février 2024 ; **3,29 Md€ engagés** ; 340 801 logements | Hellowatt ; Effy d'après le bilan Anah [estimation] |
| 2025 | PLF : ≈ 2,5 Md€ (ou 2,7) ; **3,81 Md€ engagés** ; **307 731 logements** (−11 %), dont **120 306 rénovations d'ampleur** (+32 %) ; guichet « ampleur » suspendu de juin à septembre | [Effy, bilan Anah 2025](https://www.effy.fr/pro/actualite/maprimerenov-dresse-son-bilan-2025) [estimation fondée sur des données officielles] |
| 2026 | Aides aux particuliers de l'Anah **4,4 Md€**, dont **MPR 3,6 Md€** ; guichet rouvert le 23/2/2026 après la promulgation de la LF | [Meilleurtaux](https://www.meilleurtaux.com/credit-immobilier/actualites/2026-octobre/maprimerenov-les-changements-envisages-pour-2027.html) ; [info.gouv](https://www.info.gouv.fr/actualite/reouverture-de-maprimerenov) |
| 2027 [projet] | Budget MPR **non communiqué**. Dotation de l'État à l'Anah **1,4 → 1,2 Md€** (presse : P135 1,450 → 1,233 Md€, −217 M€). **Pompes à chaleur financées uniquement par les CEE** ; MPR recentré sur les rénovations d'ampleur et les copropriétés | [Batiweb](https://www.batiweb.com/actualites/legislation/budget-2027-anah-baisse-200-millions-maprimerenov-49378) ; [Effy](https://www.effy.fr/flash-info/budget-2027-les-cee-prennent-de-lampleur-maprimerenov-lache-le-monogeste) |

- **Trois sources de financement de MPR** (AN n° 3278) : (1) subvention de l'État via le programme 135, **CP 1 945,4 → 1 793,9 M€
  (−151,5 M€, −7,8 %)** ; (2) fraction des enchères de quotas carbone, plafonnée à **600 M€** (art. 42), pour un rendement
  évalué à 1 879 M€ ; (3) **CEE**, plus de 1 Md€ prévus en 2026 [officiel].
  ⚠ **Conflit** : −217 M€ (presse, « dotation Anah ») contre −151,5 M€ (AN, CP du programme 135). Ce sont probablement deux
  périmètres différents (dotation Anah contre programme entier).
- ⚠ **Conflit MPR 2025** : 2,1 Md€ (compte du logement : versements, ou périmètre « propriétaires ») ; 3,81 Md€ (Anah : montants
  engagés) ; ≈ 2,5 Md€ (PLF 2025). Le compte du logement mesure les **décaissements**, l'Anah les **engagements**.
- **Aide moyenne** : **40 429 €** par projet en 2025 (36 271 € en 2024), pour un coût moyen de travaux de 59 474 € et un
  gain énergétique de 69 %. ⚠ Le tableau Effy porte sur le « projet moyen » ; le niveau suggère qu'il s'agit des rénovations
  d'ampleur. Moyenne tous dossiers : 3,81 Md€ / 307 731 ≈ **12 380 €** [calcul]. 46 % des ménages aidés sont « très modestes ».
- Pompes à chaleur air-eau / géothermiques : 358 000 en 2022, puis net ralentissement (SGPE, cité par AN n° 3278).

### 3.3 Logement social, accession, investissement locatif

| Dispositif | Chiffre | Statut 2027 | Source |
|---|---|---|---|
| **RLS** (réduction de loyer de solidarité : baisse de loyer HLM qui fait baisser l'APL, payée par les bailleurs) | 1,3 Md€/an jusqu'en 2024 ; 1,1 Md€ en 2025 ; **0,9 Md€ en 2026** | **0,9 Md€** maintenus [projet] | [BDT, audition Jeanbrun 28/10](https://www.banquedesterritoires.fr/face-au-senat-vincent-jeanbrun-tente-de-defendre-un-budget-de-responsabilite-pour-le-logement) ; [Batiweb](https://www.batiweb.com/actualites/legislation/budget-2027-allegements-bailleurs-sociaux-rls-49328) |
| Contribution des HLM au FNAP (aides à la pierre) | **275 M€** (le CCH prévoit 375 M€) | Maintenue [projet] | idem |
| Exonération de TFPB des bailleurs sociaux | — | Prolongée jusqu'en 2030 [projet] | BDT |
| **PTZ** | Coût budgétaire **non trouvé** | Reconduit **3 ans** + création d'un **« PTZ parentalité »** (art. 7 : grossesse de 6 mois jusqu'aux 3 ans de l'enfant, pour agrandir ou adapter la résidence principale) [projet] | BDT ; [Legifiscal](https://www.legifiscal.fr/actualites-fiscales/4669-plf-2027-pret-taux-zero-parentalite-familles-agrandissent.html) |
| Pinel | Fin des réductions d'impôt pour les investissements **après le 31/12/2024** (stock en extinction) | — | [à vérifier : connaissance du régime CGI art. 199 novovicies, pas de source lue ici] |
| « Relance logement » / statut du bailleur privé (« dispositif Jeanbrun », amortissement) | Créé par la LF 2026 ; décrets partiels ; coût non trouvé | Ajustements réclamés (FFB, PPL : seuil de travaux 30 % → 20 %) | [Legifiscal 20/11](https://www.legifiscal.fr/) (brève) ; [FFB](https://www.ffbatiment.fr/actualites-batiment/actualite/courrierjeanbrun) |
| APL | — | **Barème gelé en 2027** [projet] (bloc protection sociale) | BDT |
| TVA à 10 % sur les travaux dans les logements (dépense fiscale) | **2 195 / 2 205 / 2 465 M€** (2024/25/26) | — | Cour, note niches 9/11/2026 [officiel] |
| Déduction des travaux (revenus fonciers) | 1 990 M€/an (2024-2026) | — | idem |

⚠ **Conflit PTZ** : un site indique que le PTZ neuf prend fin au 31/12/2026 ; l'audition ministérielle au Sénat (28/10) annonce sa
**reconduction pour trois ans**. On retient l'audition, source plus forte.

### 3.4 Taxe foncière et DMTO (fiscalité locale du logement, contexte)

- **DMTO départementaux** : **+21,4 % en 2025** (DGCL, note REI 2025) ; +7 % sur les sept premiers mois de 2026 (BDT) ; DMTO,
  accise et TVA = 52,5 % des recettes de fonctionnement des départements (38,5 Md€) en 2025 ; DMTO seuls ≈ 15,5 % [officiel / estimation].
  Taux plafond 5 % jusqu'au 31/3/2028 (voir §0.2).
- **Taxes foncières** (bloc communal, avec la GEMAPI) : **≈ 55 Md€ en 2025 (+3 %)** ([BDT](https://www.banquedesterritoires.fr/les-recettes-fiscales-de-letat-et-des-collectivites-ont-rebondi-en-2025)) [estimation] ;
  le produit de la fiscalité directe locale s'est stabilisé en 2025 ([Maire-info](https://www.maire-info.com/finances+locales/apres-des-annees-de-hausse-le-produit-de-la-fiscalite-directe-locale-s'est-stabilise-en-2025-article-30783)).

## 4. Environnement et fiscalité énergétique

### 4.1 Fonds vert (programme 380)

| | AE | CP | Source |
|---|---|---|---|
| LFI 2024 | **2,5 Md€** (record) | — | AN n° 3278 [officiel] |
| LFI 2025 | **1,15 Md€** | 1,124 Md€ | AN n° 3278 ; amendements PLF 2026 |
| PLF 2026 (déposé) | 0,65 Md€ | 1,09 Md€ | amendements AN |
| PLF 2026 (version Sénat) | 0,52 Md€ | 0,955 Md€ | amendement janv. 2026 |
| **LFI 2026** | **837,5 M€** | **1 069,9 M€** | AN n° 3278 [officiel] |
| **PLF 2027** [projet] | **984,6 M€ (+147,1 M€, +17,6 %)** | **981,4 M€ (−8,3 %)** | AN n° 3278 [officiel] |

- Au moins la moitié va à l'**adaptation** (bâtiments scolaires face aux chaleurs, îlots de fraîcheur, inondations, incendies) ;
  **100 M€ pour la forêt** (M. Barbut) ([Maire-info](https://www.maire-info.com/2026/budget-de-letat/transition-ecologique-logement-outre-mer…-ce-quil-faut-retenir-du-budget-2027-art26-31139)).
  Le Gouvernement présente une hausse de « 200 M€ », mais la compare au PLF 2026 déposé, pas à la LFI.
- ⚠ Les **AE montent, les CP baissent** : sur le déficit 2027, le Fonds vert **économise** ≈ 88,5 M€ [calcul].
- En contrepartie, l'intervention de l'ADEME baisse de **350 M€**, dont **300 M€ sur le Fonds chaleur** ; suppressions de
  postes : 126 ETP au ministère, 156 ETP chez les opérateurs (Cerema, IGN) ; 208 ETP pour l'ensemble des opérateurs de la
  mission [projet] (Moneyvox/AFP ; AN n° 3278).
- « Budget vert » : dépenses favorables et mixtes **48,9 Md€** dans le PLF 2027, au niveau de la LFI 2026 [estimation : relais de
  recherche citant le Trésor, document non lu].

### 4.2 Véhicules électriques (hors budget depuis 2025)

- Bonus écologique remplacé par le **coup de pouce CEE** au 1/7/2025 : montant **non réglementé**, fonction du décile de revenu
  (déciles 2 à 10 ; ménage « précaire » jusqu'au décile 5 = RFR/part ≤ 16 880 €), du profil « gros rouleur » et de la
  fabrication en Europe. Ne se cumule pas avec le leasing social. Liste des véhicules éligibles remplacée le 24/11/2026 [officiel].
- **Leasing social 2026** : RFR/part ≤ **16 880 €** ; aide = **29 % du coût hors options**, plafonnée à **6 500 € TTC**
  (**9 000 €** si véhicule et batterie produits dans l'EEE ; **+500 €** si moteur européen) ; loyer ≤ **200 €/mois**, au moins un
  modèle ≤ 140 €/mois ; 1er loyer à 0 € [officiel, Service-public F39711].
- PLF 2027, art. 25 : abattement réservé aux hybrides recentré (exclusion des micro-hybrides) : 22 M€/an ; art. 24 : avantage
  d'accise pour les poids lourds électriques > 7,5 t (≈ 2 200 €/véhicule/an) [projet] (AN n° 3278).

### 4.3 Accise sur les énergies (contexte recettes)

- Recettes d'accises sur les énergies pour l'État : **21,6 Md€ (2026 révisé) → 23,5 Md€ (PLF 2027)**
  ([JeChange, d'après le dossier de presse PLF](https://www.jechange.fr/energie/electricite/news/carburants-accises-23-5-milliards-budget-2027)) [estimation gouv.].
- Produits pétroliers (Md€) : accise brute 31,7 (2023) / **31,6 (2024)** / 31,4 (2025 p.) ; dont collectivités −11,9 (2024) ;
  **accise nette État 16,0 (2024), 16,5 (2025 p.)** [officiel, Guide 2026 fiscalité des énergies, d'après Voies et moyens].
- **Composante carbone** : trajectoire 7 €/t (2014) → 14,5 → 22 → 30,5 → **44,6 €/tCO2 (2018)**. Après le mouvement social de
  l'automne 2018, les tarifs sont **maintenus aux niveaux de 2018** et restent constants depuis, hors boucliers. L'objectif LTECV
  de 100 €/t en 2030 est donc abandonné de fait [officiel, Guide 2026, p. 8]. Aucune reprise de la hausse n'a été trouvée dans le
  guide (l'affirmation contraire d'un relais iFRAP n'est pas confirmée).
- Le Conseil des prélèvements obligatoires anticipe −7 à −10 Md€ de recettes nettes d'accise en 2030 avec l'électrification
  ([Vie publique](https://www.vie-publique.fr/en-bref/303505-fiscalite-de-lenergie-un-risque-budgetaire-anticiper)) [estimation].

---

# PARTIE 2 — LEVIERS ET CHIFFRAGES

Ordre : levier, paramètre, rendement 2027 et en année pleine, dans **les deux sens** (économie +, coût −), qui supporte l'effort,
puis règle persona. Base 2027 = PLF 2027 initial, faute de vote.

## A. Affaires économiques

**A1. Aide à l'embauche d'apprentis (barème)**
- Base : CP PLF 2027 **2,003 Md€** (barème 2026 stabilisé).
- Sens économie : réduire tous les montants de *x* % ou cibler (supprimer à partir de bac + 3, réserver aux < 250 salariés).
  - Année pleine ≈ *x* × 2,0 Md€ (statique) [calcul].
  - **2027 ≈ 0,1 à 0,3 × l'année pleine**, à cause du décalage des contrats [hypothèse calée sur 2025 : AE −17 % mais CP −1,8 % la 1re année].
  - La Cour (mesure 4) chiffre « apprentissage licence/master + reste à charge CPF » à 1,8 Md€ en 2027 sans ventilation.
- Sens coût : revenir au barème 2024 (6 000 € pour tous) ≈ −(3,4 − 2,0) = **−1,4 Md€/an** en régime de croisière (CP 2024 contre 2027) [calcul, ordre de grandeur].
- Qui paie : les **employeurs** (coût du travail des apprentis), puis les jeunes, par moins d'entrées (OFCE : −60 000 apprentis
  d'ici fin 2027 avec les coupes passées).
- Persona : **diffus** (aide versée à l'employeur). Seul affichage individuel : « baisse probable des offres d'apprentissage » pour un
  enfant qui cherche un contrat, surtout au niveau bac + 3 et plus.

**A2. Exonérations côté apprenti (impact direct ménage)**
- (a) Exonération d'IR du salaire d'apprenti : **0,717 Md€** (2027).
  - Suppression = +0,7 Md€ [recette, statique] ; plafonnement = part.
  - Persona (foyer avec un enfant apprenti rattaché) : Δimpôt ≈ TMI × min(salaire_apprenti_annuel, plafond_exo), plafond = SMIC
    annuel [hypothèse sur le plafond actuel, à vérifier] ; SMIC mensuel 2026 = 1 867,01 € (05-sante).
- (b) Exonération de cotisations salariales : coût compensé **1,229 Md€** (2027).
  - Suppression = +1,2 Md€ pour l'État (via la compensation) ; Δnet apprenti ≈ taux_cotis_sal × assiette exonérée [hypothèse : paramètres LFSS 2025 non relus].
  - Persona : l'apprenti perd du net, le foyer est affecté si l'apprenti est rattaché.

**A3. France 2030 : rééchelonnement des CP**
- Leviers : décaler *Δ* Md€ de CP de 2027 vers 2028-2030, ou annuler des AE non encore contractualisées (montant exact non
  établi : voir « Toujours incertain »).
- Rendement 2027 = *Δ* (0 à 1,5 Md€). Pour un simple décalage, le rendement est **neutre sur la période** (report de charge). Pour
  une annulation, le rendement est durable mais lent : les CP manquants à couvrir sur les engagements pris sont ≈ 26,9 Md€.
- Les opérateurs ont 4,15 Md€ de trésorerie fin 2025, ce qui permet de baisser les CP à court terme sans arrêter les paiements
  (Cour : CP 2025 2,56 Md€ < décaissements 4,77 Md€).
- Sens coût : relancer un « France 2030 bis » (la Cour ne se prononce pas).
- Qui paie : entreprises innovantes, laboratoires (hydrogène, SMR, décarbonation industrielle : 3 % décaissés seulement).
- Persona : **diffus**.

**A4. Soutien aux ENR (CSPE, programme 345)**
- Base 2027 : 10,67 Md€ (CRE, charges État) / 9,5 Md€ (CP PLF), avec conflit signalé.
- Leviers :
  - (a) Art. 82 [projet] : **0,12 Md€ en 2027**, 0,5 Md€ en 2030 (S06-S10).
  - (b) Moratoire sur les nouveaux contrats : l'effet volume 2027 est de +0,9 Md€, mais il porte sur des contrats déjà signés ;
    un moratoire décidé fin 2026 rapporte ≈ 0 en 2027 et croît ensuite [hypothèse].
  - (c) Sensibilité au prix de marché : Δcharges ≈ −98 TWh × ΔP (€/MWh), soit **≈ −1 Md€ pour +10 €/MWh** de prix de gros [calcul :
    surcoût = tarif − prix de marché sur les volumes soutenus]. À afficher comme **risque**, pas comme levier.
- Sens coût : accélérer la PPE3 (−0,09 Md€ par TWh supplémentaire soutenu, à 90 €/MWh [calcul]).
- Qui paie : producteurs sous contrat (renégociation, risque juridique) ; budget de l'État ; ménages des ZNI (part accise).
- Persona : **diffus** (ne passe plus par la facture depuis la budgétisation de 2016).

**A5. Subventions aux transports (TER, IDFM)**
- Pas de chiffrage robuste d'un levier État : les TER et IDFM sont surtout financés par les **régions** et le **versement mobilité**
  (employeurs), hors budget de l'État.
- Levier possible côté État : moindre affectation ou prélèvements sur les ressources d'IDFM (la Région cite > 90 M€ en 2027).
  Rendement État = montant prélevé ; effet persona : hausse possible des tarifs (Navigo) ou baisse d'offre, **non chiffrée** [hypothèse].
- Levier recette déjà au PLF : **TEITLD modulée, +0,8 Md€** [projet]. Supprimer cette mesure = −0,8 Md€. Qui paie : sociétés
  d'autoroutes ; répercussion sur les péages possible mais encadrée par les contrats (non chiffrée).
- Persona : utilisateur de transports en Île-de-France = « risque tarifaire » sans montant ; automobiliste sur autoroute = **diffus**.

**A6. GNR agricole (dépense fiscale, levier recette)**
- Base : **1,693 Md€** (2026).
- Leviers : rétablir la trajectoire de la LF 2024 (+2,85 €/MWh/an) ou supprimer une part *s* de l'avantage.
- Rendement statique ≈ *s* × 1,69 Md€ (avant baisse de consommation) ; une marche de la trajectoire LF 2024 ≈ 2,85 / (écart de
  tarif normal − 3,86) × 1,69 [formule ; écart de tarif en €/MWh à sourcer].
- Sens coût : *s* < 0 n'a de sens que pour étendre le taux réduit à d'autres usages (BTP, sujet de 2024). Non chiffré ; même
  formule, signe négatif.
- Qui paie : exploitants agricoles ; répercussion sur les prix alimentaires faible [hypothèse].
- Persona : **diffus**, sauf persona agriculteur (Δ = consommation GNR en MWh × Δtarif).

**A7. Revue des aides aux entreprises**
- Ordres de grandeur sourcés : IGF ≈ **3 Md€** sur les aides de l'État (+7 Md€ sur la TVA) ; Cour mesure 13 « allègements »
  **3,5 Md€** (bloc social, pas 04) ; Cour mesure 4 **1,8 Md€**.
- Levier « rabot *r* % sur les subventions D3 de 04 hors énergie et transports » : D3 04.01 = 19,95 Md€ (2024) ; rendement ≈
  *r* × 20 Md€ × part État [hypothèse : la part État de D3 04.01 n'est pas ventilée].
- ⚠ Ne pas cumuler avec A1 (l'apprentissage est dans 04.01).
- Persona : **diffus** (entreprises ; effets emploi possibles).

## B. Logement

**B1. Budget MaPrimeRénov' (part État)**
- Base 2027 : CP programme 135 **1,794 Md€** (AN) + plafond quotas carbone 0,6 Md€.
- Levier : ΔAE de MPR de *y* Md€.
  - Rendement 2027 ≈ 0,3 × *y* [hypothèse : primes versées à l'achèvement des travaux, 12-24 mois] ; année pleine ≈ *y*.
  - **La part CEE ne compte pas pour le déficit** (règle 2).
  - Rehausser le plafond des quotas affectés à l'Anah coûte au budget général ce qui est réaffecté (rendement des quotas : 1 879 M€).
- Sens coût : revenir à 5 Md€ de MPR (programmation 2024) ≈ −1,4 Md€ par an [calcul : 5,0 − 3,6] en année pleine.
- Qui paie : propriétaires occupants modestes (46 % très modestes) ; artisans du bâtiment.
- Persona **propriétaire qui rénove** : Δ€ = −(part coupée) × aide_attendue. Défauts : rénovation d'ampleur **40 429 €** (2025),
  dossier moyen tous parcours **12 380 €** [calcul]. Locataire : 0. Pompes à chaleur : passées aux CEE en 2027, donc **0 effet
  budgétaire** et un effet persona qui dépend du prix des CEE.

**B2. PTZ**
- Statut : reconduction 3 ans + PTZ parentalité [projet]. **Coût budgétaire non trouvé** ; rendement de suppression **non chiffré**.
- Persona **primo-accédant** : valeur du PTZ ≈ montant_PTZ × taux_marché × durée_moyenne_encours [formule approximative, à
  remplacer par la simulation du barème].
- Sens coût : PTZ parentalité = − (non chiffré).

**B3. Dépenses fiscales logement (leviers recette)**
- (a) TVA travaux 10 % → 13 % (part logement de la Cour 14) : ≈ 3/10 × 2,465 = **0,74 Md€** [calcul statique : 3 points récupérés
  sur un avantage de 10 points].
  - Persona propriétaire qui fait des travaux : Δ€ = 0,03 × montant HT des travaux à 10 %. Les travaux de rénovation énergétique
    à 5,5 % ne sont pas touchés (mesure 14 = taux intermédiaire seulement).
- (b) Réexamen ciblé (Cour 17) : **0,6 Md€** en 2027, ≈ 1,0 Md€ en année pleine. Liste des dispositifs non connue, donc persona =
  **diffus** (bailleurs, investisseurs locatifs).
- (c) Déduction des travaux sur revenus fonciers (1,99 Md€) : plafonnement ou suppression partielle *s* : *s* × 1,99 [statique].
  Sens inverse (*s* < 0, déduction majorée) = même formule, signe négatif.
  Persona : propriétaire **bailleur** au réel, Δ = (TMI + taux_PS) × travaux déduits × *s* ; taux_PS = 17,2 % [hypothèse :
  taux des prélèvements sociaux sur revenus du patrimoine non revérifié pour 2026-2027].
- Pour (a) et (b), le sens inverse (baisse de TVA, nouvelles niches) suit la même formule avec un signe négatif ; non chiffré au-delà.

**B4. Logement social (RLS, FNAP)**
- Leviers :
  - RLS 0,9 → 1,3 Md€ : **+0,4 Md€** de moindres APL. Ce rendement apparaît dans le **bloc protection sociale (APL)**, pas dans 06.
  - Sens inverse (supprimer la RLS) : −0,9 Md€ d'APL en plus.
  - FNAP : remonter la contribution HLM de 275 à 375 M€ = +0,1 Md€ de ressources pour les aides à la pierre (neutre pour le déficit
    si elles sont dépensées).
- Qui paie : **bailleurs sociaux** (moins d'investissement et de construction).
- Persona **locataire HLM** : **neutre** à court terme (la baisse de loyer et la baisse d'APL se compensent pour les allocataires) ;
  effet de long terme diffus (offre et entretien).

**B5. DMTO / taxe foncière** (levier local, hors budget de l'État)
- Persona acheteur : Δ€ = prix × Δtaux DMTO (+0,5 point possible jusqu'à 5 % ; déjà appliqué dans 80 départements).
- Pas de rendement pour l'État : à afficher seulement si l'app modélise les APUL.

## C. Environnement et énergie

**C1. Fonds vert**
- Base CP 2027 = **0,981 Md€**.
- Levier : CP ± *z* ; rendement 2027 = *z* (CP). Rétablir 2,5 Md€ d'AE comme en 2024 coûterait ≈ −0,5 Md€ en CP 2027 et
  ≈ −1,5 Md€ par an en régime de croisière [hypothèse : profil de décaissement sur 3 ans].
- Qui paie : collectivités, surtout les plus vulnérables (adaptation).
- Persona : **diffus**.

**C2. Fonds chaleur / ADEME** : la coupe de 0,3 Md€ (projet) peut être annulée (coût −0,3 Md€ en AE, CP étalés). Persona : **diffus**.

**C3. Chèque énergie**
- Base 0,70 Md€, 5,1 M de ménages, ≈ 137 € en moyenne [calcul].
- Levier ± *c* % ; rendement = *c* × 0,70.
- Persona : ménage éligible (revenus bas) Δ€ = chèque × *c*.

**C4. Véhicules électriques (CEE)**
- **0 € sur le déficit** dans les deux sens.
- Persona **acheteur de VE éligible au leasing social** : aide max 6 500 € / 9 000 € (« made in EEE ») + 500 € ; loyer ≤ 200 €/mois.
- Persona coup de pouce : montant de marché, non réglementé.
- Persona **tous ménages** : le coût des CEE se répercute sur les prix de l'énergie (non chiffré ici).

**C5. Composante carbone (dégel)**
- Statut : tarifs gelés au niveau de 2018 (44,6 €/tCO2).
- Rendement d'un dégel **non chiffré** : le coefficient c€/L par €/tCO2 et les volumes taxés ne sont pas dans nos sources lues.
  À ajouter (Guide fiscalité, annexe tarifs ; CPDP pour les volumes).
- Persona **automobiliste qui fait la navette** : Δ€/an = litres_annuels × Δaccise (c€/L) × 1,2 (TVA sur l'accise).
- Sens inverse (baisse) : symétrique.

**C6. Barème kilométrique (Cour 18)**
- **0,5 Md€** (2027), 0,7 (2028), 0,4 en année pleine ; recette d'IR.
- Persona : salarié aux **frais réels** seulement (sinon 0) ; Δ€ ≈ TMI × km_pro × Δbarème (€/km) [Δbarème non publié dans les relais].

---

## Paramètres prêts pour le modèle

```
# --- Constantes (Md€ sauf mention) ---
COFOG04_2024 = 166.07 ; 0401=45.26 0402=6.20 0403=15.46 0404=1.63 0405=60.69 0406=1.62 0407=11.18 0408=21.43 0409=2.61
COFOG05_2024 = 30.29 (déchets 15.86, eaux usées 5.20, pollution 4.27, biodiversité 1.68, R&D 1.76, nca 1.52)
COFOG06_2024 = 42.13 (logement 8.42, aménagement 27.23, eau 2.85, éclairage 1.82, nca 1.82)
BLOC_222_PART_ENV_LOG = 72.4 ; BLOC_222_RESTE_DEF_SECU_CULTURE = 149.6     # [calcul] à rapprocher de l'autre fichier
COFOG1006_APL_2024 = 21.15   # protection sociale : NE PAS compter ici
COMPTE_LOGEMENT_AIDES_2025 = 45.9 (APL 16.4 ; avantages fiscaux 13.5 ; MPR 2.1)   # contexte uniquement
D3_04_2024 = 51.11 ; D9_04_2024 = 26.48

APPR_AIDE_CP_2026 = 2.464 ; APPR_AIDE_CP_2027 = 2.003 ; APPR_EXO_COTIS_2027 = 1.229 ; APPR_EXO_IR_2027 = 0.717
APPR_LAG_2027 = 0.1–0.3 [hypothèse] ; APPR_COUT_GLOBAL_2026 = 20.5 (OFCE)
CSPE_ETAT_2027_CRE = 10.67 ; P345_CP_PLF2027 = 9.5 ; CSPE_TOTAL_2027 = 14.2 ; VOL_SOUTENU_2027 = 98 TWh ; SURCOUT = 90 €/MWh
F2030_AE_CONSO = 48.9 ; F2030_CP_COUVERTS = 22.0 ; F2030_DECAISSE = 13.3 ; F2030_TRESO_OPERATEURS = 4.15
FONDS_VERT_AE_2027 = 0.9846 ; FONDS_VERT_CP_2027 = 0.9814 ; FONDS_VERT_CP_2026 = 1.0699
P135_CP_2026 = 1.9454 ; P135_CP_2027 = 1.7939 ; MPR_2026 = 3.6 ; MPR_AIDE_MOY_AMPLEUR = 40429 € ; MPR_AIDE_MOY_TOUS = 12380 € [calcul]
RLS_2027 = 0.9 ; FNAP_HLM_2027 = 0.275
NICHE_GNR_2026 = 1.693 ; NICHE_TVA10_TRAVAUX_2026 = 2.465 ; NICHE_DEDUC_TRAVAUX_FONCIERS = 1.99
CHEQUE_ENERGIE_2027 = 0.70 (5.1 M ménages) ; ACCISES_ENERGIES_ETAT_2027 = 23.5 ; TEITLD_MODULATION = 0.8 (recette)

# --- Inputs persona (défauts entre crochets) ---
statut_logement ∈ {locataire_prive, locataire_HLM, proprietaire_occupant, proprietaire_bailleur}
renovation_2027 ∈ {aucune*, geste, ampleur} ; aide_MPR_attendue [ampleur : 40429 ; geste : 0 car PAC → CEE] ; montant_travaux_TVA10_HT [0]
primo_accedant [non] ; montant_PTZ [0] ; enfant_apprenti [non] ; salaire_apprenti_annuel [≈ 0.5 × SMIC annuel]
voiture ∈ {aucune, thermique*, electrique} ; litres_carburant_an [≈ 1000, hypothèse] ; frais_reels_km [non]
decile_revenu ; RFR_par_part ; achat_VE_2027 [non] ; agriculteur [non] ; usager_TC_IdF [non] ; TMI

# ===================== LEVIERS =====================
# id | plage | rendement Md€ (2027 / année pleine) | nature | qui paie | règle persona

eco_appr_aide        | x ∈ [−70 % ; +70 %] du barème | 2027 = x·2.0·APPR_LAG ; plein = x·2.0 | dépense 04.01 | employeurs, jeunes | diffus (afficher « offres d'apprentissage ↓ » si enfant_apprenti et x < 0)
eco_appr_exo_IR      | s ∈ [0 ; 1] suppression | s·0.717 (2027 = plein) | recette | familles d'apprentis | Δ = TMI × min(salaire_apprenti, SMIC_annuel) × s  (si apprenti rattaché)
eco_appr_exo_cotis   | s ∈ [0 ; 1] | s·1.229 | dépense (compensation) | apprentis | Δnet = −taux_cotis_sal × assiette_exo × s [hypothèse]
eco_cour_m4          | on/off | 1.8 (non cumulable avec eco_appr_aide) | dépense | employeurs, actifs CPF | diffus
eco_f2030_report     | Δ ∈ [0 ; 1.5] | 2027 = Δ ; cumul 2027-30 ≈ 0 si simple report | dépense 04.08 | entreprises innovantes | diffus
eco_enr_art82        | on*/off (base PLF) | 0.12 (2030 : 0.5) | dépense 04.03 | producteurs PV anciens | diffus
eco_enr_moratoire    | on/off | 2027 ≈ 0 ; ensuite ≤ 0.9/an | dépense 04.03 | filières ENR | diffus
eco_enr_prix (RISQUE)| ΔP ∈ [−30 ; +30] €/MWh | rendement = +0.098·ΔP (prix de gros ↑ ⇒ charges ↓) | — | budget État | aucun
eco_teitld_modul     | on*/off | 0.8 (off = −0.8) | recette | autoroutes (péages ?) | diffus
eco_gnr              | s ∈ [−0.2 ; 1] (s<0 : extension, non chiffrée) | s·1.69 (statique) | recette | agriculteurs | diffus ; agriculteur : Δ = MWh_GNR × Δtarif
eco_aides_rabot      | r ∈ [0 ; 15 %] | r·20 × part_État [hyp.] | dépense 04.01 | entreprises | diffus ; exclusif de eco_appr_aide

log_mpr              | y ∈ [−1.5 ; +1.4] Md€ d'AE | 2027 = 0.3·y [hyp.] ; plein = y | dépense (P135) | propriétaires modestes | proprio rénovation ampleur : Δ = (y/3.6) × aide_MPR_attendue ; locataire : 0
log_ptz              | {reconduit*, supprimé} | non chiffré | dépense fiscale/budgétaire | primo-accédants | primo : Δ ≈ −montant_PTZ × taux_marché × durée_moy [formule approx.]
log_tva_travaux_13   | on/off | 0.74 (statique) | recette | ménages qui font des travaux | Δ = 0.03 × montant_travaux_TVA10_HT
log_cour_m17         | on/off | 0.6 (plein 1.0) | recette | bailleurs, investisseurs | diffus
log_deduc_foncier    | s ∈ [−0.2 ; 1] | s·1.99 | recette | propriétaires bailleurs | bailleur : Δ = (TMI + taux_PS[0.172, hyp.]) × travaux_déduits × s
log_rls              | RLS ∈ [0 ; 1.3] (base 0.9) | (RLS − 0.9) → compté dans le bloc APL | dépense sociale | bailleurs sociaux | locataire HLM : 0 (neutre)

env_fonds_vert       | ΔCP ∈ [−0.5 ; +1.0] | ΔCP | dépense 05/06 | collectivités | diffus
env_fonds_chaleur    | annuler la coupe | −0.3 (AE ; CP étalés) | dépense | — | diffus
env_cheque_energie   | c ∈ [−50 % ; +50 %] | c·0.70 | dépense | ménages modestes | éligible : Δ = c × 137 € (moyenne) [calcul]
env_ve_cee           | on/off | 0 (hors budget) | factures d'énergie | tous ménages (CEE) | acheteur éligible : aide ≤ 6500/9000 (+500) €
env_carbone_degel    | Δaccise ∈ [0 ; 10] c€/L | NON CHIFFRÉ (volumes à sourcer) | recette | automobilistes | navetteur : Δ = litres × Δaccise × 1.2
env_bareme_km        | on/off | 0.5 (plein 0.4) | recette IR | frais réels | si frais_reels_km : Δ = TMI × km × Δbarème ; sinon 0
# Convention de signe : rendement > 0 = amélioration du solde public ; < 0 = coût. Δ persona < 0 = perte pour le ménage.
# Sens inverse des leviers « recette » (s < 0) : même formule, signe négatif, sauf mention « non chiffré ».
```

Version JSON (valeurs en Md€ ; `null` = non chiffré ; formules en texte, variables = `param` du levier ; convention de
signe : rendement positif = amélioration du solde) :

```json
{
  "meta": {"file": "09-affaires-eco-logement-environnement", "date": "2026-11-21", "base": "PLF 2027 initial (non voté)", "sign": "yield>0 = amélioration du solde public"},
  "constants": {
    "COFOG04_2024": 166.07, "COFOG05_2024": 30.29, "COFOG06_2024": 42.13, "COFOG0601_2024": 8.42, "COFOG1006_APL_2024_hors_bloc": 21.15,
    "BLOC222_part_env_log": 72.4, "BLOC222_def_secu_culture": 149.4,
    "APPR_AIDE_CP_2027": 2.003, "APPR_EXO_COTIS_2027": 1.229, "APPR_EXO_IR_2027": 0.717,
    "CSPE_ETAT_2027_CRE": 10.67, "P345_CP_2027": 9.5, "VOL_ENR_SOUTENU_TWh_2027": 98,
    "F2030_AE_CONSO_FIN2025": 48.9, "F2030_CP_COUVERTS": 22.0, "F2030_DECAISSE": 13.3,
    "FONDS_VERT_CP_2027": 0.9814, "P135_CP_2027": 1.7939, "MPR_2026": 3.6,
    "MPR_AIDE_MOY_AMPLEUR_EUR": 40429, "MPR_AIDE_MOY_TOUS_EUR": 12380,
    "RLS_2027": 0.9, "NICHE_GNR_2026": 1.693, "NICHE_TVA10_TRAVAUX_2026": 2.465, "NICHE_DEDUC_TRAVAUX_FONCIERS": 1.99,
    "CHEQUE_ENERGIE_2027": 0.70, "CHEQUE_ENERGIE_MOY_EUR": 137, "TEITLD_MODULATION": 0.8,
    "APPR_LAG_2027_hyp": 0.2, "MPR_LAG_2027_hyp": 0.3
  },
  "levers": [
    {"id": "eco_appr_aide", "param": "x", "min": -0.7, "max": 0.7, "base": 0, "yield_2027_formula": "x*2.003*APPR_LAG_2027_hyp", "yield_full_formula": "x*2.003", "nature": "dépense", "cofog": "04.01", "bearer": "employeurs, jeunes en recherche d'apprentissage", "persona_rule": "diffus", "status": "base (décret 2026-168), stabilisé au PLF"},
    {"id": "eco_appr_exo_IR", "param": "s", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "s*0.717", "yield_full_formula": "s*0.717", "nature": "recette", "cofog": null, "bearer": "foyers avec apprenti", "persona_rule": "si enfant_apprenti rattaché : delta = -TMI*min(salaire_apprenti_annuel, SMIC_annuel)*s (plafond à vérifier)", "status": "option"},
    {"id": "eco_appr_exo_cotis", "param": "s", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "s*1.229", "yield_full_formula": "s*1.229", "nature": "dépense", "cofog": "04.01", "bearer": "apprentis", "persona_rule": "si enfant_apprenti : delta_net = -taux_cotis_sal*assiette_exo*s (paramètres à vérifier)", "status": "option"},
    {"id": "eco_cour_m4", "param": "on", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "on*1.8", "yield_full_formula": "on*1.8", "nature": "dépense", "cofog": "04.01", "bearer": "employeurs (licence/master), actifs utilisant le CPF", "persona_rule": "diffus", "status": "proposition_Cour", "exclusive_with": ["eco_appr_aide"]},
    {"id": "eco_f2030_report", "param": "delta", "min": 0, "max": 1.5, "base": 0, "yield_2027_formula": "delta", "yield_full_formula": "0 (simple report) ; delta si annulation", "nature": "dépense", "cofog": "04.08", "bearer": "entreprises innovantes, laboratoires", "persona_rule": "diffus", "status": "option"},
    {"id": "eco_enr_art82", "param": "on", "min": 0, "max": 1, "base": 1, "yield_2027_formula": "(on-1)*0.12", "yield_full_formula": "(on-1)*0.5", "nature": "dépense", "cofog": "04.03", "bearer": "producteurs photovoltaïques sous contrats anciens", "persona_rule": "diffus", "status": "projet"},
    {"id": "eco_enr_moratoire", "param": "on", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "0", "yield_full_formula": "on*0.9 (plafond, par an)", "nature": "dépense", "cofog": "04.03", "bearer": "filières ENR", "persona_rule": "diffus", "status": "option"},
    {"id": "eco_enr_prix_risque", "param": "dP_EUR_MWh", "min": -30, "max": 30, "base": 0, "yield_2027_formula": "0.098*dP_EUR_MWh", "yield_full_formula": "0.098*dP_EUR_MWh", "nature": "dépense (risque, pas un levier)", "cofog": "04.03", "bearer": "budget de l'État", "persona_rule": "diffus", "status": "risque"},
    {"id": "eco_teitld_modul", "param": "on", "min": 0, "max": 1, "base": 1, "yield_2027_formula": "(on-1)*0.8", "yield_full_formula": "(on-1)*0.8", "nature": "recette", "cofog": null, "bearer": "sociétés d'autoroutes (87 %), aéroports (13 %)", "persona_rule": "diffus", "status": "projet"},
    {"id": "eco_gnr", "param": "s", "min": -0.2, "max": 1, "base": 0, "yield_2027_formula": "s*1.693", "yield_full_formula": "s*1.693", "nature": "recette", "cofog": null, "bearer": "exploitants agricoles", "persona_rule": "diffus (persona agriculteur : delta = -MWh_GNR*dTarif)", "status": "option"},
    {"id": "eco_aides_rabot", "param": "r", "min": 0, "max": 0.15, "base": 0, "yield_2027_formula": "r*20*part_Etat (part_Etat non sourcée)", "yield_full_formula": "r*20*part_Etat", "nature": "dépense", "cofog": "04.01", "bearer": "entreprises", "persona_rule": "diffus", "status": "option", "exclusive_with": ["eco_appr_aide", "eco_cour_m4"]},
    {"id": "log_mpr", "param": "y", "min": -1.5, "max": 1.4, "base": 0, "yield_2027_formula": "-y*MPR_LAG_2027_hyp (y>0 = hausse du budget)", "yield_full_formula": "-y", "nature": "dépense", "cofog": "06.01/05", "bearer": "propriétaires occupants modestes, artisans", "persona_rule": "si renovation_2027 = ampleur : delta = (y/3.6)*aide_MPR_attendue ; locataire : 0", "status": "option"},
    {"id": "log_ptz", "param": "supprime", "min": 0, "max": 1, "base": 0, "yield_2027_formula": null, "yield_full_formula": null, "nature": "dépense fiscale/budgétaire", "cofog": null, "bearer": "primo-accédants", "persona_rule": "si primo_accedant et supprime : delta ≈ -montant_PTZ*taux_marche*duree_moy (approx.)", "status": "projet (reconduction 3 ans + PTZ parentalité)"},
    {"id": "log_tva_travaux_13", "param": "on", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "on*0.74", "yield_full_formula": "on*0.74", "nature": "recette", "cofog": null, "bearer": "ménages qui font des travaux", "persona_rule": "delta = -0.03*montant_travaux_TVA10_HT*on", "status": "proposition_Cour (part logement de la mesure 14)"},
    {"id": "log_cour_m17", "param": "on", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "on*0.6", "yield_full_formula": "on*1.0", "nature": "recette", "cofog": null, "bearer": "bailleurs, investisseurs locatifs", "persona_rule": "diffus", "status": "proposition_Cour"},
    {"id": "log_deduc_foncier", "param": "s", "min": -0.2, "max": 1, "base": 0, "yield_2027_formula": "s*1.99", "yield_full_formula": "s*1.99", "nature": "recette", "cofog": null, "bearer": "propriétaires bailleurs au réel", "persona_rule": "si proprietaire_bailleur : delta = -(TMI+0.172)*travaux_deduits*s (taux PS hypothèse)", "status": "option"},
    {"id": "log_rls", "param": "RLS", "min": 0, "max": 1.3, "base": 0.9, "yield_2027_formula": "RLS-0.9 (à imputer au bloc APL / protection sociale)", "yield_full_formula": "RLS-0.9", "nature": "dépense sociale", "cofog": "10.6", "bearer": "bailleurs sociaux", "persona_rule": "locataire_HLM : 0 (neutre)", "status": "projet (maintien à 0,9)"},
    {"id": "env_fonds_vert", "param": "dCP", "min": -0.5, "max": 1.0, "base": 0, "yield_2027_formula": "-dCP", "yield_full_formula": "-dCP", "nature": "dépense", "cofog": "05/06", "bearer": "collectivités", "persona_rule": "diffus", "status": "projet (AE 0,985 ; CP 0,981)"},
    {"id": "env_fonds_chaleur_annul_coupe", "param": "on", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "on*-0.3 (AE ; CP étalés, 2027 plus faible)", "yield_full_formula": "on*-0.3", "nature": "dépense", "cofog": "05/04.03", "bearer": "—", "persona_rule": "diffus", "status": "option"},
    {"id": "env_cheque_energie", "param": "c", "min": -0.5, "max": 0.5, "base": 0, "yield_2027_formula": "-c*0.70", "yield_full_formula": "-c*0.70", "nature": "dépense", "cofog": "04.03/10", "bearer": "ménages modestes", "persona_rule": "si éligible : delta = c*137", "status": "projet (0,70)"},
    {"id": "env_ve_cee", "param": "on", "min": 0, "max": 1, "base": 1, "yield_2027_formula": "0", "yield_full_formula": "0", "nature": "hors_budget", "cofog": null, "bearer": "tous ménages via les prix de l'énergie (CEE)", "persona_rule": "si achat_VE_2027 et RFR_par_part <= 16880 : aide leasing = min(0.29*cout, 6500 ou 9000 si EEE) + 500 si moteur EEE", "status": "base"},
    {"id": "env_carbone_degel", "param": "d_accise_cL", "min": 0, "max": 10, "base": 0, "yield_2027_formula": null, "yield_full_formula": null, "nature": "recette", "cofog": null, "bearer": "automobilistes, chauffage fioul/gaz", "persona_rule": "delta = -litres_carburant_an*d_accise_cL/100*1.2", "status": "option"},
    {"id": "env_bareme_km", "param": "on", "min": 0, "max": 1, "base": 0, "yield_2027_formula": "on*0.5", "yield_full_formula": "on*0.4", "nature": "recette", "cofog": null, "bearer": "salariés aux frais réels", "persona_rule": "si frais_reels_km : delta = -TMI*km*d_bareme ; sinon 0", "status": "proposition_Cour"}
  ]
}
```

---

## Toujours incertain

1. **Budget MaPrimeRénov' 2027** : non publié (seulement la baisse de la dotation Anah, −217 M€ ou −151,5 M€ selon le périmètre).
   Barème 2027 par catégorie de revenus non lu.
2. **CSPE** : écart entre 9,5 Md€ (CP programme 345) et 10,67 Md€ (CRE, charges État 2027).
3. **Coût du PTZ** et du **dispositif Jeanbrun** : absents des sources lues (à prendre dans Voies et moyens tome II PLF 2027).
   Statut exact du PTZ neuf après 2026 : conflit de sources.
4. **France 2030** : plafond 2027 de la mission (4,0 Md€) non retrouvé dans le document lu ; écart Cour / SGPI sur les décaissements ;
   montant des AE annulables (non contractualisées) non établi : AE ouvertes 50,8, AE consommées 48,9, ≈ 33 contractualisés,
   périmètres non homogènes.
5. **Apprentissage** : profil exact de décaissement des CP (coefficient APPR_LAG) ; paramètres de l'exonération de cotisations
   et d'IR des apprentis depuis 2025.
6. **Agriculture** : note de la Cour du 16/11/2026 non lue (seulement un relais) ; écart 25,6 contre 23 Md€ ; traitement des
   aides PAC dans COFOG 04.02.
7. **Transports** : contributions TER 2025 et budget total d'IDFM 2026 non consolidés ; aucun levier État chiffré.
8. **Composante carbone** : conversion c€/L par €/tCO2 et volumes taxés à sourcer avant de chiffrer un dégel.
9. **Leasing social 2026** : enveloppe de 401 M€ issue d'un relais (page info.gouv inaccessible, 403).
10. **Ventilation COFOG 06.02** (27,2 Md€, +6 Md€ en 2024) : contenu exact non vérifié (urbanisme local, JO 2024 ?).
11. **Cour des comptes, 9/11/2026** : rapport lu via des relais (Legifiscal, iFRAP, AFP), pas dans le PDF officiel ; contenu de la
    mesure 17 (quelles niches logement) inconnu.
12. **Vote final du PLF 2027** : rien n'est voté ; tout peut encore changer au Sénat (missions en décembre) ou par 49.3 ou ordonnance.

---

## Sources principales

| Code | Source | URL |
|---|---|---|
| E1 | Eurostat `gov_10a_exp`, France, S13, 2023-2024 (extraction API du 21/11/2026) | https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_exp |
| E2 | Insee Première 2093 (dépenses par fonction 2024) | https://www.insee.fr/fr/statistiques/8735252 |
| S1 | Sénat, NP PLF 2027 « Travail et emploi » | https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_PLF_2027_Travail_et_emploi.pdf |
| S2 | AN, rapport d'information n° 3278 (PLF 2027 et transition écologique, 7/10/2026) | https://www.assemblee-nationale.fr/dyn/docs/RINFANR5L17B3278.pdf |
| S3 | CRE, délibération 2026-149 et communiqué (CSPE 2026-2027) | https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-149_CSPE_2026-2027.pdf |
| S4 | Cour des comptes, France 2030 (28/10/2026) | https://www.artcena.fr/sites/default/files/medias/20261028-France%202030.pdf |
| S5 | Cour des comptes, 18 mesures (9/11/2026), via Legifiscal / iFRAP | https://www.legifiscal.fr/actualites-fiscales/4734-finances-publiques-cour-comptes-propose-18-mesures-2027.html |
| S6 | Cour des comptes, note niches (9/11/2026), via Legifiscal | https://www.legifiscal.fr/actualites-fiscales/4730-niches-fiscales-1056-md-2025-cour-comptes-conseille-plafonner-cout-evaluer.html |
| S7 | HCSP, rapport « aides aux entreprises » (juillet 2026) | https://www.strategie-plan.gouv.fr/files/files/Publications/2026/2026-07-16%20-%20Rapport%20Aides%20aux%20entreprises/HCSP-2026-RAPPORT-AIDES-ENTREPRISES.pdf |
| S8 | Compte du logement 2025 (SDES, 14/9/2026) | https://www.ecologie.gouv.fr/presse/depenses-logement-2025-resultats-du-compte-du-logement-edition-2026 |
| S9 | Guide 2026 de la fiscalité des énergies (MTE) | https://www.ecologie.gouv.fr/sites/default/files/documents/Guide%202026%20sur%20fiscalit%C3%A9%20des%20%C3%A9nergies.pdf |
| S10 | Service-public F39711 (leasing social), F34014 (coup de pouce VE) | https://www.service-public.gouv.fr/particuliers/vosdroits/F39711 |
| S11 | Banque des Territoires, audition V. Jeanbrun au Sénat (28/10/2026) | https://www.banquedesterritoires.fr/face-au-senat-vincent-jeanbrun-tente-de-defendre-un-budget-de-responsabilite-pour-le-logement |
| S12 | Effy, bilan MaPrimeRénov' 2025 ; budget 2027 et CEE | https://www.effy.fr/pro/actualite/maprimerenov-dresse-son-bilan-2025 |
| S13 | LCP (rejet de la 1re partie, 4/11) ; Public Sénat (calendrier, 3/11) | https://lcp.fr/actualites/budget-2027-l-assemblee-rejette-a-l-unanimite-la-partie-recettes-le-projet-de-loi-de |
| S14 | Moneyvox/AFP (budget Écologie 2027) ; Maire-info (Fonds vert) | https://www.moneyvox.fr/votre-argent/actualites/110636/budget-2027-les-moyens-de-ecologie-dans-ensemble-preserves-en-attendant-le-plan-adaptation |
| S15 | Batiweb (Anah −200 M€ ; RLS 900 M€) | https://www.batiweb.com/actualites/legislation/budget-2027-anah-baisse-200-millions-maprimerenov-49378 |
| S16 | JeChange (accises 23,5 Md€ dans le PLF 2027) | https://www.jechange.fr/energie/electricite/news/carburants-accises-23-5-milliards-budget-2027 |
| S17 | Previssima (apprentissage 2027) ; Sénat rapport PLF 2024 (aide apprentis 2024) | https://www.senat.fr/rap/l23-128-332/l23-128-33211.html |
