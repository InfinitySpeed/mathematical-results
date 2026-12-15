# Exact domination of independent-fiber Cartesian products

Write $G[m]$ for the graph replacing each base vertex $g$ by an independent set of positive size $m_g$ and each base edge by a complete bipartite graph. All graphs below are finite, simple, undirected and nonempty. Use open neighborhoods $N$ in the proof. Domination itself is ordinary (a selected vertex covers itself).

## 1. Exact size for every prescribed list of types

Give every physical row $x$ over $g$ a type $T_x\subseteq V(H)$, denoting the column fibers in which the row contains a selected entry. A column $y$ over $h$ has type $U_y\subseteq V(G)$ analogously. Types are exact incidence data; copies of a type are indistinguishable apart from their indices.

In block $(g,h)$ let $I$ be the rows over $g$ with $h\in T_x$ and $J$ the columns over $h$ with $g\in U_y$. Write $R=|I|, C=|J|$. Let $X$ be the rows over $g$ with $T_x\cap N_H(h)=\varnothing$, and $Y$ the columns over $h$ with $U_y\cap N_G(g)=\varnothing$; write $u=|X|,v=|Y|$. A cell has no selected neighbor precisely when it lies in $X\times Y$. In that case the cell itself must be selected. No same-fiber edge exists in either graph.

The types are realizable by a dominating set exactly when, in each block, $I$ and $J$ are both nonempty or both empty, and if $uv>0$ then $X\subseteq I,Y\subseteq J$. Their minimum cost in that block is
```
u*v + max(R - (v>0 ? u : 0), C - (u>0 ? v : 0)).
```
Indeed the rectangle $X\times Y$ is forced. After inserting it, every remaining required row or column needs one incident entry. Pair those still uncovered for as long as possible, then join each leftover to an arbitrary active endpoint on the other side. The added size is the maximum of the two residual populations, which is also a lower bound. Every chosen entry respects both types, and the block choices are independent once the types are fixed.

Minimizing this sum over nonnegative integer histograms of the $2^{|H|}$ or $2^{|G|}$ types in each fiber therefore gives the exact domination number, including graphs with isolates and parts of size one. This is a fixed-dimensional histogram problem as the fiber sizes grow, not a closed formula for arbitrary bases.

## 2. At most one deficient row or column per forced rectangle

