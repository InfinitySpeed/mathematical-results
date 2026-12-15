# Equal sums of cubes inside one residue class

Literature gate, 2026-12-15 12:30 UTC.

- [Erdős #1206](https://www.erdosproblems.com/1206) asks for one positive-density set of roots whose cubes are Sidon; the canonical statement and 1980 source, p. 109, are linked there. The related finite linear-size problem is also open in the sources checked.
- [Dubickas–Novikas, Theorem 1.1 and Lemma 2.4](https://doi.org/10.1002/mana.202000334) already rule out cubic integer polynomials as Sidon sequences, including the cubes on every fixed arithmetic progression and every tail. We will not claim this fact as new.
- [Garaev–Garayev–Konyagin, Theorems 3–5](https://arxiv.org/html/2602.08807v1) give a sharp square-root threshold infinitely often without congruence restrictions (a Pell family), collision windows of width O(N^(2/3)) for every N, and infinitely many collision-free windows of width N^(4/7-epsilon). Their Section 6 also uses Euler–Binet and dilation.
- [Davis' research report](https://itsdavis.com/solved-conjectures/results/erdos-1206-sidon-cubes/) claims a single infinite sublinear-density construction with a dyadic count of order x^(8/9) up to logarithmic loss. That result is separate from finding collisions inside prescribed residue classes.

The exact target for this rotation is the quantitative conjunction: do arbitrarily large nontrivial four-distinct cube collisions of spread O_{m,a}(sqrt(N)) occur with every root in the prescribed class a mod m? This extra congruence in the square-root window is not stated by the cited results. No worldwide-priority assumption: check explicit congruence restrictions in the Pell construction and compare with the known progression obstruction. This does not resolve positive-density Sidon subsets.
