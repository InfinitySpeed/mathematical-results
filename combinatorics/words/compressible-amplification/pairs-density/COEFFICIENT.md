# Erreur quelconque : coefficient optimal pour les paires binaires

On encode un mot cyclique binaire de longueur n avant de connaître un poids dans [-1,1] pour chacune des quatre paires. Soit S(n,r) le nombre d'états nécessaire pour garantir l'erreur entière r≥1. Posons

    m = plancher(r/2)
    K = (m+1)(r+1) − plancher((m+1)^2/2).

Alors, avec une constante absolue dans le terme d'erreur,

    S(n,r) = n²/(4K) + O(n/r + 1).

En particulier, le coefficient dominant est exactement 1/(4K) pour toute erreur fixée. Si r tend vers l'infini tout en restant négligeable devant n, alors S(n,r) est équivalent à (2/3)(n/r)^2. Il ne s'agit pas d'une expression fermée du nombre fini pour toute erreur ; le cas fini r=2 est distinct et résolu dans l'autre note.

## 1. Capacité exacte d'un groupe

Écrivons a pour le nombre d'occurrences de 01, qui égale celui de 10, et v=a+#00. Les histogrammes autres que les deux mots constants correspondent bijectivement aux points entiers 1≤a≤plancher(n/2), a≤v≤n−a. La moitié de la distance L1 entre deux histogrammes est

    d = max(2|Δa|, |Δa+Δv|, |Δa−Δv|).

Un groupe est admissible exactement quand toutes les distances sont ≤r, par l'argument des signes et du milieu des scores. Il tient donc dans des bandes de largeur m pour a et r pour a+v et a−v. Après translation en a, les lignes sont j=0,...,m. Si les deux autres bandes commencent aux entiers b et c, la longueur de leur intersection sur la ligne j est max(0,r+1−|2j−(b+c+r)|). Il suffit de chercher B=b+c+r entre 0 et 2m (le rapprocher de cet intervalle ne réduit aucune longueur). Alors 2m≤r, et le maximum de la somme des longueurs est atteint à une médiane B=m. La somme des écarts |2j−m| est plancher((m+1)^2/2). Cela prouve que le plus grand groupe a K points et qu'il est réalisé par le patron T dont la ligne j est

    max(−j,j−m) ≤ v ≤ min(r−j,r+j−m).

## 2. Pavage du réseau entier par le patron maximal

Toutes les lignes de T portent des intervalles de même centre (r−m)/2. Ci-dessous, les intervalles sont traités comme des rangées de cases de largeur 1, pour parler de leurs extrémités sans ambiguïté.

**m=2h+1 impair.** Posons a=h+1 et c=2(r−h). Prenons le réseau engendré par (a,c/2) et (0,c), de déterminant ac=K. Pour chaque 0≤j<a, les lignes j et j+a sont les seules dans leur classe horizontale modulo a. Leurs longueurs s'additionnent à c, et le décalage vertical relatif modulo c est c/2. Les deux intervalles occupent donc exactement une fois toutes les classes verticales modulo c. Le patron donne un représentant de chacune des K classes du quotient : ses translatés par le réseau pavent le plan entier.

**m=2h pair, h≥1.** Écrivons r=4h+s avec s∈{0,1} et A=6h+2s+1. Utilisons la classe v+Aj modulo K. L'ordre des lignes par pas h+1 modulo 2h+1 parcourt toutes les lignes. Quand le pas est j→j+h+1 sans retour, l'écart de leurs centres transformés modulo K est (h+1)A−K=r−h. Quand le pas est j→j−h, l'écart vaut K−hA=r−h+1. Ce sont exactement les demi-sommes des longueurs successives, car les distances des deux indices au milieu h s'additionnent à h+1 dans le premier cas et à h dans le second. Les intervalles se suivent donc sans chevauchement ni trou sur le cercle de K cases. Le patron est de nouveau un système complet de représentants, cette fois pour le noyau de (j,v)→v+Aj modulo K.

**m=0.** Le patron est un seul intervalle vertical de r+1 entiers, ce qui donne immédiatement un pavage.

## 3. Application aux histogrammes finis

La capacité K donne immédiatement la borne inférieure. Pour la borne supérieure, on prend une classe par tuile touchant la région des histogrammes non constants, plus au plus deux classes pour les mots constants. Une tuile touchant cette région se trouve au plus à r de celle-ci dans chaque coordonnée. Toutes les tuiles non entièrement intérieures sont donc contenues dans une bande d'épaisseur O(r) autour des trois bords de la région triangulaire. Cette bande contient O(nr+r²) points entiers, uniformément en n et r. Les tuiles sont disjointes et chacune contient K points ; comparer leur nombre total à plancher(n²/4)/K donne une erreur O((nr+r²)/K+1)=O(n/r+1). Enfin K est équivalent à 3r²/8 quand r grandit. Cela donne les deux affirmations.

Contrôle supplémentaire : les classes de réseau ont été calculées pour les 301 tolérances entières de 0 à 300 ; les 3 431 626 représentants du total ont tous passé le test d'unicité. Ce contrôle n'intervient pas dans la preuve. Pas de revendication d'antériorité ni de formalisation Lean.
