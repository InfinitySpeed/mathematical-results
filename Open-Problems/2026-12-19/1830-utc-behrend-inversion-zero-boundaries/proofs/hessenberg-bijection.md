# A full weighted bijection for one-sided Hessenberg margins

For \(n\ge2\) take \((l,r)=(n-2,0)\), and let \(u\) weight negative entries, \(q\) inversions. Let
\[
C_d(u)=\sum_{k\ge0}\frac{\binom{d-1}{k}\binom{d-2}{k}}{k+1}u^k\quad(d\ge2),\qquad C_1=1.
\]
Both array polynomials equal
\[
q^{\binom{n-1}{2}}\,[x^n]\frac{C(x)}{1-qC(x)},\qquad C(x)=\sum_{d\ge1}C_d(u)x^d.
\]
The mirror case \((0,n-2)\) follows by replacing \(q\) by \(q^{-1}\), \(u\) by \(u/q\), and multiplying by \(q^{\binom n2}\). In this argument reflection or reversal of just one dimension interchanges complementary inversions: each ordered pair of distinct rows has row-sum product 1, and the sum of vertical products is minus the number of −1 entries, since every column sums to 0 or 1. Thus the original and the reversed inversion sum to \(\binom n2-\mu\).

## The common hole moves

Reflect the ASM left-to-right. Row \(i\) is supported on \([1,i+1]\) intersected with \([1,n]\). Its first \(i\) rows sum to a binary state with one hole \(h_i\) in \([1,i+1]\); take \(h_0=1\) and use a formal absent column \(n+1\) at the last row, \(h_n=n+1\). At every step the hole can stay, reset to the newly entering \(i+1\), or jump to \(h'\) with \(h_{i-1}<h'\le i\). Staying adds \(i+1\) positively. Resetting adds \(h_{i-1}\) positively. An internal jump gives \(+,-,+\) at \(h_{i-1},h',i+1\); the inequalities are exactly those needed for row alternation. All three are reversible from the successive hole values. A stay contributes zero to the reflected inversion count, any jump contributes \(h_i-h_{i-1}-1\), by counting the old active columns at or after each signed entry. The final virtual reset is forced and has the same formula (it adds the last old hole). Thus after complementing the inversions back, a path with \(R\) resets and \(\mu\) internal jumps gives \(\operatorname{inv}=\binom{n-1}{2}+R-1\).

For an AST in this lane, reverse its rows and number the retained columns from 1 to \(n+1\). The first row has its 1 at position 2, and all rows lie in \([1,i+1]\). Exactly one retained column has total zero. In the reversed array each one-column has partial sums 0 or 1 and the zero-column has partial sums 0 or −1. A negative partial sum in the zero-column is impossible: the first \(i\) rows would then have total at most \(i-1\), as only the other \(i\) positions in \([1,i+1]\) can be positive. So this column is empty. The same hole moves hold, with first step necessarily staying. If the empty column is \(z>1\), it cannot be occupied even momentarily, so step \(z-1\) resets to it when it first enters and all subsequent steps stay. If \(z=1\), there are no resets. Conversely every hole path with first step staying and last jump a reset (or no jumps) yields one of the required ASTs. Write \(s=n-z+1\) for the trailing stays after the last reset, taking \(s=n\) if there is none. Summing jump increments and complementing gives \(\operatorname{inv}=\binom{n-1}{2}+R+s-1\).

## Bijection and block weight

An ASM hole path splits into blocks ending at a reset. Remove its maximal initial run of length-one blocks, and append that many ordinary stays at the end of the remaining blocks, relabeling time and hole positions by the appropriate translation. If no block remains, make the all-stay AST path. In the other cases the first retained block has length at least two, so its first step stays (an internal jump at relative time one is impossible). The last nonstay is a reset. This is inverted by removing the AST's trailing stays and putting that many one-step resets at the front. Internal jump count is unchanged; original ASM reset count equals AST reset count plus its trailing stays, proving preservation of both weights.

Within a block of length \(d\), an internal jump at relative time \(j\in[1,d-1]\) goes to a relative hole value \(v\in[1,j-1]\). Thus \(k\) internal jumps are two increasing lists \(v_i<j_i\). Shift \(j_i\) by −1: these become two \(k\)-subsets of \([d-2]\) with ordered componentwise weak inequality. Equivalently their prefix counts obey a ballot inequality. Reflection of the two prefix-indicator walks up to their first violation is a bijection from the forbidden pairs to pairs with respective subset sizes \(k+1,k-1\): swap their prefixes at the first discrepancy of one, or use the inverse first discrepancy for the exchanged totals. Consequently the allowed count is \(\binom{d-2}{k}^2-\binom{d-2}{k-1}\binom{d-2}{k+1}\), equal to the displayed Narayana coefficient. Every block contributes \(C_d\) and a reset. Summing block compositions proves the series.
