# Explicit order bounds for counterexamples to the Bilu–Linial signing conjecture

**Historical construction.** The conjecture was already refuted. [Song, Proposition 6.1 and §5.1](https://hexagonmath.org/pdf/2612.01064v1#page=14) gives smaller order bounds for simple connected graphs with a stronger spectral requirement. The cubic order there is **212676479325586539669797276415585943550**.


**Theorem.** For every integer $d\ge3$, with $q=d-1$, there is an explicitly
constructible simple connected $d$-regular graph of order less than
$q^{180q^4+6}$ for which every edge signing has adjacency norm greater
than $2\sqrt q$. For $d=3$ a tighter construction has order
$212676479325586539676138344690923601918$, about 16.7% fewer vertices
than the corresponding explicit construction of [Xu](https://arxiv.org/abs/2609.15591v4).

The conjecture had already been refuted, for every degree by
[Beiruty](https://arxiv.org/abs/2611.37383). The advance here is an
explicit uniform order bound where Beiruty's cited construction invokes
compactness for finite existence, and a smaller separate cubic example.
No claim is made for counterexamples whose *unsigned* base is Ramanujan,
or that the sizes are least possible.

## Construction and Schur complements

Take a triangle on $t,l,r$, with an additional root $o$ adjacent to $t$.
At $t$ attach $q-2$ disjoint rooted full $q$-ary trees of depth $h$;
at each of $l,r,o$ attach $q-1$. Depth is counted from each attached
tree's root. The root $o$ reserves one edge for its external parent.
The number of tree tails per seed is $B=4q-5$.

For a signed branch with no external parent, set
$R=\sqrt q[(2\sqrt q I-A)^{-1}]_{oo}$ when this matrix is positive
definite. Eliminate a tree branch by a Schur complement. Its leaf has
$R=1/2$ and every full layer applies $R\mapsto1/(2-R)$, so after
$h$ layers the return is $1-1/(h+2)$. Tree signs do not affect these
diagonal quantities.

Deleting the triangle edge $lr$ leaves a tree; diagonal switching
can make its edges positive, leaving sign $\tau$ on $lr$ equal to the
sign product of the triangle. Reversing all edge signs exchanges
$\tau=+1$ and $\tau=-1$. Diagonal switchings preserve diagonal
inverse entries. Thus the average of the two seed returns is independent
of the signing.

Let $e=1/(h+2)$ and multiply the seed Schur matrix by $\sqrt q$.
Eliminating $l,r$ and subsequently $t$ gives the scalar pivots
$$
x=q+1-\tau\sqrt q,\qquad
t_h=q+2+(q-2)e-\frac{2q}{x+(q-1)e},\qquad
p_h=q+1+(q-1)e-\frac{q}{t_h}.
$$
The return at $o$ is $q/p_h$. The other eigenmode in the two-leg
elimination has eigenvalue $q+1+(q-1)e+\tau\sqrt q>0$.
In the infinite-tail limit $e=0$, $x\ge q/2$, $t_\infty\ge q/2$,
and $p_\infty\ge q/2$. For the middle inequality use $t_\infty\ge q-2$
at $q\ge4$ and substitute $q=2,3$ directly. These bounds prove the
eliminated seed matrices positive definite and imply
$$
0\le t_h-t_\infty\le(q+8)e,\quad
0\le p_h-p_\infty\le(q+20)e\le11qe,\quad
0\le R_\infty-R_h\le44e.
$$
The infinite-tail average, rationalizing the expressions at the two
signs, equals $1+\delta$ where
$$
\delta=\frac{2(q^2-2)}{q^6+q^5+q^4+4q+4}\ge\frac1{2q^4}.
$$
The inequality follows by clearing denominators (at $q=2$ directly,
and for $q\ge3$, $3q^6-q^5-9q^4-4q-4>0$).
Choose $h=176q^4$ so the finite seed average is strictly greater than
$1+1/(4q^4)$.

## Amplification and finishing the regular graph

Assume for contradiction that both signed matrices $2\sqrt q I\mp A$
are positive semidefinite on the resulting graph. Each join of $q$
already eliminated branches has scaled pivot $2q-\sum_iR_i$.
It is positive if the joining vertex still has a parent: a zero pivot
with its nonzero edge to the exterior parent would give a 2 by 2
principal Schur minor of negative determinant. The normalized return is
$q/(2q-\sum_iR_i)$ for each kernel. By Jensen's inequality for
$x\mapsto1/(2-x)$ on $x<2$, a lower bound $r$ on every child pair's
mean yields a lower bound $1/(2-r)$ on the new mean. If meanwhile
$r\ge2$ then the two individual positive pivots already cannot coexist.
Starting at $1+1/(4q^4)$, the scalar iterates are
$1+1/(4q^4-j)$ after $j$ joins, and the actual inequalities are strict.
Use $j=4q^4-1$ levels, then attach $q+1$ amplified branches to one
central vertex. Each branch's mean return exceeds 2, so the averaged
center pivot $2q-\sum_i\overline R_i$ is negative. Contradiction.

Before completing degrees the remaining degree-one vertices are all
the tail leaves. There are $SBq^h$ of them, where $S=(q+1)q^j$
is the total seed count. Partition them into disjoint $(q+1)$-tuples,
possible by divisibility. For each tuple add $q$ new vertices, each
adjacent to every leaf in that tuple, with no edges between new
vertices. Each old leaf and new vertex now has degree $q+1$.
This has added no old-old edges, so the signed core remains a principal
submatrix and the preceding contradiction applies to every signing.
The graph is simple and connected. Its vertex count is
$$
S\left[4+B\frac{q^{h+1}-1}{q-1}\right]
+(q+1)\frac{q^j-1}{q-1}
+1+Bq^{h+j+1}.
$$
With $h=176q^4$ and $j=4q^4-1$ the dominant exponent is
$h+j+1=180q^4$. Dividing by $q^{h+j+1}$ bounds the multiplicative
prefactor by $4(q+1)/q^{h+1}+B(q+1)/(q-1)
+(q+1)/((q-1)q^{h+1})+q^{-(h+j+1)}+B<q^6$ for all $q\ge2$.

## Slightly smaller explicit cubic graph

In Xu's cubic construction take the same depth-62 seed. Its exact mean
return is $140300416/138131009$, so its mean return parameter is
$u=138131009/2169407$. Instead of three amplifier heights $(61,61,61)$,
use $(61,61,60)$. The three branch means sum to
$4+479114372161/23091883176099>4$, violating the same center inequality
for $q=2$. There are now $5\cdot2^{60}$ seeds instead of
$6\cdot2^{60}$. Including the amplifier scaffold and completing the
leaves gives order $(5\cdot2^{60})(2+8\cdot2^{62})-2$.
The companion Python script checks the exact seed and cube arithmetic.
