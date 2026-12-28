# Classification for classes other than full cycles

**Theorem.** Let X=x^{S_n}, x not an n-cycle, H≤S_n. A multiple tiling occurs iff one of:
1. H=S_n (all X).
2. H=S_k×S_{n-k}, k<n/2, binary-prefix condition of Fang–Yang Thm1.3.
3. H=S_a wr S_2, n=2a, N_{2i}(x)=N_{2i-1}(x) for 1≤i≤floor(a/2).
4. H=PGL_2(5)<S_6, x=(5,1), or H=PGL_2(7)<S_8, x=(7,1).
5. H=S_2 wr S_4, n=8, x=(4,2,1,1).
6. H=S_2 wr D_8, n=8, x=(4,2,1,1), D_8 natural degree4 dihedral, multiplicity 8.
7. H=PGL_2(5)<S_6<S_7 fixing one extra point, x=(6,1), multiplicity 20.

Cases 1–5 known in source. Cases 6,7 additional nonmaximal cases beyond the source classification. No claim on all full n-cycle classes.

## Tools
Tiling is equivalent to equal |X∩gH| for all left cosets gH; upward closure follows by grouping cosets. Known source: H contains x after conjugation, C_G(x)≤H and N_G(<x>)≤H. Hence all individual nontrivial cycles of x, and transpositions of any two fixed points, lie in H. For a transitive H stabilizing blocks, it is contained in the corresponding maximal full wreath stabilizer; if a nontrivial support cycle is in that wreath, it lies in a block or covers a union of cyclically permuted whole blocks (source Lemma2.4).
For projection onto direct product factors in any class product tiling, enlarging H to full other factor proves each projected subgroup tiles the projected class.

## Transitive H
If primitive proper, any maximal overgroup is primitive (unless S_n itself), so Thm1.4 gives only PGL2(5) degree6 or PGL2(7) degree8 for non-full. For x=(p,1), p=5,7, N_{S_{p+1}}(<x>) is the full affine point stabilizer AGL1(p) of order p(p−1) inside PGL2(p); transitivity forces |H|≥(p+1)p(p−1)=|PGL2(p)|. Therefore H=M.
If H has a block system with ≥3 blocks, Thm1.4 forces (a,b)=(2,4), x=(4,2,1,1). Its own transposition lies in H; by transitivity its conjugates give all four within-pair transpositions. Thus H contains base C2^4, H=S2 wr K, K≤S4 transitive. The individual 4-cycle permutes two pairs and hence induces a transposition on blocks; K contains a transposition. The only such transitive degree4 groups are S4,D8. S4 known; direct enumeration all 40,320 permutations shows 315 left cosets of S2 wr D8 (order128), each containing exactly 8 elements of type (4,2,1,1). 
Otherwise all nontrivial block systems have exactly two blocks, size a. H0 preserving each block individually is transitive on each block (by H transitive). Its induced group A on first block is primitive: if A preserves a nontrivial finer partition, transport it to other block by a swap in H, yielding ≥4 H-blocks. Because x is not full, all individual cycles lie entirely in one block, by Lemma2.4. For a≥5, if A≥A_a and x has some even-length cycle or ≥2 fixed points, H0 contains a localized odd permutation. (Fixed-point transposition must be within one block since in H.) Its normal closure under H0 on that block is the full S_a, since A=S_a and S_a has no proper normal subgroup containing odd elements. Conjugation by block swap gives S_a²⊆H0, hence H=S_a wr S2.
If A≥A_a and no localized odds, x consists only of odd cycles and has at most one fixed point. Since N2=N1, no fixed points. If least cycle k<a then k odd≥3 and N_{k+1}=0<N_k, contradiction; hence x=(a,a) with a odd. Local a-cycle normal closure includes A_a (nontrivial normal subgroup of A_a, simple for a≥5), so A_a²⊆H0. Class X∩M consists entirely of pairs of a-cycles in base (block-swapping permutations have even cycle lengths), so contained H. If H<M, a different H-coset inside M would have zero X-elements, contradiction.
If A does NOT contain A_a, Jones Cor.1.3 implies every nontrivial localized x-cycle has length at least a−2. For a≥5, each block contains at most one such cycle unless all its points fixed; since ≥2 fixed points would give transposition and force A=S_a, x must comprise two cycles and ≤1 fixed point: (a,a) or (a,a−1,1). The second violates N2=N1. First requires odd a and X∩M is C_a×C_a in base. Hence each projected subgroup A tiles S_a by full a-cycles. By primitive classification (source Thm1.4 and upward property), only odd a=5, A=AGL1(5) possible. Then H≤AGL1(5) wr S2. Reject this enclosing group: expected mult=16, but explicit coset g=(0 5)(1 6) of 800 elements contains 28 permutations of type (5,5) (12 for block-preserving h,16 block-swapping). Exhaustive class scan of 72,576 gives 4536 cosets, histogram 8:600,12:1000,16:1111,17:800,18:400,26:400,28:200,48:25. No subgroup can tile.
For a=2,3,4 use exact types from Thm4.5: (2,1,1); (3,3),(3,2,1),(3,1^3); (4,2,1,1). Every type except (3,3) provides a localized transposition; A primitive ⇒ A=S_a, and normal closure gives whole base. For (3,3), localized 3-cycles generate A3² and X∩M⊂H; forces H=M as before.

