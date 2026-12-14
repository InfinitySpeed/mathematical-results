# The exact logarithmic-response equilibrium count for 2-by-m games

**Theorem.** A finite two-player bimatrix game with two actions for the first player and $m$ actions for the second has at most $2m-1$ logit quantal response equilibria at any fixed positive precisions. This bound holds even counting the multiplicities of their reduced scalar roots. It is attained at every $m$ by regular equilibria. More precisely, if the second player's $m$ payoff slopes merge to $r$ distinct slopes, the bound is $2r-1$.

This proves Ivan Besevic's [Conjecture 3.4](https://hexagonmath.org/2612.00565v1), including exactly five at $2\times3$. The [companion version](https://hexagonmath.org/2612.00580v1) still identifies the $2\times3$ upper endpoint as open. Besevic already proved the sharp lower bound using staircase games; the new part is the uniform upper bound, including multiplicity. We also give a short independent sharpness construction. The result does not determine $3\times3$, more-player games, or games where the precision varies across the equilibria being counted.

## Scalar elimination

Write $x\in(0,1)$ for the first player's probability on the first action. After absorbing positive precisions into payoffs, the second player's response is
$$
y_i(x)=\frac{c_i e^{a_i x}}{D(x)},\qquad D(x)=\sum_i c_i e^{a_i x},\quad c_i>0.
$$
This follows because the expected payoff of its action $i$ is affine in $x$. Merge repeated slopes by summing their positive weights and using the weighted mean of their first-player payoff differences $b_i$. The first player's logit equation is thus equivalent to
$$
F(x)=D(x)\log\frac{x}{1-x}-N(x)=0,\qquad
N(x)=\sum_i c_i b_i e^{a_i x}.
$$
Each root gives exactly one equilibrium, since $y$ is uniquely determined by $x$. On the probability simplexes, the Jacobian of the two logit residual equations has one Schur complement after eliminating the second player, whose own block is the identity. At a root the derivative of the first residual $x-\operatorname{logistic}(N/D)$ equals $x(1-x)F'(x)/D(x)$. Thus simple roots are regular equilibria.

## A sign-variation lemma

Suppose a real kernel $K(s)$ changes sign exactly $q$ times at distinct ordered points, is nonzero almost everywhere between those points, and has absolutely convergent exponential moments $\int e^{xs}K(s)\,ds$ throughout an open interval of $x$. Then the transform has at most $q$ zeros there, counted with multiplicity.

Indeed, if it had $q+1$ zeros counted with multiplicity, take a finite selection $x_j$ with multiplicities $d_j$ summing to $q+1$. The transform's vanishing derivatives give orthogonality of $K$ to all $s^\ell e^{x_j s}$ for $0\le\ell<d_j$. These derivatives may be passed inside the integral by exponential domination using a small neighborhood of each $x_j$. There is a nonzero linear combination $Q$ of the $q+1$ functions that vanishes at all $q$ kernel sign-change points, by solving $q$ homogeneous linear conditions. The functions are linearly independent (group by exponent and let the largest dominate as $s\to+\infty$). Every such nonzero exponential polynomial has at most $q$ real zeros counted with multiplicity: after dividing by the smallest active exponential and differentiating, the corresponding coefficient polynomial loses one degree (or disappears), leaving a space with one fewer dimension, and Rolle's theorem gives the induction. Hence $Q$ has just those $q$ zeros and they are simple. With its overall sign chosen appropriately, $KQ$ is positive away from the zero set, contradicting orthogonality. This also covers $q=0$.


An independent short proof of the lemma avoids interpolation. Multiply $K(s)$ by the monic polynomial with its $q$ sign changes as roots. This makes the integrand kernel a fixed nonzero sign, so its Laplace transform has no roots. Multiplication by this polynomial amounts to applying the $q$ factors $\partial_x-z$ to the original transform, with $z$ equal to the sign-change locations. Weighted Rolle, counting multiplicity, again costs at most one zero per factor. Thus the original has at most $q$. The polynomial factors remain absolutely integrable on compact subintervals by the assumed exponential moments.

## Annihilation and the pole sign count

For the distinct merged slopes $a_1<\cdots<a_r$, put $P(z)=\prod_i(z-a_i)$. Frullani's identity reads
$$
\log\frac{x}{1-x}=\int_0^\infty \frac{e^{-(1-x)t}-e^{-xt}}{t}\,dt .
$$
For each $c_i e^{a_i x}$ multiply into the integrand and apply the constant-coefficient operator $P(\partial_x)$, which annihilates $N$. Passing derivatives through the integral is justified uniformly on each compact subinterval of $(0,1)$: the difference in the numerator, and the difference after any fixed derivative in $x$, are $O(t)$ at zero, while at infinity each derivative adds at most a polynomial factor to exponential decay. In the two terms change variables to $s=a_i+t$ and $s=a_i-t$, respectively. This yields
$$
P(\partial_x)F(x)=\int_{\mathbb R}e^{sx} K(s)\,ds,\qquad
K(s)=P(s)\kappa(s),\qquad
\kappa(s)=\sum_i c_i\frac{e^{-\max(0,s-a_i)}}{s-a_i}.
$$
At $s=a_i$, $K$ has the nonzero limit $c_iP'(a_i)$. The transform converges absolutely: the left tail has at most polynomial growth before multiplication by $e^{sx}$ and the right tail is exponentially damped by $e^{-s}$ before that multiplication. The transform is real analytic on $(0,1)$ by the same compact domination.

