# Finite-horizon online coloring of unit intervals

This note gives exact finite-size results for **closed unit intervals**, including the worst-case performance of FirstFit on graphs of a prescribed order, an exact finite-horizon range for optimal online coloring, and a computer-assisted result for a known bounded start band. The unrestricted competitive-ratio problem is not solved.

## 1. FirstFit at fixed order

Write $F(n,W)$ for the maximum number of colors FirstFit can use, over all arrival orders of $n$ closed unit intervals with clique number at most $W$. Put $w=\min(n,W)$.

**Theorem 1.** For all positive integers $n,W$,

$$ F(n,W)=\min\left(2w-1,\left\lfloor\frac{n+w}{2}\right\rfloor\right). $$

In particular, the minimum number of vertices on which FirstFit can use its extremal $2W-1$ colors is $3W-2$.

**Proof.** The standard degree bound gives at most $2w-1$ colors: the neighbors of the interval $[x,x+1]$ can be covered by the two cliques containing $x$ and $x+1$, each of size at most $w-1$ after excluding that interval. Also, a FirstFit coloring is complete: every two different color classes have an edge between them. The singleton classes therefore form a clique. If $c$ colors are used, at least $2c-n$ classes are singletons, giving $c\le\lfloor(n+w)/2\rfloor$. This latter inequality is not new; it also follows from the more general achromatic-number inequality of Chartrand et al. [1].

For equality, take $t=\min(w-1,\lfloor(n-w)/2\rfloor)$ and $m=w+2t$. For $w=1$ the result is immediate. Otherwise take the $(w-1)$st power of the path on vertices $0,\ldots,m-1$, represented by equally spaced unit-interval starts with spacing $s$ satisfying $1/w<s<1/(w-1)$. Two vertices are adjacent exactly when their index difference is at most $w-1$.

Present the $t$ pairs $(i,w+t+i)$ for $i=0,\ldots,t-1$ in this order, then present the $w$ central vertices $t,t+1,\ldots,t+w-1$. Each pair is nonadjacent, and each of the two outer blocks is a clique, so the pairs receive exactly the colors $1,\ldots,t$. Every central vertex is adjacent to a member of every pair: the index separation $w+t\le2w-1$ leaves no uncovered integer between the two radius-$(w-1)$ neighborhoods. The central block is a clique, and consequently receives $w$ additional colors. If $n>m$, append isolated intervals far away. The whole instance has clique number $w$ and uses $w+t$ colors, giving equality. $\square$

## 2. Optimal online coloring in a short horizon

Let $R(W,n)$ be the optimal deterministic online worst-case number of colors over inputs with at most $n$ intervals and clique number at most $W$. The online algorithm may know both bounds. Starts need not lie in a bounded band in this definition.

**Theorem 2.** For $1\le n\le W+2\lfloor W/2\rfloor+1$,

$$ R(W,n)=\min\left(n,\left\lfloor\frac{n+W}{2}\right\rfloor\right). $$

**Proof.** The upper bound follows from Theorem 1. For $n<W$, a clique of $n$ intervals supplies equality. Otherwise write $t=\lfloor(n-W)/2\rfloor$ and $b=W-t$. The hypothesis gives $t\le\lfloor W/2\rfloor$. The lower bound is the following parameterized form of the separation strategy of Epstein and Levy [2, Theorem 5].

1. Present $t$ copies starting at 0, with color set $A$.
2. In the gap $(5/4,7/4)$ present starts at successive midpoints. After a color outside $A$, move the lower boundary to that midpoint; after a color in $A$, move the upper boundary to it. Stop when exactly $b$ distinct colors outside $A$ have appeared. The intervals in this phase are one clique, so the phase lasts at most $t+b=W$ moves. Every start with a new color is strictly to the left of every start with a color in $A$.
3. Let $x$ be the rightmost start receiving a color outside $A$. Present $t$ copies starting at $x-1$.

The last copies meet all $t$ initial intervals, all $b$ fresh-color intervals of phase 2 (including endpoint equality), and no original-color intervals of phase 2. The initial and phase-2 intervals do not intersect. Thus the clique number is at most $\max(W,2t,t+b)=W$, and the final copies force $t$ further colors. Altogether at least $W+t$ colors appear, within $W+2t\le n$ presentations. All starts actually lie in $[0,2)$. $\square$

