# Optimal joint time and space

For $E=2^m$, $d=\lceil\sqrt{3(2E+1)}\rceil$ and $m\ge1$, the exact deterministic factory for $f_m(p)=1/[2(1+E(2p-1)^2)]$ below uses $O(d)$ charged transient states, halts almost surely throughout $0<p<1$, and uses $O(d^2)=O(E)$ expected original tosses uniformly on $[1/4,3/4]$. Every exact factory, even with unbounded state, needs $\Omega(E)$ expected tosses at $p=1/2$. The known $\Omega(d)$ state bound and our matching time bound are simultaneous. Neither exact state minima nor optimal leading constants are claimed.

## Positive profile and sampler (reused)

Let $z=p/(1-p)$, $N=d+1$, $G(z)=\sum_{k=0}^d z^k$, $u_j=j(d-j)$, $r_j=u_j(d^2+u_j)$ for $1\le j<d$, and
$$
R(z)=\sum_{j=1}^{d-1}r_jz^{j-1},\qquad
\alpha=(1+z)^2R,\qquad
\beta=\big[(2E+1)z^2-2(2E-1)z+(2E+1)\big]R.
$$
[Barritz, Lemmas 5 and 9 and Section 5.3](https://hexagonmath.org/pdf/2612.01252v1#page=8) gives nonnegative coefficients and a finite sampler selecting $(c,k)$ with probability $\alpha_k/V$ for $c=1$ and $\beta_k/V$ for $c=0$, where $V=8R(1)$. It needs $O(d)$ charged states and $O(\log^2 d/[p(1-p)])$ expected original tosses, via exact dyadic gates and uniform lower-order subset medians. Two disjoint copies preserve the route flag at a constant factor. Our verifier implements these gates independently. With $Q(z)=(1+z)^2+E(1-z)^2$, we have $\alpha+\beta=2QR$, $\alpha/(\alpha+\beta)=f_m(p)$.

## Reorder the two stopping experiments

Write $h_i^{(n)}$ for the upper-exit probability of the $+1$ on heads, $-1$ on tails walk on $\{0,\ldots,n\}$ from $i$. The harmonic recurrence gives $h^{(N)}_i=\sum_{r=N-i}^{N-1}z^r/G(z)$, also valid at fairness.

For index $k$ put $j=d-k$. In the usual adjacent coupling from $(j,j+1)$ on $\{0,\ldots,N\}$, until one walk absorbs, the lower position is a single walk on $\{0,\ldots,d\}$ from $j$. Call its lower-exit probability $\ell_j$. On a lower exit the remaining walk is at 1 and must reach $N$; on an upper exit the remaining walk is at $N-1$ and must reach 0. Thus, for $s_L=h^{(N)}_1$ and $s_R=1-h^{(N)}_{N-1}$,
$$
\ell_j s_L+(1-\ell_j)s_R=h^{(N)}_{j+1}-h^{(N)}_j=z^k/G(z).
$$
The identity follows because the walks never reverse their order and the probability of different absorbers is exactly the difference of the two marginals. The cases $j=0,d$ have immediate first-phase routes.

**An attempt.** First choose L or R using a fair bit. Perform its corresponding *endpoint-adjacent* test (success probabilities $s_L,s_R$); on failure restart. **Only after success** sample $(c,k)$, with fresh input, then run the first-phase walk on $\{0,\ldots,d\}$ from $j=d-k$. Output $c$ if that exit agrees with the stored route; otherwise restart.

The pretest is independent of $c,k$. Sampling the index after this test is essential for the state count: the machine never retains an index across an endpoint-adjacent walk. Two endpoint-adjacent walks, two mode-specific coefficient samplers and four copies of the route walk (route and output flag) suffice. Boundary cases are direct edges; no free registers exist. This is $O(d)$ states.

For each fixed $(c,k)$ the two route products sum to its sampler probability times $z^k/(2G(z))$. The attempt therefore terminates with outputs 1 and 0 with respective probabilities $\alpha(z)/(2VG(z))$ and $\beta(z)/(2VG(z))$. Restart gives their exact ratio, namely $f_m(p)$.

## Joint resource proof

Put $\delta=|2p-1|$. The probability of passing the pretest is $\tau=(s_L+s_R)/2=(1+z^d)/(2G(z))$. By symmetry take $z\le1$ for estimates and put $t=1-z$; then $\delta\le t\le2\delta$. Since $G(z)\asymp\min(d,t^{-1})$ (at least a constant fraction of the first that many summands are $\ge1/2$), $\tau\asymp\max(1/d,\delta)$.

The expected exit time from either endpoint-adjacent position of a length-$n$ walk is $O(n)$ uniformly. Reflect so $p>1/2$ and put $r=(1-p)/p$. By stopped drift and the harmonic probabilities, the two means have numerators $n/G_n(r)-1$ and $1-nr^{n-1}/G_n(r)$, divided by $\delta$, with $G_n(r)=\sum_{i=0}^{n-1}r^i$. If $\delta n\le1/2$, then $1-r\le1/n$ and $G_n\ge n/2$; before division by $G_n$ each numerator is at most $n(n-1)(1-r)/2$ by summing geometric differences. If $\delta n>1/2$, then $1-r^n\ge1-e^{-1/2}$, the first numerator is at most $n(1-r)/(1-e^{-1/2})$, and the second is at most 1. At fairness both times equal $n-1$.

From any position on length $d$, the exit time has expectation $O(\min(d^2,d/\delta))$ (use $d/\delta=\infty$ at fairness). Stopped drift gives $d/\delta$; if $\delta d\le1/2$ the potential $j(d-j)$ decreases in expectation by at least $1/2$ per transient step, giving $O(d^2)$, and otherwise the drift bound gives it as well. At each fixed interior bias a streak of $n$ equal tosses has positive probability and forces exit; this ensures the integrability used in these stopped identities. Consequently the expensive route test costs only $O(\tau\min(d^2,d/\delta))=O(d)$ unconditionally within an attempt. The pretest also costs $O(d)$. Initial fair extraction costs $1/[p(1-p)]$ and the coefficient sampler is paid only with probability $\tau$.

For the actual restart acceptance let $\sigma=(\alpha+\beta)/(VG)$, so it is $\sigma/2$. The ratio is symmetric under $z\leftrightarrow1/z$ by palindromicity. For $z\le1$, put $L=\min(\lfloor d/2\rfloor,\lfloor1/(2t)\rfloor+1)$ (the second term is infinite at $t=0$). Then $L\asymp\min(d,t^{-1})$, $z^j\ge1/2$ for $0\le j<L$, and $r_{j+1}\ge d^3(j+1)/2$ on this range. Hence $R(z)\gg d^3L^2$ and $R(z)/G(z)\gg d^3L$. Also $R(1)\le5d^5/16$, and $Q(z)\ge1+d^2t^2/16$ since $d\le4\sqrt E$ for $E\ge2$. Therefore
$$
 \sigma\gg d^{-2}(1+d^2t^2)\min(d,t^{-1})
 \gg\max(1/d,t)\asymp\tau.
$$
The last lower bound is immediate by separating $t\le1/d$ and $t>1/d$. Renewal now gives
$$
 \mathbf E_pT\ll
 \frac{d}{\max(\delta,1/d)}
 +\frac{1/\max(\delta,1/d)+\log^2 d}{p(1-p)}.
$$
The expectation is finite at every interior bias, and $O(d^2)$ on $[1/4,3/4]$. Renewal does not assume the duration of an attempt is independent of whether it succeeds; the event of reaching an attempt depends only on earlier attempts.

## Matching lower bound for every exact factory

Take $p_0=1/2$ and $p_1=1/2+1/(4\sqrt E)$. Their output biases are $1/2,2/5$. If the mean at $p_0$ is infinite the bound is trivial. Otherwise, summing the expected log-likelihood increments of the stopped input word gives $\mathbf E_{p_0}T$ times the single-toss KL divergence: whether a toss is reached is determined before it, and absolute integrability follows from finite mean and bounded increments. Data processing from the stopped word to its output therefore gives
$$
 \mathbf E_{1/2}T\,D_{\rm KL}(\mathrm{Ber}(p_0)\|\mathrm{Ber}(p_1))
 \ge \tfrac12\log(25/24).
$$
The per-toss KL is $-\frac12\log(1-1/(4E))\le1/(7E)$ for $E\ge2$. So $\mathbf E_{1/2}T\ge\frac72\log(25/24)E$. This covers unbounded-state algorithms as well. The separate state lower bound is the positive-polynomial sector obstruction already used by Barritz. Combined, these establish optimal orders for both central input time and finite state count.

## Endpoint-sensitive wrapper: one machine with an all-bias bound

A wrapper gives an exact $O(d)$-state factory satisfying the uniformly valid envelope
$$
 \mathbf E_pT=O\bigl(d^2+1/[p(1-p)]\bigr)\qquad(0<p<1).
$$

Use the compact bounded-run **word** factory of [Barritz, Sections 3–4](https://hexagonmath.org/pdf/2612.01252v1#page=4) as a second mode. An attempt chooses one of at most eight language/output pairs by its nonnegative integer weight, then reads its length-$d$ word or stops early on failure. Each word language has a bounded number of runs; the complete word-count index is not stored. The $\beta$ weight for the monochromatic language is $b r_1$, with $b=2E+1$. This is $\Omega(d^5)$ since $b\ge d^2/8$ and $r_1\ge(d-1)d^2$; the sum of all eight category weights is $O(d^5)$ by their displayed formulas. Thus an attempt terminates with probability at least a constant times $w=p^d+(1-p)^d$.

The small categorical gate has a uniformly bounded expected number of fair bits if it stops on a resolved dyadic interval, regardless of the bit length of its total weight. At level $j$ at most a fixed number $K$ of cells straddle weight cutpoints, so the mean number of fair bits in one draw is at most $\sum_{j\ge0}\min(1,K2^{-j})=O(1)$, and the rejection probability is below $1/2$. As the word test uses at most $d$ tosses, the word mode has expectation $O((d+1/[p(1-p)])/w)$.

The wrapper first tests whether $d$ new tosses would all agree (stop the test at the first mismatch). It chooses the word mode on agreement and the reversed-walk mode otherwise, and uses only fresh inputs in the chosen mode. Both modes have the same target law; conditioning on the preliminary choice leaves the exact output law unchanged. The detector needs at most $2d-1$ transient states and $d$ input tosses. Its word-mode probability $w$ cancels the $1/w$ in that mode's cost. If $\varepsilon=\min(p,1-p)$, then
$$
 \frac{1-w}{p(1-p)} \le \frac{1-(1-\varepsilon)^d}{\varepsilon(1-\varepsilon)}
 \le 2\min(d,1/\varepsilon).
$$
Thus the $\log^2d$ fair-sampler part of the reversed mode, after multiplication by $1-w$, costs $O(d\log^2 d)=O(d^2)$; its remaining bound is likewise $O(d^2+1/[p(1-p)])$ by separating $\delta\le1/2$ and $\delta>1/2$. Combining the modes proves the envelope. It is not a claim that every individual bias needs $\Omega(d^2)$.

There is also a pointwise endpoint lower bound for *every* deterministic exact factory. The all-heads and all-tails input paths cannot stop: stopping after any finite number on such a path would force the output probability to approach 0 or 1 at the corresponding endpoint, contradicting the target's interior-valued endpoint limits. Therefore all halted runs have read both symbols, and the expected wait for both is $1/[p(1-p)]-1$. This matches the wrapper's endpoint divergence in order, while the separate fair-bias KL bound certifies the central scale.
