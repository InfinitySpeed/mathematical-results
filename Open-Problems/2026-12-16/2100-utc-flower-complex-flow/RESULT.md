
# A stronger universal complex-flow lower bound for Flower snarks

**Theorem.** For every odd n≥3,
```text
φ₂(J_n) ≥ 1+2 sin(7π/30)=2.3382612127… .
```
This answers **no** to [Mattiolo–Rajník, Problem 1](https://arxiv.org/html/2607.29127v1#S1), which asked whether the odd-family infimum was their previous lower bound (1+2 sin(5π/22)=2.309721467…). The exact infimum and strict monotonicity remain open. The published numerical upper benchmark for odd n≥5 is 2.387893647. The new proof retains the authors' parity argument but recovers information discarded by using a single angle threshold for boundary vectors of all lengths.

## 1. Use lengths as well as angles

Let (R_* = 2 sin(7π/30)). It suffices to rule out capacities with (1.33 ≤ R < R_* < 1.34), since a flow at a smaller cap is also a flow at any larger cap. Write (A(x,y)) and (B(x,y)) for the angle between sides of lengths x and y opposite sides of length 1 and R respectively. All x,y lie in [1,R]. The inequalities (R^2<2) and the cosine rule show that both functions are decreasing in either argument. Write (α=A(R,R)) and (β=B(1,1)). Every angle of an allowed triangle is in [α,β].

Adopt the same clockwise central triangle and canonical leaf vectors (a_i,a_i') as in [Mattiolo–Rajník, Section 3, equations (1)–(4)](https://arxiv.org/html/2607.29127v1#S3). The central-angle term is the angle between the two corresponding central sides, which have lengths u,v; its opposite side has length in [1,R]. Each leaf-angle term involves the associated central side and the displayed boundary vector on that wing. These are precisely the associations in the four-angle equations. For a boundary pair of lengths x,y define
```text
C_+=β+B(1,x)+B(1,y)-π,   
C_-=π-α-A(R,x)-A(R,y).
```
Call a pair close when its absolute principal angle is at most (max(0,C_+,C_-)). This depends only on the two vectors, not which pole supplies them.

Equation (3), the candidate close pair, gives an angle (π) minus three allowed angles. The three-angle sum is between (α+A(R,x)+A(R,y)) and (β+B(1,x)+B(1,y)), so (3) is close. For (1) and (2) a lower bound for the absolute angle, with x and y possibly exchanged, is
```text
F_1(u,x,y)=π-B(u,1)-B(1,y)+A(u,x).
```
Indeed the smallest signed positive gap uses the unfavorable leaf-angle difference, then replaces the other central side by 1, which raises both upper angle terms. For (4), a lower bound is
```text
F_2(u,v,x,y)=π+A(u,v)-B(u,x)-B(v,y).
```
The signed angles of (1),(2) are in (0,π) and of (4) in (−π,0): (β<2α) and (2β-α<π) give the needed checks directly in the four equations. Thus signs are the same as in the original transition proof. The first inequality holds throughout the stated radius interval since (R^6-4R^2+1<0), equivalent here by the sine double-angle formula; the second holds since (β<π/2).

## 2. Separate both types of far pairs

For both lower bounds (F_j − C_- ≥ 4α-2β>0). To compare to (C_+), we use simple derivative bounds. The first of the following holds for either side; the second concerns the argument t:
```text
|∂ A(s,t)| ≤ 1/(2√(1−R²/4)),     −dB(1,t)/dt ≥ 1−1/(2R²).
```
For the first, the law-of-cosines derivative in t has magnitude ((t^2-s^2+1)/(2st^2 sin A) ≤ 1/(2ssin A)). The squared denominator altitude (s^2 sin^2 A) is concave in s² and in t² separately: it is (s^2-(s^2+t^2-1)^2/(4t^2)). The four corners give minimum (1-R^2/4). For the second, the derivative's magnitude is ((t^2-1+R^2)/(2t^2 sin B)). The lower derivative bound for B exceeds the upper derivative bound for A throughout [1.33,1.34], as follows even on replacing R by 1.33 in the lower bound and 1.34 in the upper bound.

Now
```text
F_1-C_+=2π-β-B(u,1)-B(1,x)-2B(1,y)+A(u,x).
```
It is nondecreasing in u and x by the derivative bounds, and in y by monotonicity. For (F_2-C_+), first minimize x and y at 1, since their only variable terms are negatives of decreasing B angles. The remaining expression is (2π-3β+A(u,v)-B(u,1)-B(v,1)), again nondecreasing in u and v. Both minima therefore occur when all variables are 1, and equal
```text
7π/3-5β>0 ,
```
where the positivity is exactly (R<2 sin(7π/30)). In particular all these far pairs remain strictly above the length-sensitive close threshold, with their original sign. They also remain strictly above zero.

## 3. Odd parity obstruction

For completeness the combinatorial part being transferred is as follows. In the Flower 6-pole's canonical labelling, a cut triple is either a permutation of the unmixed (a_1,a_2,a_3) (or its primed version), or is one of the mixed triples in their Case 2, up to rotation/reflection. An unmixed triple has no close pair and its cyclic sign flips across the pole because the outlet exchanges channels 1 and 2. A mixed triple has exactly one close pair from (3); its two signed angles from the lonely vector have the same strict sign and that sign flips across the pole (the signed pairs in their equations (1),(2),(4)). Multiplying the outlet vectors by −1 when changing orientation does not alter close tests or any signs. Consequently the signature flips through every pole, without changing type. It cannot return on an odd ring. This is the original combinatorial argument, now made at the larger capacity using an invariant that also uses lengths.

The proof is analytic; numerical tests are not necessary for the universal step. The replay file provides independent rational interval enclosures for both angular comparisons near the endpoint, and checks for the exact inequalities on [1.33,1.34]. See the baseline for the published range and scope.
