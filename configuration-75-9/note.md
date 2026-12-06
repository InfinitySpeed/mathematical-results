# Only a cyclic 3-lift can realize the open symmetric configuration 75_9

**Research note, 6 December 2026.** A symmetric configuration of 75 points and 75 lines, each of degree 9, would have an incidence matrix with all row and column sums 9 and all distinct row or column intersections at most one. Existence remains open. This note refines the eight unresolved point/line leave profiles in [Tripodo 2026, §4.2](https://hexagonmath.org/pdf/2611.01132v1) to the single profile **3^25**. Any realization would be a cyclic 3-lift of one of the thirty-eight asymmetric symmetric \((25,9,3)\) designs. We do not exclude those 38 lifts.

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
modulo 3. In the two pure profiles still being considered, simultaneous rotation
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

## Excluding the pure profile 5^15

In the circulant orientation established above, the block margin matrix \(W\) has exactly one double and seven singleton blocks per row and per column: the diagonal moments are \(\sum w=9\), \(\sum w^2=11\). Permute the double blocks to the diagonal and write \(W=2I+B\), with \(B\) binary with zeros on the diagonal. The off-diagonal moment is 5, so \(WW^\top=W^\top W=6I+5J\). For the binary rows we consequently have
\[
d(B_i,B_j)=4+4(B_{ij}+B_{ji}),\quad i\ne j.
\]
Append a leading 1 to every row of \(B\). The resulting length-16 weight-eight rows have mutual orthogonality over \(\mathbb F_2\), and their distances are divisible by 4, so their span is doubly even and self-orthogonal. It has dimension 8: \(|\det W|=9\cdot6^7\), hence reduction of \(W\) (and thus \(B\)) modulo 2 has rank at least \(15-7=8\) by Smith normal form. It follows that the length-16 code is self-dual. The [classification of Type II codes at length 16](https://doi.org/10.1016/j.ffa.2013.09.002) gives \(d_{16}^{+}\) and \(E_8\oplus E_8\).

### The d16+ margins

Use eight fixed coordinate pairs \((a_i,b_i)\), with \(a_0\) the appended coordinate. A weight-eight row is either type I (four whole pairs) or type II (one coordinate in each pair with the code's parity condition). The row indexed by \(b_0\) must be type II because the diagonal is zero. Name its seven other selected coordinates \(a_j\) for \(j=1,\ldots,7\). The column \(b_0\) counts exactly the type I rows, since a type I row contains the whole pair containing \(a_0\), whereas a type II row cannot contain \(b_0\). Thus there are seven type I rows. A type I and type II row have distance 8, so the distance condition forces a type I index to be omitted by row \(b_0\), which has zero in column \(b_0\), whereas the type I row has a one in that column. The type I indices are therefore the seven \(b_j\), \(j\ge1\).

Write \(M_{jk}=1\) if type I row \(b_j\) contains the pair \((a_k,b_k)\), \(k\ge1\). This matrix has zero diagonal and row sums 3. The cross-type distance condition forces \(B_{a_j,b_k}=1-M_{kj}\) and therefore \(B_{a_j,a_k}=M_{kj}\). The column sums of \(B\) at \(b_k\) give column sums 3 for \(M\). The type I/Type I distance conditions imply
\[
(MM^\top)_{jk}=2-(M_{jk}+M_{kj}) \quad(j\ne k).
\]
Thus \(I+M\) has weight 4 and constant off-diagonal row intersections 2; its complement is a symmetric \((7,3,1)\) design, the unique Fano plane. Once the point coordinates are fixed, the only choices are assignments of its seven lines to the seven indices so that the assigned line avoids its point (since \(\operatorname{diag}(M)=0\)). The checker enumerates all permutations, yielding 144 matrices. It checks all required distances and margins explicitly.

### The E8+E8 margins

Write the two coordinate components as copies of \(\operatorname{AG}(3,2)\); the appended coordinate is the zero in the first copy. The weight-four words in \(E_8\) are the affine planes. A weight-eight row containing this coordinate comprises either the whole first copy or two affine planes, one from each copy. Column counts on the seven nonzero coordinates of the first copy force exactly one whole-first-copy row: the total is \(7\cdot7=49\), whereas fifteen partial rows would give \(15\cdot3=45\) and replacing one adds four. Its index belongs to the second copy; call that index zero. Comparison with this row (distance 8) forces a row indexed by the first copy to omit that second zero, and every other row indexed by the second copy to include it.

On the first seven coordinates, every partial row therefore contains a Fano line; it avoids its index if that index is there. On the second copy, a row of the first copy contains a complement of a Fano line among its seven nonzero coordinates; a partial row of the second copy contains its zero and a Fano line avoiding its index. These are precisely the finite options used in the checker. The stabilizer of a nonzero coordinate in \(\mathrm{GL}_3(2)\) acts transitively on lines avoiding that coordinate; independently, the general linear group is transitive on all Fano lines. We may therefore choose the first option of the first row in both copies without loss. Forward-checking all pairs for the exact distance relation and all columns for their required sums gives 384 matrices. The min/max column-sum pruning is necessary, not a heuristic.

### Phase contradiction

In a length-5 block row, only the double block contributes any nonzero within-cycle differences; the necessary difference pattern is exactly \(\{\pm2\}\), because displacements \(\pm1\) are the leave. Thus every diagonal block has support a translate of \(\{-1,1\}\). For each nonempty block let \(t_{ij}\in\mathbb F_5\) be its center (for a singleton it is the position). Between any two block rows, the translate differences must partition \(\mathbb Z_5\), once each. Their first moments imply
\[
\sum_k W_{ik}W_{jk}(t_{ik}-t_{jk})=0\quad\bmod 5 ,
\]
since all centered base shapes sum to zero. Transposition gives the corresponding constraints for every column pair.

Translations of individual cyclic row and column coordinates first put the 15 diagonal centers at zero. The remaining gauge shifts act as \(t_{ij}\mapsto t_{ij}+s_i-s_j\) up to choice of shift sign. The support graph on these paired diagonal labels is connected because the block rows share columns. Choose a spanning tree and set its 14 centers to zero. The checker uses the 105 remaining symbol positions (all singleton centers before tree equations) and includes those 14 tree equations. It calculates exact rank 105 for all 144 and all 384 normalized margins. Hence every center is zero in this gauge. Any between-block-row intersection then uses only displacements \(0,\pm1\), because the double block appears only on the diagonal and the two rows are distinct. Displacements \(\pm2\) must also occur, a contradiction. This excludes \(5^{15}\).

## The remaining profile 3^25: exclude all published non-asymmetric quotients

For \(3^{25}\) every nonempty block has weight one (the within-cycle moment is zero), and the quotient support is a symmetric \((25,9,3)\) design: each quotient row and column has weight 9 and any two distinct rows or columns share exactly three positions. A realizing incidence matrix is therefore a cyclic 3-lift, whose unknown singleton positions \(t_{ij}\) are phases in \(\mathbb F_3\) on the quotient support. For each distinct row pair the three corresponding phase differences must be all three residues, so their sum is zero in \(\mathbb F_3\). Transpose for the analogous column-pair equations. Translation of row and column phase coordinates allows all 49 edges of a spanning tree of the connected 50-vertex support graph to be gauged to zero.

[Denniston's classification](https://www.sciencedirect.com/science/article/pii/S0304020808732584) gives 78 quotient designs. [Spence's public incidence data](https://www.maths.gla.ac.uk/~es/symmdes/25-9-3) lists all 40 having nontrivial automorphism group and explicitly identifies the remaining 38 as asymmetric. The checker verifies each published incidence matrix and obtains rank 225 for each after gauge, leaving only the all-zero solution. The all-zero solution does not produce distinct differences, so none of these forty quotients can lift. No data or claim is made for the 38 asymmetric quotients, and existence of \(75_9\) remains open.

## Reproduction

The first four certificates are plain Python 3; run without disabling assertions:
- `python3 profiles.py`
- `python3 hasse.py`
- `python3 check_5_35_35.py`
- `python3 mixed_profile.py`

The new two rank checkers use NumPy solely for bounded exact integer arithmetic:
- `python3 check_5_15.py` prints ranks 105 for 144 and 384 candidates.
- Save the [public incidence data](https://www.maths.gla.ac.uk/~es/symmdes/25-9-3) locally, then run `python3 check_spence_25.py downloaded-file`. It reports rank 225 for all 40 published matrices. The downloaded data is not redistributed here.

