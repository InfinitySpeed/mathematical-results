# Sharp shortest lengths for maximum LCS multiplicity

Let \(\Sigma\) be an alphabet with at least two symbols. For a pair of finite words \(x,y\), let \(u\) be the length of their longest common subsequences (LCS), and put \(a=|x|-u\), \(b=|y|-u\). Write \(C(x,y)\) for the number of **distinct output words** of length \(u\) occurring as subsequences of both words, not for the number of embeddings. The established binomial bound is
\[
                       C(x,y)\le {a+b\choose a}.
\]
We say a pair *saturates* if equality holds.

**Theorem.** For positive integers \(a,b\), the least achievable \(u\) at saturation is
\[
\begin{cases}
 a+b+\min(a,b)-2,&|\Sigma|=2,\\
 a+b-1,&|\Sigma|\ge3.
\end{cases}
\]
Every shortest pair is described in §5 below. Thus, for equal deficits \(d\), the shortest equal input lengths are **\(4d-2\) on a binary alphabet** and **\(3d-1\) on any alphabet of size at least three**. Both minima remain valid with “deficit at least \(d\)” and the diagonal read length \(n-d\): if the deficit is larger than \(d\), there is no such common read. Every larger \(u\) allows saturation, by prepending the same symbol to both witnesses. If one deficit is zero the minimum is 0; a unary alphabet cannot realize two positive deficits.

## 1. What equality forces at the first mismatch

Equal first symbols can be stripped from both words, decreasing the LCS length by exactly one, leaving the deficits unchanged, and preserving the LCS count. Indeed any LCS must begin with the common symbol (otherwise prepend it), and a matching of its first symbol can be moved to the first position of both words. This gives a bijection by deleting/prepending that symbol.

If first symbols differ, every common output skips at least one of the first symbols, so the set of LCSs is the union of the two LCS-length output sets after deleting one of the heads. For positive deficits \(a,b\), the respective set sizes are at most \(\binom{a+b-1}{a-1}\) and \(\binom{a+b-1}{a}\), with an empty set counted as zero if the child's LCS length drops. This follows by the established binomial bound, or inductively by this same union recurrence and the trivial zero-deficit cases. If the parent saturates, both children have LCS length \(u\), both saturate at their reduced deficits, and their sets of LCSs of length \(u\) are disjoint.

Suppose a saturated mismatch starts with \(x_0=A\ne B=y_0\). Then necessarily \(x_1=B\) and \(y_1=A\). To see the first assertion, in the child deleting \(x_0\), if the new heads still differ and its two deficits are positive, saturation says the child that additionally deletes \(y_0\) has LCS length \(u\). This would give an output in the intersection of the original two child sets. If instead deleting \(x_0\) exhausted the \(x\)-deficit, that child has precisely its entire \(x\)-tail as its LCS word, and if it begins with a symbol other than \(y_0\) it embeds after \(y_0\) too, again a contradiction. Both tails in question have a first symbol: if \(u=0\) the binomial bound is strictly greater than the actual count 1 at positive deficits. Symmetry gives \(y_1=A\).

Therefore at any saturated state with two positive deficits, after stripping all common heads, each branch deletes one symbol on one side and immediately consumes **at least one forced common match**. Both saturation and the remaining deficits are preserved under all these operations except for the one chosen unit deficit decrease.

## 2. Lower bounds

Select a sequence of \(a+b-1\) mismatch branches that keeps both remaining deficits positive until its final deletion (e.g. first reach deficits \((1,1)\)). Such branches all exist at saturation. Each consumes at least one forced match, so \(u\ge a+b-1\).

In the binary case, at any state with both deficits at least two, at least one branch consumes **at least two** forced matches before the next mismatch. In fact the two branches begin by consuming \(x_1=y_0=B\) and \(x_0=y_1=A\), respectively. If neither immediately consumes a second equal pair, after just that one match the first branch has mismatched heads \(x_2\ne A\), and the other has mismatched heads \(B\ne y_2\). The adjacent-transposition condition at either child gives \(x_2=y_2\), so this common symbol would differ from both \(A\) and \(B\), impossible over a binary alphabet. If such a child had no next symbol or had already exhausted all LCS matches, it could not be saturated with its two positive deficits; thus this case does not avoid the argument.

