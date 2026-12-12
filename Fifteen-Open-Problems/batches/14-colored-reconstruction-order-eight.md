# Colored-deck reconstruction through order eight

**Prior-art correction:** [Dowd, §§1 and 6](https://pdfs.semanticscholar.org/bda0/9f758b7dcd7846151768959a201ba0089093.pdf) already reports the vertex-colored result through order nine. This is a separate reproducible order-eight check, not a new verification range. The conditional anchor argument can use Dowd's order-nine result as its finite subroutine.

Here colors are fixed labels. The input is the full multiset of induced vertex-deleted graphs with the surviving vertices colored. Color multiplicities of the parent are determined since each vertex survives in exactly n−1 cards. Our result is computational for an eight-vertex core, and gives a conditional arbitrary-order theorem by the [prior anchor reduction](09-anchor-colored-deck-replay.md). It does not solve general graph reconstruction.

1. Monochrome order eight follows from [McKay's ordinary reconstruction verification](https://arxiv.org/abs/2102.01942).
2. If a color occurs once, identify its vertex in all cards other than the one deleting it. Ignore that exceptional card, remove the uniquely colored vertex from every other card, and record its adjacency as a bit of each remaining vertex's color before removal. This is the colored deck of the seven-vertex remainder with refined colors. Reconstruct the remainder using the previously verified through-seven result, undo the refinement, and attach the removed vertex.
3. For each of the six remaining color partitions, an exact exhaustive search over all 12,346 uncolored parent types found no pair of nonisomorphic colorings with equal colored card sets (including multiplicities). Collisions across distinct uncolored parent types are ruled out by the ordinary result. The counts across the six partitions were 250,240; 472,128; 580,656; 3,206,336; 4,203,648; 17,944,576 (total 26,657,584), each independently confirmed via Burnside's lemma. Permutations only reorder vertices within color classes in the Burnside calculation, and the deck scan instead takes graph automorphism orbits of color assignments. These are instances, not independent hypotheses.

Thus any unique asymmetric induced anchor whose iterative singleton refinement leaves at most eight vertices suffices for reconstruction, regardless of original order. Alternatively if the residual graph has no two consecutive values in its degree spectrum (including regular residuals), reconstruct from any card: a survivor's degree in the card is either an original degree or one less than one, with disjoint possibilities. The deleted neighbors and color follow. The degree-gap principle is [prior art](https://combinatorialpress.com/article/ars/Volume%20130/volume-130-paper-31.pdf); the claim here is specifically that it can serve as an anchor-reduction terminal case. Priority for the finite check is not claimed.

## Exact replay

Save the following as a Node.js script. It first generates the ordinary representatives by all one-vertex extensions and canonicalization, then the colored deck comparisons. Each colored-card encoding includes the missing color only as a redundancy, inferred from the invariant parent palette and the visible card. Uncolored canonical masks and color words are represented by small exact integers; comparison is of full sorted strings, not probabilistic hashes.

```js
function A(){
function edges(n){let out=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)out.push([i,j]);return out;}
const es=Array.from({length:9},(_,i)=>edges(i)), ib=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?0:1<<(Math.max(i,j)*(Math.max(i,j)-1)/2+Math.min(i,j))));
function canon(n,g,full){let deg=new Uint8Array(n), V=[];for(let i=0;i<n;i++){V.push(i);for(let j=0;j<n;j++)if(ib[i][j]&g)deg[i]++;}V.sort((a,b)=>deg[a]-deg[b]);let best=1<<es[n].length, perms=[];let p=new Uint8Array(n);
function go(i,used,mask){if(i===n){if(mask<best){best=mask;perms=[];}if(full&&mask===best)perms.push([...p]);return;}
for(const j of V){if(deg[j]<deg[V[i]])continue;if(deg[j]>deg[V[i]])break;if((used>>j)&1)continue;p[i]=j;let m=mask;for(let h=0;h<i;h++)if(ib[p[h]][j]&g)m|=ib[h][i];go(i+1,used|1<<j,m);}}
go(0,0,0);return {best,perms};}
const reps=[new Set([0])];for(let n=1;n<=8;n++){const s=new Set;for(const g of reps.at(-1))for(let v=0;v<(1<<(n-1));v++)s.add(canon(n,g|(v<<(es[n-1].length)),false).best);reps.push(s);}
return {es,ib,canon,reps};}
function run(reps,canon,es,progress){
function assignments(p){let a=[];function go(k,g){if(k===8){a.push(g);return;}for(let j=0;j<p.length;j++)if(p[j]){p[j]--;go(k+1,g|(j<<(2*k)));p[j]++;}}go(0,0);return a;}
function word(g,p){let x=0;for(let i=0;i<p.length;i++)x|=(g>>>(p[i]*2)&3)<<(2*i);return x;}
const shapes=[[2,6],[3,5],[4,4],[2,2,4],[2,3,3],[2,2,2,2]], cols=shapes.map(assignments);let seen=0;const stat=shapes.map(p=>({p,iso:0,col:0}));const seenCols=new Uint32Array(1<<16);let stamp=0;
const C=new Map;
function check(mask){
const {perms}=canon(8,mask,true);const D=[];for(let v=0;v<8;v++){let g=0,h=0;for(let j=0;j<28;j++){const [a,b]=es[8][j];if(a!==v&&b!==v){g|=(mask>>j&1)<<h;h++;}}if(!C.has(g)) C.set(g,canon(7,g,true));const z=C.get(g);D.push([z.best*65536,z.perms.map(t=>t.map(u=>u+(u>=v)))]);}
for(let u=0;u<cols.length;u++){const hashes=new Set,s=stat[u];stamp++;for(const c of cols[u]){
if(seenCols[c]===stamp)continue;for(const p of perms)seenCols[word(c,p)]=stamp;s.iso++;
const deck=D.map(([h,p],v)=>{let b=16384;for(const t of p)b=Math.min(b,word(c,t));return h+(c>>>(v*2)&3)*16384+b;}).sort((x,y)=>x-y).join(',');
if(hashes.has(deck))s.col++;hashes.add(deck);
}}}
for(const g of reps){check(g);seen++;if(seen%1000===0)progress({seen,stat});}
return {seen,stat};}
const {es,canon,reps}=A();
const ans=run(reps[8],canon,es,x=>console.log(JSON.stringify(x)));
console.log(JSON.stringify(ans));
if(ans.seen!==12346||ans.stat.some(s=>s.col))throw new Error('incomplete bank or collision');
```

Independent count (separate script):

```js
function burnside(blocks){const c=blocks.flatMap((k,i)=>Array(k).fill(i));const n=c.length;function ix(a,b){if(a>b)[a,b]=[b,a];return b*(b-1)/2+a;}const e=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)e.push([i,j]);let total=0n,k=0n;function go(p,used){if(p.length===n){let mask=0,count=0;for(let j=0;j<e.length;j++)if(!(mask>>j&1)){count++;let i=j;do{mask|=1<<i;const [a,b]=e[i];i=ix(p[a],p[b]);}while(!(mask>>i&1));}total+=1n<<BigInt(count);k++;return;}for(let v=0;v<n;v++)if(c[v]===c[p.length]&&!(used>>v&1)){p.push(v);go(p,used|1<<v);p.pop();}}go([],0);if(total%k)throw Error();return [blocks,String(total/k),String(k)];}
console.log(JSON.stringify([[2,6],[3,5],[4,4],[2,2,4],[2,3,3],[2,2,2,2]].map(burnside)));
```

## Why compressed cards cannot substitute for full cards

In a strongly regular graph with parameters `(v,d,lambda,mu)`, deleting vertex `z` makes every remaining vertex `u` have degree `d−1_{uz}`; the number of length-two walks out of it is `d(d−1_{uz})−|N(u)∩N(z)|`. Thus the deck of the sorted degree and two-step walk counts is determined entirely by the parameters. The nonisomorphic rook and Shrikhande graphs supply a collision on 16 vertices. The neighbor graph consists of two triangles in the first and a six-cycle in the second. These are not equal as full decks.

```js
function G(shr){const out=Array.from({length:16},()=>[]);for(let i=0;i<16;i++)for(let j=0;j<16;j++)if(i!==j){const x=(i%4-j%4+4)%4,y=((i>>2)-(j>>2)+4)%4;if(shr?((y===0&&(x===1||x===3))||(x===0&&(y===1||y===3))||(x===1&&y===1)||(x===3&&y===3)):(x===0||y===0))out[i].push(j);}return out;}
function fingerprint(g){return g.map((_,v)=>{const a=g.map(row=>row.filter(j=>j!==v));const d=a.map(x=>x.length);return [d.filter((_,i)=>i!==v).sort((a,b)=>a-b),a.map(x=>x.reduce((s,j)=>s+d[j],0)).filter((_,i)=>i!==v).sort((a,b)=>a-b)].map(x=>x.join(',')).join('|');}).sort();}
function verify(g){const nn=g[0];return nn.map(i=>g[i].filter(j=>nn.includes(j)));}
const R=G(false), S=G(true);
console.log(JSON.stringify({identical:JSON.stringify(fingerprint(R))===JSON.stringify(fingerprint(S)),cardTypes:[...new Set(fingerprint(R))],rookNeighborhood:verify(R),shrikhandeNeighborhood:verify(S)}));
```