Consequently, for $W\le k\le\lfloor3W/2\rfloor$, the least worst-case number of presentations that can force $k$ colors is $2k-W$. Forcing seven colors with clique number four requires at least ten presentations, but this alone neither proves a seven-color strategy nor rules one out.

## 3. Known start bands and an exact three-band result

Denote by $R_C(W)$ the corresponding online game when starts are confined to a fixed half-open interval $[a,a+C)$ whose location is known to Algorithm, where $C$ is a positive integer.

The lower construction in Theorem 2 at $t=\lfloor W/2\rfloor$ takes place in two bands. Conversely two unit bands each induce a clique. If Algorithm reuses any compatible color currently appearing only in the opposite band, or takes a new color when none exists, the resulting cross-band pairs form a maximal matching in the bipartite graph of nonedges. Given $N$ vertices and clique number at most $W$, an optimal offline coloring of this interval graph induces a matching of size at least $N-W$. Any maximal matching contains at least half the edges of a maximum matching, rounded up. Hence the number of online colors is at most $\lfloor(N+W)/2\rfloor\le\lfloor3W/2\rfloor$, and

$$ R_2(W)=\lfloor3W/2\rfloor. $$

**Theorem 3 (computer-assisted).** $R_3(4)=6$.

Here is the finite reduction used for the upper bound. Write each start uniquely as $a+i+f$ with integer band $i\in\{0,\ldots,C-1\}$ and $0\le f<1$. Sort the vertices by fractional part $f$, breaking ties by decreasing band index and then by arrival order within a band. Store the word of band/color pairs in this order. Two vertices are adjacent exactly when their bands agree, or when their bands are consecutive and the left-band vertex comes later in the word. The tie convention preserves closed-interval intersections at distance exactly one. Other pairs cannot intersect.

A Builder action inserts a band into a gap of the current word. It is legal if the resulting uncolored graph has clique number at most $W$. Each abstract legal insertion can be realized by a fractional point in an open gap, using distinct interior fractional starts throughout; conversely every real presentation, including coincidences, induces an abstract insertion via the tie convention. Thus the finite game captures the bounded-band problem exactly. There are at most $CW$ vertices because each band is a clique. For a fixed palette of $K$ colors define a state to be winning for Builder if some legal insertion either has no available color or has a winning successor for every available color. A state with no such insertion is losing. This recurrence terminates and has no numerical approximation. Color renaming preserves game value; reflection (reverse the word and map $i$ to $C-1-i$) also preserves game value.

For $C=3,W=4,K=6$, both implementations supplied here evaluate the empty state as losing for Builder. `strip_profile.cpp` uses prefix/suffix clique profiles and symmetry; `strip_literal.cpp` instead rebuilds integer-scaled starts and checks clique size by sorting and sliding a length-one window, with no reflection symmetry and every physical palette color. For the profile computation, at a fractional gap $g$ the clique across adjacent bands $i,i+1$ has cardinality equal to the suffix count of band $i$ plus the prefix count of band $i+1$. An insertion into the left band increases all such clique counts up to its gap; an insertion into the right band increases those from its gap onward. Prefix and suffix maxima therefore decide legality exactly. The two computations examine respectively 1,981,344 and 3,085,517 states. Theorem 2 gives the lower bound of six already in two bands; a separate 24-node winning strategy against five colors is provided as a certificate.

The upper bound applies to the **known band** of length three; it is not an upper bound for unrestricted starts or for a band of unknown location chosen after the sequence. In particular unrestricted $R(4)$ remains between six and seven.

## 4. A quantitative random-order consequence

For the path-power witness in Theorem 1 with $w=W$ and $t=W-1$, let $p_W$ be the probability that a uniformly random arrival order causes FirstFit to use $2W-1$ colors. Consider the event that the $2W-2$ outer vertices precede all $W$ central vertices, and the two independent outer-clique arrival permutations assign the same color to corresponding pairs. The event has probability

$$ q_W=\frac{1}{\binom{3W-2}{W}(W-1)!}. $$

