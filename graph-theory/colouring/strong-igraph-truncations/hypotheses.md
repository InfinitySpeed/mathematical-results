# Experimental notes
Four stages, 17 materially distinct questions investigated. Finite cases and solver reruns are not counted as separate hypotheses. The target of 50 was not reached; the other 33 were not tested.

| ID | Stage | Question | Disposition |
|--|--|--|--|
| H01 | 1 | Is the port-state constraint necessary and sufficient on an arbitrary simple base? | Yes, direct conflict analysis; prior signature perspective credited. |
| H02 | 1 | Does a cyclic word splice with full shared prefixes of length b? | Yes, a sufficient but redundant compatibility condition. |
| H03 | 1 | Can the full states be weakened to incoming connector colours and unordered touched pairs? | Yes, theorem; six I-families successfully use nonidentical full prefixes. |
| H04 | 1 | Do seed lengths m through 2m-1 fill every n>=m? | Yes, explicit arithmetic construction, checked without solver. |
| H05 | 2 | Can jointly constrained full prefixes build a continuous initial family of fixed skips? | Yes, skips 2–7. |
| H06 | 2 | Is the first arbitrary short seed's prefix automatically compatible with all longer seeds? | No; a prescribed prefix can be UNSAT already at the next length. |
| H07 | 2 | Does deriving a common prefix from several hard short lengths, then pinning it, work beyond the full joint solver's cutoff? | Yes, skips 8–14. |
| H08 | 2 | Does the same capped policy obtain an unbroken extension through skip 20? | Not certified; timeouts at skips 15–20. Not a graph-colouring failure. |
| H09 | 2 | Do two nonunit rim steps at actual circumferences still admit the splice? | Yes, six all-length I-families; the proof checks the different port-window lengths separately. |
| H10 | 3 | Can stronger all-length statements use arithmetic covers, unit index scaling and layer exchange? | Proved as a sufficient criterion. Not every parameter is covered. |
| H11 | 3 | Do any of the positive fixed families give an infinite set outside earlier bipartite, claw-free and finite proofs? | Yes, large odd circumferences. |
| H12 | 3 | Does the same directly checked colour list sometimes work without the use of six connector colours? | Impossible, general counting proof. |
| H13 | 3 | Can the uncovered vertices for each connector colour induce a component with two cycles? | Impossible, marked-port injection. |
| H14 | 3 | Can every connector colour be bounded below by N/6, and can it attain the bound? | Yes; exact stronger identity, equality attained in two explicit seed words. |
| H15 | 4 | Is the pseudoforest condition sufficient if neighboring palettes overlap at most twice? | No, explicit fixed-connector Petersen example, elementary Hall obstruction. |
| H16 | 4 | Is it enough to add local Hall feasibility at every vertex? | No, a second Petersen precolouring passes all these tests yet propagation empties a domain. |
| H17 | 4 | Does general extension failure imply that the corresponding base's truncation needs seven colours? | No, both examples are precolourings of the Petersen base, for which a strong six-colouring is certified. |

Untested ideas H18–H50: invariant seeds across unrelated shifts; a uniform symbolic construction in b; a full torus tiling theorem; independent upper bound on the search's prefix width; minimal seed dictionary cardinality; concatenation with multiple entrance states; recovery by synchronizing words; stronger modular isomorphism coverage; minimal global uncovered Petersen pair; simultaneous coverage by all shifts; maximally hard simple bridgeless bases; signed matching obstructions; 2-factor overlap exact criterion; four-cycle gluing; five-cycle gluing; 3-edge cut gluing; 4-edge cut gluing; perfect matching bridge repair; causal minimal restriction for one-colour uncovered components; simultaneous orientation polytopes; parity obstruction for all connector assignments; bipartite connector list extension; semigroup numerical optimization; obstruction kernels from singleton overlaps; higher local consistency hierarchy; independent DRAT certifier; lattice characterization of allowed port colours; exact number of strong colourings of each seed; uniqueness of extremal connector counts; arbitrary-weighted connector balancing; machine-checked general splice; maximum skip at a fixed CPU budget; and the general Kardoš conjecture.
