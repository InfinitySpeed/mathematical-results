# Stronger main theorem: full middle-gap interval for arbitrary fixed seed, all alphabets

For every q>=2, every arbitrary fixed finite q-ary fix-free seed C with max length <=m, every k>=2m and L=k+d with m<=d<=k-m, and all r,s>=0 integers satisfying K(C)+r q^-k+s q^-L<=3/4, C extends unchanged to these two new layers. This closes the full explicit Mergen proportional-gap open region when both d>=m and b=k-d>=m, strictly subsumes the longer-overlap regime. Mergen already proves d>=b, and the new range is m<=d<b with b>=m. It does not cover b<m or d<m, nor solve all length profiles.

## Setting
p=K(C),u=1-p,e=1/2-p, b=k-d, Q=q^b, M=u q^d (integer). Mergen residual identity for k>=2m,d>=m: sufficient to choose r length-k words D such that overlap count O(D)=sum over length-b contexts z of out_D(z) in_D(z) is >=floor((2ea-e^2)q^L), a=r q^-k. This uses exact counting of concatenation of the two k-ends sharing z, and is valid even if b>d. Products count L-words, not k-word matrix cells. Treat each allowed k-word as directed edge from its prefix_b to suffix_b. If d<b then each ordered context pair has at most one edge (prefix and suffix overlap determines the entire k-word), so at most one loop at each context. This matters for partial-cross arithmetic.
Because b,d>=m, any context z with prefix allowed has M outgoing arcs (append d-block whose outer suffix allowed), any with suffix allowed has M incoming. Let C_*={contexts allowed both}; size C>=2eQ. Total allowed k-word arcs =uQM. If p>=1/2, Mergen identity immediately suffices. Empty seed p=0 is known exact two lengths for all q; credit Harada–Kobayashi 1999/Gao–Shan. In the remaining new regime d<b, b>=2 and Q>=4.

## Operation and early p>=1/3
A cross at common context z consists of all its incoming and outgoing arcs. Filling it gives contribution M^2. A full cross costs at most 2M additional edges. If only R<=2M further edges can be used, greedily balance its in/out counts: add an available edge to side with lesser count until R used or all filled; if that side is saturated both are saturated, or it already has at least R/2. Any shared edge adds to both counts. The resulting product is at least floor(R^2/4). More explicitly, among all subsets of R available cross edges, prioritize any common arc and otherwise choose from the currently less-used side, ensuring both counts either >=floor(R/2) and one >=ceil(R/2), or already large due to prior edges. Full-cost limit includes previous arcs.

Process crosses until one cannot be filled with remaining budget; fill it partially, or if all common crosses filled, add arbitrary other words. If exhausted, O(D)>=CM^2 hence O/q^L>=2e u^2>=2ea-e^2. Otherwise at least floor(r/(2M)) fully filled (since costs <=2M), and if exactly that many, remaining R>=r mod 2M. Therefore O(D)>=floor[t M^2 + (r-2Mt)^2/4] with t=floor(r/(2M)). If r<=2M this is floor(r^2/4), normalized continuous lower a^2Q/4>=a^2>=2ea-e^2. If r>=2M, continuous lower normalized is >= u a/2-u^2/(4Q). For p>=1/3, e<=1/6, u/2-2e>=0; subtract target and use a>=2u/Q to lower bound by e^2+(3u^2/4-4ue)/Q. For Q>=4 this is nonnegative: if numerator >=0 trivial, otherwise replace Q by 4 and multiply by4 to get (3/4)(e-1/6)(e-3/2)>=0. Integer flooring is safe because the required count is floor(target in arc units). Thus p>=1/3 entirely resolved (including p>=1/2 already known).

## Remaining p<1/3, p>0: cross-averaging and partial completion
Define integers j=pQ>=1, c=Q-2j=2eQ, N=Q-j=uQ=c+j. Then 1<=j<c (since 3j<Q). Actual common count C is in [c,N]. Its internal arcs D_CC>= (2C-N)M by inclusion-exclusion of arcs outgoing from common vs arcs incoming to common. For t common contexts chosen uniformly from C, expected full-cross union size <=2Mt-D_CC*t(t-1)/(C(C-1)); loops only increase expected intersection. Consequently some t-subset T has cross union size at most M B_t where
 B_t=2t-(2c-N)t(t-1)/(c(c-1)).
