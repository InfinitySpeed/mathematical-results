# Paires binaires : pavage optimal et nombre exact d’états à grande tolérance

On reprend le modèle des requêtes linéaires sur les comptages des blocs d’un mot cyclique binaire de longueur n. Les poids des quatre paires appartiennent à [-1,1] et sont choisis après l’encodage. Soit M(n,r) le nombre minimal d’états pour une erreur absolue au plus r, entier ≥0. Le critère de diamètre du dossier Lean précédent équivaut à partitionner les profils en classes de diamètre ≤2r pour la distance ℓ¹ des comptages. Couvrir ou partitionner donne le même minimum, puisqu’on peut attribuer chaque profil à un des ensembles qui le couvrent.

## Constante asymptotique exacte, pour toute tolérance entière

Posons s=⌊r/2⌋ et
```
A_r = (s+1)(r+1) − ⌊(s+1)²/2⌋.
```
Pour n≥2 et N=n+2r+2s, on a
```
ceil((floor(n²/4)+2)/A_r) ≤ M(n,r) ≤ floor(floor(N²/4)/A_r)+2 .
```
En particulier, uniformément en n et r, M(n,r)=n²/(4A_r)+O(n/(r+1)+1). Pour chaque r fixé, la constante de tête 1/(4A_r) est optimale. Par exemple r=2 : A₂=4, M(n,2)=n²/16+O(n) ; r=4 : A₄=11, M(n,4)=n²/44+O(n).

### Profils et métrique

Tout profil est (a,b,b,c), a+2b+c=n. Pour b≥1, il est réalisé par un tour eulérien du graphe à deux symboles ; pour b=0, seuls les deux profils monochromes sont réalisables. Dans les coordonnées entières (b,j) avec j=a+b, les profils non monochromes sont exactement 1≤b≤⌊n/2⌋, b≤j≤n−b, au nombre de ⌊n²/4⌋. La moitié de la distance ℓ¹ est
```
d((b,j),(b',j')) = max(2|b−b'|, |j−j'|+|b−b'|).
```
En effet a,c,2b ont somme fixe, donc |Δa|+|Δc|+|2Δb|=2 max(|Δa|,|Δc|,2|Δb|), et max(|Δj±Δb|)=|Δj|+|Δb|.

### Taille maximale d’une fibre de diamètre r

Une fibre occupe au plus s+1 rangées consécutives, éventuellement avec des trous. Si sa portée verticale est h≤s, apparier les rangées symétriques i,h−i. Pour deux rangées non vides séparées de δ, leurs effectifs totalisent au plus 2(r−δ+1) : les deux distances entre extrêmes imposent que la somme des deux largeurs soit au plus 2(r−δ). La même borne tient si l’une est vide, car une seule rangée contient au plus r+1 et 2δ≤r. Une rangée médiane non appariée contient au plus r+1. Au total la taille est au plus (h+1)(r+1)−Σ_{i=0}^h |2i−h|. La somme vaut ⌊(h+1)²/2⌋ ; la borne croît pour h≤s. Elle donne A_r.

### Pavage atteignant la borne

Construire un motif P sur les rangées b=0,…,s, de largeur w_b=r+1−|2b−s|. Les abscisses j sont les w_b entiers commençant à −⌊w_b/2⌋. Les largeurs ont toutes la même parité, donc les intervalles sont centrés en un même point (0 ou −1/2). Le diamètre est au plus r car entre deux rangées la portée horizontale maximale est (w_b+w_c)/2−1, et |2b−s|+|2c−s|≥2|b−c|. Ce motif a A_r points.

Il représente exactement une fois chaque classe modulo le réseau suivant, donc ses translatés pavent Z². On utilise des coordonnées (j,b) dans cette description du réseau.

