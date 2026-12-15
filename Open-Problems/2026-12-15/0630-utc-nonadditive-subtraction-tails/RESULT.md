# Exact eventual periods in a four-parameter nonadditive subtraction family

Let $a,k,r,s$ be integers with $k\geq1$, $r\geq1$, $s\geq0$, and $2r+s\leq a$. Consider ordinary normal play on a nonnegative heap with allowed subtractions
$$
a,\qquad b=(2k+1)a+r,\qquad c=(2k+2)a-s.
$$
Here $a<b<c$ and $c<a+b$. Define $L=(2k+4)a-s$ and $p_0=b+c$. The full Sprague–Grundy sequence has **least preperiod $L$**. Its **least eventual period** is $p_0$, except when $k=1$ and $2r+s=a$, when it is $2a+r=p_0/3$. The binary win/loss sequence has **least preperiod $L-a$** and the same least eventual period. In particular these are all non-pure cases. Even at arbitrarily large $b/a$, the formulas apply without a finite cutoff. This proves Ward's [Conjecture 1, case II](https://arxiv.org/html/1606.04029#S2) in the stated region, not generally. It gives the full words as well as both thresholds.

For example, $(a,b,c)=(12,38,45)$ has least nimber preperiod 69 and period 83. At the exceptional boundary $(12,37,38)$ these are 62 and 25, rather than 75 for the period. Its win/loss preperiod is 50.

