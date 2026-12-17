# Paires binaires à tolérance 2 : optimum exact

Pour un mot binaire cyclique de longueur n et toutes les requêtes de la forme « somme des poids des paires », avec quatre poids dans [-1,1] choisis après l’encodage, le nombre minimal d’états à erreur absolue 2 vaut
```
M(n,2) = 2 + ceil((floor(n²/4) − 2)/4), n ≥ 3.
```
Il vaut 1 pour n=1,2. Pour n=100, par exemple, il faut et il suffit de 627 états.

## Borne inférieure

Un profil non monochrome est (a,b,b,c) avec a+2b+c=n et b≥1. Il existe exactement floor(n²/4) profils non monochromes : pour chaque b, a peut prendre n−2b+1 valeurs. Chacun est réalisable, par exemple par un circuit eulérien avec a boucles à 0, c boucles à 1 et b copies de chacune des deux arêtes entre ces symboles. S'y ajoutent les deux profils monochromes.

Deux profils peuvent partager un état seulement si leur distance d, moitié de la distance ℓ¹ des comptages, est ≤2 ; cette condition de diamètre est également suffisante pour une classe entière, car on décode chaque requête par le milieu des scores extrêmes de la classe. Dans les coordonnées (b,j=a+b), d se calcule par max(2|b−b'|, |j−j'|+|b−b'|). On concentre une classe sur une seule rangée (maximum trois points) ou deux consécutives. Dans ce dernier cas la somme des deux largeurs est au plus deux, donc la classe contient au plus quatre points. Les deux monochromes sont à distance n>2 l’un de l’autre. Chacun ne peut partager sa classe qu'avec un seul profil non monochrome, le point de la rangée adjacente à son extrémité. En réservant leurs deux états, il faut donc au moins le nombre annoncé d'autres états de capacité quatre.

## Construction optimale, réduction à 18 patrons fixes

Dans la construction, on renverse l’ordre des rangées et on choisit une origine horizontale au centre. Pour n=2m, les rangées non monochromes successives ont les longueurs 1,3,…,2m−1 et l’intervalle de la rangée i est [-i,i]. Pour n=2m+1, elles ont les longueurs 2,4,…,2m, avec intervalle [-i−1,i]. Les monochromes sont placés sur la rangée m, juste au-delà de cette pyramide. Leur éventuel appariement utilise une extrémité de la rangée m−1.

On pave avec le carré de 2×2, le T horizontal (trois points sur une rangée et leur voisin médian sur la suivante ou la précédente), et, dans quelques bases, des triples horizontaux. Ces motifs ont bien le diamètre voulu.

**Lemme de répétition.** L’ancre d’une tuile est sa plus petite abscisse. À une coupure c, marquer les cases, dans et à droite de cette coupure, déjà occupées par une tuile dont l’ancre est avant c. Si les marques relatives aux coupures c et c+p sont identiques, et que les colonnes c,…,c+p−1 ont une même forme verticale, on peut insérer autant de copies du bloc de longueur p que voulu. Garder les tuiles dont l’ancre est avant c, répéter les tuiles ancrées dans le bloc, et translater celles ancrées après le bloc. Les marques identiques garantissent que les raccords n’ajoutent ni recouvrement ni trou. Le constructeur vérifie ces deux conditions exactement. Chaque insertion couvre uniquement la bande centrale à rangées constantes, puis on recentre horizontalement si nécessaire.

### Longueur paire

Deux rangées centrées de largeurs L,L+2 se pavent exactement pour L≡1 (mod 4). Si L=1 il s’agit d’un T. Sinon déposer deux T aux extrémités de la rangée longue, chacun utilisant une extrémité de la rangée courte. Les deux largeurs restantes sont L−4,L−2 dans l’ordre inverse, d’où une induction.

- Pour m pair, apparier toutes les rangées en commençant par l’apex : les largeurs courtes sont 1,5,9,… . Les deux monochromes sont seuls.
- Pour m impair, apparier les m−3 rangées du haut et traiter les trois du bas. Elles ont initialement des largeurs L,L+2,L+4, L=2m−5. Si L≡1 (mod 8), attribuer les deux extrémités de la dernière rangée aux monochromes. La partie restante comporte une seule tuile de taille trois et des tuiles de taille quatre. Les patrons de base sont L=1,9,17 ; celui de 17 a deux coupures à −3 et 5.
- Si L≡5 (mod 8), attribuer seulement l’extrémité gauche du bas au monochrome gauche. Le reste est pavé en tuiles de taille quatre. Les patrons de base sont L=5,13 ; celui de 13 a des coupures à −6 et 2.

Dans les deux cas, répéter les bandes de largeur 8 donne toutes les valeurs plus grandes de L dans la même classe. Les nombres de tuiles sont exactement les plafonds imposés par la borne inférieure.

### Longueur impaire

Écrivons m=(n−1)/2. Si m≡1,2 (mod 4), attribuer les deux extrémités de la dernière rangée aux monochromes ; le reste se pave en tuiles de taille quatre. Si m≡0,3 (mod 4), on pave tout le triangle sans retirer d’extrémité, sauf pour m=4 où l’on retire deux extrémités et emploie trois tuiles de quatre et deux triples. Les bases complètes ont m=1,2,3,4,8.

Pour passer de m à m+4, conserver le pavage précédent et ajouter les quatre nouvelles rangées. Dans les classes avec retrait, restaurer les deux anciennes extrémités et retirer les deux nouvelles : la région d’extension comporte aussi les deux points restaurés juste au-dessus des quatre nouvelles rangées.

Les valeurs suivantes suffisent à certifier toutes les extensions ; quand il y a une coupure, le second bord est quatre colonnes plus loin. Les petites valeurs sont fournies sans répétition.
```
m mod 4   retrait   extensions de base     base répétée et première coupure
0          non       8                      8,  −5
1          oui       1, 5, 9                 9,  −4
2          oui       2, 6                    6,  −4
3          non       3, 7                    7,  −5
```
Lorsque m augmente de 4, les rangées s’élargissent de 8 colonnes au total : insérer deux copies du bloc. Le haut de la région d’extension (les deux extrémités restaurées, si présentes) est hors du bloc répété. Toutes ces extensions utilisent exclusivement des tuiles de taille quatre.

Pour m≡1,2 (mod 4), m(m+1)≡2 (mod 4), donc retirer deux extrémités réalise exactement le plafond de la borne inférieure. Pour les deux autres résidus, m(m+1)≡0 (mod 4) et la construction sans retrait réalise aussi ce plafond ; la base m=4 avec retrait réalise le même nombre.

## Rejouer

`python3 exact_r2.py` vérifie les patrons entiers de `templates.json`, les raccords et 242 longueurs. Aucun solveur n’est requis pour rejouer. La complétude en n vient de l’induction et des raccords de largeur fixe ci-dessus, pas d’une extrapolation de ces tests. La preuve ne ferme pas la tolérance 3, les autres petites tolérances, ni les blocs plus longs.
