# Hypothesis ledger

20 completed structural checks or scoped tests; 30 untested. Counts in the verifier are rooted, oriented placements, not isomorphism classes. Neither enumeration nor a positive fixture is used to infer an infinite theorem.

| Round | ID | Hypothesis and dependency | Verdict |
|--|--|--|--|
| 1 | 01 | Signed direction counts on a cycle basis suffice for exact closure. | Proved by linearity. |
| 1 | 02 | Strict noncontacts survive independent rounded directions. Depends on 01. | Proved, displacement error bounded by graph distance times direction error. |
| 1 | 03 | Every 4-cycle balances without a planarity-of-embedding assumption. | Proved by circle intersections; exact denominator-5 control 40/40. |
| 1 | 04 | Balanced bounded facial walks suffice even if 4-cycles do not span. Depends on 01. | Proved by the facial cycle space. |
| 1 | 05 | The denominator can be bounded in terms of clearance and number of directions. Depends on 02. | Proved with stereographic denominators. |
| 2 | 06 | Each fixed split prime supplies a dense set of unit directions. | Proved via Gaussian primes and irrational rotation. |
| 2 | 07 | One power of that prime serves all directions simultaneously. Depends on 06. | Proved by maximum absolute exponent. |
| 2 | 08 | Every unit direction on a prime-power grid belongs to one Gaussian rotation orbit modulo quarter-turns. | Proved for split primes. |
| 2 | 09 | All inert and ramified prime factors can be canceled from edge denominators. | Proved via Gaussian valuations. |
| 2 | 10 | Both extreme coefficients of a nonzero cycle relation have split-prime divisibility. Depends on 08. | Proved by reducing the cleared equation at both Gaussian primes. |
| 3 | 11 | A split prime > (L/2)^2 forces balance on all basis walks of length ≤L. Depends on 10. | Proved by the two extreme norms. |
| 3 | 12 | For p=5 every six-step nonbalanced relation has two adjacent exponents and the same direction multiset up to rotation. Depends on 10. | Proved, sharp extreme costs and valuations. |
| 3 | 13 | That six-step p=5 relation admits a legal penny circular order. Depends on 12. | Refuted by the neighbor constraints on its two z copies. |
| 3 | 14 | A 5-power grid already admits an unbalanced 8-cycle. | Verified witness; 960 of 4048 at D=5. |
| 3 | 15 | A single split prime suffices for arbitrary rational hexagon drawings, up to arbitrary approximation. Depends on 11–14. | Refuted after finding the D=65 witness (round 4). |
| 4 | 16 | Mixing split primes 5 and 13 yields a nonbalanced legal hexagon. | Verified, 576 of 7488 on D=65 using two counts. |
| 4 | 17 | An unbalanced rational hexagon can have a smaller denominator than 65. Depends on 09, 11, 13, 16. | Refuted by prime factorization and matching witness. |
| 4 | 18 | Mixing 5 and 17 also yields a nonbalanced legal hexagon. | Verified, 384 of 7656 on D=85. |
| 4 | 19 | A sequence of single-prime grids with varying primes can converge to the D=65 unbalanced hexagon. Depends on 11, 13, 16. | Refuted by closedness of the pairing condition. |
| 4 | 20 | Single-prime realizability at one sufficiently large split prime is equivalent to realizability at every split prime. Depends on 01, 06, 11. | Proved for a fixed graph, using a basis-length threshold. |

## Deferred tests, no verdict

21 uniform singly exponential tree grid size; 22 clearance lower bound for all contact trees; 23 clearance lower bound for subcubic trees; 24 polynomial grid for caterpillars with a prescribed embedding; 25 polynomial grid for arbitrary penny lobsters; 26 biconnected bipartite graph forcing unbalanced hexagons; 27 cubic graph forcing unbalanced octagons; 28 explicit finite bounds on obstruction radius; 29 density on rational grids for arbitrary existing penny hexagons; 30 same for even penny cacti; 31 dense rational directions with one prescribed rational distance between two nonadjacent points; 32 completeness of ribbon states for annular families; 33 tractable recognition of balanced penny realizability; 34 hardness of five-power recognition; 35 characterize all admissible denominator primes for each graph; 36 classify eight-step relations for p=5; 37 classify eight-step relations for p=13; 38 smallest unbalanced cycle for each split prime; 39 exact optimum first mixed-prime denominator at length eight; 40 sharp test when only odd face walks remain; 41 smallest degree-four obstruction to balanced lifts; 42 compare area of balanced versus general bipartite realizations; 43 effective exponent using a Diophantine approximation bound; 44 enumerate denominators for rational hexagon realizability with fixed angles; 45 characterize independently rotatable families with disconnected input; 46 classify mixed-prime supports of all minimal unbalanced hexagons; 47 analogous Gaussian relationship for weighted contacts with rational lengths; 48 sphere analog for small caps; 49 torus analog distinguishing essential winding; 50 general bipartite rational realizability.
