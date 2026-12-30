# Sharp asymptotic exponential growth of RV-network display sets

## Theorem

Let M_RV(n,r) be the maximum number of distinct rooted binary labelled phylogenetic trees displayed by a simple binary reticulation-visible network with n leaves and r reticulations, as in Pons Viver arXiv:2612.00047v2. Let M(n)=max_r M_RV(n,r), over admissible r. For every n>=2,

44^floor((n-2)/4) <= M(n) <= 44^((n-1)/4).

More precisely, M_RV(4t+2,6t)>=44^t for every t>=0. Hence lim_{n->infty} M(n)^(1/n)=44^(1/4)=2.5755095769..., exactly. The prior uniform upper base 18^(1/3)=2.6207413942... in Lemma 6.1 of Pons Viver is replaced by the optimal one. The unresolved central region for each fixed pair (n,r) is not claimed solved.

## A. Starting component framework

Use the normalized semibinary tree-child skeleton and local replacements of Pons Viver, Section 2, Lemma 2.1. Put m=n-1, kappa = number of external reticulations. A component v has a_v external ports and b_v>=1 ordinary ports, a_v+b_v>=2. Its local display-count function f_v(S) is increasing in the retained external port set S; it is at least 1, at most 2^b_v, and equals 1 if b_v+|S|<=2. External reticulations connect two distinct components. In an external switching exactly one of their two incidence bits is active, independently across external reticulations.

The displayed-tree count is at most 2^kappa times the expectation of the product of the local f_v under this coupled orientation model. Decoupling an external reticulation, i.e. replacing its complementary incidence indicators by independent fair bits, cannot decrease the expectation: for endpoint factors A0<=A1 and B0<=B1, decoupling increases their conditional expected product by (A1-A0)(B1-B0)/4. Also sum a_v=2kappa and sum(b_v-1)=m-kappa.

Write beta=(3/2)^(1/3), gamma=18^(1/3)=2 beta^2, w_v=a_v/2+b_v-1, so sum w_v=m. Under independent bits, write mu_v=E f_v. Pons Viver Lemma 6.1 proves mu_v<=beta^a_v gamma^(b_v-1).

Call a component active if (a,b) is (3,1), (4,1), or (5,1). For active type a replace its function pointwise by F_a(S)=1+1_{|S|>=2}. Its independent mean is mu_a=2-(a+1)/2^a, thus mu_3=3/2, mu_4=27/16, mu_5=29/16. This replacement can only increase the original expectation.

First decouple all external reticulations incident to nonactive components; their factors now separate completely. The remaining coupled edges form a loopless multigraph on the active vertices (maximum degree 5); unpaired incidences are independent fair bits. Edges between active vertices of type 5 may be decoupled without quantitative loss. We bound all other edges quantitatively.

## B. A quantitative decoupling lemma

For a single still-coupled edge uv joining active degrees a,b, let s be the number of OTHER still-coupled parallel edges between u,v. If s<=2, decoupling this edge increases the full expectation by at least a fraction lambda_{a,b,s} of the expectation AFTER decoupling. The following table gives valid exact fractions:

a,b | s=0 | s=1 | s=2
3,3 | 1/49 | 1/41 | 1/17
3,4 | 3/203 | 1/57 | 1/39
3,5 | 1/105 | 1/89 | 1/85
4,4 | 9/841 | 1/93 | 1/89
4,5 | 1/145 | 5/789 | 1/193

Proof of the table. Remove the chosen edge e from the list of variables and condition on all variables except those at the other a-1 and b-1 incidences of its endpoints, and the factors affected by those variables. There are s shared complementary bits, r=a-1-s nonshared bits at u and t=b-1-s at v. Fix all other bits in the graph. The product W of all factors except those at u,v is positive. W is independent of the shared bits; W is decreasing in each of the nonshared active-at-endpoint bits, and changing one such bit from 0 to 1 changes W by a factor in [1/2,1]. Indeed each coupled nonshared bit affects exactly one other active factor (which is 1 or 2), and an independent unpaired incidence affects none. These assertions remain valid when several incidences affect the same third vertex.

