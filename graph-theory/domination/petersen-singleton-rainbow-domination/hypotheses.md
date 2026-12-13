# Adaptive investigation ledger

This run did not complete the stretch target of 50 distinct hypotheses. Four rounds, 14 materially different executed checks or proof attempts; repeated finite parameter cases and all possible input tuples are not extra hypotheses. All six finite base graph checks are in one structural item (H10), and the side tests in H14 are not a second conclusion.

| ID | Stage | Structural hypothesis and scope | Outcome |
|---|---|---|---|
| H01 | 1 | Every spoke contributes one colored vertex; surplus counts double spokes exactly. | Proved by cubic singleton domination. |
| H02 | 1 | Every single isolated weight-six column has alternating support. | False as a standalone local assertion: all inner vertices colored, all outer vertices empty locally. Adjacent columns are essential. |
| H03 | 1 | Two neighboring clean columns force complementary alternating supports. | Proved by covering every cross-row outer pair. |
| H04 | 1 | The alternating six-row column acts as a permutation with a row-plus-three matching of inner and outer colors. | Proved by completing the distinct inner-neighborhood triples. |
| H05 | 2 | Clean transfer is deterministic on admissible ordered pairs. | Proved algebraically, checked on all 24 of 72 opposite-polarity pairs. |
| H06 | 2 | Every admissible pair returns physically after six, not three. | Proved, all 24 cycles checked (length exactly six). |
| H07 | 2 | Seven clean columns may be replaced by one even with arbitrary exterior colors. | Proved; all 72 local seam rows checked. |
| H08 | 2 | A clean triple permits the inverse insertion of six clean columns. | Proved using the coordinate period and retaining both interfaces. |
| H09 | 3 | Five dirty columns cannot prevent a seven-run once t>35. | Proved. Exceptional residue reduces to at most 33. |
| H10 | 3 | An independent Boolean formulation excludes numerical counterexamples at all required bases and gives a witness at t=3. | Replayed via libz3; see verify_finite.py. No lean or DRAT proof claimed. |
| H11 | 3 | The standardized alternating-column symmetry requires only t>d. | Not justified; a cyclic dirty pattern can isolate all clean columns. Revised to t>2d, and t=9 replayed without any symmetry constraint. |
| H12 | 4 | Four rows also permit three consecutive clean columns. | Refuted; proof and exhaustive local profiles. |
| H13 | 4 | A single one-double dirty column can connect a two-clean run to one clean column on the other side. | Refuted; proof and exhaustive local profiles. Hence excess at least ceil(t/2). |
| H14 | 4 | The new four-row lower bound is attained for every t>=2. | Refuted by the exact SAT checks already at t=2 and t=4; t=3 attains it. Neither a general exact formula nor a stronger general lower claimed. |

Candidates H15–H50 were **not tested**: fewer than seven columns for universal compression; six-column deletion with boundary obligations; five-column deletion with phase permutation; insertion at a clean pair without third column; one dirty column canonical forms; all defect-one colors up to symmetry; analogous defect-two canonical forms; classification of optimum t=3 witnesses; exact torus variants without twist; twists by 2, 3, 4 and 5 (four problems); higher clean-cycle width 8, 10, 12 and 14 (four problems); defect interactions at separation one, two, three, four, five and six (six problems); optimal width-four vertex sets; optimal width-four color witness multiplicity; width-four sharp asymptotic coefficient; width-four bounded additive term; exact weighted singleton costs; generalized multicolor vertices; saturation for two colors; aperiodic low-defect colorings; symbolic lower bound without the finite solver; DRAT certification; extracting obstruction kernels; finite clean-component monodromy classification; and enumeration of minimum-support color-symmetry classes at t=33.
