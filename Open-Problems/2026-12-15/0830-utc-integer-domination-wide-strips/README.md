# Sixteen exact formulas for integer domination

This pass determines **eight open-grid** families and **eight cylinder** families for every width at the specified heights and demands. For nine rows at demand two the open answer is exactly **4n+2**; the cylinder answer is **4n**, with one additional unit at n=3, 4, 7 and 8.

The proofs use complete min-plus state-vector equalities, not a guessed period. On cylinders the open-grid shift supplies a nonnegative defect potential; exact zero and small-budget return languages then prove the lower bounds, while literal witness boards and compatible pumped walks prove the uppers.

* [Formulas and proof](RESULT.md)
* [Dated literature gate](STATE-OF-THE-ART.md)
* [Fifty-hypothesis ledger](hypotheses.md)
* [Replay and certificate data](verification/)

Inside the verification directory run `python3 replay.py --full` with a C++17 compiler. The complete independent paired-state test for nine rows uses up to about 3 GB of RAM; the other cases use substantially less. Without `--full`, the script checks the explicit labelings, compatible loops and all formula arithmetic against the saved exact language records. No external optimizer is required for verification.

The all-heights/all-demands problem remains open.
