# Displacement budget and affine restriction

Set n=2h−1. For a balanced optimal corral, write x_{r,j}∈{0,…,h−1} for the offset of row r in block j, with cyclic j. Each column is a permutation. The signed differences x_{r,j+1}−x_{r,j} are exactly −(h−1),…,h−1 once per row: add h to each to obtain the prescribed positive gap, including the wrap. Thus globally each signed difference occurs h times. In particular there are h zero differences and h of each extreme sign.

A transition is the permutation P taking an offset in one block to the next offset of its row. Call it affine if P(i)=a i+b mod h with gcd(a,h)=1, and a reflection if a=−1 mod h. Reversal deficit is the nonnegative integer E(P)=Σ_i (i+P(i)−(h−1))². Direct expansion, using the permutation property, gives

```
E(P) + Σ_i(i−P(i))² = h(h²−1)/3.
Σ_P E(P) = (2h−1)h(h−1)/3.
```

The first identity is the sum of the two centered squares at each point; the second uses the global signed-difference histogram. It also shows E=0 iff P is the literal reflection i↦h−1−i. Independently the L1 displacement has sum h²(h−1) over all transitions and the individual upper bound floor(h²/2). The L1 bound follows from |i−P(i)|≤|i−c|+|P(i)−c| for c=(h−1)/2. These exact budgets hold even when no transition is affine.

For an affine P, put g=gcd(a+1,h). The residues i+P(i)−(h−1) modulo h are a translate of the multiples of g, each repeated g times. The least possible sum of squares of signed representatives of the h/g distinct residues is at least the centered variance of h/g consecutive points spaced by g: choose the representatives closest to zero, which form such a consecutive arithmetic progression with any tied endpoint chosen consistently. Its mean square is no smaller than its centered variance. Therefore

```
E(P) ≥ h(h²−g²)/12.
```

This applies to each non-reflection affine transition, where g is a proper divisor of h. Let d be the largest proper divisor of h. There are at most B(h)=floor(4(2h−1)(h−1)/(h²−d²)) affine non-reflections. Equivalently a stronger weighted budget is Σ(1−g²/h²)≤4(2h−1)(h−1)/h² over all affine non-reflections. For odd h, d≤h/3 and B(h)≤8. For odd prime h≥5, d=1 and B(h)≤7. Every reflection at odd h has exactly one fixed offset (2 is invertible modulo h), so their number is at most h by the zero-difference count. Subtracting these from the n transitions gives at least max(0,h−1−B(h)) non-affine transitions. At h=9 the finite bound already gives one; for odd h≥11 it is positive.

The two smaller odd primes 5 and 7 need a sharper check. Over a prime field every affine nontranslation has exactly one fixed point, so an all-affine solution has at least h−1 translations. At odd h each shift k can occur at most once: for k≠0 the translation has differences +k (h−k occurrences) and k−h (k occurrences), and the larger of these counts is strictly greater than h/2. For k=0 the h zeros already saturate the count. Its deficit is h(h²−1)/3−h k(h−k). At h=7 the six least such deficits total 280, greater than the total budget 182. At h=5 the four least deficits total 60, exactly the budget 60; the shifts must then be 1,2,3,4, and the five other transitions all have deficit zero. Those five literal reversals already supply maximal positive and negative signed differences five times; shifts 4 and 1 supply them once more, a contradiction. This leaves only the known impossible odd height 3, not a new exclusion for the unrestricted problem.

The h=21 and h=23 certificates are bounds on the **number of non-affine transitions if a solution exists**, not evidence that these heights are impossible. Source baseline: [Binięda et al., §§1 and 4](https://arxiv.org/html/2609.24373v2).
