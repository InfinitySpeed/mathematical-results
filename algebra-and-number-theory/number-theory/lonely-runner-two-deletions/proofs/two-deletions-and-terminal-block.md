# Two exact results
Notation: L(S)=max_t min_{v in S} ||vt||. All time statements are unshifted.

## 1. Exact two-deletion formula

For N>=4, let R={r,s} with 1<=r<s<=N and S=[N] minus R. Let Q(x,z) be the least integer q in [z,2N−1] with gcd(q,x)=1, and omit a term when its denominator does not exist. Then L(S) is the maximum of the following at most seven terms:

1. 1/(N+1).
2. 1/x, for each x in R with x>=2 and all positive multiples of x up to N in R.
3. 2/Q(x,N+x+1), for each x in R.
4. 2/(r+s) if r+s>N and gcd(r,s)=1.
5. 3/Q(r,N+s+1) if s=2r.

Terms 3–5 have a witness t=a/q with a multiplicative inverse of the corresponding deleted x modulo q (use x=r in item 4 or 5). Item 1 and 2 use reciprocal times. The witnesses give at least the displayed values; in particular a maximizing term attains equality. This extends the one-deletion computation using essentially the same modular inverse principle. There is no claim of historical priority.

**Proof.** Each distance is triangular and piecewise linear with slopes ±v. The positive maximum occurs at an active peak with clearance 1/2 or at an intersection of an increasing branch with a decreasing branch. In the latter case the changes of active slope come from distinct retained speeds, giving rational t with reduced denominator q<=2N−1. For the peak case, q divides 2v for every retained v. Since at least two speeds are retained, q<=2(N−1), so the same bound holds. For q<=N any retained multiple of q gives clearance zero. If all multiples are deleted, then q belongs to R; for q>=3 at least one of the distinct two preimages of residues ±1 in [1,q−1] survives (only one other deletion is possible). At q=2 any surviving speed is odd. This gives item 2 and its witness.

For q>N, take a coprime to q, and note every antipodal pair {u,q−u} of nonzero residues meets [N] because q<=2N−1. For q>=6 the residue distances 1,2,3 have disjoint preimage pairs (distance 3 may be a singleton); for q=5 a distance above 2 is already impossible. Thus at most two of the first three distance classes are absent, and the smallest retained distance numerator is at most 3. Numerator 1 is covered by item 1. For numerator at least 2, the preimages of ±1 must be all removed. If both lie in [N], they are r,s and q=r+s (item 4); the ±2 class then survives. Otherwise one preimage is x in R and the other is outside [N], so q>N+x. Since ax=±1 modulo q, gcd(q,x)=1. This covers numerator 2 by item 3.

For numerator 3 with only one preimage of ±1 in [N], the pair {2x,q−2x} is well defined since q>N+x>=2x and must meet [N] precisely at the other deletion y. If 2x<=N, then y=2x and q>N+y, giving item 5. If 2x>N, then y=q−2x and q=2x+y>N+x gives x+y>N. If y<x, then 3/(2x+y)<2/(x+y), and gcd(x,y)=gcd(x,q)=1 makes item 4 applicable. If y>x, then 3/(2x+y)<1/x, an admissible item 2 because 2x>N. The equality y=x is impossible. These alternatives exhaust all positive maxima and each retained term has the asserted witness.

**A consequence.** For N>=5 the minimum two-deletion value is 1/(N−1), achieved only by deleting {N−1,N}. The value for that pair is the elementary consecutive-speed value for [N−2] (take t=1/(N−1), and use the smallest circular gap among 0,t,...,(N−2)t for the converse). For r>N/2, reciprocal 1/r improves the bound unless r=N−1. For r<=(N−3)/2 the integer interval [N+r+1,2N−3] contains r consecutive integers and hence one coprime to r. It provides 2/q>1/(N−1). For odd N=2h+1 and r=h with h>=3 use q=4h−1. For even N=2h use q=4h−3 when r=h−1 and h>=3, or q=3h+1 when r=h and h>=4. The leftover pairs have N=5 or 6 and are checked by the formula. At N=4 the minimum is 1/3 and ties at {1,3} and {3,4}.

## 2. Arbitrary accelerations of a terminal block

**Theorem.** Let k>=1, n>=3k and n>=3. Keep the speeds 1,2,...,n−k−1 and add k arbitrary integer speeds w_i>=n. There is a time t in the interval (1/n,(n−1)/(n(n−k−1))) at which every speed is strictly farther than 1/n from the nearest integer. In particular replacing the k largest speeds of the standard tight set with any k new speeds cannot give another tight instance in this range. Distinctness of the replacement speeds is not required for this statement about a maximum.

**Proof.** Put D=n−k−1, H=n−1. On J=(1/n,H/(nD)) all retained speeds are good, and its length is k/(nD). The closed bad set B_w for w is the union over integer j of [(nj−1)/(nw),(nj+1)/(nw)]. We prove |B_w intersect J|<1/(nD) for every integer w>=n; summing the k strict bounds proves the theorem.

Scale by w to view the bad set as a unit-period pattern with one interval of length δ=2/n per period. An interval of length A has bad measure at most floor(A)δ+min(δ,{A}), by whole periods and one remainder; this is <=δ A+δ(1−δ), by considering whether {A}<=δ. In the original time this implies the desired strict inequality for w> C=2(n−2)D/(n−2k). We need only w<=C. For n>=11 we proceed analytically. Multiply times by nDw; J becomes (Dw,Hw), and the jth bad interval has endpoints (nj±1)D. We must prove its total covered length, summed over these disjoint bands, is <w.

No j>=6 can contribute: CH<(6n−1)D because n−2k>=n/3. If three or more bands meet J in positive length, their smallest index j is at most 3 and the next two are consecutive. That would require (n(j+2)−1)D<(nj+1)H. The ratio (n(j+2)−1)/(nj+1) decreases in j, so it suffices to rule out j=3. In fact (5n−1)D−(3n+1)H >= (n²−11n+6)/3>0. Thus at most two bands matter.

For a single band, w>2D suffices; otherwise only j=1 could meet J, since (2n−1)D>2DH. Its contribution is at most D because w>=n. For two bands, w>4D suffices; otherwise the second index is at most 3 because (4n−1)D>4DH. The pair (1,2) is impossible: it would require (2n−1)D<(n+1)H, whereas the difference is at least (n²−8n+6)/3>0. The pair (2,3) requires 2n−2<w<2n+1: the lower bound follows from (3n−1)D−(2n−2)H>=n/3−1>0, and the upper bound follows from positive overlap with the second band (index 2). Thus w=2n−1 or 2n.

If w=2n−1 and both bands meet J, their mass is at most 2D+wH−(3n−1)D=H(w−3D)<=2H<w. If w=2n, the first band contributes at most D and the second at most min(2D,wH−(3n−1)D). The total is at most min(3D,wH−(3n−2)D), bounded above by 3wH/(3n+1)<w (intersection of the two affine bounds). For n<=10 the replay explicitly checks all integers w in [n,floor(C)] for all admissible k. This completes the proof.

**Sharpness of this measure test, not of the theorem's conclusion.** At n=3k−1, k>=2, choose w=2n−1. Bands 2 and 3 lie completely in the scaled interval: the left endpoint of band 2 equals Dw, and Hw−(3n+1)D=k+2>0. Their total contribution is at least 4D=8(k−1)>=w. Thus the per-speed estimate cannot be extended to n=3k−1, even though a joint union analysis or a different window could still prove the lonely time.
