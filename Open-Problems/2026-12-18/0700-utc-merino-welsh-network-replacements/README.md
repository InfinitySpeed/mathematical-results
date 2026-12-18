# Multiplicative Merino–Welsh for edge-network replacements

Baseline checked 2026-12-18. For a connected loopless bridgeless graph G the target is T_G(2,0)T_G(0,2) ≥ T_G(1,1)^2, or acyclic × totally cyclic orientations ≥ spanning trees squared. The graphic conjecture is open; it is stronger than the original maximum inequality. [Conde–Merino 2009](https://fs.unm.edu/IJMC/ComparingTheNumberOfAcyclicAndTotallyCyclicOrientations.pdf) is the original stronger formulation. [Váli, arXiv:2611.15008v1](https://arxiv.org/abs/2611.15008) gives the multiplicative condition m/(n−1)≤1.21 or ≥5.62, not the central interval; the maximum inequality separately covers ≤1.64 or ≥2.55. [Noble–Royle](https://bura.brunel.ac.uk/bitstream/2438/9384/1/Fulltext.pdf) prove the multiplicative inequality for series–parallel graphs. [Beke–Csáji–Csikvári–Pituk](https://doi.org/10.1016/j.aim.2024.109674) refute the general matroid extension, not the graphic case. [Csikvári](https://doi.org/10.1016/j.ejc.2026.104402) gives an altered-evaluation guarantee (2.355 in lieu of 2) and sufficient primal/dual circuit conditions. [October 2026 minimum counterexamples](https://arxiv.org/abs/2610.27706) concerns general matroids, and includes known restrictions on a minimal graphic counterexample; it is not a graphic resolution. [Davis's graphic reductions](https://itsdavis.com/solved-conjectures/docs/merino-welsh-research/) constrain candidates with small series/parallel classes.

Target of this run: two-terminal replacements in arbitrary connected loopless bases, with exact tests of whether terminal signatures give a certificate beyond the known density ranges. The ordinary and multiplicative targets and any inherited series–parallel cases must be recorded separately. Network substitution itself and the two-component spanning-forest transfer are classical; do not claim them as novelty. No global closure or priority claim.

## A two-terminal criterion

Let a connected loopless multigraph H have each edge e replaced by a connected loopless network N_e meeting other networks only at its two different terminals. Let:

- F_e: spanning two-forests separating the terminals; T_e: spanning trees.
- U_e: acyclic orientations without a directed path from the second to the first terminal; A_e: all acyclic orientations. Reversal gives the same U_e when the forbidden direction is reversed.
- C_e: strongly connected orientations on adding both artificial opposite terminal arcs; B_e: strongly connected orientations without artificial arcs.

Assume B_e>0. Write a,c,t for the three counts on the replacement G. For **every** spanning tree S of H,
```
t = sum over base spanning trees R of product_{e in R} T_e · product_{e outside R} F_e
ac ≥ product_{e in S} A_e B_e · product_{e outside S} U_e C_e.
```
In particular, with q_e=F_e/√(U_e C_e)+T_e/√(A_e B_e), one has
```
                 ac / t² ≥ (product_e q_e)^(-2).
```
This condition can absorb individual q_e>1 if others compensate. For sharp evaluation of this certificate use the tree S maximizing the normalized factors rather than the product bound.

**Proof.** A global tree restricts to either a tree or a separating spanning two-forest on each network: any interior component unattached to either terminal would be disconnected, and every restriction is acyclic. The networks joining their terminals then form a spanning tree of the base. These observations also prove the converse.

For the acyclic lower bound, first orient the networks on S arbitrarily acyclically. The resulting terminal reachability arcs lie on a tree, at most one per edge, so have a topological order. Fix one such order per choice. On every other edge allow any acyclic orientation not giving backwards reachability. A global directed cycle would either be internal or give a closed directed walk of strictly increasing terminal positions. Both are impossible. For the cyclic lower bound, require strong orientations on S. They put all terminals in one strongly connected component, and hence can substitute paths for both artificial arcs of every remaining network independently. Every real vertex then joins the same component. Counting the independent choices gives the stated product bound.

Put w_e=T_e/F_e and b_e=√(A_eB_e/(U_eC_e)). For a spanning tree S maximizing product b_e, the normalized tree sum satisfies sum_R product_{e in R}w_e ≤ (product_{e in S}b_e) product_e(1+w_e/b_e). Divide the orientation product by this bound squared and cancel the F_e. The bound counts all subsets; using only the terms of degree |V(H)|−1 gives a stronger certificate.

## Equal-length parallel paths

For k≥2 internally disjoint paths of length l≥1 (parallel edges allowed for l=1), the signatures are
```
F=l^k, T=k l^(k−1), U=(2^l−1)^k, A=2U−(2^l−2)^k,
B=2^k−2, C=2^k.
```
A forest cuts one edge from each path; a tree leaves exactly one path uncut. In an acyclic orientation a path of length l has one configuration giving terminal reachability in each direction. Forbid one direction for U, and use inclusion–exclusion for A, since having both directions creates a cycle. For strong connectivity every path has a consistent direction (its internal vertices have degree two), and both directions must occur unless both artificial arcs are supplied.

**Arbitrary host, six length-two paths.** Here U=729, C=64, F=64, T=192, A=1394 and B=62. Thus F/√(UC)=8/27 and T/√(AB)<2/3 (AB=86,428>288²). Therefore ac/t²>(27/26)^(2m) for m≥1 base edges. If the base has rank r≥1, the resulting edge/rank ratio is 12m/(6m+r), in [12/7,2); in particular none of these graphs is covered just by Váli’s published density intervals. Using bases with a K4 minor avoids overlap with the series–parallel theorem.

**Denser hosts need only three length-two paths.** If all networks have common signatures, write P=√(UC)/F and J=√(AB)/T. For m base edges, rank r≥1, the exact-tree version of the certificate reads P^(m−r)J^r ≥ τ(H). The matrix-tree theorem and arithmetic–geometric mean give τ(H)≤(2m/r)^r/(r+1). For k=3, l=2, P=√216/8 and J=√276/12. If z=m/r≥4, then P^(z−1)J>2z: at z=4 this is the exact inequality tested in the replay; thereafter log(P)>1/4≥1/z, so the ratio increases. In particular this covers every complete base on ≥8 vertices. For orders 2 through 7, substitute Cayley’s τ(K_n)=n^(n−2) into the exact-tree criterion; the integer checks in the replay establish all six. In this result the output edge/rank ratio is 6m/(3m+r), always in [1.5,2); for density ≥4 it exceeds 1.64 and is below 2.55. This is not a bound for arbitrary graphs of that density.

## Four adaptive iterations and scope

1. **Three tested assertions:** acyclic-terminal signature, strongly-connected signatures (including one artificial return arc), and the tree/two-forest signature. All passed direct path-orientation and forest counts.
2. **Three tested assertions:** exact spanning-tree composition, arbitrary-tree orientation product, and equality of independent gadget orientation counts over a tree host (acyclic and closed cyclic). Valid by proof and finite literal enumeration.
3. **Three tested assertions:** a certificate using just a frozen base order and individually strong gadgets; the flexible tree certificate; quantitative improvement for six length-two paths. The first is valid but weaker (needs eight paths of length two in its uniform threshold test); the second and third are proved. A sufficient threshold is not an optimal threshold for the inequality itself.
4. **Three tested assertions:** use exact host tree count instead of counting all subsets; use the Laplacian trace certificate at host density ≥4; use just two length-two paths in the same tree certificate over K4. The first two succeeded. The third fails for the certificate: 16 base trees exceed its normalized orientation lower guarantee; this is not a counterexample to Merino–Welsh. Using three paths succeeds for all complete hosts.

Total: **12 distinct assertions tested, 38 not reached**. The deferred budget was not used for additional hypotheses; no claim of 50 completed tests. Direct replay: 19 network parameter pairs (85,260 literal orientation masks); 74 host/assignment checks (1,169,504 literal orientation masks each for the orientation and edge-subset loops). No known public numerical global bound is changed. Network transfer identities are background; the scoped two-factor inequality and examples are the output of this run, not a claim of first publication. 
