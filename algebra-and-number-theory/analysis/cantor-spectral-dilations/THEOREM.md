# Prescribed spectral dilations of the middle-fourth Cantor measure

Let μ be the equal-weight self-similar probability measure for the maps x↦x/4 and x↦(x+2)/4. It is singular continuous. A spectrum Λ is a set for which the functions e_λ(x)=exp(2πiλx), λ∈Λ, form an orthonormal basis of L²(μ).

**Theorem.** For every divisor-closed set A of positive odd integers containing 1, there is a spectrum Λ⊂ℤ containing 0 and 1 such that
```
{t∈ℝ\{0}: tΛ is a spectrum of μ} = A ∪ (−A).
```
For every positive odd s outside A, sΛ is orthogonal and its closed span has infinite codimension. In particular A={1} gives exactly two spectral dilation factors, refuting the general Conjecture 1.3 of He–Wu–Yin (arXiv:2609.29038v2). This does not address their separate conjectures about canonical stationary spectra.

## 1. Fourier and tree preliminaries

Write f(u)=cos²(πu/2). The absolute squared Fourier transform is

  W(ξ)=|μ̂(ξ)|²=∏_(j≥0) f(4^(−j)ξ),

whose zeros are precisely ⋃_(j≥0)4^j(2ℤ+1).

Label the edges of the infinite binary tree by integers in {−1,0,1,2}, with the label of an edge congruent modulo 2 to its bit. Keep label 0 on the all-zero path; require that all eventually-zero bit strings have eventually-zero labels. Each eventually-zero bit string ω gives a finite-sum frequency

  λ(ω)=Σ_(i≥1)d_i(ω)4^(i−1).

Distinct strings differ first at an edge of opposite parity; their frequency difference lies in the displayed Fourier zero set. Thus the frequency set Λ is orthogonal, and so is sΛ for every odd integer s.

For any real ξ and odd positive s, start at z₀=ξ. From state z, an edge of label d is followed with probability f(z+sd), and the new state is (z+sd)/4. Sibling probabilities sum to one because their labels have opposite parity. This defines a probability measure on the infinite bit strings.

The probability of a singleton eventually-zero string ω is W(ξ+sλ(ω)): at each depth the difference caused by later labels is a multiple of 4 and therefore a period of f. Multiply the factors and pass to the singleton limit. Consequently the probability of the event E of eventually-zero bit strings is

  Prob(E)=Σ_(λ∈Λ) W(ξ+sλ)=Q_(sΛ)(ξ).                 (1)

The Jorgensen–Pedersen completeness criterion states that an orthogonal family is a spectrum exactly when Q is identically 1. Equivalently, completeness means Prob(E)=1 for every initial real ξ.

## 2. A periodic obstruction for every odd denominator

For every odd r≥3 let I_r=ℤ∩[−r/3,2r/3). This consists of r consecutive integers, one per residue modulo r. For each x∈I_r there is a unique d_r(x)∈{−1,0,1,2} with x+rd_r(x) divisible by 4, because r is odd.

The map x↦(x+rd_r(x))/4 sends I_r into itself: its lower endpoint is at least −r/3, and its upper endpoint is strictly below 2r/3. Modulo r it is multiplication by 4^(−1), hence a permutation of I_r. Starting at x₀=1 gives a periodic integer trajectory x_j, every entry coprime to r. Write d_j=d_r(x_(j−1)); then

  x_(j−1)+rd_j=4x_j.                               (2)

The labels are periodic. They contain infinitely many odd labels because whenever x_(j−1)=1 the congruence forces d_j odd. Thus the periodic bit path d_j mod 2 is not eventually zero.

## 3. Programming the allowed dilations

For the unexceptional tree, take label 0 on bit 0 and label σ_i on bit 1 at depth i, where

  σ_i=(−1)^h if 2^h≤i<2^(h+1).

Every finite shift of this rule is complete under every odd dilation. Here we use Mao–Wu, arXiv:2612.40630v1, Lemma 2.4(ii): a regular mapping whose zero continuations have a uniformly bounded number of nonzero labels, and whose eventually-periodic label sequences are eventually zero, gives a spectrum under every odd dilation. The first hypothesis holds with bound zero; the second holds since any periodic sequence with a nonzero label has that fixed sign in a fixed residue class of its period, whereas arbitrarily long opposite-sign depth intervals contain that residue. This applies equally after truncating an arbitrary finite prefix.

For each r∉A and each positive integer j, reserve a distinct prefix 0^k1 with k≥1. All such prefixes are incomparable. After this prefix replace the labels along one infinite bit path by the periodic d_i from (2) for r. Every other label stays as in the unexceptional rule. There are countably many exceptional paths, with infinitely many copies for each forbidden r. If there are no forbidden r, use the unexceptional tree.

