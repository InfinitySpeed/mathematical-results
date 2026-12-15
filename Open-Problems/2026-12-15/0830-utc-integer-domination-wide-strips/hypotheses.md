# Fifty hypotheses in four adaptive iterations

Each investigated entry below refers to an actual construction, proof test or algorithmic variant. The thousands of individual width checks are not counted as separate hypotheses.

## I. Open state and eventual shifts
1. The preceding column can be compressed to clipped row deficits — proved.
2. An orthant prefix minimum yields the same compressed update as direct arcs — proved.
3. Literal paired columns give a suffix-minimum recurrence independent of this compression — proved.
4. An affine equality of whole vectors propagates to all later widths — proved.
5. The compressed and pair shifts always start at the same width — false for six-row demand two; one-step reconstruction restores the check.
6. Six-row demand two has an all-width formula — verified.
7. Seven-row demand two has an all-width formula — verified.
8. Eight-row demand two has an all-width formula — verified.
9. Nine-row demand two has an all-width formula — verified, exactly 4n+2.
10. Four-row demand three has an all-width formula — verified.
11. Five-row demand three has an all-width formula — verified, exactly ceil(10n/3)+2.
12. Six-row demand three has an all-width formula — verified.
13. Four-row demand four has an all-width formula — verified.
14. Demand or height can be treated symbolically in the resulting residue offsets — not established.
15. Dense paired-state checks are feasible at nine rows — verified across 387,420,489 entries.

## II. From an open shift to a cyclic certificate
16. Open transfer shifts yield an integral feasible potential on the entire cylinder transition graph — proved.
17. Every deficit state is reachable from open initialization — proved by an all-k column and the required predecessor.
18. Every cylinder corresponds exactly to a closed walk of length n — proved for n≥3.
19. Zero average defect reduces to zero arcs, and closed zero walks stay within one strongly connected component — proved.
20. A repeat of the entire Boolean power gives an exact eventual language — proved and checked.
21. The open period always equals the equality period on the cylinder — contradicted by height eight at demand two and height five at demand three.
22. At height nine demand two, density 4 is attained on every circumference n≥3 — false precisely at 3,4,7,8.
23. At height six demand three, density 4 is attained on all sufficiently large n — proved with its eight exceptions.
24. The particular zero graph potential need not be provided as a fixed opaque file — proved by regenerating it from the two exact transfer recurrences.
25. Near-density windows off the critical language can be bounded linearly by total defect — proved for all eight parameter pairs.
26. The eight computed stability constants are sharp — not established.

## III. Recover exact nonzero defects
27. At height four demand three, every cylinder reaches the simple density ceiling — proved with two pumping anchors.
28. At height four demand four, only circumference four misses the simple ceiling — proved.
29. At height six demand two, only circumferences four and twelve miss the simple ceiling — proved.
30. At height five demand three positive defects 1 and 2 have a finite length language — proved by exact-resource return graphs.
31. At height seven demand two the positive defects that could beat the anchored upper formula are fully decidable by small-budget languages — proved.
32. At height eight demand two the analogous budget 13 suffices — proved.
33. Every low-defect cycle can be enumerated as a positive arc plus an exact-cost return, in its filtered component — proved.
34. The resource evolution language is certified by repetition of full reachable subsets, not by repeated terminal flags — proved.
35. The ceiling failures at the three isolated short circumferences can be justified without a numerical optimizer — verified by exact fraction-free path counting/minimization.
36. All eight exact cylinder formulae follow by combining lower languages and feasible upper witnesses — proved.
37. Anchored closed words with the same seam state can be concatenated freely — proved.
38. A single inequality at one residue can be extrapolated without the seam-state equality — refuted as a proof shortcut; seam matches are checked literally.
39. The height-seven formula can discard the short circumference-6 exception — false; its exact first-defect language attains the ceiling just at six.
40. The height-eight cylinder has no isolated short-width exceptions — false; explicit addition and removal sets are required.

## IV. Verification and limitations
41. A higher label always needs to stay above the demand k in the optimization — refuted; clipping to k preserves feasibility.
42. A failed optimizer search is an adequate lower certificate — refused; only literal positive outputs are used.
43. A full forward shift of an exact integer vector is stronger than repeating an observed scalar formula — proved.
44. The cylinder lower certificates and all literal boards can be checked with standard-library software — verified.
45. The sparse resource-state method works when an admissible cycle is wholly outside any critical zero component — verified, as the filtered SCC method does not presume contact with one.
46. Demand two at height nine admits a simple published-priority analytic formula without computation — not established; the new formula here is computer-assisted.
47. Exact simultaneous formula for unrestricted (h,n,k) — not attempted.
48. Cylindrical classification for every near-optimal word rather than a quantitative bound — not established.
49. Sharp minimum-density classification up to grid symmetries for every row — not established (zero transition languages, not minimal orbit catalogs).
50. Narrow strip formulae transfer without change to toroidal grids — not tested.

Entries 14, 26, 46, 47, 48, 49 and 50 remain untested or not established; 43 distinct ideas received a proof, check, explicit rejection, or exact scope audit.
