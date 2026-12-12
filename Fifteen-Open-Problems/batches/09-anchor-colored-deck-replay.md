# Colored decks and reconstruction (Dec 12)

The full graph has a unique induced asymmetric proper anchor H. For r vertices outside H, occurrence count of H is reconstructible by summing induced occurrences in all cards and dividing by r. The r cards containing H are exactly those with an outside vertex deleted. Their unique anchors align, and each outside vertex is colored by its neighbor set in H. These cards recover the exterior colored deck. The multiplicity of each color in the full exterior is its aggregate multiplicity across exterior cards divided by r-1. Thus within a fixed palette shape, the deleted color can be included in the key without giving extra information. The code tests one canonical assignment of color labels per integer partition, enough by globally renaming palette. If every color is distinct, all pairs co-occur and reconstruct immediately. If exactly one color is repeated twice and all others are unique, the two cards deleting that color retain all singletons and separately reveal the two vectors from the repeated pair to all singletons; any singleton-deleted card reveals the edge inside the repeated pair; singleton pairs can be read from either twin-deleted card. These two shapes are omitted at r=7. For r=3,4,5,6 the actually run equivalent checker visited 24, 320, 7168, 360448 labeled graphs, obtaining 18, 163, 2448, 79980 color-preserving isomorphism classes with no deck collisions. The r=7 run is in progress. This is a conditional, finite exhaustive component of an all-orders statement, not an unconditional advance on n=13. Prior framework: https://arxiv.org/abs/1611.01609 . No originality claim. Exact replay for Node (console output):

```js
function P(n,m=1){return n===0?[[]]:Array.from({length:Math.max(n-m+1,0)},(_,i)=>i+m).flatMap(k=>P(n-k,k).map(p=>[k,...p]));}
function pairs(n){const p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p;}
const cache=new Map;
function forms(c){const k=c.join(',');if(cache.has(k))return cache.get(k);const n=c.length, ps=pairs(n), M=1<<ps.length, invers=Array.from({length:n},()=>[]);for(let i=0;i<ps.length;i++){const[a,b]=ps[i];invers[a][b]=invers[b][a]=i;}
const a=[];function go(p,mask){if(p.length===n){a.push(ps.map(([i,j])=>1<<invers[p[i]][p[j]]));return;}for(let j=0;j<n;j++)if(!(mask>>j&1)&&c[j]===c[p.length]){p.push(j);go(p,mask|1<<j);p.pop();}}go([],0);
const b=new Int32Array(M);b.fill(-1);for(let g=0;g<M;g++)if(b[g]<0){let s=[];for(let h=g;h;h&=h-1)s.push(31-Math.clz32(h&-h));for(const q of a){let f=0;for(let j=0;j<s.length;j++)f|=q[s[j]];b[f]=g;}}
if(n<7)cache.set(k,b);return b;}
function test(n,p){
let labs=0,iso=0,col=0;const c=p.flatMap((k,i)=>Array(k).fill(i)), b=forms(c), ps=pairs(n), sigs=new Set;
const rem=c.map((u,v)=>[u,forms(c.filter((_,i)=>i!==v)),ps.map(([i,j],k)=>i!==v&&j!==v?k:-1).filter(k=>k>=0)]);
for(let g=0;g<b.length;g++){labs++;if(b[g]!==g)continue;iso++;const sig=rem.map(([u,f,idx])=>{let h=0;for(let j=0;j<idx.length;j++)h|=(g>>idx[j]&1)<<j;return u*65536+f[h];}).sort((x,y)=>x-y).join(',');if(sigs.has(sig))col++;sigs.add(sig);}
return {n,p,labs,iso,col};}
for(let n=3;n<=7;n++){const total={n,labs:0,iso:0,col:0};for(const p of P(n)){if(n===7&&p.length>=6)continue;const r=test(n,p);if(n===7)console.log(JSON.stringify(r));for(const k of ['labs','iso','col'])total[k]+=r[k];}console.log(JSON.stringify(total));if(total.col)throw Error('deck collision');}
```

The order-7 run finished. All 13 tested shapes had zero collisions, with counts in lexicographic partition order 382976, 559104, 105536, 199040, 24416, 290304, 55472, 71552, 5096, 104160, 13128, 20364, 1044. Total 1832192 representatives and 27,262,976 labeled masks across the 13 shapes. The two remaining shapes have the direct argument above. Hence the conditional theorem applies through r=7. All integer partitions from r=3 through r=7 are covered.
