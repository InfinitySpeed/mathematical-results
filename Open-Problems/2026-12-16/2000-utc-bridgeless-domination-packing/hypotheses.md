# Hypothesis ledger, 20:00 UTC

## Iteration 1: look for a ring counterexample
01. Subdivide a second edge of the Huh–Kim B seed and join the two ports into a ring: all 13 subdivisions checked through eight copies; no violation.
02. Delete a Hamiltonian cycle edge from cubic Hamilton-closing graphs: exhaustively enumerated cycle matchings at n=4,6,8,10,12 with a distinguished cycle edge; no violation at length 12.
03. Delete a distinguished chord instead: same exhaustive labelled cycle matching pass for a chord incident to the distinguished first vertex where one exists; no violation at length 12.
04. A cheaper local dominating set always accompanies a low packing bound: false; the order-12 sharp block has a global cost of four per copy.
05. Universal heavy/light inequality d <= P_00 + P_22: false, three order-12 Hamiltonian profile groups already fail.
06. Homogeneous length-12 equality between domination and twice packing: verified candidate; exact all-length proof in iteration 4.

## Iteration 2: separate the two patterns
07. Bridge-free catalogue through order 12 obeys heavy/light or two-sided interior condition: checked and passes.
08. Same through 14: passes.
09. Same through 16: passes.
10. Same through 18: false for three ordered choices before swapping ports, all deleting edge (8,9).
11. Exceptional order-18 blocks produce violating homogeneous rings: no, their ring values through length 13 all equal (5k,3k).
12. Ask one side to be far and leave the other genuinely free, rather than at least one away: succeeds on all three exceptions.
13. With the relaxed condition there is an obstruction by order 20: false on the complete bridgeless catalogue.
14. Standalone bridgeless cubic conjecture has an order <=20 counterexample: false on the complete catalogue.
15. Standalone bridgeless equality only on the historical three graphs: false in this range; order 14 and 20 equality graphs also occur. No claim of priority for the catalogue observation.

## Iteration 3: proof by boundary parity
16. Two-edge distance shortcuts spoil the descriptions: false for distinct singly used ports.
17. B chains transmit either missing-distance direction: proved and checked by max-plus controls.
18. Even sequences can service either single far end at no deficit: proved and checked.
19. Odd sequences can service two far ends at deficit at most one: proved and checked.
20. Odd sequences with no far demand can gain one unit: proved and checked.
21. Arbitrary rings follow from the same boundary language: proved, all 65,534 nonempty words through length 15 replayed.
22. Arbitrary branching can be charged by orienting even chains and fully selecting the ends of odd chains: proved.
23. Petersen minus a vertex meets exact three-port requirements: checked with shortest paths and literal subsets.
24. Junctions with remote packings add two units per remote packing vertex: proved.
25. Multiedges and loops in the skeleton require topology corrections: false under the distinct-port and simple-result assumptions.

## Iteration 4: independent replay and sharpness
26. Packing profile of the order-12 sharp example can exceed two: independently false.
27. Cheap states force enough extra dominating vertices across seams: exact state certificate proved.
28. Sharp ratio 2 persists for every ring length: proved and independently propagated through length 60.
29. A distinct implementation using literal disjoint closed neighborhoods and a separate covering decision reproduces the order-20 census: verified.
30. An odd chain count always costs gamma relative to twice rho in a branched assembly: false; it contributes a positive unit in the proved lower bound for 2P-D.

## Not tested or no verdict
31. Catalogue at order 22; 32. catalogue at order 24; 33. A/B conjecture for all edge-deleted cubic graphs; 34. removal of +1 for all rings with at least two blocks; 35. classification of sharp all-order rings; 36. sharpness of the odd-chain gain for arbitrary skeleton; 37. two-edge insertion into arbitrary host domination sets; 38. four-port domination budgets unrelated to port count; 39. four-port packing metric with some distances two; 40. five-port local transitions; 41. permit shared ports; 42. permit adjacent ports at junctions; 43. characterize minimum counterexample decomposition; 44. force a low-order block in every large counterexample; 45. eliminate cubic graphs with no 2-edge cut; 46. resolve revised cubic 17/8 inequality; 47. resolve revised subcubic 13/6 inequality; 48. identify all bridgeless equality cases; 49. derive a universal ratio better than 330/119 for arbitrary cubic graphs; 50. settle Huh–Kim Conjecture 5.1(1).

Counts: 30 substantive checks or proofs; 20 untested or no verdict. Catalogue edges and transition replays are verification counts, not counts of hypotheses.
