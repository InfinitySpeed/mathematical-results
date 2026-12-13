# First simultaneous shell-incidence search for Conway 99

13 December 2026 · InfinitySpeed · Unrefereed computational checkpoint

This launches the incidence stage of the [exact triangle-shell reduction](../FROM-120-TO-112.md). The target is a **single choice of all 60 distant neighborhoods** with the correct pair counts, not merely one allowed neighborhood at a time. The Conway graph is neither constructed nor excluded here. The proven rook-grid bound remains 112.

## Exact model

For a fixed 36-vertex shell \(H\), each candidate column is a six-element subset with two vertices from each anchor color, the required quota in each shell component, and \(Hb+b\le2\) entrywise. The last condition counts shell common neighbors of a shell vertex and a distant vertex: it constrains unselected shell vertices as well. A column cannot use a pair whose required shell Gram count is zero.

The solver selects 60 columns, each vertex ten times, and each pair exactly as prescribed by
\(BB^\top=12I-H-H^2+2J-CC^\top\). Each shell triple can occur in at most one column, which is exactly the condition that any two selected supports intersect in at most two vertices. The optional relaxed run omits only these triple inequalities. For the six-prism shell alone it is safe to require the first allowed column: position permutations, simultaneous color permutations and independent swaps of the faces of the prisms act transitively on the allowed supports.

The additional \(Hb+b\le2\) filter changes the connected sample from 140,676 to 126,446 choices, deleting 14,230 exact local impossibilities. The final candidate sizes for the five samples were 5,760; 126,446; 59,404; 35,752; and 47,120. They are labeled shell patterns, not an enumeration of all shells.

## Verified scoped outcomes

- A [meet-in-the-middle replay](exact_phase5.py) rules out an incidence family invariant under simultaneous global color cycling and a five-prism cycle in the six-prism shell. Every orbit has size 15, so such a family would be four orbits. Of 384 orbits, 240 pass the internal caps, giving 28,680 orbit pairs; 3,720 fit under the target pair counts. None has a complementary disjoint pair. Inter-orbit triple conflicts are relaxed in this test, so the pair-count contradiction alone suffices.
- [Exact parity replay](orbit_modular.py) rules out additional symmetry restrictions: global color cycle with all-face complement, the sign-twisted color permutation action, and the length-six bit-flip code with the color cycle. An extension of the sign-twisted action is ruled out too, but is a subclass rather than an independent exclusion. The five unrestricted sample pools all pass the parity span check; none is excluded by that test.
- The six-prism linear relaxation is genuinely feasible: assigning weight \(1/96\) to each of the 5,760 columns meets every pair demand and every vertex demand exactly. The replay verifies this with integers. Fractional columns are not a graph.
- The local search produced two exact *partial* checkpoints: each has 60 distinct supports, two vertices of each color per support, and no repeated shell triple. The six-prism checkpoint still violates 92 shell-pair demands. The connected checkpoint violates 137. They are intentionally marked as failed candidates; no distant graph is built from them.

## Bounded runs and completion check

| Instance | Model | Search limit | Result |
|---|---|---:|---|
| Six prisms | Full incidence model | 115 s | Undecided; no valid integral \(B\) found |
| Two prisms and one 24-vertex component | Full incidence model with the earlier support pool | 95 s | Undecided; no valid integral \(B\) found |
| Six prisms | Triple inequalities omitted | 65 s | Undecided; no valid integral \(B\) found |

Other symmetry or antipodal optimizer outcomes in the logs are scoped diagnostics. Only the exact checks listed above are claimed as certified exclusions.

The completion solver enforces both remaining equations \(HB+BK=2J-B\) and \(B^\top B+K^2=12I-K+2J\) after an exact \(B\) has been found. For a control, the same general block-completion solver reconstructed an SRG(10,3,0,1) from a Petersen vertex neighborhood and passed every adjacency-identity check. No candidate \(B\) in the 99-vertex runs passed the exact verification, so the completion solver was not applied to one. The Petersen check is not evidence that a Conway graph exists.

## Replay

From this directory, with Python, NumPy and SciPy installed:

    python3 shell.py
    python3 replay.py
    python3 exact_phase5.py
    python3 shell_mod2.py
    python3 orbit_modular.py

The other programs use OR-Tools CP-SAT:

    python3 search.py six_prisms --seconds 115 --workers 2
    python3 search.py two_prisms --seconds 95 --workers 1
    python3 complete.py

The second command now regenerates the strengthened support pool, so it need not reproduce the historical branch count. A successful `search.py` run writes `NAME-B.json` only after independently checking the exact integer Gram, intersections and color counts. Then use `python3 complete.py NAME` and independently check the full 99-vertex adjacency identity. No optimizer timeout is treated as an impossibility certificate.

The next concrete bottleneck is to find or exclude a 60-column integer family for a fixed shell without imposing extra symmetry. A *global* answer still requires either a valid 99-vertex adjacency matrix, or exhaustion of all shell possibilities up to valid symmetries.