Reason: function (2C-N)/(C(C-1)) nondecreasing for integer C between c and N, difference 2(N-C-1)/(C(C-1)(C+1))>=0 for C<=N-1. All denominators positive (Q>=4, e>1/6 -> c>=2).

Let target normalized by M^2 be lambda=(2ea-e^2)Q/u^2; if <=0 arbitrary D. Otherwise lambda<=cQ/(2N)<3c/4 from a<=3/4-p=e+1/4. Let t=floor(lambda), f=lambda-t, r0=r/M=aQ/u=lambda N/c+cQ/(4N). Note t<c.

**Full feasibility.** Put z=j/c in (0,1) and A=(1+2z)/(4(1+z)). Set F_t=tN/c+cQ/(4N)-B_t=cA-(1-z)t(c-t)/(c-1). Since t(c-t)<=c^2/4,
 F_t >= j(2+z)/(4(1+z)) -(1-z)c/(4(c-1)) >0.
Indeed first >=3j/8 and second <=1/4 (j>=1). Thus full t crosses always fit strictly below r. If f=0 done. Otherwise select T minimizing cost, normalized cost z0<=B_t, remainder R=r-M z0 is a positive integer.

**Partial completion criterion.** Among C-t unselected common contexts, average normalized additional cost of a full cross <=2(N-z0)/(C-t) <=2(N-z0)/(c-t), since each edge not already in union counts in at most two crosses. If some cross has new cost ell<=R+(1-f)M, append min(R,ell) of its previously absent edges. If ell>R, prioritize its possible unique loop first (R>=1), so every still missing edge contributes to at most one missing in/out count. Then sum missing incoming+outgoing <= ell-R <=(1-f)M. Product in*out=(M-missing_in)(M-missing_out)>=M^2-M*(missing_in+missing_out)>=f M^2. If ell<=R, product M^2>=fM^2. In both cases total overlap >=lambda M^2; fill unused arbitrary slots. The sufficient averaged criterion is
 2(N-z0)/(c-t) <= r0-z0+1-f.
For c-t>=2 the worst z0<=B_t is z0=B_t (difference derivative -1+2/(c-t)<=0). Using r0=tN/c+cQ/(4N)+f N/c, RHS-B_t+... increases in f (N/c>=1), so sufficient is
 D_t := F_t+1-2(N-B_t)/(c-t) >=0.

For c>=28, use the identity (N-B_t)/(c-t) = 1+z -(1-z)t/(c-1). Thus
 D_t=c A-1-2z-(1-z)t(c-t-2)/(c-1)
 >= j(2+z)/(4(1+z))-1-2z+(1-z)(3-1/(c-1))/4
 >= j(3/8-11/(4c))-1/4-1/(4(c-1)) >0.
Last inequality follows c>=28,j>=1. Also c-t>c/4>=7. This resolves all c>=28.

## Small c<28 exact finite certificate
Since c>Q/3, Q<84. Therefore q<=9, b<=6, and d<b finite. Integer j=pQ is a positive multiple of q^(b-m), with 3j<Q. Enumerate all possible q,b,m,d,j,r within constraints (no actual seeds needed), including the previously solved b>=2m. For each, exact rational tests:
- lambda<=0: trivial.
- full ceil(lambda) crosses if B_{t+1}<=r0 and t+1<=c; if f=0 full t suffices.
- direct partial if (r0-B_t)^2>=4f with nonnegative remainder (rounded overlap suffices).
- averaged partial if r0>B_t, c-t>=2 and 2(N-B_t)/(c-t)<=r0-B_t+1-f.
All 48,942 choices across 77 parameter profiles pass: 13,740 trivial, 35,124 full, 4 integer, 68 direct, 6 averaged. No floating point. Both verify_cross_small.js and verify_cross_independent.js replay the certificate independently. 
The theorem is general for arbitrary fixed seed, no construction-specific condition other than the stated gap. Iterating from any known three-layer seed now yields arbitrarily many exact-3/4 profiles with consecutive **pairs of new lengths as close as m** once k>=2m, a genuine extension of Mergen's former d>=k/2 band, e.g. initial max m and subsequent k=2m+1,L=3m+1 (d=m,b=m+1; d<k/2). 
