# Mon Atelier de Chaudières

Jeu web pour enfants (7–12 ans) : on construit, on allume, on entretient et on relie des chaudières à des machines. Jouable au doigt, au stylet ou à la souris, **100 % hors-ligne** une fois chargé (PWA).

Aucune dépendance, aucune étape de build : du HTML, du CSS et du JavaScript.

## Lancer le jeu

```fish
python3 -m http.server 8765 --directory .
```

Puis ouvrir <http://localhost:8765>. Ajouter `?nosw` à l'adresse pour développer sans le cache hors-ligne.

Ouvrir `index.html` directement (double-clic) marche aussi, mais sans installation ni cache hors-ligne.

## L'installer sur une tablette

Le mode hors-ligne (service worker) exige une adresse **HTTPS** (ou `localhost`). Il faut donc déposer le dossier tel quel sur un hébergement statique HTTPS (GitHub Pages, Netlify, Cloudflare Pages…), ouvrir l'adresse une fois avec Internet, puis « Ajouter à l'écran d'accueil ». Ensuite le jeu se lance sans connexion.

Après une modification des fichiers, changer `CACHE` dans `sw.js` (`…-v2`) pour forcer la mise à jour.

## Comment on joue

| Écran | Ce qu'on y fait |
| --- | --- |
| Mes chaudières | Choisir C1, C2, C3… ou `+`. Cercle vide = éteinte, flamme = allumée, fumée noire = à réparer. Appui long = recommencer. |
| Atelier | Glisser les objets des 4 tiroirs sur la scène (ou toucher l'objet puis toucher la scène). |
| Machine | Écrire le nom de la machine au clavier virtuel, puis le gros bouton noir. |
| Machine en marche | Elle tourne selon l'énergie reçue ; si elle s'arrête, une bulle montre quoi faire. |

- **Tuyaux** — relier le départ gris du haut à la cheminée (fumée) et celui du côté aux bouches roses (vapeur). Toucher un tuyau le fait tourner ; le sortir de la grille l'enlève. Un bout ouvert = une fuite.
- **Allumage** — bois ou charbon dans le foyer, allume-feu pour aller plus vite, puis une allumette. Trop de combustible → l'aiguille passe dans le rouge → incendie.
- **Outils** — après « +1 mois » (ou un vrai mois sans jouer), 4 pannes apparaissent ; chaque bulle montre l'outil à utiliser (vis puis clé, clou puis marteau…).
- **Secours** — extincteur, seau, lance (à maintenir appuyée) pour éteindre un incendie.
- **Étoiles** — la machine en marche rapporte des étoiles, qui débloquent les ateliers 2 et 3 (plus grands, plusieurs bouches, des piliers à contourner).

## Organisation du code

| Fichier | Rôle |
| --- | --- |
| `js/pipes.js` | Pièces, niveaux, calcul du réseau (qui est alimenté, où ça fuit). Pur, testé. |
| `js/sim.js` | Feu, chaleur, fumée, incendie, usure, réparations. Pur, testé. |
| `js/atelier.js` | Écran atelier : scène SVG, tiroirs, glisser-déposer. |
| `js/machine.js` | Clavier virtuel et machines animées (locomotive, fusée, usine à bonbons, manège, ou machine inventée d'après le nom). |
| `js/main.js` | Menu, navigation, sauvegarde `localStorage`, boucle de jeu. |
| `js/audio.js`, `js/particles.js`, `js/draw.js` | Sons synthétisés, particules sur canvas, fabriques de SVG. |
| `sw.js`, `manifest.webmanifest` | Hors-ligne et installation. |

Réglages utiles : durées et puissances des combustibles, seuils d'incendie et d'usure en tête de `js/sim.js` ; grilles, piliers et prix en étoiles dans `LEVELS` de `js/pipes.js`.

## Tests

```fish
node --test tests/
```

Ils vérifient notamment que chaque atelier a bien une solution sans fuite.