Each summand in $\kappa$ is strictly decreasing between its poles. For $s<a_i$ its derivative is $-c_i/(s-a_i)^2$, and for $s>a_i$ it is $-c_i e^{-(s-a_i)}(1+s-a_i)/(s-a_i)^2$. In each gap $(a_i,a_{i+1})$, $\kappa$ goes from $+\infty$ to $-\infty$ and has exactly one zero. Outside the extreme slopes all denominators have the same sign. At every pole, the sign change of $\kappa$ cancels the sign change of $P$, so the product $K$ has exactly $r-1$ sign changes. The lemma gives at most $r-1$ zeros of $P(\partial_x)F$. Each factor $\partial_x-a_i$ costs at most one zero by weighted Rolle: $(\partial_x-a_i)f=e^{a_ix}(e^{-a_ix}f)'$. This counts multiplicities and can be iterated $r$ times regardless of the order of factors. Consequently $F$ has at most $2r-1$ zeros counted with multiplicity.

## Independent elementary sharpness

Set $t_i=(2i+1)/(2m)$ for $0\le i<m$, $b_i=\log(t_i/(1-t_i))$, and let the second player's affine columns be $\lambda(2t_i x-t_i^2)$ with $\lambda=16m^5$. These are actual finite game payoffs at precision one. In the first player's game use $b_i$ as its payoff difference against column $i$. At $p_i=t_i-1/(4m)$ and $q_i=t_i+1/(4m)$, column $i$ beats every other affine score by at least $\lambda/(2m^2)=8m^3$. Hence its softmax-weighted payoff difference differs from $b_i$ by at most
$$
(m-1)e^{-8m^3}\max_{j,k}|b_j-b_k|
<\frac{1}{2m},
$$
using $\max_{j,k}|b_j-b_k|\le2\log(2m-1)<4m$ and $e^u>u$ for positive $u$. The derivative of $\log(x/(1-x))$ is at least 4, so the scalar residual $F/D$ is negative at every $p_i$ and positive at every $q_i$. These points are ordered $p_0<q_0<p_1<q_1<\cdots<p_{m-1}<q_{m-1}$. The sign changes give at least $2m-1$ distinct roots, and the upper bound with multiplicity makes every one simple. For $m=1$ the same conclusion follows from monotonicity of the logit alone. Rational payoffs can also be chosen by approximating the $b_i$ closely enough to preserve the strict signs.

## Robust extension

The sign-count argument is not limited to this one logarithmic link. Replace $\log(x/(1-x))$ by any finite sum of positive-weight terms $\log(x-\alpha)$ and $-\log(\beta-x)$, with at least one of each kind and all endpoints outside a common open interval. Additive constants can be absorbed into the $b_i$. Translate the variable so that some point of the interval is zero, giving $\alpha<0<\beta$. The same representation replaces the factor in a summand of $\kappa$ by $e^{-\alpha(s-a_i)}$ on the left and $e^{-\beta(s-a_i)}$ on the right, with positive coefficients summed separately. Every piece remains strictly decreasing, each pole still switches $\kappa$ from minus to plus, and the one-sided limits of $P\kappa$ may differ in magnitude but have the same nonzero sign. The same $2r-1$ root bound therefore holds for this wider first-player response equation. The game-theoretic sharpness assertion above is for the usual binary logit.

For the broadened response equation the upper bound is also attainable as a scalar root count: choose distinct ordered interior centers, assign each $b_i$ to the link at its center, and concentrate the corresponding affine softmax term at that center as in the logit construction. For each of the finitely many left/right sample points, softmax convergence to its uniquely dominant column and strict monotonicity of the link give the same alternating signs for sufficiently large scale. The multiplicity bound again forces simplicity. This statement concerns the generalized scalar response equation, not an assertion about arbitrary multilayer response models.

## Reproducibility

Run the dependency-free Node script `node verify.mjs`. Its tests are exact rational enclosures, not evidence substituted for the analytic proof: 304 alternating staircase endpoint signs for $m=2,\ldots,17$; 78 sign-changing slope gaps in 12 weighted pole systems; and 12 exact coefficient-merging controls. The staircase check uses fixed-point outward integer bounds on the atanh series for logit and bounds the off-column exponential weights separately. The kernel checks use separate rational bounds $1-u\le e^{-u}\le 1$ for $u\ge0$. [LEDGER.tsv](LEDGER.tsv) separates all analytic assertions from finite controls.
