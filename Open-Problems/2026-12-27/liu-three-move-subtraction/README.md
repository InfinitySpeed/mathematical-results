# Three moves cannot hide arbitrarily large minimal subtraction tables

Research note, December 2026. The results are independently checked computations and mathematical arguments, not peer-reviewed claims of priority.

## Theorem

For normal-play single-heap subtraction games with arbitrary move sets (possibly infinite), let g be a purely periodic Sprague–Grundy function whose smallest realizing move set has cardinality three. Every inclusion-minimal realizing move set has cardinality at most five. Five is attained. More precisely, a three-element realizing table S={a,b,c}, a<b<c, has the following bounds:
* additive (c=a+b): at most five;
* nonadditive, b<=2a: at most four;
* nonadditive, b>2a: S is the unique minimal table.

This answers the explicit final question of Yuxi Liu, arXiv:2612.40476v1, negatively and shows the threshold of four shortest moves in his unbounded-gap construction is sharp on the three-move side. We use the purely periodic three-move classification and formulas of Manabe, arXiv:2609.05358v3, Theorems 31 and 54, Tables 1 and 2, as prior theorems, not as new results. Liu's theory of equivalent move sets and Ho's expansion sets are also prior.

## 1. The exact finite hitting-set criterion

Let G be a periodic nim-word of length p, indexed from zero, with zero set W. A positive move d is compatible iff g(n+d) differs from g(n) for all n>=0, equivalently no equal-value fiber has difference d modulo p. Necessity follows from mex; sufficiency of compatibility plus the witness condition follows from induction. For each 0<=n<p and each t<G[n], a realizing table must meet the set of compatible moves d in [1,n] with G[n-d]=t. Conversely such witnesses extend by periodicity to every heap, hence guarantee mex equality. Every minimal table lies in [1,p-1], since any move >=p is unnecessary for these tests.

For outcome-only compatibility, write D0=[1,p-1] minus (W-W mod p). If a winning n has exactly one d in D0, d<=n, with n-d in W, that d is forced in every outcome-equivalent table and hence every SG-equivalent table. For any candidate d=n-w (w in W and w<n), it suffices to exhibit either d or p-d as a difference of two W elements to exclude it. The minimum positive move a is always forced (first winning position a). Any three-move table realizing G with c>=p could be truncated to <=2 moves, so in the theorem c<p.

Manabe's classification applies after dividing a,b,c by their gcd, and dilation repeats each symbol by that gcd. Importantly, alternative tables need NOT be dilations; our proof always uses the original a,b,c and the dilated word. The formulas for zero sets below are written in those original units, so cover arbitrary dilation, including primitive smallest move 1 cases by Table 2.

## 2. Additive cases

### 2.1 Odd quotient b=(2m+1)a+r, 0<=r<a

Exclude m=r=0 (b=a). From Manabe Theorem 31 and Ho Table 4, the periodic word is
(0^a 1^a)^(m+1) (2^a 3^a)^m 2^a 3^r, with p=(4m+3)a+r.
The zero and value-one and value-two fibers are translates of [0,a-1]+2a[0,m]; the value-three fiber is a subset of a translate. Thus their same-value differences coincide with the zero-fiber difference set (mod p). Its literal differences are the intervals [2ja-a+1,2ja+a-1], -m<=j<=m. Taking the complement modulo p gives precisely the compatible moves
L_i=(2i+1)a (0<=i<=m),
M_j=(2m+1)a+j (1<=j<=a+r),
R_i=b+(2i+1)a (1<=i<=m).
For r=0 the same calculation holds by dilation.

Here and below an interval of indexed moves is the set of those moves, empty if its index range is empty. The hitting constraints reduce exactly to:
(A0) {L_0};
(A1) {L_m,M_1,...,M_r};
(A2) {M_a,...,M_(a+r)};
(A3) {M_(a+r),R_1,...,R_m};
(E) {M_j,...,M_(j+a-1)} for 1<=j<=r;
(D) {L_i,...,L_m,R_1,...,R_(i-1),M_1,...,M_t,M_(a+t+1),...,M_(a+r)} for 1<=i<=m, 0<=t<r.

