# Exact finite minimum-size certificates

The order on (side, piece count) is lexicographic. F means no individual piece has a hole; G allows holes. A multiset of pieces is counted up to the free-polyomino equivalence, but distinct partitions of the tray are not identified by dihedral symmetries.

## Results

- All 50 targets T=2 mod 4 in [2,198] and all 25 targets T=4 mod 8 in [4,196] have exact (side, pieces) in both variants. These are separate target ranges, not a census of targets divisible by eight.
- The certified additional odd rows for T≥103 comprise 43 G targets; 29 of those targets also have certified F minima. Examples: unrestricted T=103 has (8,13), T=113 has (8,13), and T=131 has (7,10); hole-free T=105 and T=117 both have (8,13). These are not a claim about *every* odd T≥103.
- In the even tables the no-hole restriction changes the optimum for exactly three targets: T=154 from (6,8) to (7,9), T=166 from (6,9) to (6,10), and T=174 from (6,9) to (6,15). T=170 requires (7,9) in both. The certificate file gives each mask and native result; the readable table gives each optimum.
- Full coverage outside these lists is open. In particular no final lower bound is inferred from the bounded side-9 search; the universal construction concerns existence and an upper bound, not a global lexicographic optimum.

## Why the negative certificates exhaust the relevant partitions

Let the order-eight dihedral group D act on tilings of a fixed inventory. If T is odd, at least one orbit is a singleton, reproducing Sopha's reduction. If T=2 mod 4, not every orbit can have size divisible by four; thus one point is fixed by an index-two subgroup. The only three such subgroups are C4 (quarter-rotations), Vaxis (half-turn and axis reflections) and Vdiag (half-turn and diagonal reflections). If T=4 mod 8 some orbit has size less than eight, hence its stabilizer contains an involution. Up to conjugation by D these are R (half-turn), A (axis reflection) and X (diagonal reflection). Conjugating a partition keeps its inventory, so one representative for each class suffices. Target divisibility by 8 provides no such universal nontrivial stabilizer.

For an invariant partition, mark exactly the edges between adjacent cells belonging to the same piece. This is a union of subgroup edge-orbits, and its connected components recover the pieces. Conversely any orbit-union has an invariant partition into components, even if redundant selected-edge subsets can represent that partition. Enumerating all orbit subsets, taking components, then canonicalizing rotations/reflections and sorting the multiset therefore loses no required inventory. For completeness, if F(H) denotes the number of tilings fixed by subgroup H, inclusion-exclusion reduces to
T = sum over the five order-two H of F(H) − 2 F(Vaxis) − 2 F(Vdiag) (mod 8).
For a point with nontrivial stabilizer, the integer contribution is 1: a cyclic stabilizer has one involution; a Klein-four stabilizer has three and incurs one subtraction of two; D has five and incurs both. Free orbits have size eight. The exact native search does not need this identity.

For any inventory, count exact covers independently of its original piece placement: at an uncovered cell, branch on which admissible placement covers it. In the alternate recursion, branch instead on all mutually disjoint placements of all copies of a selected type before continuing. Identical copies are never labelled. Monominoes after other types are uniquely forced. In a separate optimization, a type occurring once can anchor an entire tiling; board symmetry identifies equal residual counts for placements in its orbit and we multiply by the actual orbit size. The count cap is above every claimed target, so reaching it excludes that inventory for the target; a search-node budget hit is different, is logged as U, and never excludes an inventory.

Verification: even search used no unresolved budget hits in its needed classes and side ranges. Full sides 1–6 suffice for 2 mod 4 except 154 (hole-free only) and 170; complete side 7 through 11 pieces handles those. Full sides 1–5 suffice for 4 mod 8. The alternate branching mode reproduced the side-5 and side-6 inventory/result totals. Odd sides 1–7 were fully searched below the tiling-count cap 402. At side 8 the tiling-count cap was 302, and 14 of 6,013 inventories hit the node budget; every one had ≥16 pieces. Therefore the only claimed side-8 minima have <16 pieces and T<302, and none of the 14 can improve them. Side-9 Sopha controls are only positive witness replays, not minima certified here. The results are computer-assisted (exhaustive enumeration plus independent witness counts), not a formal proof-assistant development.

## Reproduce

On a system with g++ and Python 3, from this directory:

```sh
g++ -O3 -std=c++20 native.cpp -o native
python3 verify_witnesses.py
python3 replay_census.py
```

The latter is an intentionally bounded, no-dependency CPU search repeated from scratch; depending on CPU it may take a few minutes. The witness verifier independently derives pieces from each mask and uses its own exact-cover branching plus independent structural checks for the square-cavity cube law, cross and ring. The compact census receipt omits individual improvement logs and progress messages; the full replay regenerates them. G and F rows and baseline controls are specified in `certificates.json`.
