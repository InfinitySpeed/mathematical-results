# A parameter-uniform finite certificate for whole linear bands

For T(a,b), write s=a+b and c=b−a, and let m≥15 be fixed with (2m−1)a≤b≤2ma. Put θ=b/a and normalize coordinates by a. The predicted oblique translation is (p,r)=(2m+θ,1+2mθ); q=p+r=(2m+1)(1+θ) and W=r−p=(2m−1)(θ−1). We certify the conditions in [Chakrawar, Theorem 10](https://hexagonmath.org/pdf/2611.01142v1#page=9), and then its conclusion applies at every position in every T(a,b) in each certified strip. The numerical assumptions in condition (1) are automatic: p≥s0 and W=(2m−1)(theta−1)≥2(theta−1). This verification is uniform in the numerator and denominator of θ. It does not assume any proposal for the shape of a symbolic game table or use an SMT solver.

## 1. Change lattice coordinates

For real theta in the strip, let θ denote the same parameter. Write normalized x,y in the form
```
x = U + i + j theta,
y = V + i theta + j,
0 ≤ U,V < s0 = 1 + theta,         i,j integers.
```
This includes every point: invert the real basis (1,theta),(theta,1), take integer parts i,j and fractional parts α,β in [0,1), and set U=α+β theta, V=α theta+β. We check the full box [0,s0)^2 in U,V, which is a harmless enlargement of the actual parallelogram. For fixed U,V the three moves are just (i,j)→(i−1,j),(i,j−1),(i−1,j−1), whenever the destination satisfies x,y≥0. The proposed oblique translation increments (i,j) by (2m,1); the diagonal translation increments both by 2m+1. The value on each (i,j) state is thus a three-option mex determined by the set of legal states and these parameter-independent predecessor indices. This argument works for real positions as an auxiliary model because each play decreases x+y by at least 1+theta, and in particular applies to the original integer game after dividing by a.

## 2. A bounded negative depth for the full certificate

It suffices to verify the following source ranges, with the oblique shift in the first two and the diagonal shift in the third:
```
H1: 0 ≤ x < s0,   y−x ≥ 0,  y < 6m theta + 1.
H2: s0 ≤ x < 2p+r+s0,   0 ≤ y−x < theta−1.
H3: p ≤ x < 2p+theta,   0 ≤ y−x < W.
```
The additional upper bound on y in H1 loses nothing: for x<s0, x+p<s0+p≤6m+1, so at y≥6m theta both compared positions are already saturated in the second coordinate by Theorem 9. It is enough to include y=6m theta itself. The normalized real saturation statement follows by the same induction on the number of possible moves as Theorem 9, or directly from the fact that reducing the first coordinate by at least 1 reduces the second by at most theta per unit of available move count.

For source and target points of H1, x+y<(1+theta)+(6m theta+1)+q<(8m+2)(1+theta). For H2, the target sum is less than 5p+3r+2s0+(theta−1), whose ratio to s0 is 6m+8+(4m−4)/(1+theta)<6m+10. The analogous bound for H3 is 5p+3r+2theta, less than (6m+9)s0. Hence all points to be used have i+j≤K=8m+3. Every predecessor has smaller index sum.

If i=−h for h≥6, then y≥0 and V<s0 give j>(h−1)theta−1, hence i+j>(h−1)(theta−1)−2≥10m−12>8m+3 for m≥15. A symmetric argument applies if j≤−6. Thus no required legal state or its predecessor has i or j below −5. This finite depth is what permits parameter-uniform certification.

## 3. A fixed set of slope chambers and exact query feasibility

On the bounded index domain, a state becomes legal when U≥−i−j theta and V≥−j−i theta. Within the phase interval [0,s0) on either axis, all breakpoints are 0,s0, the integers 1,…,5, or h theta−k with 1≤h≤5 and 0≤k≤K+5 (only k actually used by the stored index domain are needed). If both indices are negative, x+y<0 because U+V<2s0 and i+j≤−2, so the state is not legal. If precisely one is negative, a breakpoint of the other algebraic sign outside the phase interval can be skipped. Thus these forms suffice.

Every difference of two such affine forms has theta coefficient of absolute value at most 5. Their order, including whether they lie in [0,s0), is constant on each open slope chamber obtained by cutting [2m−1,2m] at rational numbers of denominator at most 5, and the cut slopes themselves are separate singleton chambers. A representative rational slope (the mediant of the endpoints) determines the order in an open chamber. Within each pair of half-open phase cells, the entire finite legal-state set is constant, and the mex table can be calculated once using its lower endpoints at the representative slope. For singleton slope chambers coincidences are merged; the half-open convention ensures that equality with a legality breakpoint belongs to its right cell.

For a query at indices i,j with different source and target values, decide whether it can actually occur within its slope and phase cells. The formula for x bounds U between two affine forms, and, if present, the formula for y's upper bound bounds V above by an affine form. Also
```
y−x = V−U + (i−j)(theta−1).
```
Intersect U and V with their phase cells to get half-open intervals [Lu,Hu), [Lv,Hv). Both must have positive length. To meet a difference interval [Dl,Dh), it is necessary and sufficient that Hv−Lu>Dl and Lv−Hu<Dh (omitting a condition if that end is infinite). The inequalities are strict because the endpoints of the continuous difference interval are not attained; the same test works when Dl=0. Replace every min or max in these comparisons by its constituent pairwise comparisons. The result is a conjunction of strict affine inequalities in theta. At a singleton the inequalities are evaluated exactly; on an open chamber each restricts a single rational interval and the full intersection is computed by integer cross multiplication. Every reported certified strip had no feasible mismatch.

For efficiency one may first reject a query if its conditions are infeasible even in the enlarged phase box [0,s0)^2. The largest i and j among retained source and target queries then bound the memo table in their respective coordinates because each move only decreases indices. The phase thresholds in each axis need only use this reduced grid. This gives a second, faster implementation of the same exact reduction.


## 4. A second, shorter linear certificate

For H1 one may instead impose y<4m theta. At y=4m theta−1, the source is already beyond its saturation cutoff (at most 2m theta) and the target has y+r=6m theta, which is beyond its cutoff. The same representative covers every larger y at that x; it also satisfies y≥x. Consequently the H1 target sum is less than (6m+2)s0. Combining this with the H2/H3 bounds gives K=6m+10. For either index −h with h≥5, legality would give i+j>8m−10>K, so a negative depth of 4 suffices. The slope chambers are therefore cut only at denominator ≤4, giving 13 chambers instead of 21. If a single integer strip of width one is given in normalized slope, the number of chambers is an absolute constant. For general m the number of relevant distinct phase thresholds on each axis is O(m), and the index triangle is O(m²); after the O(m²) query generation, the mex and feasibility loops take O(m⁴) elementary arithmetic operations for that fixed band. This decidability statement does not reduce the infinitely many values of m to finitely many.

## 5. Fixed quadratic pairs

For a fixed integer pair satisfying 2ma<b<(2m+1)a use the same normalized coordinates, but put I0=2(b−ma), J0=a. The oblique shift adds (I0,J0) in index coordinates and the diagonal shift adds (I0+J0,I0+J0). Here I0,J0≥1 and I0−J0≥2 for the admissible a≥2, so p≥s0 and W≥2(theta−1), as required by condition (1). With p,r,q,W in normalized coordinates, use D=(2m+1)a−b and X0=p+q. The three source ranges are as in Theorem 12: H1 x<s0, y−x≥D; H2 s0≤x<X0+q+s0, D≤y−x<D+theta−1; H3 X0≤x<X0+p+theta, 0≤y−x<W+D. The H1 saturation cap is 1+theta ceil(s0+p). For this fixed theta let B be the maximum of the three strict upper bounds on the target sum: s0+cap+q, 2(X0+q+s0)+D+theta−1+q, 2(X0+p+theta)+W+D+2q. Use K=floor(B/s0)+1 and negative depth floor((K+2)/(theta−1))+2; the same legality inequality in §2 excludes every smaller index. A single slope point suffices; the remainder of the algorithm is unchanged.

The independent direct verifier does not use lattice coordinates, phase thresholds, rational slope chambers or exact feasibility. It fills the finite rectangular table in integer x,y from the original three moves and checks every integer position in the three source ranges. Its results verify entire integer boards for those fixed pairs by the finite sufficiency theorem. It does not substitute for the all-a statement, which requires the chamber argument.

## 6. Arithmetic and scope

The JavaScript source uses proved fixed small limits on indices and on the integer input parameters in these runs. Breakpoint ordering and feasibility comparisons use integer cross products; no computed integer in a completed run approaches the exact integer limit 2^53. Loops using a ceiling or floor on a quotient of integers have integers bounded by the same explicit input limits, and the least possible nonzero distance to an integer is much larger than IEEE binary64 rounding at those magnitudes. A certification for unbounded input magnitudes would instead use unbounded integer arithmetic or proved numeric checks. No claim is made about minimal periods or a proof uniform in m.

## 7. Independent fixed-instance step functions

For a fixed pair a,b, any change in a row as a function of x can only occur at x=i a+j b with i,j≥0: each node of the game tree is available exactly when its cumulative move vector fits, and a cumulative first coordinate has that form. These breakpoints may safely include redundant points. Compute the row values in ascending x by merging the y breakpoints of the available predecessor rows, shifted by the second coordinates of the corresponding moves, and taking mex between transition points. To compare a queried row to its shift, cut its x-range at both sets of row breakpoints. For a piece [L,H), an allowed difference interval [d,e) makes the union of requested y values [L+d,H+e), and for no upper difference bound intersect the union with the saturation cap. Both row functions are constant as functions of x on the piece, so a direct y-jump scan of that union verifies the complete equality. This method does not use the phase proof, and its certified primitive controls go beyond the earlier individually checked small-a range. Explicit caps yield an unknown, never a certificate.
