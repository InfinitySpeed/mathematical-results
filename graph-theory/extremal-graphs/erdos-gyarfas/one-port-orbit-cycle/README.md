# Erdős–Gyárfás: exact one-port cycle obstruction for maximal orbit plateaus

**Theorem.** Let a finite 2-group act by automorphisms on a finite simple graph \(G\) of minimum degree at least three. In the simple orbit quotient, let \(Q\) be a connected equal-size orbit component with no neighbor of strictly greater orbit size. Let a cycle of length \(n\) be a block in the 2-core of \(Q\), with all edges of that core leaving the cycle incident with at most one vertex of the cycle. If \(G\) has no power-of-two cycle, then the odd part of \(n\) is **3 or 5**. No bound on \(n\), on the order of \(G\), or on the attached trees is imposed.

In particular, for a locally maximal cactus plateau, a leaf cycle block of its 2-core whose length is neither \(3\cdot 2^k\) nor \(5\cdot 2^k\) suffices to prove that \(G\) has a power-of-two cycle. This does not claim that every cactus plateau works.

## 1. Reduction to one undecorated site

Use the [local matching law](../orbit-local-structure.md), [downward path law](../unequal-orbit-paths.md), and [equal-size cycle lifting](../orbit-cycle-lifting.md). In a hypothetical counterexample, matching labels M at distinct sites cannot be joined by simple paths of length \(2^k-1\); downward labels D at distinct sites cannot be joined at lengths \(2^k-2\). The actual degree at an orbit of \(Q\) is its degree in \(Q\) plus the indicators of its M and D labels.

Away from the single port, cycle vertices have degree two in the 2-core. Each off-core component is a tree attached to this core by at most one edge. Indeed, any extra cycle, or a path linking two attachment incidences, would add a nonempty subgraph of minimum degree two to the core. At a nonport cycle vertex with no tree, choose one of its labels, giving bare M or bare D. Otherwise retain just one rooted tree. Its height \(h\) gives the decoration \(A_h=(1+M_h,1+D_h)\) from the [tree profile proof](../acyclic-orbit-plateau/README.md). Drop all decoration at the port, which is the hole. For every distinct pair of sites and either cycle arc of length \(\ell\), equal-type label depths \(a,b\) cannot give a forbidden total \(a+b+\ell\). These paths lift to the required simple path in \(Q\); paths through a different core block are not needed. If there is no port, the previous [zero-hole theorem](../unicyclic-orbit-plateau/README.md) already suffices. A dyadic length \(n\) is excluded independently by cycle lifting.

## 2. Finite phase test with a hole, uniform in the cycle length

Truncate types at depth 7. As in the zero-hole proof, every height is represented by less than \(7+4\cdot 2^{\lfloor\log_2(8)\rfloor}=39\) height representatives, followed by the subset minimization (which preserves M parity). Use every compatible six-site ordinary word as a state, and append one ordinary symbol when all separations one through six are valid at total distances through seven. Define a state's phase set as the parities of index plus M-depth at its M-bearing symbols, indexing the six entries from zero. A state is bad if its phase set does not consist of exactly one parity.

A bridge takes an ordinary six-word \(u\), appends the single hole, and then appends the six ordinary symbols of a word \(v\). Check every pair crossing the hole of separation at most six. For a cyclic word on \(n\ge7\), a bridge can be closed by an ordinary walk from \(v\) to \(u\) of length \(n-7\). This counts transitions, not states, and allows overlapping endpoint words when \(7\le n<13\). The two checks in this directory both give:
- 2,901 ordinary states and 2,430,637 bridges;
- zero bridges closing by an even-length ordinary walk;
- 2,296,577 bridges closing by an odd-length ordinary walk, and **none** with a bad state on any such walk or with equal phase at the two endpoint words.

The first check traverses the ordinary state graph backwards, recording parity and whether a bad state appears. The second uses the literal depth recursion, constructs and checks crossing pairs directly, and traverses forwards with the same two independent bits of state. Both retain arbitrary repetitions in the ordinary walk. Thus the results apply to arbitrary \(n\), not just an enumeration of cycles through a finite order.

It follows that \(n\) is even for \(n\ge7\). On the ordinary part, phases of consecutive windows differ by one in their relative indices: the common five positions contain an M-bearing symbol, since three consecutive ordinary bare-D sites would violate the length-two D constraint. At the bridge, the opposite relative phases of \(u,v\) agree when indexed along the cycle, because their starting indices differ by seven. Consequently all M-bearing sites share a single absolute phase.

## 3. Halving and its exact limitation

When \(n\ge8\) is even and not a power of two, retain sites of parity opposite the M phase. Every retained nonhole site is bare D or \(A_{2r}\). Project each of its original D depths \(2d,2d+1\) respectively to new M and D depth \(d\). As in the zero-hole proof, either projected forbidden length would double (and, for two new D points, add two) to a forbidden original D length. The retained types project exactly as follows:
\[
 \text{bare D}\to\text{bare M},\qquad A_0\to\text{bare D},\qquad A_{2r}\to A_{r-1}\quad(r\ge1).
\]
The last equality follows from the even-index recurrence \(D_{2r}=\{2r-1-4i\ge0\}\cup 2(D_{r-1}+1)\). After adding one, its even depths project to the **positive** sequence \(r,r-2,\ldots\), and its odd depths to \(1+D_{r-1}\).

If the port were omitted, the projection would be a zero-hole decorated cycle of non-dyadic length \(n/2\), impossible by the zero-hole theorem. Hence the port remains, and we obtain a shorter one-hole decorated cycle. Continue until an odd length at least seven (impossible) or a length \(3,5,6\) (the only non-dyadic cycle lengths below seven). This proves the claimed restriction, and in particular M depths measured by either arc from the port have odd parity when \(n\ge8\) in a hypothetical counterexample.

The restriction is **sharp for the abstract path constraints**, not an existence claim about graphs. At length 3 take (hole, bare M, bare D); at length 5 take (hole, bare D, bare D, bare M, \(A_0\)). Both satisfy the full, untruncated two-arc tests. To double a valid one-hole cycle, keep the hole, replace every old symbol by the exact preimage above, and insert a bare M immediately after every old site. New M labels all have the same absolute phase, so pairwise M totals are even. Only doubled old sites have new D labels. If two such depths have opposite parity their total is odd; otherwise a new forbidden D total projects to an old forbidden M or D total. Both arcs project in the same way. This gives a valid decoration on every \(3\cdot2^k\) and \(5\cdot2^k\); any theorem excluding those lengths for actual plateaus must use information beyond one cycle and its rooted trees.

## Verification and scope

Run node phase-bridge.js and node independent-bridge.js. The finite computations verify phase rigidity only. The classification at arbitrary lengths is the exact halving and inverse argument. The separate inverse controls check 257 depth profiles and 16 full cyclic witnesses. The unrestricted verification remains order 40 in [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594); neither this result nor abstract witnesses settle order 41 or the unrestricted conjecture.
