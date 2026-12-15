# Odd-cycle graph-pebbling stacking

- **Unconditional for every odd cycle $C_{2h+1}$ with $h\ge2$:**
  $5\cdot2^{h-1}-3\le\operatorname{stack}(C_{2h+1})\le2^{h+3}-7$.
  The lower bound is an explicit two-singleton obstruction, with an unbounded algebraic certificate checked by two programs. The upper bound is a classical cover-pebbling corollary.
- **Exact restricted thresholds**, with at most one initially nonsingleton pile: $157,317,637,1277$ on $C_{13},C_{15},C_{17},C_{19}$, respectively. These are also unconditional lower bounds for the unrestricted threshold and are not claimed as unrestricted exact values.
- **General algorithm:** for any undirected graph, a fixed finite collection of marked pebbles outside a main pile gives three exact positive thresholds for that pile, one per residue modulo 3.

| Cycle | Almost-stacked threshold | Unrestricted status in this note |
|---|---:|---|
| C3, C5, C7, C9, C11 | 4, 8, 17, 37, 77 | Previously exact, Csernák–Soukup §11 |
| C13 | 157 | At least 157 |
| C15 | 317 | At least 317 |
| C17 | 637 | At least 637 |
| C19 | 1277 | At least 1277 |

The least and eventual restricted thresholds coincide at these computed lengths. To see the count, for each off-source mask with $q$ singles compute minimum positive main-pile counts $m_j$ for each residue. The largest failure of a fixed total residue in that mask is $m_j-3+q$ with $j+q$ equal to the total residue modulo 3. Taking the maximum over masks gives the loss frontier above the cycle order. All smaller masses at most the order admit a nonstackable all-singleton placement. The two programs check every off-source mask with fixed pile location (no rotation pruning); there are 262,144 on C19. They use different exact relaxations and agree on the result and all residue minima digests.

Read [the proof](RESULT.md), [dated literature gate](STATE-OF-THE-ART.md), and [50-item investigation ledger](hypotheses.md). Reproduce with `bash verification/replay.sh` (C++17, Python 3 and Node.js; the full C19 replay can take a few minutes). The separate `scan.cpp` records two exploratory reductions that were not valid exact solvers. No study of arbitrary multi-heap placements proves a matching upper bound.