It is sufficient for the extremal coloring irrespective of the subsequent central order. Thus $p_W\ge q_W$. On $M$ mutually disjoint copies, relative arrival orders are independent, and FirstFit colors each copy as if presented separately. Consequently the probability of hitting $2W-1$ is at least $1-(1-q_W)^M$. The expected number of colors is at least $2W-1-(W-1)(1-q_W)^M$.

Ye et al. [3, Theorem 5] use the original Epstein–Levy construction with $W(2W-1)$ vertices and one guaranteed favorable permutation. Their proof gives the sufficient failure bound $(1-1/[W(2W-1)]!)^M$. Replacing that witness and event by the above improves this **explicit sufficient finite-size bound**: for fixed failure tolerance, the logarithm of the sufficient number of copies drops from order $W^2\log W$ to order $W\log W$. The known limiting expectation and competitive ratio are unchanged. This estimate does not show that the new probability is optimal.

## Reproduction

All arithmetic in the programs is exact. Run `bash verify.sh` in this directory (Python 3 and a C++17 compiler). The strip computation may take several minutes. Results include the independent exhaustive finite games, analytic branch and witness controls, and exhaustive random-order checks for widths 2–4. See [RESULTS.md](RESULTS.md).

## References and scope

1. G. Chartrand, F. Okamoto, P. Zhang and Z. Tuza, *A note on graphs with prescribed complete coloring numbers*, J. Combin. Math. Combin. Comput. 73 (2010), 77–84, [Theorem 2.10](https://combinatorialpress.com/article/jcmcc/Volume%20073/vol-073-paper%206.pdf). The general achromatic lower bound on graph order implies the singleton bound used here. See also Bacsó et al., [arXiv:1312.7522](https://arxiv.org/abs/1312.7522), §1.
2. L. Epstein and M. Levy, *Online interval coloring and variants*, ICALP 2005, 602–613, [full version](https://math.haifa.ac.il/lea/cibbsr.pdf), Theorems 3–5. The degree bound, extremal FirstFit color count without order restriction, and the separation idea are established there. The finite-horizon lower construction above explicitly adapts that idea.
3. X. Ye, Y. Xu, Z. Wang, J. Zheng and Y. Li, *FirstFit online coloring in the random order model*, [arXiv:2608.29603v1](https://arxiv.org/html/2608.29603v1), §4.1, Theorem 5.
4. C. Biró and I. R. Curbelo, *Improved lower bound on the on-line chain partitioning of semi-orders with representation*, Discrete Math. 346 (2023), 113656, [arXiv:2111.04790](https://arxiv.org/abs/2111.04790). Their unrestricted lower bound is $\lceil3W/2\rceil$, and $R(3)=5$.
5. I. R. Curbelo and H. R. Malko, *On the on-line coloring of unit interval graphs with proper interval representation*, DMTCS 27 (2025), [arXiv:2401.05648](https://arxiv.org/abs/2401.05648). Their seven-color result at clique number four concerns proper representations, not necessarily equal lengths.
6. I. R. Curbelo, *Improved asymptotic lower bound for online unit interval coloring*, [arXiv:2612.41520v1](https://arxiv.org/html/2612.41520v1), Theorem 1.1: unrestricted lower bound $\lfloor(8W+1)/5\rfloor$.
7. H. Zarrabi-Zadeh, *Online coloring co-interval graphs*, [2007 paper](https://cglab.ca/~zarrabi/files/papers/CSICC07/coloring.pdf), Theorem 1. An analogous linear-size witness already appears for the complementary adjacency problem, where disjoint intervals are adjacent.
8. B. Krekelberg and A. H.-H. Liu, *On the FirstFit algorithm for online unit-interval coloring*, [arXiv:2502.06558](https://arxiv.org/abs/2502.06558). This work allows mixed open and closed intervals; the present results are only for closed intervals.
9. M. Zaker, *Results on the Grundy chromatic number of graphs*, Discrete Math. 306 (2006), 3166–3173, [DOI](https://doi.org/10.1016/j.disc.2005.06.044). The relation between matching/edge domination in a complement and Grundy coloring of co-bipartite graphs is established background.

The contributions asserted here are the explicit finite-order path-power extremizer, the resulting finite quantitative random-order guarantee, and the exact bounded-band computation. The finite-horizon theorem is an elementary synthesis of existing techniques. No claim is made to priority for known ingredients or for solving the unrestricted problem.
