# Four exceptions per independence unit: fixed-end Hamilton paths

Let b(k) be as defined in the [literature review](README.md). We prove:
1. **b(k) ≥ 4k−4** for all k ≥ 1, improving the previously cited 2k−2 lower bound.
2. **The limit b(k)/k exists** and equals sup over j≥1 of (b(j)+3)/j. In particular it is at least 4. A single witness with more than 4j−3 exceptions at independence j would force the limiting coefficient strictly above 4. We do not determine the limit.
3. For each k≥2, there is a Hamiltonian graph with independence number k+1, on 4k vertices, with no cycle of length 4k−1. Thus the original unmarked near-spanning question cannot have a universal coefficient below 4. The comparison for this last claim is a lower obstruction, not an upper bound or a claim that the coefficient is optimal.

## Exact composition

The use of a saturated separator component count is classical, and [Zhan, §2](https://arxiv.org/html/2609.05468v1#S2) uses a closely related construction for minimum-degree obstructions to near-spanning cycles. The contribution here is the exact fixed-end exception count under composition and its consequences for the independence parameter.

Take r disjoint nontrivial graphs H₁,…,Hᵣ, each equipped with distinct ends aᵢ,bᵢ of a Hamilton path. Start with a clique on r+3 new vertices: terminals s,t and separators x₀,…,xᵣ. Add just the edges xᵢ₋₁aᵢ and bᵢxᵢ for every i. Writing kᵢ=α(Hᵢ) and eᵢ for their numbers of fixed-end exceptions, the new graph has α=1+∑kᵢ: an independent set contains at most one clique vertex, and s can be combined with all individual independent maxima. Concatenation gives the required s–t path.

Let X consist of the r+1 separators. Removing X leaves the anchor {s,t} and r nonempty pieces Hᵢ. In any s–t spanning path, removing X leaves at least r+2 path segments: each piece occurs and the two terminal segments are distinct (a segment inside {s,t} containing both ends would be the whole path). Exactly r+2 are available, hence every piece is traversed once, and no two separators are consecutive. Deleting any separator makes this count impossible. Deleting a piece endpoint still leaves its piece nonempty, but now it has only one connecting edge and cannot be an internal segment. If an internal vertex of a piece is deleted, the same count proves that the global path exists if and only if the corresponding fixed-end path exists in that piece after the deletion. The “if” direction is direct concatenation. Consequently the exception number is **1+∑(eᵢ+3)**, exactly. This reasoning is insensitive to cutvertices or extra edges within the Hᵢ.

Taking a single piece gives b(k+1)≥b(k)+4, and iterating from the two-vertex complete graph gives a graph on 4k−2 vertices with all its 4k−4 internal vertices exceptional. The terminals remain adjacent. For the limiting formula, fix j and write k=1+qj+r with 0≤r<j. Use q optimal j-pieces and r copies of K₂. Then b(k)≥1+q(b(j)+3)+3r, which proves the liminf lower bound for each j. The limsup upper bound is immediate from the supremum, which is finite by Liu–Yang–Zeng Theorem 1.2. No assumed asymptotics beyond that supplied finite linear upper bound are needed.

## Transfer without a marked edge

In the iterated one-piece construction replace the terminal edge st by s–u–v–t, inserting two degree-two vertices. The old spanning path closes to a Hamilton cycle. A cycle omitting precisely one vertex cannot omit just one of u,v, because the other then has degree at most one. A cycle using both uses their whole chain, hence also s,t. After removal of the chain it would yield a fixed-end Hamilton path after omitting one old internal vertex, which is impossible. The independence number rises by exactly one: an old maximum independent set can add at least one of u,v. Conversely, if both s,t are picked, neither new vertex can be picked and the old portion exceeds the old independence number by at most one; if not both are picked, the old portion is independent in the old graph and at most one new vertex is picked.

## Verification and novelty limits

The linked paper explicitly leaves the fixed-end asymptotic question open and quotes coefficient 2 for its lower bound. The proof above establishes a limit and improves its lower bound; it does not prove that the coefficient is 4. Standard cut/component counting is not claimed new. The scoped novelty is the preserved two-end exception profile under exact composition and its consequences. No earlier matching statement surfaced in the targeted gate; broader priority is not established. Finite tests are described separately and do not replace the proof.
