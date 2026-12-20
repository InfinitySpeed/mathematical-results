# An exact mixed-radix formula for an interval covered by a chain of residues

Let b_1,...,b_a≥2 be integers, P_0=1 and P_s=b_s P_(s−1). Put K=P_a. At level s one may choose up to t_s residue classes modulo P_s, each viewed as a subset of Z/K. Write R for the largest number of consecutive residues covered by the choices. It is enough to start the run at 0, by translation. The whole-cycle case is R=K.

**Theorem.** If the capacity sum sum_s t_s K/P_s is at least K, then R=K. Otherwise set

    m_0=1,   m_s=b_s m_(s−1)−t_s  (s=1,...,a).

All m_s are positive. Starting with a budget B=0, compute digits from s=a down to 1:

    B ← B+t_s;
    d_s ← min(b_s−1, floor(B/m_(s−1)));
    B ← B−d_s m_(s−1).

Then R=sum_s d_s P_(s−1). This takes O(a) arithmetic operations and O(a) stored integers, without iterating over residues.

## Proof

Residue classes form a rooted tree, with b_s children at the s-th level. We may choose classes from the top downward, ignoring classes already covered above (any unused allowance can be padded if the original statement calls for repetitions or exactly t_s, and there are at least t_s available classes at that level overall). Whenever the current quota suffices to cover all remaining classes at its level, the whole group is covered. This happens precisely when capacity first reaches K: if it has not yet done so, the number of unselected classes at level s is m_s=P_s(1−sum_{j≤s}t_j/P_j); this follows by counting children of unselected classes and using the current quota disjointly. This proves the full-capacity case and positivity in the other case.

For a target interval [0,r−1] with r<K, at each level choose the classes containing the largest numbers of still uncovered target residues. This greedy choice does not reduce feasibility. To see it, fix all earlier choices, and take a feasible system whose current choices differ from the greedy ones. If an unchosen class A has at least as many target residues as a chosen class C, exchange their roles. Their future residue trees are canonically the tree of quotient coordinates modulo K/P_s. Within either class the target quotient coordinates form an interval; the shorter interval can be translated to a subinterval of the longer. Translation respects every finer residue partition. Copy the deeper choices that covered the larger interval in A to C by the inverse of that translation. They cover all of C, of the same or smaller size, using no more quota at any future level, while A is now covered by the current level. The deeper choices originally in C can be discarded. Repeating aligns every choice with largest occupancies, with arbitrary ties. Coverage above or outside those subtrees is unchanged.

At level s, after higher choices have been removed, the occupancy of any remaining class equals its occupancy in the original interval. It is either floor(r/P_s) or one larger. Let H_s be the number of larger occupancies after level s is processed, and write r=sum d_s P_(s−1). A smaller parent at level s−1 has d_s larger children, a larger parent has d_s+1; this follows by division by b_s (and includes d_s=b_s−1). Therefore, putting H_0=0,

    H_s=max(0, d_s m_(s−1)+H_(s−1)−t_s).

At the leaf level floor(r/K)=0, so H_a=0 is exactly coverage. Repeated substitution yields the equivalent suffix inequalities

    sum_{j=s}^a d_j m_(j−1) ≤ sum_{j=s}^a t_j   for s=1,...,a.

The mixed-radix value is ordered lexicographically by digits from high to low. Under previously fixed higher digits the current inequality gives exactly the budget rule in the theorem. Picking its largest permitted digit never obstructs feasibility: one can always set all lower digits to zero because their quotas are nonnegative. Descending greedy digits therefore maximize the value.

## Sharp extremal placement of a fixed total allowance

If quotas satisfy 0≤t_s<b_s and their total is T, moving one token from a finer level to a coarser level with spare capacity cannot shorten R. Replace the removed class by its containing class at the coarser level. If it is already chosen, spend the new allowance on any spare class. Thus the largest R at fixed T is attained by filling quotas b_s−1 from coarsest to finest, and the smallest by filling them from finest to coarsest. The value in the largest case is particularly simple: if the first q levels are filled and u tokens remain at level q+1, it is (u+1)P_q−1. If all quotas are filled it is K−1. Indeed after the first q levels there is one uncovered class modulo P_q, with its hits spaced P_q apart; the next u choices cover at most u consecutive hits but can cover exactly that many. Translation can align the run to omit the next uncovered hit at both ends.

## Application: shortest prescribed-difference rhythmic packings

In [Grochowski–Grytczuk–Przybyło](https://arxiv.org/html/2612.27446v1), let k=p^a and set b_s=p. For 1≤s<a let c_s=floor(n/p^s)−floor(n/p^(s+1)), and let c_a=floor(n/p^a). Take t_s to be the least nonnegative residue of −c_s modulo p. Equation (6.1), Theorem 1.7(iv) and §7 identify h_k(n)=k sum_s t_s−R. The displayed digit rule now evaluates it in O(log_p k) arithmetic steps, once the digits of n are available. In particular μ_k(n)≥kn+h_k(n) for every n and equality holds for sufficiently large n by their Theorem 1.7(i). No new threshold in n is claimed here.

For illustration k=243,n=777 has quotas (1,2,2,0,0), R=7 and h_k(n)=1208. This specifies the universal lower bound at n=777, not a claim that this concrete n already lies beyond the asymptotic threshold. For k=2^a, t_s=1 for all s gives R=k−1 and the largest possible gap k(a−1)+1; more generally the largest prime-power gap is k(a(p−1)−1)+1. Every quota vector occurs: solve equation (6.1) backwards for the a base-p digits at positions 1 through a (position 0 is free). For any other quota vector T≤a(p−1)−1 and h≤kT, proving the maximum.

The mixed-radix theorem is for a **divisibility chain**. It does not evaluate h_k for every composite k: admissible divisors in the paper's general lattice need not lie on a chain. Nor is the exchange argument valid for arbitrary noninterval target sets. For example modulo 12 with successive moduli 2,4,12, quotas (1,1,0) and target {0,4,8,1,3}, choosing the larger even class first leaves 1 and 3 in different finer classes; choosing the odd class and then 0 mod 4 covers the set.
