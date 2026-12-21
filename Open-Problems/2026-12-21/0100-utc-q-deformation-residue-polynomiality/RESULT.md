# Residue-class polynomiality for q-deformed graphic arrangements fails in every characteristic

**Theorem.** For every prime p there exists a connected simple subcubic 3-colorable graph G on at most 470 vertices, with vertex-disjoint triangles, for which there do not exist an integer m≥1 and a rational function R(Q) over C satisfying

    χ(A_G^(p^k), (p^k)^3) = R(p^k)

for all sufficiently large multiples k of m. The theorem is an existence result in the explicit finite graph family below, not identification of one member or a minimal counterexample. It answers [Nian, §8 question (2), arXiv:2612.27943v1](https://arxiv.org/html/2612.27943v1) negatively, in every characteristic. If a bivariate polynomial formula existed on every residue class of k modulo a period, evaluation at T=Q³ on the zero class would give such an R. No characterization in §8 question (1) is claimed.

## 1. The transfer identity, using simple graphs only

Let q be a prime power, and let v=q²+q+1. Define N_G(q) to count maps from V(G) to PG(2,q) that give independent points on every clique. By [Nian–Tsujie–Uchiumi–Yoshinaga, Theorem 14](https://doi.org/10.37236/14149), or [Nian, eq. (2.1)](https://arxiv.org/html/2612.27943v1),

    N_G(q) = χ(A_G^q, q³) / (q−1)^|V(G)|.

Take the fixed incidence template of §2. Use a distinct occurrence vertex for each of the three positions in each of its 50 triple predicates. Within the six required noncollinear triples, make triangles. For each of the 44 required collinear triples, optionally make a triangle, indexed by a subset B of those 44 triples. Distinct triples have disjoint occurrence vertices.

There are 26 point labels after identifying the one output equality. Tie the occurrence vertices of each label by an abstract tree whose leaves are those vertices and whose internal vertices have degree three. For two occurrences use one tree edge. For at least three, use a trivalent caterpillar: line up m−2 internal vertices, attach two leaves to each end and one to each middle vertex when m≥4; when m=3 attach all leaves to the single internal vertex. Each label occurs at least twice. Do not insert the abstract tree edges as graph edges. For any of these edges ab, a selectable equality tester is instead a fresh vertex joined to a,b, with no neighboring tester. Its two endpoints are nonadjacent in the actual graph: an edge joining two occurrence leaves occurs only for a two-occurrence label, and the two leaves come from distinct triples. Denote the selected tester set by J, and the resulting graph by G_(B,J).

Given fixed colors on its endpoints, a tester has v−1 choices if they are equal, and v−2 if distinct, because its only constraints come from its two edges. Thus its choice count minus (v−2) is exactly the equality indicator. Multiply this identity over all 222 abstract edges and expand. Once the resulting indicators are imposed, the internal vertices have no remaining freedom, and each set of leaves for the same point label has one common color. To impose collinearity, use 1 minus the indicator of independence for each of the 44 triple predicates. Including independence constraints for their optional triangles gives exactly this second expansion. Consequently the number I_p(q) of assignments of projective points to the template is

    I_p(q) = Σ_(B,J) (−1)^|B| (2−v)^(222−|J|) N_(G_(B,J))(q).

There are no unintended constraints: the only triangles are the explicitly chosen triangles within triple slots, testers lie in none, and graph colorings of the resulting subcubic graph have no clique of order four. A 3-coloring assigns 0,1,2 to the three slots of each triple, color 0 to internal tree vertices, and any color distinct from both endpoints to each tester. Every occurrence has at most two triangle edges and one tester edge, every internal vertex at most three tester edges, and each tester has degree two.

For the vertex bound, there are 150 occurrence vertices, 150−2·26=98 internal vertices, and 2·150−3·26=222 potential testers. Thus |V(G_(B,J))|≤470. Taking components maintains all the asserted restrictions.

## 2. A fixed nondegenerate incidence template

Use coordinates in the affine chart z=1. The four named frame labels I=[1:0:0], J=[0:1:0], O=[0:0:1], E=[1:1:1] are first required to be in general position (the four triples are noncollinear). The displayed coordinates are the normalization by the unique projectivity taking an ordered projective frame to this frame. For distinct endpoints use notation ab for their line. Every intersection below contributes two required collinear triples. The projective lines used are distinct where they intersect, including at the field values 0, 1 and −1.

Define A=EJ∩OI=(1,0), H=EI∩OJ=(0,1), and D=AH∩IJ=[1:−1:0]. Require x,y on the x-axis OI and require x,I,J and y,I,J noncollinear, making x,y finite. Denote a coordinate on the x-axis by X(a)=(a,0). Put Y(b)=X(b)D∩OJ=(0,b).

* Addition of X(a),X(b): after constructing Y(b), form P=X(a)J∩Y(b)I=(a,b), then take PD∩OI=X(a+b).
* Multiplication of X(a),X(b): after constructing Y(b), form P=AJ∩Y(b)I=(1,b), R=OP∩X(a)J=(a,ab), Z=RI∩OJ=(0,ab), and ZD∩OI=X(ab). In particular OP cannot be vertical, even for b=0, and all parallel transports use distinct affine and infinite endpoints.

Use three multiplications to form x², x³ and y². Use one addition and one equality on the two result labels as follows:

| characteristic | addition | imposed equality | affine curve |
|---|---|---|---|
| 2 | y²+y | equals x³ | y²+y=x³ |
| 3 | x³+x | equals y² | y²=x³+x |
| p≥5 | x³+1 | equals y² | y²=x³+1 |

The template consists of four frame labels, three initial intersections, two inputs, five outputs per multiplication (including the intermediate intersections), and three for the addition, hence 27 labels before the final equality. The 44 collinear triples consist of six for initial intersections, two for the input chart, thirty for the three multiplications and six for the addition. The six noncollinear triples are the four frame conditions and the two input chart conditions. In each of the three variants all 26 post-identification labels occur at least twice. This count can also be read from the exact program in verification/cubic.js. In the fixed frame, every solution of the curve equation determines exactly one assignment of all gadget points and conversely. No exceptional solutions are discarded.

All three projective closures are smooth with exactly one point at infinity. In characteristic 2 the affine y derivative is 1, in characteristic 3 the affine x derivative is −1, and for p≥5 the simultaneous affine derivative zero at (0,0) is not on the curve. At the point at infinity [0:1:0] the homogeneous z derivative is nonzero. Therefore each is a smooth projective genus-one curve C with a rational point. The action on ordered frames is simply transitive, so

    I_p(q) = |PGL(3,q)| ( #C(F_q) − 1 ),
    |PGL(3,q)| = (q³−1)(q³−q)(q³−q²)/(q−1).

## 3. Contradiction on every sequence of multiples

From the [classical genus-one zeta formula](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=157), for q=p^k,

    #C(F_q)−1 = q−α^k−β^k,     |α|=|β|=sqrt(p)>1.

For every m≥1 the sequence s_j=α^(mj)+β^(mj) is unbounded. If α^m=β^m this is immediate; otherwise
α^(mj)=(s_(j+1)−β^m s_j)/(α^m−β^m), so boundedness would force a contradiction. A rational function R(q) equal to q−s_j at q=p^(mj) for all sufficiently large j is impossible: R(q)−q has growth O(sqrt(q)) on this sequence, so its integer degree at infinity is at most zero and it is bounded there. This contradicts unboundedness.

If each graph in the finite family had some good progression k divisible by m_G, take the common multiple of the finitely many m_G. After dividing each characteristic evaluation by its (q−1)^|V| normalization the transfer identity would make I_p(q) rational in q on that progression, as all coefficients in it are polynomial in q. Dividing by the nonzero frame count would contradict the preceding paragraph. Thus at least one family member is an obstruction on every zero progression. If it is disconnected and all its components had some good zero progression, their characteristic polynomials multiply (equivalently, N-values and lifts multiply), again giving a good common progression. Hence a connected obstruction exists.

## 4. A separate positive class for question (1)

Let H be any triangle-free graph on n vertices. Form G by joining two nonadjacent new vertices to all of H. Then G *does* have bivariate polynomiality, for every prime power. In particular all K_(2,a,b) do. Here is an explicit proof and formula.

For T=q^k, write v_j=(q^j−1)/(q−1) and use (x)_j for a falling factorial. If the two added projective colors coincide, divide by their common one-dimensional subspace. Each remaining vertex projects to a projective point of PG(k−2,q) with q lifts; each H-edge only requires the two projected colors to differ. The resulting term in the projective count is v_k q^n χ_H(v_(k−1)).

If the two added colors are distinct, fix their span W. The vertices of H colored inside W are an independent set I, with q−1 projective options each (exclude the two new colors). Others project to nonzero directions in the quotient by W. Write π for the partition of V(H) minus I by direction, with distinct directions for distinct blocks. When an H-edge has one end inside W and one outside, it is admissible automatically. When both ends have different nonzero quotient directions, it is also admissible. Within a direction block C choose a representative of that direction, and write its lifts as a q×q grid by using the two coordinates on W. An edge is admissible exactly when its endpoints differ in both coordinates: one coordinate protects each of the two triangles. Thus the number of choices for that block is χ_(H[C])(q)². Because H is triangle-free, these edges and triangles are all the constraints. The distinct-color term is

    v_k(v_k−1) Σ_(I independent) (q−1)^|I|
         Σ_(π partitions V(H) minus I) (v_(k−2))_|π| · ∏_(C∈π) χ_(H[C])(q)².

Multiplying both terms by (q−1)^(n+2) produces a polynomial in q,T. In the equal-color term expand the chromatic polynomial by partitions into independent blocks; a falling factorial of order j then brings denominator q^j(q−1)^j, cancelled since j≤n. In the distinct-color term the falling factorial for j direction blocks brings denominator q^(2j)(q−1)^j. Each nonempty block contributes q² from its chromatic polynomial squared, and there are enough q−1 factors since j≤n; the prefactor v_k(v_k−1) has denominator only (q−1)². These expressions agree at T=q^k for every k≥2 for fixed q, and hence as polynomials in T. The known positive classes in [Theorems 16 and 23 of the original paper](https://doi.org/10.37236/14149) cover chordal or triangle-free graphs; this gives a distinct infinite family with triangles and induced four-cycles.

## Verification and novelty limits

The theorem uses identities and the genus-one counting theorem, not exhaustive enumeration. The replay has 16,337 coordinate assignments with 816,850 incidence checks, 1,995 literal unique intersections and ordered frame counts at q=2,3,5; 1,800 subcubic graph variant checks plus complete-maximal-template triangle verification and 16 full small expansion terms checked by an independent literal graph-coloring counter. The separate positive formula was verified on 52 labeled triangle-free graphs of order 0 through 4 at five field/dimension choices (260 cases). The finite family is explicit but too large for naïve enumeration; the proof does not identify a smallest or specific counterexample for any p. The point-count formula and projective arithmetic are classical. The new claim is the graph transfer and resulting negative answer, subject to independent review; no absolute priority claim is made.