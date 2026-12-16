# Sharp simultaneous random-walk gaps for a bipartite core with arbitrary attached tails

Let g(G) denote the second-smallest eigenvalue of the normalized Laplacian, with the non-lazy convention. A graph in the class consists of a complete bipartite core K(a,b) and any number k>=1 of disjoint connected, otherwise arbitrary tails T_i. Each tail is joined to one core vertex by a single edge at an arbitrary root. Write r=sum |T_i|, n=a+b+r, and impose r<=min(a,b)/8. All graphs and complements are connected. In this class, as n tends to infinity, the minimum values are
```
g(G)+g(complement G) = (2^(9/4)+o(1)) n^(-3/4),  (at the minimum);
max{g(G),g(complement G)} = (54^(1/4)+o(1)) n^(-3/4), (at the minimum).
```
Both are attained asymptotically by a balanced core and a single lollipop, but typically at different tail lengths. This improves the quantitative analysis of [Kim–Madras, Section 6](https://arxiv.org/html/2404.15167v2#S6): the sum's published finite construction upper bound is 16/n^(3/4); the coefficient 4.7568... is sharp asymptotically within this larger class. The open **unrestricted** exponent remains in [3/4,1]. Here and below a gap expression with an equality at the minimum refers to the minimum over the class, not to all its members.

## 1. Dirichlet bound for arbitrary tails
For any graph use energy Q(f)=sum_{uv edge}(f(u)-f(v))^2 and variance V(f)=min_c sum_v d(v)(f(v)-c)^2. The random-walk gap is inf Q/V over nonconstant f. Core-only degrees are a or b. The core gap is 1, so if c is the mean for these degrees and m=min(a,b), the core variance is at most Q_C, and every core anchor u satisfies (f(u)-c)^2<=Q_C/m. The actual extra core weights at anchors total k, hence the actual core contribution to variance is <=(1+k/m)Q_C.

For x in tail i, write l(x) for distance from its core anchor along the tail, including the bridge, and put S_i=sum d(x) l(x) over its tail vertices. Write W=sum of all tail degrees and let Q_i be energy on tail i plus its bridge. Cauchy along shortest paths bounds the weighted norm around f(anchor) by sqrt(S_i Q_i). Triangle inequality over the concatenated tail vectors followed by Cauchy on the two energies bounds the global tail contribution around c by (max_i S_i+W/m)Q. Thus exactly
```
g(G) >= 1/(max_i S_i+1+(W+k)/m).
```
If a tail has s vertices and h nonempty positive distance layers, choose one spine representative in each layer. Edges between extra vertices are at most binomial(s-h,2), each contributing at most 2h to S_i. Every extra vertex has at most three spine neighbors, and the spine induces at most h-1 edges within the tail; the bridge contributes one. Consequently S_i<=h(s-h)^2+5s^2 <=4s^3/27+5s^2. In particular with s_max the largest tail order, g(G)>=(27/4+o(1))/s_max^3 as s_max grows (uniform in this class); for bounded s_max a uniform positive bound follows as well since W/m <= (s_max+1)/8 and k/m<=1/8.

For one tail with path length l vertices and clique size s, take value j/(l+1) along the path, 1 on the clique and 0 on the core, then subtract its stationary mean. The exact energy is 1/(l+1), the variance is s(s-1)+O(r+r^4/(ab)), and when r=o(min(a,b)) and s~2r/3 this yields g(G)<=(27/4+o(1))/r^3 at l~r/3. The lower bound proves equality to leading order.

## 2. Complement bound with arbitrary tail graph
Start with the union of the two core cliques K_a and K_b, both fully joined to an independent r-set, and with no edges between the cliques. Put x=r/(a-1+r), y=r/(b-1+r), p=a/(a+b), q=b/(a+b). Its gap g_0 is the smaller root of
```
z^2-(1+x+y)z+xy+xq+yp=0.
```
Indeed the three parts' constant vectors form an invariant quotient; its other eigenvalues off this subspace are 1 on tail differences and 1+1/(a-1+r) or 1+1/(b-1+r) on clique differences. The smaller nonzero quotient root is below 1 since the polynomial at 1 is xy-xp-yq<0. Equivalently, g_0 is the positive root tending to zero with r/min(a,b). Inserting the actual edges in the complement's tail raises the numerator and increases any vertex degree by a multiplicative factor of at most 1+(r-1)/(a+b); this bounds the gap below by g_0 divided by that factor. The same part-constant quotient vector gives the upper bound g_0, since its additional tail energy is zero and its variance cannot decrease.

Finally delete the k edges corresponding to the original bridges. For each such edge (u,w), there are at least m-1 edge-disjoint length-two detours through the core clique containing u. Thus its squared voltage drop is at most 2/(m-1) times the complement graph's energy before the k deletions. Sum over the bridges; their detours need not be mutually disjoint. Since degrees only decrease, the final gap is at least (1-2k/(m-1))g_0/(1+(r-1)/(a+b)). For an upper bound, degrees decrease by at most k in a base graph whose minimum degree before deletions is at least m-1; the base part-constant vector bounds the final gap above by g_0/(1-k/(m-1)). This also proves connectivity: every tail vertex misses just its bridge endpoint, and the core cliques are joined via these vertices.

These comparisons show g(complement G)>=c r/m throughout the class for an absolute c>0, since y p>=r/(2(m-1+r)) after labelling b=m. When r=o(m),
```
g(complement G) = (1+o(1)) r (a^2+b^2)/(ab(a+b)).
```
The leading coefficient is at least (2+o(1)) r/n, with equality only if a/b tends to one.

## 3. Optimize and identify necessary asymptotic shape
The construction gives normalized sum and max bounded after multiplication by n^(3/4). Any sequence competitive at that scale must have r=Theta(n^1/4): a smaller r makes the original gap too large by Section 1; a larger r makes the complement gap too large by Section 2. The bound c r/m then implies that m=Theta(n), so Section 2's expansion applies. Put t=r/n^1/4. The resulting lower objectives are (27/4)/t^3+2t and max{(27/4)/t^3,2t}. The minimum sum occurs at t=(81/8)^1/4 and the minimum max at t=(27/8)^1/4. The lollipop with independently rounded path length r/3 and clique size 2r/3 attains each. Integer rounding is o(1) relative, so every sufficiently large n admits such a construction.

In any sequence attaining either leading constant, both lower bounds must be asymptotically tight, the core must be balanced, and the largest tail must have order (1-o(1))r. In that tail the maximizing number of distance layers is h=(1/3+o(1))s. All but o(s^2) pairs of its s-h extra vertices must be adjacent; otherwise the leading term h(s-h)^2 in Section 1 loses a fixed fraction. Hence almost all extra vertices lie in two consecutive layers: some representative layer has all but o(s) extras at distance at most one by averaging the non-adjacent-layer pairs, and the product of the occupancies of its two outer layers is o(s^2). The weighted near-equality puts those layers at distance h-o(s) from the anchor. This is a necessary coarse structure, not an exact uniqueness claim. The proof does not cover an arbitrary core, arbitrary connections between tails or tails attached by multiple edges.
