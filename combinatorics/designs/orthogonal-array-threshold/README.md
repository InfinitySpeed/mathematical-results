# An improved sufficient threshold for five-column index-one orthogonal arrays

## Baseline and precise outcome
Zhang and Cao, *A lower bound for the existence of OA(3,5,v)*, arXiv:2612.40199v1, December 24, 2026, https://arxiv.org/html/2612.40199v1 . Their Theorem 1.1 credits Ji–Yin for all v≥4 outside v=2 mod 4. Theorem 1.6 gives an analytic sufficient threshold 60,185,900,000,003. The substantially stronger Proposition A.1 gives **v≥160,677,359**, using exact finite arithmetic and q=59 incomplete designs. This is the actual comparator.

We improve that general sufficient threshold to **v≥153,848,699**, a reduction of 6,828,660 (4.25%). The central new result is an infinite family of fully resolved derived designs, which can be used both as inner and outer parameters in the existing construction. The finite census proves every required parameter below the old bound but above the new. No claim that the new bound is optimal or that all singly even orders are settled.

Also credit the subsequent publicly verified AFTD constructions of December 26:
- https://rainwangphy.github.io/aftd-platform/blog/2026-12-26-op-4505/ gives order 198 and family 3^a(3q+1).
- https://rainwangphy.github.io/aftd-platform/blog/2026-12-26-op-4505-2/ gives the larger family p^a(pq^b+1), including order 350, with specified prime-power and congruence conditions.
These are independent advances in explicit smaller orders. Neither source claims a smaller uniform sufficient threshold; both explicitly reference the 160,677,359 comparator. They are not needed in our threshold proof, and we make no smallest-order claim. Current targeted searches by exact paper/title, derived resolutions, 3s², and threshold did not find equivalent results; this is a preliminary, not exhaustive, priority search.

## 1. Uniform resolution lemma

Call an integer g admissible if there exists a strength-three transversal design TD(3,5,g) whose blocks partition into g resolvable strength-two designs RTD(2,5,g), on the same groups. This is the conclusion of Zhang–Cao Lemma 2.2, used for the outer parameter in Appendix A. It is stronger than their inner property (*) of one parallel class in each strength-two design.

**Theorem.** Every odd g≥5 with either v_3(g)≠1 or with g/3 divisible by the square of a prime at least five is admissible. In particular all g=3s², s≥5 coprime to 6, are admissible, not just finitely certified inflated inner orders.

### Proof: a three-way regular partition of the derived design

Use Lu, arXiv:2612.20554v1, Construction 3.4 and Lemma 2.1, https://arxiv.org/html/2612.20554v1 . Fix s≥5 coprime to 6, n=3s, m=(s−1)/2, and denote Lu's n quadruples by (x,y,z;t). The six entries of the resulting OA(3,6,n), after reparameterizing its second center, are
(a−x,a+x,b−y,b+y,t−a−b−z,t−a−b+z),
a,b in Z_n. Lu proves these form an OA and each of x,y,z separately enumerates Z_n. We use the specific explicit quadruples, not just existence of the OA.

Fix the first entry c, so a=c+x. The derived TD(2,5,n) has remaining entries
(c+2x,b−y,b+y,t−c−x−b−z,t−c−x−b+z).
For each quadruple choose a residue B in Z_3 for b. Partition the n² derived blocks into three batches indexed by b−B mod3. We shall choose B so that each batch is s-regular at every point in all five groups.

Work first modulo 3 and c=0. For a quadruple with x=y=z modulo3, choose B=−t. Such quadruples come in triples with fixed x,y,z and t taking all three residues, by Lu's rotation. In each triple, the four coordinate residues B−y,B+y,t−x−B−z,t−x−B+z each take every value once (the coefficient of t is −1 or 2, both nonzero). All the regular triples are therefore balanced.

For s=1 mod6, the three quadruples from C and six from E in Lu's construction are irregular; all B_j quadruples are regular. For s=5 mod6 the twelve quadruples from E,F and their reflections/rotations are irregular, and the C orbit and all B_j quadruples are regular. This follows by reducing m and s modulo3 in Construction 3.4: m=0 or 2 respectively, so each B_j has equal first three residues. The rotation adds s to the last coordinate, thus produces all t residues in a regular triple. The following finite tables give B for the irregular types (tuple x,y,z,t followed by B). No dependence on s beyond its class modulo6 remains.

s=1 mod6:
```
1 2 2 1 | 0
2 2 1 2 | 1
2 1 2 0 | 0
0 1 2 0 | 1
1 2 0 1 | 0
2 0 1 2 | 0
2 1 1 2 | 0
1 1 2 0 | 2
1 2 1 1 | 2
```
s=5 mod6:
```
1 2 2 0 | 0
2 2 1 2 | 0
2 1 2 1 | 0
2 2 0 2 | 1
2 0 2 1 | 0
0 2 2 0 | 2
2 1 1 0 | 0
1 1 2 2 | 1
1 2 1 1 | 1
1 0 1 1 | 1
0 1 1 0 | 1
1 1 0 2 | 2
```
In the first table each of the four coordinate functions takes the three residues exactly three times; in the second table exactly four times. Thus, including all regular triples, every one of the four coordinates has each residue exactly n/3=s times. Shifting c changes only the last two residues by −c and preserves balance; shifting b−B by the batch label shifts coordinates 2,3 by that label and 4,5 by its negative, preserving balance again.