Follow such a two-match branch while both deficits exceed one. It reduces their minimum by at most one per step, so at least \(\min(a,b)-1\) such steps occur. As soon as one deficit equals one, first reduce the other to one and only then exhaust a deficit. In total the path still makes \(a+b-1\) deletions, of which at least \(\min(a,b)-1\) consume a second match. This gives the claimed binary lower bound.

## 3. Binary construction at the exact minimum

By swapping the words assume \(1\le a\le b\). Take \(u=2a+b-2\), and let \(x\) be the alternating word starting with 0 of length \(u+a\). Let \(y\) start with 1 and have \(a+b\) alternating runs with lengths
\[
                            1,2,\ldots,2,1.
\]
It has length \(2(a+b)-2=u+b\).

For a nonempty binary word \(z\), let \(g(z)\) be the number of its equal adjacencies plus the indicator that it starts with 1. Its greedy embedding in the infinite alternating word starting with 0 uses exactly \(|z|+g(z)\) positions. Each one-symbol deletion reduces \(g\) by at most one: for an interior deletion, inspect the triple that changes to an adjacent pair; for deleting the first symbol, either one equal adjacency disappears and the first symbol is unchanged, or there was no equal adjacency there and the indicator changes by at most one; the last symbol is immediate. The empty word may be assigned \(g=0\), consistent with the assertion. Since \(g(y)=a+b-1\), after \(b-1\) deletions every output of length \(u+1\) has \(g\ge a\), so none embeds in \(x\).

Now choose any \(b\) distinct runs of \(y\) and delete one symbol from each. Each internal run survives, shortening by one when chosen; only the endpoint singleton runs may vanish. These choices give distinct words: their start symbol recovers removal of the first singleton, their end symbol recovers removal of the last, and the lengths of surviving internal runs recover the other choices. In particular internally at least one symbol always survives unless there are no internal runs, the latter being the trivial \(a=b=1\) case with two distinct one-letter outputs. If the last singleton is removed let \(\epsilon=1\), else \(\epsilon=0\). The resulting word \(z\) has
\[
                      g(z)=a-1+\epsilon\le a
\]
because each chosen internal run or initial singleton reduces \(g\) by one, and deleting the last singleton reduces \(g\) by zero. Therefore every such \(z\) embeds in \(x\). The LCS length is precisely \(u\) and the multiplicity reaches the binomial bound.

## 4. Three-letter construction at the exact minimum

Let \(u=a+b-1\). Choose three distinct symbols \(A,B,C\); take the length-\(u+a\) prefix of \((ABC)^\infty\) for \(x\) and the length-\(u+b\) prefix of \((BAC)^\infty\) for \(y\). After \(i<a\) deletions from \(x\), \(j<b\) deletions from \(y\), and one forced match after each preceding deletion, the offsets are \(p=2i+j\) and \(q=i+2j\). Period 3 implies \(x_p=y_{q+1}\) and \(x_{p+1}=y_q\), and their heads differ: use \(p+q=3(i+j)\) and observe that the \(y\)-symbol of residue \(r\) is the \(x\)-symbol of residue \(1-r\) modulo 3. Hence either branch makes the indicated forced match and proceeds to its next grid point.

At an axis-exhausting boundary, say \((a,j)\), the shorter remaining word has length \(r=u-a-j\), and the longer has length \(2r+1\). The entire shorter tail embeds in the other one because the two period-3 words read the symbols in opposite cyclic order: the first required symbol occurs within the first three positions and successive required symbols are obtained by going two positions forward. For \(r=0\) use the empty suffix. The other boundary is the same. Working backwards on the grid, no internal state has a longer common output than its prescribed target length (both head-deletion branches meet that bound), and both have optimal outputs beginning with different symbols. Their union has the sum of child counts; starting from the boundary count 1 gives exactly the binomial coefficient at the origin.

## 5. All shortest pairs

### Alphabets of size at least three, with both deficits at least two

At the shortest possible \(u=a+b-1\), there is no common initial prefix, and every internal branch that stays at positive deficits consumes exactly one match. Otherwise take a maximal-length deletion path through that branch: any internal grid transition can be extended to a deletion path ending after \(a+b-1\) choices by retaining both deficits until the end. An initial prefix or extra internal match would give more than \(u\) matches. Thus all internal states lie at exactly the offsets used in §4 and obey the same two cross-equalities.

