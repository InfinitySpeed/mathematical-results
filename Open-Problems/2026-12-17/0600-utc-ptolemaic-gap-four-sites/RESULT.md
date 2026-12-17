# Exact fixed-size Ptolemaic gap on at most four metric sites

**Theorem.** For every integer t≥4, among non-3-colourable finite simple graphs with an edge partition into t triangles and admissible pseudometrics having at most four sites after identifying points at zero distance, the exact least deficit is **3/4−1/(t+1)**. In particular any improvement on the known unrestricted upper witness must use at least five sites. Both the lower certificate and the upper witness below apply at every t, not just asymptotically.

Admissibility means the metric and Ptolemy inequalities and the mass condition 4Σ_(i<j) w_i w_j d_ij≤(Σ_i w_i)² for nonnegative weights. The deficit B is the sum of partition triangle deficits δ=9/4−perimeter. The mass condition with three unit weights gives δ≥0 (including repeated sites). Zero distances can be identified by the triangle inequality; the induced table remains admissible.

## Two useful inequalities around a reference
Select a partition triangle of least deficit r², with sites I,J,H. It suffices to treat B<3/4, so r≤√(B/t)<1/2, and the reference has three distinct sites (with two equal, its perimeter is at most 2, using d≤1 by the two-weight test). Given a point p, put c=pH, X=pI+pJ, Y=IH+JH. Use four masses (1,1,1+u,u) at I,J,H,p for arbitrary u≥0. The coefficient expansion gives
`u(X+Y+c−3) ≤ r²+(1−c)u²`.
Taking the infimum over u>0, we get (X+Y+c ≤ 3+2r√(1−c)), with the same bound at endpoints by limits. Also X≥IJ by triangle inequality, and Y+IJ=9/4−r². Hence ((√(1−c)+r)^2≥1/4) and
`c ≤ M = 3/4+r−r²`.
These two inequalities are the reference mass estimates of [Grenfell v1](https://hexagonmath.org/2612.03155v1), §8. We use both at their exact finite parameters, not just their asymptotics. Symmetry gives this M bound for the distance between any point and any of the three reference sites.

## If some partition triangle identifies two of its vertices
With at most four sites, any distance has a reference endpoint, so it is at most M. Thus the triangle's perimeter is at most 2M, and adding the other t−1 triangle deficits gives
`B ≥ 9/4−2M+(t−1)r² = 3/4−2r+(t+1)r² ≥ 3/4−1/(t+1)`.
The same proof in arbitrary support works whenever the degenerate triangle has a reference endpoint on its nonzero side (a triangle with all three at one site is trivial).

## If every partition triangle uses three distinct sites
Then mapping vertices to sites is a proper colouring. For at most four sites, non-3-colourability implies that there must be exactly four sites, and the projected graph must contain all six edges. Otherwise merging the two sites of any missing edge gives a proper three-colouring. Call the fourth site p. Since all three edges incident to p occur among projected partition triangles, at least two distinct faces through p occur. Rename the reference sites so these are pHI and pHJ. These are two different original partition triangles, with combined perimeter Y+X+2c. By the four-mass inequality,
`Y+X+2c ≤ 3+c+2r√(1−c)`.

* For r≤1/4, the function c+2r√(1−c) is nondecreasing on [0,M]: its derivative is 1−r/√(1−c), and √(1−M)=1/2−r≥r. Substituting M gives combined perimeter at most 15/4+2r−3r². Summing both deficits and the other t−2 gives the same bound 3/4−2r+(t+1)r².
* For r≥1/4, completing a square in √(1−c) gives c+2r√(1−c)≤1+r². So B≥1/2+(t−3)r²≥1/2+(t−3)/16. This is at least 3/4−1/(t+1), since the difference times 16(t+1) is t²−6t+9=(t−3)².

Completing the square in the first case gives the target since (t+1)r²−2r≥−1/(t+1). The argument involving the two faces also gives a local certificate for any number of sites whenever the selected minimum-deficit partition triangle has two such companion faces.

## Sharpness: known three-site construction
Use Lepiarz's base ([v2, §4](https://hexagonmath.org/2612.01641v2)) 012,034,135,236, containing a K4 on 0,1,2,3. Group {0,1,6}, {3}, {2,4,5} into sites A,B,C. Append t−4 triangles at vertex 0, using fresh vertices placed at B,C. By Grenfell Theorem 1 the crossing multiplicities are t+1 for AC, and t−1 for AB and BC. Put v=(t−1)/(2(t+1)), d_AC=1−v² and d_AB=d_BC=(1+v)/2. This three-site metric is Ptolemaic by repeated points and triangle-feasible since 1−v²≤1+v. The entrywise matrix (1−2d_ij) is the sum of rank-one positive semidefinite terms from (−v,1,−v) and √(1−v²)(1,0,−1), ensuring the mass condition (weights combine at each site). Substitution gives B=3/4−1/(t+1).

The analytic proof does not depend on sampling. Run node verification/replay.js for independently coded exact cross-checks: all 20 four-or-fewer-site face sets under the finite quotient test; 60,239 square identities; 1,021 rational upper witnesses through t=1024, each checked against 81 four-index Ptolemy conditions and all nine Gram entries. The unrestricted fixed-t optimum, and whether five or more sites improve it, remain open. No priority claim beyond the cited source comparison.
