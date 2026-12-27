# Adaptive iteration ledger

The 50 recorded structural hypotheses are the listed rows of GROUPS.log, in printed order. Row number (starting at 1) is the identifier, omitting the final summary. Each is a distinct conjectured coefficientwise replacement of a particular multiset of connected component orders. Coefficients and catalogue entries are checks, not separate hypotheses.

1. Rows 1–3, zero-residue singletons. After the connected census, test complete-bipartite replacements for orders already divisible by six. This gives strictness thresholds for the residual assembly.
2. Rows 4–32, mixed pairs and same-residue triples. Nonzero residues remain even though the singleton test succeeds. Test the minimal nonempty zero-sum blocks, using the exact coefficientwise upper envelopes from the census.
3. Rows 33–41, residue-two terminal patterns. The pairing/tripling argument leaves one or two terminal components; test whether one cube plus complete bipartite components dominates each.
4. Rows 42–50, residue-four terminal patterns. The raw envelope of order ten did not correspond to a graph. Replace it with individual comparisons, making the final menu an attainable exact maximum. Two order-eight components are retained as a separate attainable candidate rather than discarded by a coefficientwise argument that fails.

Each row passed the stated exact test (for the order-ten singleton, after the individual repair noted on that row). All inputs, method, and limiting scope are in RESULT.md, CENSUS.log and the executable replay. The stronger conjecture that a single graph simultaneously maximises all coefficients at every order was refuted already at order ten; the cubic order-24 catalogue was not tested. Independent moment, algebra and bipartite boundary checks are supplemental controls for Theorem A and are not counted in the 50 structural component replacements.
