# A linear optimality bound for the bipartite DP-color forest polynomial

For a finite simple bipartite graph $G$, write $m=|E(G)|$, $g=\operatorname{girth}(G)$ when cyclic, and $F_G(q)=\sum_{A\text{ forest}}(-1)^{|A|}q^{|V(G)|-|A|}$. “Full cover” means that every edge uses a perfect matching of the $q$ available labels; “cycle-shattering” means no simple base cycle has a compatible choice of labels following these matchings.

**Theorem.** For every full cover $H$, its proper DP-color count is at least $F_G(q)$ provided $q\ge m-g$. For $q>m-g$, equality holds exactly for the cycle-shattering covers. The same strictness holds at $q=m-g\ge1$ if $G$ is connected and has even order. Forests have the usual exact product for every $q$.

Consequences:

* This separates minimization from existence: above a linear-in-edges cutoff the forest bound is attained **if and only if** a cycle-shattering cover exists. A polynomial upper bound in graph order for the eventual DP-color threshold on any bipartite graph class is equivalent to a polynomial upper bound for eventual existence of such covers on that class.
* The paper's $m+2^m$ sufficient overall threshold improves to $\max(m-g,\min(2^\beta,1+N_C))$, where $\beta=m-|V|+\operatorname{comp}(G)$ is the cycle rank and $N_C$ the number of simple cycles. For **plane bipartite graphs** it improves to $\max(m-g,m-|V|+\operatorname{comp}(G)+1)$. This is linear in graph order; the order of growth is sharp in this class by the source's known $K_{2,t}$ examples.
* The eventual threshold for **$K_{3,3}$ is exactly 6**. At $q=5$ all covers have strictly more than 2020 proper colorings; at $q=6$ the minimum is 8910, and the same forest polynomial applies for every $q\ge6$. The six-label witness uses actual permutations, not cyclic shifts.
* Any cycle-shattering cover of $K_{a,b}$, $a,b\ge2$, requires $q\ge1+(a-1)(b-1)$ by the girth-eight Moore count. This is a lower bound for cover existence, not a quadratic lower bound for the unrestricted DP-color threshold.

The [source's question](https://arxiv.org/html/2608.02335v1#S1.SS3) asks for a linear or polynomial threshold in the general bipartite case. The optimality part is now linear in edges, but finding polynomial-size shattering covers for all bipartite graphs is left open. The unrestricted eventual-polynomial question of [Kaul–Mudrock](https://www.math.iit.edu/~kaul/papers.html) is not answered. The planar face-circulation method is classical (e.g. [Datta–Kulkarni–Roy](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.STACS.2008.1346)); its use here is combined with the new counting bound. See the [proof](proofs/PROOF.md), [ledger](hypotheses.csv), and [verification](verification/).
