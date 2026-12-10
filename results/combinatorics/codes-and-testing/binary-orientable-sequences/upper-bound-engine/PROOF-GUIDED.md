# Proof-guided sparse witness repair

`make proof-guided verify` builds the new route filter, support expansion and
physical repair tools. Run `python3 guided.py --help` for the integrated
entry point. Give it a checked integral zero-price dual, the matching paths
and conflict list from **that same** upper run, a connected incumbent, and
any additional support pools available. The driver checks the upper dual
before using it, checks the incumbent, and never replaces it with a worse
or unverified candidate. An infeasible restricted repair is not a global
nonexistence proof.

1. For each terminal, test which physical first edges occur in a tight
   fragment. Once both choices are known, or a zero-length/dummy match
   permits no first edge, additional fragments cannot establish an obligation
   for that terminal. Use overlap and potentials to skip lengths and
   candidate pairs outside the tight dual interval.
2. Expand only near conflicts in the relaxed matching; retain a bounded
   number of tight alternatives per implicated terminal, ranked by the
   number of physical classes outside the incumbent.
3. Propagate signed-balance decisions, including the compulsory classes
   for the exact target. Contract degree-two balanced chains before solving
   the residual physical matching. No symmetric witness is assumed.
4. Adjudicate the result with the separate balance and connectivity
   checker. A physical-support objective is not an upper certificate.

## Order 38 evaluation

On the exact order-38 dual with 3,255 marked classes, the full tight-route
diagnostic took 50.03 s and recorded 41,567,476 routes/dummy choices. The new
terminal-obligation pass took 3.75 s including output, replayed 525,361
fragment variants, and found 234,455 distinct compulsory physical classes.
These timings compare different outputs: the new pass computes the
obligations needed for repair, not a complete route catalogue. On orders
36 and 37, every reported compulsory class occurs in the independently
verified exact witness.

The original physical repair produced a connected order-38 incumbent of
137,433,986,450. Adding the obligations alone on that support made the
candidate worse. Targeted expansion examined 26,262 variants at 100 hot
terminals and added 8,193 classes absent from the incumbent; expansion plus
the obligations found the connected witness of 137,433,986,454. The
[independent equality proof](../order-38/) does not depend on the heuristic. A control using
the same expansion but no compulsory-class input also reached the exact
bound and passed both witness checks. The compulsory-class input reduced
the residual matching graph from 3,062,476 to 2,212,080 nodes (28%).

A fixed order-36 support test produced the same exact optimum with 19%
fewer matching edges (1,657,835 to 1,349,070) and about 13% lower peak RSS
(635 to 550 MiB). Elapsed gains for this substep were modest (~8% in two
paired runs). The main improvement is the proof-guided route filtering
and expansion, not a claimed order-of-magnitude speedup of matching.
