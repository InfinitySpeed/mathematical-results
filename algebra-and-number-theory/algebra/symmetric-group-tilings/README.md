# Multiple tilings of symmetric groups by conjugacy classes

A complete classification, up to permutation equivalence, of pairs \((X,H)\) in \(S_n\) where \(X\) is a conjugacy class and \(H\) a subgroup, with every group element having the same positive number of representations \(xh\). This extends [Fang–Yang, Problem 1.1](https://arxiv.org/html/2612.34750v1) from maximal and Young subgroups to arbitrary subgroups.

## Main results

For the class of full cycles, precisely the iterated natural imprimitive wreath products of the symmetric groups and the three exceptional primitive groups \(\operatorname{AGL}_1(5),\operatorname{PGL}_2(5),\operatorname{P\Gamma L}_2(9)\) are tilers. The number of permutation-conjugacy classes of such subgroups satisfies \(f(1)=1\) and

\[ f(n)=\sum_{d\mid n,\ d\ge2}(1+\mathbf1_{d\in\{5,6,10\}})f(n/d). \]

For all other conjugacy classes, the existing maximal and Young subgroup possibilities are exhaustive except for two additional nonmaximal cases: \(S_2\wr D_8\) in degree 8 and \(\operatorname{PGL}_2(5)\) fixing an extra point in degree 7. The latter classes have multiplicities 8 and 20 respectively.

The proofs are analytic except for small finite character and subgroup certificates, reproduced by the dependency-free script.

- [Full-cycle classification](full-cycles.md)
- [All remaining classes](non-full-cycles.md)
- [Enumeration corollary](enumeration.md)
- [Exact replay](verify.js), run with Node.js: `node verify.js`
- [Sources and verification scope](sources.md)

This addresses Problem 1.1 only; the separate general finite simple group question remains open. The result has not undergone peer review; scientific priority remains provisional.
