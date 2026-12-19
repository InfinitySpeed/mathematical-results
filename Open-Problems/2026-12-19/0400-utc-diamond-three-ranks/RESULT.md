# Optimality of the one-field rank-only construction

## Theorem

Use three consecutive middle levels k-1,k,k+1. Label ground elements independently and uniformly by vectors in a single finite field vector space. On each level, choose an arbitrary set of allowed ranks; the masks may depend on n, field and ambient dimension. Require that the rule be diamond-free **for every labeling**. Then the largest asymptotic expected density, divided by binomial(n,k), is exactly Tompkins's 2+(29/135)Δ₄, even if the field and the ambient dimension may vary with n. Here Δq=∏_{i≥1}(1−q^{-i}). This is an upper bound on the expected density in this model, NOT on especially selected labelings, other invariants, or three-layer families in general. No change to the public 2.147908…–2.15121 interval.

There is also an exact eight-state dynamic program to optimize the expected size at finite n for a given q and ambient dimension. Its weights are the three binomial layer sizes multiplied by the corresponding exact matrix rank probabilities. Tompkins's original theorem supplies attainment of the asymptotic bound, and his Remark 5 already compares fields for his particular masks. The new upper bound below allows arbitrary (nonmonotone) masks and shifts of the ambient dimension.

## Proof

Write ambient dimension m and a=k−m. Put d=m−rank, the rank deficiency of the bottom set. At a square, the two extra vectors project to the quotient by its span. The possible rank-increment triples (first, second, union) are exactly (0,0,0), (1,0,1), (0,1,1), (1,1,1), (1,1,2), as long as the union increment is at most d and the bottom rank is feasible. Indeed, use two zeros, one zero, two equal nonzero vectors, or two independent vectors in the quotient. Labels may coincide even if ground elements do not. Any bottom span of feasible rank is realized by a basis with extra zero labels.

Write b_d, m_d, t_d for mask bits at deficiency d on the three layers (an impossible rank has bit zero). The exact obstructions are

- b_d m_d t_d=1;
- b_d m_(d−1) t_(d−1)=1 for d≥1;
- b_d m_(d−1) t_(d−2)=1 for d≥2.

The mixed increments give nothing additional because the second obstruction already covers them. These constraints prove the finite algorithm: enumerate the current m_d,t_d, pick b_d iff feasible and permitted, and remember m_(d−1),t_(d−1),t_(d−2) as three bits. Each transition adds the exact weight of the included types. Iterating all deficiencies d=0,...,m gives the finite optimum.

For the asymptotic argument set D_j=∏_{i=1}^j(1−q^{-i}), D_0=1. The limiting weights of b_d,m_d,t_d are respectively B_d=p_(a−1)(d), M_d=p_a(d), T_d=p_(a+1)(d), where
p_s(d)=Δq q^{-d(d+s)}/(D_d D_(d+s))
if d,d+s≥0, and zero otherwise. This follows by the matrix-rank count in Tompkins Proposition 3. Each layer has total weight one. For fixed q,a the finite probabilities converge in total variation: the finite matrix-rank formula has a uniform summable bound Δq^{-2} q^{-d(d+s)} and each fixed term converges. Thus the limit argument also bounds masks varying with n, including any decision among arbitrarily rare deficiencies. Extending finite masks by zero above m retains feasibility of the infinite local constraints.

We may take a≥0. For a<0 use the map on types reversing the layers and sending d to d+s when s=a−1,a,a+1 is the old layer offset. The new layer offset is −s, and p_s(d)=p_(-s)(d+s). On a square the increment triple (i,j,u) becomes (1+i−u,1+j−u,2−u), up to exchange of the two middle vertices. This permutes the five admissible patterns. The new bottom deficiency d−u+a+1 is at least 2−u because the old bottom is feasible (d+a≥1), so all mapped quotient conditions hold. The inverse works by the same argument. The rank masks and objective are carried bijectively in the limiting model.

### Centered a=0

