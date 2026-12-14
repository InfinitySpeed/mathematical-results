# Uniform dominant-pile period two in Version C OOOOOOB

In Version C, a move removes one token from one positive pile or removes one token each from two distinct positive piles. Play is normal. Fix any number of piles and all sizes except a distinguished pile of size $h$. Write $S$ for the sum of those fixed sizes, and $G_x(h)$ for the Sprague–Grundy value, where $x$ is the fixed vector.

**Theorem.** The outcome has period two for all heights $h\ge 2S$, and the entire Sprague–Grundy value has period two for all $h\ge 3S$:
$$
\mathbf1_{\{G_x(h+2)=0\}}=\mathbf1_{\{G_x(h)=0\}}\quad(h\ge2S),
\qquad G_x(h+2)=G_x(h)\quad(h\ge3S).
$$
Neither constant is asserted optimal. The same proof applies to any fixed family of allowed nonempty subsets of pile labels, removing exactly one per selected pile, as long as the distinguished singleton is allowed. No assumption on the count of other piles is needed. It gives exact reduction to $2S+(h-2S\bmod2)$ for outcomes and $3S+(h-3S\bmod2)$ for nim-values whenever the respective threshold is reached.

## Outcome proof

Let $b_x(h)$ be the indicator of a losing position. For $h\ge1$, the distinguished-singleton move reaches $(x,h-1)$. Every other legal move strictly decreases the sum of fixed pile sizes and either keeps $h$ or lowers it by one. If $a_h$ is one when none of these other options is losing and zero otherwise, then
$$
b_x(h)=a_h(1-b_x(h-1)).
$$
The case $S=0$ is one-pile parity. By induction on $S$, the forcing bits $a_h$ have period two for $h\ge t=2(S-1)+1$: the other piles have sum at most $S-1$ and the new distinguished height is at least $h-1$. Given this forcing periodicity, for $h\ge t+1$:
- If $a_h=0$, both $b_x(h)$ and $b_x(h+2)$ vanish.
- If $a_h=a_{h+1}=1$, the two recursion steps toggle twice.
- If $a_h=1$ and $a_{h+1}=0$, then also $a_{h-1}=0$, so $b_x(h)=b_x(h+2)=1$.

This proves stabilization at $2S$.

## Sprague–Grundy proof

Let $U_h$ be the set of nim-values of all options except the distinguished-singleton move. If $u_h<v_h$ are the first two nonnegative integers outside $U_h$, then
$$
G_x(h)=f_h(G_x(h-1)),\quad
f_h(z)=
\begin{cases}
v_h&z=u_h,\\
u_h&z\ne u_h .
\end{cases}
$$
By induction, the sets $U_h$ and hence the maps $f_h$ are 2-periodic for $h\ge t=3(S-1)+1$; the base is again one pile. The two-step map $f_hf_{h+1}$ maps the two-element range $R_h=\{u_h,v_h\}$ to itself. If $u_h=u_{h+1}$, the map is the identity on $R_h$. Otherwise it is constant on $R_h$: injectivity there would require $u_{h+1}\in R_h$ to distinguish the inputs and $u_h\in\{u_{h+1},v_{h+1}\}$ to distinguish the outputs, implying both $u_h\le u_{h+1}$ and $u_{h+1}\le u_h$. A constant self-map is idempotent. Thus for $h\ge t+2$, $G_x(h)$ is fixed by the two-step map (compare its antecedent at $h-2$), giving the bound $3S$.

## Exact slow 2-Nim comparison

As in [Gurvich–Heubach–Ho–Chikin, Slow k-Nim, §4](https://math.colgate.edu/~integers/ug3/ug3.pdf), Version C on $n$ piles, equivalently Moore's slow 2-Nim, can be represented exactly by the distinct game *exact slow 2-Nim* on $n+1$ piles, using an auxiliary pile at least as large as the total of the real piles. A single-pile move uses the auxiliary pile as its second pile; a two-real-pile move does not. The auxiliary pile remains at least the real-pile total and so is available whenever the real total is positive. When the real total is zero there is no pair to move. The option correspondence inductively preserves nim-values. This observation does not turn results limited to six piles of *exact* slow 2-Nim into a solution of all six-pile Version C positions: those require seven piles in the embedding.

## Scope, priority and checks

The [pre-test gate](BASELINE.md) cites the initial and closest same-rule results. [Sánchez Galán–Xu, arXiv:2611.27343](https://arxiv.org/abs/2611.27343), §3, studies remoteness in the exact-two game and credits the earlier outcome/nim-value correspondence; §9 distinguishes the open six-pile Moore remoteness problem. The extra-pile correspondence is included as background, not as a new claim. Exact-game translation results there are not the distinguished-singleton game recurrence analyzed here. The threshold/nonthreshold dense-multiplicity problem discussed by McBee remains separate. We did not find these uniform linear preperiod bounds in the located Version C sources, but do not claim certified priority.

This does **not** close the full six-pile classification when all pile sizes are comparable. The obvious finite-state attack by truncating ordered gaps and keeping their parities is already false for each cutoff 0 through 6. The verifier gives explicit primitive game-state collisions for each; for cutoff 6, $(3,10,11,11,16,17)$ is winning and $(3,12,13,13,18,19)$ is losing, though the two encoded gap signatures agree.

Run `node verify.mjs`: the distinguished-height slice dynamic program and independent literal recursive Sprague–Grundy evaluation agree on 150,635 states across 24 fixed boxes and three through eight piles. It tests 408,531 additional SG periodic comparisons, 507,049 outcome periodic comparisons, and seven exact gap-quotient collision pairs. The theorem itself is analytic, not inferred from these counts; some controls occur in overlapping boxes. A compact signature was attempted first, then replaced by the two separate period arguments and exact replay.