For the first derived coordinate c+2x, the unique quadruple having any specified x contributes exactly s values of b per batch. For each of the other four coordinates, a fixed quadruple and batch contributes every symbol in its specified residue class exactly once, as b ranges over its s values. Because each residue is selected by s quadruples, every symbol occurs in s blocks of each batch. This proves the three-way s-regular partition.

### Proof: inflate to a fully resolved design

This generalizes the weighted inflation of Zhang–Cao Lemma A.3 from one parallel class to a complete resolution. In a TD(3,6,n), suppose each derived TD(2,5,n) partitions into r m-regular batches, with rm=n. Replace every base point by m copies (here m=s, r=3). In each derived design at c, for each batch and each of its points z_i in group i, enumerate the m incident blocks by labels ℓ(B,z_i)=0,...,m−1. Every base block belongs to one batch at its unique first-group point, so the labels are well-defined.

Inflate each base block (c,z_0,...,z_4) by local rows on the copies with indices
(u, (u i²+v i+w+ℓ(B,z_i))_{i=0}^4), u,v,w in Z_m.
When gcd(m,6)=1 these form a TD(3,6,m) on the copy sets: three evaluation positions have invertible Vandermonde determinant, and the distinguished first position plus two evaluation positions also determines u,v,w. The per-column offsets do not change the property. Globally each triple of points identifies one base block, then one local row, giving TD(3,6,nm).

Fix any derived first-group copy (c,u). For each of the r original batches and each of the m² fixed pairs (v,w), use exactly one local row per base block of the batch. The batch has nm blocks. Each of its original points z_i is incident with m blocks whose ℓ labels are distinct; adding the same u i²+v i+w gives all m copy indices exactly once. Thus this set is a parallel class. As the batch, v and w vary, every row of the derived TD(2,5,nm) belongs to exactly one such class. There are r m²=nm classes, a full resolution. Deleting the distinguished group now gives the required TD(3,5,nm) partition into nm resolvable TD(2,5,nm). For Lu's base n=3s and m=s this is g=3s².

Standard finite-field quadratic evaluation gives the original admissible E={g≥5 odd: v_3(g)≠1} (Zhang–Cao Lemma 2.2 and Appendix A). Admissibility is closed under direct product: product blocks have unique triple projections, and products of strength-two classes and then of parallel classes furnish the resolutions. If v_3(g)=1 and a prime p≥5 satisfies p²|g/3, write g=3p² t where either t=1 or t is an odd ≥5 integer not divisible by 3. The new construction supplies 3p² and the original E supplies t. This proves the theorem.

## 2. Improved uniform threshold

Use only the published local q=59 designs and published Lemma A.2, replacing E by the enlarged admissible family E' from Section 1. The proof of Lemma A.2 requires exactly the properties just proved, so it applies to every x,g∈E'. Use its original filler set S={1,13,28,29}, and C(d) the minimum number of summands from S totaling d. For odd d≥1 other than 3, d≤g, put a=min(d,floor(g/d)), p=ceil(d/a). If p+C(d−p)≤x, OA(3,5,59xg+d) exists. In particular d=1 or 5≤d≤x≤g works. We do not rely on our new fillers, equitable coloring, AFTD recent families, factor products or any unpublished local input for the new bound.

For every v=2 mod4 from 153,848,702 through 160,677,358 inclusive, the independent verifier `verify-threshold.cpp` proves a construction. It builds the eligible E' list from the prime-square criterion; adds the d=1 and d≥5, d≤x intervals by a clipped difference array; and for every still-uncovered v checks the exact Lemma A.2 inequality across eligible x≤g with 59xg<v. Any candidate must satisfy d≤29x (maximum possible filler size) and d²≤xg (necessary for the inequality). The program enumerates the entire resulting interval of odd g, not just an approximate real quotient. Coin-change values are computed using a denomination-ordered unbounded DP. The interval has 1,707,165 required orders: 1,661,191 covered by the simple intervals, 45,974 by the splitting inequality. It examined 114,029 clipped generating intervals and 100,727 split candidate probes. No other source family needed. The independent implementation exits 0 with these counts. The producer's bitset method also covered all these orders (its ordering used published earlier families first in 2,218 of the split cases).

All v≥160,677,359 are already covered by Proposition A.1. All v≥153,848,699 not congruent to 2 modulo4 are already covered by Theorem 1.1. This rigorously proves the stated inclusive sufficient threshold. The preceding order 153,848,698 was not covered by our tested methods; this is not a nonexistence proof.

## 3. Reproduction

Compile and run `verify-threshold.cpp` using C++17 (assertions enabled). Expected: PASS 1707165 base 1661191 split 45974 prior 0 pairs 114029 probes 100727 split_new_orders 407. A separate JavaScript translation reproduced all counts.

Run `node verify-resolutions.js` for the literal expansion of the order-75 construction: 421,875 rows, all 8,437,500 triple projections and all 5,625 parallel classes. Additional checks cover 32 values of s up to 97 (including s=5 as a control), 96 classes, 969,696 rows and 4,848,480 point checks. The proof covers all s satisfying the hypotheses. See [literature and scope](LITERATURE.md).
