# The complete coefficient with no negative entries

Let \(P_{n,l,r}(q)\) count the arrays with no −1, with the two prescribed margins and with weight \(q^{\operatorname{inv}}\). Write \([a]=1+q+\cdots+q^{a-1}\), \([a]!=\prod_{b=1}^a[b]\), and set \(L=\max(l,r)\), \(m=n-l-r\), \(g=|l-r|\). For \(m\ge1\) both families have exactly
\[
 P_{n,l,r}(q)=q^{l(l+1)/2}[n-L]^g
 \frac{[n-L]![n-L-1]!}{[m-1]!}.
\]
The ratio is a polynomial by cancelling initial factorial factors. Both sides vanish when \(m\le0\), as already observed by Gangl.

## Slot rule

Place a permutation word by processing its columns from the outside inward, in increasing order of deadline \(d\) (latest eligible row). At any step the \(k\) previously allocated rows are all at most \(d\). There are \(s=d-k\) available positions at or below deadline, the first \(s\) of the \(n-k\) free row positions. When taking the leftmost remaining column, assigning its 1 to free position of rank \(j\le s\) gives \(j-1\) inversions with future columns. For the rightmost it gives \(n-k-j\). Every future free row eventually gets one of the selected columns, independently of which optional columns are skipped. Therefore the weight is \([s]\) on the left and \(q^{n-d}[s]\) on the right, with a decrement of \(s\) if selected. Skipping keeps \(s\). Ties in deadlines can be processed left before right; at the unrestricted central plateau either end works.

For a permutation matrix, first apply a half-turn, which preserves inversions. At deadlines \(d<n\), its left columns occur once each for \(n-r\le d<n\) and its right columns once each for \(n-l\le d<n\); all must be taken. There are \(m\) plateau columns at deadline \(n\), whose product is \([m]!\). The \(|l-r|\) singleton deadlines give \([n-L]^g\), and the doubly occupied deadlines contribute \(\prod_{j=m+1}^{n-L}[j][j-1]\). The total right-side exponent is \(1+\cdots+l\), giving the formula.

For a permutation triangle the left columns occur once each at \(l+1\le d<n\), right columns at \(r+1\le d<n\). These columns are optional; the center at deadline \(n\) is mandatory, since it is the only allowed column for the last row. Exactly \(n-1\) optional columns must be used. Set \(a=n-1-l\), \(b=n-1-r\), \(h=\min(a,b)\), \(e=|a-b|\). Read the deadline operators backwards, indexed by \(j=n-d\), starting with \(j=1\). Let \(G_j(s)\) be the total completion weight from slack \(s\) just before that deadline. The mandatory-center completion is \(G_0(s)=1\) for \(s=1\), 0 otherwise. For \(1\le j\le h\), two optional columns give
\[
G_j(s)=G_{j-1}(s+1)+(1+q^j)[s]G_{j-1}(s)+q^j[s][s-1]G_{j-1}(s-1).
\]
The last term vanishes for \(s=1\). Here and below \(s\ge1\); a choice requiring more available positions has weight zero. Induction gives
\[
G_j(s)=q^{\binom{s}{2}}\frac{[j+1]![j]!}{[j+1-s]!}
\qquad (1\le s\le j+1),
\]
and zero for larger \(s\). After extracting the common factorial, the identity is
\[
q^s[j+1-s][j-s]+(1+q^j)[s][j+1-s]+q^{j-s+1}[s][s-1]=[j+1][j].
\]
The first term is read as zero at \(s=j,j+1\), as required by the support. To verify the identity put \(B=[j+1-s]\): the first two terms other than \(q^j[s]B\) combine to \(B[j]\); the rest is \(q^{j-s+1}[s]([s-1]+q^{s-1}B)=q^{j-s+1}[s][j]\). This totals \([j+1][j]\).

For \(e\) further left-only deadlines the displayed \(G_h(s)\) is multiplied by \([h+1]^e\), by \([s]+q^s[h+1-s]=[h+1]\). For \(e\) further right-only deadlines it is multiplied by \(q^{es+\binom{e}{2}}[h+1]^e\), by \(q^s[h+1-s]+q^{h+1}[s]=q^s[h+1]\) at each step. The initial slack is \(s=n-\max(a,b)=1+\min(l,r)\); the denominator becomes \([m-1]!\) and either exponent becomes \(l(l+1)/2\). This proves the zero-negative-entry case for every pair of margins without a claim about positive intermediate numbers of negative entries.
