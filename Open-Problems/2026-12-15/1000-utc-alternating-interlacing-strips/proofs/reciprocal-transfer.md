# A reciprocal-spectrum theorem for binary threshold states

This note concerns the number of states in the threshold recurrence, not the number of integer fillings (paths). Write Z_{h,n}(s) for the number of zero-one arrays of height h and bottom width n obeying the following rules: a cell must agree with at least one of its two children, and the bottom binary word respects the weak inequalities obtained from s by setting a bit to 1 when the corresponding integer label has passed the threshold. In particular U forces the left bit to be at least the right bit. These are precisely the sets in [Newman, Proposition 8.1](https://hexagonmath.org/pdf/2612.00914v1).

## 1. Compressed transfer for alternation

Columns are bit vectors, beginning at the bottom. For alternating s, normalize by complementing columns of odd index (numbering the first column zero and starting with U). In the constant-height interior, the same transfer K_h(a,b) applies at each step. It is the indicator of the two conditions:

1. a_0 or b_0 is 1;
2. if a_i differs from a_{i+1}, then b_i=a_i, for each i<h−1.

The same definition works on a decreasing-height tail with b shorter by one bit. The highest bit of a full destination column is unused. Factor K_h=P Q where P has only the destination columns indexed by the low h−1 destination bits, and Q additionally sums over the omitted bit. The smaller transfer L=QP has l=h−1 bits. Its (a,b) entry is the same compatibility indicator on l bits multiplied by W(a_{l−1},b_{l−1}), where W=[[2,1],[1,2]]: the top source bit can be chosen in two ways if the normalized top children are equal and in one way otherwise.

The local transfer can be factored as consecutive updates of bits from lowest to highest; when bit i is updated, the next bit i+1 is still the old one. Ignoring condition 1, an update with control bit 0 or 1 uses the two respective row-to-column matrices
`M0=[[1,1],[0,1]]` and `M1=[[1,0],[1,1]]`.
At the bottom multiply these entries by the indicator of condition 1. The updated matrices become rank one: for old second bit u, they are f_u e_u, with
`f0=(1,1)^T, f1=(0,1)^T, e0=(0,1), e1=(1,1)`.
Write L=F E H by shrinking this rank-one update to its second-bit label. Here H is the product of the remaining gates, preserving the already updated bottom bit, and F,E implement the listed column and row vectors. Thus the remaining transfer is B=E H F of dimension d=2^(h−2). Its entries on the high bits are those of the product H on the high bits times D(a_0,b_0), with
`D=[[1,1],[2,1]]`, since D(u,v)=e_u f_v.

The shrinking tail on l bits lies in the image of F: the first tail step has the same rank-one bottom rule, and all other factors do not involve its original bottom bit. For every n≥h, the column count Z_{h,n}(alternating) is consequently a fixed bilinear form of B^(n−h). This proves an all-width recurrence of order at most d, without initial transients. For h=5 the reduced denominator is
`1−16t+104t²−384t³+855t⁴−1152t⁵+936t⁶−432t⁷+81t⁸`.
Its first values at n=5,6,7,8 are 462, 3096, 20702, 138404. The available spectral script computes the other examples by exact characteristic polynomials.

## 2. Reciprocal spectrum, at every height h≥4

For h≥4 the matrix B is a product of d-dimensional gates, one per remaining bit. The first is a controlled shear with matrices M0 and [[1,0],[2,1]]; all subsequent controlled shears have matrices M0 and M1; the final single-bit gate is W. This follows by absorbing D into the first of the remaining updated-bit gates. The gates on nonconsecutive bits commute. All are invertible, and the determinant of their product is 3^(d/2), coming solely from the top W.

Let J be the diagonal matrix of the parity of the bit vector. For a shear S, its inverse equals JSJ because the only off-diagonal entries change one bit. For the last gate its inverse is J W J divided by 3 (with identities on the other bits). It follows that B^(-1) is conjugate to 1/3 times the reversed gate product. The reversed product is similar to the original. Indeed cyclic rotations of a product of invertible factors preserve similarity; rotate the already reversed initial block to the end and then commute it left past every remaining gate except the next one. This grows the reversed block by one, because only consecutive gates can fail to commute.

Therefore the eigenvalues, with multiplicity, pair as lambda and 3/lambda. Equivalently for p(t)=det(I−tB),
`p(t)=3^(d/2)t^d p(1/(3t))`.
This holds for every h≥4; the h=3 compressed matrix is [[2,1],[2,2]] and has the analogous factor 2.

The matrix B has positive diagonal and is irreducible. Every individual legal controlled-bit flip, with all other gates taking their diagonals, is present in B. One can set any desired control bit using successive changes in higher bits, starting with the freely mutable top bit. Then one can flip the lower bit. Working upwards over the desired target vector proves strong connectivity. Thus the Perron root rho_h is simple and determines the exact exponential growth rate of Z_{h,n}(alternating). The boundary vectors are nonzero and nonnegative, so the positive Perron left and right vectors contribute with a positive coefficient.

## 3. All bottom words at heights 3 through 10

For a nonalternating word normalize each column according to its outgoing letter (use U on the normalized column); a repeated adjacent letter inserts an all-bit complement into the transfer instead of the usual K_h. The entries of K_h still factor as above. In the repeated product the internal compressed matrices are B=E H F at a switch and C=E H X F at a repetition, where X complements all l bits between H and F. The remaining factors occur only in a bounded left or right boundary, including the decreasing-height tails; at most h+2 repetitions are not classified by B or C.

To compute C directly, evaluate the high part H(a, complement(b)) and multiply by the bottom factor e_(a0) X0 f_(b0). This factor is [[1,0],[2,1]], where X0 flips the single low bit. Hence B and C are explicit nonnegative integer matrices of dimension d. The included witness checker constructs them independently, using literal single-bit gates.

Let P=B^L (L=42 for heights 3–9 and 48 for height 10). At each height the file saturation-trees.txt lists a complete suffix tree starting at C (prepend B or C until one of the listed leaves). For every leaf word w, with matrix product A_w, the checker proves the entrywise rational inequality
$
 A_w P \le (19/20)^{\#C(w)} B^{|w|+L}\quad (3\le h\le10).
$
Multiplying by the positive Perron vector and cancelling rho_h^L gives the same bound on A_w in the Perron weighted sup norm. Each word can be parsed **from right to left** into single B blocks and certified suffix blocks; the one possibly incomplete left end is shorter than the largest tree depth. Products of nonnegative matrices preserve the inequalities, and the boundary factors are bounded at fixed height. Thus for heights 3–10 a constant K_h exists such that for every width and word,
$
 Z_{h,n}(s) \le K_h\,\rho_h^{n-h}\,(19/20)^{d(s)},
$
where d(s) is the number of repeated adjacent letters (defects). The bounded unclassified defects near the boundaries are absorbed by K_h.

This establishes that alternation achieves the optimal exponential growth rate for the **state space** at these heights, and that positive defect density creates a strict exponential loss. In particular, at each tested height, any sequence of words with state count at least a fixed fraction of the alternating state count has only a bounded number of defects, uniformly in width. This does not establish exact state maximization at every width, and says nothing formally about the maximum number of full chains, which is the main conjecture.
