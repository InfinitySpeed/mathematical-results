# Linear-size cubic counterexamples to connected edge partitions

Historical priority remains provisional.

## Statement and baseline

An s-partition of a finite graph is a partition of its edges into connected subgraphs of exactly s edges; here we require that s divide the total edge count. Barát–Blázsik–Máčajová–Mazák, *Simple cubic graphs without connected s-partitions*, arXiv:2612.40746v1 (24 December 2026), https://arxiv.org/html/2612.40746v1, proved existence of a finite simple cubic 2-edge-connected graph without an s-partition for every s≥4. Their construction for s≥7 uses s identical two-branch blocks, each branch with distance at least s−1, and therefore at least s(4s−5) edges (indeed branch size M≥2s−3 by their construction). Their concrete examples for s=4,5,6 have 60,345,132 edges respectively. Their Conjecture 1.1, due to Jünger–Reinelt–Pulleyblank, concerns 3-edge-connected graphs; it is **not settled here**.

**Theorem.** For every integer s≥9 divisible by 3 there is a finite simple cubic bridgeless graph with exactly 5s edges, no s-partition. For every integer s≥11 not divisible by 3 there is such a graph with exactly 6s edges. For s=4,5,7,8,10 there are examples with respectively 60,135,84,72,90 edges. For s=6 retain the authors' 132-edge graph (not a new bound). Thus the construction is linear rather than quadratic, and for all s≥11 uses just five or six pieces' worth of edges. Its order is 2|E|/3. These are existence upper bounds for the smallest obstruction size, not global optima.

## 1. Branches and heterogeneous rings

Use the two branch types already described in the primary source: a diamond (K4 minus an edge) with its two degree-two vertices attached to degree-one terminals gives a branch of seven edges and terminal distance four; K3,3 with one edge deleted and its endpoints attached to the terminals gives a branch of ten edges and terminal distance five. Replacing an edge by a fresh diamond plus the two attachment edges adds six edges and increases terminal distance by three when performed on the edge incident to the left terminal. Consequently for every M≥7 with M≡1 mod 3 there is a simple branch Q(M) with M edges, degree-one terminals, all other vertices cubic, distance D(M)=ceil(M/2), every edge lying either on a cycle or on a terminal-to-terminal path.

A block B(M,N) consists of two such branches sharing only their left and right terminals; both terminals have degree two. A second block D consists of two diamonds joined in series by an edge between one degree-two vertex of each diamond, with the two remaining degree-two vertices as terminals. D has eleven edges and terminal distance five.

Arrange m≥2 disjoint blocks cyclically, attaching the right terminal of each block to the left terminal of its successor by one ring edge. The graph is simple and cubic. Each branch cycle is retained; any branch edge on a terminal-to-terminal path lies on a cycle using another path inside the block; each other block edge on a terminal-to-terminal path lies on a cycle using the rest of the ring. Ring edges are on a cycle traversing the ring and one path through every block. In particular, the resulting graph is connected and bridgeless. Its number of edges is Σ_i (L_i+1), where L_i=|E(B_i)|.

## 2. New crossing exclusion

In any s-partition, if a piece contains two different ring edges, it must traverse a full intervening block: a simple path within that piece joining endpoints of two distinct ring edges passes through at least one block from one terminal to the other and uses both adjacent ring edges. This is because connections between distinct blocks exist only via the ring edges. Select one traversed block. Both adjacent ring edges belong to that piece, hence all remaining edges of the block must be partitioned into pieces entirely internal to it. The piece uses at most s−2 internal block edges and their count must be congruent to L modulo s. Therefore either L mod s=s−1 or terminal distance > L mod s suffices to exclude traversal (count zero cannot traverse distinct terminals).

For B(M,N), there is a further sufficient criterion. Put a=M mod s and b=N mod s, with 0≤a,b<s. If a traversing piece uses a full path through the M-branch, it consumes both terminal edges of that branch and at least D(M) edges in it. The leftover edges of that branch cannot be connected to the other branch through either terminal. All remaining pieces are internal to the block, so the N-branch must lose at least b edges. The traversing piece thus uses at least D(M)+b+2 edges counting the two ring edges. Symmetrically it uses at least D(N)+a+2 if its path is through the N-branch. The two inequalities
D(M)+b+2>s, D(N)+a+2>s
therefore suffice to exclude any traversal. This condition allows distances much less than s−1. In what follows every block satisfies either this criterion or the preceding residue-distance criterion. Hence each s-piece contains at most one ring edge.