Assume neither base has isolated vertices. Let $F$ denote the block cost; it can also be written
```
F = max(R + u*max(v-1,0), C + v*max(u-1,0)).
```
In particular it is nondecreasing in the four counts. At a block with $u,v>0$ and $u\le v$, choose a neighbor $h'$ of $h$. Add $h'$ to every type in $X$; now $u=0$ at the target. Each of these rows was previously inactive in $(g,h')$. If no column there already has $g$ in its type, add $g$ to one column over $h'$. Target-block active counts are unchanged. The only possible active-count increases occur at $(g,h')$, and its cost can increase by at most $u$: its row count increases by $u$, its column count by at most one, and deficient counts everywhere can only decrease. All active/deficient feasibility relations remain valid because required labels never disappear and empty versus nonempty is repaired exactly at the affected block. The column repair for $v<u$ is symmetric.

When $u,v\ge2$, the original cost at the target exceeded $\max(R,C)$ by at least $\min(u,v)$, using both terms of the displayed maximum. So that repair never increases cost. Every repair clears the target and cannot create any new nonempty forced rectangle. Starting from a minimum, one obtains a minimum in which every nonempty forced rectangle has $\min(u,v)=1$. Clearing the remaining forced rectangles costs at most one apiece. Thus if $M$ is the optimum and $M_0$ is the optimum with no forced rectangle, $M\le M_0\le M+|G||H|$.

This also makes the exact optimization a finite family of integer linear programs of dimensions fixed by the bases. For each block choose one of $u=0$, $v=0$, $u=1$ with $v\ge1$, or $v=1$ with $u\ge1$. Record presence or absence of active endpoints and require that, in the nonempty-forced cases, no deficient copy is inactive. All are linear equalities/inequalities in the type counts. If $u=1$ and $v\ge1$, the cost is $\max(R+v-1,C)$; if $v=1$ use the transpose; if either count is zero the cost is $\max(R,C)$. One epigraph variable per block linearizes these maxima. This is exact, not a relaxation.

## 3. Rational scaling coefficient and eventual periodic correction

Fix positive integer weights $m,n$ and replace them by $tm,tn$ with integer $t\ge1$. In each macro-block choose in which direction to require zero deficient rows or zero deficient columns. For each of the finitely many choices, take the LP with real nonnegative type masses, fiber masses $m_g,n_h$, the chosen zero-deficit equations, and objective the sum of $\max(R,C)$ linearized by epigraph variables. Ignore the both-empty-or-both-active rule only in this LP. Let $\kappa$ be the smallest feasible optimum. A feasible direction choice exists: choose a total dominating set of $H$, and give every row that type. Thus $\kappa$ is rational and computable from fixed-size LPs.

The already-repaired no-forced-rectangle integer optimum at sizes $tm,tn$ gives a feasible LP input by dividing by $t$. Consequently $M(t)\ge\kappa t-|G||H|$. In the reverse direction, scale a rational LP minimizer by $t$, and within each fiber round to integers while preserving total mass and support (take floors and round up among entries with a fractional part). Each type changes by less than one copy, and all chosen zero-deficit constraints remain valid. Thus the sum of block maxima changes by at most $|G||H|(2^{|G|}+2^{|H|})$. If exactly one side of a block now has active copies, add the missing activation to any copy in the opposite fiber. There is just one new label per repaired block; this does not create deficient pairs or alter activation status in any other block. The cost increases at most $|G||H|$. The full exact optimum is therefore $\kappa t+O_{G,H}(1)$, with the displayed effective bounds. Not every $t$ is claimed to attain $\kappa t$.

For a qualitative strengthening write $\kappa=a/b$ rational. The exact fixed-size integer programs from Section 2 express the predicate that dominating cost at most an integer $w$ is possible as a Presburger formula in $(t,w)$ (no products of variables). For each of the finitely many possible values $c$ of $bM(t)-at$, define the set of positive integers $t$ in which this defect equals $c$, using feasibility at $w$ and infeasibility below $w$. These sets are Presburger-definable; by [Ginsburg–Spanier, Theorem 1.3](https://msp.org/pjm/1966/16-2/pjm-v16-n2-p.pdf), each one-dimensional such set is semilinear and thus ultimately periodic. Taking a common period gives $M(t)=\kappa t+c_{t\bmod d}$ for all sufficiently large $t$. This argument does not give a small period or transient.

For uniform sizes, taking a total dominating set in $G\square H$ and inserting one perfect matching at each chosen macro-block gives $\kappa\le\gamma_t(G\square H)$. For the reverse comparison within a factor two, sample independent uniform representative types in each fiber from any feasible LP. All macro positions have a neighbor in the set of blocks activated by at least one of the respective row/column representatives, because their chosen zero-deficit equations hold with probability one. This set totally dominates the base product and its expected size is at most $\sum_{g,h}(R+C)\le2\sum_{g,h}\max(R,C)$. Thus $\kappa\ge\gamma_t(G\square H)/2$. Here $\gamma_t$ denotes total domination: every vertex, including a selected vertex, needs a selected neighbor.

## 4. A sharp universal saturation threshold when just one side is blown up

Let $G$ have no isolated vertices, and let $H$ have $h$ vertices, without restriction. If every $m_g\ge2h$, then exactly
```
gamma(G[m] square H) = h * gamma_t(G).
```
Upper bound: put one representative of each vertex of a fixed total dominating set of $G$ in each column. Lower bound: call a fiber *full* if all its copies occur somewhere in the chosen entries; let $S$ be the full base vertices. Every nonfull fiber has a globally unused copy. Its vertex in each column must see a selected entry in a different fiber of that very column. In column $j$, let $P_j$ be the nonfull fibers with an entry there. The base set $P_j\cup S\cup\{a_g:g\in S\}$, where $a_g$ is a fixed neighbor of $g$, totally dominates $G$: nonfull vertices have the just-described neighbor, and full vertices have their $a_g$. Thus $h\gamma_t(G)\le\sum_j |P_j|+2h|S|\le |D|$, charging the nonfull entries by column and full entries by copy, without overlap.

The threshold $2h$ cannot be reduced uniformly. In fact for all positive integers $a,b,h$,
```
gamma(K_(a,b) square K_h) = min(a+b, 2h, max(h,min(a,b))).
```
An empty column forces every row to be used, costing at least $a+b$. Otherwise every column is used. If each bipartition class has an unused row, each column needs an entry on both sides, costing at least $2h$. In the remaining case all rows on at least one side are used, requiring at least $\max(h,\min(a,b))$. Three witnesses respectively take one column containing all rows, take a fixed edge in every column, or place entries on the smaller side covering both its rows and all columns. For $a=b=2h-1$, the last formula is strictly below $2h$ (also for $h=1$); for $a=b\ge2h$, it is $2h$.

For an independent two-sided check, $\gamma(K_{t,t}\square K_{t,t})=2t$ for all $t\ge1$. The sphere-count lower bound is $\lceil4t^2/(2t+1)\rceil=2t$. For the upper bound put diagonal matchings in the two blocks over one fixed first-factor part. A physical row on that side is served through the opposite column part; a physical row on the other side has a neighbor selected in every column.

## Scope

These are exact structural statements for specified substitution families, not a new unconditional coefficient for unrestricted Vizing. The neighborhood-block lower bounds of [Davis](https://itsdavis.com/solved-conjectures/results/vizing-representative-projections/neighborhood-block-packing/) are relevant independent prior work; Sections 1–3 concern exact counts and asymptotic scaling with independent fibers. The open-neighborhood convention is important: replacing it by a closed neighborhood would erase the forced cells. See the [baseline](STATE-OF-THE-ART.md) and [verification](verification/replay.js). No priority claim is made.