Set g(k)=1,3/2,2 for k=0,1,>=2, respectively. If i and j of the nonshared bits are active at u,v, and k of the s shared bits are active at u, then the numbers of other active incidences are i+k and j+s-k. Under independent replacement of e, the product of the two expected endpoint factors is g(i+k)g(j+s-k). The gain from uncoupling is 1/4 if i+k=j+s-k=1 and zero otherwise. Thus the loss fraction is the weighted sum of that indicator divided by four times the weighted sum of g(i+k)g(j+s-k). The common weights are W times uniform bit probabilities.

Average W over all permutations within each endpoint's nonshared bits. This keeps both sums and all adjacent-weight inequalities unchanged. Write q_ij for these symmetrized weights, with multiplicity binom(r,i)binom(t,j)binom(s,k).

If s=0, normalize q_11=1; this is positive. By monotonicity and the factor-2 inequalities, q_ij<=2^{1_{i=0}+1_{j=0}}. Replacing q by that upper envelope maximizes the denominator without changing the numerator. The resulting fraction is
r*t/(4*(2^(r+1)-r/2)*(2^(t+1)-t/2)).

If s=1, put u=q_01 and v=q_10. Their ratio is between 1/2 and 2, via q_00 and q_11. Monotonicity and adjacent ratios bound the maximum denominator by using q_00=2 min(u,v), q_0j=u for j>=1, q_i0=v for i>=1, and q_ij=min(u,v) for i,j>=1; these upper bounds do not change the numerator. The fraction is piecewise a ratio of positive linear functions of u/v, so its minimum over [1/2,2] occurs at 1/2,1,2. Substitution in the finite formula below gives the middle column.

If s=2, only i=j=0,k=1 contributes to the numerator. Normalize q_00=1 and maximize the denominator by setting all q_ij=1. This gives the last column.

For clarity the exact finite formula used in all three cases is
lambda = [sum_{i,j,k} binom(r,i)binom(t,j)binom(s,k)q_ij 1_{i+k=j+s-k=1}] /
[4 sum_{i,j,k} binom(r,i)binom(t,j)binom(s,k)q_ij g(i+k)g(j+s-k)].
The bound holds for every fixing of other variables, so also after averaging. This proves the lemma.

## C. Exceptional bundles and per-incidence factors

Only a,b>=4 could have s>=3. For degree 4/4 with four parallel edges, the pair is isolated in the active multigraph and its coupled expectation is exactly 44/16, compared with independent mean (27/16)^2=729/256. The ratio is 704/729. Decouple the whole bundle at once.

For degree 4/5 with four parallel edges, the degree-5 endpoint has one remaining bit y. Conditional on y=0,1 the four coupled edges have expected endpoint product respectively 44/16 and 52/16, whereas the fully decoupled products are respectively 729/256 and 837/256. The weight supplied by other vertices is nonincreasing in y (constant if y is independent), so after conditioning on other variables the tilted chance p of y=1 is <=1/2. The ratio of the two weighted means increases with p, and at p=1/2 equals 256/261. Decouple the whole bundle at once. Degree 5/5 edges require only the unquantified monotone decoupling inequality.

Use theta_3=491/500, theta_4=(704/729)^(1/4), theta_5=1. In every ordinary single-edge case, its multiplicative factor (coupled/decoupled) is <=sqrt(theta_a theta_b), by taking the smallest lambda in its table row. Specifically the row minima are 1/49,3/203,1/105,9/841,1/193 in the listed order. For the degree 4/4 four-edge bundle the ratio is exactly theta_4^4. For the 4/5 bundle the ratio 256/261 is <=theta_4^2. All these comparisons are exact by clearing positive rational powers, not rounded numerics.

Decouple all edges progressively, treating exceptional four-edge bundles in one step. All ordinary steps have at most two other still-coupled parallel edges. Every edge between active vertices thus contributes at most sqrt(theta_a theta_b), including the bundled factors. This proves a simultaneous upper bound, not just strictness for one edge.

## D. Combine resource budgets to obtain the exact upper base

