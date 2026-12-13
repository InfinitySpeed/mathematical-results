# Open-problem research log

This branch records exploratory work on distinct open mathematical problems. The working goal for each problem is **50 distinct hypotheses tested across 3–5 adaptive iterations**; counts below reflect tests actually performed, not the target. An open problem stays open unless a complete proof or a counterexample is supplied and verified.

## Browse the runs

Each problem has a dated directory: `YYYY-MM-DD/HHMM-utc-problem-slug/`.

- `README.md`: precise question, public baseline, primary references, outcome, and remaining gaps.
- `hypotheses.csv` or `hypotheses.md`: ledger of actual tests, negative results, and proposals not yet tested.
- `iterations/`: what each round found and how it changed the next one.
- `proofs/` and `verification/`: proofs, certificates, and replay tools when available.

Status labels distinguish **verified proof**, **certified finite result**, **conditional result**, **experiment**, **refuted**, **timeout**, and **untested**. A finite experiment is not a proof of an unrestricted conjecture.

## Run index

| UTC start | Open problem | Iterations | Hypotheses tested | Outcome |
| --- | --- | ---: | ---: | --- |
| 2026-12-12 01:00 | [Seymour’s exact second neighborhood](2026-12-12/0100-utc-seymour-second-neighborhood/) | 4 | 47 computational + 3 analytic | Restricted alternative proof; pre-existing general proof found on audit |
| 2026-12-12 01:30 | [Graceful tree conjecture](2026-12-12/0130-utc-graceful-tree/) | 4 | 50 distinct, 47 refuted and 3 proved | Exact contiguous-gap criterion; counterexamples to fixed-label induction only |
| 2026-12-12 02:00 | [Turán tetrahedron](2026-12-12/0200-utc-turan-tetrahedron/) | 4 | 48 exact local + 2 analytic | 23 passed and 27 refuted; two-clone class cannot improve 5/9 |
| 2026-12-12 02:30 | [Erdős–Straus](2026-12-12/0230-utc-erdos-straus/) | 4 | 48 distinct CRT templates + 2 analytic | Exact conditional identities and an infinite obstruction to this finite menu; no frontier improvement |
| 2026-12-12 03:00 | [Erdős–Moser](2026-12-12/0300-utc-erdos-moser/) | 5 | 5 tested; 45 not tested | Prime-power survivor formula and infinite obstruction to a fixed modular menu with fixed additive tolerance; no bound improvement |
| 2026-12-12 03:30 | [Frankl: cyclic span-five generators](2026-12-12/0330-utc-frankl-cyclic-generators/) | 4 | 50 fiber inequalities, 45 pass and 5 fail | At least 3023/5137 frequency for each point in the fully translated class on n≥6; no general bound change |
| 2026-12-12 04:00 | [Eleven-element distinct subset sums](2026-12-12/0400-utc-distinct-subset-sums/) | 5 | 50 scoped ratio templates, all refuted | Exact height 595 at overlap seven; every improvement must replace six or more entries; no global bound change |
| 2026-12-12 04:30 | [Odd covering: joint CRT fiber lift](2026-12-12/0430-utc-odd-covering-systems/) | 5 | 50 scoped cases; 23 feasible, 27 infeasible | Arbitrarily large minimal obstructions with almost one-third extra local capacity, only for marked fixed projections |
| 2026-12-12 05:00 | [Convex heptagon: exact local saturation](2026-12-12/0500-utc-erdos-szekeres-seven/) | 5 | 9 tested; 41 untested | Compact 46-witness certificate for a known saturated construction; sharp insertion multiplicity one, no global bound change |
| 2026-12-12 05:30 | [Lonely Runner: two deletions and terminal replacements](2026-12-12/0530-utc-lonely-runner-two-deletions/) | 5 | 12 tested; 38 untested | Exact seven-term two-deletion formula, and strict clearance after replacing the fastest k for n>=3k |
| 2026-12-12 06:00 | [Four-vertex path inducibility](2026-12-12/0600-utc-induced-four-path/) | 5 | 50 scoped assertions | Optimality for all affine cube-square joins and strict local stability at the existing lower witness; global bounds unchanged |
| 2026-12-12 06:30 | [Erdős minimum overlap: common-cut refinements](2026-12-12/0630-utc-minimum-overlap/) | 5 | 12 tested, 38 untested | Unequal common cut never beats bisection in feasibility; sharp local quarter threshold, no global bound change |
| 2026-12-12 07:00 | [No-three-in-line: quadratic wavefront](2026-12-12/0700-utc-no-three-in-line-wavefront/) | 5 | 10 tested, 40 untested | Certified 1.510805 for Prellberg's original density and a 1.512021 ceiling on that rescaling; stronger public claims exist |
| 2026-12-12 07:30 | [Caccetta–Häggkvist: circulant extensions](2026-12-12/0730-utc-caccetta-haggkvist-circulant-extensions/) | 5 | 13 tested, 37 untested | Sharp weighted all-girth bound with unlimited independent exceptions; no unconditional improvement |
| 2026-12-12 08:00 | [Tuza: irregular spokes over forests and cycles](2026-12-12/0800-utc-tuza-irregular-spokes/) | 5 | 14 tested, 36 untested | Forest exact min-max for arbitrary selected triangle lists; sharp additive cycle-rank defect |
| 2026-12-12 08:30 | [Stanley: rooted markers and cut-depth transfer](2026-12-12/0830-utc-stanley-tree-cut-depth/) | 5 | 11 tested, 39 untested | Exact transfer depth and constructive rooted-prefix decoder; sparse-marking obstruction only on formal profiles |
| 2026-12-12 09:00 | [Perfect cuboid: prime-local obstructions](2026-12-12/0900-utc-perfect-cuboid-local-obstructions/) | 5 | 12 tested, 38 untested | Complete prime exception list for all-distinct unit squares; sharp local collisions at 23 and 31; no rational cuboid |
| 2026-12-12 10:00 | [Conway 99: triangle-boundary projections](2026-12-12/1000-utc-conway-99-triangle-boundary/) | 5 | 14 tested, 36 untested | Exact core spectral and small-cycle transfers; all 24 four-row catalog classes survive six-factor projection; no global elimination |
| 2026-12-12 12:30 | [Finite Zarankiewicz: quadratic pencils and norm-graph repair](2026-12-12/1230-utc-zarankiewicz-norm-pencils/) | 5 | 13 tested, 37 untested | Exact ceiling in an anisotropic pencil family; any insertion at the 2,400-edge norm witness needs nine deletions; general finite bound unchanged |
| 2026-12-12 13:00 | [Tree packing: localized star-completion cuts and cactus counting](2026-12-12/1300-utc-tree-packing-star-completion/) | 5 | 17 tested, 33 untested | Sharp fixed-cardinality quota band; exact cactus count; valid fixed-placement counterexamples; no unrestricted advance |
| 2026-12-12 13:30 | [Van der Waerden W(2,7): local boundary repairs](2026-12-12/1330-utc-van-der-waerden-boundary/) | 5 | 12 tested, 38 untested | Any extension of the exact 3703-point witness needs at least 30 prior flips across six residue classes; global bound unchanged |
| 2026-12-12 14:00 | [Ideal Prouhet–Tarry–Escott: residue tries and terminal units](2026-12-12/1400-utc-prouhet-residue-tries/) | 5 | 12 tested, 38 untested | Universal constant divisibility: 16 exponents improve the named Table 1 comparator; existence unchanged |
| 2026-12-12 14:30 | [Finite-field unit distances: integer spectral moments](2026-12-12/1430-utc-unit-distance-finite-field/) | 5 | 12 tested, 38 untested | U₁₉ independence upper bound 99→98; exact obstruction for two 17-point lines; Euclidean coloring unchanged |
| 2026-12-12 15:00 | [Rota's basis conjecture: completion around a common basis](2026-12-12/1500-utc-rota-common-basis/) | 5 | 12 tested, 38 untested | Exact one-edit completion; an acyclic preplacement handles arbitrary final bases in the stated regimes |
| 2026-12-12 15:30 | [Borsuk in four dimensions: anchored spherical partitions and critical joins](2026-12-12/1530-utc-borsuk-four-critical-joins/) | 5 | 13 tested, 37 untested | Four-part spherical anchor rule; every set of at most ten points needs at most five parts; unrestricted b(4) unchanged |
| 2026-12-12 16:00 | [Erdős–Turán: context-free and automatic additive representations](2026-12-12/1600-utc-erdos-turan-automatic-bases/) | 5 | 16 tested, 34 untested | Any context-free finite-order basis has power-law two-sum maxima; sharp automatic refinements; unrestricted conjecture open |
| 2026-12-12 18:30 | [Sixth Schur number: repair distances from 538](2026-12-12/1830-utc-sixth-schur/) | 4 | 48 tested, 2 untested | Exact local repair lower bounds 48 and 50; no global advance |

- **2026-12-12 19:00 UTC — [Ramsey R(5,5), cyclic multiplicity](2026-12-12/1900-utc-ramsey-55-cyclic-multiplicity/).** Four stages, 11 scoped tests. Catalogue of the first three defect levels up to affine maps and colour exchange; unique Exoo optimum and gap to 172. No unrestricted bound change.

- **2026-12-12 19:30 UTC — [Quantitative edge Folkman residue subfamily](2026-12-12/1930-utc-edge-folkman-residue-colourings/).** Four stages, 12 scoped tests. Exact census of 546 sectors; ten ordinary colourings rescue direction failures, eight triangular K4-free cases remain. No unrestricted bound change.

- **2026-12-12 20:00 UTC — [Carmichael totient unitary packets](2026-12-12/2000-utc-carmichael-totient-unitary-packets/).** Four stages, ten scoped tests; exact support-hitting criterion for unitary replacements, 1,104 scoped input packets, and an independently verified failure of singleton-only conditions. No overall bound change.

- **2026-12-12 20:30 UTC — [Order-12 plane coarse quotients](2026-12-12/2030-utc-projective-plane-12-coarse-quotient/).** Four stages, eight scoped tests; sharp general affine-quotient corruption bound, at least 24 coarse outliers for a restricted order-12 extension, and an exact sharp coarse model. No unrestricted resolution.

- **2026-12-12 22:00 UTC — [Finite Gilbreath extension stability](2026-12-12/2200-utc-gilbreath-extension-width/).** Four stages, eight scoped tests; all-length classification of extension width at most nine (Muney §16(5)), 587,224 exact prefix comparisons and separate literal-triangle replay. No claim about the prime conjecture.

- **2026-12-12 22:30 UTC — [Mäkelä local digram obligations](2026-12-12/2230-utc-makela-missing-factors/).** Four stages, fifty scoped tests. Sharp windows of 64 for all three doubles and 93 for eight digrams; exact classification of the ten minimum masks of 16 forbidden half-lengths for the first bound. Original infinite question remains open.

- **2026-12-12 23:00 UTC — [Smaller modulus-six AFK counterexamples](2026-12-12/2300-utc-afk-six-counterexample-size/).** Four stages, fifty scoped tests. Orders 178 (loopless multigraph), 790 (simple), and 1447 (simple bipartite), versus Ning's explicit 265 / 2827 / 3283. Exact generated graphs and independent modular obstruction checker; no claim of optimal order.

- **2026-12-12 23:30 UTC — [Sharp unit-gap consecutive-sum extremum](2026-12-12/2330-utc-bounded-gap-consecutive-sums/).** Four stages, 50 finite extremal instances and separate analytic checks. Exact leading correction 2√a for K=1 (prior reported upper constant 5), constant-step residue asymptotics, and an infinitely-often Ω(a^(1/6)) remainder. Unrestricted K≥2 remains open.

- **2026-12-13 00:00 UTC — [Exact affine Ruzsa windows and frozen-core extension rigidity](2026-12-13/0000-utc-sidon-ramsey-ruzsa-windows/).** Four stages, 50 new scoped prime targets. Exact faster affine-window census through prime 349, interval witnesses, and frozen-core rigidity for every tested prime 17–79. No unrestricted exact Sidon–Ramsey claim.

- **2026-12-13 00:30 UTC — [All-length width-13 snake polyomino extremum](2026-12-13/0030-utc-width-13-snake-polyomino/).** Four stages, 13 tested structural hypotheses and 37 untested. Exact T(13,n) for every n, with eventual slope 8 and correction of period six; two exact frontiers and six literal pumped witness families. Generic all-height question remains open.

- **2026-12-13 01:00 UTC — [Exactly-six regular-induced edit component](2026-12-13/0100-utc-six-regular-induced-extensions/).** Four stages, 13 structural tests. The 16 known 27-vertex witnesses form an entire connected component under clean one- or two-edge edits, and none extends to 28. Verified restricted census; global interval 28–52 unchanged.

- **2026-12-13 01:30 UTC — [Exact thinning obstruction for the 40-point line-all-even lift](2026-12-13/0130-utc-line-all-even-three-dimensions/).** Four stages, 12 structural tests. For the fixed published base and every real ratio, the only spanning line-all-even subset is the full lift when it itself works. Exact 51 algebraic exceptions plus the generic class, two search engines and 171 Cartesian controls. Global interval 10–40 unchanged.

- **2026-12-13 02:00 UTC — [Exact cylindrical three-neighbor percolation](2026-12-13/0200-utc-cylinder-bootstrap-percolation/).** Four stages, 16 structural hypotheses and 50 literal covering controls. Resolves all circumferences at lengths 1–5 and all lengths at circumferences 3–9; the counting lower bound is exact when circumference is divisible by 6 and length is even, plus a second unbounded family. Exact affine periodicity at every fixed circumference; general closed formula remains open.

- **2026-12-13 02:30 UTC — [Interval rigidity and strip alternation](2026-12-13/0230-utc-interlacing-alternation/).** Four stages, 12 structural hypotheses. Exact all-size rigidity characterization of surviving bottom orders. Height-five alternation verified through width 10; the published full height-nine arbitrary-defect failures already occur at height eight. Independent principal-fixture checks; full conjecture remains open.

- **2026-12-13 03:00 UTC — [Six-plane dispatch and sharp quadratic additive-basis gadgets](2026-12-13/0300-utc-additive-basis-quadratic-gadget/).** Four stages, 16 structural hypotheses. Reduces the known construction's finite-field dispatch from 16 planes to 6 at the same pointwise asymptotic order; sharp three-graph peaks 16 (14 in characteristic three) for sufficiently large fields, and uniform-lower-bound twists. The Erdős–Turán boundedness question remains open.

- **2026-12-13 03:30 UTC — [Exact Paley universal extension thresholds](2026-12-13/0330-utc-paley-universal-extension/).** Four stages, 17 structural hypotheses. Complete all-order classifications for k=2 through 5. For k=5 the first order is 509 and the exact later exceptions are 529, 569, and 953; the last two share the unique Bolza failure orbit. Universal growing-k and ordinary VC-dimension are distinct; a subfield orbit obstruction is proved.

- **2026-12-13 04:00 UTC — [An exact, jointly time- and state-optimal quadratic Bernoulli factory](2026-12-13/0400-utc-optimal-bernoulli-factory/).** Four stages and 16 structural tests. Optimal (O(2^m)) expected input tosses uniformly on central biases at the optimal order (O(2^{m/2})) of states; a matching toss lower bound already holds at fairness without a memory restriction. The all-bias upper envelope adds (O(1/[p(1-p)])). Exact minimum constants are not claimed.

- **2026-12-13 04:30 UTC — [Exact 2413 permutation packing, orders 16–19](2026-12-13/0430-utc-permutation-packing/).** Four stages, 24 structural tests. Exact maxima 283, 355, 451, and 558, with 6, 40, 10, and 48 rotational orbits of maximizers; order 16 checked independently without symmetry. Order 20 is bracketed 691–696. An all-order finite consequence of the known limit bound gives an effective crossover at 140,959. The asymptotic equality remains open.

- **2026-12-13 05:00 UTC — [Odd Hanoi cubes and finite offset patterns](2026-12-13/0500-utc-hanoi-cubes/).** Five stages and 29 structural tests. The smallest odd Hanoi cube is between 87 and 945; the lower bound uses independently verified unrestricted slices and cap constraints, and the explicit upper certificate uses 36,003 cubes. Arbitrarily long runs of admissible sizes start in every residue class (and general finite offset patterns). Side 2003 remains open outside two excluded construction classes.

- **2026-12-13 05:30 UTC — [Exact genera of the Markoff graph modulo 5](2026-12-13/0530-utc-markoff-orientable-genus/).** Both genera are exactly 4 (14 orientable and 18 unrestricted maximum faces). This corrects the reported three-crosscap drawing and absence of seven-cycles in the 2024 paper’s finite example. Two independent orientable and signed enumerators, a short-face corner certificate, and complete optimum counts. The minimum non-orientable genus is unchanged by every single vertex or edge deletion.

- **2026-12-13 06:00 UTC — [Three-move vector subtraction games](2026-12-13/0600-utc-vector-subtraction-periods/).** Complete all-parameter period proofs for the 17 new linear bands m=15–31 (prior all-parameter m≤14), plus five fixed quadratic games by independent exact verifiers. Four adaptive rounds, 11 tested structural hypotheses. General conjectures remain open.

- **2026-12-13 06:30 UTC — [Higher-rank signed word-matrix content](2026-12-13/0630-utc-word-matrix-content/).** Exact all-time content at multiplicity unit t=1 in ranks 3 and 4, with valuation corrections of periods 4 and 24, and eventual periodicity of the correction in every rank at prime-power t+1. Independent labelled-word replay agrees at 113 times. General exact formula remains open.

- **2026-12-13 07:00 UTC — [Ding width-two clutters: exact order-seven exclusion and tight-pair reductions](2026-12-13/0700-utc-ding-clutter-width-two/).** No 2-ideal minor-minimal non-3-ideal width-two clutter on at most seven vertices. Two exact order-seven generators agree; all-orders three-component and selector-attachment restrictions. Four rounds and 21 structural ideas probed. The general width-two question remains open.

- **2026-12-13 07:30 UTC — [Integer domination strips: Lucas criterion and exact widths](2026-12-13/0730-utc-integer-grid-domination/).** Complete all-height/all-demand divisibility criterion for the absence of an asymptotic integrality gap, exact least perfect-law period, and cylinder counterpart; 18 new fully tabled exact fixed pairs, a certified height-nine recurrence, and four public controls; fully exact eventual height-eight cylinder formula in every residue. Four adaptive rounds and 28 structural ideas probed. The general finite rectangle formula remains open.

- **2026-12-13 08:00 UTC — [Independent-set Sperner for paths and cycles](2026-12-13/0800-utc-independent-set-sperner/).** Smallest vertex-transitive obstruction exactly 12 (unique crown; 46 versus a largest layer of 40), improving the previous 16-vertex example. Exact width for every crown clique blow-up and a broader square-free nonincidence family. Paths through 39 (last order by a direct modal-rank transfer) and cycles through 42 certified; asymptotic width/largest-layer ratio below 1.019482 as a limsup. Four passes and 32 distinct scoped investigations. Both infinite connected path/cycle conjectures remain open.

- **2026-12-13 08:30 UTC — [Sharp shortest LCS multiplicity saturation](2026-12-13/0830-utc-shortest-lcs-saturation/).** Complete binary and arbitrary larger-alphabet shortest-length theorem for any positive deficits, with classification. Equal deficit d first attains the known binomial bound at 4d−2 in binary and 3d−1 once three symbols are allowed. Exact diagonal controls 26, 36, 50 at binary d=4, lengths 11–13. Four adaptive passes, 26 distinct scoped investigations; general off-threshold maxima not claimed.

- **2026-12-13 09:00 UTC — [Singleton three-rainbow domination of generalized Petersen graphs](2026-12-13/0900-utc-petersen-rainbow-domination/).** Lange's Conjecture 26 resolved by seven-column compression and five independently reproduced exact finite exclusions, with a direct order-36 witness for the special t=3 case. Exact singleton parameter for P(6t,t) at every t>=2. Same mechanism gives the unrestricted lower bound 4t+ceil(t/2) for P(4t,t). Four rounds, 14 distinct investigations; no claim for the ordinary multicolor-vertex variant.

- **2026-12-13 09:30 UTC — [Strong six-colourings of generalized Petersen and other I-graph truncations](2026-12-13/0930-utc-strong-truncations-igraphs/).** All lengths at skips 2–14, plus six other I-graph families; 283 explicit base words and 1,311 larger direct replays. A general sharp connector-colour density/pseudoforest condition, and explicit Petersen precolourings refuting the corresponding local sufficiency tests. Four stages, 17 distinct investigations. The unrestricted Kardoš problem remains open.

- **2026-12-13 10:00 UTC — [Gui's equivariant coinvariant log-concavity](2026-12-13/1000-utc-gui-coinvariant-logconcavity/).** Strong type A exact in all degrees up to S30, original diagonal up to S35, and all ranks through total degree 26. Proven fixed-gap reduction gives ceil(n/2)+10 for n≥23; direct stronger analytical first corrections and n+2 in B/D for adjacency, mixed and monotonicity. Exact B3–15 and D4–15 strong scans. Four rounds and 28 scoped investigations; unrestricted conjecture remains open.
| 2026-12-13 11:00 | [Exact threshold for 2x+7y=14z; Tanaka’s x+14y=2z](2026-12-13/1100-utc-rado-fourteen/) | 4 | 50 scoped | New exact threshold five and sharp augmented cutoff 140; exact small-coefficient and fixed-template results; original unrestricted 5–6 unchanged |
| 2026-12-13 11:30 | [Non-chain mechanism semigroups and clue spectra](2026-12-13/1130-utc-layered-flow-semigroups/) | 5 | 56 scoped | P through height two, NP-complete at height three with one sink; exact spectra, word costs, counting hardness and extremal laws |
