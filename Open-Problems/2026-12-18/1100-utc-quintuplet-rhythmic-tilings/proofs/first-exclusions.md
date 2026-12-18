# No nontrivial quintuplet perfect tiling below order 25

For each integer 2≤n≤24, no partition of [5n] into five-term arithmetic progressions with pairwise distinct positive differences exists. Thus the minimum in [Grochowski–Grytczuk–Przybyło, §8, p. 21](https://arxiv.org/pdf/2612.27446v1#page=21) is at least 25. This does not determine the minimum. No finite upper bound is asserted here; the source gives eventual existence.

## A residue reduction for any prime progression length

Let p be prime and write n=(p−1)m+r, where 1≤r≤p−1. The sequence step is at most K=floor((pn−1)/(p−1))=pm+r. Exactly n of the integers in [K] are nonmultiples of p. A progression with p∤d uses one point of every residue modulo p; one with p|d uses all p points in a single residue. If the latter type occurs in exactly t rows, every residue must contain the same number t/p of those rows: its n points consist of n−t coming from nonmultiple-step rows and p times the number of multiple-step rows in this residue. Hence t is a multiple of p. In particular for n≤p(p−1) there are only m≤p−1 possible multiple steps, so all n nonmultiple steps are forced.

For p=5 and n≤20 only mode N (all nonmultiple steps) is possible. At n=21,22,23,24, the divisible steps available are exactly 5,10,15,20,25. Either mode N applies, or mode M uses each of those five steps once and uses one of them in each residue, plus any n−5 distinct nonmultiple steps. No other case is possible.

## Exact search and independent replay

We use 0-based positions 0 through 5n−1. For each allowed start and positive difference, row (a,d) covers the five progression positions and its difference label (and, for a multiple of 5 in mode M, its start-residue label). In mode N all positions and difference labels are primary exact-cover columns. In mode M all positions, the five chosen multiple steps and the five start-residue labels are primary; other difference labels are secondary, so each may be used at most once. The scopes are consequently exact. Reflection x↦5n−1−x permits retaining only starts a≤5n−1−4d−a for the mandatory largest step (largest chosen multiple in M); the reflected start preserves all scope constraints. Select a remaining primary column and try every compatible row, accepting only when all primaries are covered. A budget exit is never counted as exclusion.

Two independent implementations, [dancing links](../verification/bucket-dlx.cpp) and [mask search](../verification/independent-mask.cpp), validate the prefix through order 23. Order 24 is dealt with by the anchored certificates below. The latter does not mutate row/column lists: it forms a conflict mask per row and intersects the available row mask after each selection. Neither uses a SAT solver or probabilistic exclusion. Example large exact totals:

| n | Mode | DLX search nodes | Independent mask nodes |
|---:|:---|---:|---:|
| 21 | M | 4,844,389 | 4,396,282 |
| 22 | M | 24,140,671 | 23,655,071 |
| 23 | M | 125,093,345 | 123,892,489 |

Optional independently sound pruners based on Hall matchings between residue positions and on binary linear consistency also returned UNSAT for n=23 mode M at 123,726,816 and 122,242,322 nodes respectively. These are checks of the same scope, not new orders.

```sh
g++ -O3 -std=c++20 verification/bucket-dlx.cpp -o bucket
g++ -O3 -std=c++20 verification/independent-mask.cpp -o mask
./bucket 2 23 0 0 5000000
./bucket 21 21 1 0 10000000
./bucket 22 23 1 1 180000000
for n in $(seq 2 23); do ./mask "$n" 0 5000000; done
for n in 21 22 23; do ./mask "$n" 31 160000000; done
```

Expected status is UNSAT on each row. The exact lower bound is unaffected by any higher budget-limited search.

## Order 24: partition into ten exact branches

Mode N terminates with UNSAT in 438,323 dancing-links nodes and 440,608 independent-mask nodes (with reflection of the largest nonmultiple step). In mode M the step 25 has starts 0 through 19 in 0-based indices; reflection sends a to 19−a. Fixing its start to one of 0,…,9 therefore partitions the reflected search space. [All ten branches](../verification/order24-primary.txt) finish with UNSAT under the same exact traversal (511,198,609 search nodes in total). [The independent masks also close all ten branches](../verification/order24-independent.txt), in 505,372,986 search nodes. The monolithic 225-million-node pilot did **not** finish and supplies no part of the proof.

```sh
g++ -O3 -std=c++20 verification/anchor-dlx.cpp -o anchor-dlx
g++ -O3 -std=c++20 verification/anchor-mask.cpp -o anchor-mask
./anchor-mask 24 0 10000000
for a in $(seq 0 9); do ./anchor-dlx 24 24 1 1 150000000 "$a"; done
for a in $(seq 0 9); do ./anchor-mask 24 31 155000000 "$a"; done
```