For verification of these constraints without relying on finite experiments, write a two-block position n=(2m+2+2j)a+h (0<=j<=m,0<=h<a), or a three-block position n=(2m+3+2j)a+h (0<=j<=m,0<=h<a, with h<r when j=m). L0 supplies all value-one heaps' zero witnesses and all three-to-two witnesses. From a two-block:
* target 0: M in [h+1,h+a] and R_i with i<=j if h>=r. If h<r this is E(h+1); otherwise contains A2, exact at j=0,h=a-1.
* target 1: L_i with i>=j, M prefix through h and suffix from h+a+1 when j>=1, R_i with i<j if h<r. For j=0 contains L0; for j>=1,h<r gives D(j,h); for j>=1,h>=r contains A1, exact at j=m,h=r.
From a three-block:
* target 1: same M intervals and R condition as two-to-zero.
* target 0: L_i with i>=j+1, M prefix through h if j<m, M suffix from h+a+1, R_i with i<=j if h<r. For j<m,h<r gives D(j+1,h); for j<m,h>=r contains A1. For j=m,h<r contains A3, exact at h=r-1.
When r=0: E,D empty; A1 forces L_m (from final two-block target 1), A2 forces M_a (from first two-block target 0 at h=a-1); A3 redundant. When m=0,r>0, A1 redundant because L0; A3 still occurs in last three-block; D empty. Thus all boundary cases included.

For r>0, compress D to two inequalities. Let l be the largest index of a chosen L_i, i>=1 (default 0), and u the smallest chosen R index (default m+1); let P be the smallest chosen low M index in [1,r] (default r) and Q the largest chosen high index minus a in [a+1,a+r] (default 0). Then all D are met iff l>=u OR Q>=P: if l<u there is some row i not met by L/R (unless m=0, handled separately), and each of its t-constraints requires t>=P or t<Q, which covers all t=0,...,r-1 iff Q>=P. The E interval constraints are covered by a single M in [r,a], or by a low index x<r and a high index a+y with y>0 such that x>=y. Indeed low meets E(j) iff j<=x, high iff j>y. If this description has no center and several low/high moves, coverage is exactly max(low)>=min(high offset).

Given any realizing set H, we now find a realizing subset with at most 5 moves. L0 forced.
* m=0: A1 redundant, A3 forces M_(a+r), A2 then holds, E needs at most two further middle moves. r=0 forces only L0,L_m,M_a.
* Suppose Q<P, so D requires l>=u. Then an R and an L must be present: without an R, A3 would force M_(a+r), giving Q>=P; without an L, row i=1 is uncovered. Keep the largest L and smallest R. If a low M is present, keep it and any high M from A2 (here high includes M_a of offset 0). Their offsets obey low>=P>Q>=high offset, so E are met, as well as A1,A2. If no low M, A1 forces L_m, and E(1) requires a central point (r,a]; keep this and a high from A2. A3 is met by R. At most four besides L0.
* Suppose Q>=P. If no low M, then Q=P=r, so M_(a+r) is present and A1 forces L_m. E(1) requires a central point (r,a]; keep those three moves. If there is a low M, choose a low and high whose offsets satisfy low<=high offset to cover D; A1,A2 automatically hold. If a central point exists, retain it to cover E. Otherwise the intervals of available low offsets and high offsets overlap, because min(low)<=max(high) and max(low)>=min(high). At least one endpoint of one interval belongs to the other interval; retaining this endpoint and the two bracketing endpoints of the other interval covers D and E with at most three middle moves. Finally retain M_(a+r) if present or one R to cover A3, adding at most one. L0 plus four others suffices.

An inclusion-minimal H equals any realizing subset contained in it, proving the bound.

### 2.2 Even harmonic b=2ma, m>=1

The SG word is (0^a1^a)^m(2^a3^a)^m, p=4ma. As in 2.1 all equal-value fibers are translates of the same interval progression, so compatible moves are:
L_i=(2i+1)a, 0<=i<m;
M_j=(2m-1)a+j, 1<=j<2a;
R_i=(2m+1+2i)a, 0<=i<m.
Reduced constraints: {L0}; {R0,...,R_(m-1)}; E(j)={M_j,...,M_(j+a-1)} for 1<=j<=a; D(i,t)={L_i,...,L_(m-1),R0,...,R_(i-1),M1,...,M_t,M_(a+t+1),...,M_(2a-1)} for 1<=i<m and 0<=t<a.

