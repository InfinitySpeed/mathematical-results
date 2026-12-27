# Four adaptive passes and hypothesis ledger

An exact finite test is not a proof over all words. The binomial upper bound, equal-head recursion and long-enough existence are established context, not originality claims. A parameter sweep is not counted as many different structural hypotheses.

| ID | Distinct hypothesis or route | Outcome |
|---|---|---|
| 01 | Equal heads can be removed without changing LCS multiplicity or deficits. | Standard lemma, rederived and verified. |
| 02 | Equality at a positive-deficit mismatch saturates both smaller Pascal terms. | Exact proof. |
| 03 | Equality at a positive-deficit mismatch forbids overlap of the two LCS output sets. | Exact proof; not an assumption about embeddings. |
| 04 | Both adjacent symbols are forced to cross at an equality mismatch. | Proof including exhausted-deficit child cases; exhaustive finite checks. |
| 05 | Every maximal-length mismatch-deletion history pays at least one match per step. | Universal all-alphabet lower bound. |
| 06 | The binary tree can always proceed on a branch with two heads matched while both deficits exceed one. | Exact binary proof; independently tested against all finite saturated inputs. |
| 07 | A binary shortest lower bound must depend on the smaller deficit, not just their sum. | Exact lower bound; asymmetric controls. |
| 08 | Alternating versus single/double-run pair works at the lower bound for arbitrary unequal binary deficits. | Exact construction by embedding-index potential and distinct deletion choices. |
| 09 | The established sufficient binary equal length (4d-2) cannot be shortened. | Exact all-d proof as a special case. |
| 10 | Both initial branches might be heavy at equal binary length optimum. | Refuted using the incompatible two residual classifications. |
| 11 | There may be shortest unequal binary pairs outside the alternating/double-run form. | Refuted by the one-heavy-branch induction. |
| 12 | There may be shortest equal binary pairs outside that same form. | Refuted by the equal-residual contradiction. |
| 13 | Three fixed symbols are enough at the universal shortest length, regardless of deficits. | Exact opposite-period construction. |
| 14 | The ternary optimal terminal tails can always finish by skipping every second symbol. | Proof with starting offset at most two and tail-length identity. |
| 15 | The all-branch optimum forces the same offsets at a given internal grid state. | Exact proof via extension to a maximal-length deletion path. |
| 16 | Every shortest pair at positive deficits at least two over a larger alphabet must be three-periodic. | Proven by the 2-by-2 square equations. |
| 17 | Four or more available symbols might occur in such a shortest pair. | Refuted by the exact three-letter classification and quaternary controls. |
| 18 | When a deficit is one, adjacent overlapping reversed pairs give all shortest witnesses. | Proof and direct finite controls. |
| 19 | A closed form for the number of literal minimizing word pairs follows from classification. | Both orientation cases verified; finite counting controls. |
| 20 | Common padding allows all lengths after the minimum without increasing deficit or losing saturation. | Proof and 1,024 independent prefix/suffix cases. |
| 21 | A Boolean local recognizer can certify saturation without enumerating common words. | Proof, compared to independent count and rejected incorrect target lengths. |
| 22 | A truncated doubled-run construction just below binary threshold has a closed form. | Proof and exact two-engine witness checks through d=64. |
| 23 | That one-short construction might optimize globally for all d. | Refuted at (n,d)=(9,3), where it gives 14 and the exact answer is 15. |
| 24 | The one-short loss might follow Catalan numbers. | Refuted at d=4, loss 20 rather than 14, using two exact engines. |
| 25 | Small diagonal values for d=4 can be determined at n=11,12,13 without using the shortest-length theorem. | Exact 26,36,50 by distinct exhaustive computations. |
| 26 | A greedy earliest-symbol recurrence and literal generated subsequences independently confirm the finite saturation patterns. | Exact verification; report actual evaluated canonical representatives and weighted labelled coverage separately. |

Four adaptive passes: (1) literature review and exact small examples; (2) mismatch reductions and sharp constructions; (3) structure of all equality cases and multi-alphabet checks; (4) independent near-threshold controls and certificate replay. Total **26 distinct investigated structural routes**, not 50.

The following 24 separate extensions were not completed or used to claim an advance:

27. Formula for the global binary diagonal maximum at (n=4d-3) for every (d).
28. Formula two symbols below the minimum for all binary deficits.
29. Exact diagonal maximum for every short input (n) and changing deficit (d).
30. Generic near-threshold formulas for unequal positive deficits.
31. Enumeration of all maximizing pairs at one above the shortest length.
32. Enumeration of all maximizing pairs at two above the shortest length.
33. Weighted count of distinct outputs with nonuniform letter weights.
34. Structural equality characterization for distinct optimal alignment counts rather than output words.
35. Simultaneous shortest-witness characterization for shortest common supersequence multiplicity.
36. Joint classification of all pairs saturating both the LCS and SCS bounds at all lengths.
37. Ternary one-short extremal formula.
38. Arbitrary-(q) one-short extremal formula.
39. Joint multiword LCS counterpart for three or more centers.
40. Classification with a constraint on equal adjacencies in both inputs.
41. Classification with a constraint on balance or composition.
42. Saturation in cyclic subsequence order.
43. Minimum witness for a fixed arbitrary subsequence scoring model.
44. Saturating extraction codes with all pairs at a given deficit.
45. Sharp shortest instances at one higher deletion radius.
46. Sharp shortest instances when requiring exact maximal counts at several radii at once.
47. A linear-time recognizer independent of the product of the input lengths.
48. Sharp multiplicity under a prescribed common prefix/suffix not counted as freely selectable padding.
49. Poset structure of optimal-output languages under bounded input error.
50. An upper classification for all larger-radius q-ary overlaps beyond the diagonal targeted here.
