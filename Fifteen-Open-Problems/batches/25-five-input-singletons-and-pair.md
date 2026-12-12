# Partial five-input spectral closure: three singleton directions and one disjoint pair

This is not a five-input closure theorem. Work relative to the [four-input result](17-four-input-spectral-composition.md), the [spectral degree lower bound of Aaronson et al.](https://arxiv.org/abs/2010.12629), and the [weighted block packing setup and prior-art audit](../PRIOR-ART-AUDIT.md).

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

## Where the local proof fails and complete checks at fixed weights

A local 19-vertex neighborhood certificate of the type sufficient for the four-input argument fails on some completions in five dimensions, already for lateral weights (2,3,3). This does not refute the full weighted inequality. In contrast, the whole graph check below exhausts all 164,493 equal-coefficient tables for each of four fixed weight profiles and finds no failure. The other tables were already covered analytically by weighted degree. The full test uses the square of a bipartite quotient with integer entries diagonally similar to the symmetric square, and tests exact positive definiteness of threshold times identity minus that square. These fixed-weight results do not prove the real-weight case.

```js
function exactFiveReplay(){
 const Dlt=f=>(f>>7&1)-(f>>6&1)-(f>>5&1)-(f>>3&1)+(f>>4&1)+(f>>2&1)+(f>>1&1)-(f&1);
 const all=Array.from({length:256},(_,i)=>i);
 const lists=[all.filter(f=>(f&23)===22),all.filter(f=>(f&1)===0),all.filter(f=>(f&1)===0),all.filter(f=>(f&1)===1)];
 const groups=[0,1,2,3].map(d=>lists.map(l=>l.filter(s=>Dlt(s)===d)));
 const parity=x=>x.toString(2).replaceAll("0","").length%2,n=32,moves=[1,2,4,8,16];
 const V=Array.from({length:n},(_,i)=>i).filter(i=>!parity(i)), O=Array.from({length:n},(_,i)=>i).filter(parity),ids=Object.fromEntries(O.map((x,i)=>[x,i])),es=V.flatMap((x,i)=>moves.map((u,k)=>[i,ids[x^u],k,x,x^u]));
 const result=[];
 for(let D0 of [[2,3,3],[3,4,5],[1,3,10],[4,6,40]]){
  let D=D0.concat([1,1]),th=D0.reduce((s,d)=>s+d,1);
  let count=0,st=0,spectral=0,bad=0;
  for(let G of groups)for(let f0 of G[0])for(let f1 of G[1])for(let f2 of G[2])for(let f3 of G[3]){
   count++;
   let ss=[f0,f1,f2,f3],F=x=>ss[x>>3]>>(x&7)&1;
   let A=Array(32).fill(0), er=[],stop=false;
   for(let [i,j,k,x,y] of es)if(F(x)!==F(y)){A[x]+=D[k];A[y]+=D[k];if(A[x]>=th||A[y]>=th){st++;stop=true;break;} er.push([i,j,k,x,y]);}
   if(stop)continue;spectral++;
   const Q=Array.from({length:16},()=>Array(16).fill(0)),P=Array.from({length:16},()=>Array(16).fill(0));
   for(let [i,j,k,x,y] of er){Q[i][j]=(x&moves[k])?1:D[k];P[j][i]=(x&moves[k])?D[k]:1;}
   const M=Q.map((r,i)=>V.map((_,j)=>BigInt((i===j?th:0)-r.reduce((z,q,t)=>z+q*P[t][j],0))));let prev=1n,pd=true;
   for(let i=0;i<M.length;i++){const p=M[i][i];if(p<=0n){pd=false;break;}for(let j=i+1;j<M.length;j++)for(let u=i+1;u<M.length;u++)M[j][u]=(p*M[j][u]-M[j][i]*M[i][u])/prev;prev=p;}
   if(pd)bad++;
  }
  result.push({D0,th,count,st,spectral,bad});
 }
 return result;
}
console.log(exactFiveReplay());
```
