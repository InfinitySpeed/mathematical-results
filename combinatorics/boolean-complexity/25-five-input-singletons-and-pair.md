# Partial five-input spectral closure: three singleton directions and one disjoint pair

This is not a five-input closure theorem. Work relative to the [four-input result](17-four-input-spectral-composition.md), the [spectral degree lower bound of Aaronson et al.](https://arxiv.org/abs/2010.12629), and the [weighted block packing setup and prior-art audit](https://github.com/InfinitySpeed/mathematical-results/blob/research/fifteen-open-problems/Fifteen-Open-Problems/PRIOR-ART-AUDIT.md).

Normalize the root to zero and the output there to zero. Consider just the root-minimal sensitive family {A}, {B}, {C}, {D,E}. Let the five positive squared weights be a,b,c,d,e. A packing of root-minimal changes with these capacities is at most S+min(d,e), where S=a+b+c. By componentwise monotonicity of the spectral radius, it suffices to set both pair weights to their minimum, then by scaling both to one.

## Weighted-degree certificate

For any Boolean truth table g and positive squared coordinate weights w, the ordinary weighted real polynomial degree (maximal total weight of a monomial of its multilinear real polynomial) is at most the squared spectral radius of the weighted sensitivity graph. For positive integral weights this follows by replacing input i by the AND of w_i fresh variables, applying the unweighted spectral degree bound, and using the product-sector spectral identity. Indeed AND on r variables has degree r and a sensitivity graph consisting of a star of squared spectral radius r and isolated vertices. Distinct multilinear monomials substitute to distinct monomials on the disjoint variables. Rational scaling and continuity extend to arbitrary positive weights.

Write c00,c01,c10,c11 for the coefficients of ABC in the four functions obtained by fixing D,E. If they are not all equal, some monomial contains A,B,C and at least one of D,E, proving the desired spectral lower bound for all weights. Exact slice counting gives 164,493 of 33,554,432 tables with all four coefficients equal, so this first certificate proves the inequality on 33,389,939 of the normalized tables under the fixed minimal-root family.

## Two middle slices and the bottom weighted star

Let W_j be the sum of weights of lateral directions A,B,C whose sensitive transition at the slice center disappears in exactly j of the two middle slices. If either middle slice retains all three transitions, its star has squared norm at least S+1 because the edge to the top center is sensitive. If S≤1, the two edges from the top center to the middle centers give squared norm at least two.

For S>1, keep the bottom-center star and the unit edges from its lateral neighbors to the middle copies of the neighbors whose transition disappears. Squaring on the side containing the bottom lateral neighbors gives uuᵀ+diag(ℓ_i), where u_i=√w_i and ℓ_i∈{0,1,2} is the loss count. This follows because each kept unit edge ends at a distinct vertex. For x=S+1>2, the rank-one Rayleigh test gives λ²≥x when Σw_i/(x−ℓ_i)≥1: conjugate xI−diag(ℓ_i)−uuᵀ by the inverse square root of the positive diagonal. The displayed condition simplifies to W₂/(S−1)≥W₀/(S+1). In particular it always suffices if W₀=0.

Among the 164,493 equal-coefficient tables, 33,823 have a fully retained middle, and a disjoint additional 48,104 have no direction retained in both middles. Thus **82,566** of the original 33,554,432 remain uncovered *uniformly in all weights by these certificates*, before further tests. This is a count of rooted truth tables, not a count of structural hypotheses, and does not address the other possible minimal-sensitive families in five dimensions.

## Exact census replay

```js
const H=[new Map,new Map,new Map];
for(let f=0;f<256;f++){
  const v=i=>f>>i&1, c=[-1,1,1,-1,1,-1,-1,1].reduce((z,x,i)=>z+x*v(i),0);
  const allow=[!v(0)&&v(1)&&v(2)&&v(4),!v(0),v(0)];
  for(let q=0;q<3;q++)if(allow[q]){const L=H[q].get(c)??[];L.push(f);H[q].set(c,L);}
}
let counts={equalCubic:0,fullMiddle:0,everyAxisLostSomewhere:0,residual:0};
const mask=m=>(m>>1&1)|(m>>1&2)|(m>>2&4);
for(const [c,B] of H[0]){
  const M=H[1].get(c)??[],T=H[2].get(c)??[];
  for(const _ of B)for(const m of M)for(const n of M)for(const __ of T){
    counts.equalCubic++;const u=mask(m),v=mask(n);
    if(u===7||v===7)counts.fullMiddle++;
    else if(!(u&v))counts.everyAxisLostSomewhere++;
    else counts.residual++;
  }
}
console.log(counts);
```
