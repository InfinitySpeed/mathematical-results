# Hypothesis ledger

Four adaptive rounds, 24 materially different checks, 26 not tested. Computational counts below are instances, not extra structural hypotheses.

## Round 1 — Improve the defect budget

1. Every edge has a singleton endpoint: proved by the literal middle-edge witness.
2. A double singleton edge contributes one additional unit: exact identity.
3. Full-degree singleton deficit can pay for a marked site: proved.
4. Only vertices on d−1 boundary faces can exceed the nominal singleton count: proved.
5. The same count gives an anisotropic rather than only common-side budget: proved.
6. Replacing the whole-boundary exclusion by accounting only for admissible centres preserves the obstruction: proved in round 2.

## Round 2 — Shrink the transferred obstruction

7. Clean axial neighbours suffice to rule out two singleton neighbours on one axis: proved.
8. The repeated-colour transfer for one direction uses only a one-signed-side sample of each other axis: proved.
9. Two fixed axes suffice for the final incompatible transfers: proved.
10. A two-axis plane plus single off-plane shifts contains the dependencies: proved and reconstructed in 98 dimensions.
11. In-plane double edges have smaller shadow than out-of-plane ones: exact, 10,094 edge directions replayed.
12. The elementary quadratic bound follows from the count without an asymptotic error term: proved; 490 exact BigInt checks.
13. Anisotropic safe-centre criterion needs only two chosen axes with larger margins: proved.

## Round 3 — Test short-box counterconstruction via arithmetic palettes

14. Opposite or equal weights on two long axes invalidate the ordinary class: proved; literal paths.
15. A long and short axis cannot share an ordinary class: proved; literal paths.
16. Two length-two axes can share an ordinary class: proved; literal paths.
17. Three length-two axes cannot share one ordinary class: proved; literal paths.
18. A length-three axis can use a nonzero involution: proved; literal paths.
19. A length-four axis cannot use a nonzero involution: proved; literal paths.
20. The involution cannot be shared even by two length-two axes: proved; literal paths.
21. Least cyclic modulus has the stated parity formula: proved, 35,802 assignments on 39 profiles for checks 14–21.

## Round 4 — Replace cyclic arithmetic by arbitrary finite abelian groups

22. Sign-pair / singleton occupancy still characterizes valid additive rules: proved and compared against full proper/path verifier.
23. Giving singleton classes first to length-three axes minimizes needed ordinary classes: proved and verified over 75,363 assignments and 234 group–box profiles for checks 22–23.
24. Length-three equal boxes have exact minimum ambient group order among additive constructions: proved by Sylow-size bound and characteristic-two construction.

## Deferred (25–50)

No tests were run for: 25 arbitrary nonlinear small-box colourings; 26 exact N_4; 27 exact N_5; 28 exact N_6; 29 uniform bound independent of d; 30 linear bound with absolute constant; 31 superconstant lower bound; 32 monotonicity of N_d; 33 dimension-doubling relations; 34 two-scale box folding; 35 transfer across cut facets; 36 local recolouring of boundary bad sites; 37 weighted translate pressure; 38 averaging orientation defect inside adaptive axis samples; 39 tensorization of defect covers; 40 LP dual sharpening; 41 random boundary smoothing; 42 no-defect radius-one criterion for arbitrary axis choices; 43 sharp smallest certificate stencil; 44 impossibility of dense extremal boundary patterns; 45 refined torus thresholds; 46 nonadditive Cayley labellings; 47 finite nonabelian palette rules; 48 minimum number of actually used additive colours (rather than ambient palette size); 49 exact star colouring of general mixed length-three boxes; 50 forbidden bichromatic paths longer than four.
