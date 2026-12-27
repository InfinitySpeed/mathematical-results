# Exact anti-Ramsey numbers for large even sets

The cyclic Schur number used in this argument is due to [Bevilacqua, King, Kritschgau, Tait, Tebon and Young](https://math.colgate.edu/~integers/u50/u50.pdf). The matching lower construction is already in [Janjić–Kamčev–Tukara, Theorem 4.3](https://arxiv.org/html/2612.30376v1#S4); their Proposition 4.7 derived the sharp upper bound only under the special-set colour hypothesis. The contribution here is the unconditional upper bound and equality classification in the exact range stated below.

**Theorem.** For every integer \(m\ge37\), and also \(m=34\), the maximum number of colours on the nonempty proper subsets of a \(2m\)-set that avoids a rainbow partition is
$$
 \operatorname{ar}^{*}(2m)=\binom{2m-1}{m}+c(m).
$$
Here \(c(m)\) is Proposition 4.6 in [Janjić–Kamčev–Tukara](https://arxiv.org/html/2612.30376v1#S4): each prime factor 2 or 3 contributes one, and each prime factor at least five contributes two, counting multiplicity. For example, at 100 points the additive error above the middle term is exactly **5**. Their previous unrestricted upper bound allowed an additive 589384854045081788733055800 there. This comparison is to their proved upper bound, not to their lower bound, which already achieves 5. Their conjectured equality for odd cardinality is not resolved here.

Moreover every extremizer colours the middle complementary pairs with distinct private colours and all other sets by a maximally coloured residue pattern on nonzero residues modulo \(m\) (using the size modulo \(m\)). Consequently Theorem 1.1 of the same preprint gives the exact rainbow perfect-matching additive term \(B+c(m)+1\) for uniformity \(2m-1\) and sufficiently many vertices.

## 1. A loss in the middle pays for colours below it

Let \(f\) be an admissible colouring. Complementary sets always have the same colour. Call a middle pair good if its common colour has minimum occurrence size \(m\). Write \(B=\binom{2m-1}{m}\) for the number of middle pairs, \(F\) for the number of bad pairs, \(M\) for the number of colours with minimum size \(m\), \(h=\lfloor2m/3\rfloor\), and \(\ell=\lfloor m/2\rfloor\). Then \(M\le B-F\). Let \(t_a\) be the number of colours of minimum size \(a\); fix one size-\(a\) representative for each.

By Lemmas 5.1–5.2 of the preprint, the representatives of size greater than \(h\) form an intersecting antichain. Apply the Bollobás inequality (their Theorem 2.2); the size-\(m\) weight is \(1/B\), and any smaller member contributes at least \(1/B'\) with \(B'=\binom{2m-1}{m-2}\). Thus the number of these colours is at most
$$
 M+B'(1-M/B)\le B-\lambda F,\qquad
 \lambda=1-B'/B=2/(m+1).
$$

For any good middle set \(U\) and split \(U=A\sqcup D\) into two nonempty parts, \(f(A)=f(D)\), since neither part can have the colour of the opposite middle set. For fixed \(a\), each representative \(A\) has \(\binom{2m-a}{m-a}\) possible partners \(D\) of size \(m-a\). Among edges with good union, the same \(D\) cannot serve two distinct represented colours. Among edges with bad union, each of the \(F\) pairs can contribute at most \(2\binom ma\) edges. Therefore for \(1\le a\le\ell\),
$$
 t_a\le R_a+F\binom{2m}{a}/B,\qquad
 R_a=\frac{\binom{2m}{m-a}}{\binom{2m-a}{m-a}}.
$$

For \(\ell<a\le h\), every middle set containing \(A\) is bad. Otherwise its split into \(A\) and its remainder of size \(m-a<a\) yields an occurrence of \(f(A)\) below its minimum. Incidence counting gives the same inequality without \(R_a\). Put \(R=\sum_{1\le a\le\ell}R_a\) and \(S=\sum_{1\le a\le h}\binom{2m}a\). Any colouring with at least \(B\) colours therefore satisfies
$$
 0\le R-(\lambda-S/B)F. \tag{1}
$$

## 2. A small deficit locks the small layers

Define
$$
 U_*=\min\left\{
 \tfrac12\binom{2m-2}{m-1},
 \binom{2m-\ell-1}{m-\ell},
 \binom{2m-h}{m-h}
 \right\}.
$$
Suppose \(F<U_*\). For any two \(a\)-sets \(A,A'\) that differ by one element, with \(1\le a\le\ell\), vary the common partner \(D\), disjoint from their union, over all \(\binom{2m-a-1}{m-a}\) choices. If \(f(A)\ne f(A')\), at least one of the two resulting middle pairs must be bad for every \(D\). For \(a\ge2\) no bad pair can serve two of these choices: both unions contain a common point, and the union identifies the representative used and \(D\). For \(a=1\) at most two choices can use a bad pair (the complementary orientations). In either case this would force \(F\ge U_*\). Connectedness under single-element exchanges gives one colour \(\xi(a)\) on the entire size-\(a\) layer for \(1\le a\le\ell\).

Every set \(A\) with \(\ell<|A|\le h\) lies in at least \(\binom{2m-h}{m-h}>F\) distinct middle pairs (one containing side per pair). Choose a good one and split it; \(f(A)=\xi(m-|A|)\). Thus **all** colours of minimum size at most \(h\) appear among the \(\xi(a)\). Define \(\varphi(a)=\xi(\min(a,m-a))\) for \(a=1,\ldots,m-1\). There is at least one good middle set. Split this set into three parts of sizes \(a,b,d\) summing to \(m\). Each part has colour \(\varphi\) of its size: if it is longer than \(m/2\), split off its complement within the same good set and use the good-split identity. A rainbow triple of colours would give a rainbow four-part partition including the opposite middle set. Triples of positive residues summing to \(2m\) reduce to the case \(m\) by replacing each with its complement modulo \(m\); pairs are nonrainbow by symmetry. Remark 4.5 in the preprint then gives at most \(c(m)\) colours on these layers.

Combining with the expensive middle deficit, the total is at most \(B+c(m)-\lambda F\). The construction in their Theorem 4.3 attains \(B+c(m)\), so equality forces \(F=0\). In fact \(M=B\) too by the first displayed inequality (if \(M<B\), the same strict loss applies). Hence all middle pair colours are private and every non-middle set of size below \(m\) extends to a good middle set, so its colour is determined by \(\varphi\); complements handle the rest.

## 3. Exact threshold verification

For \(m=34\) and \(37\le m<128\), direct binomial integer arithmetic in [replay.js](replay.js) checks
$$
 \lambda>S/B,\qquad R<(\lambda-S/B)U_*.
$$
This uses only 92 exact scalar checks and not any extremal search. To avoid floating point and rational sums, use \(R_a=\binom{3m}{m+a}/\binom{3m}m\). The threshold is a sufficient one, not a claim that the omitted cases are counterexamples.

For all \(m\ge128\), the weighted binomial sum gives \(S\le(9/4)^m2^{2m/3}\) and \(B\ge4^m/(2(2m+1))\). Since \((9/16)2^{2/3}<9/10\), it follows that \(S/B\le 2(2m+1)(9/10)^m<1/(m+1)\); the last inequality holds at 128 and its left-to-right ratio decreases thereafter (both base and successive-ratio comparisons replay exactly). Also \(R_a=(2m)_a/(m+a)_a\le2^a\), so (1) gives \(F<(m+1)^2 2^{m/2}\). The elementary bound \(\binom nk\ge(n/k)^k\) gives the three lower bounds \(2^{m-2}\), \((5/2)^{m/2}\) and \((15/4)^{m/3}\) on the three arguments of \(U_*\). Each is at least \((15/4)^{m/3}\) for \(m\ge128\). Finally \((m+1)^2 2^{m/2}<(15/4)^{m/3}\): raise to the sixth power, equivalently compare \((m+1)^{12}128^m\) with \(225^m\), check 128 and compare successive ratios. This proves \(F<U_*\) in every asserted case.

## Scope of verification

The public paper already deduces the cyclic value and proves a conditional upper bound under injectivity. This result removes that assumption altogether in the stated even range. Its new ingredients are partner competition coupled to the weighted deficit, the deficit-to-layer bootstrap, and recovery of the exact unrestricted extremizers. The independent replays check binomial gates, distinct bad-pair accounting on literal masks, and millions of partitions for the published lower-bound controls. The theorem is not inferred by extrapolation from these controls.
