# An unbounded induced-cycle versus domination gap in 2-connected cubic graphs

**Theorem.** For every positive integer $k$ there is a simple 2-vertex-connected
cubic graph on $n=60k$ vertices with induced-cycle vertex number
$c_{\rm ind}=36k$ and $(1,2)$-domination number $\gamma_{1,2}=37k$.
Thus $c_{\rm ind}-n/2=n/10$ and $\gamma_{1,2}-c_{\rm ind}=n/60$ both
grow linearly. No fixed additive increase of the $n/2$ threshold in the
induced-cycle versus domination comparison can repair the implication,
even within 2-vertex-connected cubic graphs.

## Background and scope

The induced-cycle vertex number is the largest size of a vertex set inducing
a 2-regular subgraph. A $(1,2)$-dominating set gives every unselected vertex
at least one selected neighbor and every selected vertex at least two
selected neighbors; $\gamma_{1,2}$ is the least size of such a set.

[Knor, Sedlar and Škrekovski, arXiv:2608.17851v2](https://arxiv.org/html/2608.17851v2)
already refuted two conjectures of Erveš and Tepeh. Their reported examples
include a finite surplus of $3$ over $n/2$ plus an infinite family with surplus
$2$. This note builds on their published $H(1)$ and proves the stronger
unbounded-threshold statement just described. It does **not** refute Henning's
open conjecture $c_{\rm ind}\ge n/2$.

## Construction and connectivity

Set $m=3k$. From the 20-vertex graph $H(1)$ of Knor, Sedlar and Škrekovski,
delete the edge $v_1z_1$, creating two ports called left and right,
respectively. Use $m$ copies of this fragment, connect the right port of each
to the left port of the next, and close the ring. The graph is simple and
cubic. The accompanying checker reconstructs $H(1)$ directly from its
published labeled definition and verifies connectivity after deletion
of each of its 30 edges. In particular the fragment is connected. If deleting
an internal edge disconnects the fragment, the two ports are separated,
because reinserting $v_1z_1$ reconnects them. The rest of the ring supplies
an alternative path between them. The inter-copy edges are not bridges
either, as each copy is connected. A bridgeless connected cubic graph has
no cut vertex: otherwise a component after deleting that vertex has only
one of its incident edges to it, and that edge would be a bridge.

## Exact transfer calculation

At a left boundary let $a=x+2y$, where $x$ is the selection state of the
previous copy's right port and $y$ the state of this copy's left port.
At the right boundary let $b=z+2w$, where $z$ is this copy's right-port
state and $w$ the next copy's left-port state. All four bits are binary.
Define $C[a,b]$ as the maximum number of selected vertices inside the
current copy subject to the 2-regular condition at its selected vertices.
Define $D[a,b]$ as the minimum subject to the domination condition at all
its vertices. Include the specified external neighbor bit in each port
degree. Enumerate all $2^{20}$ subsets of the fragment; the tables are:

    C = [ [ 12, 11, 12, -- ],  D = [ [ 13, 14, 13, 13 ],
          [ 12, 11, 12, -- ],        [ 11, 13, 11, 12 ],
          [ 12, 11, 12, -- ],        [ 13, 14, 13, 13 ],
          [ --, --, --, 12 ] ]       [ 12, 13, 12, 13 ] ]

Neighboring copies have the same shared two-bit boundary, so each feasible
global selection corresponds to a closed walk of length $m$ in the four-state
transfer tables. Conversely, witnesses for every step of any such walk
combine, since the local checks include all cross-copy edges at both endpoints.

For $C$, every finite entry is at most 12 and every copy can use state
$0\to0$, of value 12; hence $c_{\rm ind}=12m=36k$.

For $D$, use the potentials $\phi=(-4,0,-4,-2)$. The sixteen direct
inequalities $3D[a,b]-37\ge\phi(b)-\phi(a)$ telescope to give cost
at least $37m/3$. The closed walk $1\to0\to3\to1$ has costs
$11+13+13=37$. Repeat it $m/3$ times to attain the lower bound. Thus
$\gamma_{1,2}=37m/3=37k$.

**Reproduction:** run python3 verify_ring.py (Python 3.10+; no dependencies).
Its exhaustive check covers both transfer tables and verifies all connectivity
and potential claims used above. The theorem and the checker together
give a finite computer-assisted proof for an infinite family.
