# Compression avec erreur : formule exacte à ±1 et limite générale

Pour un alphabet de taille q, un mot cyclique de longueur n et des blocs de k lettres, notons M(n,q,k,r) le nombre minimal d’états d’un encodage indépendant des poids. Pour chaque bloc, sa contribution à la somme est un poids dans [-1,1]. Le décodeur doit restituer la somme à erreur absolue au plus r. Les regroupements admissibles sont exactement les familles d’histogrammes de diamètre ℓ¹ au plus 2r : la différence maximum des scores est la distance ℓ¹, atteinte en choisissant les signes, et le milieu des scores extrêmes est un décodeur.

## 1. Formule exacte à ±1, alphabet binaire et toute taille de bloc

Pour k≥2, représenter les k-blocs comme arêtes entre préfixes et suffixes de longueur k−1. Les histogrammes sont des circulations entières de masse n dont le support non vide est connexe. C’est la description des [types de Markov cycliques](https://dmtcs.episciences.org/en/articles/2768), étendue au graphe des blocs. La connexité autorise un circuit eulérien qui fournit le mot.

Deux histogrammes distincts ont une distance ℓ¹ au plus 2 uniquement lorsque leur différence est `e_a−e_b`, un déplacement d’une occurrence. Pour que ce déplacement soit équilibré, les deux arêtes doivent avoir la même colonne d’incidence. Les colonnes non nulles sont distinctes : le couple préfixe-suffixe détermine l’arête. Ainsi seules les boucles peuvent échanger une occurrence, c’est-à-dire les blocs formés d’un unique symbole répété. Les histogrammes dont les comptes hors boucles diffèrent ne se mélangent jamais à ±1.

Pour j≥1 et s=0,1,2, soit B_s(j) le nombre de profils équilibrés non négatifs sur les arêtes non boucles, de masse j, dont le support est connexe et contient exactement s des deux sommets portant les boucles. Ces nombres se calculent avec la formule sans erreur sur le sous-graphe sans boucles (ou par extraction de coefficients et inversion par composantes). Alors pour n≥2 :
```
M(n,2,k,1) =
  2 + B_0(n) + Σ_{j=1}^n [ B_1(j) + B_2(j) ceil((n−j+1)/2) ] .
```
En effet, les deux monochromes sont seuls. Pour un profil non nul hors boucles, aucune boucle n’est utilisable quand s=0, donc seule j=n contribue. Si s=1, tous les n−j comptages restants vont sur l’unique boucle admise. Si s=2, les répartitions sont indexées par 0,…,n−j et le diamètre imposé permet exactement deux indices successifs dans un même état. Il faut et il suffit de ceil((n−j+1)/2) états. Le cas n=1 vaut 1. Pour k=1, l’ancien résultat direct donne ceil((n+1)/2).

### Cas fermé des triplets binaires

Pour n≥2, le minimum vaut
```
floor((2 n^4 + 4 n^3 + 188 n^2 − 6 n + 9 (−1)^n (6n+35) + 3168)/1152).
```
Pour 100 lettres, 178722 états ; pour 1000 lettres, 1739746572 états.

Preuve : écrivons x les multiplicités de 001 et 100, y celles de 011 et 110, et u la plus petite des multiplicités de 010 et 101. La masse non boucle est 3 max(x,y)+min(x,y)+2u. Les deux sommets de boucle sont actifs exactement quand x>0 et y>0 respectivement. Dans le cas x,y>0, la série pour les n−j occurrences restantes au lieu de 1/(1−z)^2 devient
```
Σ_{L≥0} ceil((L+1)/2) z^L = 1/((1−z)^2(1+z)).
```
La série dont on extrait M pour n≥2 est donc
```
F(z) = 2z/(1−z) + z²/(1−z²)
     + 2z³/((1−z³)(1−z²)(1−z))
     + z⁴(1+z³)/((1−z⁴)(1−z³)(1−z²)(1−z)^2(1+z)).
```
Le coefficient d’indice n≥1 est P(n) + a(n), avec
```
P(n) = n⁴/576 + n³/288 + 47n²/288 − n/192 + (−1)^n(6n+35)/128,
a(n) = 7927/3456 + [1,−1,−1,1][n mod 4]/16
                 + [10,−2,−8][n mod 3]/27.
```
Cette identité se vérifie en multipliant les séries par leur dénominateur commun. La correction est strictement entre 7/4 et 11/4. Comme le coefficient est entier, il vaut floor(P(n)+11/4).

## 2. Formule asymptotique générale avec tolérance fixe

Supposons désormais q≥2 et k≥1 fixés. Poser d=q^k−q^(k−1). Soit Λ le réseau des circulations **entières de masse nulle** (les différences entre des histogrammes de même masse). Choisir un arbre couvrant dans le graphe sous-jacent et une boucle distinguée. Les d coordonnées hors arbre et hors boucle distinguée sont des coordonnées entières libres : les équations d’incidence donnent les flux des arêtes de l’arbre par élimination feuille par feuille, et la contrainte de masse détermine la boucle. Soit P le polytope des circulations non négatives de masse 1, translaté par moins une copie de la boucle distinguée et exprimé dans ces coordonnées. Sa dimension est d, puisque la circulation uniforme est strictement positive. Écrivons V pour son volume (un cube unité des coordonnées libres vaut 1).

Dans Λ ≃ Z^d, définir A_r(L) comme le minimum de classes de diamètre ℓ¹ au plus 2r (dans les coordonnées d’arêtes d’origine) qui couvrent le cube entier {0,…,L−1}^d de coordonnées libres. Ces cubes sont des problèmes locaux indépendants de n. Poser R=floor(r). Une paire admissible diffère d’au plus R dans chaque coordonnée libre : une différence de masse nulle a chaque entrée bornée en valeur absolue par la moitié de sa norme ℓ¹. Alors la constante ρ_r existe et satisfait, pour chaque L≥1,
```
A_r(L)/(L+R)^d ≤ ρ_r ≤ A_r(L)/L^d.
```
La formule pour la longueur n est
```
M(n,q,k,r) = V ρ_r n^d + O_{q,k,r}(n^(d−1/2)).
```
Cela donne le **coefficient exact** du terme dominant pour tout q,k,r fixés, sous la forme d’une constante calculable à précision relative certifiée. La largeur relative de la fourchette est contrôlée par le facteur (1+R/L)^d. Ce n’est pas une formule fermée en n pour le minimum fini à tout r.

**Preuve des bornes locales.** Pour majorer A_r(N), paver Z^d avec des cubes de côté L et réutiliser un recouvrement local. Pour le minorant, disposer des cubes de côté L à pas L+R. Une classe ne peut rencontrer deux cubes : dans une coordonnée, la distance entre leurs points est au moins R+1. Diviser par N^d et passer à limsup/liminf, à L fixé. En choisissant ensuite L le long d’une sous-suite qui réalise la liminf, le majorant force limsup≤liminf. La limite est ρ_r et les deux bornes tiennent.

**Passage aux mots.** Après translation par n fois la boucle distinguée, les profils réalisables sont compris entre les points entiers de l’intérieur de nP et tous les points entiers de nP. Les points intérieurs ont toutes les multiplicités strictement positives : le support est donc connexe. Un pavage de cubes de côté L rencontrant nP donne un majorant ; les cubes à pas L+R contenus dans son intérieur donnent un minorant. Pour un pas s≤n, le nombre de cellules d’une grille de pas s qui touchent une facette de nP est O_{q,k}((n/s)^(d−1)) : le volume de leur bande d’épaisseur O(s) est O_{q,k}(n^(d−1)s). Le comptage des deux grilles est donc V(n/s)^d à cette erreur près. Avec L du même ordre que √n pour r fixe, les rapports de densité et l’erreur de bord donnent le résultat. Enfin ρ_r est positif : une classe est contenue dans un cube de côté R+1 par coordonnée, donc contient au plus (R+1)^d points.

### Constante explicite à ±1 pour tout alphabet

On a exactement ρ_1=1/q, donc
```
M(n,q,k,1) = C(n,q,k)/q + O_{q,k}(n^(d−1)).
```
En effet, tout mouvement compatible est un déplacement d’une unité entre deux boucles. Par rapport à un profil fixé, deux déplacements distincts restent compatibles l’un avec l’autre seulement s’ils ont la même boucle de départ ou la même boucle d’arrivée. Une famille de tels déplacements a donc un départ commun ou une arrivée commune (si deux départs diffèrent, ces deux mouvements imposent leur arrivée à tous les autres). Avec le profil fixé, la classe comporte au plus q éléments.

Cette borne est atteinte par un pavage du réseau : numérotant les boucles de 0 à q−1, prendre le groupe de q points S={e_i−e_0}. Ce sont des représentants uniques des résidus du morphisme x↦Σ i x_boucle(i) modulo q. Les translations de S par le noyau du morphisme partitionnent Λ en classes légales de taille q. Pour nP, seules les classes à distance bornée du bord sont tronquées, et les profils irréalisables sont eux aussi sur le bord. Ceci améliore l’erreur à O(n^(d−1)).

## 3. Quand la tolérance grandit avec n

Soit ρ_* la densité analogue dans R^d : couvrir les cubes réels par des ensembles de diamètre d’arêtes au plus 2. Les preuves par cubes espacés et pavés donnent de nouveau une limite, positive et finie. Pour C=max_{u,v∈[0,1]^d} ||u−v||_arêtes, restriction d’un recouvrement réel au réseau et remplacement de chaque point du réseau par son cube unité donnent
```
ρ_* / (r+C/2)^d ≤ ρ_r ≤ ρ_* / r^d,   r>0.
```
Les classes du premier recouvrement continu peuvent être les unions des cubes unité ; leur diamètre croît d’au plus C. Avec L de l’ordre de √(nr) dans les mêmes inégalités de bord :
```
M(n,q,k,r) = V ρ_* (n/r)^d · [1+O_{q,k}(1/r+√(r/n))]
```
dès que r→∞ et r=o(n), à q,k fixés.

Pour une erreur proportionnelle à la taille, définir N_P(α) comme le nombre minimum d’ensembles de diamètre d’arêtes ≤2α qui recouvrent le polytope réel P. Alors, pour tout α>0 fixé,
```
M(n,q,k,ceil(αn)) = N_P(α) pour tout n assez grand.
```
En effet, les profils normalisés sont denses dans P à O_{q,k}(1/n) près : déplacer un point de P de O(1/n) vers le flux uniforme, puis arrondir ses coordonnées libres sur la grille 1/n. En choisissant la constante du déplacement assez grande, toutes les arêtes restent strictement positives après arrondi, donc le profil résultant est réalisable. Restriction des recouvrements et épaississement des classes donnent N_P(r/n+C'/n)≤M≤N_P(r/n). Enfin le nombre de classes nécessaires est continu par la droite comme fonction entière du diamètre : sur une suite de rayons décroissant vers α, attribuer des classes aux points d’un dense dénombrable, extraire une sous-suite diagonale où chaque classe attribuée se stabilise, puis prendre les fermetures. L’inégalité de diamètre passe à la limite. Pour une erreur arrondie vers le bas, un saut à α peut demander un traitement séparé.

Les trois régimes donnent des descriptions générales lorsque q,k sont fixés. En dehors de ±1 en binaire et des cas précédemment fermés, le nombre exact à longueur finie n’est pas donné par une formule fermée ici : les constantes de recouvrement restent à calculer ou à simplifier dans de nombreux cas. Pas de revendication d’antériorité.

## Contrôles

`python3 check.py` reproduit le calcul des triplets par la série et par énumération de mots, la partition en q classes de représentants sur plusieurs alphabets et ordres, ainsi que 20 petits recouvrements entiers exacts des cubes. La preuve générale ci-dessus n’a pas été entièrement formalisée dans Lean.
