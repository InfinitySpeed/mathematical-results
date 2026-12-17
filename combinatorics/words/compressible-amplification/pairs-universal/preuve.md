# Paires binaires : résultat fini pour chaque longueur et chaque erreur

Ce document prouve un calcul exact pour toutes les valeurs entières n≥1 et r≥0. Il fournit aussi des expressions simples dans plusieurs régions, notamment pour toute erreur au moins égale à la moitié entière de la longueur. La preuve ne suppose pas de limite asymptotique. Elle ne prétend pas disposer d'un polynôme fermé unique dans la région intermédiaire.

## 1. Modèle exact

Le poids de chacune des quatre paires est choisi dans [-1,1] après l'encodage du mot cyclique. Notons a=#01=#10 et v=a+#00. Les histogrammes sont les points entiers 1≤a≤plancher(n/2), a≤v≤n−a, plus les deux points constants (0,0) et (0,n). En posant y=v+a et z=v−a, les points ont 0≤z≤y≤n, y et z de même parité, et la diagonale y=z ne contient que les deux points constants.

Deux histogrammes peuvent partager un état exactement quand

    max(|Δy|, |Δz|, |Δ(y−z)|) ≤ r.

En effet, cette quantité est la moitié de leur distance L1 sur les quatre comptes. Les signes des écarts atteignent ce maximum de séparation des scores, multiplié par deux. Si toutes les paires d'une classe satisfont l'inégalité, le décodeur renvoie le milieu des scores extrêmes pour la requête reçue. Le nombre optimal est donc le minimum de classes admissibles.

## 2. Calcul fini exact et sous-exponentiel

Trier les histogrammes par a, puis par v. Pour tout ensemble U de points encore non traités, prendre son premier point h. Les seules classes à examiner sont les intersections de U avec les boîtes suivantes, toujours contenant h :

    a_h ≤ a ≤ a_h + plancher(r/2),
    α ≤ y ≤ α+r,    y_h−r ≤ α ≤ y_h,
    β ≤ z ≤ β+r,    z_h−r ≤ β ≤ z_h.

Les paramètres α et β sont entiers. Chaque boîte a diamètre au plus r. Réciproquement, toute classe contenant h est enfermée dans une de ces boîtes : choisir les minima de y et de z sur la classe, et noter que a est déjà minimal en h, puisque h est le premier point restant. La classe peut être agrandie à tout U dans sa boîte. Retirer les points ajoutés des classes suivantes ne peut jamais compliquer le problème. Par induction sur |U|, la récurrence exacte est donc

    T(vide) = 0 ;
    T(U) = 1 + minimum des T(U privé des points de la boîte)
               sur les (r+1)² couples α,β autorisés.

C'est une mémoire dynamique constructive : le code n'a besoin d'aucun moteur externe. Lorsque le premier point restant a coordonnée a_h, aucun point d'une couche strictement au-delà de a_h+plancher(r/2) n'a pu être choisi par une boîte précédente. Les couches suivantes sont donc encore entières ; il suffit de mémoriser les points marqués dans la fenêtre des plancher(r/2)+1 couches. Chaque couche compte au plus n+1 points. À facteur polynomial près, cela donne un coût en temps au plus 2^O(nr), pour r≥1 (pour r borné, 2^O(n) plutôt que 2^O(n²)).

Une autre borne est obtenue en partageant les coordonnées a,v en blocs entiers de plancher(r/2)+1 valeurs. Chaque rectangle ainsi formé a diamètre ≤r parce que |Δa|+max(|Δa|,|Δv|)≤2 plancher(r/2). On obtient O((1+n/r)^2) classes pour r≥2. La recherche par profondeur itérée sur les mêmes boîtes, avec cette borne de profondeur, coûte n^O((1+n/r)^2) si r≤n. En combinant les deux méthodes, on obtient, uniformément sur toutes les erreurs, un algorithme exact en temps 2^O(n^(4/3)(log n)^(1/3)) à facteur polynomial près. Le pire régime de cette garantie est autour de r=(n log n)^(1/3). Cela clôt le calcul fini au sens algorithmique ; ce n'est pas une garantie de temps polynomial dans tous les cas.

## 3. Formule fermée : toutes les grandes tolérances

Pour n≥3 et r≥plancher(n/2), la réponse est exactement :

- 1 si r≥n ;
- 2 si n est impair et r=n−1 ;
- 3 si l'une des deux conditions précédentes ne s'applique pas et si 3r≥2n−2 (n pair) ou 3r≥2n−4 (n impair) ;
- 4 sinon.

**Preuve.** Pour r≥n, n'importe quelle paire est compatible. Si n est impair et r=n−1, les deux mots constants sont incompatibles entre eux, mais les régions y≤n−1 et z≥1, chacune de diamètre ≤n−1, couvrent tout le domaine.

Dans les autres cas avec r<n, trois points sont deux à deux incompatibles : A=(0,0), B=(n,n), C=(n−(n modulo 2),0). Les classes de A et B ne peuvent accueillir, respectivement, que les points y≤r et z≥n−r. Ces régions sont elles-mêmes de diamètre au plus r. Les points restant à couvrir ont y≥r+1, z≤n−r−1. Les variations de y et z sur ce reste ont chacune largeur au plus r.

Si la variation de g=y−z sur le reste est au plus r, ce reste est une troisième classe et la preuve est terminée. Son maximum est n−(n modulo 2), atteint en C. Son minimum est le plus petit entier pair supérieur ou égal à 2r−n+2 (toujours réalisable en ajustant de zéro ou un les extrémités, dans les cas considérés). Comparer ces deux valeurs donne exactement les conditions sur 3r. Si la variation excède r, un point où g est minimal est incompatible avec A, B **et** C, donc quatre classes sont nécessaires. Quatre suffisent : partager le reste en g≤r et g>r. Les différences de y et z y sont déjà limitées par r et les deux nouvelles plages de g ne dépassent pas r.

En particulier : à 100 lettres il faut 4 états à ±50 et 3 à partir de ±66 tant que r<100. À 101 lettres, il faut 4 à ±65, 3 à ±66, 2 à ±100 et 1 à ±101.

## 4. Autres expressions fermées

- r=0 : plancher(n²/4)+2. Compter les histogrammes.
- r=1 et n≥2 : m(m+1)/2+2 avec m=plancher(n/2). Deux lignes distinctes ne peuvent partager une classe. Dans chaque ligne ordinaire, prendre les points par paires consécutives, et traiter les deux mots constants séparément.
- r=2 : pour n≥3, plafond((plancher(n²/4)+6)/4). Le pavage et ses petits patrons sont donnés dans le fichier séparé Amplification-paires-erreur-2.zip, déjà livré. Sinon un état suffit.

La récurrence de la section 2 reste valable pour tout n,r, y compris les paramètres intermédiaires non couverts par ces formes fermées. Le calcul dans le code la compare, sur de petits cas, aux raccourcis et à une deuxième méthode de recherche. Le résultat écrit n'est pas une formalisation Lean.