Indeed at n=(2m+2j)a+h of value 2, 0<=j<m,0<=h<a, the zero-options are precisely the interval E(h+1); the value-one options are L_i,i>=j, R_i,i<j, and M prefix through h and suffix from h+a+1, giving L0 or D(j,h). At n=(2m+2j+1)a+h of value3, a gives value2, M interval E(h+1) gives value1, and zero-options are L_i,i>=j+1, R_i,i<=j, and M prefix/suffix as above, except at j=m-1 where all R moves reach zero and some suffix M moves may also reach zero. At h=a-1 the suffix is empty, leaving precisely the R constraint. This yields D(j+1,h) or a constraint containing the R constraint. These descriptions follow directly by subtracting each indexed shift and reading the block word; no boundary exception for m=1 (D empty).

D reduces to l>=u OR Q>=P as above, with P in [1,a-1] default a, Q high offset in [1,a-1] default 0, l default 0, u an R index starting at 0. E is met by M_a or a low/high pair with low>=high offset. If D is met by L/R, choose at most one L and one R (keeping the mandatory R constraint) and at most two middle moves covering E. If D is met by middle moves, the preceding overlap argument yields at most three middle moves to cover D and E, and one R suffices. With L0 at most five. For m=1, simply choose one R and at most two middle moves, giving at most four.

### 2.3 Even nonharmonic b=2ma+r, 0<r<a

All three original moves are forced in the outcome class. Use Manabe Theorem 31's losing enumeration w(n)=n+a floor(n/a)+b floor(n/N), N=ma+r. It holds in original units even for gcd>1: if the reduced enumeration is w'(i), then w(gi+t)=g w'(i)+t for 0<=t<g, which is just the displayed floor formula. Below b the zero blocks are [2ja,2ja+a-1] intersect [0,b), with the final partial block [2ma,b-1]. A compatible d<b must be an odd multiple of a: if d lies in an even block then d itself is losing; if d=(2j+1)a+s with 0<s<a, the next even-block start (2j+2)a is below b and its difference to a-s forbids d. Any move from b into a preceding zero cannot be an odd multiple of a, since if divisible by a its quotient is even. Hence b is forced.

Let n=(2m+2)a, a winning heap since subtracting c=b+a reaches a-r. All positions from b to n-1 are winning (subtract b in its first a positions, c in the remainder), so any candidate d=n-z has z below b. If z>=2a, d<b and cannot be odd multiple of a (the quotient, when integral, is even). If z<a, then b<d<=n. Write d=b+x. For 1<=x<a, the consecutive groups of indices [0,N-1],[N,2N-1] meet inside the same a-block since N mod a=r in (0,a). We may choose one index in each side within that block at distance x (all distances 1..a-1 occur). Their w difference is b+x, forbidden. For a<x<=n-b=2a-r, choose a group boundary at lcm(a,N), aligned with an a-block boundary, and indices on either side at distance x-a in [1,a-1]. Their difference is b+a+(x-a)=d. Only x=a survives, so c is forced. Thus unique minimal S.

## 3. Nonadditive cases: classification reduction

Write q=a+b, c=Kq+rho, 0<=rho<q. We use Manabe Theorems 27,28,29,54 and Table 2. For noninert pure games p>c and p is c+a or c+b. For b<=2a, the c+a cases have rho=0 or b<rho<q; the c+b cases have b-a<=rho<a. In the long (b>2a) nonharmonic base b=ka+e, 0<e<a, c+a requires rho=b-2a; for c+b and odd k=2m+1, rho=2ja+s with 0<=j<=m and e<=s<=a, excluding j=0,s=a (inert); for even k=2m, rho=(2j+1)a+s with 0<=j<m,0<=s<=e excluding j=0,s=0, or j=m,0<=s<=2e-a. Odd harmonic b=(2m+1)a has p=c+b unless c is also an odd multiple of a (inert). Even harmonic b=2ma in original units can be pure noninert only if a divides c (otherwise the reduced primitive a>1 long harmonic-even case is excluded); Manabe Table2 for reduced a=1 gives c+a at rho=b-2a and c+b at rho=(2j+1)a,1<=j<m (with b=2a covered by the short case). These statements follow by scaling the tables and encompass all integer triples. Inert games have a realizing table of <=2 moves and are not in the theorem.

