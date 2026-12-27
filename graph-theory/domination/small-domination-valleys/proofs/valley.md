# Construction and proof
Indices are cyclic modulo 30. Put 16 bare core vertices in each B_i. Put a_i vertices in A_i, with
`a = [50,49,50,50,50,49,50,50,49,50,50,49,50,50,50,49,50,50,49,50,50,49,50,50,50,49,50,50,49,50]`.
Join each A-core vertex to two private leaves. For each pair from A_i and B_(i−1) or B_i add one incidence vertex adjacent exactly to those two cores. The bipartite graph has only these edges; the split graph also makes the entire core a clique. Write A=1491, B=480 and E=47712. Total E+3A+B=52665. Each bare B-core has degree a_i+a_(i+1)∈{99,100}; the A-cores have degree 34.

A set is admissible if it dominates all leaves and incidence vertices. For omitted A-cores X and B-cores Y, put r=|X|, s=|Y|, and h equal to the number of core pairs with one endpoint in each omitted set that have an incidence vertex. The generating polynomial for this omission pattern is
`x^(A+B+r−s+h) (1+x)^(E+2A−2r−h)`.
In the split graph every admissible set dominates the cores: a selected core dominates the clique; when none is selected, all leaves and incidence vertices are forced and cover every core. The formula is equation (5) in the baseline report.

## Exact counted sector
Count all admissible sets with r≤1 **or** s≤1. Let P=1+x, Q=1+3x+x² and W=1+3x+4x²+x³. The r=0 or s=0 union gives
`x^A P^(E+2A+B) + x^(A+B) P^E Q^A − x^(A+B) P^(E+2A)`.
For each A-core of incidence degree d, add its exactly-one-A-omitted family
`x^(A+1+d) P^(E+2(A−1)+B−2d) (2+x)^d`;
for each B-core of incidence degree e, add its exactly-one-B-omitted family
`x^(A+B−1) P^(E−e) W^e Q^(A−e)`.
In the A formula an adjacent B-core and its incidence token contribute x(2+x), while a nonneighbor contributes P and unaffected tokens are free. In the B formula each adjacent A-star contributes xW and each other star xQ. Subtract the A=1,B=0 overlap, `A x^(A+B+1) P^(E+2(A−1))`, and the A=0,B=1 overlap, `B x^(A+B−1) P^(E+2A)`. Subtract also exactly one omission on each side, counted twice, distinguishing adjacent and nonadjacent pairs:
`E x^(A+B+1) P^(E+2(A−1)−1) + (AB−E) x^(A+B) P^(E+2(A−1))`.
Here A=1 in “A=1,B=0 overlap” refers to the count of omitted A cores, not the size A of the part. Denote the resulting union polynomial by U.

## Directed difference bound
Let C=2^(E+2A). As in baseline equation (9), compute an upper Z+ on the total admissible mass using the trace of the product with entries
`2^(−b_i) binom(b_i,j) (1+2^(−2−u−j))^a_i`,
from previous B-block omission count u to current count j. Multiply the trace by C 2^B. Round all entries and intermediate nonnegative products upward on a dyadic grid, and the final total upward to an integer. Reversal in the independent replay means multiplying factors on the left in reverse order, not replacing the order by its reversal. Then R=Z+−U(1) bounds the remaining mass.

Take H=A+B+20 and L=E−H. Patterns with h>H contribute at most C 2^(-20) in total: each is worth C 2^(-2r−h), and there are at most 2^(A+B). Any other remaining pattern has at least L free incidence bits. Let M_L=max_j |binom(L,j)−binom(L,j−1)|. A shifted L-bit fair binomial, further convolved with any independent distribution, has any adjacent probability difference bounded in absolute value by M_L/2^L. For coefficients i,j, telescope over |i−j| adjacent differences. Consequently
`d_i(split)−d_j(split) ≥ U_i−U_j − R |i−j| M_L/2^L − C 2^(-20)`.
In particular this does not charge a full residual coefficient at the valley. For exact M_L use symmetry and search the nonnegative half. The consecutive ratio of positive binomial differences is `((L−j+1)(L−2j−1))/((j+1)(L−2j+1))`; both positive factors decrease in j, giving the maximizing index 22754 for L=45721.

For the bipartite graph, an admissible set can miss only an omitted bare B-core. If an incident token is forced, it is covered; otherwise incident tokens are independent fair free vertices conditional on the omitted cores. Thus lose at most B·2^(-99) Z+ sets, also bounding loss in any one coefficient. Subtract this loss at the outer index only; the coefficient at the valley cannot go up. This is the earlier report's transfer with the new minimum degree. The two exact comparisons stay positive.

The first integer replay computes the low coefficients by a logarithmic derivative recurrence for products of fixed polynomials and uses 120-bit upward trace rounding. The second uses polynomial powers and literal binomial convolution, 83-bit upward trace rounding in a different multiplication association, and separate maximizer search. Both certify the same explicit indices. A third check compares the union identity to omission-mask enumeration on 64 small graphs.
