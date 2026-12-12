# The skew-symmetry cases of a bordered two-circulant candidate at order 2676

A binary Legendre pair of length ℓ=1337=7·191 gives the two-circulant bordered Hadamard template of order 2ℓ+2=2676 described in [Egan et al., Theorem 4](https://arxiv.org/html/2610.27175v1#S2.SS1). Normalize row sums to +1 by whole-sequence sign flips. Call a sequence symmetric if a[j]=a[−j], and skew if a[0]=1 and a[−j]=−a[j] for j≠0; results also apply after independent cyclic translations (which preserve periodic autocorrelations).

## Two skew: impossible

At a primitive complex seventh root ζ set r=ζ+ζ^(-1), f(r)=r³+r²−2r−1=0. A skew sequence has transform 1+(ζ−ζ^(-1))c with c in Z[r]; this follows from recurrence for (ζ^j−ζ^(−j))/(ζ−ζ^(-1)). The Legendre autocorrelation relations at this nontrivial Fourier mode say the sum of squared absolute transforms is 2676. If both sequences are skew this gives (4−r²)(c²+d²)=2674=14·191. Consider the ring (Z/191²)[r]/(f). The reduction of f has no roots mod 191 (the short exact replay tries every residue), so its quotient mod 191 is the field of size 191³. In it 4−r²≠0 (f(2),f(−2) nonzero) and −1 is nonsquare since 191³≡3 mod4. Reducing the Fourier identity mod 191 gives c=d=0 in this field. Thus both elements are multiples of 191 in the ring over Z/191², whose squared sum vanishes. But 14·191 is nonzero modulo 191², contradiction.

## One symmetric, one skew: only two 7-residue sum patterns

At ζ write A for the symmetric transform and 1+C for the skew transform, so A is real and C is negated by conjugation. Then A²−C²=2675=25·107. The seventh cyclotomic polynomial is irreducible over F5: the order of 5 modulo 7 is six, as 5³≡−1 mod7 and 5²≢1 mod7. Thus reducing modulo 5 and evaluating at a primitive seventh root in F(5^6), the identity gives (A−C)(A+C)=0. Frobenius cubed fixes A and negates C. Consequently A=C=0 there. If Α_j and Β_j are the sums over residues mod 7 of the two sequences, the degree-at-most-six polynomial of the Α_j has coefficients all equal mod 5 (a multiple of Φ7). Because the row sum is one, they are all congruent 3 mod5. The polynomial for the Β_j minus 1 also vanishes, and its coefficient at zero is zero (by skew cancellation Β_0=1), so all six other coefficients are zero mod5. Every compressed entry is odd since 191 is odd.

Compression of periodic autocorrelation by the same quotient adds the original coefficients over residue classes. Thus PAF_Α(k)+PAF_Β(k) is 2·1337−2·190=2294 for k=0 and −2·191=−382 for k=1,…,6. The zero identity bounds every entry in absolute value by floor(sqrt(2294))=47. Symmetry gives Α=[u,a,b,c,c,b,a] with u=1−2(a+b+c), skew gives Β=[1,d,e,f,−f,−e,−d]. Exhaustive checking of the resulting small integer ranges visits 365000 pairs; 680 satisfy the zero identity and only two satisfy all the autocorrelations. They have
```
Α = [43,-7,-7,-7,-7,-7,-7]
Β = [1,-5,-5,5,-5,5,5]
```
or the variant negating all six noncentral entries of Β. They pass exact arithmetic but no actual binary lift has been obtained or excluded. The all-asymmetric case is untouched. Earlier campaign excluded the two-symmetric case, independently. Targeted rapid search found the general Legendre-pair framework but no exact published statement for these skew cases at length 1337; no priority claim.

[Standalone exact replay](62a-hadamard-2676-skew-sectors.js).
