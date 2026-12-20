# Counting Type-(A) failures of the large-gap swap

## Statement

Let \(\mathbb N_0\setminus S\) have size \(g\) for a numerical semigroup \(S\), write \(m\) for its least positive element, and \(F_k\) for its \(k\)-th largest gap. For \(g\ge k\ge2\) take the natural domain \(m\le g-k+1\) of Serradilla–Merinero's transform. Count a type-(A) failure when \(2F_k\) is a gap, whether or not a type-(B) failure is also present. Let that count be \(a_k(g)\). Then
\[
a_2(g)=0,\qquad
a_k(g)=\frac{g^{k-2}}{2(k-3)!}+O_k(g^{k-3})\quad(k\ge3).
\]
For each fixed \(k\ge3\), \(a_k(g)\) is eventually a quasipolynomial of degree \(k-2\). The leading coefficient is the same on all residues. We give an exact enumeration with \(k-2\) bounded integer variables, and closed formulas at \(k=3,4\). This answers the second clause of [Serradilla–Merinero, Question 8.2](https://arxiv.org/html/2612.26281v1#S8). It does not answer the whole-orbit clause or count all failures of the swap.

## Exact compression to \(r=k-2\) integers

Put \(f=F_k\). Let \(U\) be the positive nongaps below \(f\), and set \(a=|U|\). If \(u\in U\), then \(2f-u\) is a gap, because otherwise adding it to \(u\) would give the gap \(2f\). The forced large gaps \(2f\) and \(2f-U\) are distinct. There are exactly \(k-1\) gaps above \(f\), so \(a\le k-2\). Also
\[
g=f-a+(k-1),\qquad f=g-k+1+a.
\]
If \(a=0\) then \(m>f=g-k+1\), outside the natural domain. Otherwise \(m=\min U\), and the domain is \(\min U\le f-a\).

For every large gap \(z>2f+1\), each integer \(x\in[f+1,z-f-1]\) has the property that \(x\) or \(z-x\) is a large gap. Each of the \(k-1\) available large gaps covers at most two such integers, so \(z\le 2f+2k-1\). Hence choose \(a\) distinct sorted \(u_i\) in \([1,f-1]\) and \(b=r-a\) distinct sorted free gaps \(w_i\) in \([f+1,2f+2k-1]\), avoiding collisions with the forced gaps. Below \(f\) the nongaps are exactly \(U\); \(f\) is a gap; above it the gaps are precisely
\[
L=\{2f\}\cup (2f-U)\cup \{w_1,\dots,w_b\}.
\]
This determines the set with no overcount. Accept it if the following checks pass:
1. Each sum of two elements of \(U\) at most \(f\) belongs to \(U\); no sum of two elements of \(U\) is in \(L\).
2. For \(z\in L\) and \(u\in U\), if \(z-u>f\) then \(z-u\in L\).
3. For each \(z=2f+j\in L\) with \(j\ge2\), for each \(1\le t<j\) at least one of \(f+t,f+j-t\) belongs to \(L\).

These are exactly the three possibilities for a pair of positive summands of a gap. All other sums are allowed by construction. The number of free integers is \(r\); both \(f\) and the eventual conductor are \(O_k(g)\). This yields an elementary polynomial-time exact enumerator at each fixed \(k\).

These tests form a finite Boolean combination of affine integer comparisons in \(g\) and the \(r\) variables, because \(a,b\) and the high offsets \(j\le2k-1\) range over finite sets. Applying [Woods's Presburger counting theorem](https://arxiv.org/abs/1211.0020) gives eventual quasipolynomiality for the single parameter \(g\). No estimate for its general period is needed.

## Leading term

In each \(a,b\) class ignore a union of finitely many affine hyperplanes and bounded-width coordinate strips. Each such set contains \(O_k(g^{r-1})\) candidate tuples because at least one of the \(r\) bounded coordinates is determined up to a constant by the rest. The following exact comparisons outside that exceptional set are sufficient:
\[
 f/2<u_1<\cdots<u_a<f,\qquad f<w_1<\cdots<w_b<f+u_1.
\]
They are generically necessary too. If \(u_1\le f/2\), closure forces \(2u_1\in U\), an affine equality. If a free gap \(w>f+u_1\), then \(w-u_1>f\) must be a large gap; equality to one of the forced or free gaps imposes a nontrivial affine equality. A free gap equal to \(f+u_1\) is itself a hyperplane, and free gaps above \(2f\) are in a bounded-width strip. The natural domain omits only a strip near \(u_1=f\).

Conversely, inside the displayed region, sums of two small nongaps are \(>f\) and can hit a large gap only on a finite union of proper affine hyperplanes. At each forced gap \(2f-u_i\), subtracting any small nongap produces a value \(<f\), so no mixed pair can create that gap. At \(2f\) every small partner has its complement forced as a gap. For a free gap the displayed upper bound itself forbids a mixed pair. Two large positive nongaps cannot hit \(L\), since all entries of \(L\) are at most \(2f\).

For the leading term replace all \(f=g-k+1+a\) by \(g\) in these inequalities, shifting only bounded-width strips. Set \(v_i=w_i-g\); all \(v_i<u_1\) and are positive. Choose an \(r\)-subset from \([1,g-1]\) and mark an element in \((g/2,g)\). The mark is \(u_1\), elements smaller are \(v_i\), and elements above it are the remaining small nongaps \(u_i\). There is an exact bijection between this template and all \(a\ge1\) generic inequality classes for the common parameter \(g\). Hence the combined generic count is
\[
(g-1-\lfloor g/2\rfloor)\binom{g-2}{r-1}
= \frac{g^r}{2(r-1)!}+O_k(g^{r-1}).
\]
All error terms are lower order, proving the claimed coefficient. The argument does not only construct a sparse subfamily.

## Two exact formulas

For \(k=3\), \(r=1\), \(f=g-1\). The sole small nongap satisfies \(f/2<u<f\) and \(3u\ne2f\). The first inequality is forced by the sum \(2u\), and the discarded equality is precisely the collision of \(2u\) with \(2f-u\). Therefore for \(g\ge4\)
\[
a_3(g)=f-1-\lfloor f/2\rfloor-\mathbf 1_{3\mid f}.
\]
It is zero at \(g=3\). The eventual minimal quasiperiod is six.

For \(k=4\), \(g\ge17\), let \(f=g-2\), \(t=g-1\), \(L_x=\lfloor x/2\rfloor+1\), \(n_x=x-L_x\), and \(H_t=t-1\). Define
\[
\begin{aligned}
A_f&=\sum_{u=L_f}^{f-1}(u-2)-\mathbf 1_{3\mid f}(2f/3-2),\\
B_t&=\binom{n_t}{2}-\mathbf 1_{3\mid t}(n_t-1)
-\max(0,\lfloor(2t-1)/3\rfloor-L_t+1)\\
&\quad-\max(0,\min(H_t,\lfloor(2t-L_t)/2\rfloor)
                  -\max(L_t,\lfloor2t/3\rfloor+1)+1)\\
&\quad+\lfloor(t-1)/2\rfloor-\lfloor t/3\rfloor-\mathbf 1_{5\mid t}.
\end{aligned}
\]
Then \(a_4(g)=A_f+B_t\). Here is a derivation to avoid relying on interpolation.

* One small nongap \(u\) and one free high gap: \(f/2<u<f\), \(3u\ne2f\). A free gap above \(2f\) would have to be \(2f+u\) by the mixed-sum test, but \(u\ge8>2k-1\) for \(g\ge17\). Hence the free gap is in \([f+1,f+u]\), excluding exactly \(2u\) and the already-forced \(2f-u\). This gives \(u-2\) choices.
* Two small nongaps \(u<v\) and no free gap: if \(u>t/2\), every pair in \([L_t,H_t]\) works except pairs containing \(2t/3\) and solutions of \(2u+v=2t\) or \(u+2v=2t\). These three excluded sets are disjoint, and the two linear equations give the two maximum terms. If \(u\le t/2\), closure below the threshold forces \(v=2u\) and \(t/3<u<t/2\). Above the threshold the sole extra forbidden equality is \(5u=2t\), giving the final line.

This formula is eventually quasipolynomial with period dividing 60 directly from the floors. The deterministic residue replay establishes that 60 is the minimal period, by comparing the full coefficient pairs for each divisor of 60 after the maximum terms have stabilized. In particular, even at \(k=3,4\) the count itself is not a single eventual polynomial: polynomial magnitude and exact polynomiality are different statements.

## Reproduction and limits

The proof is analytic. Auxiliary checks compare an independent enumeration of the numerical semigroup tree through genus 16 with direct gapset closure and the compressed three-condition test. All 74 small parameter cells and 84 larger exact \(k=4\) checks agree. The tree population at genus 16 is 4,806. The test file also records larger counts, including \(a_4(100)=4552\), \(a_5(100)=208502\). No extrapolation to type-(B) events, to varying \(k\) with uniform error, or to actual whole-orbit stabilization is made.
