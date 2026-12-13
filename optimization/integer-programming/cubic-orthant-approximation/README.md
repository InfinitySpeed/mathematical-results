# Exponential approximation hardness for cubic minimization on the integer orthant

**Theorem.** For some absolute constant $c>0$, approximating the strictly positive minimum of an integer cubic on $\mathbb Z_{\ge0}^{3}$ within a factor $2^{c\varphi}$ is NP-hard, where $\varphi$ is the input bit length. This holds even for two-sided estimates, after decreasing $c$.

This answers [Question 10.4 of Ari, Del Pia and Hildebrand](https://arxiv.org/html/2612.15838v1#S10). Their Theorem 1.3(ii) gives an exponential gap with additional linear constraints; [Wei](https://arxiv.org/abs/2611.07269) obtains the gap between 1 and at least 2 on the full integer orthant. The proof below reuses the congruence construction and the norm-one classification from Ari–Del Pia–Hildebrand, changing the choice of coefficients and lattice basis.

## 1. Congruences and coefficient lifts

Apply the modular construction in the proof of Theorem 8.5 to a Positive 1-in-3-SAT instance $\psi$. Write $M$ for the product of the distinct variable and clause primes, all different from 5, and put $\Pi=5M$. Before imposing the modulus at 5, the congruences define a lattice coset $\Gamma_0$ with homogeneous lattice $\Lambda_0\supseteq M\mathbb Z^3$. Each local affine equation is solvable: the variable equation fixes one coordinate, and the clause equation has a nonzero row by the Vandermonde argument of Theorem 8.5. The CRT combines the local equations. A basis of $\Lambda_0$ is obtained by Hermite normal form from $M\mathbb Z^3$ and the local homogeneous generators multiplied by $M/p$ at each prime $p$.

The modular data specify $a_0,b_0\in[0,\Pi)$ for the cubic $h(X)=X^3-aX^2-bX-1$. Modulo 5 and each variable prime this polynomial is $(X-1)^3$; modulo each clause prime its three roots are those of Lemma 8.6. Take
$$
a=a_0+\Pi^6,\qquad b=b_0+\Pi^2.
$$
The residues are unchanged, and $a\ge4$, $0\le b^2\le a$. Let $T$ be multiplication by the class of $X$ in the basis $(1,X,X^2)$ of the cubic order. Add the condition $y\equiv e_0=(1,0,0)^t\bmod5^k$ for $k\ge1$. By coprimality the resulting coset is $\Gamma_k=y_0+5^k\Lambda_0$, where we choose $0\le (y_0)_j<5^kM$. In particular, $\Lambda_0\cap5^k\mathbb Z^3=5^k\Lambda_0$: if $5^k x$ is in $\Lambda_0$, multiplication by an inverse of $5^k\bmod M$ shows that $x$ is in $\Lambda_0$.

Lemmas 8.4 and 8.6 identify orbit membership $T^m e_0\in\Gamma_k$ with a satisfying assignment encoded by the exponent residues. The order of $T$ modulo $5^k$ divides $5^k$, so a satisfying assignment gives such an exponent by CRT. Adding any multiple of $5^k$ times the product of the variable primes preserves all tests, including the clause tests whose eigenvalue orders divide products of variable primes. Thus a yes-instance gives arbitrarily large positive admissible exponents, and a no-instance gives none even among negative exponents.

## 2. A nonnegative basis with an interior Perron direction

Let $S$ reverse the coordinates. Take the upper-triangular column Hermite basis $U$ of $S\Lambda_0$. Its entries are nonnegative, and each off-diagonal entry is smaller than the pivot in its row. Each pivot $U_{ii}$ divides $M$: solve $Uw=M e_i$ from the last row upwards, using $M\mathbb Z^3\subseteq S\Lambda_0$. All entries of $U$ are therefore at most $M$.

The unique real root $\lambda$ of $h$ satisfies $\lambda>a$, and a right eigenvector of $T$ is $d=(1,b+\lambda^{-1},\lambda)^t$. In $U\eta=Sd=(\lambda,b+\lambda^{-1},1)^t$, backward substitution gives $0<\eta_3\le1$, then $0<\eta_2\le b+1$ since $b>M$, and finally $U_{11}\eta_1\ge\lambda-M(b+2)>0$. The last bound follows from $a\ge\Pi^6$ and $b<2\Pi^2$. Set $V=5^kS^{-1}U$. It is a nonnegative basis of $5^k\Lambda_0$ with $V^{-1}d>0$ coordinatewise.

## 3. The gap on the full integer orthant

Set $f(u)=N_h(y_0+Vu)$ for $u\in\mathbb Z_{\ge0}^3$, with no further constraints. Here $N_h$ is the field norm in the displayed basis. Every $y_0+Vu$ is nonnegative and nonzero (its residue is $e_0\bmod5^k$). The real embedding is therefore positive and the two other embeddings give a nonzero modulus squared. Thus $f$ takes strictly positive integer values, all congruent to 1 modulo $5^k$.

For a yes-instance, let $m$ increase along the admissible exponents. The other eigenvalues of $T$ have modulus $\lambda^{-1/2}$, so $\lambda^{-m}T^m e_0\to C d$. The constant $C$ is positive, as the left eigenvector $(1,\lambda,\lambda^2)$ pairs positively with both $e_0$ and $d$. It follows that $V^{-1}(T^m e_0-y_0)$ is eventually positive in every coordinate. It is integral by coset membership, and $f$ takes value 1 there. The reduction does not need to expand this witness. For a no-instance, Lemma 8.3(ii) classifies every integral norm-one point as $T^m e_0$; no such point belongs to $\Gamma_k$. The congruence then forces $f\ge5^k+1$. In either case the positive integer minimum is attained.

The construction takes polynomial time for unary $k$; the cubic has a constant number of coefficients and encoding length at most $Kk+P(|\psi|)$ for an absolute $K$ and a polynomial $P$. Indeed $\log M$ is polynomial in the formula size, $a,b$ have $O(\log M)$ bits, and $y_0,V$ have entries bounded by $5^kM$ in magnitude. Choose $k\ge\max(1,P(|\psi|))$. Then $\varphi\le(K+1)k$, and taking $2c(K+1)<\log_2 5$ makes even the two-sided factor-$2^{c\varphi}$ estimate intervals disjoint.

## Reproduction and scope

With Python and SymPy, run [verifier-orthant.py](verifier-orthant.py) and [rejeu-congruences.py](rejeu-congruences.py). They check the lattice, norm and modular identities on finite inputs; the proof above supplies the unbounded and complexity arguments. No claim is made about a running-time lower bound of exponential order or about absolute priority.
