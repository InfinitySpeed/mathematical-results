# Elementary positivity of claw- and net-free graphs

Literature gate, 18 December 2026, 17:00 UTC. All graphs here are finite simple undirected. A claw is the induced 3-leaf star and a net is an induced triangle with three separate pendant leaves. Question: is every coefficient of the elementary symmetric function expansion of the chromatic symmetric function of every (claw, net)-free graph nonnegative? Equivalently these are exactly the strongly e-positive graphs, since induced subgraphs remain in the class and neither forbidden graph is e-positive.

- [Foley–Hoàng–Merkel, published Conjecture 21 and §4](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v26i3p51/pdf/#page=17): finite verification through nine vertices; the necessity direction of the strongly positive characterization is immediate from the two obstructions. Their §2 also records the known e-positivity when the independence number is at most two. Disconnected graphs need not be tested separately because the symmetric functions multiply.
- [Bayer, Castellano and Celano, §1 and Theorem 1.1](https://arxiv.org/html/2612.27462v1#S1): explicitly reports the joint claw-and-net-free e-positivity question open; their nonnegativity result is in the Schur basis for at most two parts exceeding one, and is not the elementary-basis statement. Recent counterexamples to the broader Schur claim for all claw-free graphs do not settle the joint condition.
- [Hikita](https://arxiv.org/abs/2410.12758) and [recent follow-on references in Bayer et al.](https://arxiv.org/html/2612.27462v1#bib): incomparability graphs of (3+1)-free posets are a separate subclass, not the target.
- Checked alternate phrasing “induced claw-or-net,” “strongly e-positive” and finite-order census searches, with the Dec 18 paper as latest direct primary status found. No higher complete verified order was located in this pass; that is not a claim of exhaustive priority.

Progress criterion: certified extension beyond nine or a structural implication not already in these baselines. Negative numerical data alone do not settle the conjecture.

## Outcome

[Exact proof certificate and structural reduction](RESULT.md), [hypotheses](hypotheses.md), [replay](verification/replay.sh). Every eligible graph through order 12 passed. The three order-12 generation variants agree, and an all-order top-coefficient identity gives partial positivity through order 15. The unrestricted conjecture remains open.
