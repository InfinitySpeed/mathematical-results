# A finite quadratic bound without an error term for nontrivial disjunct matrices

Let $T(d)$ be the minimum number of rows of a binary $d$-disjunct
matrix having more columns than rows. Here disjunct means that no
column support is contained in the union of **at most** $d$ other
supports. We prove, for every positive integer $d$,
$$
T(d)\ \ge\ \max\{0.92835\,d^2+0.298\,d,\quad 0.92865\,d^2+0.02\,d\}.
$$
The decimals denote exact rational numbers. The technique combines
quantitative estimates for a recursive potential with an additional
private-pair bound obtained from disjoint nonprivate triples.
The [Zhao 2026 result](https://opencryptology.org/2026/1771) was
$0.9283\,d^2-O(d)$, and its displayed uniform quadratic bound is
$0.864356\,d^2$. The conjectural $(d+1)^2$ is **not** proved.

## Reductions and private pairs

Let $t$ be the row count, $n$ the column count, $\eta=n-t>0$,
and $z=\eta/d^2$. If a column has a private point, delete that column
and one private row. This preserves $d$-disjunctness and $\eta$, so a
bound depending only on $d,\eta$ for the reduced matrix suffices.
Repeat. With no private point, every column has weight at least $d+1$:
otherwise choose at most $d$ other columns, one owner per point.
Deleting a column of weight $w$ together with all its occupied rows
yields a $(d-1)$-disjunct matrix. A contrary cover in the residual
could be enlarged by the deleted column. Its excess is $\eta+w-1$,
so the parameter becomes
$$z_1=z+\frac{w-1+(2d-1)z}{(d-1)^2}.$$

A private pair of a column $C$ is an unordered pair of its rows which
is in no other column. For $w=d+s<2d$, the graph on $C$ of nonprivate
pairs has matching number at most $s-1$. Otherwise cover $s$ disjoint
pairs and $d-s$ remaining singletons with at most $d$ other columns.
The Erdős–Gallai extremal bound for a graph on $Q\ge2M+1$ vertices
with matching number at most $M$ is the maximum of
$\binom{2M+1}{2}$ and $\binom Q2-\binom{Q-M}{2}$.
Writing $P(C)$ for the number of private pairs, this gives
$$2P(C)\ge\min\{d(d+1),d^2+2ds-3s^2-d+5s-2\}.$$
The second expression minus the first is $(s-1)(2d-3s+2)$.
Consequently if $w\le\theta d$ and $5/3\le\theta<2$ then
$2P(C)\ge d^2\Pi(\theta)+d$ for $\Pi(u)=-3u^2+8u-4$.
When the first expression is smaller use $\Pi(\theta)\le1$;
otherwise use $\Pi(w/d)\ge\Pi(\theta)$ and $-d+5s-2\ge d$
in that branch.

If all columns have $2P(C)\ge d^2g^2/(g+z)+\beta d$, summing the
distinct private pairs gives $t(t-1)/(t+\eta)$ at least that large.
The function $f(x)=x^2/(x+\eta)$ is increasing with derivative at
most 1, and $f(d^2g)=d^2g^2/(g+z)$. It follows that
$t\ge d^2g+\beta d$.

## First potential and the curvature estimate

Set $c_0=0.92835$ and $u_0=\Pi^{-1}(c_0)$, using
$\Pi^{-1}(R)=(4+\sqrt{4-3R})/3$ on the decreasing branch. Solve
$$
y'(u)=\frac{y(4-3u)(2y-u)}{\Pi(u)(y-u)},\quad y(u_0)=c_0.
$$
The integer-interval certificate in certify_contact.py proves that
the first contact $2y=u$ occurs before $u=1.998$ and that $y<1$.
Before contact $y'\ge0$ and $y\ge\Pi(u)$, so
$Z(u)=y^2/\Pi(u)-y$ strictly increases from zero: indeed
$Z'=y'(2y/\Pi-1)-y^2\Pi'/\Pi^2>0$. Substitution gives
$Z'=y'(u+2Z)/(2y-u)$ before contact. Invert $z=Z(u)$, defining
$g_0(z)=y(u)$ and $a(z)=u$. After contact freeze $g_0$ and set
$a=\Pi^{-1}(g_0^2/(g_0+z))$. Thus $g_0$ is nondecreasing,
$c_0\le g_0<1$, $1.7\le a<2$, and
$g_0'(a+2z)\ge2g_0-a$, with equality before contact.
The derivative $g_0'$ joins continuously to zero.

More generally suppose $\Pi(a)=g^2/(g+z)-\varepsilon(z)$,
where $\varepsilon$ is piecewise differentiable and nonincreasing,
$g$ is nondecreasing in $[c_0,1)$, $a\in[1.7,2)$, and
$g'(a+2z)=2g-a$ before contact, followed by a constant plateau.
Differentiating before contact and using $\varepsilon'\le0$ gives
$$
a'\le\frac{g^2}{(6a-8)(g+z)^2}\le\frac{5}{11(1+z)^2},
\quad (1+z)g'\le3/17,
\quad
-g''=\frac{(1+g')a'}{a+2z}
\le\frac{100/187}{(1.7+2z)(1+z)^2}.
$$
The final bound is decreasing in $z$ and holds on the plateau too.
Since $g'$ is continuous across knots, integrated Taylor applies.
For $d\ge2$, $w<2d$, and $\Delta=z_1-z$ we have
$(d-1)\Delta\le2+3z$. The total scaled Taylor loss is at most
$2000/3179$, using
$(2+3z)^2/[(1+z)^2(1.7+2z)]\le40/17$.
On expanding the linear terms this proves the heavy-column inequality
$$
w+(d-1)^2g(z_1)-d^2g(z)
\ge (w-ad)(1+g')+c_0-3/17-2000/3179
> (w-ad)(1+g')+0.12275 .
$$
Here the dropped extra term is $d[a-2g+g'(a+2z)]\ge0$.
When $w\ge2d$, monotonicity of $g$ gives the left side $>1$ instead.

For $g=g_0$, induct on $d$ to prove $t\ge d^2g_0(z)+0.298d$.
The case $d=1$ has $t\ge2$, since $t\le1$ gives at most one nonempty
incomparable support. For $d\ge2$ reduce private points first. Use
the heavy-column inequality if there is $w\ge2d$ or $w>ad+0.1755$:
the increase is greater than $0.298$. Otherwise employ the private-pair
bound at $\theta=\max(a,\max_C w(C)/d)<2$, with $\theta-a\le0.1755/d$.
As $|\Pi'|\le4$, the per-column doubled bound is
$d^2\Pi(a)+(1-4(0.1755))d=d^2g_0^2/(g_0+z)+0.298d$.
The global private-pair argument completes the induction.

## A perturbed potential and private triples

Let $\varepsilon$ be the continuous piecewise-linear interpolation at
$z=(0,.02,.04,.06,.08,.10,.12,.14,.16,.18,.20,.22,.24,.258)$ with
values $(847,847,842,817,779,728,667,595,514,424,327,222,112,0)/100000$,
zero thereafter. Solve $g_1'(a+2z)=2g_1-a$ with
$g_1(0)=0.92865$ and $a=\Pi^{-1}(g_1^2/(g_1+z)-\varepsilon(z))$,
freezing $g_1$ after first contact. On $0\le z\le.258$ the exact
two-trajectory certificate certify_bump.py verifies positive derivatives,
$g_1<.95$, $a-\varepsilon/2\ge1.7$, $g_1-g_0\le.000305$, and
$$
(a-4\varepsilon)^2-2(g_1+z)-g_1^2/(g_1+z)\ge.004.
$$
It also proves $g_1(.258)<g_0(.258)$. After that both satisfy the same
unperturbed ODE until contact; uniqueness prevents crossing before
contact. At any fixed $z$ the function
$2g-\Pi^{-1}(g^2/(g+z))$ strictly increases in $g$, so $g_1$ reaches
contact no later than $g_0$, and remains at most $g_0$ thereafter.
Thus the heavy-column assumptions hold globally for $g_1$, and the
global gap $g_1-g_0$ is at most $.000305$.

Induct to prove $t\ge d^2g_1(z)+.02d$. For $d\le900$ the proven
first bound suffices since $.000305d+.02<.298$. For $d\ge901$,
reduce private points and suppose $t<d^2g_1+.02d$. The heavy lemma
handles any column with $w>ad$ (if $w<2d$ its margin already
exceeds $.02$). We may therefore assume all $w\le ad<2d$. If
$\varepsilon=0$, the usual private-pair bound suffices. For
$w/d\le a-\varepsilon/2$ use it at $a-\varepsilon/2$, where
$\Pi(a-\varepsilon/2)\ge\Pi(a)+\varepsilon$. For the other columns,
put $u=w/d\ge a-\varepsilon/2$, $s=w-d$,
$r=\lceil(7\varepsilon/6)d\rceil$, and $\alpha=r/d<.011$.

Call a triple nonprivate if another column contains it. If there are
fewer than $r$ disjoint nonprivate triples, remove the vertices of a
maximal matching of such triples. The remaining $Q\ge d(a-4\varepsilon)$
points meet every other column in at most two points, so at most
$n-1$ of their pairs are nonprivate. Since $Q\le w<2d$ and
$n=t+\eta<d^2(g_1+z)+.02d$, this gives
$$
2P(C)\ge d^2[(a-4\varepsilon)^2-2(g_1+z)]-2.04d+2
\ge d^2g_1^2/(g_1+z)+.02d.
$$
The final inequality uses the certified margin $.004d^2$.

Otherwise remove $r$ disjoint nonprivate triples. In the remaining
$Q=w-3r$ points, the nonprivate-pair graph has matching number at most
$s-2r-1$: if not, use $s-2r$ matching pairs, the $r$ triples, and
one owner for each of the $d-s+r$ remaining singletons to cover the
entire column with at most $d$ other columns. Apply Erdős–Gallai on
these remaining points. Its two cases give
$$
2P(C)\ge\min\left\{(d-r+1)(d-r),\
d^2[\Pi(u)+(10u-16)\alpha-7\alpha^2]+(5u-6-9\alpha)d-2\right\}.
$$
The first term exceeds $.978d^2$, larger than
$d^2g_1^2/(g_1+z)+.02d$ because $g_1<.95$ on this interval.
For the second, $\Pi(u)\ge\Pi(a)$,
$10u-16-7\alpha\ge.923$, $\alpha\ge7\varepsilon/6$,
and the linear term exceeds $.02d$. Thus the second term is
at least $d^2[\Pi(a)+\varepsilon]+.02d=d^2g_1^2/(g_1+z)+.02d$.
All columns meet the same bound, and summing private pairs gives the
contradiction. Finally $g_i$ are nondecreasing, so setting $z=0$
in the lower bounds gives the announced theorem.

## Certificates and dependencies

Run 'python3 certify_contact.py' and 'python3 certify_bump.py' with
assertions enabled. The scripts use only Python integer/rational operations.
For each step they enclose the vector field over the full horizontal
interval and a box expanded vertically by the step length; the bound
$|y'|<1$ on that box ensures the solution cannot escape it. Integrating
the enclosed derivative and rounding outwards gives rigorous successor
intervals. The contact certificate proves a strict negative endpoint for
$2y-u$ after a positive initial value. The second certificate encloses
both trajectories, including the continuous piecewise-linear perturbation.
The analytical proof only uses the certified inequalities, not floating
approximations.
