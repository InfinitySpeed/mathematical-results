# Hypothesis ledger
Four adaptive stages; 19 assessed, 31 not tested. No seed count is reported as a hypothesis.

| ID | Stage / candidate | Assessment and scope |
|---|---|---|
| 01 | I: Selection of a bounded mixed reservoir without preselecting a marked seed | Applies directly to the host before the last mark. Uses Lemma 2.11, not a new reservoir theorem. |
| 02 | I: One shortest closing path suffices on the Hamilton path through the reservoir and root | Proved by the closed-walk argument; literal core replay. |
| 03 | I: A shortest closing path stays within the separator loss budget | Checked using Lemma 2.12 and by independent separator replay; no strengthening of the lemma. |
| 04 | I: Trim an oversized connected core retaining the root | All target lengths 3 to its order, by Moon and independent rooted subset DP. |
| 05 | I: A deficit of exactly one after the one-phase core needs a new seed | Refuted for this proof: reservoir filling directly handles one. |
| 06 | II: Replace the final mark's separate seed and augmentation by a six-unit operation | Proved; the final mark is already mixed or exact. |
| 07 | II: Two-to-one cost imbalance of earlier finished versus unfinished seeds still reserves enough connectivity | Proved by the budget identity; exhaustive status histories. |
| 08 | II: Once the terminal extraction is inserted, an earlier anchor may fail the previous length accounting | Refuted with explicit index p+1 and revised path-host connectivity; independent index checks. |
| 09 | II: Positive remaining deficits can be delegated to the unmarked factor without placing a root twice | Proved: mixed-vertex gluing and one-time use of each original mark. |
| 10 | II: A simultaneous small-deficit fill costs only one extra unit | Uses source Lemma 2.10; one completed slot pays for the connectivity loss. |
| 11 | III: Delete all marks at the beginning to preserve a single unmarked host | Works given ordered semidegree reserves, not applied unconditionally. |
| 12 | III: Keep any marked internal vertex off the closing path in the unmarked strategy | Choose the path inside H when both endpoints lie in H; otherwise the single root is an endpoint; independently replayed. |
| 13 | III: In the guarded host charge four for a closing path even if a mark is an endpoint | Its part inside H is an H-geodesic; independently replayed on actual bridges. |
| 14 | III: Additive order losses are necessary for the degree-reserve criterion | Replaced by a stronger product recurrence on shrinking hosts. |
| 15 | III: One-third semidegree suffices uniformly across all k,s | Proved using the telescoping product; exact integer checks. |
| 16 | III: Require a semidegree threshold also on the first marked vertex | Unnecessary: strong connectivity alone covers the first extraction after temporarily deleting marks. |
| 17 | IV: Remove triangle roots before running the long-length theorem | Proved for simultaneous prescribed triangles, all k,s. |
| 18 | IV: Mixed short lengths can be peeled in arbitrary order | Proved via the stated remaining-budget inequality, not greedy choice in a nonconnected host. |
| 19 | IV: Extending the same peel to size 11 improves the hybrid bound | No arithmetic saving when at least one mark is left; size 11 ties. We restrict the useful general rule to length ≤10. |

Not run; exact targets kept for possible future work, no results implied:

20. Prove the unrestricted k+s threshold; 21. rule out a compulsory six-unit last-root loss; 22. drop the mark's separate unit by ensuring it lies on the geodesic; 23. make all separator-charged W vertices lie on the geodesic; 24. strengthen geodesic overlap from four to three for a selected shortest path; 25. choose many disjoint geodesics simultaneously; 26. find a cut-budget proof for a simultaneous marked path system; 27. extend the ordered degree criterion to a weighted directional degree condition; 28. replace degree counts by fractional disjoint anchor witnesses; 29. use disjoint supply cut constraints instead of individual mark degree; 30. test the sharpness of the product threshold by layered examples; 31. score strong component growth by median order rather than Rédei path; 32. construct mixed reservoirs with no cost on all minimum cuts in this context; 33. localize bad small cuts around the prescribed vertices; 34. characterize those tournaments where every half-sampling must hit a minimum cut; 35. give an all-length reduction by separator split sizes; 36. fit prescribed roots using assignment on tight external separator sets; 37. construct an odd-s obstruction exceeding k+floor(s/2); 38. test whether the same lower construction can forbid an (s−1)-of-s assignment; 39. settle f(k,1)=k versus a larger value; 40. exact f(2,2); 41. prove the exact size-three marked threshold; 42. prove a mixed triangle/four-cycle threshold near k+s; 43. certify matching obstructions by all tournament blow-ups of 5 classes; 44. test all 6-class blow-ups with multiple mark types; 45. find an anchored analogue of the small-side matching in Lemma 3.11; 46. derive a short explicit order threshold; 47. derandomize the final reservoir uniformly; 48. incorporate prescribed oriented arcs rather than vertices; 49. produce fast routines from the separator proof; 50. formally verify the new connective identities in Lean.