All the noninert formulae below follow from Manabe's c-sieve:
Z={x:0<=x<b, x mod 2a<a}.
W consists of periodic base losses i q+Z below c, together, only if p=c+b, with c+u for a<=u<b, u mod 2a>=a, (rho+u) mod q in Z.
We will use only this formula, not any unproved period conjecture.

### 3.1 Short base b<=2a

For p=c+a, W consists of M full runs [j q,j q+a-1], j=0..M-1, and p=Mq+delta, 1<=delta<=a. If rho=0 then M=K,delta=a; otherwise M=K+1,delta=rho-b. For M>=2, forbidden differences include intervals about each center j q and reflected j q+delta. Specifically each interior j=1..M-1 has forbidden interval [j q-a+1,j q+delta+a-1] because the two intervals of radius a-1 meet/touch (delta<=a). Around zero there is forbidden [-a+1,a-1] modulo p. Thus D0 has first gap [a,b], intermediate gaps [j q+delta+a, j q+b] for j=1..M-2, and final gap [(M-1)q+delta+a, (M-1)q+delta+b]. The first ordinary winning gap [a,q-1] forces a and b at its endpoints, since its only legal first-run shifts lie in [a,b]. At n=p-1, to reach a zero via a safe d the source must be an endpoint of one of the M runs: if its offset is <a-1, then p-d=w+1 is itself a zero. Endpoints give d=(M-1-j)q+delta+b; only j=0 lies in D0. Hence c is forced.

If M=1, W=[0,a-1], p=a+c, compatible interval [a,c]. Ferguson pairing and Manabe Thm35 give the word 0^a1^a2^(min(a,p-2a)) followed, if p>3a, by 3^(p-3a). If c<=2a the two moves a,c realize the word, so assume 2a<c<3a. Both a and c are forced from the zero-cover endpoints. The remaining mex constraints reduce to intervals [a+h+1,2a+h] for 0<=h<c-2a: they give two-to-zero at heap 2a+h before c, and three-to-one at heap 3a+h. Later two-to-zero and all three-to-zero demands are met by c, and a supplies two-to-one and three-to-two. Intervals [a+h+1,2a+h] are covered by at most two selected points if covered at all: their left/right endpoints each increase with h, and all their pairwise intersections are nonempty because there are fewer than a+1 intervals; one common point covers all or two selected boundary points bracket the overlap. More explicitly, among selected points in the union, keep the largest point at most 2a and the smallest point above 2a; every interval containing a selected point still contains one of these. Hence at most four moves.

For p=c+b, W consists of K full runs [j q,j q+a-1] (j<K) and a final short run [Kq,Kq+rho-1], where K>=1 and b-a<=rho<a. The tail is empty from the c-sieve. The difference intervals around j q (j<K) have radius a-1; at Kq the forbidden interval is [Kq-a+1,Kq+rho-1], with their reflections modulo p. Thus for any candidate at n=q-1, shifts <q from first run must be in [a,b], forcing b at q-1. At n=c, sources in the final short run yield d<a, forbidden; sources from full run j yield d=(K-j)q+rho-x. For 1<=K-j<K all such d are within radius a-1 of a forbidden center; for K-j=K the forbidden interval excludes all x>=1. Hence only c survives. (a,b,c) is unique mandatory.

### 3.2 Odd harmonic base b=(2m+1)a, m>=1, p=c+b

