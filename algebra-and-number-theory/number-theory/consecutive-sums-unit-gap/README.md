# Sharp leading term for the unit-gap consecutive-sum extremum

Define f(a,K) as in Hegyvári–Pach–Tang §3: maximize the last term of a strictly increasing positive integer sequence beginning at a, with successive gaps at most K and with all nonempty interval sums distinct. In the case K=1 the sequence is forced to be a,a+1,... .

**Results.** f(a,1)=a+2 sqrt(a)+O(a^(1/4)). The leading constant 2 is exact. The archival transcription of Hegyvári (1986) reports the prior lower and upper constants 2 and 5 for this unit-gap correction; the current primary November 2026 preprint does not settle this leading constant. The existence question in Erdős #1213 was already solved by Hegyvári. For K>=2 the main asymptotic remains open.

The error f(a,1)-a-2 sqrt(a) is at least c a^(1/6) infinitely often for some c>0. More generally, with d fixed and g=gcd(a,d), the first collision in the constant-step d progression has length 2 sqrt(a/g)+O_d(a^(1/4)), uniformly over its gcd classes. In particular for fixed K and gcd(a,K)=1, f(a,K) is at least a+2K sqrt(a)-O_K(1), strictly better in leading construction size than the November lower bound a+(2-o(1))sqrt(aK) for those starts when K>1.

## Proof

Let N(a,d) denote the smallest prefix length of a,a+d,... with a repeated interval sum. For two equal blocks let r be the shorter length, r+q the longer length, and u,v their respective zero-based starts. Same-length blocks cannot tie because d>0. Block sums give
```
r(u-v)=B+qr+qv,   B=q*a/d+q(q-1)/2.
```
In particular d divides qa, so q is a multiple of q0=d/gcd(a,d). Also N>=u+r>=r+q+B/r>=2 sqrt(B)+q. The right-hand expression is increasing in q, so choosing q0 proves a lower bound for every collision. The prefix of length ceil(2 sqrt(B0)+q0)-1 is therefore collision-free, and with step d gives last term a+d(ceil(2 sqrt(B0)+q0)-2). Here B0=q0*a/d+q0(q0-1)/2. For gcd(a,K)=1 and d=K this is a+2K sqrt(a)-O_K(1).

For the upper bound take q=q0, B=B0 and s=sqrt(B). It suffices to treat s>=16q. Choose r0 the least positive integer r>=s with r≡1 (mod q), and T the least integer T>=F(r0)=r0+B/r0 with T≡B+1 (mod q). Since F(r)=2s+(r-s)^2/r, T<=2s+q+q²/s. Let r1 be the least integer r>=s+2 sqrt(qs) in the same congruence class. Then r1<=s+2 sqrt(qs)+q<=25s/16, hence F(r1)-2s>=64q/25>q+q²/s. Thus there is a largest r in this progression with r0<=r<r1 and F(r)<=T; it satisfies F(r+q)>T. Put m=T-r, v=(rm-B)/q, u=v+q+m. The chosen congruences make v an integer, and F(r)<=T makes it nonnegative. Substitution gives the collision above. Because m>0 the rightmost endpoint is u+r=T+q+v. Moreover
```
v < r*(F(r+q)-F(r))/q = r-B/(r+q) <= 2(r-s)+q
  < 4 sqrt(qs)+3q.
```
The second inequality follows by writing r-B/(r+q)=(r-s)+s(1-s/(r+q)) and bounding the second summand by r-s+q. Hence N<=2s+4 sqrt(qs)+6q. For fixed d, q<=d and B=a/g+O_d(1), proving the constant-step statement. With d=1, f(a,1)=a+N(a,1)-2, giving the leading constant 2.

## Adjacent lengths and a nonconstant error

For d=1 and a>=4096 the preceding upper bound is less than 2 sqrt(2a)+2, so any first collision has q=1. For 1<=a<4096 a literal interval-sum scan also establishes q=1 attainability, independently of the adjacent-length formula. For q=1 and any r>=1 the least possible longer start is v=(-a mod r) in [0,r-1]; further choices add r to v and only increase the endpoint. Thus the exact first length is the minimum over r>=1 of r+ceil(a/r)+1+(-a mod r), with the finite check covering small starts.

To estimate the error from below consider A<=a<=2A and 1<=E<=A^(1/6). For large A, N<=2sqrt(a)+E entails q=1. Then a=r*m-v, N=r+m+1+v, and v<=E since r+m>=2sqrt(a+v). Also r+m=O(sqrt(A)) and |r-m|²=(r+m)²-4(a+v)<=4sqrt(2A)E+E². Consequently there are at most O(A^(3/4) E^(3/2)) triples (r+m,r-m,v) capable of representing such an a. Taking E=c A^(1/6) with an absolute sufficiently small c gives fewer than A such triples. Some a in each sufficiently large dyadic interval therefore has N-2sqrt(a)>c A^(1/6); subtracting 2 to recover f does not change the stated order. The gap between exponents 1/6 and 1/4 remains open.

## Small archival discrepancy and exhaustive controls

The archive transcription of p. 197 reports f(2,2)=10; for the stated strict-increase definition the answer is 8. Here is a standalone complete branching certificate. Each row gives the only two candidate next terms (gaps 1,2). A number marked `sum` is a repeated interval sum in that extension; `ok` gives a row to continue. No node with a failed test can have a valid descendant.

| Prefix | gap 1 | gap 2 |
|---|---|---|
| 2 | ok 3 | ok 4 |
| 2,3 | ok 4 | sum 5 |
| 2,3,4 | sum 9 | ok 6 |
| 2,3,4,6 | sum 13 | ok 8 |
| 2,3,4,6,8 | sum 23 | sum 18 |
| 2,4 | ok 5 | sum 6 |
| 2,4,5 | sum 11 | ok 7 |
| 2,4,5,7 | ok 8 | sum 16 |
| 2,4,5,7,8 | sum 24 | sum 18 |

Both terminal sequences have all interval sums distinct (literal check or direct listing). The archival discrepancy is secondary to the asymptotic and is attributed to the archival transcription, not checked against the inaccessible publisher scan.

The included verifier compares a literal scan against the adjacent formula for 6,000 unit-gap starts; 6,600 start/step AP profiles against the congruence lower and constructive upper certificates; and 312 larger starts (up to ~10^14) against exact BigInt witness sums. Two independent full searches (incremental DFS and rebuilt-prefix-sum BFS) agree on 50 finite optima involving K=2,3,4, exploring 108,455 valid prefixes each. In 45 of 50 cases irregular gaps beat even the best constant-step progression. These 50 are distinct scoped extremal instances, not 50 theoretical proof ideas.

Run `node verify.js`. See [the dated literature gate](LITERATURE.md) and [the iteration ledger](https://github.com/InfinitySpeed/mathematical-results/blob/bf9ed4581ae0d03f1f8f139bbf24034681a38cb5/Open-Problems/2026-12-12/2330-utc-bounded-gap-consecutive-sums/HYPOTHESES.md). No priority beyond the stated bounded literature comparison is claimed.
