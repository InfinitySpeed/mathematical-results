# Exact total domination on every width-six torus

For n≥3 the total domination number of C6 square Cn is
```
gamma_t = (8n + e[n mod 10])/5,
e = [0,2,4,1,8,0,2,4,6,3].
```
In particular it is ceil(8n/5), **except** at n≡4 or 8 (mod 10), where it is one larger. This resolves the unrestricted width-six slice of the exact-size question, not all toroidal dimensions. See [the dated literature gate](README.md) for prior exact widths 3–5 and the earlier efficient-domination classification. In the width-six case the asymptotic fraction is 4/15 of vertices, not the degree-count lower bound of 1/4.

## Lower bound and two exact obstructions

Encode each column by a six-bit mask. States (a,b) record two consecutive masks. An edge (a,b)→(b,c) exists exactly when a OR c OR rotateLeft(b) OR rotateRight(b) = 63. It costs popcount(b). The constraint means every vertex in the central column has a selected neighbor, without treating selection itself as domination. For n≥3 the minimum weight of a closed walk of length n is exactly the required number, including the wrap in both dimensions.

Normalize an edge cost to 5 popcount(b)−8. The verifier constructs a potential T by integer relaxation, starting all states at zero; after six sweeps including the stable sweep it checks every inequality. Thus the reduced edge slack 5 popcount(b)−8+T(a,b)−T(b,c) is nonnegative. It telescopes around a closed walk, proving 5 gamma_t≥8n. The only possible failures of the stronger claimed lower bound are slack 1 at n≡8 mod 10 or slack 3 at n≡4 mod 10. For total slack e in {1,3}, every admissible walk contains a positive edge (u,v) of weight d≤e. Root the walk at this edge and start a finite set recurrence at (v,d). A step extends every reachable state and its accumulated slack, dropping values >e, and acceptance is reaching (u,e). The deterministic recurrence on finite subsets terminates once a subset repeats (an empty set is an absorbing subset, not a skipped finite case). The verifier proves:
- Slack 1: of 4,278 eligible first edges, six have any accepted length. For all six, the accepting lengths are precisely 3 mod 10.
- Slack 3: of 14,502 eligible first edges, twelve have any accepted length. For all twelve, the accepting lengths are precisely 9 mod 10.
These are complete transient-plus-periodic languages, not a finite-length fit. The reversed graph, independently constructed with literal neighbor tests and retaining reversed reduced weights, yields identical acceptance languages and counts.

## Attainment for every length

The verifier prints the 12 base certificates in its source (lengths 3–14). Each has the required slack and a shared initial state with a 10-step zero-slack closed walk. Concatenating at the common two-mask state preserves the constraints and adds 16 selected vertices per extra ten columns. Base lengths 3–12 cover all residue classes for n≥3; 13–14 are extra overlap controls. Every displayed and concatenated witness is also checked with an independent vertex-by-vertex toroidal test. The complete [standalone checker](verification/check.cjs) uses no libraries or special solver. No novelty is asserted for the standard transfer representation itself.