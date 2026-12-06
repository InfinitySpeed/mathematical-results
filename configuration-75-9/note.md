# Two remaining leave profiles for a hypothetical symmetric configuration 75_9

A symmetric configuration of 75 points and 75 lines, each of degree 9,
would have one incidence matrix A with row and column sums 9 and all
distinct row or column intersections at most one. Existence remains
open. We show that its point and line leave cycles must have profile
one of **3^25 or 5^15**, instead of the eight unresolved profiles
in [Tripodo 2026, §4.2](https://hexagonmath.org/pdf/2611.01132v1).
Each remaining case would have a semiregular automorphism of prime order 3 or 5, respectively. Neither remaining case is excluded here.

## Necessary conditions and reproducible census

The row leave and column leave are 2-regular and have the same cycle
partition by Tripodo's lemmas; cycles of length four are excluded.
For a row cycle of length a and column cycle of length b, write u for
the common per-row block sum and v for the per-column sum. They obey
au=bv, sum(u)=9, and sum(u(v−1))=a−3. Tripodo's periodicity
constraints allow a nonzero block only if a divides b, or a proper
divisor b of a; in the latter case u=1, v=a/b, at most once per divisor
length, and the least common multiple of every two used proper
divisors is a. The script profiles.py first checks these constraints
on all partitions of 75, recovering 33 candidates.

It then exhausts the possible multisets of row types by cycle
length. In a row block-type, let V_j denote the sum of column-block
weights v over the column-length group j of size m_j. The total
across the populations is 9 m_j for each group. Put
U_j=(b_j/a)V_j. Summing the transposed block Gram equations over
two column-length groups j,l gives aggregate moment
sum(pop*a*U_j*U_l) =
b_j m_j b_l m_l + (9−3)b_j m_j [j=l].
These equations follow directly by summing A^T A over the aggregate
row-cycle blocks. Finally every row and column histogram must arise
from a common block, so H(a,b,v) has to match its transposed histogram
H(b,a,bv/a). This exact necessary-condition census leaves
75, 3^25, 3+9^8, 5^15, 5+35+35, and 15^5.
Tripodo already excludes the Hamiltonian profile 75.

## Excluding 15^5

If A exists, its rational Gram matrix AA^T = 8 I + J − Z,
where Z is the row-leave adjacency, is nonsingular and is congruent
over the rationals to the identity. For five length-15 cycles,
decompose the rational space into the contrast spaces of each cycle
(basis e_i−e_14), and the five cycle-constant indicator vectors.
The contrast form is five copies of the 14-dimensional restriction
of 8I−Z_15, and the constant part is 90I_5+225J_5. Exact rational
diagonalization in hasse.py computes the Hasse invariant at the
prime 3 as −1; the identity's invariant is +1. This is impossible.
The implementation evaluates the ordinary local Hilbert-symbol
exponent for units modulo 3 after stripping powers of 3.

## Excluding 5+35+35

The first, short row group has block column sums (2,1,0) up to
a column swap (its margins reduce to x+7y+7z=9 and
x²+7y²+7z²=11). The transposed equations and cross moments give,
up to swapping the two long row groups, the block column sum matrix

    [[2,1,0],[7,3,5],[0,5,4]].

The small script check_5_35_35.py verifies the finite enumeration
and the final residue calculation.

Let R,C be the two leave adjacencies, so RA=AC. In block A_01 each
column has one 1, and its short-row label is f(j)=±j+c mod 5:
the cycle-neighbor recurrence requires successive steps ±1, and the
two neighboring short row labels at each position must differ.
Every long row of row group 2 intersects each short row exactly once,
entirely in column group 1. Thus the five selected positions of
each such row occupy distinct residues modulo 5.

For an odd square cycle block, the wave equation RA=AC allows a
decomposition p(r+s)+q(r−s), by diagonalizing the two equal cycle
operators in the discrete Fourier basis. Since odd modulus lets
these arguments vary independently, a binary array requires one
of the functions to be constant (if both varied the sumset of
two distinct real-value sets would have at least three values).
One can take the decomposition real by pairing conjugate modes.
Hence the block is circulant or reversed circulant.

Let F be the size-five residue-transversal base support of A_21,
and G the size-four support of A_22. Their cyclic row intersections
are their ordered difference counts; reversal does not change
counts since they are symmetric under negation. For group 2 the
required count is 1 on every nonzero displacement modulo 35
except ±1, where it is 0. For the six nonzero displacements divisible
by 5, F supplies zero; thus G has six ordered same-residue pairs.
Its residues must have multiplicities 3+1. In each nonzero mod-5
residue class F contributes five ordered differences. The target
totals in the four classes are (6,7,7,6), so G would need
(1,2,2,1). A 3+1 residue pattern instead gives (3,3,0,0) in some
order. Contradiction.

## Odd-length block orientations and the mixed profile

For equal odd length, every nonzero block has the cyclic or reverse-cyclic
form A_ij(r,s)=1_{s−eps_ij r in F_ij}, with eps_ij either + or −, by the
wave argument above. For two row cycles, intersections from blocks of
sign product + depend on r−s, and those from the other sign depend on
r+s. These variables are independent for odd modulus. In a pure profile
the target is constant 1. Hence one sign group is empty: each nonempty
group is constant and positive, and the sum is 1. A pair of rows therefore
has a well-defined sign product wherever they share a column.

For 3+9^8, the short row and short column each attach to exactly three
of the long cycles, with a 3×9 or 9×3 cyclic labeling map modulo 3,
and the short-short block is zero; these margins follow from the
length-3 moment equations. First orient the three attached long
rows so that their labeling maps to the short column are r modulo 3
up to a shift. After subtracting the short-column intersections this
makes the target of any long row pair a function of r−s, with sum
over nine displacements equal to 6 if both attach to that short column
and 9 otherwise. The reverse group is constant by independence; if
nonempty it uses at least nine of the available mass. In that case the
cyclic group is empty. Again a pair has a well-defined sign.

For three rows sharing a column the pair signs multiply to +. In the
mixed profile every long row meets at least six of the eight long
columns, hence every triple shares a column. For a triple without a
common column in 3^25, choose for each pair the three shared columns:
their neighborhoods cover at least 3·9−3·3=18 rows (column degree 9,
pair overlap 3), including at most two of the three starting rows.
The three sets of at least sixteen of the other twenty-two rows
intersect. For 5^15 use two shared columns per pair; their neighborhoods
cover at least 16−5=11 rows (column weight support 8 and pair overlap
at most 5), or at least nine of the other twelve. Their three sets
also intersect. In both pure cases a connector row in the intersection
provides three triangles sharing columns, and multiplication of these
three sign equations proves the requested triple equation. In all
profiles we can therefore reverse row and column coordinates to make
the equal-length blocks all ordinary circulant. For the mixed profile,
in that gauge the 3×9 maps have signs that agree: exact intersections
with a long row force the + and − sums separately constant in the short
residue, and their total across three residues is 3. Thus only one sign
can occur per long row. Every pair of the three short-attached long
columns has a common row (support at least six of eight in the transpose),
so all these signs agree. Transposing gives the analogous short-column
sign. Reverse the short coordinates if necessary, then shift the attached
long coordinates independently so that all mixed maps are identity
modulo 3. In the two surviving pure profiles simultaneous rotation
in all row and column cycles is an order-3 or order-5 automorphism.

It remains to exclude the mixed profile, with eight long row/column
cycles and their short-attached cycles numbered 0,1,2 on each side.
Let e=(1,1,1,0,0,0,0,0). Its 8×8 long block-weight matrix W satisfies
W1=W^T1=9·1−e, We=W^Te=3·1 and
WW^T=W^TW=6I+9J−3ee^T. These are the row/column and short-cross
moments. A connected long row or column has two doubles and four
singletons; an unconnected one has three doubles and three singletons,
or one triple and six singletons. A pair of connected rows cannot
share a double-double block: each double's residues are distinct
mod 3, and their differences cover all three residues, while short
intersection excludes residue zero. Likewise for columns.

Each unconnected row/column has exactly one special block contributing
±3 among its within-cycle differences; any triple block must be this
special block. An attached row/column already uses ±3 in the short
cycle. The special blocks thus form a matching between the five
unattached row/column cycles; align them on the diagonal. Their
shapes, up to translation, are (0,3) for a double or (0,2,5),(0,2,6)
for a triple, the latter exhausting the size-three sets whose differences
are ±2,±3,±4. The other doubles have differences ±2 and ±4 alternating
in each component of the bipartite graph of these blocks: every row
and column with these two double blocks must use both difference types.
For normalization permute the first three columns and simultaneously
the five unattached row/column indices to sort the two portions of
the first row, and sort the second and third attached rows
lexicographically. The only possible normalized first rows are
(0,1,2,0,1,1,1,2) and (1,1,1,0,0,1,2,2).

For each row pair and transposed pair, translated shape difference
sets must partition Z/9, except that two attached cycles must partition
{1,2,4,5,7,8}. Taking their first moment gives a linear relation in
the unknown translation t_ij of every nonempty block. For F_ij and
F_hj of sizes m_ij,m_hj, their pair contribution is
m_ij m_hj(t_ij−t_hj)+m_hj sum F_ij−m_ij sum F_hj.
Both target sets have first moment 0 modulo 9. Also a long row's
three incidences with the short cycle must give one of each residue,
hence their first moment is 0 mod 3; multiply by 3 to include in a
mod-9 system. Transposing gives the analogous equations (negating
a sum does not affect a zero right-hand side). Exact enumeration
in mixed_profile.py yields 288 normalized W, 720 shape assignments,
36 locally admissible difference partitions, and no system passing
the first moments. Unit pivots over Z/9 produce in every case an
equation with all coefficients divisible by 3 but right-hand side
not divisible by 3. This excludes 3+9^8.

## Reproduction and limits

Run 'python3 profiles.py', 'python3 hasse.py' and
'python3 check_5_35_35.py', and 'python3 mixed_profile.py' without disabling assertions.
The census is of necessary conditions, not of realizable
incidence matrices. It excludes six of the eight unresolved profiles from the prior list. The conclusion
leaves the existence question open.
