# One further analytical degree in types B and D

This supplement concerns the classical reflection-group analogues of the type-A question, not the general exceptional-type statements. Let \(B_j\), \(D_j\) be the graded pieces of the type-B and type-D coinvariant algebras at rank \(n\), and \(\epsilon\) the type-B character that multiplies all coordinate signs. We use \(\Delta(a,b)=R_a\otimes R_b-R_{a+1}\otimes R_{b-1}\), \(K(c,b)=R_c\otimes R_b-R_{c-1}\otimes R_{b-1}\), and adjacent-difference monotonicity \(\Delta(a,b)-\Delta(a-1,b-1)\) with \(a\ge b\ge1\). Pieces with a negative index are zero. [Alderliefste, Theorem 1.2 and Corollaries 5.1–5.2](https://hexagonmath.org/pdf/2612.00476v1) establish the corresponding total-degree bound \(n+1\).

**Theorem.** For \(B_n\), \(n\ge3\), the homogeneous multiplicity series \(N_\nu\) and \((1-qt)N_\nu\) are genuine \(\mathrm{GL}_2\) characters through total degree **\(n+2\)**. In particular \(\Delta\), \(K\), and the shifted adjacent difference are effective through that total degree. For \(D_n\), \(n\ge4\), the same three effectivity statements hold through total degree **\(n+2\)**. By Poincaré duality, the adjacent results include the corresponding top and mixed corners.

## Type B: the first coloured correction

Use the notation of Proposition 4.1 of the cited paper. A label is a bipartition \((\alpha,\beta)\) of sizes \(A,B=n-A\). Put \(Y_0=\bigoplus_{j\ge1}\operatorname{Sym}^{2j}U\) and \(Y_1=\bigoplus_{j\ge0}\operatorname{Sym}^{2j+1}U\). The first term of the multiplicity series is the product \(P_2 S_{\bar\alpha}(Y_0)S_\beta(Y_1)\), where \(P_2\) is the symmetric algebra on the mixed weights of even total degree; its first generator is \(\det U\) in degree 2. For the \((1-qt)\)-modified series omit that generator, leaving a genuine character. The omitted negative term starts in degree at least \(n+A-2\alpha_2+2\); a third term would start at least two degrees after this first cutoff. The pure tail starts at \(2(n+1)>n+2\).

Therefore at the new degree \(n+2\) the only correction occurs for \(\alpha=(m,m)\), including the empty partition when \(m=0\). Its exact character is
\[
 -\operatorname{Sym}^{m+1}(\operatorname{Sym}^2 U)\otimes S_\beta U.
\]
It vanishes if \(\beta\) has more than two rows. All summands used below come from the constant term of \(P_2\), so the argument covers both versions.

1. For \(m\ge2\), the positive term with one colour-zero quartic contains
\(\operatorname{Sym}^{m-1}(\operatorname{Sym}^2 U)\otimes\operatorname{Sym}^4 U\otimes S_\beta U\).
The identity
\[
 \operatorname{Sym}^k(\operatorname{Sym}^2 U)
  =\bigoplus_{j=0}^{\lfloor k/2\rfloor}\det^{2j}U\otimes\operatorname{Sym}^{2k-4j}U
\]
follows by counting the weight \(q^{2k-b}t^b\) for \(b\le k\): its multiplicity is \(1+\lfloor b/2\rfloor\), so consecutive differences select exactly the even \(b\). Clebsch–Gordan then gives the required dominance. In fact the positive tensor already contains the target indices \(2j\) for \(j\le\lfloor(m-1)/2\rfloor\). For even \(m\), the last of these has a degree-two symmetric factor, which can add two to the second index. For odd \(m\ge3\), the penultimate has degree four and can add four, again supplying the only remaining target index.
2. For \(m=1\) the quartic supplies \(\operatorname{Sym}^4U\); the only missing part is \(\det^2U\otimes S_\beta U\). Now \(\beta=(r,s)\) is nonempty since \(n\ge3\). Use one cubic input at a removable corner of \(\beta\) and the remaining colour-zero quadratic. Since \(\operatorname{Sym}^2U\otimes\operatorname{Sym}^3U\) contains \(\det^2 U\otimes U\), this supplies the missing part: for \(s=0\) use the top corner and the highest weight, otherwise use the bottom corner and the one-step Clebsch–Gordan summand.
3. For \(m=0\) it remains to absorb \(\operatorname{Sym}^2 U\otimes S_{(r,s)}U\) by using one colour-one cubic. If \(r>s\), the top-corner branch \(S_{(r-1,s)}U\otimes\operatorname{Sym}^3U\) covers all target summands when \(r-s\ge3\). For \(r-s=1\) or 2 the bottom-corner branch \(S_{(r,s-1)}U\otimes\operatorname{Sym}^3U\) supplies the sole missing low highest weight; \(s\ge1\) because \(r+s=n\ge3\). If \(r=s>0\), only the bottom corner is needed, and its one-step Clebsch–Gordan summand equals the target. For a one-row \(\beta\) of size at least 3 the top-corner argument already applies.

Subtracting these contained summands proves degree \(n+2\). The distinction \(B_2\) is necessary: it is a dihedral group of the known exceptional kind, not covered here.

## Type D: passing the endpoint through restriction

As in the cited proof of the \(n+1\) bound, the type-D module extends to type B, and
\[
    D_j=B_j-\epsilon B_{j-n}\quad\text{for }j<2n .
\]
This follows from multiplication by \(x_1\cdots x_n\) in the quotient by the lower basic invariants. All the upper-end terms below have \(j\le n+2<2n\) for \(n\ge4\).

For adjacent effects at \(a+b\le n+2\), the cases \(a\le n-2\) simply restrict the type-B comparison. At \(a=n-1\) the extra term is \(+\epsilon B_{b-1}\). At \(a=n\) it is \(\epsilon(B_1\otimes B_{b-1}-B_b)\), effective by the multiplication map for \(b\le2\). At \(a=n+1,b=1\) use the surjection \(D_a\otimes D_1\twoheadrightarrow D_{a+1}\) directly. These cover the strong comparisons at \(b\ge1\).

For shifted-adjacent monotonicity only the same endpoints can change. At \(a=n-1\) the additional term remains effective. At \(a=n,b=1\) it is zero; at \(a=n,b=2\) it is \(\epsilon(B_1^{\otimes2}-B_2-1)=\epsilon\Lambda^2B_1\). At \(a=n+1,b=1\) the extra term is \(-\epsilon\Lambda^2B_1\). This last term is absorbed in the type-B multiplicity of \(S_{(n+1,1)}U\) in \((1-qt)N_\nu\) for \(\nu=((1,1),(n-2))\). Indeed \(\Lambda^2 B_1\) has label \(((n-2),(1,1))\), since a basis wedge has colour one on the two chosen coordinates and the alternating \(S_2\) action there. Twisting swaps colours. At this target colour label, after the quartic summand cancels, the computation in case \(m=1\) gives
\[
 \operatorname{Sym}^2U\otimes\operatorname{Sym}^{n-3}U\otimes\operatorname{Sym}^3U
                -\det^2 U\otimes\operatorname{Sym}^{n-2}U
\]
in the modified series. The negative term has second index 2, whereas the positive tensor has a component of index 1 (already from \(\operatorname{Sym}^2U\otimes\operatorname{Sym}^3U\)). Thus this correction is absorbed.

For the mixed-corner form \(K(c,b)\), exchange factors to assume \(c\ge b\), and \(b=0\) is immediate. The type-D correction to type B is zero for \(c<n\), is \(-\epsilon B_b\) at \(c=n\) with \(b=1,2\), and is \(-\epsilon(B_1^{\otimes2}-1)\) at \(c=n+1,b=1\). It suffices to check these small labels in the corresponding weights of the type-B modified series. The signed permutation representation \(V=B_1\) has label \(((n-1),(1))\); its square has the diagonal permutation summand \(1+[(n-1,1),\varnothing]\) and the two off-diagonal summands \([(n-2),(2)]\), \([(n-2),(1,1)]\). The quadratic piece \(B_2=\operatorname{Sym}^2V-1\) keeps the first nontrivial and the symmetric off-diagonal summand. This can be seen directly on the basis coordinate squares, and on the two-dimensional spans of ordered off-diagonal pairs.

- For \(\epsilon V=((1),(n-1))\) at degree \(n+1\), one cubic input in \(S_{(n-1)}(Y_1)\) supplies \(\operatorname{Sym}^{n+1}U\), hence weight \(q^nt\).
- For \((\varnothing,(n-1,1))\) and \(((2),(n-2))\), the two constituents of \(\epsilon B_2\), the degree-\(n+2\) modified series contains \(\operatorname{Sym}^{n+2}U\). In the first label, the bottom-corner cubic supplies the highest term and the negative correction has second index at least 1, so it remains; in the second label the model is still exact and one quintic input supplies the highest term.
- The additional constituent \(((1,1),(n-2))\) of \(\epsilon(B_1^{\otimes2}-1)\) retains \(\operatorname{Sym}^{n+2}U\) in the displayed tensor difference above, where the subtracted component has second index 2.

These retained highest terms contain both weights \(q^n t^2\) and \(q^{n+1}t\), when requested, proving the mixed-corner claim at each endpoint. Restriction then concludes the type-D result.


## Signed character scans

The optional independent full-rank scans index conjugacy classes of \(B_n\) by signed cycle partitions \((\mu^+,\mu^-)\). Their centralizer order is \(2^{\ell(\mu^+)+\ell(\mu^-)}z_{\mu^+}z_{\mu^-}\). In the signed Murnaghan–Nakayama recursion a cycle can remove its rim strip from either half of the irreducible bipartition. Removing it in the second colour multiplies the usual rim sign by the cycle sign; removing in the first colour does not. This follows by assigning the cycle to a colour in the standard induced wreath-product construction. Class-column orthogonality, tableau dimensions multiplied by the colour-binomial factor, and sign twist interchanging the colours are verified as controls.

Signed cycles contribute factors \(1-q^j\) or \(1+q^j\) to the denominator of the coinvariant trace formula. In type B the basic degrees are \(2,4,\ldots,2n\); in type D they are \(2,4,\ldots,2n-2,n\). For type D keep exactly the classes with an even number of negative cycles, and double their type-B class weight in the inner product. The two restrictions of a colour-swapped pair coincide; for a split pair the two multiplicities are equal because the type-D graded pieces extend to type B. Thus one representative of each unordered bipartition suffices, and a combined multiplicity is an exact sign certificate for each split constituent. Arithmetic and Poincaré-duality reduction are as in FINITE.md.

The low-range command checks the three comparisons through \(n+2\) by direct cleared-denominator integer sums. The known dihedral \(B_2\) counterexample is a negative control: the scanner finds ordinary differences \(-1\) at \(a=b=2\), for the two indicated bipartitions in the receipt. Higher signed-rank finite checks are not claimed to prove an unrestricted classical conjecture.

