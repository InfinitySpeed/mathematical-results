# Finite fields force polynomial growth in the one-shot rank of truncated multiplication

Let $A_n=\mathbb F[x]/(x^n)$. Denote by $r_k(n)$ the tensor rank over
$\mathbb F$ of the map $(a_1,\ldots,a_k)\mapsto a_1\cdots a_k\in A_n$:
each term is a fixed output vector times one linear form of each input.
This rank counts products of $k$ scalars in one shot, not pairwise field
multiplication operations in an unrestricted circuit.

**Theorem.** For $k,n\ge2$,
$$r_k(n)\ge r_{k-1}(n)+n-1.$$
For a finite field $\mathbb F_q$ one also has
$$r_k(n)\ge r_{k-1}(n)+\lceil r_k(n-1)/q\rceil.$$
In particular, for fixed $n\ge2$ and finite $q$,
$$q^{-(n-2)}{k+n-1\choose n-1}\le r_k(n)\le {k+n-1\choose n-1}.$$
Thus its order in $k$ is $k^{n-1}$, whereas for infinite $\mathbb F$
the exact value is $k(n-1)+1$.

## Proof

Let $\epsilon$ be the constant-coefficient functional, and take a
shortest rank decomposition with nonzero summands. The first-input
forms span $A_n^*$, since fixing every other input to 1 gives the
identity. Choose a basis of forms from the decomposition. Express
$\epsilon$ in that basis and omit a form with nonzero coefficient.
The other $n-1$ basis forms have a common kernel line on which
$\epsilon$ does not vanish. Contract at a nonzero vector on that
line; it is a unit. At least $n-1$ terms vanish, and multiplication
of the output by the inverse of that unit turns the result into
the $(k-1)$-input multiplication tensor. This proves the first bound.

For the second, let $m$ count terms whose first-input form is proportional
to $\epsilon$. Restrict the first input to $xA_n$: these $m$ terms vanish.
Write that input as $xu$ with $u\in A_{n-1}$, lift the other inputs
linearly from $A_{n-1}$, and remove the output factor $x$ by a linear map.
This yields the $k$-input product in $A_{n-1}$, hence
$r_k(n)-m\ge r_k(n-1)$. Now choose the first input uniformly on
$\epsilon=1$. Each of its nonproportional forms vanishes with probability
$1/q$, since its restriction to $xA_n$ is a nonzero linear map.
Every point in this affine hyperplane is a unit, so every contraction
must retain at least $r_{k-1}(n)$ terms. Averaging proves
$$r_{k-1}(n)\le r_k(n)-(r_k(n)-m)/q\le r_k(n)-r_k(n-1)/q.$$
Integrality gives the claimed ceiling.

For the finite-field closed-form lower bound, $r_k(2)=k+1$ by the
first inequality and the elementary coefficient expansion upper bound;
also $r_1(n)=n$. For $n\ge3$ induct on $n+k$, combining the second inequality
without its ceiling with Pascal's identity. The two binomial terms
have factor $q^{-(n-2)}$ after dividing the $(n-1)$-variable contribution by
$q$. The base case $k=1$ has $n\ge q^{-(n-2)}n$. The finite upper bound
expands all products of coefficients with total degree less than $n$;
stars and bars counts them. For the infinite-field upper bound, evaluation
at $k(n-1)+1$ distinct field elements, pointwise products, and interpolation
compute the untruncated product, followed by linear truncation. The first
inequality gives the matching lower bound.

## Consequences for recent numerical bounds

Using the bilinear bounds from Table 7 in
[Koyfman, Flip Graphs in Higher Dimensions (2026)](https://arxiv.org/html/2612.03901v1)
propagates the two recurrences over the binary field. For example:
$r_3(16)\ge59$ versus 31, $r_7(5)\ge77$ versus 11, and
$r_5(6)\ge54$ versus 13, in Table 2 of that work. These are lower bounds,
not claims of matching upper bounds. The known bilinear bounds include
results of [Wang et al.](https://arxiv.org/abs/2603.07280).
The comparison is to the cited tables and papers, not an assertion of
universal priority of either elementary restriction argument.

Run 'python3 rank_bounds.py' to reproduce the lower-bound table.
