# A constant-size exact search for the Wiener maximum of diameter-five trees

Let n≥6, N=n−2, and s=√(n−1). Write B(m,q)=q a²+(2a+1)r where a=⌊m/q⌋ and r=m−qa. The points below give the exact maximum and every extremizing tree.

1. For n≥17 take positive integers q,p within four of N/(2s); for 6≤n≤16 take 1≤q,p≤N. Discard pairs with q+1>N−p−1.
2. Let x=(N−1)q(p+2)/[2(qp+p+q)]. Clip ⌊x⌋ to the integer interval [q+1,N−p−1], obtaining c. Try m in that interval with c−2≤m≤c+3.
3. Return the largest value of
   W=(2n−1)N+(m+1)(N−m+1)−(n−1)(q+p)−B(m,q)−B(N−m,p).
   Every maximizing triple produces one extremizer up to isomorphism: on the first end of a central edge take q branches whose order is ⌊m/q⌋ or ⌈m/q⌉ with total m; on the second take p balanced branches with total N−m. Each branch is a star attached by its center, with order one allowed. Interchanging the ends is immaterial.

There are at most 9×9×6=486 candidates for n≥17. All calculations can use integers: q-selection uses a single integer square root of ⌊N²/[4(n−1)]⌋ and a comparison after squaring, m-selection uses an integer quotient. This is a fixed number of big-integer arithmetic operations and one integer square root, not constant bit time.

## Proof
The unique middle edge of a diameter-five tree has both sides of rooted height exactly two. Each side branches into stars indexed by the root neighbors, and at least one branch on each side has order at least two. The edge-cut identity W=∑_e a_e(n−a_e) counts every path once per edge. A star branch of order u contributes u(n−u)+(u−1)(n−1); the central edge contributes (m+1)(N−m+1). For fixed totals and branch counts, any two branch orders differing by at least two can be brought one step closer, strictly decreasing the sum of squares. This leaves both sides of height two because the total exceeds the branch count. This gives exactly the formula above, including the equality condition.

Put M=(2n−1)N+n²/4−2sN. The cost M−W equals
  (m−N/2)² + ∑_branches (u−s)².
For a comparison tree, choose m and N−m differing by at most one; on each side t choose q₀ nearest to t/s and balance the branch orders. When s≥4, q₀ is feasible and s/4≤q₀≤5s/8 since t lies between (s²−2)/2 and s²/2. Then
  ∑ (u−s)² = (t−q₀s)²/q₀ + ∑ (u−t/q₀)² ≤ s+5s/32.
The second term is at most q₀/4, using the two adjacent rounded sizes. Including the center term, the comparison cost is below 3s. Hence for any optimum |m−N/2|≤√(3s) and each side of total t and q branches satisfies (t−qs)²/q≤3s. Since t≤s², a q>2s would give cost greater than s³/2>3s. Thus q≤2s and |q−t/s|≤√6; also |t/s−N/(2s)|≤√(3/s). Their sum is less than four, as needed.

For fixed q,p the forward difference in W when replacing m by m+1 is
  N−2m−1−2⌊m/q⌋+2⌊(N−m−1)/p⌋.
It is strictly decreasing. Replacing the floors by their arguments gives a line of slope −2(1+1/q+1/p) and zero at x above; the error has absolute value less than two. So a maximizing integer lies among the indicated nearby candidates after clipping to the feasible interval; this also retains both endpoints of any plateau. Thus the formula yields the full labeled-by-parameters set of extremizers. Balanced split is not always possible at the maximum: at n=12 only splits 5+7 and 7+5 (including the central vertices) attain 198.

## Sharpening the public expansion
The preceding cost is nonnegative and at most 3√(n−1) for n≥17, so
  W_max(n)=9n²/4−2n^(3/2)−5n+O(√n).
In the natural normalization M the residual error really oscillates on the √n scale. For n=k²+1 with k≥3, put R=M−W_max. If k is even, m is a half-integer away from N/2, and N is not divisible by k: every cost is at least 1/4+1. Split into k/2 branches per side, all size k except one size k−1, giving R=5/4.

If k is odd, m₀=N/2 is integer and m₀ mod k=(k−1)/2. Each side's branch cost is at least dist(t,kℤ), since (u−k)²≥|u−k|. At δ=m−m₀=0 the two distances total k−1. At |δ|=1 they total k−2, and the central cost adds one. For |δ|≥2, use the lower bound k−1−2|δ| on the two distances; adding δ² gives at least k−1. Equality at δ=0 follows by taking (k−1)/2 branches of size k+1 on each end. Therefore R=k−1. Since R/√(n−1) tends to zero on even k and one on odd k, no universal constant times √(n−1) can approximate R to o(√n).

## General exact check by bounded-height recurrence
For fixed ambient n, score each child edge of a rooted tree with t descendants by t(n−t). Keep best exact-height h and height less than h scores for every rooted order. For h=0 only a single root is possible at exact height zero, and height less than zero is impossible. At level h, partition the non-root vertices into child subtree orders, adding their best scores for height h−1 or height less than h−1 plus their edge scores. A knapsack counter 0,1,≥2 tracks exact-height children. Zero gives height less than h; at least one gives exact height h. At diameter 2h, require ≥2 children reaching height h−1; at diameter 2h+1 join two exact-height-h rooted sides and add the central edge score. This gives an elementary O(d n²) arithmetic dynamic program, included as an independent control, not a claim of novelty or a closed-form structural answer for all diameters.

Prior art and scope: Mukwembi–Vetrík Theorem 3.3 supplies the known two-term expansion with O(n) remainder and the central-edge branch balancing framework; Pandey–Ravi §3 describes this diameter as only partially determined. The comparison here is the bounded-size formula and smaller error with a linear term, not priority for the known framework or an unrestricted graph theorem.