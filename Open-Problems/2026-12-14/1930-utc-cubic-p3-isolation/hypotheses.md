# Hypothesis ledger (three iterations)

Each entry is a distinct check; the literal checker invocations are repeat controls, not additional hypothesis counts.

| ID | Stage | Hypothesis tested | Result |
|---|---|---|---|
| 01 | Normalize | At most one selected port per clique | Proved by coverage-preserving replacement |
| 02 | Normalize | Replacement needs regularity | False; the proof uses only one external neighbor per port |
| 03 | Normalize | Parallel edges break the normalization | False for a loopless base and distinct ports |
| 04 | Normalize | A surviving edge between unselected cliques can disappear from one side by a selected external neighbor | False; a port has exactly one external neighbor |
| 05 | Quotient | The same uniform demand for isolated and nonisolated U suffices | False; a surviving external port increases the maximum degree |
| 06 | Quotient | A two-valued demand plus ordinary Hall inequalities suffices | Proved for all k and positive degrees |
| 07 | Quotient | For k=0, U must be independent | Proved directly from demand d at a vertex with a neighbor in U |
| 08 | Quotient | In the cubic k=1 case U may contain a vertex of induced degree two | Impossible; demand two and at most one outside neighbor |
| 09 | Quotient | A cubic unselected independent set requires an additional Hall obstruction | False; count 3|X| edges |
| 10 | Quotient | Any triangle-expanded cubic graph has isolation at least one-sixth of its order | Proved by demand one per unselected clique |
| 11 | Quotient | Connected nonbipartite bases can attain the one-sixth bound | False by the exact equality condition |
| 12 | Bounds | K4 also satisfies the stronger 2/9 ratio | False; exact value 3 on 12 vertices |
| 13 | Bounds | Brooks improves the known 1/4 bound for all other connected full expansions | Proved, 2/9 |
| 14 | Bounds | The independence upper bound is always exact | Refuted by the explicit 12-vertex base (exact 7 versus 8) |
| 15 | Bounds | Degree four and five require a new normalization | Not needed; formula independently checked on these controls |
| 16 | Bounds | Disconnected controls violate the quotient equality | No; explicit two-K4 test and component additivity |
| 17 | Bounds | Lifted lower bound reaches n/6 on bipartite cube and complete bipartite controls | Yes; both checked literally |

No claim of having tested 50 hypotheses or of independently resolving the global conjecture.
