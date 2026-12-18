# Two-terminal gluing for the planar independent–forest conjecture

## Verified elementary transfer
Write IF for a vertex partition into an independent set I and an induced forest F. Let G=H∪J with vertex overlap exactly {u,v}; assume H is connected and bipartite and that the pieces have disjoint edge sets. When uv is absent in H, H admits terminal assignments IF, FI and FF, with u,v disconnected in H[F] in the FF case. If u,v lie on the same side then H additionally admits II.

Proof: for opposite sides, a bipartition supplies either mixed assignment; for FF put all of the u-side except u into I, leaving just the star at u and the otherwise isolated vertices of the other side. In particular v is isolated when uv is absent. For same sides, choose all vertices of that side for II and all of the other for disconnected FF. To obtain either mixed assignment, take the terminal side minus the other terminal as I; the other terminal is the center of a star in F. Combining assignments from H and J creates no forest cycle unless both forests connect u to v, since any cycle using two interiors yields a terminal-to-terminal path in each. Independence also survives the combination.

Consequently a minimum-order triangle-free planar counterexample has no proper bipartite side H attached at two nonadjacent vertices of its same side. If u,v are opposite and nonadjacent in H, and nonadjacent with no common neighbor in J, replace H by uv. The reduced graph is triangle-free, and planar by drawing the replacement edge along an H path; a coloring of it forbids II, and every other state lifts by the lemma. If uv already belongs to J, no addition is needed. If uv is in H, and the rest J is disjoint in edges, the same reduction works: the mixed assignments come from the bipartition, and the FF replacement edge lifts to a forest star connecting u,v (the reduced F cannot have a second path between them). Any reduction to an edge here assumes H has internal vertices. The nonadjacent opposite-side case with a common neighbor in J is not eliminated.

## A sufficient local check, not a complete criterion
For opposite-side nonadjacent terminals take all of the u-side except N(v), and add v, into I. The F subgraph consists of the other side except v plus N(v). It is a forest whenever v lies on no 4-cycle, because a cycle would contain two members of N(v) with another common neighbor, making a 4-cycle through v. Symmetry permits either endpoint. More generally form the graph induced on N(v) and the opposite side minus v; testing this graph for a cycle is exact for this particular coloring, not for existence of II.

Unrestricted II is false: K3,3 with uv deleted forces the other four vertices into F if the missing-edge endpoints both belong to I; they induce C4. The endpoints cannot be cofacial in any plane embedding, since adding back uv would then give a planar K3,3. This obstruction does not refute the disk-boundary statement.

## Four stages and scope
1. Exact mixed/same-side transfer and forest-gluing condition.
2. Edge replacement for opposite-side interfaces; established the common-neighbor obstruction to that replacement. A flip near a terminal without a square gives a second, direct sufficient condition.
3. Literal subset search over 6,592 convex noncrossing bipartite arrangements with fixed alternating labels (4–8 vertices), testing 138,976 nonedge terminal pairs, all II feasible; branch/union two-check overlap 3,296. The noncofacial K3,3-minus-edge control fails II as expected.
4. Stress-tested 8,542 opposite-side nonedge boundary pairs in 240 sampled grids with optional edge deletions and 240 quadrilateral-or-larger face-splitting disks. Every pair passed; 1,078 grid cases rechecked by literal enumeration. These samples do not prove the unrestricted cofacial interface lemma or the Raspaud–Wang conjecture. All advances here are scoped elementary reductions, not a claim of literature priority.

## Hypothesis ledger (50)
| IDs | Test and outcome |
|---|---|
| 1–4 | Same-side II, mixed, disconnected FF, duplicate-edge exclusion: constructive proof. |
| 5–8 | Opposite mixed, disconnected FF at a nonedge, FF lifting at an edge, and extension after replacing H by uv when triangle-free: proof. |
| 9–12 | Nonplanar II counterexample, its noncofacial planar embedding, square-free terminal sufficient, terminal-neighborhood induced cycle as exact failure of one flip: proof. |
| 13–15 | Convex literal enumeration, algorithm overlap, disk/grid stress and literal grid controls: executed, bounded positive tests only. |
| 16–24 | All cofacial II, opposite-side 2-cut with outside common neighbor, forbidden induced-cycle kernel, general 3-terminal, 4-terminal, separators with alternate outer arcs, exact minimization, maximal near-bipartite edge augmentation, prescribed forest distances: not tested. |
| 25–34 | Treewidth lifts, quadrangulations without outer degree-two points, 4-cycle discharging, separating squares, dual directed cuts, opposite distance ≥5, equal terminal degrees, simultaneous three cuts, degree-4-only obstructions, full counterexample census: not tested. |
| 35–50 | Other embedding families and a general proof deferred; no tests counted. |

## Replay
Run the two self-contained JavaScript functions below. No dependencies.