Write c=2ha+s, 0<=s<2a, s!=a. For 0<=s<a, h>=m+1 and W has h full runs [2ja,2ja+a-1], 0<=j<h, followed by m+1 short runs [2ja,2ja+s-1], h<=j<=h+m. This follows from the c-sieve since tail offsets in each odd block are its last s positions. If s=0 those runs are empty. Positive differences are full-radius intervals [2ja-a+1,2ja+a-1] up to j=h-1, then if s>0 mixed intervals [2ja-a+1,2ja+s-1] for j=h..h+m. Small-small differences are contained in the first type. Reflecting modulo p=(2(h+m)+1)a+s, the mixed intervals become [(2u+1)a+1,(2u+2)a+s-1] for 0<=u<=m (mixed j=1..h-1 already contained in full differences, but their reflections are contained as well); the full intervals become [2ua+s+1,(2u+2)a+s-1] for m+1<=u<=h+m. For s=0 just full and reflected full intervals. Reading adjoining endpoints gives precisely D0={a,3a,...,b} union {c,c+2a,...,c+2ma}. In particular c at heap c can only be reached into W by c: low odd multiples leave odd-block residues. At n=c+(2m-1)a, the move b leads to c-2a in a full run. Smaller low moves lead to a short-run endpoint at offset s (not a zero), and high moves c+2ia lead either to odd blocks or negative values. So b forced.

For s=a+t, 0<t<a, h>=m, W has full runs j=0..h and tail right-truncated runs [2ja+t,2ja+a-1] for h<j<=h+m. Positive full differences have radius a-1 for j<=h; mixed differences are [2ja+t-a+1,2ja+a-1] for 1<=j<=h+m. Their reflections around p=2(h+m+1)a+t give the same mixed intervals and full-radius intervals centered 2ja+t from j=m+1 onwards. Thus safe shifts are the same L/R sets as in the first case, except if h=m the middle interval [b,c] is entirely safe (the two endpoint shifts b,c are already listed). This follows by comparing neighboring intervals: for j<=m gaps are the odd multiples, j>=h+1 gaps are odd multiples plus t, and intervening full and shifted-full intervals overlap; if h=m their junction instead leaves [b,b+t]. At n=(2(h+m)+1)a only b leads to W: subtracting other low shifts gives starts of right-truncated runs, subtracting high shifts gives odd blocks or is illegal. If h=m, interior [b,c] moves other than b lead to the preceding odd block. To force c, take n=2(h+1)a if h>m, and n=2(m+1)a+t-1 if h=m. In the first case all low shifts land in odd blocks and only c is legal among high shifts; in the second case c reaches a-1 and every smaller move in [b,c] reaches the initial odd block [a,2a), with smaller low shifts likewise reaching odd blocks. Thus unique mandatory in every odd harmonic case.

## 4. Long base b>2a, nonharmonic or even harmonic

Write b=ka+e, 0<=e<a; e>0 unless even harmonic. For k even b is forced at n=b by the early-prefix argument in 2.3 whenever e>0. For e=0, an even multiple b has no match to zero via smaller odd multiples; any candidate d in the last odd block b-a<d<b has the form b-x, 1<=x<a, and is excluded by the difference q+(a-x)-2a. Both positions in that difference are losing (q is in the next full zero band and 2a is a full-run start because k>=4). Earlier candidates are excluded by the elementary prefix as in 2.3. For k odd, e>0, b is forced at n=q-1: for sources in any run j>=1 the move d<b is not an odd multiple of a, and if d lies in the final odd block the only such possibility would be a source in the first run, not j>=1. For sources in first run, d>=b, and d>b is excluded as q-d in [1,a-1] is losing and q is losing (c>q in these admissible cases). For this prefix exclusion, any non-odd d lying in an earlier odd block has the following even start <b as a loss; difference to its small prefix forbids it. Thus we only need c forced.

The following four certificate arguments use the convention: for the chosen n and a candidate source w in W, d=n-w; write v=p-d=w+p-n. We exclude d by exhibiting d or v as a difference of W (membership in W itself suffices because 0 in W). We consider only positive legal d. Run indices i indicate q-blocks and j indicate 2a blocks. All indicated differences are between positions within W.

### 4.1 p=c+a, k=2m+1, e>0

