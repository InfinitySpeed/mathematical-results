# Exact limits of endpoint-rank pruning for Euclidean tours and trees

Fix the number n of vertices. For an undirected edge uv define its endpoint
ranks a, b as one plus the numbers of vertices strictly closer to u or v,
respectively, than the other endpoint. Assume distances are distinct so
these agree with ordinary nearest-neighbor ranks. A rank-only deletion
rule sees only (n,a,b), not identities, angles, or other edges.

## Theorem 1: no universally exact rank-only deletion for Euclidean TSP

For every n >= 3 and every ordered pair 1 <= a,b <= n-1, there is a
strictly convex planar Euclidean n-point instance in which uv has those
ranks and is in the unique shortest undirected tour. Its length can be
fixed to one. Distances can all be made distinct. Therefore deleting even
one pair of endpoint ranks cannot be universally safe for exact Euclidean
TSP, even restricted to planar convex position. For n >= 4 a sufficiently
small perturbation into three dimensions gives the same conclusion for
full-dimensional Euclidean inputs: the unique tour and both rank counts
are strict inequalities against finitely many alternatives.

### Proof

Put u=(0,0), v=(1,0), and k=max(0,a+b-n). Choose n-2 distinct abscissae
with these counts:
- k in (0,1), closer than one to both endpoints at height zero;
- a-1-k in (-1,0), closer only to u;
- b-1-k in (1,2), closer only to v;
- n-a-b+k in (-3,-2), closer to neither.

All four counts are nonnegative and total n-2. Give the exterior points
heights eps*f(x), where f(x)=dist(x,[0,1])^2, and the interior points
heights eps*(100-x^2). Choose eps>0 small enough to preserve all strict
threshold comparisons to one (there are finitely many). The exterior
points are exposed on the lower convex hull: the tangent to f at each
of their abscissae is strictly below f at every other selected abscissa.
All interior points are exposed on the upper hull: at z in (0,1) the
tangent to 100-x^2 has height 100+z^2-2zx, exceeding 96 at every exterior
abscissa, while f is at most 9; strict concavity puts other interior
points below it. The segment uv is a hull edge since every other point
is strictly above its line. Thus all points are vertices of the hull.
If all hull vertices are extreme, any Hamiltonian cycle other than the
boundary contains crossing edges; uncrossing strictly shortens it.
Hence uv is mandatory for the unique optimal edge set. Finally generic
arbitrarily small perturbations of only the remaining n-2 points avoid
all distance equalities while retaining the strict geometric properties.

## Theorem 2: rank-sum rule is optimal for MST, unlike TSP

An endpoint rank pair can occur on a Euclidean minimum-spanning-tree edge
if and only if a+b<=n. This holds even for the possibility of a
one-dimensional realization. Indeed, when a+b>n the two sets of
vertices closer than uv overlap, and their common element completes a
triangle in which uv is strictly longest. The cycle rule excludes uv.
When a+b<=n take the same abscissa construction on the line; now k=0
so u and v are consecutive. The unique MST on a line joins consecutive
points (the shortest edge across each consecutive cut is unique).
The ranks are still a,b. Distinct distances follow by an arbitrarily
small generic perturbation along the line with u,v fixed.

The deletion implication in Theorem 2 is the pigeonhole consequence of
Toussaint's relative-neighborhood graph rule, not a new MST algorithm.
The converse and Theorem 1 identify precisely what information the two
ranks cannot certify. They do not prohibit rules that see other ranks
or the point geometry. In particular, convex-planar TSP is easy if the
entire point configuration is known. There is no new approximation
ratio or TSP complexity claim.

## Exact replay and counting

The accompanying Node script checks rank counts and hull certificates
for all 10,415 pairs for orders 3 through 32 and 5,455 eligible line
MST pairs. All coordinates and all comparison determinants are integers
after uniform scaling. The proof covers all n. This batch logs two
mathematical hypotheses (both proved), not 15,870 hypotheses.

## References

- G. T. Toussaint, [The relative neighbourhood graph of a finite planar set](https://doi.org/10.1016/0031-3203(80)90066-7), 1980.
- V. Deineko, R. van Dal and G. Rote, [The convex-hull-and-line traveling salesman problem](https://www.sciencedirect.com/science/article/pii/0020019094000719), 1994.
- [Prior project rank rule and finite trials](47-fifty-each/tsp.md). The present proof does not claim publication priority for the rank-only lower bound; the cited results establish its classical ingredients.

```js
// Run with Node.js. Exact invariants of the geometric witnesses, not a proof by sampling.
const ds=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n;
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(points){
 const ps=[...points].sort((a,b)=>a[0]<b[0]?-1:1);
 const half=q=>{const h=[];for(const p of q){while(h.length>1&&cross(h.at(-2),h.at(-1),p)<=0n)h.pop();h.push(p)}return h.slice(0,-1)};
 return half(ps).concat(half(ps.reverse()));
}
let tour=0,tree=0;
for(let n=3;n<=32;n++) for(let a=1;a<n;a++) for(let b=1;b<n;b++){
 const D=BigInt(2*n+2), E=1000n*D*D, U=D*D*E;
 const u=[0n,0n],v=[U,0n],P=[u,v];
 const k=Math.max(0,a+b-n), l=a-1-k, r=b-1-k, z=n-2-k-l-r;
 function add(base,count,upper){for(let j=1;j<=count;j++) {
   const x=base*D+BigInt(j), dx=x<0n?x:x>D?x-D:0n;
   P.push([x*D*E,upper?100n*D*D-x*x:dx*dx]);
 }}
 add(-1n,l,false);add(1n,r,false);add(-3n,z,false);add(0n,k,true);
 const H=hull(P), i=H.indexOf(u);
 const rank=(q)=>1+P.filter(p=>p!==u&&p!==v&&ds(q,p)<U*U).length;
 if(H.length!==n || (H[(i+1)%n]!==v&&H[(i+n-1)%n]!==v) || rank(u)!==a||rank(v)!==b) throw Error([n,a,b]);
 if(P.some(p=>p!==u&&p!==v&&(ds(u,p)===U*U||ds(v,p)===U*U)))throw Error('rank tie');
 ++tour;
 if(a+b<=n){
   const line=P.map(([x])=>[x,0n]);
   if(line.some(([x])=>x>0n&&x<U))throw Error('not adjacent');
   for(const [j,w] of [[0,a],[1,b]])if(1+line.slice(2).filter(p=>ds(line[j],p)<U*U).length!==w)throw Error('line rank');
   ++tree;
 }
}
console.log(JSON.stringify({orders:[3,32],strict_convex_tsp_rank_pairs:tour,line_mst_rank_pairs:tree}));
```
