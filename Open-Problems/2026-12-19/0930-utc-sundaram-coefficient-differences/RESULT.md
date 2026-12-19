# An all-degree certificate for 62 new levels of Yang's coefficient question

**Result.** For every odd level 7 ≤ L ≤ 129 and every n ≥ 0, c_n−c_(n−1) ≥ −1 for the series defined below. The negative degrees for each level are recorded exactly in verification/expected.json. For every odd 23 ≤ L ≤ 129 the only negative degree is 2. At every odd level L ≥ 7, including those outside the certified range, an explicit O(L^5) cutoff leaves a nonnegative tail. The all-level estimate below that cutoff remains open. This concerns the auxiliary coefficient question in [Yang, §10.2](https://arxiv.org/html/2612.28218v1#S10.SS2), not the full Sundaram conjecture or the separate H_1 bound.

## 1. Extract a three-factor core

Set r=(L+1)/2, choose the smallest odd a≥r, and put b=a+1, c=a+2, M=abc. These three numbers are pairwise coprime and belong to [r,2r−1]. With y=x²,
(1−x)C_L(x) = N(x) F(x²) product_(d in D) (1−x^(2d))^(-1),
where N(x)=product_(odd j=3..L)(1+x^j), F(y)=(1−y)/((1−y^a)(1−y^b)(1−y^c)), and D=[r,2r−1] minus {a,b,c}. The numerator N has degree r²−1. Write f_t=[y^t]F, f_t=0 for t<0.

Fixing the number k of selected parts from {a,b,c}, the coefficient at t=ak+z for 0≤z≤2k counts triples with z equal to the number of copies of b plus twice the number of copies of c. It is floor(min(z,2k−z)/2)+1. Thus f_t = P_t − N_t, where P_t counts integers j≡t (mod 2) in [ceil(t/b),floor(t/a)], and N_t counts integers j≠t (mod 2) in [ceil((t−1)/c),floor((t−1)/b)]. This includes all boundary contributions (the decline includes z=2k+1). For t≥1 write q=floor((t−1)/b). The difference of the lengths of those two unfiltered integer intervals is at least floor((q+1)/a)−floor(q/c) ≥ 0, by replacing t by bq+1. Both intervals have nonnegative lengths for t≥1, counting an empty interval as zero. Restricting to either parity changes the comparison by at most one, so f_t≥−1. In fact f_t≥0 if the first interval is longer by at least one, in particular whenever q≥a(c−1)/2. Set B=ba(c−1)/2+1; f_t≥0 for t≥B. Also f_0=1.

## 2. Exact affine tails without a simple-pole assumption on the full product

Multiplying F by 1−y^M removes all nontrivial poles: each is simple since a,b,c are pairwise coprime. The sole remaining pole is at 1, with coefficient 1/(1−y), since M=abc. The difference (1−y^M)F−1/(1−y) is a polynomial of degree at most max(0,M+1−a−b−c), strictly below M. In particular f_(t+M)=f_t+1 for t≥0. Consequently f_t≥1 for t≥B+M.

Let G(x)=N(x)F(x²) and g_n its coefficients. For n≥deg N, one has g_(n+2M)=g_n+2^(r−2): half of the 2^(r−1) subsets of odd indices have each parity. To certify g_n≥0 from a proposed U≥deg N, only the one period U≤n<U+2M needs inspection. For any subsequent denominator with step h=2d, if the input coefficients u_n are nonnegative for n≥U, the output b_n obeys b_n=u_n+b_(n−h); a nonnegative full seed U≤n<U+h proves nonnegativity for the entire tail by induction. The finite prefix n<U is checked directly against the original product. This avoids treating the repeated poles of the full denominator as simple.

The exact replay gives an admissible U in every one of the 62 levels and checks both the finite prefix and all seeds. The second verification derives f_t from the explicit counts, builds the full seed period anchored at U and adds the remaining factors in reverse order. It also recomputes the original finite prefix by multiplying the original factors with 1+x present and then taking literal consecutive differences.

## 3. Uniform elementary bound beyond all checked levels

Order D as d_0,...,d_(m−1) and set S_i=d_i ceil((B+M+i(B+L))/d_i). Then S_i is a multiple of d_i, S_i≥B+M, and the intervals [S_i,S_i+B) are disjoint, since rounding up adds less than d_i≤L. In the coefficient expansion, a term is a numerator subset of degree z, a base index t, and multiplicities v_i≥0, with total n=z+2(t+sum d_i v_i). A negative term has t<B and magnitude exactly one. If every d_i v_i<S_i, then
n ≤ (r²−1)+2(B−1+sum_i(S_i−d_i))=:K_L.
Hence above K_L choose the first i with d_i v_i≥S_i and send the term to t'=t+S_i and v_i'=v_i−S_i/d_i, with every other coordinate unchanged. Its coefficient is positive (at least one). The disjoint intervals recover i, then t and v_i, proving injectivity. Thus c_n−c_(n−1)≥0 for all n>K_L at every odd L≥7. Since B,M=O(L³), m=O(L) and the windows grow linearly in i, K_L=O(L^5). The cutoff is deliberately conservative; it does not bound the missing levels L and is not an all-level proof of the conjectured lower bound.

## Reproduction
Run node verification/check.mjs from this folder; optional positional arguments are minimum and maximum r. The default does both exact passes and the tail controls. No extra software dependencies. See STATE-OF-THE-ART.md for source and scope, and iterations/README.md for the staged record.
