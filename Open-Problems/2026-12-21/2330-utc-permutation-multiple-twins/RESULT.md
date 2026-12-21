# Three exact first thresholds for multiple permutation twins
Let T(r,k) be the least n such that every permutation of n positions contains r position-disjoint subsequences of length k having the same relative order. Then
`T(2,3)=8; T(2,4)=12; T(3,3)=13.`
In addition, explicit certified witnesses give `T(2,5)≥15; T(3,4)≥18; T(4,3)≥17`, with no claim of optimality. None of these finite statements changes the asymptotic conjecture of [Dudek–Grytczuk–Ruciński](https://arxiv.org/abs/2107.06974v5).

## Census and proof
At each size group k-subsets of positions by the relative order of their values. Within a group, finding the requested twins is exactly finding r pairwise disjoint masks. Start all permutations at size r*k. If a permutation avoids the property, deleting its largest entry yields another avoider, because any prior witness survives the insertion. Hence only insertions into already audited avoiders are necessary. The replay starts independently with smallest-value insertion and uses a different pattern key and different matching recursion: the first available vertex is either unused or belongs to one enumerated compatible hyperedge; remove it or all the edge vertices and recurse. Both enumerate the same counts, without symmetry pruning. Each search completes at the first zero. Monotonicity then covers every larger order.

| r,k | orders | visited by stage | avoiding by stage |
|---|---|---|---|
|2,3|6–8|720, 1,512, 880|216, 110, 0|
|2,4|8–12|40,320, 173,592, 205,380, 66,660, 3,984|19,288, 20,538, 6,060, 332, 0|
|3,3|9–13|362,880, 813,200, 611,050, 223,200, 20,618|81,320, 55,550, 18,600, 1,586, 0|

Last avoiders number 17, 45, 218 orbits respectively under reversal, value complement and inversion. For (3,3,12) the orbit sizes are 2 (three), 4 (35), and 8 (180). A third implementation based on literal pattern order and memoized set recursion checked all representative witnesses. The tables count labelled permutations, not symmetry orbits.

## Explicit positive-length lower witnesses
The following use values 0,...,n−1. For the three exact thresholds, witnesses of length T−1 can be taken as
- (2,3): 0 4 3 2 5 6 1;
- (2,4): 0 4 10 5 6 7 8 3 2 1 9;
- (3,3): 0 1 7 8 9 10 6 5 4 3 2 11.

For the additional lower bounds, independently verified witnesses are
- (2,5): 1 10 11 12 9 8 3 7 2 0 4 5 13 6;
- (3,4): 1 11 12 13 15 16 0 9 8 7 6 5 2 3 4 14 10;
- (4,3): 0 7 12 8 9 10 11 6 5 4 3 2 1 15 13 14.

The latter were obtained by restricted random insertion extensions with a bounded beam; failure to extend does not rule out any larger unrestricted example.
