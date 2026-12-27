# Four-color hat guessing on K_(3,n): six suffice

An explicit strategy proves **HG(K_(3,n))=4 for every n>=6**, improving the identified published sufficient right size 27. The previous impossibility for K_(3,3) leaves the unrestricted threshold in **{4,5,6}**. The right players use six two-bit formulas; the left players' choices use only right hats. [Full hand proof and exact certificates](PROOF.md).

Further results:
- The threshold is **exactly six when the right maps may be arbitrary F2-affine maps of all six input bits**, with arbitrary left guesses. A 1,041-blocker certificate excludes five maps, using the ten exact orbits of rank-two maps under permutations and invertible bit changes within the three left coordinates.
- In contrast, if the right maps are required affine over F4, **no right size works**, even with arbitrary left guesses. One explicit six-point blocker suffices. This is stronger than the previously known prohibition of affine guesses on both sides.
- The threshold is also exactly six if right guesses are arbitrary nonlinear functions of (A,B) or (B,C) for a fixed choice of the middle left hat B. This is a different restriction from F2-affinity. In the 27 balanced binary product map family across arbitrary coordinate pairs there are exactly **126 winning sextuples**.
- A minimal mismatch blocker in Q^m has size at most 2^m, a sharp rank bound. In [4]^3 the exact global counts at sizes 4,5,6,7,8 are 576; 93,312; 4,166,208; 10,188,288; and 2,898,936, respectively.

Neither optimality result restricts an arbitrary nonlinear right family reading any/all left coordinates. In particular this does **not** show HG(K_(3,4))=3 or HG(K_(3,5))=3.

## Five adaptive stages and verification scope

1. Reconstruct the blocking formulation and distinguish the fields. Test all 21 projective F4 directions on the explicit universal obstruction; the hand proof also handles affine offsets and non-surjective forms.
2. Allow affine maps on the binary bits, optimize the winning configuration, and reduce the construction to six players. The archive verifies it on all 262,144 joint hat assignments in addition to the hand proof. A bounded unrestricted five-right-player mutation search (12 restarts of 70,000 proposed edits, seed 42, best residual 178 of 1,024 right words) did not find a witness and proves nothing about the unrestricted lower bound. The optional heuristic source can be built separately and run with arguments 42 70000 12.
3. Prove the exact two-edge support threshold. Evaluate 35² ordered frame pairs, 35⁴ ordered four-frame configurations, and 3,060 equality-partition multisets, with the last also checked by direct enumeration of 256 words for each multiset.
4. Exhaust the finite affine/product subproblems: 764 blockers exclude at most five of 150 bit-product/unary maps, independently checked using all 551,300 triples and 11,175 pairs. For the 27 balanced product model, check every 80,730 five-subset and 296,010 six-subset against the 850 explicit blockers and the exact winner tests. For full right F2 affinity, use the larger 1,041-blocker certificate and check all ten symmetry representatives (20,185,444 exact set-cover search nodes in the certificate replay). No restriction is imposed on the left strategy in these exclusions.
5. Sharp rank argument and exact minimal-blocker census: 2,352,038 search states, 1,874,619 minimal blockers containing zero; convert to global statistics by translation double counting.

See the [dated primary literature review](STATE-OF-THE-ART.md) and [ledger](hypotheses.csv). The experiments/certificates are exact where labeled. The unrestricted five-player mutation search was only exploratory, and the unrestricted threshold remains open here.

## Reproduce

```sh
node verify.js
g++ -std=c++20 -O3 support-model.cpp -o support-model && ./support-model
g++ -std=c++20 -O3 product-cover.cpp -o product-cover && ./product-cover < product-150.txt
g++ -std=c++20 -O3 product-mitm.cpp -o product-mitm && ./product-mitm < product-150.txt
g++ -std=c++20 -O3 linear-cover.cpp -o linear-cover && ./linear-cover < linear-651.txt
g++ -std=c++20 -O3 blocker-census.cpp -o blocker-census && ./blocker-census
```

All witness integers use bit x for x=a+4b+16c. The exact verifiers use no third-party solver, external package, or floating point. The files are an auditable research result, not a peer-reviewed paper or priority certification.
