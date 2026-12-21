# Literature gate: subcubic trees in the isolation game

21 December 2026, 13:00 UTC. In a finite tree, a move selects a vertex whose closed neighborhood meets an endpoint of a surviving edge; all edges incident to that closed neighborhood are then removed. Dominator minimizes total turns; Staller maximizes them. Both starting conventions are tracked separately. The target is the extremal behavior in **subcubic trees** of order at least 3, not the already refuted general conjectures.

- [Brešar–Dravec–Johnston–Kuenzel–Rall, original paper](https://doi.org/10.1007/s00373-026-03030-y): general upper bound n/2 in the no-K2 regime and proposed ceiling 3n/7.
- [Bujtás–Dravec–Henning–Klavžar](https://doi.org/10.46298/dmtcs.16132): exact paths and cycles, equality classifications at n/2, Dominator-start tree bound 5n/11, and the proposed 3n/7 tree bound. Paths and cycles are controls, not new results.
- [Hearn–Noohi–Strachan, arXiv:2612.22705](https://arxiv.org/abs/2612.22705), Propositions 2.2–2.3 and §5: refute the original conjectures; give at least 10n/23 on an infinite tree family, and 27n/62 on an infinite forest family; the sharp asymptotic constants are left open. The 23-vertex gadget has a degree-four vertex and does not settle the subcubic asymptotic constant.
- Variant-name and maximum-degree searches (isolation game, game isolation number, subcubic trees, degree three, 3/7, minimum counterexample) did not locate an all-order subcubic result. This is a targeted search, not a priority guarantee.

Test a complete small-order census via canonical leaf growth and exact minimax, distinguishing finite behavior and the possibility of a scalable construction. Also distinguish the unrounded Dominator-start tree threshold from a ceiling threshold for either starter.
