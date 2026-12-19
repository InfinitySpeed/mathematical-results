# Exact eventual rational modes for weighted binomial partial sums

For \(w>1\), let \(R(w,m)\) be the largest index maximizing \(w^{-r}\sum_{j=0}^r\binom mj\), \(0\le r\le m\). Put \(d=w-1\) and \(c_*=2+2/d\).

1. **Every real weight, every size:** \(R(w,m)\le U(w,m)=\min\{m,\lceil(m+c_*)/(w+1)\rceil-1\}\). This never exceeds Glasby's checked upper bound (capped by \(m\)). For \(w=3/2\) it improves it for every \(m\equiv4\pmod5\) with \(m\ge4\).
2. **Every rational weight, eventually, with an explicit cutoff below:** for coprime \(p>q\ge1\),
   \[
   R(p/q,m)=\left\lfloor\frac{qm+\lceil 2pq/(p-q)\rceil-1}{p+q}\right\rfloor.
   \]
   The maximizing index is unique in this range. This proves the rational assertion in [Glasby v1, §6](https://arxiv.org/html/2612.27894v1#S6), with explicit residue formulas and a specified cutoff. In particular there is no need to change the rounding rule on the exceptional integer phase.
3. **All sizes for \(w=3/2\):** set \(V=\lfloor(2m+11)/5\rfloor\) and \(T=(80,21,217,38,14)\) indexed by \(m\bmod 5\). For \(m\ge3\), the mode is \(V\) if \(m\ge T_{m\bmod5}\), and \(V-1\) otherwise. At \(m=0,1,2\) the modes are \(0,1,1\). All modes are unique. Thus the paper's proposed contiguous range \(m\ge213\) holds and 213 is best possible; \(m=212\) has mode 86, not 87.

## The exact integral and its one crossing

Write \(S_m(r-1)=\sum_{j=0}^{r-1}\binom mj\). An index \(r\in[1,m]\) satisfies \(r\le R\) exactly when \(S_m(r-1)/\binom mr\le1/d\). This is the known monotone one-step comparison (Glasby, Lemma 2.1). For strict comparisons at \(r\) and \(r+1\), \(r\) is the unique mode.

For \(1\le r\le m\), differentiating the finite binomial CDF gives
\[
\frac{d}{dz}\sum_{j=0}^{r-1}\binom mj z^j(1-z)^{m-j}
  =-r\binom mr z^{r-1}(1-z)^{m-r}.
\]
Integrate from \(1/2\) to \(1\) and change variables to obtain
\[
\frac{S_m(r-1)}{\binom mr}
 =r\int_0^1(1-y)^{m-r}(1+y)^{r-1}\,dy .
\]
Set \(c=(w+1)r-m\) and \(v=-w\log(1-y)-\log(1+y)\), strictly increasing from 0 to infinity. Its derivative is \((d+(d+2)y)/(1-y^2)\), so the ratio equals
\[
r\int_0^\infty e^{-rv} F_c(y(v))\,dv,\qquad
F_c(y)=\frac{(1-y)^{1-c}}{d+(d+2)y}.
\]
This integral also makes sense for real \(r>0\) whenever \(c<wr+1\). Its comparison with \(1/d\) is the sign of the Laplace transform of \(F_c-1/d\), since \(F_c(0)=1/d\).

The logarithmic derivative in \(y\) has the sign of the affine function
\[
d(c-c_*)+c(d+2)y.
\]
If \(c\le1\), \(F_c(y)<1/d\) for \(y>0\), directly from the quotient. If \(c\ge c_*\) in the domain, \(F_c(y)>1/d\) for \(y>0\) even at the boundary \(c=c_*\), disproving any upward rounding there. This yields the all-real upper bound, since every \(r\ge(m+c_*)/(w+1)\) fails the comparison strictly. For the public comparison put \(k_0=\lceil w-c_*\rceil\); the checked public ceiling is \(\lceil(m-k_0)/(w+1)\rceil\), and \(c_*<w+1-k_0\) gives the claimed inequality after rounding and clipping.

For \(1<c<c_*\), \(F_c\) first strictly decreases and then strictly increases to infinity, crossing \(1/d\) once at \(y_0>0\). Write \(v_0=v(y_0)\), and let \(L(r)=\int e^{-rv}(F_c-1/d)dv\). For \(r'>r\) in the domain,
\[
L(r')<e^{-(r'-r)v_0}L(r).
\]
Indeed the negative part is reweighted by strictly more than the displayed factor and the positive part by strictly less. Thus on a fixed \(c\) ray a strictly admissible index stays strictly admissible at every larger \(r\), and a strictly inadmissible index stays strictly inadmissible at every smaller \(r\) in its domain. Equality can occur at most once on such a ray.

## Continuous boundary and its first correction

For each real \(r>0\) there is a unique \(c(r)\) in \(1<c<\min(c_*,wr+1)\) with integral ratio exactly \(1/d\). The integral increases strictly with \(c\); at the domain endpoint \(wr+1\) it diverges, while at \(c=c_*\) (when inside its domain) it is strictly above \(1/d\). The one-crossing inequality at \(c(r)\) shows \(c(r')>c(r)\) for \(r'>r\). The limit is \(c_*\), as can be seen quantitatively below. This gives a monotone rounding boundary valid for irrational weights as well.

Fix \(w>1\) and \(c\) in a compact neighborhood of \(c_*\). At \(v=0\),
\[
F_c(y(0))=1/d,\qquad
\frac{dF_c}{dv}(0)=\frac{c-c_*}{d^2},\qquad
\frac{d^2F_{c_*}}{dv^2}(0)=\frac{A+A^2}{d^3},\quad A=1+2/d .
\]
Use Taylor's theorem on a fixed small \(v\)-interval and integrate against the exponential density \(r e^{-rv}\); outside that interval \(F_c(y(v))\) grows at most exponentially at a fixed rate over the compact \(c\)-range, so the tail is exponentially small. The resulting comparison equals
\[
\frac{c-c_*}{d^2 r}+\frac{A+A^2}{d^3r^2}
+O_w\!\left(\frac{|c-c_*|}{r^2}+\frac{1}{r^3}\right).
\]
For \(c\) just below \(c_*\) the first term eventually dominates, so the root belongs to this neighborhood and tends to \(c_*\). Substituting its zero first shows \(c(r)-c_*=O(1/r)\), then yields
\[
c(r)=c_*-\frac{2w(w+1)}{(w-1)^3r}+O_w(r^{-2}).
\]
This correction is about the continuous boundary, not a claim that the real-weight integer optimizer always follows naive rounding for arbitrarily close phases.

## Explicit rational cutoff

Write \(w=p/q\), so \(c\) lies on the grid \(q^{-1}{\mathbb Z}\). Define the gap
\[
g=c_*-\frac{\lceil qc_*\rceil-1}{q}>0,
\quad K=\frac{2(3+8/d)}{d^2}+\frac2d .
\]
For example, the formula and uniqueness hold whenever the integer candidate
\(u=\lceil(m+c_*)/(w+1)\rceil-1\) satisfies \(u>\max\{3,c_*/d,2(c_*-5)_+/d,K/g\}\). This is a fixed explicit finite cutoff; an input-only sufficient condition is \(m>(w+1)(1+\max\{3,c_*/d,2(c_*-5)_+/d,K/g\})\).

To verify it, set \(r=u\); the cutoff ensures \(1\le r\le m\), and \(c\le c_*-g\). Use the prior continued fraction at \(r-1\) (Glasby v1 (2), (3)), written \(r h_m(r)=m-2r+2+H\), where \(h_m(r)=\binom mr/S_m(r-1)\) and \(H\) is bounded below by
\[
H_2=\frac{2(r-1)}{dr+5-c+4(r-2)/(dr+8-c)}.
\]
The assumed cutoff ensures positivity of every denominator and also \(dr+8-c\ge dr/2\). If \(c\le2\), \(2-c+H>0\). Otherwise \(H_2\ge 2(r-1)/(dr+3+8/d)\), so \(2/d-H\le K/r<g\). Thus in either case \(2-c+H>0\), equivalently \(h_m(r)>d\). At \(r+1\) the all-real upper-bound proof gives a strict failure if the index exists. Finally \((p+q)r<qm+qc_*\) is equivalent to \((p+q)r\le qm+\lceil qc_*\rceil-1\) on the integer lattice, proving the displayed rational formula. The asymptotic expansion gives another qualitative proof of eventuality; the finite cutoff uses the quantitative continued fraction.

## Complete \(3/2\) table: 15 exact signs and a monotonicity proof

For each phase the table lists the first \(m\ge3\) in that phase, with the comparison tested at \(V-1\), then the last failure for \(V\), then the first success for \(V\). The comparison sign is that of \(2\binom mr-S_m(r-1)\).

| \(m\bmod5\) | First \(m\) at \(V-1\): + | Last \(m\) at \(V\) with − | First \(m\) at \(V\) with + |
|---:|---:|---:|---:|
| 0 | 5 | 75 | 80 |
| 1 | 6 | 16 | 21 |
| 2 | 7 | 212 | 217 |
| 3 | 3 | 33 | 38 |
| 4 | 4 | 9 | 14 |

Exactly checked by multiplicative binomial recurrence and independent Pascal addition. On each phase, moving \(m\) up by 5 increments \(V\) by 2, keeping \(c=5r/2-m\) constant for either tracked index. Apply the integral's forward and backward strict signs. Ahead of \(V\) the global upper comparison is always strict. This proves the formula on all inputs and uniqueness, including finite exceptions to the ultimate formula. Independently, the sixth continued-fraction truncation has a strictly positive coefficient certificate after translating each of the five starts \(213,\ldots,217\) by \(5t\), and by replacing the candidate by \(r+2t\). See the two exact replayers.

**Scope and provenance.** The exact comparison, continued fraction and integer-weight cases are prior work. What is proved here is the stronger global curved threshold, the explicit general rational formula with a cutoff, and the complete \(3/2\) mode table including the sharp 213 threshold. No first-discovery claim beyond the sources in the contemporaneous baseline; no claim that an elementary exact integer formula has been obtained for all real weights.
