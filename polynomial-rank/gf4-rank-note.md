# The exact one-step rank of five-input multiplication in GF(4) is 15

Over GF(2), the tensor rank of multiplying five GF(4) inputs is exactly
15. Three- and four-input ranks are 6 and 9 respectively. This concerns
the base-field rank in a single multilinear decomposition, not the
number of general circuit gates or operations in an extension field.

Use the trace pairing to replace the k-input product map by the
(k+1)-linear scalar tensor T_m(x_1,...,x_m)=Tr(x_1···x_m). In the
basis (1,t) with t²+t+1=0, T_m is 1 on basis patterns whose Hamming
weight is not divisible by three. Write rho_m for its binary tensor
rank. Each contraction by a nonzero vector is equivalent to T_(m-1),
since in a field that vector's nonzero value is invertible. Every
nonzero binary linear form is nonzero on exactly two of the three
nonzero input values. Hence rho_m ≥ ceil(3 rho_(m-1)/2).

For m=4 the included breadth-first search in the 16-bit tensor
space using all 81 nonzero rank-one atoms proves rho_4=6.
Then rho_5≥9, with nine terms obtained by expanding the two
three-term rank decompositions for the products of the first and
second pairs of GF(4) inputs, and applying the trace after
multiplication by the fifth input. Thus rho_5=9 and rho_6≥14.

If rho_6=14, each one-mode contraction retains at least nine terms.
Therefore the three nonzero linear forms in any mode have multiplicities
at most five, totaling 14: (4,5,5). A contraction in two modes must
retain at least six. For multiplicities r_i and r_j of the two discarded
forms, the number c_ij of terms having both must satisfy
14−r_i−r_j+c_ij≥6. The row and column sums and these inequalities
force the pairwise overlap array

    [ [2,1,1], [1,2,2], [1,2,2] ]

in (4,5,5) order. Label each column this way and sort rows
lexicographically as further columns are added. This only removes
equivalent row permutations. The verifier exhausts every extension
consistent with the overlap arrays, yielding 192 normalized possible
14-term decompositions. To account for the per-mode label
normalization, compare against the orbit of the target under all
independent invertible binary changes of basis. Every such change on
GF(4) acts as multiplication by a nonzero scalar, with or without
field squaring; all three linear forms can thus be permuted. It
follows that the transformed target bit at pattern z is 1 iff
gamma+popcount(z)+popcount(z & mask) is nonzero mod 3 for some
gamma in {0,1,2} and six-bit mask. None of the 192 candidates
equals any of the 96 distinct targets. Hence 14 is impossible.

Finally, the verifier checks directly the 15 packed rank-one atoms
in its r15 list on all 64 entries of T_6. This gives the matching
upper bound. Run 'python3 gf4_rank.py' with assertions enabled.

For context, [Koyfman (2026)](https://arxiv.org/html/2612.03901v1)
gives a 17-term decomposition for the full polynomial product of
five binary linear polynomials, which gives a valid 17-term upper
bound after reduction modulo t²+t+1. The truncated ring cases
in that work are different from GF(4).
