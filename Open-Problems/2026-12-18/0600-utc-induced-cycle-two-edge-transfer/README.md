# Induced cycle packing in cubic graphs: two-edge transfer

Baseline checked 18 December 2026 at 06:00 UTC. [Henning–Joos–Löwenstein–Sasse, Conjecture 1](https://arxiv.org/html/1406.0606v1) asks whether every finite simple cubic n-vertex graph has a vertex set of size at least n/2 inducing a 2-regular graph. Their general lower bound is (n+2)/4, and their claw-free lower bound is >13n/20. [Knor–Sedlar–Škrekovski, arXiv:2608.17851v2](https://arxiv.org/abs/2608.17851v2) report that this conjecture remains open; their counterexamples refer to different conjectures involving (1,2)-domination. [Erveš–Tepeh](https://dirros.openscience.si/Dokument.php?id=35341&lang=slv) study the related domination comparison, not a global lower-bound proof. [Davis's short-factor work](https://itsdavis.com/solved-conjectures/results/induced-cycles-short-factors/squares/) must be distinguished from arbitrary cubic inputs; no new triangle/square-factor result is claimed here. Searches for c_ind, induced 2-regular subgraphs, induced cycle packing, diamonds and 2-edge cut reductions did not produce an unrestricted closure.

Target: exact two-terminal replacement accounting, with certified sufficient or failing reductions for an unrestricted smallest counterexample. No priority claim based solely on a literature search; generic bounded-interface dynamic programming is not claimed new.

## Outcome

Four adaptive rounds, 10 hypotheses tested and 40 deferred. The exact join law and explicit reusable collar formula give a small-cut reduction for an unrestricted smallest counterexample, plus a counterexample to the naive superadditive statement. The unrestricted conjecture and public general lower bound are unchanged.

- [Proof and exact formula](proofs/collar-transfer.md)
- [Hypothesis ledger](hypotheses.md)
- [No-dependency exact replay](verification/replay.js), including 231,840 marked order-eight pieces, 30 literal joins and 76 literal collar checks.
