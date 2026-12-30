# Complete prime-index classification, planar square lattice

## Theorem

Let P be a nonempty subset of Z² periodic under a subgroup K of prime index p. Write K=ker h for a nonzero homomorphism h:Z²→F_p, and P=h^{-1}(A) with ∅≠A⊆F_p. After swapping coordinate axes and rescaling h, assume h(x,y)=x+s y, s∈F_p. Counting measure on P is uniformly distributed if and only if one of the following applies:

1. A=F_p, or |A|=1 or 2 (arbitrary s).
2. p odd, s²=−1, and A=b+c{1,−1,s,−s} for b∈F_p and c≠0.
3. p=5, s²=−1, and |A|=3.

In cases 1–2 P is homogeneous. In case 3 it is nonhomogeneous, and all these case-3 periodic sets are equivalent under square-lattice isometries. Thus the Pham–Tran–Shen index-five construction (arXiv:2612.00068v1 Proposition1.4, already known) is the unique nonhomogeneous prime-index case up to isometry, not just an existence example. The result also shows that every genuinely nonhomogeneous prime-index example has exactly three residue classes and p=5.

Proof. For p=2 any nonempty A has size at most2. Hence assume p odd. For each a∈F_p^× choose a rational prime q such that q≡a (mod p) and q≡3 (mod4), via CRT and Dirichlet's theorem on primes in progressions. The shell x²+y²=q² in Z² consists of just (±q,0),(0,±q): if x²+y²≡0 (mod q) and q≡3 (mod4), then q divides x and y; dividing yields x'²+y'²=1. Equality of all ball counts at centers in P therefore gives, writing f=1_A,

C_a(z)=f(z+a)+f(z−a)+f(z+s a)+f(z−s a)

independent of z∈A for every a≠0. The same holds trivially for a=0. We retain multiplicities when distinct displacement vectors project to the same residue.

For even k≥2, sum a^k C_a(z) over all a∈F_p. If s=0, the last two terms contribute the z-independent value 2∑a^k because f(z)=1 on A; the first two give 2M_k(z), where M_k(z)=∑_{w∈A}(w−z)^k. If s≠0, the sum equals 2(1+s^{-k})M_k(z). In both cases k=2 gives a nonzero coefficient unless s²=−1. In that exceptional case k=4 gives coefficient4 nonzero. Therefore M_k is constant on A for k=2 or4 as specified.

If A is proper, then 1≤|A|<p, so M_k(X) has exactly degree k and nonzero leading coefficient |A|. The nonzero polynomial M_k(X)−constant cannot have more than k roots. This proves |A|≤2 in the nonexceptional slope and |A|≤4 in the exceptional slope.

For exceptional s²=−1, the four nonzero values {±1,±s} form a multiplicative subgroup U of order4. For each a≠0, C_a(z)=#{w∈A:w−z∈aU}. Thus each undirected color graph on A (color of a pair is its difference modulo U) is regular. If |A|=3, any nonempty such graph has degree2 (degree1 impossible on an odd number of vertices). Hence all three pair differences belong to one color. Translate and scale to A={0,1,u}, with u∈U\{1} and u−1∈U. If u=−1, then −2∈U, which for an odd p with s²=−1 forces p=5: membership ±1 impossible except p=3, and membership ±s gives 4≡−1. If u=±s, membership u−1∈{±1,±u} forces either u=2 or 2u=1 (the other possibilities impossible), again p=5. Conversely p=5 gives U=F_5^×, so all triples have the axis property; actual full radial sufficiency below.

If |A|=4, shift by its mean so ∑_{a∈A} a=0. Let e_j be elementary symmetric polynomials of A and P_j=∑_{a∈A} a^j. The polynomial M_4(X)−C has degree4, leading coefficient4, and all four roots A, so equals 4∏_{a∈A}(X−a). Compare X² and X coefficients in
M_4(X)=4X⁴+6P_2X²−4P_3X+P_4
and
4∏(X−a)=4(X⁴+e_2 X²−e_3 X+e_4).
Since P_2=−2e_2, P_3=3e_3, comparison yields 16e_2=0 and 8e_3=0. Thus e_2=e_3=0, and A is the four distinct roots of X⁴+e_4. They are cU for some c∈A nonzero (zero as a root would force all roots zero). Undo the mean shift.

Sufficiency is geometrical. For A singleton or pair, K-translations and midpoint inversion give transitivity on P; also for full A. For s²=−1, rotation R(x,y)=(-y,x) acts on F_p by s, since h(Rv)=s h(v). A=b+cU is invariant under rotation about any integer lattice point with h=b, plus K-translations, giving transitivity. For p5 exceptional slope, R acts transitively on every four nonzero residue values, so for every shell (indeed disk) in Z², counts for all nonzero h-residues are equal. For any center z∈A, relative residue set A−z contains 0 and precisely two nonzero residues, making ball counts independent of z. This is exactly the quarter-turn mechanism of Pham–Tran–Shen; no new existence claim.

To see nonhomogeneity in case 3 without overlooking non-lattice-preserving isometries, observe that the full period subgroup of P equals K (a period lies in Z² by difference of two points; a nonzero residue period would make A all of F_p). K is invariant under multiplication by i and so an ideal of Z[i], hence a rotated square lattice. Each isometry preserving P preserves its full period subgroup under its linear part; modulo translations by K the symmetry group injects into the orthogonal point group of K, of order8. The action on the three K-cosets cannot be transitive because its orbit size would have to divide8. Thus no Euclidean isometry group preserving P is transitive, not merely no integral square-lattice subgroup. Finally the two slopes ±s for p5 are related by a coordinate reflection; affine changes of h-residue by unit multipliers U=F_5^× and translations are realized by quarter-turns and shifts. Their sharply 2-transitive affine action maps any 2-subset complement to any other, so all three-subsets are equivalent.

This theorem is an exact classification of all sets periodic under a subgroup of PRIME index in the square lattice. It neither classifies arbitrary composite index nor proves the original Question2(3) globally. Dirichlet's theorem gives a proof for every prime; small finite checks below are independent corroboration.

## Extension: general cyclic prime quotient with signed axis multipliers

If a periodic set lies in a Euclidean rectangular lattice whose squared basis lengths have irrational ratio, each horizontal shell (a,0) is exactly the two signed horizontal displacements. For a prime-index quotient h with at least one nonzero coefficient, that axis realizes all residues. Theorem1 applied to the quotient gives A union of at most two cosets of the prime cyclic group: singleton, pair or full; all homogeneous. Thus the index-five nonhomogeneity inherently uses degeneracy from equal axes or another source of shells with more displacements.