Here K>=1, rho=b-2a. The c-sieve gives K full q-blocks with m+1 full runs each, plus last partial q-block i=K with m full runs j=0..m-1. Choose n=p-e, so v=w+e, intended w=a-e (reached by c). For w=i q+2ja+x (0<=x<a):
* If i=K (partial), v's complement d=2(m-j)a-x, realized as difference from the first full block run start 2(m-j)a to x.
* If i<K,j<m: x+e<a gives v in W. If x+e>a, write v=i q+2(j+1)a-(2a-x-e), positive subtrahend in [1,a-1], giving a forbidden difference. If x+e=a and j>=1, v=(i+1)q+(a-e)-2(m-j+1)a. Both terms losing. If x+e=a,j=0,i>=1, its complement d=(K-i)q+2ma-(a-e), using a full block K-i<=K-1. The only remaining case is i=j=0,x=a-e, intended.
* If i<K,j=m: x+e<a gives v in W; otherwise complement d=(K-i)q-x, with first-run start in block K-i and x in initial run. Here x>0.

Thus c forced.

### 4.2 p=c+a, k=2m (e>=0)

K>=1; if e=0, m>=2 (short base excluded). Full q-blocks have full runs j=0..m-1 and partial run j=m of length e; final block has full runs j=0..m-2 and partial run j=m-1 of length e. If e=0 omit partial runs. Choose n=c, so v=w+a, intended w=0.
* For full-run w=i q+2ja+x in a full q-block i<K, j<m-1, x>0, write v=i q+2(j+1)a-(a-x). Same for j=m-1 if e>0, using the nonempty next partial run start. For j=m-1,e=0,x>0 use complement d=(K-i)q-x (the final block has a first run since m>=2).
* If x=0, j>=1, v=(i+1)q-[2(m-j)a+e]; the subtrahend lies in the first full q-block because m-j<=m-1, and the next q-block has a first run (even if final partial; m=1,e>0 gives its partial first run). If x=0,j=0,i>=1, complement d=(K-i)q+(2m-2)a+e belongs to a full q-block. Only x=i=j=0 is intended.
* For w in partial run j=m,i<K,x<e, v=(i+1)q+x-e. Its complement d=(K-i-1)q+(2m-1)a+2e-x. If 2e-x>=a, this is a losing partial-run point, otherwise write d=(K-i-1)q+2ma-(a-2e+x) with positive subtrahend <a.
* In final block i=K, full j<=m-2 or partial j=m-1: complement d=2(m-j-1)a+e-x. If full, the offset e-x lies in [-a+1,a-1], so is a difference of full run j'=m-j-1 and initial run. If partial, d=e-x lies in [1,e], hence is losing.

Thus c forced.

### 4.3 p=c+b, k=2m+1,e>0

Write rho=2j0 a+s, e<=s<=a, 0<=j0<=m, K>=1, excluding j0=0,s=a. Prefix blocks i<K have full runs j=0..m. In final block i=K there are full runs j<j0, short runs j0<=j<=m with offsets [0,s-1], then runs m<j<=m+j0 with offsets [e,s-1] (empty if s=e). This follows by evaluating c+u in the sieve: before wrap at base q the odd interval contributes its last s positions; after wrap it contributes its last s-e positions. p=Kq+(2(j0+m)+1)a+s+e.
Choose n=p-a-e=c+2ma, intended source w=2ma. Thus v=w+a+e.
* For w=i q+2ja+x in a full prefix block i<K and j<m, the next run start and its first e positions allow v as a difference: relative to next run start its offset x+e-a lies in [-a+1,a-1]. For j=m,x>0 write v=(i+1)q-(a-x), where block i+1 contains its first run start. For j=m,x=0,i>=1, v=i q+b, so complement d=c-iq=(K-i)q+2j0 a+s. If s<a, this is losing in a full block. If s=a, then j0>=1; write d=(K-i+1)q+(a-e)-2(m-j0+1)a. First term is losing even in the final block because j0>=1; subtrahend in first full block. Only i=0,j=m,x=0 intended.
* For final block i=K,j<m: next run starts at offset0 and has at least e points, so relative offset x+e-a gives the same difference (negative subtract initial point, nonnegative lies in next run).
* For final block j=m, complement d=2j0 a+s-x. Here x<s, so if s<a or x>0, d lies in first full block. For s=a,x=0 use d=q+(a-e)-2(m-j0+1)a as above with q in the first run of next block (full because j0>=1).
* For final j>m, complement d=2(j0+m-j)a+s-x, with 0<=j0+m-j<=j0-1 and 1<=s-x<a; this is losing in first full block.

