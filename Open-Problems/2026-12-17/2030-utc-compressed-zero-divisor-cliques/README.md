# Ordinary cliques in compressed matrix zero-divisor graphs

## Result and convention

Let V be the n-dimensional vector space over F_q. A vertex is (U,W) with complementary dimensions and two distinct vertices are adjacent if at least one of the cross-containments holds. The zero class adds one to every maximum below; the identity class cannot matter once a clique with at least two nonzero singular vertices exists.

1. For **every prime power (q)**, the dimension-three clique number is **(2q+5)** including zero (or (2q+4) on the nonzero singular classes). In fact rank one alone already attains the nonzero maximum.
2. In every dimension (n ≥ 3), among cliques containing a rank-(n-1) vertex the exact maximum is **(2[n-1]_q+3)** including zero, where ([j]_q=(q^j-1)/(q-1)). A prescribed such vertex with nonincident image and kernel instead has maximum ([n-1]_q+3). Here and below a vertex of rank (n-1) is written (H,P), and “incident” means (P ⊆ H).
3. In dimension four, among cliques containing a square-zero rank-two class (U,U), the exact maximum is **(3q^2+2q+7)** including zero. The unrestricted dimension-four upper bound and the unrestricted higher dimensions are not claimed.

This addresses dimension three of the [published ordinary-clique question](STATE-OF-THE-ART.md); it is not the previously settled directed-clique number. All proofs below are finite-geometric and cover arbitrary finite fields. Replays instantiate prime fields only.

## Corank one: all dimensions

Work without zero. Write (a=[n-1]_q). Every other vertex adjacent to (H,P) must have rank one, with image (P) (row) or kernel (H) (column). In a row at most one kernel can miss the image point; in a column at most one image can be outside the kernel. Thus each arm has at most (a+1) entries.

If (P ⊆ H), the common entry (P,H) can be included because it is adjacent to both arms. Every row entry is adjacent to every column entry, so filling both arms gives (2a+1) rank-one entries, and the same number is an upper bound because each arm excluding the common entry has at most (a). Add the fixed corank-one vertex.

If P is not in H, set aside the common pair (P,H). If both punctured arms are nonempty, every punctured row kernel must contain a fixed column point distinct from (P); every punctured column point lies in a fixed row kernel distinct from (H). Thus each punctured arm has at most ([n-2]_q+1) entries. If (P,H) is included, all those entries must be incident in their own arm, lowering each cap by one. Hence the total arm count is at most (2[n-2]_q+2 ≤ a+1); if there is at most one punctured arm the ordinary single-arm bound applies. A full single arm attains (a+1), then add the fixed vertex. Including zero proves statement 2.

## Plane case: rank-one upper and witness

The rank-one vertices are point/line pairs (P,H) in the projective plane. Two pairs cross-adjoin if either point lies on the other line. In a row or column there is at most one nonincident pair.

Suppose a row (P) contains two incident pairs, so their two lines meet at (P). All pairs outside this row then have kernels in the pencil through (P). Outside-row incident entries can be in at most one pencil line (H), since distinct pencil lines have no common outside-row point. If there are no such incident entries, the entire outside has at most one nonincident entry on each of (q+1) lines. Otherwise, outside this particular column (H), every entry must use a point in (H∖{P}), to be adjacent to any incident entry in column (H). Two such entries in distinct other columns cannot be adjacent; moreover each of these other columns has at most one nonincident entry. The outside therefore has at most (q+2) entries: (q) incident points in (H∖{P}), one nonincident in that column, one elsewhere. The row has at most (q+2). The dual argument applies if a column has two incident pairs.

Otherwise every row and column has at most two entries. If a row repeats, write its two kernels as (H_1,H_2), with just one incident. Outside this row, any entry whose kernel is not through (P) must have image at the unique exceptional point (H₁ ∩ H₂), giving at most two entries. The remaining outside entries use the pencil through (P), with at most one incident entry (since there cannot be two in the same column or in different pencil columns). For a nonincident entry with point (Q ≠ P), attach the ordered pair of pencil lines (PQ,H). It is not a loop. Two of these ordered pairs adjoin only by concatenation in one order. Any such clique of nonloops has at most three members: relative to an arc (a → b), every other has head (a) or tail (b), and each of these two groups has at most one arc. This bounds the entire clique by (2+2+1+3=8 ≤ 2q+4). Dualize if a column repeats. If no rows or columns repeat, an entry's line cannot contain two other selected points: those two would not be adjacent since the line through them is the first entry's line, distinct from their own. The sum of one-way incidences then bounds (m(m−1)/2 ≤ m).

The upper bound is attained by choosing a flag (P ⊆ H), filling row (P) and column (H) with all their incident entries and one nonincident entry each, and adjoining (Q,K) where (Q ∈ H∖{P}) and (K ≠ H) is another line through (P). It is adjacent to the row via (P ⊆ K), and to the column via (Q ⊆ H). There are (2q+4) entries. Any clique with a rank-two vertex satisfies the preceding all-dimensional bound. Add zero to prove statement 1.

## Four dimensions: square-zero middle-rank anchor

Fix (U,U) with (dim U=2). No rank-three vertex is adjacent. All rank-one neighbors are either on the grid (P ⊆ U ⊆ H), in the row exception (P ⊆ U, H ⊅ U), or in the dual column exception. The two exception families cross-adjoin automatically. The grid has ((q+1)^2) vertices. Within the row exception, label each entry by the ordered pair (P,H ∩ U) of projective points of (U). Adjacency is one-way concatenation. If no loop label occurs there are at most three entries as above. If a loop (P → P) occurs, at most (q^2) entries have this same label (the hyperplanes through (P) not containing (U)), and at most one incoming nonloop and one outgoing nonloop. Thus each exception has cap (q^2+2).

Other rank-two vertices adjacent to (U,U) must be (U,B) or (A,U), with (A,B ≠ U). There is at most one of each type. If (U,B) occurs, every row-exception point lies in (U ∩ B), so there is at most one point and the cap drops to (q^2+1). Dually (A,U) lowers the column cap by one. Each additional rank-two vertex is therefore offset by a lost rank-one place. Without zero the maximum is at most ((q+1)^2+2(q^2+2)+1=3q^2+2q+6).

For equality take one point (P₀ ⊆ U), one hyperplane (H₀ ⊇ U), all grid entries, and in the two exceptions all (q^2) incident entries at the fixed point or hyperplane and one nonincident entry. Choose (B ≠ U) with (P₀ ⊆ B) and (A ≠ U) with (A ⊆ H₀). Add ((U,U),(U,B),(A,U)), which adjoin each other and every selected rank-one entry. Including zero proves statement 3.

## Replay

Run `node verification/check.mjs`. Exact maximum-clique search in dimensions three over F₂ and F₃ handles both rank one alone and both ranks. A separate literal matrix enumeration checks 58,653 matrix pairs over F₂ using both actual products and image/kernel containment. The program also checks 24 prescribed center constructions, and square-zero rank-two constructions in dimension four at q=2,3,5,7. This is supplementary to the all-field proof.
