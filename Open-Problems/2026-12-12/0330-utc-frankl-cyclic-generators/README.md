# Frankl on cyclic translations of span-five generators

**Scoped result.** Let n≥6. Take a nonempty collection of shapes, each of size at least four and fitting inside five consecutive positions of a cycle of length n. Use **all cyclic translates of each chosen shape** as generators. Then every point is in at least **3023/5137 (more than 58.84%)** of the distinct generated unions, including the empty union. At n=5 the weaker one-half guarantee holds and is tight (only the full five-point shape). This does not claim arbitrary generator placement, a general Frankl bound, or priority. See [state of the art](STATE-OF-THE-ART.md). The targeted scope permits span exactly five; we are not re-proving the arbitrary-placement span-four result.

## Exact reduction

Up to translation, encode a shape as its binary bitmask. For cardinality at least four the possibilities are 15 (a consecutive four-set), 23, 27, 29 (four points spanning five positions), and 31 (all five positions). Shape 31 is redundant if 15 or two different five-spanning four-sets are present: it is their union, taking two successive translates in the case of 15. The case with only 15 plus any already redundant 31 is included separately in the replay (see short supplement below). Reflection interchanges 23 and 29. These give the 13 span-five collections in the table. Collections with generators of size less than four are not covered here.

Take an inside window W of w consecutive points and four boundary points on each side, all distinct for n≥w+8. Use the exact boundary-fiber test in [Davis](https://itsdavis.com/solved-conjectures/results/frankl-generator-families/proof/). Fix an exterior trace X of an actual union. Let E be its intersection with the eight boundary points, and let M be the boundary points of X not supplied by generators disjoint from W and contained in X. For an inside pattern S, take the union C of **all** generators that touch W and are contained in S∪E. Then S belongs to that fiber iff C covers S and M. Necessity follows by separating a representation into generators which touch W and those that do not. Sufficiency follows by taking C together with the union of all permitted disjoint generators in X; this adds nothing outside X and covers exactly X. Thus an exact enumeration of S, E and M⊆E gives the minimum fraction of occupied inside sites in every nonempty possible fiber, which bounds their average in the whole family. Cyclic translation makes this a bound for every point. The super-set transform counts distinct S, once per fiber, not representations as unions.

## Four iterations and fifty declared quantitative comparisons

Reflection and redundant families are **not** counted separately. The test for each family and width is a different fiber inequality, not a duplicate seed or sample. The initial width 5 test uses a half threshold; width 7 tests 55%; width 9 tests 57%; width 11 reruns only the eleven lowest width-nine ratios against 58.84%. The outcomes are 11/13, 10/13, 13/13 and 11/11, respectively. All fibers are enumerated, including boundary masks not known to be realizable (a conservative strengthening). A failure refutes the proposed universal *fiber* bound, not Frankl.

| Shapes | Width 5 | Width 7 | Width 9 | Width 11 |
|---|---:|---:|---:|---:|
| 23 | 5/15 | 73/133 | 268/441 | 2139/3410 |
| 23, 15 | 29/55 | 231/399 | 826/1368 | 2842/4631 |
| 27 | 4/10 | 72/126 | 643/1062 | 1886/3025 |
| 27, 15 | 58/105 | 221/378 | 785/1296 | 2649/4290 |
| 23, 27 | 34/65 | 298/525 | 1074/1809 | 3766/6182 |
| 23, 27, 15 | 72/135 | 306/539 | 1183/1998 | 4424/7326 |
| 23, 29 | 23/45 | 304/546 | 1089/1854 | 3870/6402 |
| 23, 29, 15 | 75/145 | 312/560 | 1191/2034 | 4512/7546 |
| 23, 27, 29 | 79/155 | 370/679 | 1423/2475 | 5340/9020 |
| 23, 27, 29, 15 | 79/155 | 378/693 | 1525/2655 | 6046/10274 |
| 31 | 5/10 | 124/210 | 342/549 | not tested |
| 23, 31 | 10/20 | 89/154 | 717/1179 | 2295/3674 |
| 27, 31 | 13/25 | 213/364 | 703/1152 | not tested |

For n≥19, use width 11 on eleven collections and width 9 on the two strongest width-nine collections. Their smallest guaranteed fraction is 6046/10274=3023/5137. For 6≤n≤18 two full-family replays (direct membership and constructive union closure) give minimum 3/5. These finite controls and the independent checker are not counted as new hypotheses. No stronger best-possible constant is asserted: the worst boundary patterns need not occur globally.

## Consecutive four-sets
If 15 is the only effective generator, admissible proper cyclic words have all one-runs of length at least four. The same boundary checker for the single shape 15 at width 11 and the full-family small-cycle replay are included as a control, outside the span-five hypothesis count. Those controls pass the headline bound: the width-eleven fiber fraction is at least 705/1122, and all exact cycles of lengths 6–18 also exceed 3023/5137.

## Replay
Run `node verification/replay.js`. It includes two different boundary counters (one uses a superset sum; the other constructs maximal coverage via a subset-OR transform and enumerates its submasks) and two globally constructive/direct counters for small cycles. No result here settles the full conjecture or improves the unrestricted constant.
