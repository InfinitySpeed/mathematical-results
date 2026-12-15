# Sharp worst-case consensus times for degree-interpolated graph copying

[Public-baseline audit](PRIOR-ART-AUDIT.md).

**Theorem.** For every \(N\ge3\), \(2\le\Delta\le N-1\), and \(\alpha\in[0,1]\), the largest expected number of elementary attempts until consensus, over connected simple undirected \(N\)-vertex graphs of maximum degree at most \(\Delta\), is
\[
  \Theta\bigl(N^3\Delta^{|2\alpha-1|}\bigr).
\]
The constants are uniform in all three parameters. Crucially, a **single graph for each \((N,\Delta)\)** realizes this order simultaneously for all \(\alpha\). For both endpoint rules, push and pull, the unrestricted worst case is \(\Theta(N^4)\). These settle the two exponent gaps stated by [Brewster et al., Discussion](https://arxiv.org/html/2503.09841v2), not the exact extremal graph or leading constant. The pull endpoint alone is a direct consequence of classical voter-model and commute-time bounds; the degree-sensitive sharp construction and full interpolation are the focus of this note.

## Copy rule and its clock

There is initially a distinct label at each vertex. Write \(d(x)\) for its degree. At each attempt choose the directed copying event “\(x\) takes the current label at \(y\)” with probability
\[
p(x,y)=\frac{1}{N\,d(x)^\alpha d(y)^{1-\alpha}}\qquad(x\sim y);
\]
the remaining probability, if any, is idle. Both endpoint sums are one, and Hölder's inequality bounds the interpolated sum by one (apply it to the arrays of endpoint probabilities). Push is \(\alpha=0\): uniform source, then uniform neighbor. Pull is \(\alpha=1\): uniform target, then uniform neighbor. We count attempts, including idle or label-preserving attempts. There is no per-vertex change of clock.

## 1. Duality and the upper bound

Trace labels back through the ordered list of copying events. An ancestral position at \(x\) moves to \(y\) on the event \(x\) takes \(y\); positions merge on contact. Since events are i.i.d., reading a fixed-length list in reverse gives its original distribution. Initial labels being distinct, the law of the consensus time equals the law of the discrete full-coalescence time.

Now independently place the attempts at times of a Poisson process of rate one. The expected elapsed time to full coalescence equals the expected number of attempts, by conditioning on the event-index sequence (equivalently, on the number of attempts required). The backward process is a system of coalescing continuous-time walkers with off-diagonal rates \(q(x,y)=p(x,y)\): before lineages meet their occupied vertices are distinct, and the sum of the individual jump rates is exactly the generator on the distinct positions. At a collision the lineages merge. Thus [Oliveira, Theorem 1.1](https://arxiv.org/abs/1009.0664) applies.

An unnormalized reversible weight is \(\mu(x)=d(x)^{2\alpha-1}\), since \(\mu(x)q(x,y)=\mu(y)q(y,x)\). The edge conductance is \(c_{xy}=N^{-1}(d(x)d(y))^{\alpha-1}\), hence edge resistance \(N(d(x)d(y))^{1-\alpha}\). In this normalization the commute time is \(\mu(V)R_{\mathrm{eff}}(x,y)\); see [Aldous–Fill, Chapters 3–4](https://www.stat.berkeley.edu/~aldous/RWG/book.html). In particular one-way hitting time is no larger.

Take a shortest unweighted path \(P\) between two vertices. It has no chords, and an off-path vertex has at most three neighbors on it: indices of those neighbors differ by at most two, otherwise the two-edge shortcut is shorter. Consequently \(\sum_{x\in P}d(x)\le3N\). Put \(\beta=1-\alpha\). The path-resistance bound and AM–GM give
\[
 R_{\mathrm{eff}}(x,y)
 \le N\sum_{uv\in P}(d(u)d(v))^\beta
 \le N\sum_{u\in P} d(u)^{2\beta}
 \le 3N^2\Delta^{(1-2\alpha)_+}.
\]
Here \(d^{2\beta}\le d\,\Delta^{(2\beta-1)_+}\) for \(1\le d\le\Delta\). Multiplying by \(\mu(V)\le N\Delta^{(2\alpha-1)_+}\) gives maximum mean hitting time at most \(3N^3\Delta^{|2\alpha-1|}\). The universal constant in Oliveira's theorem proves the desired upper bound. Pull has the simpler particular bound \((\sum_x d(x))\,N\,\mathrm{diam}(G)\) for maximum hitting time.

## 2. A reservoir escape bound

For disjoint nonempty vertex sets \(A,B\), let \(R(A,B)\) be the resistance with \(A,B\) each wired to their respective terminal. If a single walker starts at \(\mu\) conditioned on \(A\), in the discrete attempt clock then
\[
 \Pr(\tau_B\le t)\le \frac{t}{\mu(A)R(A,B)} .
\]
To see this, start one walker at the global stationary law \(\pi=\mu/\mu(V)\). Count departures \(x\in A\to y\notin A\) during the first \(t\) steps which are eventually followed by hitting \(B\) before returning to \(A\). The expected count is \(t\) times
\[
 \sum_{x\in A,y\notin A}\pi(x)p(x,y)\Pr_y(\tau_B<\tau_A)
 =\frac{1}{\mu(V)R(A,B)}.
\]
The identity is the unit-voltage current law: the hitting probability is 0 on \(A\), 1 on \(B\), and harmonic elsewhere for the same conductances. The event “start in \(A\) and hit \(B\) by time \(t\)” implies at least one such departure. Divide the expectation bound by \(\pi(A)\). Counting departures that succeed even after time \(t\) only enlarges the bound.

If a set \(B\) separates reservoirs \(A_-,A_+\), choose a marked lineage from each reservoir with its conditioned stationary law. Both are present among the all-vertices initial lineages in the graphical coupling. They cannot meet until at least one hits \(B\). Thus with
\[
 L=\min_{i\in\{-,+\}}\mu(A_i)R(A_i,B)
\]
we get \(\Pr(T\le t)\le 2t/L\). This yields an expectation lower bound of order \(L\) and a lower bound of the same order for each fixed nonzero quantile, with constants allowed to depend on the quantile.

## 3. One graph is extremal to order for every rule

For \(N\ge96\), \(\Delta\ge3\), set \(D=\min(\Delta,\lfloor N/32\rfloor)\), \(m=\lfloor N/8\rfloor\), and \(k=\lfloor N/(16D)\rfloor\). Use two reservoirs, each consisting of:
- a circulant on \(m\) vertices joining cyclic offsets \(\pm1,\ldots,\pm\lfloor(D-1)/2\rfloor\), with degree between \(D/2\) and \(D-1\);
- a separate path of \(m\) new vertices attached to one circulant vertex.

At a **different** circulant vertex attach a chain of \(k+1\) new hubs. Give every hub \(D-2\) private leaves. Join the free ends of the two chains by a path whose interior uses all remaining vertices, and let \(B\) be a central vertex of that path. Every hub now has degree \(D\); the use of distinct attachment vertices ensures every circulant vertex has degree at most \(D\). The number of interior path vertices is at least \(5N/16\) because both reservoirs together cost at most \(N/2\) and both hub chains with leaves cost at most \(3N/16\). We have \(D\ge \Delta/64\) and \(k\ge N/(32D)\).

All connections from a reservoir to \(B\) pass through at least \(k\) high-to-high hub edges and at least \(N/8\) edges of the central path. These edges are in series: dangling branches do not offer a bypass.
- If \(\alpha\le1/2\), the sparse path in a reservoir gives \(\mu(A_i)\ge m/2\), because its degrees are at most two. The hub portion gives \(R(A_i,B)\ge NkD^{2-2\alpha}\). The product is \(\Omega(N^3\Delta^{1-2\alpha})\).
- If \(\alpha\ge1/2\), the dense circulant gives \(\mu(A_i)\ge m(D/2)^{2\alpha-1}\). The central path gives \(R(A_i,B)\ge N^2/8\), as every edge has resistance at least \(N\). The product is \(\Omega(N^3\Delta^{2\alpha-1})\).

For maximum degree two, use an ordinary path with reservoirs in its first and last quarters and a midpoint separator; the two mass–resistance products are \(\Omega(N^3)\) uniformly in \(\alpha\), and \(\Delta^{|2\alpha-1|}\le2\). The bounded remaining orders can be covered by decreasing the universal constant, since consensus from distinct labels takes at least one attempt. This proves the matching lower bound.

For an upper-tail consequence, at any fixed time on the same graph, the current labels are a coarsening of distinct labels. Coupling future copy attempts shows that their mean remaining absorption time is bounded by the all-distinct mean. Markov's inequality at successive blocks of twice the upper expectation bound yields a geometric tail on that scale. Together with the reservoir lower bound, the same theorem holds for the worst-case fixed quantiles, with constants allowed to depend on the quantile.

## 4. Prior context and independent controls

- [Iwamasa and Masuda, Phys. Rev. E 90 (2014), §VI](https://arxiv.org/abs/1404.6360) analyze example topologies and anticipate a sharp cubic scale in time units corresponding to \(N\) attempts here. Their treatment distinguishes examples and does not prove a general bound for all graphs and all initially distinct labels from that prediction. The degree-sensitive statement and simultaneous family are stronger than an unrestricted exponent prediction. No categorical priority claim is made.
- The [dated baseline](STATE-OF-THE-ART.md) also distinguishes the independently claimed exact single-star formula from this problem.
- The proof is analytic apart from invoking the cited general theorem; the [exact checks](verification/) are independent controls rather than evidence for the asymptotic conclusion. These check literal forward versus backward distributions, directed hitting systems versus resistor computations, the escape inequality versus killed-chain solutions, and the construction over thousands of parameter pairs.
