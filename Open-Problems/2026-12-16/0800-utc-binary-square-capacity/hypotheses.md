# Hypothesis ledger

Four adaptive rounds: (i) modular quotient and lifting, (ii) exact state transition and formula, (iii) independence and positive-moment endpoint, (iv) analytic and literal replays. 15 investigated, 35 not tested.

- H1: Division by 4 inside each residue child — proved arithmetically.
- H2: Complete odd-square edges on an eight-cycle of residues — proved by binary root lifting.
- H3: Reject every cycle of the eight-residue quotient — refuted: a bidirectional inner pair alone is not certified to contain an actual cycle.
- H4: Only quotient cycles containing an outer edge must be rejected — proved by lifting a simple abstract cycle and projecting any real outer cycle.
- H5: Four child flags suffice for exact support maximization — proved; all 2,401 top configurations were compared by two reachability routines.
- H6: Depth-one and depth-two support maxima — checked by exhaustive literal subset enumeration.
- H7: One fixed tuple per state attains the maximum in the invariant ratio cone — proved by the affine endpoint certificate.
- H8: Fibonacci formula for the zero moment — proved inductively, with literal lifted witnesses.
- H9: Four-element independent residue masks can mix parities — refuted: maximum masks of an 8-cycle alternate.
- H10: Three distinct parity children achieve the mixed bound — proved by the mask {0,2,5}.
- H11: Exact independence profile alternates according to the depth parity — proved by two short recurrences.
- H12: Large moments are saturated by independent sets — proved by interval packing and integration.
- H13: Endpoint-aware uniform bounds for intermediate moments — proved by Jensen and two lower witnesses, not exact in general.
- H14: Fibonacci and independence formulas yield exact endpoint growth constants — proved.
- H15: Checks of recovered optimal supports at deeper finite depths — twelve directly verified modulo powers of four.

## Not tested in this occurrence

- H16: Exact M_m(f) at f=1/2.
- H17: Exact M_m(f) for 0<f<1.
- H18: Asymptotic intermediate-moment capacity function.
- H19: Threshold f where high-moment saturation starts.
- H20: Complete set of extremal zero-moment supports.
- H21: Count extremizers at each depth.
- H22: Uniqueness of the canonical witness under automorphisms.
- H23: Minimum height among largest DAG supports.
- H24: DAG maximizing size at height at most 2.
- H25: DAG maximizing size at height at most 3.
- H26: DAG maximizing size at arbitrary fixed height.
- H27: Two-parameter Pareto front of height and support size.
- H28: Growth of the longest path in the canonical Fibonacci support.
- H29: Exact optimum with a fixed set of interval widths.
- H30: Stability near maximum independent support.
- H31: Stability near maximum acyclic support.
- H32: Binary square graphs with 2-adic modulus of odd valuation.
- H33: Exact chromatic number of the underlying square graph.
- H34: Exact dichromatic number.
- H35: Transfer to forbidden odd powers.
- H36: Transfer to fourth-power binary differences.
- H37: Mixed binary and odd composite CRT capacity.
- H38: New digit alphabets improving 0.7580758318.
- H39: Upper bound for all mixed-base interval constructions.
- H40: Refining positive moments by interval window ordering.
- H41: Dual certificate for constrained chain-polytope objectives.
- H42: Spectral approach to the exact independence number.
- H43: Formalization of seven-state gluing in Lean.
- H44: Minimality of the seven-state representation.
- H45: Finite-state criterion when forbidding only a subset of odd square differences.
- H46: Large-modulus exact unordered sparse pattern census.
- H47: Average size of maximal acyclic supports.
- H48: Concentration of random support size conditional on acyclicity.
- H49: Exact zero-moment growth for mixed quadratic forms.
- H50: General unresolved square-difference-free density exponent.
