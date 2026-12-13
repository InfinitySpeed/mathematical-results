# Tested hypotheses and scope

The following are structurally different checks, not inflated counts of prefix states or tested parameter pairs. Four adaptive stages, 16 hypotheses pursued; fewer than 50 strategies were actually pursued.

| Stage | Question | Outcome |
| --- | --- | --- |
| 1 | Does the threshold condition reduce to ordinary decycling as on the torus? | No: a path between two boundary marks is also an obstruction. |
| 1 | Are these the only two obstructions? | Yes, by exact leaf peeling. |
| 1 | Is the ordinary edge-count lower bound adequate for every odd circumference? | No; both boundary cycles force seed adjacencies, giving the parity-aware bound. |
| 1 | Can the width-three extremum always equal the odd-width sharpened bound? | Yes; direct alternating-pair construction. |
| 2 | Can width four attain slope 4/3 after a bounded end correction? | No; adjacent three-uninfected rows force a cycle, and slope 3/2 is sharp. |
| 2 | Is the width-four slope formula valid at every small length? | Except length three, which requires one additional seed. |
| 2 | Does keeping the exact minimum cost of every raw partial frontier reveal a short affine period? | Not in the raw pilot for most tested widths; some never-useful cost gaps keep growing. |
| 2 | Is there a safe one-state domination that bounds all relevant gaps? | Yes, by using the all-seed frontier. |
| 2 | Is an affine recurrence guaranteed for every fixed circumference? | Yes, by finiteness and additively invariant updates. |
| 3 | Are the optima or periods artifacts of using union–find or dropping cost ties? | No; contraction graphs with BFS, retaining ties, give independent all-length certification through circumference 8; circumference 9 repeats in the BFS engine and was cross-checked by unpruned geometric transfer at lengths 2–45. |
| 3 | Does actual synchronous infection give different small optima? | No in 18 brute-force controls (3,526,801 tested seed subsets) with at most 21 vertices. |
| 4 | Does path length three reach the parity-aware edge bound uniformly? | No, it needs ceil(3m/2), with direct sharp construction. |
| 4 | Can path length four attain the stronger parity-aware bound in all six circumference residues? | Yes, by exact repeatable literal witnesses. |
| 4 | For length five can the nominally perfect cost 2m hold for every even m? | No; the exact Boolean reachable-state recurrence accepts exactly multiples of four. |
| 4 | Can length five be covered by one seed above the perfect value otherwise? | Yes, exact witnesses for every circumference class. |
| 4 | Can the exact edge bound lift to families with both dimensions unbounded? | Yes, the full inverse image under a cyclic covering percolates in the same rounds; widths divisible by 6 and all even lengths give one such family. Fifty distinct exact lift controls agree over 290 full synchronous rounds. |

No unrestricted formula is claimed. Other pending fixed path lengths and circumferences are outside the main result; attempted probe values do not count toward a proof for all sizes.
