# Exact persistent liminal-burning thresholds on small square paths

**Result.** With the reveal rule that chooses k unrevealed unburned vertices, or all if fewer, and with persistent ignition eligibility, the exact threshold k* for attaining the ordinary horizon t on P_(t²) is:

| t | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|
| k* | 3 | 6 | 9 | 11 | 16 | 20 | 23 |

For t=9 and 10 the same checks certify upper bounds 27 and 34 only. General k* remains open. See [dated baseline](STATE-OF-THE-ART.md). The first-move bound previously described by Ambrose et al. is sharp through t=5 but not at t=6,7,8.

## Two-reveal criterion

Write N=t². At horizon t the ball capacity is exactly N, so every source radius must be used at full capacity and the odd intervals must tile without overlap. Let S(a) be the set of valid second centers among tilings starting at center a. Each such center is unburned at the second reveal. A first reveal R of size k spoils the horizon in the first two rounds precisely if, for every a in R with S(a) nonempty, R misses S(a) and at least k vertices outside R, S(a), and the burned set after propagation from a are available. The latter count is N−k−|S(a)|−|N(a) minus R|, where N(a) denotes its open neighborhood. In particular it is **unrevealed** neighbors that are subtracted.

If 3k≥N, all still-unburned vertices are revealed at round three at the latest: either a round exhausts the remaining eligible vertices or each round contributes k distinct reveals. Thus after a viable first and second center the Arsonist follows any compatible tiling, and the criterion is both necessary and sufficient. The decision is monotone in k by coupling nested cumulative reveal sets, keeping the same ignitions in both games.

## Four iterations and actual obligations

1. Tight volume bound: passed, reduces winning schedules to permutations of odd tiles; hypothesis that the first-move obstruction is always tight was then tested in the final round of analysis and fails on P36, P49 and P64.
2. Persistence hypothesis: checked; a compatible second center in the first reveal remains eligible. Count hypothesis subtracting previously revealed neighbors instead of unrevealed neighbors failed a literal witness check and was replaced by the exact count. Three-wave exhaustion passed for k≥ceil(N/3); the extension below this range is untested, not inferred.
3. Two ways to generate the same possibilities: permutation enumeration and two disjoint subset-sums broken by the order of the first and second tiles. Two searches over the first reveal: binary branching on placements and separate ordered enumeration over compatible choices with neighboring counts. Lower witnesses were verified directly against every available first center in the independent replay.
4. The replay covers 26 concrete (t,k) decisions, 175,867 binary search states and 200 independent ordered search states, including all upper and lower boundaries through t=8. t=9 and 10 have upper-only certificates; no search-based claim outside the proven three-wave regime. Closed-form general threshold, small k beyond already known path cases, rules allowing arbitrary already-burned padding, and estimates as t→∞ were not tested.

Run `node verification/replay.js`. It prints the two exact outputs for each decision, including concrete blocker sets on the lower side. No first-priority claim is made.
