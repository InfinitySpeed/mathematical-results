# Solution algorithmique exacte, tous paramètres

Pour un alphabet de taille q, un mot cyclique de longueur n et des scores additifs sur les blocs de k lettres, on cherche le nombre minimal d’états d’un encodeur déterministe. Une même compression doit restituer tous les scores dont chaque poids est dans [-1,1], à erreur absolue au plus r. Les poids sont inconnus de l’encodeur. Les résultats s'appliquent pour q,n,k≥1 et r≥0 ; le vérificateur utilise des tolérances rationnelles (plus généralement, seule la partie entière de r compte puisque les profils sont entiers de masse commune).

## 1. Construire exactement les profils

Un profil est un tableau non négatif d’entiers, de masse n, indexé par les q^k blocs. Dans le graphe orienté de de Bruijn, chaque bloc va de son préfixe de longueur k−1 à son suffixe de longueur k−1. Le profil est réalisable **si et seulement si** les multiplicités donnent un multigraphe équilibré (autant d’arêtes entrantes que sortantes à chaque sommet) dont le support non vide est connexe en oubliant l’orientation.

En effet, un mot cyclique parcourt un circuit fermé. Réciproquement, l’équilibre et la connexité faible du support assurent l’existence d’un circuit eulérien orienté : on prolonge une marche tant que c’est possible, l’équilibre force sa fermeture, et on fusionne les cycles tant qu’il reste des arêtes. Les chevauchements du circuit donnent un mot cyclique dont les fenêtres sont les arêtes, y compris si k>n : lire un symbole par arête et utiliser la périodicité. Pour k=1, tous les profils de masse n sont admis. Cette étape utilise le cadre classique des [types de Markov cycliques](https://dmtcs.episciences.org/en/articles/2768).

## 2. Une équivalence exacte, formalisée dans Lean

Construire le graphe de conflit G : les sommets sont les profils réalisables ; deux profils x,y sont adjacents si ||x−y||₁>2r. Alors **l’optimum demandé est exactement le nombre chromatique de G**.

- Si deux profils partagent un code, la différence de leurs scores est au plus 2r pour toute requête. En choisissant le signe de chaque différence de coordonnées comme poids, on obtient exactement leur distance ℓ¹. Une classe ne peut donc contenir une arête de conflit.
- Inversement, dans une classe sans conflit, pour chaque requête, le plus grand et le plus petit score diffèrent d’au plus 2r. Décoder par leur milieu donne l’erreur voulue. Cette règle donne un décodeur effectif pour tout profil fini et toute requête rationnelle.

Le fichier `ColoringReduction.lean` prouve l’équivalence pour n’importe quels profils de dimension finie et n’importe quel ensemble de codes. Le calcul du graphe des blocs et l’algorithme ci-dessous ne sont pas entièrement formalisés dans Lean.

## 3. Calcul exact et certificat de partition

Lister les cliques maximales C du graphe de compatibilité (le complément du graphe de conflit). On cherche le plus petit recouvrement des profils par C, quitte à retrancher les doublons en fin de calcul. Pour un ensemble S de profils restant à couvrir et un pivot p∈S, la récurrence est
```
f(∅)=0
f(S)=1+min_{C maximal, p∈C} f(S \ C).
```
Elle est exacte : toute partition optimale utilise une classe pour p, que l’on peut élargir à une clique maximale sans rien perdre. Réciproquement, chaque branche donne un recouvrement valide. À chaque étape la taille de S diminue strictement : l’algorithme termine pour chaque instance finie si les ressources nécessaires sont disponibles.

`exact_blocks.py` produit le nombre minimal et, avec `--partition`, une partition de taille minimale (sauf cas immédiat r≥n, où le décodeur constant 0 suffit, ou alphabet unaire, où le profil est unique). Il utilise des masques entiers et un élagage certifié : un ensemble de profils incompatibles deux à deux constitue une borne inférieure, et un recouvrement glouton donne la borne supérieure. Si une option retire un sous-ensemble des profils retirés par une autre, elle est dominée. Aucune tolérance numérique n’est utilisée. Pour les paires binaires, les cliques sont générées par trois bandes sur les coordonnées a,2b,c. Pour les autres profils, la recherche de cliques est générique.

### Expression finie indépendante par inclusion–exclusion

Pour j≥0, prendre U parmi les sous-ensembles de profils et noter K(U) le nombre de cliques maximales disjointes de U. Le nombre d’ordres de j états couvrant l’ensemble des profils (répétitions permises et l’ordre des états distingué) est
```
N_j = Σ_U (−1)^|U| K(U)^j, avec 0^0=1.
```
En effet, exclure par inclusion–exclusion les suites qui laissent au moins un profil découvert. Le minimum est le premier j avec N_j>0. Il vaut aussi la somme, pour 0≤j<nombre de profils, des indicatrices N_j=0 : une fois un recouvrement trouvé, il peut être allongé par répétition. Cette formule donne une deuxième vérification exacte sur les petites instances.

## 4. Pourquoi la version sans restriction peut être difficile

Pour tout graphe H à N sommets, on peut construire N profils binaires de même poids dont **le graphe de conflit est H**. Utiliser une coordonnée pour chaque arête du complément de H. Le profil x_v a un 1 aux coordonnées des arêtes incidentes à v. Compléter chaque profil à un même poids D≥2 par des coordonnées privées distinctes, avec D au moins le degré maximal du complément. Deux profils distincts ont exactement un 1 en commun si leur paire est une arête du complément, zéro sinon. Leurs distances valent respectivement 2D−2 et 2D. Avec r=D−1, les conflits sont donc exactement les arêtes de H.

La décision « trois états suffisent-ils ? » pour des profils binaires explicitement donnés est ainsi NP-complète : l’appartenance à NP se vérifie en testant une coloration, et la difficulté vient de la [3-colorabilité de graphe](https://www.sciencedirect.com/science/article/pii/0304397576900591). **Cette réduction ne prouve pas** la NP-complétude pour la famille spéciale des profils de mots cycliques. Elle interdit de confondre une solution exacte pour chaque instance avec une recette générale rapide.

## Rejouer

```sh
python3 exact_blocks.py --test
python3 exact_blocks.py 11 2 3 2 --partition
python3 exact_blocks.py 23 2 2 3
```
Paramètres : n, q, k, r. Les exemples ci-dessus donnent respectivement 27 et 24 états. Les tests comparent les profils par mots et par circuits, le calcul optimal à une coloration exhaustive indépendante, et les petites instances à l’inclusion–exclusion. Ils vérifient également les 1 024 plongements de graphes sur cinq sommets. Les instances difficiles peuvent prendre un temps exponentiel. Les formules fermées à tous les paramètres et un algorithme polynomial spécialisé pour les profils cycliques ne sont pas établis ici.

Lean : `lake update`, `lake exe cache get`, puis `lake build`. Version et commit mathlib sont épinglés.
