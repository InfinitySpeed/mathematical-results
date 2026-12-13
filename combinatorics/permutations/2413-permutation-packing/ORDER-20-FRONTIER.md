# Order 20 frontier after the order-19 exact result

The largest copy count in a 20-point permutation obtained by inserting one point in an order-19 maximizer is **691**, not 558 plus an assumed asymptotic increment. All 48 quarter-turn orbit representatives from `expected-19.json` were extended at each of the 20×20 position/rank pairs (19,200 marked extensions; duplicates allowed). An explicit 691-copy witness is:
```
6 7 9 11 13 19 20 5 18 4 17 3 16 1 2 8 10 12 14 15
```
Its score is also verified by literal four-subset counting. The available general conclusion is **691≤M(20)≤696**. Indeed a host with at least 697 copies has a one-point deletion with at least ceil(16·697/20)=558 copies by averaging. That deletion is a global order-19 maximizer (M(19)=558), so the host would belong to the already-checked extension set, whose maximum is 691. The lower witness need not come from an arbitrary other parent type, which is why this argument does not establish that 691 is the unrestricted maximum.

A separate direct exclusion run targeting 692 completed its threshold frontier at order 16, retaining 628,748 rotation representatives with at least 261 copies. The next level would require 628,748×17²=181,708,172 marked insertions, exceeding the pre-set 165,000,000 per-level cap, so the exact n=20 attempt was stopped. This partial search supplies no additional exclusion.
