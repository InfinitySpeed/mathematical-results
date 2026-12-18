# Exact modular-cycle extremum at vertex cover at most k+1

Occurrence: 2026-12-18 00:00 UTC. Status: proved for the stated structural restriction; unrestricted conjecture open.

## Public baseline checked first

[Bai, Chu, Li, Park and Ryu, arXiv:2606.02356v2](https://arxiv.org/html/2606.02356v2#S5), Conjecture 5.4, propose that for each integer k≥3 and all sufficiently large n, a 2-connected graph without cycles of length 2 modulo 2k has at most binom(k,2)+k(n−k)+1 edges. The proposed unique extremal graph is the join of K_k with an edge and n−k−2 isolated vertices. Their theorem for cycles of length 2 modulo 4 handles k=2, not this range. The earlier extremal-cycle literature (including [arXiv:1606.08532](https://arxiv.org/abs/1606.08532)) addresses the unrestricted modular numbers with differing moduli, residues or regimes. The original source reports the general problem and previous theorems in §1. Searches for the conjecture number, the residue 2 modulo 6, the join construction and small vertex cover found no source settling the present small-cover regime; this is a bounded search, not a priority guarantee. The Hamiltonian bipartite closure step is classical; its elementary proof is included.

## Result

For every k≥3 and n≥2k+2, a simple graph with vertex cover at most k+1 and no cycle C_(2k+2) has at most kn−k(k+1)/2+1 edges. Equality holds only for the proposed join, or, when n=2k+2 and without requiring 2-connectivity, for a second graph with a leaf explicitly described in the proof. Thus the original modular conjecture and its uniqueness claim hold on this entire bounded-cover class, with a sharp starting order in this class. For the upper bound we need to forbid only the first admissible cycle length. This is not a new unconditional bound for arbitrary 2-connected graphs.

- [Proof](proofs/exact.md)
- [Fifty-entry hypothesis ledger](hypotheses.md): 14 structural checks across four dependent stages; 36 not tested.
- [Exact replay](verification/replay.js), using cyclic hub order and distinct-leaf matching, not closure; [output](verification/output.txt). The finite replay does not establish the theorem. It checked 14,472 neighborhood multisets in ten parameter pairs, independently finding 14,412 forced cycles and the two predicted types for all remaining profiles.
