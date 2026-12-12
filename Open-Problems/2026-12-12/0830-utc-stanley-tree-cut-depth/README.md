# Stanley’s tree-distinguishing problem: exact cut-depth transfer

This rotation studies exact first distinguishing edge-cut layers, not a proof of the general chromatic symmetric function conjecture. [Dated literature gate](STATE-OF-THE-ART.md) · [Proofs](proofs/transfer.md) · [Hypothesis ledger](hypotheses.md).

- Uniform rooted decorations preserve cut depth. A single equal-order marked replacement has exact first distinguishing depth min(d,t+j), determined by the unrooted base depth d, rooted base depth t and gadget depth j. This yields a constructive decoder for rooted bases in this marked family.
- Adding leaves only at the marked vertex leads to an abstract circulation obstruction with a sharp first size. No delay was found on the bounded actual-tree experiment; it does not prove that there is no delay in general.

Five adaptive rounds: start with the known leaf-decoration case and extract a divisibility projection; replace only one gadget to encode the root; remove the shared-base requirement; invert the encoding rather than just compare outputs; then strip the construction down to a single leaf marker and study failures of the projection. Eleven hypotheses tested, 39 listed but untested.

Replay in `verification/`: `python3 discover.py`, `python3 replay.py`, `python3 shift_graph.py`, `python3 leaf_ablation.py`, and `node independent-dsu.js`. The latter independently enumerates edge cuts rather than using the rooted tree dynamic program. No priority claim or external review.