Each eventual-zero bit string eventually exits any exceptional path it enters, because that path has infinitely many 1s. Thus frequencies have finite sums and the preliminary orthogonality proof applies. We have 0,1∈Λ from the all-zero string and the string beginning with 1 followed by zeros; the latter subtree is untouched and σ₁=1.

### Allowed dilations give complete spectra

Fix s∈A. For an exception programmed by r∉A, necessarily r does not divide s. Once its prefix has been entered, along its periodic path the states converge exponentially with phase to (s/r)x_i by (2), because subtraction from this periodic solution divides the error by 4 at each edge.

The corresponding limiting edge weight equals

  f(4s x_i/r)=cos²(2πs x_i/r),

which is strictly below 1 since r is odd, x_i is coprime to r, and r does not divide s. There are finitely many phases, so this particular infinite path has singleton probability zero, for every initial ξ. Countably many exceptional paths still have total probability zero.

Every other path is either the all-zero string, or enters a subtree where all future labels follow the unexceptional rule. Indeed a path starting with 1 is untouched, and after any first divergent edge from a special path, no further special path can be encountered because the prefixes are incomparable. Conditional on entry into any untouched subtree, completeness of the shifted sign rule makes the remaining bits eventually zero with probability one, by (1). The countable union of these cylinders and the all-zero path covers the complement of the exceptional paths. Hence Q=1 for every ξ. In particular Λ itself is a spectrum since 1∈A.

### Forbidden odd dilations give infinite codimension

Fix positive odd s∉A. For any reserved prefix u=0^k1 programmed by r=s (or any forbidden r dividing s), the prefix sum is P(u)=σ_(k+1)4^k. Set

  ξ=(s/r)4^(k+1)−sP(u)=(s/r)(4−rσ_(k+1))4^k.

At every step i≤k+1 of the prefix, ξ+sP(u|i) is divisible by 4^i, so the state after the step is an integer and the edge has weight one. Its final state at the prefix is s/r. By (2), the subsequent programmed states are the integers (s/r)x_i, and again every edge has weight one. All other bit paths diverge at some first edge of weight zero. This deterministic path is not eventually zero; hence (1) gives Q_(sΛ)(ξ)=0. The exponential e_(−ξ) is orthogonal to the entire sΛ family.

For r=s, each resulting ξ is 4^k times an odd integer. Distinct reserved k give differences in the Fourier zero set, since for k<ℓ the difference is 4^k times an odd integer. The infinitely repeated copies therefore produce infinitely many orthonormal missing exponentials.

Finally, if tΛ is a spectrum for real t≠0, the presence of 0,1∈Λ forces t to be in the Fourier zero set, in particular an integer. When t is even, tΛ⊂2ℤ, and e₁ is orthogonal to every one of its exponentials. Negative t are handled by complex conjugation. This proves the claimed exact real dilation set.

## 4. Scope and references

- X.-G. He, Z.-Y. Wu, F.-L. Yin, *Spectral eigenvalue problem of Cantor measures and Artin’s primitive root conjecture*, arXiv:2609.29038v2, https://arxiv.org/abs/2609.29038 (Conjecture 1.3).
- Mao–Wu, *On dilations of maximal orthogonal sets for the middle-fourth Cantor measure*, arXiv:2612.40630v1, https://arxiv.org/abs/2612.40630 (Lemma 2.4, tree probability identity and regular mapping framework). Their main construction concerns maximal orthogonal sets and different dilation patterns; the sign-tree criterion above is expressly theirs.
- Deng–Fu–Kang, *Spectral Eigen-subspace and Tree Structure for a Cantor Measure*, arXiv:2407.13075v1, https://arxiv.org/abs/2407.13075 (bounded label tree completeness criteria and common spectral dilations).
- P. E. T. Jorgensen and S. Pedersen, *Dense analytic subspaces in fractal L²-spaces*, J. Anal. Math. 75 (1998), 185–228 (Fourier completeness criterion and standard spectrum).
- *Spectral dilations and mock Fourier divergence for two-seed Cantor spectra*, arXiv:2612.14159v1, https://arxiv.org/abs/2612.14159 (a distinct canonical two-seed family).

The novelty claimed here is the programmable countably many exception paths, their exact divisor-closed dilation prescription, and its consequence for the general singular-pair conjecture; not the Fourier criterion, tree representation, or all-odd sign trees. No claim is made that every spectrum’s dilation set must be divisor-closed. No external peer review or formal verification is claimed.

