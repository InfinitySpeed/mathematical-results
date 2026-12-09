# Four derived upper bounds for finite planar unit distances

Let \(u(n)\) be the maximum number of pairs of distinct points at Euclidean distance 1 among \(n\) distinct planar points. These bounds concern fixed small cardinalities, not the asymptotic unit-distance problem.

| \(n\) | Prior constructive lower bound | Prior upper bound | Improved upper bound |
|---:|---:|---:|---:|
| 27 | 81 | 85 | 84 |
| 28 | 85 | 91 | 89 |
| 29 | 89 | 97 | 95 |
| 30 | 93 | 103 | 101 |

## Public input and comparison

The post-October table at [Every Edge But One](https://artwaste.land/strata/every-edge-but-one/) gives the previous upper bounds 85, 91, 97, 103 and the displayed lower bounds. It derives its upper bounds by one-vertex deletion from its open-data and computer-assisted result \(u(24)=68\), [The Sixty-Ninth Distance](https://artwaste.land/strata/the-sixty-ninth-distance/), with artifacts at [10.5281/zenodo.23272696](https://doi.org/10.5281/zenodo.23272696). The latter explicitly notes it has not been refereed outside its project. We use its upper bound as a cited premise and have not reproduced its entire exhaustive graph search. The older upper bounds in [Alexeev, Mixon, and Parshall](https://arxiv.org/abs/2412.11914) are weaker; the strongest public baseline found is used here. Every proof below is valid for any unit-distance graph once the cited upper bound at 24 points is accepted. No claim is made about optimality, external acceptance, or a full proof of \(u(24)=68\) by this project.

We checked direct search for the new numerical bounds and the later [11-vertex obstruction project](https://artwaste.land/strata/every-edge-but-one-at-eleven/) for a stronger published finite bound. The latter is the cited source of the obstruction used in the proof for \(n=24\), not a new improvement for the cases above.

## Elementary observations

1. Given the unit-distance graph of a configuration on \(n\) points, deletion of a set \(S\) of vertices leaves exactly \(m-\sum_{v\in S}\deg(v)+e(S)\) edges, where \(m\) was the original number of edges and \(e(S)\) is the number of edges with both endpoints in \(S\). Its edge count is at most \(u(n-|S|)\).
2. Averaging the edges over the \(n\) single-vertex deletions gives \(u(n)\le\lfloor n\,u(n-1)/(n-2)\rfloor\). Starting at \(u(24)\le68\), this gives \(u(25)\le73\), \(u(26)\le79\), and \(u(27)\le85\).
3. Two points have at most two common unit-distance neighbors: those neighbors belong to the intersection of two distinct unit circles.

## Proof of \(u(27)\le84\)

Suppose a configuration on 27 points has 85 edges. By observation 1 and \(u(26)\le79\), all degrees are at least 6. Their sum is 170, only eight more than \(6\cdot27\). Thus at least 19 vertices have degree exactly 6. Call their set \(L\); write \(H\) for the other vertices.

Two adjacent vertices of \(L\) would yield a 25-point graph with \(85-6-6+1=74\) edges after deletion, violating \(u(25)\le73\). So \(L\) is independent. At least \(6\cdot19=114\) edge-ends in \(L\) would need to be matched by edge-ends in \(H\), but \(H\) has at most \(170-114=56\) edge-ends. Contradiction.

## Proof of \(u(28)\le89\)

The improved bound for 27 points first gives \(u(28)\le\lfloor28\cdot84/26\rfloor=90\). Suppose a configuration on 28 points has 90 edges. Its minimum degree is at least \(90-84=6\). The sum of degrees is \(180=28\cdot6+12\), so the set \(L\) of degree-six vertices has size at least 16, and the set \(H\) of higher-degree vertices has size at most 12.

If any three vertices in \(L\) span two or more edges, deleting them leaves at least \(90-3\cdot6+2=74\) edges on 25 vertices, contradiction. Thus the maximum degree in the induced graph on \(L\) is at most one. Every vertex of \(L\) has at least five neighbors in \(H\), so it is a common neighbor of at least \(\binom52=10\) unordered pairs from \(H\). There are at least \(16\cdot10=160\) incidences of this form. Observation 3 yields at most \(2\binom{12}{2}=132\) incidences, contradiction.

## Consequences

Two more single-vertex deletions give \(u(29)\le\lfloor29\cdot89/27\rfloor=95\) and \(u(30)\le\lfloor30\cdot95/28\rfloor=101\). These are consequences of the same proof, not distinct method claims.

See the [extension to 31–51 points](../results/geometry/discrete-geometry/unit-distance/finite-31-to-51/README.md).
