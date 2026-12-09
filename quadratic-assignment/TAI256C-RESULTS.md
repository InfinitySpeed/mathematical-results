# QAPLIB tai256c: exact bound and feasible-solution search

The exact lower bound is **44,749,290**, up from **44,738,918** in the [previous public proof](../results/optimization/assignment/quadratic-assignment/THREE-BRANCH-PROOF.md). The independently recomputed cost of the [published feasible permutation](https://tommanmaz.github.io/downloads/qap/solutions/tai256c.sln) remains **44,759,294**. The resulting gap is **10,004**, or **0.02235%** of that feasible cost. This is a stronger bound, not a better feasible permutation or a proof of global optimality.

## Exact lower bound

[Download the certificate, verifier and replay log](../results/optimization/assignment/quadratic-assignment/tai256c-lower-bound-44749290.zip). The proof retains the two exclusion cases and strengthens the remaining case with a cyclic 16 × 2 strip and a 9 × 3 rectangle. The verifier reconstructs the inequalities and checks the rational certificates with integer residual bounds. It does not invoke an LP solver.

Download the [benchmark instance](https://tommanmaz.github.io/downloads/qap/instances/tai256c.dat) and the published permutation above. Extract the archive and run `sh replay.sh /path/to/tai256c.dat /path/to/tai256c.sln` with Python 3, NumPy and SciPy.

## Feasible-solution search

[Download the enumeration code and logs](../results/optimization/assignment/quadratic-assignment/tai256c-feasible-search.zip). The search exhaustively covered replacing one through eight occupied sites of the published configuration. It considered only orthogonally independent configurations with all toroidal 2 × 2 squares occupied: the other two cases cannot beat the published cost by the exact certificate. No improvement was found. Any strictly better configuration must therefore replace at least nine occupied sites of the published one. Larger-window and heuristic searches were not exhaustive.

This work was AI-assisted. Catalogue review is tracked in [issue #101](https://github.com/TomManMaz/tommanmaz.github.io/issues/101).
