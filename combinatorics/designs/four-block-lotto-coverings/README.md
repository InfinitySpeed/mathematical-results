# Four exact lotto design numbers and the four-block threshold
Independently proved the exact number by two complete nonisomorphism-unreduced integer-count exhaustions, without assuming the known design is optimal. Original compiler's table https://lottodesigns.altervista.org/FilesHTML/Table=v,10,05,08.html reports upper 5 from a known design rebuilt by LDDr (16 May 2018), and separate lower ≥4. Direct five-block witness https://lottodesigns.altervista.org/FilesTXT/V18/18,10,05,08%20combs.txt. An older Polish forum https://forum.multipasko.pl/5156?dir=&page=16&sort= already uses equality notation in prose about the same construction (“który to system ma też min. gwarancję 1x 5 przy 8z18 jako C(18,10,5,8)=5”), not a lower-bound proof found. The result is a reproducible optimality proof relative to the table gap; absolute novelty/priority not established. The general lotto design problem is not solved.
Definitions: C(v,k,t,m) is the smallest number of k-subsets of a v-element set needed so that every m-subset meets at least one block in ≥t points. If ≤4 blocks work, pad them to four labeled blocks by repeating any block. Each point has a unique four-bit membership mask. No positivity/distinctness assumption has been imposed on these masks or blocks.
Lower: enumerate integer multiplicities for initial 3 blocks; choose all counts with at least two memberships (types 7,3,5,6), derive singleton and zero counts from the three block sizes (=10) and the universe (=18). Split every type i into T[i] and T[i+8] according to its membership in fourth block; exactly 10 points enter block 4. Every ordered four-block family maps to one generated vector; each vector is realized by labeling disjoint point groups of the listed sizes, including repeated blocks if their presence bits agree everywhere. A draw can be uncovered exactly when one can choose 8 points, using at most T[i] from each mask and at most 4 memberships in each block. Recursively try all permitted choices per type. If T[0]≥8, choose only type-0 points, no solver needed. The exhaustive split algorithm finds a bad draw for each of the 254,124 profiles with T[0]<8, distributed over T[0]=0..7 as 133551,72869,32253,11380,3210,723,124,14. A separately implemented enumeration chooses all 11 nonsingleton/nonempty counts first and derives all 4 singleton counts and the empty count, checks limits and searches for bad draws in a reversed-membership-degree order; independently same 254,124 and zero covers (3,545,154 visited partial nodes).
Upper: the original published witness directly checked over all 43,758 eight-sets by Python combinations and set intersections:
01 02 03 04 05 06 07 08 09 10
07 08 09 10 11 12 13 14 15 16
01 02 03 04 05 12 13 14 15 16
01 02 03 04 05 06 07 08 17 18
09 10 11 12 13 14 15 16 17 18
The accompanying verifier-loto.js replays the lower bound in Node.js without libraries.

## Generalization and second exact line
C(20,11,5,8)=5. To the public 18-point construction above, add point 19 to blocks 1–3 and point 20 to blocks 4–5. This covers all 125,970 eight-sets, checked directly using Python itertools.combinations and set intersections. The same lower proof extends as follows. If any four k-blocks cover, where v<2k and v≥8, then because 4k>2v a point belongs to ≥3 blocks. Choose it and a different point from the (possible) fourth block. Deleting these points hits all four blocks, so their restrictions have size at most k−1. Pad them to size k−1 on the remaining v−2 points, preserving coverage. Thus any cover at v=2k−2 for k≥10 would yield a 4-cover at (18,10). Initial larger v is handled by restriction and padding. Hence C(v,k,5,8)≥5 for ALL k≥10 and v≥2k−2. Repeating the exact algorithm above with v=23,k=13 yields 1,579,649 checked profiles with T[0]<8, 0 covers; second enumeration independently gave the same count from 28,443,501 partial nodes. Therefore C(v,k,5,8)≥5 for ALL k≥13,v≥2k−3 by the same two-point reduction. Hist at 23,13: 762690,443691,224011,97285,36327,11705,3217,723.