Put A=44^(1/4)/gamma and sigma=193/200. For active type a and w=a/2,
(mu_a / beta^a) theta_a^w <= A^w.
For a=3 this is theta_3<=A; for a=4 it is equality because (mu_4/beta^4)^2 theta_4^4=44/gamma^4; for a=5 it reduces to a rational-power inequality. The smallest theta_a is theta_3, and sigma<=A theta_3. All comparisons can be independently checked by raising to a suitable positive integer power.

Every nonactive component satisfies the stronger local ratio mu_v/(beta^a gamma^(b-1)) <= sigma^{w}. Here are the details rather than an asymptotic estimate. If b=1,a=1 or 2, check using means 1 and 5/4. If b=1,a>=6, use mu<=2 and the expression 2 beta^(-2w), with w>=3. If b=2 and a=0,1,2,3 use the source's respective upper means 1,2,11/4,13/4. If b=3,a=0,1 use means 3,11/2. In all remaining cases use mu<=2^b, giving ratio 2 beta^(-2w) with w>=3 (since gamma=2 beta^2). The w-th root of this ratio decreases with w; at w=3 it is (8/9)^(1/3)<sigma. This covers all possible component types.

Let W=sum of w_v over nonactive vertices. If every active incidence received an edge penalty theta_a^(1/2), the preceding local estimates would give at most gamma^m A^(m-W) sigma^W, including the factor 2^kappa and using the component budgets. Actually only edges between active components are penalized. The number of active incidences lost to nonactive endpoints is at most their total external degrees, <=2W. Restoring those missing factors increases the bound by at most theta_3^(-W). Therefore
d(N) <= gamma^m A^(m-W) (sigma/theta_3)^W <= gamma^m A^m = 44^(m/4).
This completes the universal upper bound.

## E. A matching asymptotic lower family

Begin with the rooted two-leaf cherry, with leaves x,y. Suppose any simple binary RV network on n leaves has two distinct designated leaves x,y. Graft at each of x,y a one-component replacement having one ordinary port (its old leaf) and four external ports z_1,...,z_4. Each replacement has the doubly labelled template
(x,((((x,z_1),z_2),z_3),z_4))
with x replaced by y in the other component. The two x occurrences are opened into an internal reticulation immediately above x; similarly for y. For each of the four z labels, identify the two external choices as the parents of a new external reticulation whose child is the new leaf z_i. The graph remains simple, binary and acyclic. Every new reticulation dominates its designated ordinary or new external leaf, so it is visible; old reticulations retain their witness leaves. No new edge enters the old network, ensuring old-witness dominance. We add four leaves and six reticulations.

For any subset S of external ports retained at either replacement, its number of distinct local rooted trees is exactly 1 if |S|<=1, and 2 otherwise. The latter follows because the ordinary leaf is an outgroup in one choice and clustered with an external leaf in the other; restricting to any two selected external labels retains that distinction.

Deleting the four new leaves from any global output recovers the prior displayed tree, because each replacement collapses to its old ordinary leaf. For a fixed prior tree, the rooted triple on x,y,z_i distinguishes which of the two distinct old leaf branches received z_i. Once the assignment is known, restricting to each ordinary anchor and its assigned new leaves recovers its local tree. Thus ALL effective states give distinct global outputs, and the extension multiplies the number of displayed trees by exactly
sum_{k=0}^4 binom(4,k) F_4(k) F_4(4-k)=5*2+6*4+5*2=44.

Repeating t times gives n=4t+2,r=6t with exactly 44^t outputs. Any remaining zero to three leaves can be added by ordinary binary-tree grafts preserving the distinct outputs, yielding the bound for all n. The two-sided estimate proves the exact limit.

## Scope and sources

Primary reference, Pons Viver v2: https://arxiv.org/html/2612.00047v2 (Section 2, Lemma 2.1; Lemma 6.1; concluding open central region). The local template formalism, uncoupling monotonicity and budgets are credited there. The quantitative retention of couplings, exact uniform exponent and matching two-anchor graft construction are the contributions proved here. The prior-art comparison is summarized in [README.md](README.md). Independent expert review has not yet been obtained. This is an exact asymptotic result about the supremum over r, not an exact solution of M_RV(n,r) throughout the central region.