The initial additive target was already solved by [McBee, Hexagon 2612.01256v1, Theorem 1.5](https://hexagonmath.org/2612.01256v1). This theorem instead concerns the different nonadditive eventual regime: [Manabe's recent classification](https://arxiv.org/abs/2609.05358v3) addresses pure periodicity, not the positive thresholds proved here. Ward reports exhaustive period checks through largest move 4096; those finite computations were not treated as a baseline to outdo merely by retesting. No earlier all-parameter formula for this regime was located in the checked primary sources; no absolute priority claim is made.

## 1. The candidate words

Write $X=r+s$, $Y=a-r-s$, and $Z=a-2r-s$. A superscript on a symbol means repetition; juxtaposition means concatenation. Set
$$
A=0^a1^a,\qquad B=1^X2^Y0^X3^Y.
$$
The word is $UV^\infty$, where
$$
U=A^{k+1}2^{a-s}0^X3^Y,\qquad
V=B^{k-1}1^X2^Y A\,2^r A^k2^Y0^{2r+s}3^Z1^r.
$$
The lengths are $L,p_0$ as above. Exponent zero means the empty word. We verify the recurrence by an exact interval certificate with a separate direct replay.

## 2. Finite interval certificate and reduction in k

It suffices to check mex at the integer heaps $0\le x<L+p_0+c$. For larger heaps, compare with $x-p_0$. Each of its three predecessors is in the periodic tail, so induction extends the check. Compute the word $UVV$ and lists of its run boundaries translated by $0,a,b,c$. Before the first boundary in a predecessor list that move is unavailable, rather than a move to a zero nimber. On each half-open interval of the merged boundary lists all four symbols are constant. The boundary $L+p_0+c$ is included in the comparison lists only to stop the check at the specified point.

Let $Q=2(k-1)a$. Write $A^{k+1}=A^{k-1}A^2$, $A^k=A^{k-1}A$, and regard each $A^{k-1}$ and $B^{k-1}$ as one periodic segment of length $Q$ and period $2a$ (both $A$ and $B$ have length $2a$). The remaining segments are constant-symbol runs. Each endpoint of a segment of $UVV$ and each translated endpoint is of the form $hQ+t$, with $h$ an integer and $t$ independent of $k$ at fixed $a,r,s$. The cutoff $L+p_0+c$ has the same form. In these lists $0\leq t\leq25a$: the unsubtracted base lengths at $k=1$ are at most $6a$ for $U$, less than $7.5a$ for $V$, and at most $4a$ for a shift. Consequently for $k\geq15$ the endpoints sort first by $h$, then by $t$; an interval between two consecutive groups of different slopes has length at least $28a-25a=3a$. Groups with the same slope simply translate by multiples of $2a$ as $k$ changes. Within any open-length half-open interval of this partition, each of the four symbols is either constant, unavailable, or a fixed function of the heap residue modulo $2a$; the phase is independent of $k$ because $Q$ is a multiple of $2a$. For different slopes the interval contains every integer residue modulo $2a$. For the same slope the interval translates without changing the attainable residues. Thus the set of attainable four-symbol configurations at each local interval for $k\geq15$ is already exhibited at $k=15$. This proves that checking $1\le k\le15$ is enough; it is not an empirical extrapolation.

At fixed $k$, normalize by $a$, using $u=r/a,v=s/a$. The closed triangle is $u,v\ge0$, $2u+v\le1$; the intended domain excludes $u=0$. Every translated run endpoint is affine in $u,v$ with integer coefficients. Boundaries can reorder only on an equality line between a pair. The exact rational arrangement has just two interior cuts,
$$
1-2u-2v=0,\qquad 1-3u-2v=0,
$$
giving the following three closed triangles (coordinates are $(u,v)$):
$$
\begin{array}{c|c}
(0,0),(1/3,0),(0,1/2)&(1/9,1/6)\\
(1/3,0),(1/2,0),(0,1/2)&(5/18,1/6)\\
(0,1/2),(1/2,0),(0,1)&(1/6,1/2)
\end{array}
$$
The right column gives the barycenter. The compact replay checks every pair of endpoints at the three vertices of every closed triangle; an affine difference with no opposite signs at those vertices cannot reverse in the interior. It then uses a direct array mex calculation at the listed barycenters (scaled by a common denominator), checking the full finite recurrence window against the candidate. At a boundary some intervals may collapse but a positive-length interval cannot introduce a new word of four symbols: same-order endpoints still have that order weakly and the available symbols are read on half-open intervals. More explicitly, any positive-length interval has its bounding endpoint difference strictly positive somewhere, hence also at the barycenter of the same triangle, and the same relative order of every distinct endpoint there. This also covers $s=0$ and $2r+s=a$. The separate arrangement implementation enumerates rational faces and verifies mex directly on each merged interval. Neither check assumes Ward's assertion, a floating-point order, or a fixed large empirical sample.

## 3. Least periods and preperiods

If $Z>0$, the circular word $V$ has one and only one run of 2s of size $r$; every other run of 2s has size $Y>r$. Thus no nontrivial cyclic rotation preserves $V$, and $p_0$ is its least period. The binary version has one and only one zero run of length $2r+s$, different from $X$ and $a$, giving the same conclusion.

If $Z=0$ and $k=1$, the circular word $V$ is a rotation of $(0^a1^a2^r)^3$. Its least period and that of its binary image are $2a+r$. If $Z=0$ and $k\ge2$, the $k-1$ runs of 3s in $V$ form one consecutive sequence of equally spaced 3-runs followed by a unique longer gap (for one run, the sole cyclic gap is that marker). In fact each gap between successive 3-runs within the initial $B^{k-1}$ has length $2X+Y=2a-Y$, while the wraparound gap passes through the explicit $A$ runs and is strictly larger. This rules out a nontrivial cyclic period. For the binary sequence the $k-1$ short zero runs of size $X=a-r$ form a nonempty consecutive block of short runs among longer zero runs of size $a$, so there is exactly one cyclic short-to-long transition. Again $p_0$ is least.

Finally $U$ ends in a 3 and $V$ ends in a 1. At position $L-1$ the nimbers therefore disagree with the periodic extension, proving the least nimber preperiod. For win/loss, compare the suffixes immediately before the seam: both have a nonzero run of length $Y$ (the tail combines $3^Z1^r$) preceded by zeros. Before the seam in $U$ that zero run has length $X$ and in $V$ it has length $X+r$. At the preceding position $U$ still has a nonzero 2. Thus exactly the last $X+Y=a$ win/loss symbols of the prefix agree, giving least binary preperiod $L-a$. These tests of the periodic extension are valid even if an earlier proposed preperiod came with a different period: any eventual period of a primitive tail is a multiple of its least one and fixes the same backward extension.

## 4. Replay and scope

The [arrangement replay](verification/interval-certificate.js) reports 45 rational chambers, 150 parameter-face representatives and 22,260 interval mex checks. The [independent fixed-triangle replay](verification/direct-certificate.js) checks 7,226,880 breakpoint comparisons and 45,705 direct recurrence values at the centers. It additionally compares both types of least period and seam against 11,580 wide and high-k controls (24,115,480 recurrence values). Numeric controls are supplementary; the all-parameter result rests on the interval and repetition arguments above. No claim concerns the complementary region $2r+s>a$ or all of Ward's conjecture.
