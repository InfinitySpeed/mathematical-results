# Reproduction

Run the four scripts with Node.js. They have no dependencies and are supplementary: the final theorem is proved analytically.

- `node exhaustive.js`: exact irredundance and independence on 1,729 products of order at most 18 (180,474,467 nonempty vertex subsets); 8,192 heavy-pattern arithmetic controls, including 305 equal-size ties.
- `node rank-capacity.js`: 37 integer slice-capacity checks, one for each of the published balanced exceptions.
- `node two-small-products.js`: two independent searches for the two smallest difficult examples, with 19 and 65 exact anchor orbits. This is historical verification of intermediate claims, not a dependency of the general proof.
- `node literal-matching.js`: independently constructs and checks 39,141 disjoint matching edges in 520 products with a heavy part, along with the independent-block-size identity.

The computations above were replayed after fetching the exact committed files from GitHub.