On any \(2\times2\) square of internal grid positions, with offsets \(p,q\) at its top left, these equalities imply
\[
 x_p=x_{p+3},\quad x_{p+1}=x_{p+4},\quad
 y_q=y_{q+3},\quad y_{q+1}=y_{q+4}.
\]
They also imply that \(x_p,x_{p+1},x_{p+2}\) are pairwise distinct by the inequalities at the top left and its two children. As the squares vary, the offset starts \(2i+j\) and \(2i+j+1\) cover every integer from 0 to \(2a+b-5\): for each \(i=0,\ldots,a-2\) they cover the length-\(b\) interval starting at \(2i\), and \(b\ge2\). These are all the length-preserving period-three equalities for \(x\); the argument for \(y\) is symmetric. At the first three positions the cross-equalities read out \(ABC\) and \(BAC\). Thus every shortest pair is exactly a truncation of these opposite three-periodic words, up to renaming symbols. In particular additional alphabet symbols cannot occur even when available.

### One deficit equal to one, on any alphabet

Assume \(a=1\le b\), so \(u=b\). On the nonexhausted spine the internal offsets are \((j,2j)\) for \(0\le j<b\). This forces \(x=x_0\cdots x_b\) to have adjacent symbols different and
\[
           y=(x_1x_0)(x_2x_1)\cdots(x_bx_{b-1}).
\]
Conversely take any such \(x\). At the final exit along the spine the prescribed common suffix is empty. Exiting early by the branch deleting from \(x\) at spine stage \(j\) leaves the required shorter suffix \(x_{j+2}\cdots x_b\), which embeds by taking the even-indexed symbols (first symbols of subsequent pairs) of the \(y\)-tail. The same backwards branching argument as above proves length and count. Hence this is also a classification.

### Binary with both deficits at least two

Induct on \(a+b\), using the preceding classification for the base case \(\min(a,b)=1\). At minimum no common initial prefix can be spent before the first mismatch. Write the mismatch as \(A,B\) with \(A\ne B\); now the first two letters of the words are \(AB\) and \(BA\). Let \(h_x,h_y\) be the lengths of the common prefixes after deleting the first symbol of \(x\) or \(y\), respectively. Both are positive, and at least one is at least two by §2. Stripping the common prefix leaves a saturated subproblem with the appropriate reduced deficit and LCS length \(u-h_x\) or \(u-h_y\).

If \(a<b\), the binary lower bound at \((a-1,b)\) implies \(h_x\le2\), and at \((a,b-1)\) implies \(h_y\le1\). Thus \(h_x=2,\ h_y=1\). This forces \(x_2=y_2=A\), and the saturated residual pair \(x[3:],y[2:]\) is a shortest asymmetric instance at deficits \(a-1,b\). By induction, \(x[3:]\) is alternating and starts opposite \(y_2=A\); \(y[2:]\) starts at its singleton \(A\) and is followed by double runs down to the last singleton. Reattaching the removed prefixes gives \(x\) alternating from \(A\), and \(y\) the alternating-run pattern \(1,2,\ldots,2,1\) from \(B\).

If \(a=b\), each of \(h_x,h_y\) is at most two. They cannot both equal two. If they did, the two residual pairs would be \((x[3:],y[2:])\) at deficits \(a-1,a\) and \((x[2:],y[3:])\) at deficits \(a,a-1\), both shortest. The first would force \(y[2:]\) to begin with a singleton followed by a double run (there are \(2a-1\ge3\) runs), whereas the second would force \(y[3:]\) to be alternating, a contradiction at its first two positions. Therefore exactly one branch has length two. Swap the words to make that the \(x\)-branch, and finish as in the asymmetric case using its shortest residual pair. This proves that the binary witnesses in §3 are the only shortest pairs, up to exchange and alphabet renaming. In particular, at equal \(d\ge2\) there are exactly two unordered binary pairs at the shortest length; for an alphabet of size \(q\ge3\) there are \(q(q-1)(q-2)/2\) unordered shortest pairs.

All statements here concern distinct LCSs at the stipulated deficits. They do not claim new exact values for the separate higher-radius diagonal-to-off-diagonal reconstruction formulas.

