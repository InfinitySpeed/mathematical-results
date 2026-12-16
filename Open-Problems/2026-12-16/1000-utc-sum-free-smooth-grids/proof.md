# Small Schur chromatic numbers of prime-supported semigroups

For a set P of primes (possibly infinite), let M(P) be the positive integers all of whose prime factors belong to P, including 1. Its Schur chromatic number is the minimum number of sum-free classes partitioning M(P), or infinity if none. A class is sum-free if it contains no x+y=z, including x=y. This is a separate structural question from improving the unconditioned extremal function for arbitrary N-element sets.

## An exact threshold from one missing prime

For each k=1,2,3,4,5, write p_k=2,5,13,43,157, respectively. Then
$$
\chi_{\rm Schur}(M(P))\le k
\quad\Longleftrightarrow\quad
P\text{ omits a prime at most }p_k.
$$
Thus the least missing prime completely determines the minimum up to five. In particular **omitting even one prime at most 157 suffices for a five-color partition of the entire semigroup**, even when infinitely many other primes are allowed. Conversely if all these primes are allowed, at least six colors are necessary. We do not give a k=6 threshold.

Write S(k) for the largest avoidable initial interval, with the classical values 1,4,13,44,160; see [Heule, Schur Number Five](https://ojs.aaai.org/index.php/AAAI/article/view/12209). The number p_k is the largest prime ≤S(k)+1. If all primes at most p_k lie in P, every integer in [1,S(k)+1] lies in M(P), so the lower bound is the Schur obstruction. In the converse direction let p≤p_k be missing. Each x in M(P) is nonzero modulo p. A Schur-coloring of the nonzero residues of Z/pZ pulls back to M(P). The required modular certificates are known from [Fredricksen–Sweet](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r32) (symmetric ordinary certificates for n=p−1 imply modular certificates for p≠3 by replacing a wrapped equation with its negation). Direct self-contained certificates for every prime p≤157, using the number of colors appropriate to its first threshold, are recorded in [certificates.json](certificates.json). The positive residue and difference tests in [verify-modular.js](verify-modular.js) certify all 37 partitions, 258,605 ordered sums and 54,459 within-class differences. The shallow depth-44 construction used for p=149,151,157 is motivated by Fredricksen–Sweet's published depth evidence; the independent checks do not assume completion of a search or infer an impossibility from a timeout. We credit all prior modular ingredients; no claim that these primes are new modular records.

At k=2, this says exactly that at least one of 2,3,5 is missing. For example, on integers coprime to 5 the two classes are residues {±1} and {±2} modulo 5. If 2 is allowed, then the ceiling-half guarantee for a finite set is sharp at every cardinality for any two-colorable M(P): take disjoint pairs (2^{3j},2^{3j+1}), and add a single element for odd cardinality.

## Rigidity of every two-coloring with one extra prime

In any valid two-coloring of M({2,3,q}), successive exponents of 2 alternate because x+x=2x. The equation x+3x=4x forces the colors of x and 3x to differ, since x and 4x have the same color. Consequently
$$
c(2^i3^j q^e)=i+j+a_e\pmod2.
$$
For a primitive Schur triple a+b=c (gcd(a,b)=1), at most one term has positive q-exponent. If the two q-free terms have different forced parity, this triple imposes no condition. If their parity is the same, then every q^k-scaled copy imposes a_{k+e}−a_k=b in F2, where b is one plus the common parity plus the 2,3-parity of the q-divisible term. The q-free triples are all colored properly by the displayed checkerboard, proved below. Thus a complete set of primitive S-unit triples is an exact decision procedure for the colorings, not merely a necessary test.

For any finite nonempty family of constraints (e_i,b_i), let d=gcd(e_i). A solution over k≥0 exists exactly when some bit B satisfies b_i=B(e_i/d mod2) for all i. Necessity follows by a Bézout path of positive or negative shifts giving net change d, translated far enough that no intermediate subscript is negative. This gives a_{k+d}−a_k=B for all sufficiently large k; summing d-shifts yields the required identity. Sufficiency follows by setting a_{r+td}=a_r+tB separately for r=0,…,d−1. Moreover each known e_i-step allows extension from sufficiently large k back to every k, so in the compatible case exactly d starting bits can be chosen freely for a fixed B. If there are no constraints, all the layer bits are free.

Using the complete radical-10^7 catalogue of [von Känel–Matschke](https://bmatschke.github.io/solving-classical-diophantine-equations/) (Table 2; 432,408 primitive triples), all prime extras q with 5≤q≤1,666,666 are covered, since rad divides 6q. Among **125,794** possible extras, q=5 has no two-coloring; **71** force a unique coloring up to global reversal; **125,722** permit arbitrary independent flips of the q-adic layers. Every constraint for q≠5 in this range has e=1 and agrees with the modulo-five coloring. The catalogue contains positive-q primitive triples at 230 of the primes; the other primes contribute none in the complete dataset. Among the 279 relevant positive-q rows in the catalogue, all were cross-checked with independent parsing and modulo-five tests. The catalogue itself is not republished here; [rigidity.js](rigidity.js) verifies against the authors' source file, and [catalogue.py](catalogue.py) provides a second exact replay. The 5 exceptional conflict can also be witnessed directly by 1+4=5 and 2+3=5. For primes beyond the catalogue bound, two-colorability still follows from the theorem, but layer rigidity is not classified here. No new S-unit enumeration limit is claimed.

## Exact smooth rectangles with missing rows

Let A={2^i3^j : 0≤i<n, j∈J}, with arbitrary finite J⊆nonnegative integers. If n=1, all |J| entries are sum-free. Otherwise for even n the optimum is n|J|/2. For odd n≥3 the exact optimum is
$$
\left\lfloor\frac n2\right\rfloor |J|+
\sum_{\text{maximal consecutive runs }R\text{ of }J}
\left\lceil\frac{|R|}2\right\rceil .
$$

Proof: the primitive {2,3}-smooth equations are 1+1=2, 1+2=3, 1+3=4, and 1+8=9. Pairwise coprimality after dividing by gcd implies one term is 1 and the remaining nontrivial terms have disjoint support, so only 1+2^a=3^b or 1+3^b=2^a remain. In the first, a≥3 implies b even modulo 8, and (3^{b/2}−1)(3^{b/2}+1)=2^a forces the factors 2 and 4; smaller a are immediate. In the second, even b gives 2 modulo 8 and odd b gives 4 modulo 8, hence only b=1,a=2. This also proves the checkerboard coloring since each primitive triple has two terms of different parity of i+j.

A fixed j row is a path under doubling. Even n gives upper n/2 in each row. If n is odd, the unique independent set of maximum (n+1)/2 in a row is all even i; two consecutive maximal rows are forbidden by the scaled copy of 1+3=4. Thus at most half-rounded-up per run can be maximal. For equality choose one i-parity on each row, alternate the chosen parity within each consecutive run of J and choose even on the first row. Then no doubling or 1+3=4 can survive, 1+2=3 already contains a doubling pair, and 1+8=9 cannot survive because its first two summands in a fixed row have opposite i parity. This construction ignores gaps safely. The formula adds over separate intervals of i where at least three indices between intervals are missing, because no primitive triangle spans an i-difference beyond three. The literal integer search [grid.js](grid.js) checks optimum on 235 irregular-row grids and 15 separated-column controls.

## Scope
No improvement to the [Han–Zhong ordinary extremal lower bound](https://arxiv.org/abs/2611.38923) or the [Eberhard–Green–Manners upper-order construction](https://arxiv.org/abs/1301.4579). The color threshold is an exact statement for all sets of permitted factors, and the lattice formula and rigidity census are separate refinements. Data source credit and certificate scope are explicit.
