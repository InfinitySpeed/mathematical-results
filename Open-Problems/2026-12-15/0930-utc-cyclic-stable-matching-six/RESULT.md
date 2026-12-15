# All two-list completions of the 343 size-six deletions of Atashbar's I7

**Theorem (computer-assisted).** Delete any one agent on each side from the complete strict size-seven instance I7 in [Atashbar, Table 1](https://arxiv.org/html/2612.06382v1#S2), preserving the order of the surviving entries. In the resulting six-agent profile, choose any two distinct surviving agents and replace either or both lists by any complete strict rankings. Every resulting profile has a weakly stable perfect matching.

The verified domain consists of **27,205,113,600 labeled queries**: 343 deletions × 153 pairs of rows × 720² pairs of rankings. Different queries need not give distinct final profiles. Original rankings are allowed, so the theorem also covers zero or one replacement. This does **not** solve the unrestricted size-six question or show that there is no counterexample elsewhere. It is an extension of Proposition D(b), which covers the original 343 deletion points.

## General rectangle reduction

Fix a perfect matching and two edited rows. Ignore any triple proposing an already-assigned partner, since strict improvement for that agent is impossible. A remaining triple with an unchanged rejecting member can also be ignored. Each other triple places a condition on the edited rows.

- If it contains no edited row, it blocks permanently. If it contains one, it forces the edited agent's assigned partner to rank above the offered one.
- If the edits are on the same side, no triple contains both, so the stability region for this matching is one product of sets of rankings.
- If they are on different sides, one of the two edited agents is the next-side candidate of the other (the source) in every triple containing both. The offered partner of the source is therefore the **same in all** such triples. Split the source's rankings according to whether it prefers that offered partner to the assigned one. In one branch the jointly edited triples cannot block; in the other, the second edited row must additionally reject every remaining offer in these triples. So the stability region is a union of **at most two products** of ranking sets. This argument works at every order, not only n=6.

## Exact coverage and independent verification

1. A fixed ordered pair of top choices leaves 120 possible rankings for each row. Group the target queries into 1,889,244 such top cells (each with 14,400 completions). Enumerate matchings as two independent permutations A→B and A→C. A baseline blocking triple must intersect the edited pair. If both edited agents are assigned their specified top, no triple containing either can block. A witness can also protect one top choice against arbitrary completions of the other row, when every potentially blocking triple involving that other row also contains the protected agent. This stage certifies **1,884,089** complete top cells in **965,064** witness records. Of 52,479 row pairs, 49,529 are fully covered by this stage alone.
2. There remain **5,155** top cells over 2,950 row pairs. Within each, use the product reduction above, storing each 120-by-120 uncovered region as 120 integer bitsets. The producers certify every remaining ranking pair with **103,947** rectangle witness records. No failure, timeout, or heuristic is counted as coverage.
3. The independent certificate verifier uses factorial unranking to reconstruct the matchings. For every formal witness it checks the actual three strict preference comparisons against the input lists. For a top cell, if a particular edited row's target in the matching is not its prescribed top, any different offered target *can* be preferred in some completion. For a rectangle, the verifier uses independent per-offer bitsets of rankings to test possible preference directly. If all agents in any triple could simultaneously prefer the offer, the entire record is rejected. Independence of the two rankings inside a product makes this test exact. It then checks that the union of verified records covers every target cell and every completion bit, without trusting the search prune or the rectangle producer. Its checked summary is:
   `VERIFIED 965064 1884089 5155 103947 27205113600`.

## Fixed-witness tolerance and why changing the matching matters

For a fixed original stable matching and a triple without a matched arc, let R be the set of members who reject the offered partner. The matching stays stable under every replacement of the row set S precisely when no such R is contained in S. Necessity follows by independently reordering precisely those rejecting rows to accept. This gives a second, exact finite census.

Two independent enumeration orders agree there are 185,345 original stable matchings summed over the 343 seeds. Every seed supports a fixed matching robust to **some six selected rows**. This guarantee is sharp: the maximum number of rows one can free with a fixed witness is 6, 7, 8, 9 in 18, 101, 105, 119 seeds respectively. No seed has ten individually selected rows protected by one matching. These maxima must not be interpreted as maxima when the matching can change.

Separately, direct replay of all 4,445,280 labeled single-row changes found that 21,898 (in 294 seeds) require a matching that was not stable before the edit. For example, delete original agent 0 on all three sides and relabel survivors from 1 through 6. Replacing A1's ranking by (2,3,4,5,6,1) leaves no common stable matching between old and new profiles (403 and 495 respectively); the new profile is stable at triples (1,2,1), (2,1,2), (3,3,3), (4,4,4), (5,5,5), (6,6,6). This rules out a proof of all completions that only selects among original stable matchings.

## Reproduce

Run `bash verification/replay.sh` (C++20 and Node.js). It generates about 27 MB of temporary witness text, then checks it. Two producer files and the independent checker are included, together with two independent fixed-witness scorers and the one-row literal replay. The preference data are transcribed from the cited public Table 1. We do not claim first priority, a Lean theorem, a counterexample, or an unrestricted size-six result.