Only c survives.

### 4.4 p=c+b, k=2m,e>=0 (even harmonic allowed)

For ordinary band rho=(2j0+1)a+s, j0<m,0<=s<=e, exclude j0=0,s=0. K>=1. Prefix i<K full q-blocks have full runs j<m plus partial j=m length e. Final i=K has full runs j<=j0; runs j0<j<m with offsets [s,a-1]; runs m<=j<=j0+m with offsets [s,e-1] (empty if s=e). For exceptional band j0=m,0<=s<=2e-a, K>=0 and e>0: final block has full j<m, partial j=m offsets [0,e-1], then m<j<=2m offsets [s,e-1]. These follow from c-sieve: for tail index before base wrap, offset in [s,a-1] or [s,e-1] depending on full or partial destination; after wrap the allowed offset is [s,e-1]. p=Kq+(2(j0+m)+1)a+s+e.
Choose n=p-a-e-1=c+(2m-1)a-1, intended w=(2m-1)a-1, so v=w+a+e+1.
* Full prefix i<K,j<m-1: relative offset of v to next run start is e+1+x-a in [-a+1,a-1], forbidden. For j=m-1,e>0, next partial run permits offsets [-a+1,e-1], excluding all x<a-1. For e=0 and x<a-1 instead write v=(i+1)q+(x+1)-2a, with x+1<a and first run of next block full (ordinary). For j=m-1,x=a-1,i>=1, v=i q+b, complement d=c-iq. Ordinary s>0: write d=(K-i)q+2(j0+1)a-(a-s); run j0+1 is either full or nonempty partial (e>=s>0). Ordinary s=0: write d=(K-i+1)q-[2(m-j0)a+e], using j0>=1 and a full run in first q-block. Exceptional: write d=(K-i+1)q-(e-s), first run and initial point. Only i=0,j=m-1,x=a-1 intended.
* Prefix partial run j=m,x<e: v=(i+1)q+x+1. For ordinary i+1 block has full first run; for exceptional it also has full first run. x+1<=e<a, so v losing.
* Ordinary final block full j<=j0 with j<m-1: next run offsets start at <=s. Relative v offset e+1+x-a lies within [s-a+1,a-1], so can be represented by a difference to initial run. If j=j0=m-1, complement d=2ma+s-x-1, realized from first partial run and initial full run when e>0: offset [s-a,e-1], and the possible extreme -a occurs only s=0,x=a-1. For that extreme, d=(2m-1)a; if m>=2 then q-d=2a+e lies in first full run j=1 when m>=2 (for m=2,j=1 full); subtract q−d from q, both W. If m=1 then ordinary j0=0,s=0 excluded. For e=0 use the harmonic refinement below.
* Ordinary final j>j0, let J=j0+m-j. Complement d=2Ja+s-x-1. If d>0, J>=1. Offset [-a+1,-1] is realized using full first-block run J<=m-1 and initial run. The exceptional offset -a requires s=0,x=a-1,j<m, whence J>=j0+1>=2. Then d=(2J-1)a=q-[2(m-J+1)a+e], both W since J>=2. For e=0 ordinary final j<m, one can use this same argument for j>j0; for j=j0, see refinement.
* Exceptional final full j<m-1: next full run difference as in prefix. j=m-1,x<a-1: next partial run difference; x=a-1 gives v=Kq+b, complement rho=q-(e-s), forbidden if K>=1 (q losing), and if K=0 this is intended source. Exceptional final partial j=m or later tail: complement d=2(2m-j)a+s-x-1, with offset in [-e,e-1] for j=m and in [-e,-1] for j>m. These lie in the difference interval from first partial (j=m) or full run (j>m) to initial full. In the latter case only positive legal d considered.

