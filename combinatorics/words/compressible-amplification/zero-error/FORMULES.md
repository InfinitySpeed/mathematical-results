# Formules exactes pour la compression sans erreur

Pour un mot cyclique de longueur n sur q symboles, on veut un seul encodage permettant de restituer tous les scores additifs sur les blocs de k lettres. À erreur nulle, deux mots peuvent partager un état exactement quand ils ont le même histogramme des blocs : une requête qui donne le poids 1 à un seul bloc et 0 aux autres lit directement son comptage. Le minimum C(n,q,k) est donc le nombre d’histogrammes distincts.

## 1. Formule générale : tout q, k, n, sans erreur

Dans le graphe orienté de de Bruijn des (k−1)-blocs, prendre V pour l’ensemble des sommets et traiter chaque k-bloc comme une arête dirigée de son préfixe vers son suffixe. Les histogrammes sont les multiplicités des arêtes d’un circuit eulérien : entiers non négatifs, équilibrés à chaque sommet, et support non vide connexe. Réciproquement, l’équilibre et la connexité faible du support permettent de parcourir toutes les arêtes d’un circuit fermé. La lecture de ce circuit redonne un mot cyclique, même pour k>n en lisant périodiquement. Voir les [types de Markov cycliques](https://dmtcs.episciences.org/en/articles/2768) pour le cas classique des paires.

Pour W⊆V, soit
```
F_W(z) = CT_X Π_{u→v, u,v∈W} (1−z X_v/X_u)^(−1).
```
CT signifie garder le coefficient où tous les exposants des X valent zéro. Le coefficient de z^n compte donc les multiplicités équilibrées de masse n sur le sous-graphe induit par W, sans imposer la connexité.

Pour W non vide, soit Π(W) l’ensemble des partitions de W en blocs non vides. Alors
```
C(n,q,k) = [z^n] Σ_{∅≠W⊆V} Σ_{π∈Π(W)}
                 (−1)^(|π|−1)(|π|−1)! Π_{U∈π} F_U(z),   n≥1.
```
C’est un calcul de coefficients, sans recherche sur les encodages. En effet, sur W, un comptage équilibré induit sa partition en composantes, en comptant les sommets isolés comme des composantes singleton. Il apparaît dans le terme associé à π exactement si π rassemble ces composantes sans les couper. La somme des coefficients de Möbius sélectionne ceux qui ont une seule composante. En sommant sur W, chaque comptage de masse positive et de support connexe est retenu exactement une fois, pour son ensemble de sommets actifs.

### Formule à nombre fixe de termes quand n varie

Poser v=q^(k−1), d=q^k−v et P=ppcm(1,…,v). Pour q,k fixés, C(n,q,k) est donné par un polynôme de degré d sur chaque classe de n modulo P. P est un **majorant de période**, pas nécessairement la période minimale.

Preuve : fixer un support d’arêtes non vide et connexe susceptible de porter un flux strictement positif. Les flux réels équilibrés, non négatifs et de masse 1 sur ce support forment un polytope rationnel. Ses sommets sont les circuits simples normalisés par leur longueur : tout flux équilibré est une combinaison non négative de circuits simples (on extrait successivement un circuit de son support, jusqu’à épuisement), et un flux sur un seul circuit simple est extrémal par conservation en chaque sommet. Les dénominateurs divisent P. Les flux de support exactement égal au support choisi sont les points intérieurs relatifs du polytope dilaté par n, car il existe un flux strictement positif sur ce support. Le théorème d’Ehrhart et sa réciprocité donnent un quasi-polynôme pour ces points, de période divisant P ; voir [Ehrhart, publications originales](https://icps.u-strasbg.fr/~clauss/Ehrhart_pub.html) et [Macdonald, réciprocité](https://doi.org/10.1112/jlms/s2-4.1.181). La somme sur les supports conserve la période. Le polytope du graphe complet a dimension q^k−v : l’incidence a rang v−1 et la contrainte de masse est indépendante. Il est plein dans cet espace affine parce que la circulation uniforme est strictement positive ; sa contribution donne le degré exact d. Tous les autres polytopes sont des faces.

En particulier, écrire n=ρ+P t avec 1≤ρ≤P. Calculer une fois les d+1 coefficients-base C(ρ+iP,q,k) par la formule de coefficients ci-dessus. La formule valable pour toute longueur est ensuite
```
C(n,q,k)=Σ_{j=0}^d binom(t,j)
            Σ_{i=0}^j (−1)^(j−i) binom(j,i) C(ρ+iP,q,k).
```
C’est l’interpolation par différences finies. Le coût de préparation peut toutefois être élevé lorsque k grandit.

## 2. Formule particulièrement simple pour les triplets binaires

Pour tout n≥1 :
```
C(n,2,3) = floor((n^4 + 46 n^2)/288 + (3 si n pair, 5/2 si n impair)).
```
Exemples : C(100,2,3)=348822 ; C(1000,2,3)=3472381947.

Preuve. Les sommets sont 00,01,10,11. Appelons x les multiplicités égales de 001 et 100, et y celles de 011 et 110. Les multiplicités de 010 et 101 diffèrent de x−y ; elles sont donc u+(x−y)_+ et u+(y−x)_+, pour un unique u≥0. Ces six arêtes non boucles ont masse 3 max(x,y)+min(x,y)+2u. La boucle 000 est libre si x>0 et doit être absente sinon ; la boucle 111 obéit à la règle symétrique avec y. L’exception où toutes les arêtes non boucles sont absentes correspond aux deux mots monochromes. Dans les autres cas ces règles rendent le support connexe : le noyau 01,10 est lié soit directement, soit via le circuit qui passe par 00 et 11.

Séparer les cas x=y=0, exactement un des deux positif, ou les deux positifs, et sommer sur u, les deux boucles, la plus petite valeur de x,y et leur différence. On obtient
```
Σ_{n≥1} C(n,2,3) z^n =
  2z/(1−z) + z²/(1−z²)
  + 2z³/((1−z³)(1−z²)(1−z))
  + z⁴(1+z³)/((1−z⁴)(1−z³)(1−z²)(1−z)²).
```
La décomposition en fractions simples, ou la multiplication par le dénominateur commun, donne pour n≥1 :
```
C(n,2,3) =
 (n⁴+46 n²)/288
 + [3943 + 513(−1)^n
         + 216(1[n≡0 mod4]−1[n≡2 mod4])
         + 256(2 si 3|n, −1 sinon)]/1728.
```
Si n est pair, la correction est strictement supérieure à 2 et au plus 3 : son numérateur est au moins 3984 et au plus 5184. Puisque C est entier, la différence entre le terme principal augmenté de 3 et C est dans [0,1), ce qui donne l’arrondi. Si n est impair, la correction est comprise entre 3174/1728 et 3942/1728, strictement entre 3/2 et 5/2 ; le même raisonnement avec 5/2 s’applique.

## 3. Limite actuelle et petite amélioration avec erreur

Ces formules ferment **r=0** pour tout alphabet et toute taille de bloc. Elles ne donnent pas la formule à r>0 : il faut alors regrouper des histogrammes, pas seulement les compter.

Pour les paires binaires à tolérance 3, on obtient néanmoins la borne inférieure analytique suivante pour n≥4, avec m=floor(n/2) :
```
M(n,2,3) ≥ 2+floor(m(m+1)/6).
```
Dans les coordonnées (b,j) du travail précédent, marquer les cases non monochromes de parité b+j paire. La ligne b en contient exactement m−b+1, que n soit pair ou impair. Une classe admissible couvre au plus trois marques : elle occupe au plus deux rangées ; si elle avait deux marques sur chacune, les marques seraient espacées de deux sur chaque rangée, leurs abscisses initiales auraient des parités opposées et l’écart horizontal croisé serait au moins trois, trop grand. Sur une seule rangée l’écart maximal trois empêche aussi quatre marques. Les deux monochromes imposent deux états distincts et chacun peut accueillir au plus une marque de la rangée adjacente. Il reste au moins m(m+1)/2−2 marques à répartir par trois, ce qui donne la borne. Une borne supérieure assortie pour toute longueur n n’est pas établie ici.

## Rejeu

`python3 check.py` compare la formule des triplets aux coefficients de la série et à l’énumération des mots à petite taille, et compare indépendamment l’inversion par composantes au comptage de mots sur plusieurs alphabets et tailles de bloc. La preuve générale n’est pas formalisée intégralement dans Lean. Pas de revendication d’antériorité pour la formule.
