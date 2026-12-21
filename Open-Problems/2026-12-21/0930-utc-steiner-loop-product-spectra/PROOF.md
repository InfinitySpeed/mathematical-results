# Exact descent of strict colourings through two-point fibres

## Statement

Let `p:L→Q` be a surjective homomorphism of finite Steiner loops with two points in each fibre. The associated triple system uses the nonidentity elements, and a strict colouring uses exactly two colours per triple. Then
$$
  \Omega(L)=1+\Omega(Q).
$$
The trivial loop has the empty colouring, hence Ω={0}. Bicolourability is preserved and reflected, and both endpoint chromatic numbers increase by exactly one. This includes nonsplit extensions. In particular for every finite Steiner loop S and r≥0, Ω(S×C₂ʳ)=r+Ω(S); for two factors this gives equality in Gionfriddo–Voloshin's Problem 5 when one factor is elementary abelian. If a sequence of r two-point-fibre quotient maps runs from L to Q, the same relation and equal spectral gap hold. Central quotients of elementary abelian rank r admit such a chain by factoring out one central line at a time; a finite centrally nilpotent Steiner loop of cardinality 2ʰ therefore has Ω={h}. This does not cover every doubling nor products of two arbitrary factors.

## The proof

Use 0 for the identity. The kernel consists of 0 and t. Choose names x₀,x₁ for the pair over each x≠0. The triple {t,x₀,x₁} exists: t*x₀ lies over x and cannot equal x₀ by cancellation. Write T for the colour of t. Every pair {x₀,x₁} thus has exactly one distinct colour other than T, denoted g(x). The pair is either constant in g(x), or split, with one T and one g(x).

Over a quotient triple {x,y,z}, the four lifted triples have the form {xᵢ,yⱼ,zₖ} with i+j+k=η modulo two, for a fixed η depending on the section and this triple. Indeed, product over either fixed lift is a bijection from the opposite fibre to the third, by the Steiner inverse identity. The resulting 2 by 2 Latin square has that form.

If g(x),g(y),g(z) are all distinct, each lifted triple must contain exactly two T entries in order to have two colours. This would require eight T incidences, but each fibre has at most one T entry appearing on two lifted triples, so at most six. If all three g-colours are equal and some pair is constant, choose the non-T lift in each split pair and then use one constant pair to satisfy parity; the resulting triple is monochromatic. If all three are split, the all-T and all-non-T rows have opposite parities, so one is a monochromatic lifted triple. Thus g is strict. It uses precisely all colours except T. Conversely, colour the two lifts of each x uniformly in g(x) and colour t with a fresh T. Distinct nonidentity quotient coordinates give precisely the old triple colours; every other triple is of the form {t,x₀,x₁}. This proves the equivalence.

## Classification and count of all lifts

Fix an unlabelled strict base colouring g. Make a directed graph on its colour classes: put a→b whenever some triple has colour multiset a,a,b. A lift is determined by a forward-closed set J of classes, and a phase for each vertex whose class is in J. Specifically all pairs over these vertices are split; all other pairs are constant. On each quotient triple fully supported on J, require the xor of the three positions of the non-T lifts to equal its η. No constraint is imposed by the other triples. Consequence: the number of unlabelled lifts inducing g is
$$
  \sum_{J\ {\mathrm{forward\ closed}},\ A_Jz=\eta_J\ {\mathrm{consistent}}} 2^{|S_J|-\operatorname{rank}_{\mathbf F_2} A_J}.
$$
Here S_J is the union of the selected classes, and A_J is the block–vertex incidence matrix for triples inside S_J. Empty J contributes one. Every J is consistent if the extension is split and the product section is used. Section changes flip the corresponding variables, so neither the counts nor the test depend on the section.

Proof of the rule: for a triple with projected colours a,a,b, if a repeated pair is split but another fibre is constant, choose T in that repeated pair and the non-T colour in the other two, using the constant fibre to meet parity. This is a rainbow triple. Thus one repeated pair split forces all three split. Every two vertices of the same colour class occur as the repeated pair of their unique triple, so the set of split points is a union of classes; the forward edges are exactly the remaining implications. If both repeated pairs are constant, either choice of third fibre is allowed. If all three are split, lifting precisely the all-non-T row and the three rows with two values T is necessary and sufficient, equivalent to the claimed parity. Recover g, then J and all phases from the actual lift. The colour T is distinguished by t, so no palette quotient beyond using unlabelled base colourings is needed.

## Reproducible consequences

The canonical (split) product of the affine STS(9) loop with C₂ has spectrum {4}, although arbitrary STS(19) can have {3,4}; the count of unlabelled strict partitions in this product is 108. For arbitrary parity extensions of the Fano loop, the spectrum is always {4}, but counts are 315 on 16 of 128 parity choices and 147 on the other 112. For the affine-plane controls, the split count 108 drops to 81 for each of the 12 single-defect extensions. These are counts of labelled point partitions up to renaming colours, not up to loop automorphisms.

## Comparison

This answers a structural part of Problem 5 of [Gionfriddo–Voloshin, arXiv:2612.30869v1](https://arxiv.org/html/2612.30869v1#S9). Their Theorem 5 proves inclusion by a lexicographic colouring; the new direction here is descent of every strict colouring for this class, and the lift enumeration applies even outside the product setting. The two-point-fibre extension and cocycle construction itself is standard (see [Filippone–Galici](https://doi.org/10.1002/jcd.21964)); no priority is claimed for that construction or for the known endpoint values of standard small geometries. No assertion for the general arbitrary-product question or all recursively doubled systems.