```js
console.log((()=>{
function bits(n){return [...Array(n).keys()]}
function literal(n,E,u,v){let S=0;for(let m=0;m<(1<<n)&&S!==31;m++){const p=bits(n);function root(a){while(p[a]!==a)a=p[a];return a}let ok=true;for(const [a,b] of E){const A=m>>a&1,B=m>>b&1;if(A&&B){ok=false;break;}if(!A&&!B){let x=root(a),y=root(b);if(x===y){ok=false;break;}p[x]=y;}}if(ok){const a=m>>u&1,b=m>>v&1;S|=1<<(a||b?2*a+b:root(u)===root(v)?4:0);}}return S}
function smart(n,E,u,v){const A=bits(n).map(()=>0);for(const [a,b]of E){A[a]|=1<<b;A[b]|=1<<a;}const x=(1<<u)|(1<<v); if(A[u]>>v&1)return false;const rec=(covered,m)=>{const F=((1<<n)-1)^m;let q=F;while(q){let a=q&-q,prev=0,z=a;while(z){const s=z&-z;z^=s;if(prev&s)continue;prev|=s;const ne=A[31-Math.clz32(s)]&F&~prev;z|=ne;}let c=0;for(let z=prev;z;z&=z-1){let e=A[31-Math.clz32(z&-z)]&prev;while(e){e&=e-1;c++;}}let p=0;for(let z=prev;z;z&=z-1)p++;if(c>=2*p)break;q&=~prev;}if(!q)return true;let r=q&~covered;while(r){const a=r&-r;r^=a;const w=rec(covered|a|A[31-Math.clz32(a)],m|a);if(w)return true;covered|=a;}return false};return rec(x|A[u]|A[v],x);}
let count={graphs:0,cofacial:0,bad:0,reverse:0};
for(let n=4;n<=8;n++){const B=bits(n).flatMap(a=>bits(a).map(b=>[b,a])).filter(([a,b])=>(a^b)&1);
function cross([a,b],[c,d]){return a<c&&c<b&&b<d||c<a&&a<d&&d<b;}
for(let m=0;m<(1<<B.length);m++){const E=B.filter((_,i)=>m>>i&1);if(E.some((e,i)=>E.slice(i+1).some(f=>cross(e,f))))continue;count.graphs++;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!E.some(([a,b])=>a===u&&b===v)){const s=literal(n,E,u,v);count.cofacial++;if(!(s&8))count.bad++;if(n<=6){count.reverse++;if(smart(n,E,u,v)!==Boolean(s&8))throw Error("mismatch");}}}}
const nep=[[0,4],[0,5],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5]],q=literal(6,nep,0,3);return {count,K33minus:q};})());
console.log((()=>{
function judge(n,E,u,v){const A=Array(n).fill(0);for(const [a,b]of E){A[a]|=1<<b;A[b]|=1<<a;}const x=(1<<u)|(1<<v),ALL=(1<<n)-1;
function core(f){let q=f;for(let changed=true;changed;){changed=false;let r=q;while(r){const z=r&-r;r^=z;let t=A[31-Math.clz32(z)]&q;if(!(t&(t-1))){q^=z;changed=true;}}}return q}
let tries=0;function s(c,m){tries++;let q=core(ALL^m);if(!q)return true;let r=q&~c;while(r){const z=r&-r;r^=z;if(s(c|z|A[31-Math.clz32(z)],m|z))return true;c|=z;}return false;}return [s(x|A[u]|A[v],x),tries]}
let seed=20262130;const rnd=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>15)%k;};
const lit=(n,E,u,v)=>{let W=(1<<u)|(1<<v);for(let t=W;t<(1<<n);t++){if((t&W)!==W)continue;let p=Array.from({length:n},(_,i)=>i);const root=a=>p[a]===a?a:root(p[a]);let ok=true;for(const[a,b]of E){const A=t>>a&1,B=t>>b&1;if(A&&B){ok=false;break}if(!A&&!B){let x=root(a),y=root(b);if(x===y){ok=false;break;}p[x]=y;}}if(ok)return true;}return false;};
let count=[0,0,0,0],bad=null;
for(let z=0;z<240;z++){const w=3+rnd(3),h=3+rnd(3),n=w*h,B=[...Array(n).keys()].filter(i=>i<w||i>=n-w||i%w===0||i%w===w-1);let E=[];for(let i=0;i<n;i++){if(i%w+1<w&&(z%4===0||rnd(6)))E.push([i,i+1]);if(i+w<n&&(z%4===0||rnd(6)))E.push([i,i+w]);}
for(const u of B)for(const v of B)if(u<v&&((u%w+Math.floor(u/w)+v%w+Math.floor(v/w))%2===1)&&!E.some(([a,b])=>a===u&&b===v)){
 const [b,k]=judge(n,E,u,v);count[0]++;count[1]+=k;if(n<=12){count[2]++;if(b!==lit(n,E,u,v))throw Error("replay")}if(!b){count[3]++;bad={n,E,u,v,w,h};}
}}
for(let z=0;z<240;z++){let n=8,F=[[0,1,2,3,4,5,6,7]],E=[...Array(n).keys()].map(i=>[Math.min(i,(i+1)%n),Math.max(i,(i+1)%n)]);
while(n<17){const j=rnd(F.length),C=F[j],i=rnd(C.length),d=2+2*rnd((C.length-2)/2),R=C.slice(i).concat(C.slice(0,i)),a=R[0],b=R[d],x=n++;E.push([a,x],[b,x]);F.splice(j,1,[...R.slice(0,d+1),x],[...R.slice(d),a,x]);}
for(let u=0;u<8;u++)for(let v=u+3;v<8;v+=2)if(v-u!==7){const [b,k]=judge(n,E,u,v);count[0]++;count[1]+=k;if(!b){count[3]++;bad={n,E,u,v};}}
}
return {count,bad};})());
```
