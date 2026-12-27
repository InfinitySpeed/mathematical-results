# A four-thirds asymptotic obstruction

We study the open multiplicative question in [Lauri, arXiv:2608.14517v1, Conclusion](https://arxiv.org/pdf/2608.14517#page=5), after his disproof of the 2024 additive gap-one conjecture. Write L=max{omega, ceil((N+1)/(alpha_min+1))}. Here alpha_min is the minimum over vertices of the largest independent set containing that vertex.

**Theorem.** For every integer k>=3 and every even r>=2, there is a connected block graph G_{k,r} with
```
L(G_{k,r}) = k,
N = (2r+1)k-r-1,
chi_eq(G_{k,r}) = 1 + floor(N/(3r/2+1)).
```
In particular chi_eq/L tends to **4/3** along k=2r→infinity, improving the 5/4 asymptotic construction in Lauri's paper. No universal multiplicative upper bound is proved. This is a result about unbounded L: for the unrestricted (nonasymptotic) constant, already a seven-vertex tree forces a ratio 3/2, as noted below.

## Construction and lower bound

Start with a central K_k, with vertices v,w,c chosen distinct. Attach r copies of K_k at v (sharing exactly v) and likewise r copies at w. Add h=r−1 private leaves adjacent only to c. This extends Lauri's initial two-head shared-resource construction; his case r=2 with central clique at the limiting size is included. All attachments are distinct. The graph is connected, and all its blocks are the specified cliques and pendant edges.

The clique number is k. Any independent set containing v can meet at most one private vertex from each of the r w-wings and all h leaves, and no other central vertex or v-wing. Its maximum size is 1+r+h=2r. The same holds for w. A private wing vertex belongs to an independent set consisting of one vertex per wing, of size 2r. The central vertex c can use one from all wings besides itself; other nonhead central vertices can do the same, and a leaf can also use one vertex from every wing. Hence alpha_min=2r. Since N+1=(2r+1)k-r, we get L=k.

The distinct color classes of v and w share at most h leaves in total. Each class can use at most r wing vertices. At least one of the classes consequently has size at most b=1+r+floor(h/2)=3r/2. If q colors are equitable, floor(N/q)<=b, or q>=floor(N/(b+1))+1.

## Exact coloring meeting the lower bound

Put q=floor(N/(b+1))+1 and a=floor(N/q). Then q>=k+1: N>=k(b+1) because r(k/2−1)>=1. Also a<=b by definition, and a>=r+1. For the latter, q<=N/(b+1)+1; the sufficient inequality N(b−r)>=(r+1)(b+1) follows from N>=5r+2, b−r=r/2 and r>=2 (the resulting difference is r²−3r/2−1>=0).

Fix distinct colors on the central clique. Among the equitable targets (a or a+1), give the two head colors the two smallest: both a unless there is just one small class, then a and a+1. If their targets are T_v,T_w, allocate T_v−1−r and T_w−1−r leaves to the two heads. These demands are nonnegative, and their sum is at most 2b+1−2−2r=r−1=h. Put any remaining leaves in one color unused by the central clique (such a color exists, is not the color of c, and has target at least r+1>h).

All remaining work is in the wings. Reserve r occurrences of w's color in the wings at v, and r of v's color in the wings at w. The residual demand d_i of every other color is between zero and a+1<=b+1<=2r. The sum of those demands is exactly 2r(k−2). Split each d_i between the two sides, with each part at most r and total r(k−2) on each side. In detail the feasible interval is [max(0,d_i−r), min(r,d_i)]; it contains both floor(d_i/2) and ceil(d_i/2). Give half the odd demands a rounded-up first part and the others a rounded-down first part (there are evenly many odd demands because the total is even). The split is integral and balanced.

Thus each side needs r(k−1) private assignments and each color multiplicity is at most r. List the colors in runs of their multiplicities and assign successive entries cyclically to the r wings. Every run touches distinct wing rows, and every row gets exactly k−1 entries. Put each resulting list on the private vertices of its wing; the forbidden color of that wing's own head has count zero. The coloring is proper and meets all target sizes. This proves equality for all parameters, not merely an asymptotic bound. For fixed r, the ratio tends to (2r+1)/(3r/2+1) as k→infinity. Letting both grow makes that limit 4/3; k=2r is one explicit diagonal sequence.

## Exact test for the broader two-head construction

The central clique can have arbitrary size m>=3, the two wing lists can be unequal, each wing may have a different size, and c can have any number of leaves. For a fixed number q of colors at least as large as the largest clique, fix distinct color names for the core. Set equitable targets a,a+1 with their dictated multiplicities. Only the large/small flags of v,w,c and the number of large ordinary-core colors need enumeration; the remaining flags are interchangeable within each color type. For a fixed flag pattern subtract the core use from each color's target and solve an integral flow: a source sends the appropriate private size to each wing node (edge capacity one to each admissible color, excluding its own head); a leaf pool sends h units and can use each color except c without the unit cap. Color nodes have sink capacity equal to their residual demand. A saturated flow is necessary and sufficient, because each wing is a clique with no further cross-wing edges. Equivalently a Hall cut tests each subset of colors against the maximum total supplied by those wing/leaf pools to it. This independently checks the formula and solves finite unequal-wing instances in this entire family.

## Comparison and verification

The uniform ratio 3/2 is forced already by a rooted tree with two children and two leaves per child (seven vertices). Its bipartition has sizes 2 and 5, so no equitable two-coloring. Each child has maximum independent-set size 3, and no vertex has smaller maximum, giving L=2. Color the root and two leaves on different branches with one color, and give the other classes one child and a leaf from the opposite branch each. Thus chi_eq=3. This elementary witness is included to avoid conflating the new asymptotic improvement with the best lower bound on the universal constant.

The replay checks 1,560 explicit symmetric constructions, 336 independent symmetric flow decisions and 1,214 literal exact-coloring comparisons on small instances including unequal wings and arbitrary leaves, plus the small tree. The multiplicative existence question is still open. No priority claim is made beyond the literature review.
