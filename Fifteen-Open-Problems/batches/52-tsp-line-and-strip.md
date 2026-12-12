# Exact nearest-neighbor pruning on a line and stable pruning in thin strips

This concerns the symmetric candidate graph of the preceding [metric TSP notes](22-tsp-more-aggressive-pruning.md): each vertex discards its s farthest neighbors; remove an edge only when both endpoint lists discard it. It is not a new approximation scheme for unrestricted Euclidean TSP. The existing fixed-dimensional schemes are described by [Kisfaludi-Bak, Nederlof and Węgrzycki](https://arxiv.org/abs/2011.03778). The geometric one-dimensional optimum is elementary; the assertion here concerns preservation under the candidate rule.

**Band lemma.** Let an ordered instance satisfy d(i,j)<d(i,k) and d(k,j)<d(k,i) whenever i<j<k. If a pair i<j is deleted, then the n−j vertices after j are all farther from i than j, and the i−1 vertices before i are all farther from j than i (1-indexed). Thus n−j≤s−1 and i−1≤s−1, which give j−i≥n−2s+1. Therefore all edges of index separation at most n−2s are retained, even for arbitrary ties between opposite-direction distances.

**Exact consequence on the line.** If n≥2s+2 and n≥3, the graph retains all edges of index difference at most two. The tour visiting the even 0-indexed positions in increasing order and then the odd positions in decreasing order uses only such edges. It consists of two monotone chains between the two extremal points. On the line its length is exactly twice the span, the global optimum because any tour must travel from one extreme to the other and back. Thus pruning is exact in this entire class. The guaranteed-availability cutoff is sharp: for n=2s+1, take two separated groups of sizes s and s+1, each diameter much smaller than the gap. A vertex of the smaller left group omits all right vertices except the leftmost right vertex; each right vertex omits all s left vertices. Every retained cross edge therefore shares one right endpoint, so there is no Hamiltonian cycle.

**Thin strip extension.** Let planar points have distinct abscissae, minimum consecutive horizontal gap g>0 and vertical width W. If W²<3g², the monotonicity hypotheses of the band lemma hold: a nearer same-side point of horizontal distance t≥g has squared distance at most t²+W², while a farther one has squared distance at least (t+g)²≥t²+3g². Write L for the total horizontal span. The retained two-chain tour has cost at most 2L+nW²/(2g), by sqrt(t²+y²)≤t+y²/(2t). Any Euclidean tour costs at least 2L by projection. Hence the retained optimum is within a factor 1+nW²/(4gL). This is a geometric sufficient condition; general planar convex position alone does not save endpoint-rank pruning, as the earlier rank result shows.

Exact replay below: 4,436 retained-band checks on integer line instances; a direct Held–Karp check on the smaller orders; six disconnected-by-articulation examples at the lower cutoff; 600 integer thin-strip comparisons. Cases are controls, not hypotheses. No publication priority is asserted.

```js
function test(){
 function keep(X,s,shift=0){
  const n=X.length;
  const B=X.map((y,i)=>new Set(X.map((x,j)=>[Math.abs(x-y),j]).filter(([_,j])=>i!==j).sort((a,b)=>b[0]-a[0]||((a[1]+shift+i)%n)-((b[1]+shift+i)%n)).slice(0,s).map(x=>x[1])));
  return (i,j)=>!B[i].has(j)||!B[j].has(i);
 }
 function hk(X,s){const M=1<<(X.length-1),n=X.length,A=keep(X,s),D=Array.from({length:M},()=>Array(n).fill(Infinity));D[0][0]=0;
 for(let b=0;b<M;b++)for(let i=0;i<n;i++)if(D[b][i]<Infinity)for(let j=1;j<n;j++)if(!(b>>(j-1)&1)&&A(i,j)){let m=b|(1<<(j-1));D[m][j]=Math.min(D[m][j],D[b][i]+Math.abs(X[i]-X[j]));}
 return Math.min(...X.map((x,j)=>j&&A(j,0)?D[M-1][j]+x-X[0]:Infinity));
 }
 let safe=0,unsafe=0,wiggle=0;
 for(let n=3;n<=10;n++)for(let b=0;b<1<<(n-1);b++){
   let x=[0];for(let j=0;j<n-1;j++)x.push(x.at(-1)+1+(b>>j&1));
   for(let s=0;2*s+2<=n;s++){
     const e=keep(x,s,b%n),p=x.map((_,i)=>i), tour=p.filter(i=>i%2===0).concat(p.filter(i=>i%2).reverse());
     for(let i=0;i<n;i++)for(let j=i+1;j<n&&j-i<=n-2*s;j++)if(!e(i,j))throw Error('missing band');
     if(!tour.every((v,i)=>e(v,tour[(i+1)%n])))throw Error('path');
     if(n<=8&&hk(x,s)!==2*x.at(-1))throw Error('independent held karp');
     safe++;
   }
 }
 for(let s=1;s<=6;s++){
  const n=2*s+1,X=Array.from({length:n},(_,i)=>i<s?i:100*n+i);
  if(hk(X,s)!==Infinity)throw Error('articulation');unsafe++;
 }
 // Additional local geometric controls, integer coordinates in thin strip, no floating point needed.
 for(let n=4;n<=18;n++)for(let t=0;t<40;t++){
   const h=22,X=Array.from({length:n},(_,i)=>[i*h+i*i%9,((i*73+t*41+i*t*13)%14)]);
   const ds=([x,y],[u,v])=>(x-u)**2+(y-v)**2;
   let g=Math.min(...X.slice(1).map((v,i)=>v[0]-X[i][0]));
   if(13**2>=3*g*g)continue;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(ds(X[i],X[j])>=ds(X[i],X[k])||ds(X[k],X[j])>=ds(X[k],X[i]))throw Error('monotonic');
   wiggle++;
 }
 return {safe,unsafe,wiggle};
}
console.log(test());
```
