# Triplet rhythmic tilings: certificates through order 275

The certificates show perfect triplet tilings for every order 7–275, as well as orders 1 and 5, and exclude 2, 3, 4, and 6. This is a finite extension of the explicit range 7–19 mentioned in [Grochowski–Grytczuk–Przybyło, Problem 8.1](https://arxiv.org/html/2612.27446v1#S8). It does not show that the finite extension is the best available computational range elsewhere, or establish that 7 is the eventual threshold.

For n=5 and every n from 7 to 56 the smallest possible largest difference is exactly n+c(n mod 9), with c=(0,0,0,1,1,2,2,2,1) in residue order. The formula as an eventual result is due to the cited paper (Theorem 1.4); this run certifies a finite initial range only. It also confirms the known trivial optimum at n=1 separately. The two near-end searches at n=57,58 for the optimum hit their limits and are not exclusions.

## Proof of the finite statements

Every certificate line contains n pairs (a,d) in zero-based notation. Generate a,a+d,a+2d. The verifier checks the generated multiset is exactly 0,...,3n-1 and all d are positive and distinct. For an upper cutoff m, choosing n distinct differences from [m] requires m>=n. Every difference divisible by 3 contributes its three points to one residue. Any other difference contributes exactly one point to each residue. Therefore the number z of selected multiples of 3 is itself divisible by 3, as each residue must receive exactly z leftover points. The allowable range is max(0,n-(m-floor(m/3))) <= z <= min(n,floor(m/3)). The checker directly rules out all smaller m by this necessary condition, and certifies the matching tilings by pointwise replay.

For the empty small orders the unrestricted cutoff is floor((3n-1)/2). Independent exhaustive recursion branches on the least uncovered point, considering every progression through it whose difference and points are unused. This counts each unordered tiling exactly once. It reproduces the prescribed counts 18, 40, 66 at orders 9, 10, 11 respectively, as an external control. For optimum menus of order 7, only six of 15 residue-admissible menus work; for order 8, three of six work. For orders 12 and 13 all four admissible optimum menus work. Exact omitted differences and labelled, reflection-included multiplicities are in counts.json.

One negative construction test is analytic, not numerical. Stretch each point into t adjacent positions and insist that each new triple uses one position in each bucket of some single old triple, with all t positions of those buckets used by the same family. The within-bucket offsets x,y,z must satisfy x+z=2y. Their three lists are permutations of the same interval. Therefore summing (x-z)^2 = 2x^2+2z^2-4y^2 gives zero, and every new difference in that family repeats the old difference times t. This rules out the bucketwise construction for t>1, not more flexible expansions.

## Replay

Run python3 verify.py for all 322 witnesses (39,515 literal triples). Run node count.mjs for the independent exact small census (4,706,233 nodes). The separate C++17 search in cover.cpp uses point columns required, difference columns at most once (required when m=n), with a least-column pivot and optional bounded runs. Build with g++ -O3 -std=c++17 cover.cpp -o cover. Arguments: first order, last order, optimal-mode flag (0 unrestricted, 1 starts at residue bound), number of randomized attempts, node cap per attempt. A CAPPED line is not an impossibility certificate.

No claim of a universal construction, final threshold, or new asymptotic formula.
