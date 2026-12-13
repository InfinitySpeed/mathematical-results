# The full eight-windmill profile is excluded at order 41

This is a continuation of [the two sixteen-triangle profiles](sixteen-triangle-two-petal-profiles.md), not a new unconditional order bound. Of the profile \((2^8,0)\), it excludes the entire subcase in which all eight windmills are full, i.e. have no boundary edge at their hub. Windmills with external hub edges and the profile \((2^7,1^2)\) are not excluded here.

Let \(s\) be the singleton in the nine-vertex simple quotient. The eight full windmills have quotient degree four, so the singleton degree \(k\) is even by the handshake lemma and belongs to \(\{4,6,8\}\) by the minimum degree bound. Each windmill has four distinct leaf ports with a perfect matching denoting its two petals. The distance between distinct leaf ports is one within a petal and two otherwise. The distance at \(s\) is zero.

In every quotient triangle through \(s\), the sum of distances is between two and four and therefore must be two by the established triangle cut. Thus an edge between two neighbors of \(s\) is paired at each endpoint with its edge to \(s\). The neighbors of \(s\) induce at most a matching. Each needs degree four, and so each needs at least two edges to nonneighbors of \(s\). This is impossible for \(k=8\) or \(k=6\): the latter would require twelve incidences onto two vertices of degree four. It remains to examine \(k=4\).

Label the neighbors of \(s\) by 0 through 3, nonneighbors by 4 through 7, and \(s\) by 8. The program below enumerates all simple graphs on 0 through 7 with residual degree sequence \((3,3,3,3,4,4,4,4)\), retaining the fixed edges to 8. The recursion at each vertex chooses all distinct subsets of the required size among its later neighbors; earlier edges have already been chosen and subtracted from the remaining degree. For every graph it enumerates all three perfect matchings of the four incident ports at every windmill. Once all port matchings of a triangle or square are assigned, it applies the existing cuts: only \(\{2,6\}\) are allowed sums in a triangle, and only \(\{1,5\}\) in a square. These are necessary tests only; zero survivors suffice. In this profile a triangle cannot have distance zero even without applying the triangle-forest condition. The program enumerates each triangle and square once, at its minimum vertex and in the orientation with second vertex less than the last.

Unpruned exact replay: 14,634 labeled quotient graphs, 553,422 prefix assignments cut on a triangle, 164,604 cut on a square, zero surviving full assignments. As a cross-check, imposing the independently proved matching condition on the four neighbors of 8 retains 5,994 quotient graphs and again zero survivors (276,114 triangle and 164,604 square prefix cuts when checking only triangles and squares). There is no SAT solver, timeout, heuristic symmetry cutoff, or use of longer cycles in this exclusion.

## Plain JavaScript replay

```javascript
console.log((() => {
const n=9,S=8, deg=[3,3,3,3,4,4,4,4],a=new Int32Array(n);for(let i=0;i<4;i++){a[i]|=1<<8;a[8]|=1<<i}
let g=0, complete=0, c3=0, c4=0,c8=0, ans=null;
const bit=(x)=>31-Math.clz32(x&-x);
function graph(v){
 if(v==8){g++;return ports()}
 let needed=deg[v];if(needed<0||needed>7-v)return;
 function add(w,r){if(!r)return graph(v+1);for(let j=w;j<=8-r;j++){if(deg[j]<=0)continue;a[v]|=1<<j;a[j]|=1<<v;deg[j]--;add(j+1,r-1);deg[j]++;a[v]^=1<<j;a[j]^=1<<v}}
 add(v+1,needed)
}
function ports(){
 const cy=[], vals=new Int8Array(8), pair=a.slice();
 function dfs(s,v,p,b){if(p.length>=3&&(a[v]>>s&1)&&p[1]<v)cy.push(p); if(p.length==4)return; for(let z=a[v]&b;z;z&=z-1){let u=bit(z);dfs(s,u,p.concat(u),b^(1<<u));}}
 for(let v=0;v<n;v++)dfs(v,v,[v],511&~((1<<(v+1))-1));
 cy.sort((x,y)=>x.length-y.length);
 const choices=[];for(let i=0;i<8;i++){const N=[];for(let z=a[i];z;z&=z-1)N.push(bit(z));let w=N[0];choices[i]=N.slice(1).map(z=>[[w,z],N.filter(q=>q!=w&&q!=z)]);}
 const at=Array.from({length:8},()=>[]);for(let p of cy){let j=Math.max(...p.filter(v=>v!=8));at[j].push(p)}
 function walk(k){
  if(k==8){complete++;if(!ans)ans=Array.from(a);return;}
  for(let m of choices[k]){pair[k]=(1<<m[0][0])|(1<<m[0][1]);let ok=true;
   for(let p of at[k]){let d=0;for(let i=0;i<p.length;i++){let v=p[i];if(v==8)continue;let x=p[(i+1)%p.length],y=p[(i+p.length-1)%p.length];d+=1+((pair[v]>>x^pair[v]>>y)&1);}
   let l=p.length;if(l==3&&d==0||[4,8,16,32].some(t=>l+d<=t&&t<=l+2*d)){ok=false;if(l==3)c3++;else if(l==4)c4++;else c8++;break;}
   }if(ok)walk(k+1);
  }
 }walk(0);
}
graph(0);return {g,complete,c3,c4,c8,ans};
})());
```
