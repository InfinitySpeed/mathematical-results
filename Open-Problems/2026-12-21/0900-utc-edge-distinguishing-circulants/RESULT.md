# Edge distinguishing in two-generator circulants

We determine the **edge-distinguishing threshold and the counting polynomial** throughout the connected two-generator and one-generator-subdivision families of [Slimani’s item 4](https://arxiv.org/html/2612.30180v1#S12). We use the graph conventions and automorphism classification quoted there from [Cockburn–Loeb](https://doi.org/10.1007/s00026-024-00709-y). In particular subdividing the diameter replaces it by the two parallel internally disjoint paths of that convention. A subdivision parameter here is the number L of **edges** in a replacement path; it is one more than Slimani's number of added vertices per path.

The counting formulas below are finite arithmetic expressions in n and k. For the infinite non-affine twin blow-up they give a polynomial via small matrix stabilizer types and binary ranks, rather than a short binomial formula. No enumeration of the k^|E| possible colourings is required.

## 1. Thresholds

Let E be the number of edges. For a graph automorphism with f fixed edges and prime order p, the number of edge orbits is f+(E−f)/p. An automorphism of any nontrivial order has a nonidentity prime-order power, with at least as many orbits. Thus it suffices to maximize among prime-order elements. The threshold is one more than this maximum, because one may use distinct colours on the orbits of a witnessing automorphism and merge colours if necessary. This last characterization is due to [Alikhani–Shekarriz](https://adam-journal.eu/index.php/ADAM/article/view/1504).

### Affine case

This includes the twin-free base graphs other than the crown exception, and all the nondiameter subdivisions specified in (CL4), even when their base had twins. The group is Z_n semidirect H, acting as x→s+hx; H has order two or four. Retain the signs decided modulo n. An odd prime-order element projects trivially to H and is a translation, fixing no edge, since fixing a base edge would force it to fix or interchange its endpoints. A reflection supplies at least E/2 orbits. Therefore

    theta' = 1 + (E + F)/2,

where F is the largest fixed-edge count among affine involutions (h²≡1, (1+h)s≡0 mod n, excluding the identity). Here is an explicit gcd calculation for F.

For h let gamma=gcd(n,1−h). Every nondiameter generator a stands for n paths of length L_a (L_a=1 when unsubdivided). If h exchanges its generator class with the other one, it contributes zero fixed edges. Otherwise the fixed count for this class is

    L_a gamma [gamma | s]                 if h a = a mod n;
    (L_a mod 2) gamma [gamma | s−a]        if h a = −a mod n.

The path x→x+a is fixed as a path exactly when its start satisfies the appropriate equation; reversal fixes only the middle edge, if present. An unsubdivided diameter a=n/2 contributes gamma([gamma | s]+[gamma | s−a])/2, by counting both representations of each edge, and separating fixed endpoints from interchanged endpoints. For fixed h only the residue classes s≡0 or s≡a modulo gamma appearing in these terms need be tested; a proposed class c is reachable under the involution condition iff gcd(gamma,n/gcd(n,1+h)) divides c. Test the nontrivial translation s=n/2 separately if n even; for h=1 the identity is never included. Thus the formula does not scan all n shifts. E=sum_a n L_a with an unsubdivided diameter contributing only n/2.

### Base exceptions

* K_4 and K_5 have thresholds 5 and 8. In general K_n (n>=4) has E−n+3: a transposition moves 2(n−2) edges. If k>=3 vertices move, the number of moved edges is k(n−k)+binom(k,2)−t with at most k/2 swapped pairs t; the concave lower bound k(n−(k+2)/2) on [3,n] is at least 2(n−2).
* K_{m,m} (m>=3) has m²−m+1; in particular 7 and 13 for m=3,4. A nonidentity shore-preserving permutation fixes at most m(m−2) edges, attained by a transposition on one shore. A shore-swapping permutation fixes at most m edges, one per vertex of either shore, so cannot improve the maximum.
* The remaining false-twin graphs C_m[edgeless graph on two vertices] have E−3. A swap of false twins moves exactly eight edges. More generally, any connected 4-regular simple graph without adjacent twins has no nonidentity automorphism moving fewer than eight edges: for support U of k moved vertices, the number moved is 4k−e(U)−t where t counts adjacent swapped pairs, at most floor(k/2). At k=2 the pair must be nonadjacent; at k=3 there is a three-cycle (so t=0); at k=4 or 5 use e(U)<=binom(k,2); and k>=6 uses e(U)<=2k.
* For the crown K_m × K_2 (m>=3), E=m(m−1) and the threshold is 1+(E+max((m−2)(m−3),2 floor(m/2)))/2. A nontrivial simultaneous permutation of indices fixes at most (m−2)(m−3) ordered off-diagonal pairs. With shore swap, an ordered off-diagonal pair is fixed precisely when its indices form a two-cycle of the permutation, giving at most 2 floor(m/2). Both maxima are attained by involutions. The two-generator crown C_10(1,3) has threshold 14.

The motion estimates imply the cycle bounds because all nonfixed cycles have length at least two.

### Double paths replacing the diameter

Let n=2j, j>=2, and L>=2 be the length of each of the two replacement paths per antipodal pair. There are E=n(1+L) edges. The threshold is **E−L+1**. A local exchange of the two paths moves 2L edges and attains it. If a nonidentity automorphism moves any antipodal pair as a set, it moves at least two pair blocks and hence at least 4L edges. If it fixes all pair blocks and has nonidentity base action, it reverses the endpoints of at least one pair. Even if both paths in that block are left setwise fixed, at least 2(L−1) edges there move; at least two base-cycle edges also move (the dihedral action on the base edges is faithful). With trivial base action it contains a local exchange. Thus every nonidentity element moves at least 2L edges.

## 2. Counting formulas

Write Phi'_k for the number of distinguishing edge-colouring orbits with colours chosen from a fixed named palette [k]. Exactly-k counts are obtained by binomial inversion in the palette size. For an action of group G on a finite set, an even more general polynomial is the count of points with trivial stabilizer; subgroup-lattice Möbius inversion is standard. Here we make it arithmetically explicit for the requested families.

### Affine case

For d|n let T_d have order d in the translations, and put M=n/d. For J<=H, let Z^1(J,Z_n) be all functions s:J→Z_n satisfying s(ab)=s(a)+a s(b) mod n, and let G_s={(s(h),h):h in J}. Then

    Phi'_k = (1/(n|H|)) sum_{d|n} mu(d) sum_{J<=H} mu_H(1,J)
               sum_{s in Z^1(J,Z_n)} k^{o(G_s,E/T_d)}.

Here o is calculated by Burnside using only explicit fixed-point terms; for nondiameter slots use the congruence rule in §1 modulo M, with the sign computed modulo n, and skip generator classes moved to a different generator. An unsubdivided diameter has start indices modulo gcd(n/2,M) and contributes the number of solutions of (1−h)x=s(h) modulo that number. Edge indices along a path are reflected exactly when the original sign is negative. The group H has at most four elements; the affine complement data and cocycle sums may also be grouped with Slimani's Tables 1–2. The formula works directly without precomputed tables.

Proof: sum the divisor weights first on any fixed colouring to enforce a trivial translation stabilizer. Such a colouring's stabilizer injects into H, and every subgroup of its image has a unique lift, a graph of a cocycle. The subgroup weights of H then select exactly trivial stabilizers. Each remaining orbit has size n|H|. This is the edge-set specialization of Slimani's complement method; the fixed-edge counts on all periodic quotients are the new input.

### Five finite base exceptions

Below are labelled counts, to be divided respectively by 24,120,72,1152,240.

    K4:       k^6−9k^4+8k^3+8k²−8k.
    K5:       k^10−10k^7−15k^6+30k^5+30k^4−20k³−16k².
    K3,3:     k^9−12k^6−9k^5+36k^4+8k³−24k².
    K4,4:     k^16−12k^12−60k^10+72k^9−23k^8+288k^7−92k^6
                 +24k^5−366k^4−96k³−24k²+288k.
    Crown5:   k^20−10k^13−15k^12−10k^11−16k^10+80k^8+80k^7
                 +90k^6−120k^5−156k^4+60k³+16k².

A complete exact coefficient certificate is included: enumerate every vertex permutation respecting adjacency, collect the edge partitions of its prime-order elements, deduplicate identical partitions, then multiply the functions 1−[constant on each block of P] over the partitions P. Products of block-constant conditions take partition join. A partition with b blocks contributes k^b to the sum over colourings. Integer coefficients can be calculated by a sparse join ledger independently of k. Prime-order sufficiency follows by taking a prime-order power in any nontrivial stabilizer.

### Double diameter replacements

Take the base dihedral group D of order 2n, and L-edge words. Orient each antipodal pair once. Independent path exchanges act freely on a colouring exactly when its two L-edge words are distinct at every pair, with both read in the chosen orientation. After exchange quotient, each pair receives an unordered pair of different words. Reversing the orientation reverses both words. Set W=k^L, P=k^ceil(L/2), A0=binom(W,2), A1=binom(P,2)+(W−P)/2, the latter being the number of pair labels fixed by simultaneous reversal.

For each J<=D let e(J) count its orbits on base cycle edges. Among its orbits on antipodal pairs let a_1(J) count those whose representative has an endpoint-reversing element in its stabilizer, and a_0(J) the rest. Then

    Phi'_k = (1/(2n)) sum_{J<=D} mu_D(1,J) k^{e(J)} A0^{a_0(J)} A1^{a_1(J)}.

To compute the exponents use base edge indices x (rotation x→s+x, reflection x→s−x−1), pair indices x mod j and base vertex indices x mod n (reflection x→s−x). If o_pair and o_vertex are the latter two orbit counts, then a_1=2 o_pair−o_vertex. For a rotation subgroup of order d, the weight is mu(d); for a dihedral subgroup with d rotations it is −d mu(d), each such subgroup indexed by a reflection shift modulo n/d. The Möbius values follow by summing all smaller rotation and dihedral subgroups of a fixed dihedral subgroup and using the divisor Möbius recurrence. Every stabilizer-fixed colouring modulo exchanges is counted exactly by the three factors above; inclusion–exclusion on D gives the formula.

### Infinite false-twin blow-ups

Use m>=3, m!=4, base cycle C_m, two vertices per fibre, local swap group B=F2^m and D=Dih(C_m). Each base link receives a 2 by 2 matrix of edge colours, with forward orientation along the cycle. B acts by row and column swaps, and the base reflection transposes the matrix. The following explicit rank-and-orbit formula avoids a subgroup search in the exponentially larger wreath-type group:

1. For each J<=D and each binary cocycle s:J→B for the coordinate-permutation action, form the lifted group G_s. A cocycle is determined by the values on at most two generators; thus enumerate at most 2^(2m) candidates per J and test the relations or the cocycle identity. Take one representative e per J-orbit of base links. Compute R_e, the image of its lifted stabilizer on the four matrix cells. This is a subgroup of the eight cell permutations generated by row swap, column swap and transpose.
2. Sum over the five subgroups S_e of the two independent row/column swaps. Define
       
       Q(R,S;k) = sum_{S<=U<=F2²} mu_{F2²}(S,U) k^{o(<R,U>, four cells)}.
       
   This counts a representative matrix fixed by R whose exact row/column stabilizer is S. Propagate its stabilizer to other links by conjugation by the corresponding lifted cell map (the result is independent of the chosen transporter for each nonzero term).
3. For each propagated edge e=(i,j), impose (b_i,b_j) in its exact two-coordinate stabilizer. Stack the binary linear equations. Retain the terms of rank m only, and multiply the representative factors Q. Let B(J,s;k) be the sum of these products.
4. The answer is
       
       Phi'_k = 1/(2^m |D|) sum_{J<=D} mu_D(1,J) sum_{s in Z^1(J,B)} B(J,s;k).

Indeed each rank-m term gives a colouring with trivial local-swap stabilizer. For such a colouring its stabilizer injects into the base dihedral group and the lift over any subgroup of its image is unique. The projected stabilizer inversion removes the remaining symmetries. All operations are independent of k other than exponents at most four in the local factors; the adaptive loops are bounded by O(20^m poly(m)) arithmetic operations, rather than k^(4m). This supplies an exact polynomial for every size, not a claim that the counting problem has been made polynomial time in m.

## 3. Verification and limits

The edge-cycle oracle constructs actual permutations rather than inferring them from the formula. The finite-exception oracle independently builds all adjacency-preserving actions, checks the thresholds, and computes the displayed polynomial coefficients by partition joins. Affine threshold checks include both parities of path lengths and diameter paths left unsubdivided. Double-path formulas have a separate literal distinguishing-colouring replay for small binary palettes. More computational counts and unresolved follow-ups are in the ledger. The original paper's question about **proper** distinguishing colourings is separate and not claimed here. These are growth-parameter formulas and exact finite certificates; publication priority has not been guaranteed by the focused literature check.
