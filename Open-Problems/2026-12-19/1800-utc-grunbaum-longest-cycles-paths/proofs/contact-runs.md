# Grünbaum's cycle and path conjectures: a doubled quadratic lower bound

Let k>=2. Write L=n-k. A candidate has no cycle (respectively path) of order >L, while deletion of every k vertices leaves a spanning cycle (respectively spanning path). In the path case assume n>=k+2, as in Jooken's nontrivial formulation. The L=2 path case is itself impossible: every pair would be adjacent, hence the graph would be complete.

**Theorem.** A cycle candidate has n>=2k²+3k+2, and a path candidate has n>=2k²+4k+2. The corresponding bounds from [Kashima–Ozeki–Zhang](https://arxiv.org/html/2602.19669v1) were k²+2k+3 and k²+2k+2. For every candidate, the maximum-degree bounds also improve to 2Δ<=n−2k²+1 in the cycle case and 2Δ<=n−2k²−k+1 in the path case. At k=2 there are stronger edge-specific and catalogue refinements below. These estimates do not settle the conjectures.

## 1. Minimum degree, exclusive neighbors and long induced paths

The cycle minimum degree is k+2 because after deleting k neighbors a retained vertex still needs two. For a path, degree at most k is impossible because it can be isolated. If it has degree k+1, delete k of its neighbors. The remaining Hamilton path must have that vertex as an endpoint; append one of the removed neighbors to extend it. Thus the path minimum degree is also k+2.

For adjacent u,v let A=N(u)\(N(v)∪{v}) and B=N(v)\(N(u)∪{u}). Each of A,B has size at least k+1. If |A|<=k, delete v and enough of A (at most k-1), filling to k deleted vertices while retaining u, so at most one neighbor of u in the remaining graph is not adjacent to v. In the cycle case one of the two cycle edges at u can then be expanded by inserting v. In the path case u cannot be an endpoint, or v could be appended directly, and the same insertion contradiction applies. Thus the common-neighbor count on any edge uv is at most min(d(u),d(v))−k−2.

For any prescribed starting vertex, a longest induced path Q from it has at least k+2 vertices. If Q has at most k+1, remove its other vertices while keeping its final vertex w, filling the removed set to size k. Choose a neighbor v of w in the remaining spanning cycle/path. If Q has just one vertex, connectivity gives an induced extension, so assume Q has length at least two vertices. Since the induced path Q could not be extended by v, v is adjacent to another vertex u of Q. Replace edge wv by the path from w to u in Q and edge uv; all interior vertices were removed. This yields a longer cycle or path. This is the induced-path argument of Kashima–Ozeki–Zhang, applied also at exactly k+1 vertices.

## 2. Contact gaps for an omitted induced path

Let P=(p_1,...,p_k) be any induced k-vertex path and C a spanning cycle/path after its deletion. List the vertices of C contacting P in order, and call their nonempty index sets S_j. Let c be the number of contacts, I=sum_j |S_j| the incidence count, and m_j=min S_j, M_j=max S_j, w_j=M_j−m_j, z_j=M_j+m_j. The total hole count is H=sum_j(w_j+1−|S_j|). For two consecutive contacts i,j, any choice a∈S_i,b∈S_j gives a detour through |a-b|+1 omitted vertices, also when a=b. The gap length in edges must be at least 2+|a-b|; otherwise replacing the short gap increases order. Hence the lower bound per gap is
  2 + max(M_i−m_j,M_j−m_i) = 2+(w_i+w_j+|z_i−z_j|)/2.

On a cycle summing gaps yields L>=c+I+H+TV/2, where TV is total cyclic variation of z. On a path, before its first contact at least max(M_1,k+1−m_1) vertices must precede it: otherwise replace that initial segment with the longest possible arm in P entering this contact. The same applies after the last contact. Including these ends and converting edge lengths to vertex counts gives
  L>=c+I+H+k+TV*/2,
where TV* is the variation along z with a value k+1 prepended and appended. These inequalities are necessary; the experiments do not assume they characterize all obstructions. More generally, if any connected set T is contained in the omitted vertices, two contacts on T require a gap at least 2+ the maximum distance in G[T] between their eligible contact vertices. Indeed a shortest path in G[T] for a maximizing pair supplies an admissible detour. The induced-path distances allow the specific run identities below.

A contact with r consecutive runs of labels has at least r-1 holes. The sum of the run counts is I−sum_{h=1}^{k-1} c_h, where c_h=|N(p_h)∩N(p_{h+1})|: one consecutive internal label pair subtracts one from the run count, and since P is induced all common neighbors are outside P. Also I=sum_h d(p_h)−2(k−1). By the edge bound for common neighbors, putting a_h=d(p_h)−k−2>=0, we get sum c_h<=sum min(a_h,a_{h+1})<=sum a_h−max a_h. For the last inequality root the index path at an index attaining max a; bound each edge minimum by the a on the endpoint farther from the root, using every nonroot exactly once. Consequently
  c+I+H >= 2I−sum c_h >= 2k²+4+sum a_h+max a_h.

## 3. Use both ends for order and one end for maximum degree

Take the interior k vertices of an induced path of order k+2. The two exterior vertices are contacts with singleton labels {1} and {k}. Their z-values are 2 and 2k. On the cycle, or on the path closed by the artificial end value k+1, total variation is at least 4k−4. Combining with the previous bound proves L>=2k²+2k+2 in the cycle case and L>=2k²+3k+2 in the path case. Add k to get the claimed order bounds.

For maximum degree use an induced path starting at a maximum-degree vertex, taking its first k vertices. The next vertex gives singleton {k}. There is a contact containing label 1 because Δ−1 neighbors of the first vertex are outside P, and its z is at most k+1. The variation contribution is at least k−1. Also sum a_h+max a_h>=2(Δ−k−2). Substitution gives the stated maximum degree bounds. The two uses of a path are distinct: a maximum-degree vertex has not been assumed to occupy an interior position.

## 4. Sharper k=2 and catalogue consequences

When k=2, for any edge uv the two contact sets can be preserved while deleting u,v (and there are exactly two omitted vertices). Put a=d(u)−1, b=d(v)−1 and c_0=|N(u)∩N(v)|, let Z be the union of contacts and label each A-only, B-only or common. A gap in the ordered contacts has length two or more, and length at least three if its endpoints support different labels (also if either is common). In the cyclic list there are at least c_0+2 mixed gaps, and in the linear list at least c_0+1: remove the common contacts, count at least two cyclic or one linear A/B transitions, then put the common contacts back, charging each as an additional mixed gap. In the linear list, each end also loses at least two vertices to avoid extending the spanning path by the adjacent omitted pair. Thus n>=2d(u)+2d(v)−c_0 for cycles and n>=2d(u)+2d(v)−c_0+2 for paths. Since c_0<=min(d(u),d(v))−4, this gives 2Δ<=n−8 or n−10 and the same analytic order bounds (16 and 18). The edge inequality sees endpoint degrees and overlap even away from the maximum-degree vertex.

Every card G-v of a cycle candidate with k=2 is hypohamiltonian, and each card vertex of degree three must be adjacent to v in G. Thus a card can have at most floor((n−8)/2) vertices of degree three. Apply this to [House of Graphs data](https://houseofgraphs.org/meta-directory/hypohamiltonian) using only census rows marked complete. For deck orders below 20 all nonempty complete lists have at least 10 degree-three vertices in every graph, exceeding the permitted maximum. The girth-five complete rows at deck orders 20–24 each have at least 12 such vertices, also exceeding the permitted maximum. For girth six, the sole order-25 deck graph has 20 of them; order 26 contains none. It follows that:
- arbitrary cycle candidates for k=2 have n>=21;
- candidates of girth at least five have n>=26;
- candidates of girth at least six have n>=28 (also compare the degree-four girth-six Moore bound 26).

The census completeness is prior and an explicit dependency of these corollaries. Two independent graph6 decoders verify the degree counts, not a new enumeration of all hypohamiltonian graphs. The smaller adjacent-pair catalogues were inspected as cross-checks, not presumed complete after order 19 without a girth restriction. Orders with incomplete relevant decks are not excluded.
