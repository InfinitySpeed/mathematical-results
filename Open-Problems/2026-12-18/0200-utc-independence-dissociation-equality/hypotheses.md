# Adaptive ledger

Three completed passes investigated eight structural statements; 42 of the requested target of 50 were not tested.

## Pass 1: reduce to joining data
1. Every pentagon consumes exactly two vertices of R and all R is on the pentagons: proved from the cited theorem and vertex counts.
2. All matching endpoints on pentagons outside the internal pentagon edges are the w vertices; they are paired directly or with an outside vertex: proved.
3. The known necessary minimum-order structure alone forces equality: refuted by a literal 18-vertex example with (alpha,diss)=(9,14), compared with the equality example (8,14).

## Pass 2: control the independence number
4. Independent sets of the conflict graph extend through the entire induced matching: proved.
5. The conflict graph is assembled over the original piece tree with one shared mark per adjacent pair of bags: proved from bridge structure.
6. Only directly paired pieces require four colors in a bag: proved and checked on 27 exact local palette sizes.
7. For m direct pairs, alpha is at least 7t+1+ceil((t-m)/3): proved by gluing colorings while restricting the fourth color. A larger random search was stopped and did not contribute evidence.

## Pass 3: characterize equality
8. Every allowed bipartite block tree with the stated endpoint capacities attains equality, and all equality graphs occur this way: proved. The two 18-vertex controls were checked by iterating 524,288 vertex subsets in total, directly for both alpha and diss; they do not substitute for the all-order proof.

No claim about equality above minimum order or the separate planar cubic equality question.