* Si s=2h−1, poser a=2(r+1−h). Les générateurs sont (a,0) et (a/2,h). Pour une rangée résiduelle u modulo h, les rangées u et u+h du motif ont des largeurs dont la somme vaut a, et la réduction modulo le réseau décale leurs centres de a/2. Leurs intervalles de même parité sont complémentaires sur le cercle Z/aZ.
* Si s=2h, poser A=A_r et τ=2r−2h+1. Les générateurs sont (A,0) et (−τ,1). Les centres des intervalles réduits sont à une demi-unité commune près bτ modulo A. Parcourir les rangées dans l’ordre b→b+h+1 modulo 2h+1. Pour b<h le pas entre centres est (h+1)τ≡r−h (mod A), égal à la demi-somme des deux largeurs. Pour b≥h le pas est −hτ≡r+1−h (mod A), de nouveau la demi-somme des largeurs. Les pas positifs totalisent A ; les intervalles se succèdent sans trou ni recouvrement. Le cas h=0 est directement une seule rangée de longueur A.

Pour couvrir les profils non monochromes, prendre les pavés qui les rencontrent. Tout point d’un tel pavé est dans la région élargie b≥1−s, j−b≥−r, n−j−b≥−r, vu le diamètre r. La translation b'=b+s, j'=j+r+s identifie cette région au triangle des profils non monochromes de longueur N=n+2r+2s. Les pavés sont disjoints, chacun à A_r points. Ajouter les deux monochromes comme singletons donne la majoration. La minoration suit du nombre de profils et de la capacité maximale d’une fibre.

## Nombre exact dans la moitié haute des tolérances

Pour n≥4 et r≥⌊n/2⌋, poser
```
T(n) = floor(2n/3) − 1[n ≡ 3 ou 5 (mod 6)] .
```
Alors M vaut :
- 1 si r≥n ;
- 2 si n est impair et r=n−1 ;
- 3 si T(n)≤r<n, hors le cas précédent ;
- 4 si ⌊n/2⌋≤r<T(n).

**Preuve.** Dans les coordonnées de somme n (a,c,t=2b), d est la plus grande différence absolue d’une coordonnée. Les monochromes sont (n,0,0) et (0,n,0), à distance n. Si n est impair, tous les autres écarts sont au plus n−1 : à r=n−1 une partition en deux classes suffit. Pour les autres r<n, trois points sont incompatibles deux à deux : les deux monochromes et (0,0,n) en longueur paire, ou (1,0,n−1) en longueur impaire et à r<n−1.

Quand n est pair, classer les points par la plus grande coordonnée (avec départage arbitraire) donne trois fibres de diamètre ≤n−⌈n/3⌉. Il existe un profil valide dont la plus grande coordonnée vaut ⌈n/3⌉ (choisir t pair et répartir le reste aussi également que possible). Ce point est à distance au moins n−⌈n/3⌉ des trois sommets : sous ce seuil, une quatrième classe est nécessaire.

Quand n est impair, poser M*=min max(a,c,t+1) sur les profils non monochromes. Pour n=6m+1, 6m+3, 6m+5 on obtient respectivement 2m+1, 2m+2, 2m+3 : un entier U est admissible si t pair peut satisfaire max(2,n−2U)≤t≤U−1, car a et c doivent chacun être au plus U. Classer par le maximum de (a,c,t+1), en donnant priorité à a,c en cas d’égalité. Les classes de a,c ont diamètre ≤n−M*. Dans la troisième, M*−1≤t≤n−1 ; quand t=M*−1, a,c≤M*−1≤n−M*, et quand t≥M*, a+c≤n−M*. Son diamètre est donc au plus n−M*. Un profil atteignant M* est à distance au moins n−M* des trois points incompatibles précédents (utiliser la coordonnée t pour le troisième). Cela donne exactement T(n)=n−M*.

Enfin, quatre états suffisent à r=⌊n/2⌋ : classer selon une coordonnée ≥⌈n/2⌉, ou dans une quatrième classe lorsque les trois sont ≤⌊n/2⌋. Les intervalles de coordonnées dans chaque classe ont largeur ≤⌊n/2⌋.

La preuve finie ne donne pas une formule exacte pour **toutes** les petites tolérances, ni pour les blocs de longueur k>2. Elle donne la constante asymptotique exacte pour toutes les tolérances fixées à k=2, avec un contrôle uniforme du bord, ainsi que l’optimum fini complet pour r≥⌊n/2⌋. Le formalisme général des types cycliques est classique : [Jacquet, Knessl et Szpankowski](https://dmtcs.episciences.org/en/articles/2768). Pas de revendication d’antériorité pour le pavage.
