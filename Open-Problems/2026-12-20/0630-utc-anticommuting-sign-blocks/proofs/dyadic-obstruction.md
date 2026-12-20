# An integral dimension obstruction for anticommuting blocks

**Theorem.** Fix D=2^h with h≥4. Suppose N,E,L_1,...,L_r are M×M matrices over Z[1/2], with N skew-symmetric, E symmetric, and satisfying Lemma 3.2(b,c) of [Verma](https://arxiv.org/html/2612.27940v1) with scalar D and identity I_M. Then 2^(r+3) divides M. This applies in particular to sign blocks of order M=D. For Problem 6.1 the orders below 16 are already excluded for r≥1 by Verma's search, so its general bounds become 2^(r+3) ≤ D_min(r) ≤ 16^r. The lower bound is attained at r=1 by Verma; attainment for other r is not proved.

## 1. Orthogonal eigenspaces over dyadic rings

Work over R=Z[1/2] when h is even and R=Z[sqrt(2),1/2] when h is odd. Write alpha=sqrt(D) in R; it is a unit. The identities of the problem give pairwise commuting self-adjoint idempotents Q_i=L_i L_i^T/(2D); the complementary idempotent is L_i^T L_i/(2D). Indeed L_i^2=0 yields (L_i L_i^T)^2=2D L_i L_i^T. For different indices, moving both factors across each other contributes four minus signs. N and E commute with each Q_i by two sign changes. The invertible map L_i+L_i^T interchanges the two sectors for Q_i and preserves every other sector, so the 2^r simultaneous sectors all have the same rank.

Within any sector use the self-adjoint idempotents (I±E/alpha)/2 to split it into S_+ and S_-. These are orthogonal; N swaps them and is invertible over the fraction field, so their ranks are equal, say b. Thus M=2^(r+1)b. All these summands are free, because R is a PID (see below). They carry perfect Gram matrices G_+,G_- over R: we have split the standard unimodular dot product as an orthogonal direct sum of free summands. In particular det G_+ is a unit of R, positive under each real embedding.

## 2. A local parity lemma

Let p be any odd prime occurring to an odd exponent s in t=D−1. When h is odd, choose the embedding of R in Z_p with sqrt(2) reducing to q=2^((h+1)/2) modulo p; q²=2 modulo t. A root lifts by the usual linear correction modulo successive powers of p since 2q is a unit. In the even case use the ordinary embedding. Denote by B the block of N sending S_+ to S_-. Skew-adjointness and N²=−tI give

    B^T G_- B = t G_+.

Using independent invertible changes of basis over Z_p in the two free summands, put B in Smith form diag(p^e_1,...,p^e_b), absorbing units. The new Gram matrices are still unimodular. Split the indices into low (2e_i<s) and high (2e_i>s). For pairs of low indices the relation shows the corresponding entries of G_- are divisible by p; for pairs of high indices those of G_+ are divisible by p. Hence the coordinate subspace given by the low indices is totally isotropic modulo p for G_-, and the high one for G_+. In a nonsingular b-dimensional space a totally isotropic subspace has dimension at most b/2, by the dimension of its orthogonal complement. Since s is odd the two lists partition all b indices; both dimensions are b/2. In particular b is even and

    ((−1)^(b/2) det G_+ / p)=+1

in Legendre-symbol notation, by writing a Gram matrix in a basis starting with the isotropic half: its block structure is [0 A; A^T C], with determinant (−1)^(b/2) det(A)^2. A basis change only multiplies the determinant by a square unit.

## 3. Positive determinant units and Jacobi symbols

When h is even, a positive unit in R is a power of 2, so the determinant is represented modulo squares by 1 or 2. The Jacobi symbol (2/t) is +1 because t≡7 modulo 8.

When h is odd, Z[sqrt(2)] is Euclidean for the absolute norm: approximate both coefficients of a fraction to within 1/2, so the norm of the error has absolute value at most 1/2. Every positive unit of that integer ring is a power of 1+sqrt(2): multiply by a power to bring its first real value into [1,1+sqrt(2)); its conjugate is ± the reciprocal, so the coefficient of sqrt(2) is a nonnegative integer strictly smaller than 1. The factorization 2=(sqrt(2))² and norm of sqrt(2) show that the positive units of the localization have form (sqrt(2))^ell (1+sqrt(2))^k, with integer ell,k. To be positive at the second embedding too, ell+k must be even. Thus their square classes are 1 and sqrt(2)(1+sqrt(2))=2+sqrt(2). This also proves the PID assertion.

Use the same residue q at every prime divisor of t. Write a=2^((h−1)/2); the nontrivial unit class reduces to 2+q=2(a+1), while t=2a²−1. Here h≥5 is odd, so a+1≡1 modulo 4 and gcd(a+1,t)=1. Quadratic reciprocity gives ( (a+1)/t )=( t/(a+1) )=1 because t≡1 modulo a+1. Therefore this class, too, has Jacobi symbol +1 over t. Squares contribute +1 at every prime; the choice of lift affects no residue.

Multiply the local discriminant equations with each prime raised to its exponent in t. Primes of even exponent make no contribution. The determinant contributes +1 by the preceding calculation. Since (−1/t)=−1, the product is (−1)^(b/2)=+1. Thus 4 divides b and 2^(r+3) divides M.

## Scope

This obstruction uses dyadic integrality, not the signs of individual entries. It excludes two powers of two at the real threshold (h=r+1 and h=r+2 wherever h≥4). That does not improve the upper existence bound, resolve the minimum for r≥2, or settle the general Hadamard conjecture. The restricted attempts to add a second sign block to the printed order-16 triple are unrelated to the proof of the obstruction. The exact modulo-257 replay of that search addresses only the fixed printed triple (and the listed linear systems), not all possible recursive constructions.
