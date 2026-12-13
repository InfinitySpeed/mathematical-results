# Why the late order 953 fails: the Bolza configuration

Set $i^2=-1$ and take affine roots $W=\{0,1,-1,i,-i\}$; with infinity attached the six projective points are the branch set of the Bolza curve $y^2=x(x^4-1)$. At $q=953$ we can take $i=442$ (indeed $442^2\equiv-1$), and every difference between two distinct prescribed roots is a square, so $W$ is a clique. It has **no common neighbor**. The same phenomenon occurs at $q=569$, with $i=86$. The verifier can check the missing all-positive histogram directly by modular squaring; an independent short verification is below.

## A three-sum character certificate

The transformations $x\mapsto ix$ and $x\mapsto(x+1)/(x-1)$ preserve the six-point set. They generate an action transitive on the three opposite pairs $\{0,\infty\},\{1,-1\},\{i,-i\}$ and on the twelve adjacent pairs. The first map cycles the four points outside the vertical pair, its square flips the two horizontal axes, and conjugating the flip by the second map allows flipping the other chosen axis; axis permutations follow from the two displayed maps.

If all pairwise projective determinant signs of the roots are positive (as they are for these two clique examples, also for pairs involving infinity), write $r(Ta)=c_aMr(a)$ for a projective map preserving the roots. Since both before and after every pair has sign $+1$, all $\chi(c_a)$ are equal and $\chi(\det M)=1$. A four-root projective character trace is thus unchanged, including its sign, under this symmetry: the witness-coordinate sign and the common coordinate-representative sign each occur four times. The fifteen four-root traces therefore fall into the three equal values for complements of opposite pairs and the twelve equal values for complements of adjacent pairs.

Take representatives $(\infty,0,1,-1)$ and $(\infty,0,1,i)$ respectively, so the two exact traces and the remaining six-root sum are
$$
 E_o=\sum_x\chi(x(x^2-1)),\qquad
 E_a=\sum_x\chi(x(x-1)(x-i)),\qquad
 G=\sum_x\chi(x(x^4-1)).
$$
The signed character expansion for the number $N$ of common outside neighbors simplifies to
$$
32N=q-95+3E_o+12E_a+G.
$$
Here the constant is the 15 even-subset correction and the 80 root-contribution correction (each prescribed root is adjacent to all the others in the clique).

| q | i | opposite sum | adjacent sum | genus-two sum | 32N |
| --- | --- | --- | --- | --- | --- |
| 569 | 86 | −26 | −26 | −84 | 0 |
| 953 | 442 | −26 | −58 | −84 | 0 |

These are exact integer sums over the indicated prime fields, not estimates. For example the normalized affine witness from the generic bitset checker at order 953 is $(0,1,2,443,512)$, the same $W$ after a unit translation. The projective proof explains why so many elliptic terms align; it does not assert that arbitrary failure sets must be of this type.