## 3. Transfer arithmetic and a three-block obstruction

Let k_i be the number of edges in the piece containing the ring edge entering block i that lie in block i. Then 0≤k_i≤s−1; at its right terminal the next ring-edge piece uses j_i=s−1−k_(i+1) block edges. Each is a connected rooted fragment, possibly empty, and they are edge-disjoint. All remaining block edges are partitioned internally. Thus
k_(i+1) ≡ k_i−(L_i+1) ≡ k_i+q_i (mod s), q_i≡−L_i−1 mod s, 0≤q_i<s.
This modular condition is the transfer principle of the primary paper; heterogeneous blocks are permitted here.

For B(M,N), when both fragments are nonempty each terminal loses at least one of its incident branch edges. Consequently no leftover connected piece can contain edges from both branches, and the numbers deleted in the branches are congruent to a and b modulo s respectively. In particular k_i+j_i≥a+b. Thus the transfer arc is absent whenever both fragments are nonempty and k_i+j_i<a+b. This conclusion only gives an arithmetic superset of feasible transfers; showing that no closed walk exists in that superset is sufficient, not claiming an arbitrary permitted arc has a realization.

Suppose a+b=2s−1−q, where 1≤q≤s−2. Then the shift is q. For k∈[1,s−q−2], k+q<s−1, both fragments are nonempty, and k+j=s−1−q<a+b. Hence precisely these starts are *excluded by this criterion*. Surviving starts lie in {0}∪[s−q−1,s−1]. After shifting q, their possible outputs lie in {s−1}∪[0,q].

Now take three blocks with shifts q_1,q_2,q_3≥2 summing exactly s (hence each ≤s−4). For every adjacent pair (cyclically), q_i+q_(i+1)≤s−2. The intersection of the output set of the first with the surviving input set of the next is contained in {s−1,0}. Thus in a hypothetical closed walk *every* state is in {s−1,0}. No shift q_i∈[2,s−2] maps one of these two residues to the other or to itself. Contradiction. This is why heterogeneous rings with only three blocks can give a nonpartitionable graph.

## 4. Uniform closed formulas

For s≥21, define q_1,q_2,q_3 as follows.

If 3 divides s, let m=s/3. Pick three positive integers as equal as possible summing to m (each floor(m/3) or ceil(m/3)), and multiply each by 3. Thus the resulting shifts sum to s, are multiples of 3, and differ from s/3 by at most 2.

If 3 does not divide s, let q_1=q_2 be an integer nearest s/3 congruent to 2s modulo 3 (either tie is fine), and let q_3=s−2q_1. All shifts differ from s/3 by at most 3. In either case 2≤q_i≤s−2, using s≥21.

Set R_i=2s−1−q_i. Set e_i=0 for all i if 3 divides s, and otherwise e_1=e_2=0,e_3=s. Choose an integer a_i nearest R_i/2 congruent to 1−e_i modulo 3, and set b_i=R_i−a_i. Define branch sizes
M_i=a_i+e_i, N_i=b_i.
By the congruence choices, M_i≡N_i≡1 mod 3: if e_i=0, R_i≡2 mod3, and if e_i=s, R_i≡2−s mod3. Also |a_i−b_i|≤3. Since q_i≥4 for s≥21, max(a_i,b_i)≤(2s−1−q_i+3)/2≤s−1. Since q_i≤s/3+3, min(a_i,b_i)≥5s/6−7/2≥14. Thus a_i,b_i are the actual residues of M_i,N_i; all branches exist.

For either branch, D(M_i)+b_i+2 and D(N_i)+a_i+2 are each at least (3/2)(5s/6−7/2)+2 =5s/4−13/4>s (s≥21). The relaxed crossing condition applies. The three shifts are exactly q_i and their forbidden ranges are those of Section 3, so no s-partition exists.

The total edge count is
Σ_i(M_i+N_i+1)=Σ_i(2s−q_i+e_i)=5s+Σ_i e_i.
This equals 5s if 3 divides s, and 6s otherwise.

