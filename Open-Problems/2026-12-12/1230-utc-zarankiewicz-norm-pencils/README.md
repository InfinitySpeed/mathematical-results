# Finite K(3,3) Zarankiewicz values: quadratic-pencil ceiling and robust norm-graph witnesses

Scope: the finite balanced problem at n=q²(q−1), especially n=100 at q=5. See [dated public baseline](STATE-OF-THE-ART.md). The general asymptotic leading term is already known; no new unconditional bound or priority claim is made here. At n=100 the cited 2,400-edge norm construction remains the comparison.

## 1. Exact maximum within the anisotropic quadratic-pencil family

Let q be odd. In both parts take (x,a) in F_q² × F_q*, with the right vertex denoted (y,b). Put an edge where

```
ab = F(x,y) := Q_L(x) + x^T M y + Q_R(y) + u^T x + v^T y + c.
```

Assume both binary homogeneous quadratic forms are anisotropic (no nonzero zero) and M is invertible. Every three distinct left vertices have at most two common right neighbors. If their x's repeat with different a's, no common neighbor exists. Otherwise subtract the first equation from the other two. The resulting affine linear constraints on (y,b) have independent normals unless (x_i,a_i) are collinear, since M is invertible. In the independent case, the solution is empty or a line. If its direction projects nontrivially to y, the first equation restricts to a quadratic with nonzero leading coefficient by anisotropy of Q_R, so at most two solutions. If the projection is zero, the equation is linear with nonzero coefficient in b. In the dependent case the distinct points have a nonconstant x projection along the same affine line. Their right-hand constants must be affine in the collinearity parameter, but Q_L gives a degree-two polynomial with nonzero quadratic term. Three distinct parameters make this impossible.

Complete the square in y: F(x,y)=Q_R(y+T x+s)+R(x), where T is invertible and R is an affine quadratic. For each x the number of zeros in y is exactly one if R(x)=0 and q+1 otherwise, since any anisotropic binary form over F_q is equivalent to a nonzero scalar times the norm from F_(q²). Each nonzero F entry contributes q−1 bipartite edges and each zero contributes none. The exact edge count is

```
E = (q−1) [q^4−q²−q × #{x : R(x)≠0}].
```

In particular the optimum is q²(q−1)(q²−1); equality requires R identically zero as a function, so the resulting graph is just a relabelled norm relation. This covers independent left/right quadratics and mixed terms, and is stronger than testing a finite menu of shifts; it says nothing about other models.

**Symmetry and anisotropy matter.** If the two pure forms are anisotropic but M is singular, q≥5, take a nonzero left kernel direction and three x on a line in that direction with pairwise distinct values of Q_L(x)+u^T x (possible since its quadratic coefficient is nonzero and (q+1)/2≥3). The terms depending on y are now the same for the three x. Choose t with all three values different from t and such that the level of the common y-quadratic at −t is not its unique one-point level. At most four values of t are excluded. Assign the corresponding a_i to be the three values minus t. All q+1 points on that level yield common neighbors with b=1. Thus the invertibility condition is necessary in this anisotropic family for odd q≥5. Tests of dropping anisotropy are counterexamples, not a converse classification.

## 2. Robust local obstruction at the 100-by-100 norm witness

For the unperturbed norm graph, simultaneous transformations on the two parts
`x ↦ λx+T, y ↦ λy−T, a ↦ αa, b ↦ N(λ)b/α`
are graph automorphisms. The ratio N(x+y)/(ab) completely classifies the ordered left/right pairs: normalize y=0 and a=1; if the numerator is nonzero, choose λ=(x+y)^−1 to make x=1, and b is the inverse ratio. At zero numerator, choose λ with the prescribed norm to make b=1 while x=0. Thus one representative for each nonedge ratio r≠1 suffices.

For q=5 the certificate supplies 10, 10, 9 and 9 witnesses of K(3,3) minus the chosen new edge, respectively at ratios 0, 2, 3, 4. In each list the eight existing edges per witness are pairwise disjoint across witnesses. Any insertion of an original nonedge therefore requires deletion of at least nine original edges even if arbitrary other edges are inserted. No modification with at most eight deletions improves this particular 2,400-edge graph. This is a lower bound on repair radius, not an exact minimum nor an upper bound on z(100,100;3,3). Independently checked finite controls for q=7 and 11 give at least 18 and 48 deletions, respectively; q=3 only gives at least two by this packing method.

[Replay](verification.mjs) regenerates the data, checks each certificate by direct coordinate-level adjacency, and verifies literal q=3 and q=5 saturation scans. It checks 22 pair orbit representatives and 658 disjoint-within-representative K(3,3)-minus-edge witnesses, or 5,264 existing edge incidences. These are assurance counts, not hypotheses. See [ledger](hypotheses.md) for what was actually tested.
