Random probes only, with the exhaustive palette-seven result separately proved. Published 14-vertex three-group-style scout: 34 graphs × 8,000 assignments; max search nodes 336,637, no timeouts. General random or structured pots seven through ten: 81,600 assignments, all colorable. Deterministic sources below.
```js
function scout(C,S){let seed=19864431;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const masks=[504,455,63],bud=[0,0,0],out=[];let total=0,max=0;
for(const n of [10,12])for(const [i,{G,F,w}] of C[n].C.entries()) {
 const groups=Object.values(S[n][i].samples).at(0);let best=0;
 for(let j=0;j<8000;j++){const p=F.map(()=>rng()*3|0);if(j%2===0)for(let g of groups){const start=rng()*3|0;rng();let k=0;for(;g;g&=g-1){p[31-Math.clz32(g&-g)]=(start+k++)%3;}}
 const q=clr(F,p.map(x=>masks[x]),false,500000);total++;best=Math.max(best,q.nodes);if(q.ok===0)return {n,i,G,F,w,p,total,best,masks};if(q.ok<0)bud[0]++;}
 out.push([n,i,best]);max=Math.max(max,best);
}return {out,total,max,bud};}
function test(C,S){let z=14,total=0;const r=()=>((z=Math.imul(z,1664525)+1013904223|0)>>>0)/4294967296;
for(const n of [10,12])for(const [i,{G,F,w}] of C[n].C.entries())for(const k of [7,8,9,10])for(let jj=0;jj<600;jj++){let c=F.map(()=>0),parts=Object.values(S[n][i].samples)[0], choices=Array.from({length:1<<k},(_,v)=>v).filter(v=>pc(v)===6);for(let g of parts){let j=0;for(;g;g&=g-1){const v=31-Math.clz32(g&-g);c[v]=jj%3===0&&k===7?127^(1<<j++):choices[choices.length*r()|0];}}
let p=clr(F,c,false,1e6);total++;if(!p.ok)return {n,i,k,c,G,F,w,total,nodes:p.nodes};}return{total};}
```