## Asymptotic classification of the four-block threshold
Let V_4(k) be the largest v with C(v,k,5,8)≤4, k sufficiently large. Then floor((5k+3)/3) ≤ V_4(k) ≤ (5/3)k+28, in particular V_4(k)/k→5/3. Lower construction: d=ceil((k−3)/3), take 4 blocks with point counts at masks 3,5,6,9,14 (bit indexing B1=1) equal to d,d,k−3d,k−2d,2d; other counts zero. Each block size k, total 2k−d. For any uncovered draw with counts a,b,c,f,e from these five masks, B1+B2 incidence ≤8 forces a=0, and B1+B3 forces b=0, because both block unions contain all five types. Next B2+B4 forces e=0 on the remaining three types, so only c=f=4 is possible. But type 6 has ≤3 points. This proves sufficient lower. For upper, a zero-mask has ≤7 points and any two disjoint masks cannot both have ≥4 points (take four of each to leave all blocks at ≤4). The nonzero masks of multiplicity ≥4 form an intersecting family. That family has a nonnegative vector of fractional covering weights with sum ≤5/3: if a singleton exists, weight that coordinate 1; if all patterns have size≥3 weight every coordinate 1/3; if pair patterns form a star, weight center 2/3 and other coordinates 1/3; if pair patterns form a triangle, weight all three triangle coordinates 1/2. Every high-count pattern receives total weight ≥1; remaining patterns give bounded deficits. In the singleton case, ≤7 zero-type points plus ≤3 in each of 7 nonzero masks omitting the singleton give +28. All-size>=3 case gives +21 (weighted deficits over zero/singletons/pairs); star +17; triangle +19. Total weighted point incidences ≤(5/3)k, yielding bound. This is a genuine general statement for FOUR blocks, not unrestricted family-size optimum. No claim all these statements are first; targeted prior-baseline search not a comprehensive literature priority guarantee.

Finite four-block at (21,12,5,8): masks 3:3, 5:3, 6:3, 9:6, 14:6, all other masks zero; the general construction above verifies it. For the finite two-point lift, the successful mask pairs (a,31 xor a) have a∈{7,9,10,11,12,13,14}; all other 9 fail. No four-point extension with equal +2 increments to all five blocks works from this particular 18-point witness. This is a fixed-witness statement, not C(22,12,5,8) nonexistence.

## Four confirmed exact catalogue entries
The (20,11) source is https://lottodesigns.altervista.org/FilesHTML/Table=v,11,05,08.html; upper 5 by Claudio Tosi, 8 June 2018, lower ≥4. Our witness is a separate 2-point extension of the earlier (18,10) published construction. The same catalogue records upper 5, lower ≥4 for (22,12) (Nino Aspesi, 21 May 2018), and upper 5, lower ≥3 for (23,13) (known design rebuilt LDDr, 16 May 2018). For (22,12) the new lower applies from v≥2k−2, and for (23,13) from the exact secondary base; therefore equality 5 holds for both too. Their public five-block artifacts https://lottodesigns.altervista.org/FilesTXT/V22/22,12,05,08%20combs.txt and https://lottodesigns.altervista.org/FilesTXT/V23/23,13,05,08%20combs.txt passed direct enumeration of all 319,770 and 490,314 draws, respectively. Prior table suboptimality of lower values is not proof of global novelty.
```text
(22, 12) 01 02 03 05 06 08 10 12 14 16 21 22
01 03 04 09 10 11 14 15 16 17 19 22
01 03 07 09 10 13 14 15 16 18 19 20
02 03 05 06 08 09 12 15 18 19 21 22
02 04 05 06 07 08 11 12 13 17 20 21

(23, 13) 01 02 03 04 05 06 07 08 09 10 11 12 13
03 04 07 14 15 16 17 18 19 20 21 22 23
05 06 07 14 15 16 17 18 19 20 21 22 23
08 09 10 14 15 16 17 18 19 20 21 22 23
11 12 13 14 15 16 17 18 19 20 21 22 23

(22, 12) all passed 319770
(23, 13) all passed 490314

```


## Replay

Run `node verifier-loto.js`, `node verifier-loto.js 23 13`, and `python3 verifier-temoins-loto.py` in this directory to check the two lower-bound endpoints and all four upper witnesses.
