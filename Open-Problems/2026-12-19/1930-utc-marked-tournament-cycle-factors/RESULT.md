# Saving four units of connectivity in the prescribed tournament cycle-factor theorem

Let f(k,s) be Cheng–Wang's parameter: in sufficiently large finite tournaments prescribe k cycle lengths, each at least 3 and summing to the order, as well as a distinct vertex on each of s specified cycles. The following holds for all k≥2, 1≤s≤k:
$
f(k,s)\le k+10s-4.
$
For s=1 this changes k+10 to k+6. There is a larger saving when the specified vertices have sufficient semidegree: strong (k+6s)-connectivity suffices if each specified vertex has both an in- and an out-neighbourhood of size at least n/3. An order-sensitive refinement below needs no semidegree hypothesis on the first marked vertex. If all s prescribed cycles have length three, strong (k+2s)-connectivity suffices without the semidegree assumption. None of these claims settles Conjecture 4.1 (k+s), and none changes the lower bound k+floor(s/2).

Throughout, a vertex is mixed on a set if it has an in-neighbour and an out-neighbour in it; semidegree is the smaller of the two degrees. Use [Cheng–Wang v1](https://arxiv.org/html/2612.27675v1), especially Proposition 2.5 (minimal separator deletion criterion), Lemmas 2.10–2.12 and 3.12, Camion's and Moon's tournament theorems (their Proposition 2.2), and their resolved unmarked Theorem 1.3. Constants may depend on fixed k,s; first choose a sufficiently small eta, then fixed reservoir size m=m(eta), then sufficiently large n.

## 1. One-phase rooted core

Let R be a strongly r-connected tournament of sufficiently large order, r≥7, and let x∈R be the last uncovered specified vertex. By Lemma 2.11 choose W of size at most m such that fewer than eta|R| vertices outside it are not mixed on W, and every minimal separator leaves at least r−1 vertices outside W. Take a Hamilton path on W∪{x} (Rédei), and close it with a shortest path P from its last vertex to its first vertex in R. The union L induces a strongly connected tournament because the closed directed walk visits every vertex of L. The separator loss is at most 1 for W in the sense of the retained lower bound r−1, at most 4 for P by Lemma 2.12(iii), and at most one for x. Thus every subset of L can be deleted while preserving strong (r−6)-connectivity, provided the remainder has the required order. Since |L|≤m+1+|R|/r+2, the remainder indeed has more than |R|/2 vertices for sufficiently large n. If |L|≥ell, Moon's vertex-pancyclicity yields an induced strongly connected subset of size ell containing x (take the vertices of the cycle). Otherwise take all of L; fewer than eta n vertices of the eventual residual tournament can be unmixed on it, because W is included and the residual set can only shrink. We deliberately do not require a two-vertex deficit: the final filling argument handles deficits 1 and 2 as well.

## 2. General theorem (including the anchor-retention check)

Start with connectivity r0=k+10s−4. Use exactly the first s−1 invocations of Cheng–Wang's Lemma 3.12 as in their Step 1, each on the current tournament G and its remaining marked set X. A finished set costs at most 7 connectivity units and an unfinished seed at most 5. Their top-semidegree set, of size M=2^k(11k+2), ensures every chosen anchor w_i has initial current semidegree at least d_i≥|G_i|/5, and at most k+M vertices of G_i have semidegree greater than d_i. When h=|X|≥2, even allowing 7 for each preceding removal, r≥k+3s+7h−4, so Lemma 3.12 applies and the path host G−(X−{v_i}) has connectivity at least 7. These removals each cost less than half the current order by Lemma 2.12(i).

Write t for the number of these s−1 that are unfinished. The last marked vertex sees a tournament of connectivity at least
$
k+10s-4-7(s-1)+2t=k+3s+3+2t\ge k+5t+6.
$
Apply §1 directly. The resulting residual tournament is strongly (k+5t)-connected, whether the last mark was fully placed or only given its already mixed core. Enlarge the t earlier unfinished seeds using exactly Cheng–Wang Step 2, in their order of construction. These augmentations, costing five each, do not include the new last core; it is already mixed on all but eta n vertices.

Here is why the extra final-seed construction does not break their anchor calculation. Fix an earlier unfinished seed i with p earlier unfinished seeds and initial host G_i, and use d_i above. At the end of Step 1 but before §1 the connectivity is at least k+5(p+1)+6. At an old seed stage with h≥2 remaining marks, its shortest-path host therefore has connectivity at least k+5(p+1)+6+4(h−1)≥k+4(h+p). The indices h+p are distinct, at least p+2 and at most s, because at least p stages preceded seed i. The new last-mark stage has index p+1 and its path host also has connectivity at least k+4(p+1). The p earlier enlargements have the same accounting as in the source: order their remaining-seed counts increasingly as t_1,…,t_p; t_j≥j, and the shortest path within the current residual host has connectivity parameter at least k+4t_j. The total number of vertices removed after G_i and before using w_i is at most
$
2d_i\sum_{j=1}^s (k+4j)^{-1}+O_{k,\eta}(1)
\le(\log 5)d_i/2+O_{k,\eta}(1)<d_i.
$
To see this directly, each stage deletes at most one shortest path and a bounded number of other vertices; Lemma 2.12(ii) bounds that path by (2d_i+k+M)/(k+4j)+6 with reference tournament G_i. In the source Step 2, if w is an endpoint, remove it from the path first; the remaining path is shortest in the current residual host. The last-mark stage deletes at most W, x, and one shortest path. All order bounds remain linear in n after at most 2s deletions of less than half. Thus every earlier anchor is still mixed when needed, justifying the stated uses of Step 2.

Finish by the source Step 3 argument, spelled out here to account for the new core. The residual host is still k-connected, each unfinished core has all but eta n outside vertices mixed, and every filled core has exact required size. If some deficits are at most eta n, use Lemma 2.10 on their mixed sets to find a common removable reservoir, leaving at least k−1 vertices of every minimal separator. Greedily use disjoint lists of the required sizes within it; for sufficiently small eta the available linear quota exceeds the total demand (choose the Lemma 2.10 quota for family density 1/2 independently of eta). At least one cycle slot has now been finished if a reservoir was used, so k−1 connectivity suffices. If none was needed, retain k-connectivity. Apply Theorem 1.3 to the remaining target lengths: the unmarked lengths and the remaining deficits >eta n≥3. Every residual deficit cycle contains a mixed vertex on its corresponding core, so their union is strongly connected and Camion gives the desired cycle. This proves the claimed all-parameter strict upper improvement; it is not the conjectured bound.

## 3. Larger improvement when the marked vertices have degree reserves

Set r0=k+6s and delete all s marks temporarily, keeping a strongly (k+5s)-connected host H. At the stage with j marks left use the threshold r_j=k+5j. If x is mixed on H, take W from H alone with the same separator guarantee. Use a Hamilton path on W∪{x}; close it by a shortest path wholly inside H when both endpoints are in H, and otherwise by a shortest path in H+x. H+x is strongly connected since x is mixed. In the latter case the only occurrence of x on the closing path is its endpoint, so removing x from the path leaves an actual shortest path in H (possibly trivial). Consequently deleting the vertices of the constructed core **from H** costs at most 1+4=5, and takes at most |H|/r_j + m+2 vertices. If truncated to a prescribed cycle through x, it costs no more; otherwise retain the core with its mixing property. All future marks remain outside the host.

Before step i (i=1,…,s) the host retains at least
$
n\prod_{j=s-i+2}^{s}(1-1/(k+5j))-O_{k,\eta}(1)
$
vertices, with an empty product of one. Therefore the scheme works whenever the marks can be ordered so that, for each i≥2, the initial semidegree of mark i is at least delta_i n for a fixed delta_i strictly greater than one minus that product. For the first mark no extra hypothesis is needed: deletion of the other marks removes at most s−1 of its neighbours in either direction, initially at least r0. For a common convenient criterion, by concavity (1−1/(k+5j))≥((k+5j−5)/(k+5j))^(1/5), and the telescoping product is at least (k/(k+5s))^(1/5)≥6^(-1/5)>2/3 (equivalently 243>192). Hence semidegree at least n/3 at each mark suffices. Apply the same final filling argument. This is a sufficient condition, not a necessity statement about marks of lower degree.

## 4. Short prescribed lengths

Any q prescribed cycle lengths bounded by 10 may first be removed at their exact sizes by Moon's theorem: exclude the other unplaced marks at each step and pick a cycle of the requested size through the selected mark. Then apply §2 to the remaining problem if s−q≥1, or Theorem 1.3 if s=q. A sufficient connectivity is
$
  \sum_{i\,\mathrm{removed}}\ell_i +
  \begin{cases}
  k-q+10(s-q)-4 & q<s,\\
  k-q & q=s .
  \end{cases}
$
Indeed, if k−q≥1, before the next removal the remaining connectivity, net of temporarily excluded marks, is at least one: there is at least one as-yet-unspent length ≥3, and each other unplaced mark costs at most one while the remaining final threshold covers s−q. If q=s=k, all lengths are bounded by 10 and such instances do not occur at sufficiently large order for fixed k. This yields k+2s when all prescribed cycles are triangles. It also gives transparent instance-specific savings, not a new lower bound.

## Verification

The standalone replay independently uses exhaustive induced reachability, shortest paths, and rooted cycle subset DP on 1,344 tournaments, 761 strong. It checks 59,490 literal one-phase cores, 41,485 anchored bridges and 343,245 separator intersections. An exact integer product test covers 8,255 (k,s) pairs; an exhaustive finish/unfinished ledger covers 16,379 histories and 540,672 anchor summands; a separate check covers 12,298 short-trimming budgets. These are replay checks of the proof mechanisms, not finite evidence substituted for the all-order proof. The result relies on the cited lemmas and unmarked theorem; there is no formalization or claim that Conjecture 4.1 is resolved.
