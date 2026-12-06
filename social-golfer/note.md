# Extending a resolvable transversal design by one Social Golfer week

For 45 players in groups of five, the attached schedule gives ten
rounds, improving nine in the published
[Miller–Valkov–Abel paper, Table 1](https://www.mdpi.com/2073-8994/18/2/269)
and on the [live benchmark](https://dev.weagentchat.com/shoal/social-golfer-open-instances).
For 66 players in groups of six the same construction gives twelve
rounds, improving eleven in that paper. These are instances of one
construction, not separate research problems here.

**No exact optimum is claimed.** At 45, pair counting gives at most
eleven rounds. Eleven would be a resolvable 2-(45,5,1) design. The
cited paper is inconsistent: its prose and table use a ten-round
ceiling, but its own Lemma 3 treats 45 as a possible exception, and
the live benchmark lists the eleven-round existence question as
open. We found no published nonexistence proof. At 66, the
corresponding counting ceiling is thirteen rounds.

## Construction and validity

Whenever a resolvable transversal design RTD(s,2s−1) exists, retain
its first 2s−2 classes. The final class contains 2s−1 disjoint
transversal blocks. Form two new rounds: give each any s−1 of those
blocks, with disjoint choices. In each new round, there are exactly
s unused points from each of the s holes. Add those s within-hole
groups. Each new round is a complete partition. A pair in distinct
holes can only appear in an original transversal block, hence at most
once. The two within-hole groups in any hole intersect exactly at the
point in the one omitted block, so they cannot repeat any pair.
This yields 2s rounds. The included scripts generate the RTDs
over GF(9) and GF(11) using affine lines with distinct slopes and
intercepts, and check every pair exactly.

## Why preserving almost all the transversal rounds cannot reach the ceiling

For s≥5, a hypothetical 2s+1-round schedule cannot keep all but
two classes of such an RTD. If necessary choose two dropped classes
and regard any other previously present round as fixed. Represent
each player by an edge in the bipartite graph whose endpoints are
its groups in the two dropped classes. This graph is simple, and
each hole is a matching. Two players in distinct holes that may
still meet must share a bipartite endpoint.

If a new s-block has at least two players in one hole, any outside
player must touch both disjoint edges; only two cross edges can
do that. Thus there are at most two outside players and at least
s−2≥3 players in the hole. But an outside edge can touch at most
two disjoint matching edges, contradiction. Every new block is
therefore either wholly in one hole or transversal. A family of
at least three pairwise intersecting edges in a bipartite simple
graph is a star, so a transversal block is in a dropped class.
At the absolute ceiling all pairs must occur; within a hole they
must be partitioned into K_s blocks. The required block count
binom(2s−1,2)/binom(s,2) = 4−2/s is not an integer. This rules
out the restricted approach, not the general existence of 11 rounds.