Harmonic refinement e=0 to ordinary final case j<=j0: there are full runs j=0..m-1 in the entire final q-block (s=0, tail through m-1), so the next-full-run argument handles j<m-1. For j=m-1, complement d=2(j0+1)a-x-1. If x<a-1 and j0+1<m, realize using first run j0+1 minus x+1. If j0+1=m, this start at 2ma is absent, but d=(2m)a-x-1=b-x-1, and d=q+(a-x-1)-2a, using a first full run in block index1 and 2a in first block (m>=2). This expression works x<a-1 and also x=a-1 (a-x-1=0), since q-2a=(2m-1)a. If j0+1<m and x=a-1, d=(2j0+1)a, realize q-[2(m-j0)a] using j0>=1. Thus all harmonic cases covered. The other paragraph's immediate next-full-run and first-block difference arguments apply unchanged. 

Every stated witness n is within one period and n-c is visibly in W, so n is winning and d=c is legal. Thus all three moves forced for every nonadditive long base.

## 5. Sharpness, finite independent audit and provenance

S={2,11,13} yields period 23 and compatible shifts {2,6,10,11,12,13,17,21}; reduced hitting edges {2},{11,12},{12,13},{10,11},{6,10,13},{10,13,17},{13,17,21}. Minimum size 3 (since the original S meets all and two moves cannot meet first singleton plus disjoint remaining requirements). The set {2,6,11,12,17} hits all seven and each element has its own private edge, so it is inclusion-minimal size five. Note this verifies the exact sharp bound without relying on large computed census.

Finite cross-checks: classification-based enumeration ALL 82,160 S with maximum move <=80 (Manabe's theorem gives 53,108 pure, 29,052 not pure), with independent literal mex confirmation of every predicted pure period; 27,406 shortest-3 games; 516,796 inclusion-minimal equivalent tables enumerated by independent BigInt branching (1,925,570 search states). Total largest-minimal-size distribution: 20,390 with max 3, 6,665 with max4, 351 with max5. The two exact hitting-set engines independently reproduced every list of minimal tables on all 47,946 pure cases with p>c, not only aggregate counts, and agree exactly. A separately bounded search (before invoking the classification) certified 27,203 shortest-3, omitting 203 additional even additive games of unique size3; exact Berge antichain hitting-set construction agreed on the distribution of max4/5 and count of all 516,593 tables in these cases. No false claims for originally unclassified triples. Separate 996 additive parameter cases compared symbolic reduced constraints to literal difference/mex constraints and independent minimal enumeration: odd 612, even harmonic 120, even nonharmonic 264, all pass. For odd additive reduced edge formula, another 1,530 parameter checks passed. For long nonadditive singleton witness tests, all 25,550 odd c+b, 23,820 even c+b, 2,100 odd c+a and 2,340 even c+a instances passed. A further complete family-witness replay over 46,386 nonadditive pure triples with p>c independently passed all singleton witness checks, or the one-run short-base classification. Computations supplement the parameter proofs and do not replace them. Further formalization in Lean desirable.

Sources: Liu arXiv:2612.40476v1 §4 last paragraph explicitly leaves the unbounded three-move question open; Ho arXiv:1202.2986v3 Table4 for odd additive expanding sets; Manabe arXiv:2609.05358v3 Thms31,54 and Tables1,2 for pure periodic classification and losing sets; Low arXiv:2612.36820 for equality of outcome/SG periods (not same question); Maki arXiv:2612.03786 and 2612.03458 discuss outcome-equivalent extremal/reflexive sets; Lomič 2019 thesis hitting-set description. None of these inspected works proves the sharp uniform cardinality bound five. Exact-phrase and alternative-keyword searches including GitHub did not find an equivalent theorem. Priority remains subject to further literature review.


## Reproducibility

Run `node replay.mjs` from this directory (Node.js standard library only). The two independent exact hitting-set enumerators reproduce the complete census and the singleton outcomes for every nonadditive pure triple with the least period greater than its largest move. Expected result: PASS, 47,946 full dual enumeration cases and 46,386 nonadditive witness checks. The additional finite tests in `results.json` are supplementary; the all-parameter argument does not depend on them.
