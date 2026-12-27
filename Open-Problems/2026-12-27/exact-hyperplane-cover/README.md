# A smaller asymptotic constant for exact hyperplane covers of the cube

Research note, December 25, 2026. AI-assisted; not peer reviewed.

For a subset S of the Boolean cube, an exact cover consists of real affine hyperplanes whose union intersects the cube precisely in S. Write ec(n) for the maximum minimum cover size among all such S. Johnston proved the asymptotic order in [arXiv:2612.40891v1](https://arxiv.org/html/2612.40891v1), Theorem 3, with an explicit constant 2000 for n≥3000. That constant is expressly unoptimized. This note gives the smaller **asymptotic** coefficient <24.638, with the same worst-case quantifier, and a uniform dense-set intersection-pattern lemma. The asymptotic constant's existence and sharp value (Johnston's Problem 5) remain open.

## Theorem
Write h(x)=−x log₂ x−(1−x)log₂(1−x), and a*=max_{0<x<1/2} x(1−h(x)). Then
1 ≤ liminf ec(n)n²/2^n ≤ limsup ec(n)n²/2^n ≤ 1/(a* ln2) < 24.638.
More precisely ec(n) ≤ [1/(a* ln2)+O((log n/n)^(1/3))]2^n/n².
Public lower 1 is due to Alon counting argument, not ours. Public Thm3 upper 2000 for n≥3000 is explicitly unoptimized; new bound is asymptotic, so cannot assert 24.638 for n=3000. The coefficient is about 81.18 times smaller eventually, at same global quantifier, no cherry picking. Does not prove convergence or c=1.

Underlying pattern theorem: uniformly for 1/n≤L≤3log₂ n, any T⊂{0,1}^n with |T|≥2^(n−L) contains an exact hyperplane/cube intersection pattern of size at least
[a*−O((log n/n)^(1/3))] n²/L.
Public Thm6 coefficient .001, range extends to L≤n/128; ours coefficient ≥.0585573666 (58.55×, only common L range) and includes small L below 1. We do NOT replace their wider large L range. Combine with their Thm6 as pointwise choice. The primary author also describes an earlier binary extraction variant in §Use of AI; credit this inspiration, canopies/product/Sauer, and greedy integral as public. New quantitative amplifier uses an additional growing-arity block to consume o(n) coordinates despite creating Θ(n/L) product size, then near-sharp entropy extraction on remaining n−o(n) coordinates.

## Preliminaries proof and attribution
An intersection pattern is H∩{0,1}^m for some real affine hyperplane H. Every two distinct points x,y in cube with m≥2 form such pattern: if z=x+λ(y−x) is Boolean, any differing coordinate forces λ∈{0,1}. Their line is proper; choose hyperplane containing line while avoiding all other cube vertices, possible by avoiding a finite union of proper linear subspaces of the normal space (for m=2 the line already is hyperplane). Thus no issue with full 1-dimensional cube; our blocks m≥2. Any canopy, a family with each row having a private coordinate p where it is uniquely 1, is an intersection pattern (Johnston Lemma11). Elementary proof: give private coords weights T minus binary-code weight of nonprivate part of its associated row; T larger than twice total nonprivate weight, so any Boolean solution of weighted sum T chooses exactly one private coord and its unique nonprivate pattern. Product of any two intersection patterns on disjoint coords is intersection pattern (public Lemma10): combine two affine functions as f+Mg with M larger than max |f|/min nonzero |g|; finite cube guarantees. Iterate products. Sauer–Shelah gives b-point canopy in any family of size ≥K=1+∑_{i=0}^{b−1} C(m,i) on m coords, b≤m (public proof Lemma12 is special b≤m/10,density≥1/2 exponent). A shattered b-set gives row patterns of unit vectors on it.

## Lemma A: binary extraction at one deficiency-unit coordinate cost
Let T⊂{0,1}^N, density≥δ=2^−L. Split m=ceil(L+2log₂ n)≤N coordinates (n is overall dimension) and rest. Write X=2^m, Y=2^(N−m). For each y in rest let F_y be its fiber in first m coords. Mean μ≥Xδ≥n². Sum over pairs of distinct first-block points of their common extensions equals ∑_y C(|F_y|,2), and convexity gives ≥Y μ(μ−1)/2. Average over C(X,2) pairs yields pair A with ≥Yδ²(1−1/(Xδ))/(1−1/X)≥Yδ²(1−n^−2) common extensions W. Thus A×W⊂T, pair is exact pattern, and residual deficiency ≤2L+η, η=−log₂(1−n^−2)=O(n^−2). Johnston's alternate proof discussed in §1 uses a related binary extraction; the quantitative step below is the growing-arity amplifier.

## Lemma B: growing-arity canopy amplification
Let residual T in N coords have density≥2^−D_i. Choose integer b≥2 and block m=ceil(D_i+3b log₂ n)≤N, b≤m. Let X=2^m,Y=2^(N−m), fibers F_y, mean μ≥X2^−D_i≥n^(3b), K=1+∑_{j=0}^{b−1}C(m,j)≤1+(m+1)^b. For all sufficiently large n with m≤n, μ/2≥max(K,2b). Every K-subset of F_y contains b-point canopy by Sauer. When M=|F_y|≥K, count incidences of canopies with K-subsets: #good b-subsets G(F_y) times C(M−b,K−b) ≥ C(M,K), hence G(F_y)≥C(M,b)/C(K,b). If M≥μ/2, M≥2b, this ratio ≥(M/(2K))^b (factorial cancellation). High fibers M≥μ/2 carry total mass ≥Yμ/2, since low fibers sum <Yμ/2. Jensen over all Y nonnegative high masses (zero for others) gives total #good canopy-extension incidences ≥ Y(μ/(4K))^b. There are at most X^b choices of b-subsets of block cube. Pigeonhole common canopy A exists with extensions W numbering ≥Y(2^−D_i/(4K))^b. Product A×W⊂T; deficiency D_new≤bD_i+b log₂(4K)≤bD_i+O(b²log n). Unlike the binary extraction, this step multiplies product cardinality by b≫1 while costing only D_i+O(b log n) coordinates, not b times deficiency. This is the essential new quantitative ingredient.

## Uniform optimized asymptotic construction
Fix B∈(0,1/2), c=1−h(B)>0. Eventually choose fixed maximizer of continuous B(1−h(B)), positive interior (zero at endpoints), so constants may depend only on this maximizer. Let D=(n²log₂ n)^(1/3), and 1/n≤L≤3log₂ n. Set q=2^k largest power of 2 ≤D/L, k=O(log n), qL∈(D/2,D]. For i=0,…,k let D_i=2^i L+(2^i−1)η (upper deficiency target), D_0=L. Run Lemma A k times on successively remaining coordinate blocks m_i=ceil(D_i+2log₂ n), i=0,…,k−1. Product of k pairs has q points, and residual deficiency≤D_k. Sum of used m_i≤(q−1)(L+η)+O(k log n)=O(D+log² n)=O(D), uniformly since η/L=O(1/n). In particular all blocks fit for n sufficiently large. D_k≥qL>D/2 and D_k≤qL(1+η/L)≤D(1+O(1/n)).
Apply Lemma B with b=floor(cn/D_k), m=ceil(D_k+3b log₂ n). b=Θ(n/D)→∞, b≤m; m=O(D) because b log n=O(D), and b² log n=O(D) by definition. Reserve total O(D), all valid. Now product of patterns on reserved coords has qb points, and residual dimension n'=n−O(D), deficiency D_new≤bD_k+O(D)≤cn+O(D). Thus residual log₂ size≥ n'−cn−O(D) = h(B)n'−O(D). By entropy binomial bound ∑_{j≤s} C(n',j)≤2^{n'h(s/n')} for s/n'≤1/2, and h'(B)=log₂((1−B)/B)>0, choose constant C large enough and s=floor(B n'−C D)>0. Concavity gives n'h(s/n')≤n'h(B)−C h'(B)D, strictly less than residual log size. Sauer gives canopy of s points. Thus final exact section in T has qb s points.
q b ≥ q(cn/D_k−1)≥(cn−D_k)/(L+η), since D_k≤q(L+η), cn−D_k>0. Also s≥Bn−O(D). Hence
qb s ≥ [cB−O(D/n)−O(η/L)] n²/L = [B(1−h(B))−O((log n/n)^(1/3))] n²/L.
All error bounds are uniform in L∈[1/n,3log₂n]. This proves pattern theorem. No multiplicative loss from dyadic rounding because final b grows and adjusts. 

## Exact cover integration
For target S, greedily remove one guaranteed exact section A⊂remaining T until |T|<2^n/n³, then cover singleton points individually (tail ≤2^n/n³). Let M=2^n, L(t)=max(1/n,log₂(M/t)), and C_n=a*−O((log n/n)^(1/3))>0. At each step t_i≥M/n³ implies 1/n≤L(t_i)≤3log₂n; valid. Removed size ≥φ(t_i)=C_n n²/L(t_i). φ nondecreasing t. Thus each step count 1≤(t_i−t_{i+1})/φ(t_i)≤∫_{t_{i+1}}^{t_i}1/φ(t)dt. Sum and extend interval to [0,M], obtaining #steps ≤M/(C_n n²) ∫_0^1 max(1/n,log₂(1/x))dx. Integral equals 1/n+2^(−1/n)/ln2 =1/ln2+O(1/n²) by Taylor. Tail negligible O(1/n) normalized. Hence desired quantitative upper. This integration is public §4 method, credit Johnston, with new density theorem and smaller cutoff.


## References

- T. Johnston, *Exact hyperplane covers using O(2^n/n^2) hyperplanes*, [arXiv:2612.40891v1](https://arxiv.org/html/2612.40891v1), 2026. Lemmas 10–12 and the greedy integration method are prior results; §1 credits a binary extraction approach.
- J. Aaronson et al., *Exact hyperplane covers for subsets of the hypercube*, Discrete Math. 344 (2021), 112490, [arXiv:2010.00315](https://arxiv.org/abs/2010.00315). The counting lower coefficient 1 is due to N. Alon and reported there.
- B. Diamond and A. Yehudayoff, *Explicit exponential lower bounds for exact hyperplane covers*, Discrete Math. 345 (2022), 113114, [DOI](https://doi.org/10.1016/j.disc.2022.113114).
- N. Sauer, *On the density of families of sets*, JCT A 13 (1972), 145–147; S. Shelah, *A combinatorial problem; stability and order for models and theories in infinitary languages*, Pacific J. Math. 41 (1972), 247–261.
- J. Fox and B. Sudakov, *Dependent random choice*, Random Structures & Algorithms 38 (2011), 68–99.

The numerical inequality can be checked at B=309/2000: B[ln2+B ln B+(1−B)ln(1−B)]>162355494279622759884/4000000000000000000000. Its reciprocal is <24.638. The bound is asymptotic, not a finite assertion at n=3000.