## 5. Finite exceptions and transition to the formula

In the following table each pair M,N specifies B(M,N); D is the eleven-edge double-diamond transit block. Use the displayed cyclic order. The ordinary branch- and residue-distance crossing checks, and the complete list of at most s possible initial residues, certify every row, with no need to infer from numerical heuristics. See verify.js for exact integer replay and literal graph construction.

| s | cyclic list | edges |
|---:|---|---:|
|4|(7,7) repeated four times|60 (known)|
|5|(7,16),(19,19),(13,19),(19,19)|135|
|7|D,(13,13),D,(13,19)|84|
|8|(7,22),(7,13),(7,13)|72|
|9|(7,7) repeated three times|45|
|10|(19,28),(7,19),(7,7)|90|
|11|(10,19),(7,10),(7,10)|66|
|12|(10,10),(10,10),(7,10)|60|
|13|(10,25),(10,10),(10,10)|78|
|14|(13,25),(10,13),(7,13)|84|
|15|(13,13),(13,13),(7,13)|75|
|16|(13,31),(13,13),(10,13)|96|
|17|(16,31),(13,16),(10,13)|102|
|18|(16,16),(16,16),(10,13)|90|
|19|(16,37),(16,16),(10,16)|114|
|20|(19,37),(16,19),(13,13)|120|

For D at s=7 the terminal distance 5 exceeds 11 mod 7=4, so crossing is forbidden; no transfer arc exclusion from D is needed. For all other rows use the residue-based tests in Sections 2–3, including the case where a+b<s and thus no arc need be forbidden. For s=6 the primary article's K4-skeleton construction still gives 132 edges; no smaller example is claimed.

## 6. Restricted optimality (not global)

We can also show our linear leading constants are optimal within the following **precisely limited certificate class**: rings of above two-branch blocks, optional transit blocks with no holes, satisfying the crossing criteria of Section 2, and proving nonpartitionability solely by the modular branch-deletion missing arcs. For a two-branch block with branch residues a,b, the number of arcs excluded by that test is zero if a+b<s, and max(0,a+b−s−1) otherwise. Indeed in the latter case q=2s−1−a−b, and only nonwrapping starts with both fragments nonempty fail; their count is max(0,s−q−2). For each block with holes, its edge contribution e=L+1 is at least a+b+1, so the number of holes is at most e−s−2. There are at most s−3 holes per block.

As each modular transfer shift is a permutation on the s residues, each forbidden arc excludes at most one initial residue from the full cyclic walk (before imposing exclusions at other blocks). To certify no closed walk when s divides total edges, all s residues must be excluded, so at least two blocks have holes and total E≥3s+4. Since every cubic graph has an edge count divisible by 3, E≥6s if 3 does not divide s.

For 3 dividing s, E≤4s would force exactly two blocks with holes; three such blocks would imply E≥4s+6. The two hole blocks together have E≥3s+4, leaving at most s−4 edges for any other block. But no connected transit block with e≤s−4 can satisfy our residue-distance criterion (L=e−1<s, D≤L); nor can a two-branch block of this size satisfy the branch criterion, as D(M)+b+2≤M+N+2=e+1<s. Hence the putative ring has exactly two blocks with holes. Their shifts q_1,q_2 are positive and sum to s, since the total number of edges is divisible by s and each shift is in [1,s−1]. But their total number of holes is at most (s−q_1−2)+(s−q_2−2)=s−4 (here each has holes). Contradiction. Thus E≥5s in this certificate class when 3 divides s. This does not rule out stronger exact transfer exclusions, different graph arrangements, or smaller arbitrary counterexamples.

## Verification

node verify.js reconstructs the finite table and all general choices through s=2000 and directly checks 214 actual constructed graphs for simplicity, cubic degrees, connectivity, and absence of bridges. It checks the arithmetic crossing criterion and every residue. A separate bounded exact-cover engine, literal-check.js, tests selected finite examples without using any transfer inference and archives completion/cap status. No Lean proof compilation is claimed. The full argument above, rather than a finite test extrapolation, proves the infinite theorem.

See [Literature and verification](LITERATURE.md). The original existence theorem is credited, and the new comparison concerns only obstruction size.