Start from retaining all middle and top types, of total weight 2. Every retained bottom bit at d≥2 forces at least one omission from m_(d−1),t_(d−1). Distinct such d use distinct pairs. Moreover B_d=T_(d−1)≤M_(d−1); therefore all these bottom weights can be charged against the losses. Only B_1 can give a gain.

If b_1=0 the gain is nonpositive. Otherwise:
- If m_0=1, t_0=0. The independent loss T_0=B_1 prevents a net gain.
- If m_0=0 and m_1=1, t_1=0. If t_0=1, b_2=0, so M_0 and T_1 are uncharged losses. If t_0=0, charge b_2, if used, to T_0≥B_2=T_1, still leaving those losses.
- If m_0=m_1=0, the loss from the first two middle types, after paying for b_2, is at least M_0+M_1−T_1. For q≥3, M_1/T_1=q−1/q≥2, so the loss is at least M_0+T_1 as in the previous case. For q=2 the gain is at most Δ₂/3≤(1/2)(3/4)(7/8)/3<0.110.

Thus for q≥3 the exact centered value is max(2,2+B_1−M_0−T_1), attained by two complete layers or by Tompkins's masks. The second expression is the coefficient in his Remark 5. For q≥8 its gain is at most Δq/(q−1)≤1/7. The cases q=3,5,7 have strictly smaller coefficient than q=4; the attached integer comparisons certify these inequalities.

### Shifted a≥1

For every d≥1 the ratio B_d/M_(d−1) is q^{−(d+a−1)}/(1−q^{−d})≤1, and B_d/T_(d−1) is q^{−a}(1−q^{−(d+a)})/(1−q^{−d})≤1. Consequently all retained bottom types d≥2 can again be charged separately against missing middle/top pairs. If b_0=0, charge b_1 too, giving ≤2. If b_0=1, at least one of m_0,t_0 is missing, costing at least M_0. Regardless of b_1, the gain is at most
B_0+B_1−M_0 = M_0 q^{-a}/(q−1).
For q≥4 this is ≤1/12. For q=3 it is ≤Δ₃/4<0.147 (use Δ₃≤D₁₂), and for q=2,a≥3 it is ≤1/8.

For q=2 and a=1,2, use the displayed exact eight-state recurrence for d=0,1,2,3 with weights rounded **up** to multiples of 10^{-18} after replacing Δ₂ by D₁₂. Add the entire three-layer tail for d≥4. Since D_j≥Δ₂≥1/4 (use the product bound ∏_{i≥2}(1−2^{-i})≥1−∑_{i≥2}2^{-i}), the tail is at most 48·2^{-16}/(1−2^{-9}). The resulting rational upper bounds are less than 2.070 and 2.077 respectively, both below the centered F₄ coefficient. The verifier performs all comparisons with integers and independently checks the recurrence against full mask enumeration on 60 weighted models.

### Varying q and m

Any subsequence of choices with bounded q and |a| has a further subsequence where both are fixed. If q→∞ or |a|→∞, the finite probabilities of not having full possible rank on any layer tend uniformly to zero: for a matrix with offset s, the probability of deficiency from full possible rank is at most q^{−|s|}/(q−1) by the independent-vector product and transposition. The three full-possible-rank types cannot all be selected, since a single square can realize them simultaneously (use a basis until the ambient rank is full, and choose the two added labels to be independent modulo the bottom when possible; if exactly one dimension remains, use the same nonzero quotient label twice). Their layer weights are at most one each. Hence in this regime the normalized expectation is at most 2+o(1), concluding the proof.

## Independent controls and limitations

Literal rank computations over small prime fields covered 105,640 labeled squares and agreed with the 150 distinct per-case feasible tuples. A full bit-mask enumeration agreed with the weighted recurrence on 60 independent finite weighted instances. The binary shifted bounds and comparisons with q=3,5,7 were then checked by exact integer arithmetic. Run `node verification/check.js`. Computational checks complement, rather than replace, the proof. Neither correlated labels nor selecting or optimizing a particular labeling are covered by the expected-density bound. The next meaningful route would need to break at least one of these restrictions or improve the independent flag-algebra upper bound.
