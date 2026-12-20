# Exact Ehrhart and h* transfer for polygon products

A scoped answer to [Lundström–Saud Maia Leite, Question 6.7](https://arxiv.org/html/2504.05123v4#S6): the Ehrhart and h* parts for every polygonal pyramid and prism. The face-vector request and arbitrary three-dimensional face lattices are not addressed. See README for the baseline.

## The formula

Let Q be a nonempty finite poset and m a nonnegative integer. Let S be the set of isotone maps Q → {0,…,m}, ordered pointwise. Write P_n for the full face lattice of an n-gon and P_n^+ for its nonempty face poset. For any interval B=[l,u] in S, define Z_B(s,t)=1 if s≤t and 0 otherwise, indexed by B. Put W_B=Z_B Z_B^T. Then the two order-polynomial evaluations, with codomain {0,…,m}, are

    P_n × Q:                 sum over l≤u in S of tr(W_[l,u]^n).
    new bottom ⊕(P_n^+ × Q): sum over u in S and 0≤b≤min u of tr(W_[b̄,u]^n).

Here b̄ is the constant map with value b. In particular Q=[2] gives pyramids, and the nonempty face poset of a segment (two minima below a top) gives prisms. The second formula also works for the face lattice of a Cartesian product with any nonempty polytope, using its nonempty face poset Q. It is an Ehrhart formula for the associated order polytope, not for the original geometric pyramid, prism or product. For an order polytope of dimension D, the full h* coefficient at degree j is sum over i=0,…,j of (-1)^i binom(D+1,i) times the Ehrhart count at j−i. This follows by multiplication of the Ehrhart series by (1−t)^(D+1). For pyramids D=4n+4; for prisms D=6n+4.

## Proof

In the first case, fix the two map-vectors indexed by the bottom and top polygon faces. They must be l and u with l≤u. The remaining n vertex vectors s_i and n edge vectors t_i each belong to the same interval B. The only remaining conditions are s_i≤t_i and s_(i+1)≤t_i (indices modulo n); all cross-layer comparisons follow by transitivity. For a fixed adjacent pair, the number of edge choices is W_B(s_i,s_(i+1)). Sum the product around the cycle to obtain the trace. In the second case the single new bottom has value b, and fixing it and the top vector gives precisely the constant lower bound b̄ and upper bound u. Apply the same proof. In both formulas replacing the alternating incidence cycle by the vertex–edge incidence poset of any simple graph gives the sum over vertex states of the same product over graph edges, with the same boundary choices.

## A stronger consequence in the side count

Order B by a linear extension; Z_B is unit upper triangular, so W_B is positive definite with determinant one. It has strictly positive entries because the top u is a common upper bound. Hence for each fixed dilation m the sequence of counts across n is a sum of powers of strictly positive real eigenvalues with positive integer multiplicities. In particular its generating function in n is rational, the minimal recurrence order is the number of distinct eigenvalues, and its Hankel matrices are positive semidefinite by the moment representation. For m≥1 and Q nonempty the sequence is strictly log-convex (Cauchy–Schwarz is strict because the full band has at least two distinct eigenvalues, since its symmetric matrix has nonzero off-diagonal entries).

The full band S occurs exactly once. For every proper band B, W_B is entrywise bounded by the B-principal submatrix of W_S. A proper principal submatrix of the strictly positive symmetric matrix W_S has strictly smaller top eigenvalue: otherwise the padded top eigenvector would maximize the full Rayleigh quotient and would have to be proportional to its strictly positive top eigenvector. Thus the unique largest eigenvalue rho comes from the full band and is simple. The count is rho^n+O(eta^n) for some eta<rho at each fixed m≥1.

## First dilation, exactly

Write T_j for the j×j matrix with entries min(a,b), using indices 1,…,j. Pyramids give 3+2 tr(T_2^n)+tr(T_3^n), because S is a chain of three elements, whose intervals have sizes 1,2,3 in multiplicities 3,2,1. Prisms give 2+tr(T_2^n)+2 tr(T_3^n)+tr(W_5^n), where W_5 is the full-band matrix for m=1 in the prism. The proper nontrivial bands are one two-element chain and two three-element chains; there are also two singleton bands. The characteristic factors are:
- T_2: x²−3x+1.
- T_3: x³−6x²+5x−1.
- W_5: (x−1)(x⁴−13x³+23x²−10x+1).

The product of the four distinct displayed factors, including x−1, is squarefree already modulo 101. Thus the exact minimal recurrence orders are 6 and 10 respectively. For instance, the triangular prism has Ehrhart counts 1, 1609, 356668 at dilations 0,1,2; its h* polynomial begins 1+1586 t+319914 t² (D=22). The triangular pyramid has corresponding counts 1,168,7581, also the Dedekind-number controls for B_4 and B_5 at the two positive dilations.

The verifier uses exact integers, enumerates ideals/nested ideals directly, recovers characteristic polynomials both by literal determinants and Newton identities, and checks spectral implications on finite independent controls. No novelty is claimed for transfer matrices, Stanley’s identification, or the pre-existing crown case. The new comparison is an explicit uniform formula and side-count theorem for the product families asked about in the source.
