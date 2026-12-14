# An abelian quadratically saturated word over 20 letters

**Theorem.** There is an infinite word on at most 20 letters, and a constant \(c>0\), such that every length-\(N\) factor has at least \(cN^2\) distinct Parikh vectors among its nonempty contiguous factors. A Parikh vector records how often each letter occurs, ignoring order.

**Baselines.** The existence question appears as Problem 99 in [Fici–Puzynina](https://arxiv.org/abs/2207.09937v2). [Peter Graham's preprint](https://hexagonmath.org/pdf/2612.01689v1) constructs a word over 1,025 letters. Our [repository proof](README.md) used 66 letters. The improvement here comes from deliberately balancing every layer in long intervals without losing the randomness needed to separate shorter blocks. It lowers the sufficient alphabet size; it does not determine the minimum or compare the constants \(c\).

## 1. Balanced periodic layers

Set \(B=38\), \(\beta=201/100\). Choose a sufficiently large integer \(n_0\), set \(n_{j+1}=3n_j\) and \(h_j=B^{n_j}\). At stage \(j\) use the abbreviations \(h=h_j,H=h_{j+1}=h^3,K=h_{j+2}=h^9\). The period is \(P=B^{\lceil\beta n_{j+2}\rceil+2}\), a multiple of \(2K\) and \(Bh\). The periods increase by divisibility. The letters are \(0,1,\dots,19\).

Start with the all-zero word. In each aligned interval of length \(2K\), for each \(c=1,\ldots,19\), the designated positions for \(c\) are the residue class \((2c-1)h\bmod Bh\). Pair each designated position in the first half with the position \(K\) later. The second position has the same residue because \(Bh\mid K\). Give exactly one of each pair the letter \(c\), by a fair and independent coin, and leave the other zero. The coins are defined independently inside one period and then copied periodically. The incoming word is periodic with period dividing \(P\), and all multiples of \(h\) are zero before this update, since stage \(j-1\) left multiples of \(H_{j-1}=h\) untouched. At the current stage all even multiples of \(h\), in particular the multiples of \(H\), are untouched. Thus no nonzero letter is removed. Every positive position stabilizes, since it is not divisible by \(h_j\) for large \(j\). Position zero stays zero.

Write \(X_{j,c}(I)\) for the number of additions of \(c\) in interval \(I\) at stage \(j\). In every full aligned \(2K\) block this count is exactly \(K/(Bh)\), giving density \(\rho_j=1/(2Bh)\).

## 2. Deviation events and their consequence

For each cyclic interval of length \(1\le d\le 2K\) modulo the stage period, declare a bad event if for any nonzero colour the count of additions differs from its expectation by more than \(\sqrt{100(d/h+1)\log h}\). Each count is a sum of independent Bernoulli variables from split pairs, plus deterministic contributions from complete pairs. At most \(d/h+1\) designated sites of a fixed colour can be in the interval. Hoeffding's inequality, summed over colours, gives probability at most \(38h^{-200}\). The expected count is one half the designated site count and differs from \(\rho_jd\) by at most 1.

When these bad events are avoided, any interval of length \(d\), even \(d>2K\), satisfies
\[
 |X_{j,c}(I)-\rho_jd|\le C_0\sqrt{(d/h_j+1)\log h_j}
\]
for a fixed constant \(C_0\). For \(d>2K\), split it into whole aligned blocks (exactly balanced) and at most two end intervals of length less than \(2K\). Each end bound is at most the right hand side for length \(d\) with the original constant, so a factor two suffices. The periodic events control all translated intervals on the nonnegative integers.

If all stages through \(j\) meet these bounds, the cumulative count \(Y_{j,c}\) after stage \(j\) therefore obeys, for every interval of length \(d\),
\[
 \left|Y_{j,c}(I)-d\sum_{i\le j}\rho_i\right|
 \le C_1\bigl(\sqrt d+\sqrt{\log h_j}\bigr).
 \tag{1}
\]
Indeed \(\sum_i\sqrt{\log h_i/h_i}\) is bounded by an absolute constant for \(n_0\ge1\), and \(\sum_{i\le j}\sqrt{\log h_i}\le (1-3^{-1/2})^{-1}\sqrt{\log h_j}\).

## 3. Rounded collision events

At stage \(j\) consider pairs of blocks of length \(H\le d<K\) with starts \(a\), \(a+k\), for \(d\le k\le\lfloor d^\beta\rfloor\). Bucket the lengths by \(L=2^iH\), \(L\le d<\min(2L,K)\). Put \(u=L/H=2^i\), choose \(0\le a<P\), and round \(a,d,k\) separately down to multiples \(a',d',k'\) of \(u\). The two rounded intervals are disjoint modulo \(P\), since \(k'\ge d'>0\) and \(d'+k'<P\). Also \(d'\ge L/2\) and \(d'<K\). For each distinct rounded pair in this bucket prohibit the event that the count difference after stage \(j\) has absolute value at most \(C_2\sqrt{(L/H)\log h}\) in every nonzero colour, where \(C_2\) is a sufficiently large fixed constant.

We first bound its probability, without conditioning on any deviation events. The first interval has \(\Omega(L/h)\) designated sites for each colour. Since its length is less than \(K\), these correspond to distinct coins. If the coin's partner is outside the second interval, the coin contributes coefficient \(+1\) or \(-1\) to the difference of the two interval counts. If the partner is in the second interval, the contributions reinforce, giving coefficient \(+2\) or \(-2\). It cannot be in the first interval. Among these coins at least half have the same absolute coefficient. Condition on all other coins, retaining such a group separately for each colour. A sign reversal only complements a fair Bernoulli plus an additive constant. Hence the remaining distribution in each colour is a translated fair binomial times 1 or 2, of size \(\Omega(L/h)\), and independent across colours. A fair binomial with \(s\) trials has largest atom \(O(1/\sqrt{s})\). Thus each colour has probability \(O(\sqrt{(h/H)\log h})\) to land in the designated interval, and the complete event has probability
\[
 O\big((\log h)^{19/2}(h/H)^{19/2}\big).
 \tag{2}
\]

Now assume the deviation bounds hold through stage \(j+1\). If a pair has equal Parikh vectors in the limiting word, then after stage \(j\) its per-colour count difference has absolute value \(O(\sqrt{(L/H)\log h})\). In fact stage \(j+1\) contributes a difference of this order by §2 with its scale \(H\), because the two lengths are equal; all later stages touch at most one position per block since their positions are multiples of \(K\) and \(d<K\).

Passing from this exact pair to its rounded pair costs \(O(\sqrt u+\sqrt{\log h})\) in the difference, by (1). To see this explicitly, the symmetric differences with the rounded intervals split into a bounded number of intervals of total length at most \(8u\): the starts move by less than \(u\) and \(2u\), respectively, and the length moves by less than \(u\). Work with the centred counts in (1). This gives the stated error by summing (1) on those short intervals, and the density terms cancel both before and after rounding because the two lengths always agree. For a lifted \(a\) whose residue is \(a_0\), round \(a_0\) and add back the same multiple of \(P\) to both starts, or use periodicity of the stage-\(j\) word. Thus \(C_2\) can be chosen so that a limiting collision would trigger a prohibited rounded event.

## 4. Local lemma

A coin can be used by an event only if at least one of its two sites lies in the event's intervals. For bounding dependencies, enlarge an interval's support to the union of itself and its translates by \(+K\) and \(-K\). This covers all coin sites, and gives a valid dependency graph by joining intersecting enlarged supports on the period. Every event has a bounded number of such support intervals, all of length at most \(2K\). For any fixed rounded length and offset in bucket \(L\), the rounded starts of neighbouring collision events thus lie in \(O(1)\) cyclic intervals of length \(O(K)\), allowing \(O(K/u)\) starts. This remains true if \(u\) does not divide \(P\), by splitting wraps at the period boundary. There are \(O(L/u)\) lengths and \(O(L^\beta/u)\) offsets, yielding \(O(KH^3 L^{\beta-2})\) collision neighbours in the bucket. The geometric sum is \(O(H^3 K^{\beta-1})\) since \(\beta>2\). The deviation neighbours are only \(O(K^2)\), from \(O(K)\) starting positions and \(2K\) lengths. These bounds are uniform over the earlier word.

Since \(H=h^3,K=h^9\), the collision degree bound is \(O(h^{1809/100})\), the deviation degree bound is \(O(h^{18})\), and (2) is \(h^{-19+o(1)}\). The strict slack \(19-1809/100=91/100\) implies \(ep(D+1)<1\) for both event types at every stage if \(n_0\) is sufficiently large. The symmetric Lovász local lemma therefore allows both types to be avoided simultaneously, stage after stage. By §3 the resulting word satisfies: equal-length blocks of length \(d\ge h_1\) whose starts differ by \(k\) with \(d\le k\le\lfloor d^\beta\rfloor\) have different Parikh vectors.

## 5. From separation to quadratic saturation

In a length-\(N\) window, equal Parikh vectors have equal lengths. For distinct starts \(a,a+k\) and common length \(\ell\), prefix-count subtraction shows equality is equivalent to equality of length-\(k\) counts at \(a,a+\ell\). Therefore encode each ordered equal pair by the two starts \(a,b=a+\max(k,\ell)\) and the shorter length \(d=\min(k,\ell)\), plus at most four choices of order and whether the substitution was used. The encoded length-\(d\) blocks still lie inside the window.

Small lengths \(d<h_1\) contribute \(O(h_1 N^2)\). For fixed \(a\) and \(d\ge h_1\) set \(M=\lfloor d^\beta\rfloor\); no second start \(b\) has \(d\le b-a\le M\). Moreover in any \(M\) consecutive possible starts, two eligible starts have distance less than \(d\): their length-\(d\) counts both equal the counts at \(a\), so separation applies if their distance is at least \(d\). There are thus at most \(d\) per such run. If \(N\le M\) there are no eligible \(b\); otherwise there are at most \(d\lceil N/M\rceil\le 4N/d^{\beta-1}\). The sum of \(d^{1-\beta}\) converges. Including identical factors, the total number of ordered pairs with equal vectors is at most \(C_3N^2\), uniformly in the window. By Cauchy–Schwarz the \(N(N+1)/2\) nonempty factors represent at least \(N^2/(4C_3)\) distinct vectors.
