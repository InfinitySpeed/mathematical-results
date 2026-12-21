# Quadratic side-length threshold for star colouring of grids

**Result.** For d >= 3, the least common side threshold N_d of [Kırtışoğlu, §5](https://arxiv.org/html/2612.31272v1#S5) satisfies

    N_d <= 36d² − 44d + 9.

The public preprint’s Theorem 4.6 proof gives the sufficient threshold 8d(1+6d+12 binom(d,2)+8 binom(d,3))+1, of order d^4. For d=10 the two sufficient bounds are 3,169 and 124,881; for d=100 they are 355,609 and 1,082,880,801. These are sufficient common side lengths, not lower bounds or exact thresholds. The original paper supplies the upper bound of d+3 colours. No exact general value of N_d is claimed. The key change is a two-axis local support of O(d) sites and an exact defect budget rather than a whole O(d^3) ball. The local colour identities below are credited to Theorem 4.3; we track their minimal requirements for this argument.

## Proof

Work in the equal-sided d-dimensional grid of side n. A star colouring is proper and has no bichromatic simple path on four vertices. Suppose it has at most d+2 colours, padded to a palette of d+2. Let S(v) consist of neighbours whose colour occurs once in N(v). On every edge vw at least one endpoint belongs to the other's S: otherwise alternate two other neighbours across that middle edge, obtaining a bichromatic four-vertex path. (The two extra vertices have different colours and hence are distinct.) Let B be the set of edges for which both directions hold. For an interior vertex, |S(v)|<=d. Let A be the interior vertices with |S(v)|<d. Call an interior vertex clean if it is outside A and incident with no edge of B. At a clean vertex the d remaining neighbours share one repeated colour r(v), and every incident edge belongs to exactly one direction.

**Local rules.** At a clean u whose axial neighbours are clean, exactly one of u±e_k belongs to S(u) for each k. If both did, put v=u+e_k and let w range over the d neighbours of u with colour r(u). Then r(v)=c(u); also u belongs to S(w), so c(w+e_k) differs from c(u). The points w+e_k are distinct neighbours of v, hence belong to S(v); their colours are distinct and avoid c(u), c(v), r(u). This needs d colours from only d−1, impossible. The requisite shifts exist since the centres and their neighbours are interior.

Fix u with exactly one singleton direction per axis and write s_k for its signed unit vectors, a_k=c(u+s_k), a=c(u), b=r(u). If u±s_k and the points z=u−s_i+s_j for j≠i are clean, then r(u−s_i)=a_i. In fact w=u−s_i, v=u+s_j and z=w+s_j satisfy u in S(w), so c(z)≠a. Since r(v)=a, z belongs to S(v), and r(z)=a_j. Since c(w)=b≠a_j, w belongs to S(z), giving r(w)=c(z). Consequently r(w) avoids every a_j with j≠i, and also a and b, leaving a_i.

Choose the first two axes. At a base vertex u, let s_1,s_2 be its singleton directions there and x=u+s_1+s_2. The preceding rule at u gives c(u+s_1−s_2)=a_2. This belongs to S(u+s_1) because r(u+s_1)=a. Apply the rule at u+s_1 in that reversed second direction to obtain r(x)=a_2. By reversing the roles of the axes one obtains r(x)=a_1, a contradiction. It suffices that u plus every offset in the following symmetric set F be clean:
* In axes 1–2: (i,j) with |i|,|j|<=2 and |i|+|j|<=3 (21 sites).
* In any other axis: one signed unit offset, with |i|,|j|<=1 in axes 1–2, and all other coordinates zero (18(d−2) sites).

Indeed F includes the axial neighbourhoods needed at u, u+s_1 and u+s_2, and the shifted neighbours w+s_j in each of the four applications of the second rule for targets ±s_1 or ±s_2. Thus |F|=18d−15. Every potential centre with its stencil entirely interior is blocked by an element of A or an endpoint of an edge of B.

**Boundary accounting.** A vertex incident with b coordinate boundary faces has degree 2d−b. If b<=d−2 at least one neighbour colour is repeated, so it has at most d singleton neighbours. If b=d it has at most d as well. Only b=d−1 allows a surplus of one; this occurs at H=2^(d−1)d(n−2) vertices. Counting singleton incidences gives d(n−1)n^(d−1)+|B| <= d n^d − |A| + H, hence |A|+|B| <= d n^(d−1)+H.

A point of A blocks at most |F| centres. A single edge in axis k blocks at most |F union (F+e_k)| centres, equal to 24d−22 for k<=2 and 36d−48 otherwise. For the first type, overlap consists of 16 sites in the plane and 6 per shifted plane; for the second it is 18 sites, at the two interfaces with the central plane. The max U=36d−48 bounds both. Thus there are at most U(d n^(d−1)+H) blocked centres. There are exactly (n−6)^2(n−4)^(d−2) potentially usable centres. This proves a somewhat stronger numerical criterion whenever the latter exceeds the former. It also extends to anisotropic boxes: replace d n^(d−1) with (product n_i) sum 1/n_i, H with 2^(d−1)sum(n_i−2), and the count of centres with (n_i−6)(n_j−6) product_{k!=i,j}(n_k−4), for any two chosen axes.

For d>=3 and n>=4, H/(d n^(d−1))<=4/n because (2/n)^(d−3)<=1. By multiplying the elementary inequalities (1−a)(1−b)>=1−a−b, the fraction of potential centres is at least 1−(4d+4)/n when n>=7. For n>=Ud+4d+9 we have n−(4d+4)>=Ud+5>Ud+4Ud/n, so at least one stencil is clean, contradiction. Restriction then gives the stated result for arbitrary grids with all sides at least the threshold.

## Exact limitation of one competing construction

Let A be a finite abelian group of order m, with I nonzero elements equal to their own negatives. In an additive colouring c(x)=sum_i x_i w_i in A, nonzero weights fall in I singleton sign classes and (m−1−I)/2 ordinary sign pairs. A singleton class can be used by at most one axis, of length 2 or 3. An ordinary class can be used by one axis of any length, or by two distinct axes both of length 2. Conditions are necessary and sufficient. An alternating four-vertex path has step weights a,−a,a, so all its steps use one class. For an ordinary class repeated in two axes with one long axis, direct the long axis so its same-signed step can be used twice, with the opposite-signed step in the other axis between them. Three axes in an ordinary class also suffice. Conversely with only one ordinary direction the middle step backtracks, and with two length-two axes a three-step nonbacktracking path must repeat its first signed axis, which a length-two axis cannot do. In a singleton sign class sharing any two axes yields an alternating path around their elementary square, and a single length-four axis suffices along a line. No such path is possible with a single side of length at most three.

Let l_3,l_4,b count length 3, length at least 4, and length 2 axes. Put x=min(l_3,I), y=min(b,I−x). The necessary and sufficient capacity is

    l_4+l_3−x+ceil((b−y)/2) <= (m−1−I)/2.

Assign singleton classes to length-three axes first: each such assignment saves one ordinary pair, while assigning to a short axis saves at most one; then use leftover singleton classes for short axes. This also proves optimality of the greedy allocation. In a cyclic group, the least modulus is 2s if l_3>0 or b is odd, and 2s+1 otherwise, where s=l_3+l_4+ceil(b/2). Modulus size bounds the number of colours but need not equal the number actually used. This is a classification of a restricted construction, not a lower bound against all star colourings.

For the length-three cube P_3^d a group of exponent two with at least d nonzero elements colours it by distinct nonzero weights. Among finite abelian groups the smallest possible ambient order for additive colouring here is 2^ceil(log_2(d+1)): for m<2^t, its Sylow 2-part has order 2^v and m+2^v<=2^t, so total available sign classes <=2^(t−1)−1. This yields N_d>=4 for d=2^t−1, 2^t−2, or 2^t−3, for dimensions d>=3, without claiming novelty of the elementary binary construction. It does not show a matching lower bound on N_d in general.

## Verification and scope

The literal verifier enumerates the offset requirements independently of the closed formula and checks edge-shadow counts, exact boundary inequalities, and all proper and four-vertex-path constraints in the finite additive fixtures. Tests are not the reason the all-dimensional statements hold; the proofs above are. Recent-source originality checks were focused, not exhaustive. No unrestricted star-spectral, torus or hypercube conjecture is claimed.
