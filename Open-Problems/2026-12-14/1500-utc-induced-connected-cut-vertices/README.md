# Straightening arbitrary trees of two-cut blocks

For a finite simple connected graph let N(G) be the number of nonempty connected induced vertex sets. At a fixed order n and number c of cut vertices, [Alghafri–Dossou-Olory, Conjecture 1](https://arxiv.org/html/2612.00029v1) predicts that the minimizers are exactly the least-count chains Ch(a,c,b). Their paper proves c≤4 and c≥n−4, and verifies all n≤12. We prove the conjecture within the following infinite subclass, with no bound on n or c:

**Theorem.** For c≥2, among connected graphs where every block has at most two cut vertices, the minima and minimizers are exactly the best endpoint-gadget chains. In particular any global minimizer not predicted by Conjecture 1 must contain a block with at least three cut vertices.

We use the original paper for the gluing identity, flower normalization (Lemma 17 with Lemma 18), and antipodal replacement (Lemma 19). The new steps below eliminate arbitrary branching and arbitrary bead positions, rather than only the short surroundings in their §6. The conjecture for blocks with three or more cut vertices is not proved here. Conjecture 51, a different block inequality, [has a separate public solution](https://www.trureturing.org/research/alghafri-dossou-olory-2026-conjecture-51/); we do not claim it.

## Definitions and normalization

For a rooted graph H write h(H) for connected sets containing the root and s(H) for those avoiding it. Gluing two rooted graphs gives N=s(H)+s(W)+h(H)h(W). Let X_a=a(a−1)/2 and δ_a be 1 for a=3, 0 otherwise. A gadget E_a has a vertices, with E_1 trivial, E_2 a rooted edge, E_3 two rooted leaves, and E_a a rooted cycle for a≥4. Then h(E_a)=1+X_a and s(E_a)=X_a−δ_a. A flower is the leaf blocks at a cut vertex, and the core is the union of blocks with at least two cut vertices.

For c≥3 the hypothesis implies at least two inner blocks, so Lemma 18 gives flower weights at least 4. We may strictly improve any non-normalized flower or two-cut block by Lemmas 17 and 19. Thus flowers are E_a, and each inner block is an edge or a cycle with its two ports antipodal. Replacing the core block nodes by edges gives a tree T on the c cut vertices. Every leaf of T has a nonempty flower. The c=2 case is already established in the source; the same surgeries below apply to its normalized shape if needed.

A normalized block has two-port counts p=number containing one specified port but not the other, q=number containing both, and q−1 sets containing neither. For order k=t+2, the source's formula (2) gives p,q≥1,
```text
p+q−2 = X_t+2t,     q−1 = floor((t+1)^2/4) ≥ t .
```
For a bridge (p,q)=(1,1).

## 1. Straightening any branching cut tree

If v has degree ≥3 in T, detach one incident branch K, retaining the attachment vertex as the root of K. Let H be the remainder, so v still has ≥2 branches in the remaining core tree. The gluing count gives the difference between reattaching K at v and at a different vertex x of H:
```text
(h(K)−1) (N(H)_v−N(H)_x).
```
Here N(H)_x denotes the count through x.

For adjacent cut vertices u,w in the tree of H, remove their intervening block's edges and its inner vertices and let U,W be the two rooted sides (including the ports). Counting sets through u and through w gives, respectively, h(U)(p+q h(W)) and h(W)(p+q h(U)). The difference is p(h(U)−h(W)). Also, a block and far side with count h(W) contribute p+q h(W)≥1+h(W) at the near port.

Start at v and go to a neighbor w whose far-side h(W) is least. The other branch at v supplies h(U)≥1+h(W), so the count decreases strictly. Continue without backtracking to any leaf in that chosen branch. At each step the far-side count at the next vertex is strictly smaller than the preceding far-side count (the previous rooted side includes the whole next block and side), while the count on the side toward v is strictly larger than the preceding far-side count (it includes the block and the preceding U). The difference formula therefore gives strict decrease all the way to a leaf x of the core. Reattach K there. The old v remains a cut vertex (at least two surviving core edges); x stays a cut vertex (its flower is nonempty), and every other cut status is unchanged. The total (degree−2)_+ over T strictly decreases, since v loses one incident edge and x changes from degree 1 to 2. Hence this process terminates at a path, with strict decrease in N for every reattachment.

The same step gives a necessary condition in any global minimizer: if a cut vertex has at least three incident inner-block branches, multi-cut blocks (at least three cut vertices) cannot all lie in just one incident branch. Otherwise detach that branch, straighten inside the remaining normalized two-cut core, and reattach as above. In particular, if there is exactly one multi-cut block, all cut vertices in a global minimizer lie in at most two inner blocks. This observation does not remove the remaining multi-cut block.

## 2. Removing a bead arbitrarily far from the end

In the path core choose the smaller endpoint gadget, of size a, with other end size b≥a. Starting from a, take the first obstruction: a cyclic block or a nontrivial internal flower. The preceding core edges are bridges without internal flowers. Suppose its left prefix has L bridges. Its rooted values at the far end of those bridges are H=1+X_a+L and S=s(E_a)+L h(E_a)+L(L−1)/2, by direct interval counting along the bridge path.

If the obstruction is an antipodal cycle of order t+2, set D=X_(a+t)−X_a=X_t+at. Replace the cycle by the bridge and enlarge the endpoint from a to a+t. At the right port of the bead the old and new h values are p+qH and 1+H+D; the old s is S+(q−1)+pH and the new s is S+H+(L+2)D+δ_a−δ_(a+t). Let R be the rest's rooted count at that right port. It is at least 1+X_b by adjoining a fixed path from the port to b to every connected rooted subset of E_b.

The change old minus new is affine in L with slope
```text
(p−1)+R(q−1)−D = (R−1)(q−1)−(a−2)t ≥ (R+1−a)t > 0.
```
Its constant term is positive: when R≥3 this is exactly the source's Lemma 20 (the cycle next to the endpoint). If R=2, the inequality R≥1+X_b forces a=b=2; direct substitution gives (R−1)(q−1)+δ_(a+t)>0. Thus the move strictly decreases the count for arbitrary L, including when the other side still has beads or flowers. It preserves n and all cut statuses.

## 3. Removing an internal flower after any bridge prefix

Now the obstruction is E_(t+1) at an internal vertex, t≥1, with L≥1 earlier bridges. Move its t non-root vertices to the endpoint gadget and keep the internal vertex as a cut vertex. Put J=X_(t+1)=X_t+t, D=X_t+at. The unchanged right side has h=R≥2+X_b, since it includes a path of positive length from the root to b and the endpoint gadget. By the same rooted gluing rule the strict-improvement difference is
```text
D_L = J−δ_(t+1) + RJH − (L+1+R)D − δ_a + δ_(a+t)
    = [R X_a + L(R−1)]X_t
      + [R X_a − (a−1)(1+R) + L(R−a)]t
      − δ_(t+1) − δ_a + δ_(a+t).
```
Since R≥2+X_b≥2+X_a≥a, the coefficient of t is at least R(X_a−a+2)−(2a−1). For a≥4 this is at least one (X_a+2≥2a−1 and X_a−a+2≥2), sufficient even when t=2 and δ_(t+1)=1. For a=3 it is at least five, exceeding both possible negative deltas. For a=2 the coefficient is nonnegative, the coefficient of X_t is at least five, and the only case X_t=0 is t=1, with positive δ_(a+t)=1 and no negative delta. Thus D_L>0 in all cases. Vertex counts and cut status are again invariant.

## Conclusion

Repeat from the endpoint that is now smaller. Every operation removes one bead or one internal flower, without adding any such obstruction. It ends in an original-paper chain Ch(a,c,b). Unless the normalized graph already was a chain, every trajectory strictly decreases N; normalization itself is strict if it changes the graph. The original paper supplies the optimal choice of pairs a,b, including ties. No general reduction from a multiply marked block to two-port blocks has been shown.

See [state of the art](STATE-OF-THE-ART.md), [obligation ledger](hypotheses.md), and [standalone exact replay](verification/replay.js). The replay checks 1,329,240 bead inequalities, 841,852 bundle inequalities, and 2,041 individual surgeries with literal connected-set counts and cut counts. The inequalities above prove the result without extrapolation from those controls.
