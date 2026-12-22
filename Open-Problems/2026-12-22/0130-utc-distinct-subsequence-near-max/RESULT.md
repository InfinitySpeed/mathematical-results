# Exact near-maximum spectra of distinct binary subsequences

Let F_0=0, F_1=1, and F_(j+2)=F_(j+1)+F_j. Count the empty subsequence, and count equal subsequences only once. For length n put M_n=F_(n+3)-1, the [classical maximum](https://doi.org/10.37236/1761). Let a repeat be a letter equal to its immediate predecessor.

**Theorem 1 (exact window and shortest inverse).** For every n>=7, put T_n=F_(n-1)+F_(n-6). In the integer window [M_n-T_n,M_n], exactly the following floor(n/2)+2 distinct counts are attained:
```
M_n,
M_n - F_i F_(n-i)       (1 <= i <= floor(n/2)),
M_n - T_n.
```
An alternating word gives the first. For the middle values there is exactly one repeat, at position i+1 or n-i+1 (the two coincide when i=n-i). The lower endpoint is attained exactly at two repeat positions {3,5} or the reversed positions {n-3,n-1}, with arbitrary first bit. Every attained count has globally minimum word length n. No word with at least three repeats reaches the window.

**Theorem 2 (all fixed-fraction bands).** Set phi=(1+sqrt(5))/2 and rho=1-phi^(-5). For any fixed 0<alpha<=1, every word of length n for which its number of subsequences plus one is at least alpha F_(n+3) has at most
```
1 + 2 floor( log(2/(alpha*phi)) / (-log rho) )
```
repeats. Thus the entire fixed-fraction band has an exact enumeration algorithm polynomial in n (for fixed alpha), with actual lists of attaining words available. For a fixed rational alpha the final test uses integers; the constant repeat cap may be rounded upward with a certified interval if necessary. Neither theorem proves a logarithmic upper bound for every given count.

## Proof of Theorem 1

Use the ending counts x,y with one added to each to include the empty subsequence. Initially (1,1); reading a bit replaces its count by x+y and leaves the other. The total including empty is x+y-1, as in Żak's encoding. After the first bit the sorted pair is (2,1) and the larger component belongs to the latest bit. A switch applies A(u,v)=(u+v,u); a repeat applies B(u,v)=(u+v,v). If a repeat is changed to a switch in the action sequence (possibly changing later literal bits to preserve their switch/repeat status), the sorted pair increases coordinatewise and the final total increases strictly. This follows from u>v after the first bit and both matrices' nonnegative entries. Therefore the minimum defect for at least r repeats occurs among exactly r repeats.

A single repeat at position i+1 loses F_i from the second sorted component there. Propagating through the remaining switches loses exactly D=F_i F_(n-i) in the final total. The adjacent difference for fixed n is
```
F_(i+1) F_(n-i-1) - F_i F_(n-i) = (-1)^i F_(n-2i-1).
```
This follows from the addition law and Cassini's identity, or by the Fibonacci recurrence on n-i. On 1<=i<=floor(n/2), the even subspectrum increases and the odd decreases (two-step difference (-1)^i F_(n-2i-2)). Binet's formula separates them: even i values lie on one side of [phi^n+(-1)^n phi^(-n)]/5 and odd i on the other. For n odd the term phi^(n-2i)-phi^(-(n-2i)) is strictly positive in this half range, and for n even it becomes a sum. Thus the products are distinct apart from reversal, maximum F_(n-1), and minimum F_(n-2), achieved only at i=2 or n-2 for n>=7. In particular for positive indices a,b, F_a F_b>=F_(a+b-2), from the same adjacent difference and symmetry (and direct checks for sums below seven). The equality assertion is used only when a+b>=7.

For two repeats at positions i+1 and i+j+1, write h=n-i-j, so i,j,h>=1. Matrix propagation gives
```
D = F_(i+j) F_h + F_i [ F_j F_(h+1) + F_(j-2) F_h ],
```
with F_(-1)=1 for j=1. The first term is the defect from repeating only the second position. The earlier defect before the second repeat is F_i(F_(j-1),F_(j-2)); apply B and then h-1 copies of A to get the second term.

If j=1, the product lower bound gives D>=2F_(n-2)+F_(n-3)=F_n>T_n. If j>=3, the three nonnegative summands are respectively at least F_(n-2), F_(n-3), and F_(n-6), by the product lower bound. For the last triple product the sum of indices is n-2>=5, so pair the largest index first to avoid a zero intermediate index. Equality in the first lower bound requires h=2 (i+j>=4). Then the middle term is 2 F_i F_j>=2F_(n-4)>F_(n-3), so equality cannot hold. If j=2, subtracting F_(n-1) from D gives G(i,h)=F_iF_h-F_(i-1)F_(h-1), where i+h=n-2. Its adjacent difference is 2(-1)^i F_(h-i-1), and the even-index values increase toward the center (two-step difference 2(-1)^i F_(h-i-2)). Symmetry and adjacent signs show that the minimum is attained exactly at i=2 or h=2 for n>=7, with value F_(n-6); the adjacent midpoint equality represents reversal. This proves T_n and the exact positions. Every three-or-more-repeat word loses strictly more by the monotonicity argument. All single-repeat defects are strictly smaller than T_n because F_(n-6)>0. Finally T_n<F_(n+1)=M_n-M_(n-1), so nothing in the whole window can have a smaller-length representative.

## Proof of Theorem 2

The positive linear functional L(u,v)=phi*u+v satisfies L(Ax)=phi L(x), and L(Bx)<=phi L(x) whenever u>=v. For two consecutive repeat events with k switches between them, the normalized matrix product is phi^(-k-2) B A^k B. The scalar L of this product divided by L(x) is affine in (-phi^-2)^k, because A has eigenvalues phi and -1/phi. Its maximum over k>=0 occurs at k=0 or k=1. At each of these k the ratio is fractional linear in u/v>=1, so it suffices to compare u/v=1 and its limit infinity. Direct substitution gives
```
k=0: (3phi+1)/(3phi+2),   phi^(-2);
k=1: (5phi+2)/(5phi+3),   phi^(-1).
```
The largest is rho=(5phi+2)/(5phi+3). Pair the repeat events in time order; disjoint pairs each give at least this factor loss, and unpaired steps have no gain in normalized potential. Starting with L(1,1)=phi^2 gives L_final<=phi^(n+2) rho^floor(r/2). Since the larger sorted coordinate dominates the smaller, L_final>=(phi+1)(u+v)/2. Also M_n+1>=phi^(n+1), from the potential along maximization and L<=phi(u+v). Combining gives the displayed repeat count and algorithm. The factor rho is best possible for the *two-event inequality* on u>=v>0, attained at u=v and k=1, not asserted to be the sharp global repeat rate.

## Verification and limits

The compressed two-repeat formula and equality characterization were checked on 551,280 triples of lengths 7–150 (288 equality triples). Direct ending-count enumeration tested 524,224 words with fixed first bit, all lengths 7–19, with 107 counted near-window values across lengths. Literal subsequence sets independently replayed 960 of those words. A separately implemented exact Q(sqrt(5)) sign comparison checked 16,095 gap/ratio controls for the two-repeat inequality. These are controls, not finite substitutions for the proofs.

The minimum for arbitrary counts outside these windows, and the general logarithmic upper bound, are not settled. No priority claim is made for the known recurrence, maximum, or general continuant formulation.
