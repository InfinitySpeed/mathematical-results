# Hypothesis ledger

Four adaptive rounds: (i) literature and decomposition, (ii) exact reciprocal transport, (iii) internal path and cycle formulas, (iv) perturbation-free checks and counterexamples. Fourteen tested, 36 not tested. See [proofs](RESULT.md).

- H1: **Complement components decouple** — Confirmed against Lu–Feng; pre-existing.
- H2: **Complete missing blocks yield the maximum term** — Confirmed pre-existing Equation (8).
- H3: **Equal-order shores on a path or cycle permit a uniform coupling** — Proved using a perfect matching.
- H4: **Unequal shores on a path obstruct uniform coupling** — Refuted by the exact triangular edge weights.
- H5: **Two uniform couplings imply complete saturation of the smaller reciprocal block** — Proved by tensoring and Hall's condition.
- H6: **Equal-aspect-ratio reciprocal saturation implies two uniform couplings** — Proved by projecting a uniform perfect matching.
- H7: **Every connected reciprocal pair saturates the smaller block** — Refuted by the 3×3 skew example.
- H8: **Even-order missing path has a transposition formula** — Proved and realized by literal coloring.
- H9: **Odd-order path has a shifted transposition formula** — Proved and realized by literal coloring.
- H10: **Every cyclic block splits into classes of size at most two** — Refuted by missing C6; true for all other nonempty longer cyclic blocks.
- H11: **Paired offset classes are perfectly matchable** — Proved by explicit involutive pairing between the offset classes.
- H12: **The lone self-offset is one odd cycle** — Proved by invertibility of 2d=1 modulo m.
- H13: **Round the number of edges divided by two just once across cyclic blocks** — Refuted: disjoint odd missing cycles can force one extra singleton each.
- H14: **The product bound holds on a single missing path or cycle** — Proved by exact formulas; multi-component product guarantee credited to Lu–Feng.

## Not tested

- H15: Exact cross cost for arbitrary unequal nonuniform ratios.
- H16: Colored transport on three shores.
- H17: Extension to missing trees of degree three.
- H18: Internal formula for missing caterpillars.
- H19: Internal formula for missing stars with one attached leaf.
- H20: Internal formula for missing theta graphs.
- H21: Classification of missing trees with uniform marginals.
- H22: Classification of missing outerplanar graphs with uniform marginals.
- H23: Count all optimal colorings of a missing path.
- H24: Count all optimal colorings of a missing cycle.
- H25: Round fractional cost for near-cycle missing graphs.
- H26: Packing monochromatic induced triangles when the missing 6-cycles overlap.
- H27: Strong list coloring analogue for paths.
- H28: Strong list coloring analogue for cycles.
- H29: Strong online coloring analogue.
- H30: Precolored edges in reciprocal blocks.
- H31: Deletion sensitivity of the exact formula.
- H32: Insertion sensitivity at a path endpoint.
- H33: Deletion of an isolated missing vertex from an unequal graph.
- H34: Weighted edge demand on single cyclic blocks.
- H35: Uniform replicated edge demand across several blocks.
- H36: Characterize all degree-product equalities with codgree at most two.
- H37: Characterize optimal solutions using only pairs despite local C6.
- H38: Closed form at missing maximum degree three.
- H39: Fastest deterministic matching implementation for cross rectangles.
- H40: Direct combinatorial pairing for all unbalanced cross blocks.
- H41: Gap to fractional optimum with unbounded numbers of components.
- H42: Sharp perturbation bound in edits of the missing graph.
- H43: Matroid representation of uniform-marginal supports.
- H44: Stability of the smaller-block saturation under arc removal.
- H45: A necessary criterion for unequal-ratio saturation.
- H46: Shortest certificate for nonuniform coupling.
- H47: Simultaneously enforce prescribed off-diagonal pairs.
- H48: Spectrum of the internal compatibility graph.
- H49: Classification of all achievable palette sizes.
- H50: Extension to the unrestricted Brualdi–Quinn Massey conjecture.
