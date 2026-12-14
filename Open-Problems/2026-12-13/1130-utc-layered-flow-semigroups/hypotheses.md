# Hypothesis ledger

Five adaptive rounds: (1) reachability normal form and definition boundaries; (2) shortest words, weighted extension, and complexity; (3) clue metrics and extremal laws; (4) independent validation and edge cases; (5) exact height-three decision boundary. The rows are claims or separately defined test domains, not individual solver states. “Refuted in complexity sense” means an unconditional hardness classification, not a proof of P≠NP or FP≠#P. Cyclic-system membership complexity, general spectrum computation above height two, and pedagogical quality were not established.

| # | Focus | Claim or probe | Outcome |
|---:|---|---|---|
| 1 | Membership | Height-two maps admit an exact evacuated-relay normal form | Proved; necessary and sufficient with explicit paths. |
| 2 | Membership | A fixed selector of evacuated relays gives independent row choices | Proved, so total size is a sum of products. |
| 3 | Membership | Height-two membership is polynomial-time | Proved; all row conditions can be tested on the input graph. |
| 4 | Membership | The same transit-only condition suffices at height three | Refuted by one four-vertex directed path and f=(3,2,3,3). |
| 5 | Membership | Closure and shortest words through order 3 agree with normal forms | Exact, every topologically ordered height-two DAG and every reachable map. |
| 6 | Membership | Closure and shortest words at order 4 agree with normal forms | Exact, 56 graphs and 395 maps. |
| 7 | Membership | Closure and shortest words at order 5 agree with normal forms | Exact, 640 graphs and 11,061 maps. |
| 8 | Membership | Closure and shortest words at order 6 agree with normal forms | Exact, 11,648 graphs and 542,855 maps. |
| 9 | Length | All shortest lengths split over independent sink covers | Proved. |
| 10 | Length | A one-sink graph never needs a paid relay-to-sink firing | Proved; the mandatory number of moved vertices is exact. |
| 11 | Length | With arbitrary nonnegative arc costs the same reduction becomes facility location | Proved. |
| 12 | Length | Weighted optima agree with literal Dijkstra including zero-cost arcs | Exact weighted fixtures at orders 3–6. |
| 13 | Length | Exact shortest words are easy whenever height-two membership is easy | Refuted in complexity sense: rank-two promised-reachable length decision is NP-complete. |
| 14 | Length | Set-cover reduction identity holds across all 1–3 by 1–3 incidence sizes | Exact, 441 positive-cover instances via literal closure. |
| 15 | Length | Worst diameter with fixed n and c sinks equals 2(n-c)-ceil((n-c)/c) | Proved, including explicit maximizing graph. |
| 16 | Length | Worst diameter is achieved near c=sqrt(n/2) | Proved that one of the rounded neighbours is optimal; ties possible. |
| 17 | Length | Height-two diameter grows quadratically like unrestricted DAGs | Refuted; it is 2n−2sqrt(2n)+O(1). |
| 18 | Length | The lower diameter construction works for every c through order 32 | Exact constructive verification, 528 cases. |
| 19 | Counting | The full height-two monoid count is in #P | Proved via polynomial membership and unique-image guessing. |
| 20 | Counting | One sink and two outgoing arcs per source make counting polynomial-time | Refuted in complexity sense: #P-complete (metric reduction). |
| 21 | Counting | One modular extraction recovers vertex-cover counts without interpolation | Proved; exact checks on all 1,099 undirected graphs through order 5. |
| 22 | Counting | The parallel diamond with one source has (b+2)2^b−1 maps | Proved, includes the ordinary diamond count 15 (14 nonidentity). |
| 23 | Counting | Parallel diamonds with multiple labelled sources have a closed product expression | Proved. |
| 24 | Spectra | Exact labelled preimage multiplicity factors over a relay selector | Proved; exact finite comparisons in the replay. |
| 25 | Spectra | Exact labelled equalizer multiplicity factors over two selectors | Proved; order-by-order matched with ordered pairs. |
| 26 | Spectra | Exact image-set and rank counts follow independently from image-subset queries | Proved by Boolean-lattice inversion. |
| 27 | Spectra | Boolean copy dynamics on a subset recovers the labelled fiber support | Proved directly from inverse images under a generator; independently enumerated. |
| 28 | Spectra | A DAG vertex t loses its singleton identity fiber in the nonempty convention iff every arc touches it | Proved, with all ordered acyclic graphs through order 5 as finite controls. |
| 29 | Spectra | Monoid disagreement supports on arbitrary digraphs are exactly subsets of nonsinks | Proved by terminal SCC decomposition. |
| 30 | Spectra | The SCC proof gives literal words, not only existential maps | Proved; constructed words recomputed on 512 sampled digraphs through order 12 across chosen supports. |
| 31 | Spectra | Dropping the identity always removes some equalizer supports | Refuted for every graph with at least two unordered edges. |
| 32 | Spectra | A single unordered edge is an exact exceptional case for nonempty words | Proved; single arc and digon have different support counts. |
| 33 | Spectra | The arbitrary-digraph support claims match exhaustive labelled order 4 | Exact, all 4,096 loopless digraphs and both word conventions. |
| 34 | Spectra | A one-sink in-star attains maximum distinct equalizer support among DAGs | Proved for n≥3 (both word conventions). |
| 35 | Extrema | Adding missing forward arcs in height layers saturates a size maximizer | Proved. |
| 36 | Extrema | A missing forward arc's single-vertex map cannot be simulated in a DAG | Proved; yields necessity of saturation for maximizing size. |
| 37 | Extrema | The entire size extremal problem reduces to a one-dimensional recurrence | Proved, verified by separate integer composition enumeration. |
| 38 | Extrema | The size extremum reaches n! when height is not binding | Proved for h≥n−1. |
| 39 | Extrema | The single-layer asymptotic root solves (b+1)(1+log(b+1))=n+1 | Proved; adjacent integer search is exact. |
| 40 | Extrema | For each fixed height the exponent has the iterated-log correction | Proved for every fixed h≥1. |
| 41 | Extrema | Every optimizing suffix has b∼n/log^(h)n | Proved, with recursive conclusion for lower layers. |
| 42 | Extrema | The best labelled nonempty-fiber support uses one sink | Proved. |
| 43 | Extrema | All non-first layers can be taken singleton in a fibre-support extremizer | Proved by exact adjacent-layer smoothing. |
| 44 | Extrema | The closed form for the monoid fibre-support extremum holds at fixed height | Proved; finite composition enumeration. |
| 45 | Extrema | At height one, nonempty words decrease the extremal fibre-support count by one (n≥3) | Proved. |
| 46 | Extrema | At height at least two, nonempty words leave the fibre-support maximum unchanged (n≥3) | Proved using a triangle in the extremizer. |
| 47 | Extrema | Saturated layers admit a polynomial-time exact rank-spectrum DP | Proved, literal replay over all nonempty compositions through order 7. |
| 48 | Extrema | Saturated equalizer-size spectra factor as a product of linear terms | Proved and both word conventions checked against literal pairs through order 5. |
| 49 | Extrema | Typical equalizer indicators are independent in saturated monoids | Proved for two independent uniformly chosen monoid maps; not asserted for general digraphs. |
| 50 | Independent validation | Right-action generator and independent left-composition generator yield identical finite map/length tables | Exact SHA-256 agreement for each order 1–6, every map of every ordered height-two DAG. |
| 51 | Height-three boundary | Clause reachability can encode strict relative order of two literal evacuations | Proved by irreversible merging and the fact a relay's own target must be preserved. |
| 52 | Height-three boundary | Membership is NP-hard even for one sink and maximum outdegree three | Proved by the explicit signed-literal and clause gadget. |
| 53 | Height-three boundary | Every reachable map at height three has a polynomial word certificate | Proved by at most 3n nontrivial moves; extends to n(n−1) in any DAG. |
| 54 | Height-three boundary | The P-to-NP-complete dichotomy persists at every fixed exact height above three | Proved by the fixed terminal chain padding argument, preserving one sink and outdegree cap. |
| 55 | Height-three validation | Complete formulas over one and two variables preserve satisfiability in an independent transition search | Exact targeted state search without invoking evacuation timing. |
| 56 | Height-three validation | Three-variable controls preserve satisfiability and produce literal words where expected | Exact sampled transition searches and exhaustive small-clause constructive checks. |
