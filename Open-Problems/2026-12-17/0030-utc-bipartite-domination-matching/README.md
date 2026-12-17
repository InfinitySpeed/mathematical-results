# Independent domination versus maximal matching near the regular lower bound

For an r-regular bipartite graph with m vertices per shore and a maximal matching of size k, define defect d=k(2r−1)−mr. We prove that **i(G)≤k** whenever 0≤d<r and
`2^(r−d) ≥ e [ (r−d)((r−2)(d+1)+1) +1 ]`.
In particular, for every r≥7 it holds in **all equality cases** k=mr/(2r−1), without any bound on shore size. The exact local-lemma inequality gives the same conclusion for additional positive defects (e.g. r=10 d=1, r=12 d=2, r=20 d≤7). These matchings already reach the integer universal lower bound. The unrestricted bipartite problem is open, and non-bipartite regular counterexamples are known.

Proof: orient the matched components, then use the lopsided local lemma to make every unmatched vertex see a selected endpoint. This is a new way to use very small defect, not a degree-only proof or a priority claim beyond the dated sources. The [baseline](STATE-OF-THE-ART.md) covers m≤2r+1 without a defect condition. Our family includes connected examples of arbitrarily large shore size at every r≥7.

[Proof](proofs/low-defect.md) · [Hypothesis ledger](hypotheses.md) · [Verification](verification/replay.js). Four iterations, 15 tested, 35 deferred. 880 generated regular bipartite graphs with verified witnesses, plus 10,191 literal maximal-matching checks of small circulants.