## Intransitive H
Exactly two orbits by Thm1.3 applied to Young overgroup, size k<b=n−k, with cycle binary prefix one each 1,2,4,...≤k, others>k. The unique invariant k-set consists of binary digits of k: type α. Complement has type β. Within M=S_k×S_b, X∩M=C_α×C_β. The projections A,B therefore tile their own symmetric groups with corresponding classes.

For k≥3, χ^(n−3,2,1)(x)= D_x(2,1)−N3−D_x(1,1)+N1=1 by Jacobi–Trudi (a1=a2=1,a3=0). Any imprimitive transitive projection on d≥4 points has ≥2 orbits on pairs (inside/outside a block) and hence χ^(d−2,2) constituent; induction with trivial other factor via Pieri includes χ^(n−3,2,1), contradiction. Thus both A,B primitive or full S. The proper primitive projection possibilities per Thm1.4 are AGL1(5), PGL2(5), PGL2(7), PΓL2(9), and their respective full/one-fixed cycle patterns. None possible for A: its cycle type comprises distinct powers of 2, whereas none of the appropriate primitive tiling patterns matches (5),(6),(10),(5,1),(7,1). 
For B, exhaustive finite possibilities: if β full, k=2^{s+1}−1 (all binary digits used) and b∈{5,6,10}, so (k,b)=(3,5),(3,6),(3,10),(7,10). If β=(b−1,1), k=2^{s+1}−2, b∈{6,8}, and k≥3 forces (6,8). Each rejected by explicit χ^λ constituent in Ind_B^{S_b}1 and Pieri χ^μ with nonzero value at x, table (k,b,λ,μ,χμ(x)), all λ multiplicity1:
3,5,(2,2,1),(4,2,2),−1;
3,6,(2,2,2),(3,2,2,2),1;
3,10,(4,2,2,2),(6,2,2,2,1),−1;
7,10,(4,2,2,2),(7,4,2,2,2),−1;
6,8,(4,1,1,1,1),(10,1,1,1,1),−1.
For k=2, A=S2. β includes exactly one fixed point and no 2-cycles. From our transitive non-full classification B proper imprimitive only if two-block or degree8 exceptional; former requires N2=N1, impossible (0≠1), latter has 2 fixed points and 2-cycle. Primitive β=(b−1,1), b6 or8; exact witnesses (k,b,λ,μ,χμ):
2,6,(2,2,2),(2,2,2,2),1;
2,8,(2,2,2,2),(3,2,2,2,1),−1.
Thus A=S_k and B=S_b for every k≥2. Since α contains an even-length cycle, H contains a localized odd permutation in the small orbit; its normal closure under projected S_k gives S_k (k=2 trivial; k=3,4 same normal-subgroup fact). Then H=S_k×S_b because projection B surjective.

For k=1, B=H acts transitively on remaining b points, β has no fixed points. Proper imprimitive B tiling with β implies β has no 2-cycles: for full b-cycle trivially except b2 (no proper transitive), for non-full two blocks N2=N1=0, degree8 exceptional impossible. Pair in/out orbit gives χ^(b−2,2) constituent; Pieri induction with one trivial point includes χ^(n−2,2), whose value on x is N2−N1=−1, contradiction. Proper primitive B can only tile β full b-cycle, hence b=5,6,10. Let C be class of b-cycles, D of (b−1,1) permutations in S_b. Tiling S_{b+1} by (b,1) and B fixes distinguished point n. On its point stabilizer cosets, C must tile. For coset of point stabilizer g=(n,j), a class element y with y(n)=j corresponds to z=g^{-1}y in S_b of type (b−1,1) with j in long cycle; deletion/insertion of n in j's cycle gives bijection. Thus marked D_j={z∈D:z(j)≠j} must have constant coset intersection r. Summing j gives (b−1) times unmarked D coset counts, so D also tiles with B. Source primitive classification excludes b5,10 for D, leaving b6,PGL2(5). Sufficiency: in S6 each of 6 left PGL2(5)-cosets contains 20 6-cycles (source), and exactly 4 elements of type (5,1) fixing each j (exact enumeration). Hence D_j counts 24−4=20. All 42 cosets in S7 covered equally.
