# Berry–Tabor: BT01–BT50, incidence spectra and hidden degeneracy

Exactly 50 separately specified structural tests, not 50 theoretical results. Each distinct finite graph generates a finite box-spectrum analogue with coordinate coefficients c_e=θ^i+θ^j for e={i,j}, θ any fixed positive transcendental number. Working with exact coefficient vectors (θ^i Q-linearly independent), the energy of coordinates x_e is the vector indexed by vertices whose component i is Σ_{e incident to i} x_e². This tests exact equalities, not spacing laws of generic spectra. The dimensions are the number of edges, not the vertex counts, and differ from the earlier 3D rank-two case.

## Predeclared test and selection

For each connected graph with rank defect, hypothesis: the defect can already be witnessed by two distinct energy-equal lattice states whose coordinates are in {1,2}. If range-two fails, range-three is tested for follow-on. Canonically enumerate simple connected graphs on 4–6 vertices, with no more than nine edges. Deduplicate by vertex-permutation graph isomorphism, then take one representative per separate shape signature (vertices, edges, rank, degree multiset, triangle count, square count), order by vertex count, nullity, edge count and edge-list order, and take the first 50. This is coverage over 50 combinatorially distinct ways to introduce a rational dependence, not changing only a coordinate seed or numeric tolerance. The signless rank is n−1 for connected bipartite graph and n otherwise: a left-kernel vector is forced to alternate sign along edges and vanishes on an odd cycle. Retain only nontrivial right kernel.

Consulted: Kim–Marklof–Welsh https://arxiv.org/abs/2601.03209 (local correlations, different statistic); Zaslavsky https://people.math.binghamton.edu/zaslav/Oldcourses/581.F14/course-notes.pdf (signed graphic matroid circuits, classical mechanism). No novelty claimed for signed-graph structures.

## Results

49 passed, one refuted. BT26 consists of triangles (0,1,5), (2,3,4) and connecting bridge 02. In listed edge order 01:02:05:15:23:24:34 the rank-one kernel generator is (1,−2,1,−1,1,1,−1). An exact difference vector is t times this integer primitive generator. Differences of two positive squares from the first M squares are {3} for M=2; {3,5,8} for M=3; {3,5,7,8,12,15} for M=4. In all three cases no nonzero difference and its double are both covered, so none yields a collision. At M=5 use t=8: magnitude 8 is 3²−1² and magnitude 16 is 5²−3². Explicit states in that same edge order are (3,3,3,1,3,3,1) and (1,5,1,3,1,1,3); their difference is 8 times the generator. Thus first collision side length is exactly five.

More broadly, every dependent signless incidence model has a witness by M≤5: regard each edge as negative in a signed graph, and take a frame-matroid circuit. The usual types are a balanced (here even) cycle, two odd cycles touching at a single vertex, or two disjoint odd cycles plus a connecting path. Along the cycles the integer kernel circulation alternates with magnitude one except for the shared/bridge vertex mismatch, and on the connecting path the coefficient has magnitude two with alternating signs. Scale by eight and choose differences 8 or 16 as above, and equal values off support. This global statement for the incidence family is separate from the 50 structural tests and does not apply to arbitrary coefficient dependencies. The barbell makes five sharp in this family.

The count columns are exact distinct energies, ordered colliding pairs, and maximum energy multiplicity. For the main hypothesis the cube enumeration was cross-validated independently against enumeration of all incidence-kernel vectors in {−1,0,1}^e: a range-two collision exists exactly when a nonzero such vector exists, by dividing coordinate differences by three. Number keys are exact encodings with radix n M²+1 (all digits are smaller and every integer key is <2^53).

```csv
id,n,e,rank,shape_signature,canonical_edges,cube2_distinct,cube2_ordered_collisions,cube2_max_mult,cube3_distinct,cube3_ordered_collisions,cube3_max_mult,kernel_sign_patterns,verdict
BT01,4,4,3,4:4:3:2222:0:1,02:03:12:13,15,2,2,78,6,2,2,PASS
BT02,4,5,4,4:5:4:2233:2:1,01:02:03:12:13,30,4,2,234,18,2,2,PASS
BT03,4,6,4,4:6:4:3333:4:3,01:02:03:12:13:23,54,24,3,658,174,6,6,PASS
BT04,5,5,4,5:5:4:12223:0:1,02:03:04:12:13,30,4,2,234,18,2,2,PASS
BT05,5,6,5,5:6:5:12234:2:1,01:02:03:04:12:13,60,8,2,702,54,2,2,PASS
BT06,5,6,5,5:6:5:22224:2:0,01:02:03:04:14:23,63,2,2,726,6,2,2,PASS
BT07,5,6,5,5:6:5:12333:2:1,01:02:04:12:13:23,60,8,2,702,54,2,2,PASS
BT08,5,6,5,5:6:5:22233:1:1,01:03:04:12:14:23,60,8,2,702,54,2,2,PASS
BT09,5,6,4,5:6:4:22233:0:3,02:03:04:12:13:14,54,24,3,648,174,3,6,PASS
BT10,5,7,5,5:7:5:22244:3:3,01:02:03:04:12:13:14,108,48,3,1944,522,3,6,PASS
BT11,5,7,5,5:7:5:13334:4:3,01:02:03:04:12:13:23,108,48,3,1974,522,6,6,PASS
BT12,5,7,5,5:7:5:22334:3:2,01:02:03:04:12:14:23,112,36,3,2022,354,3,6,PASS
BT13,5,7,5,5:7:5:23333:2:3,02:03:04:12:13:14:23,108,48,3,1944,522,3,6,PASS
BT14,5,8,5,5:8:5:23344:5:5,01:02:03:04:12:13:14:23,194,176,4,5448,2898,7,14,PASS
BT15,5,8,5,5:8:5:33334:4:5,01:02:03:04:13:14:23:24,194,176,4,5379,2898,4,14,PASS
BT16,5,9,5,5:9:5:33444:7:9,01:02:03:04:12:13:14:23:24,328,672,6,14097,18006,11,30,PASS
BT17,6,6,5,6:6:5:112224:0:1,02:03:04:05:12:13,60,8,2,702,54,2,2,PASS
BT18,6,6,5,6:6:5:112233:0:1,02:03:05:12:13:14,60,8,2,702,54,2,2,PASS
BT19,6,6,5,6:6:5:122223:0:1,02:04:05:14:15:23,60,8,2,702,54,2,2,PASS
BT20,6,6,5,6:6:5:222222:0:0,04:05:13:15:23:24,63,2,2,726,6,2,2,PASS
BT21,6,7,6,6:7:6:112235:2:1,01:02:03:04:05:12:13,120,16,2,2106,162,2,2,PASS
BT22,6,7,6,6:7:6:122225:2:0,01:02:03:04:05:14:23,126,4,2,2178,18,2,2,PASS
BT23,6,7,6,6:7:6:112244:2:1,01:02:03:05:12:13:14,120,16,2,2106,162,2,2,PASS
BT24,6,7,6,6:7:6:112334:2:1,01:02:04:05:12:13:23,120,16,2,2106,162,2,2,PASS
BT25,6,7,6,6:7:6:122234:2:1,01:02:04:05:14:15:23,120,16,2,2106,162,2,2,PASS
BT26,6,7,6,6:7:6:222233:2:0,01:02:05:15:23:24:34,128,0,1,2187,0,1,0,REFUTED
BT27,6,7,6,6:7:6:122234:1:1,01:03:04:05:12:14:23,120,16,2,2106,162,2,2,PASS
BT28,6,7,6,6:7:6:122234:2:0,01:04:05:12:13:14:23,126,4,2,2178,18,2,2,PASS
BT29,6,7,6,6:7:6:222233:1:0,01:04:05:13:15:23:24,126,4,2,2178,18,2,2,PASS
BT30,6,7,6,6:7:6:222224:1:1,02:03:04:05:14:15:23,120,16,2,2106,162,2,2,PASS
BT31,6,7,6,6:7:6:113333:2:1,02:03:05:12:13:14:23,120,16,2,2106,162,2,2,PASS
BT32,6,7,6,6:7:6:122333:1:1,02:04:05:12:13:14:23,120,16,2,2106,162,2,2,PASS
BT33,6,7,6,6:7:6:222233:0:1,03:04:05:12:14:15:23,120,16,2,2106,162,2,2,PASS
BT34,6,7,6,6:7:6:122333:2:1,03:05:12:13:14:23:24,120,16,2,2106,162,2,2,PASS
BT35,6,7,5,6:7:5:122234:0:3,02:03:04:05:12:13:14,108,48,3,1944,522,3,6,PASS
BT36,6,7,5,6:7:5:122333:0:3,02:04:05:12:14:15:23,108,48,3,1944,522,3,6,PASS
BT37,6,7,5,6:7:5:222233:0:2,03:04:05:13:15:23:24,112,36,3,2022,354,3,6,PASS
BT38,6,8,6,6:8:6:122245:3:3,01:02:03:04:05:12:13:14,216,96,3,5832,1566,3,6,PASS
BT39,6,8,6,6:8:6:113335:4:3,01:02:03:04:05:12:13:23,216,96,3,5922,1566,6,6,PASS
BT40,6,8,6,6:8:6:122335:3:2,01:02:03:04:05:12:14:23,224,72,3,6066,1062,3,6,PASS
BT41,6,8,6,6:8:6:222235:3:1,01:02:03:04:05:14:15:23,234,48,3,6264,606,3,6,PASS
BT42,6,8,6,6:8:6:113344:4:3,01:02:03:05:12:13:14:23,216,96,3,5922,1566,6,6,PASS
BT43,6,8,6,6:8:6:222334:3:1,01:02:03:05:15:23:24:34,236,40,2,6291,540,2,4,PASS
BT44,6,8,6,6:8:6:122344:3:2,01:02:04:05:12:13:14:23,224,72,3,6066,1062,3,6,PASS
BT45,6,8,6,6:8:6:122344:3:3,01:02:04:05:12:14:15:23,216,96,3,5832,1566,3,6,PASS
BT46,6,8,6,6:8:6:222334:2:1,01:02:04:05:13:15:23:24,234,48,3,6264,606,3,6,PASS
BT47,6,8,6,6:8:6:222244:2:2,01:03:04:05:12:14:15:23,225,68,4,6084,1008,4,8,PASS
BT48,6,8,6,6:8:6:222334:2:2,01:03:04:05:13:15:23:24,224,72,3,6066,1062,3,6,PASS
BT49,6,8,6,6:8:6:123334:3:2,01:03:05:12:13:14:23:24,224,72,3,6066,1062,3,6,PASS
BT50,6,8,6,6:8:6:223333:2:1,01:03:05:12:15:23:24:34,236,40,2,6291,540,2,4,PASS
```

## Standalone JavaScript replay (function body, run with Function(code)())

```js
const Pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,k)=>i!==k)).map(p=>[x,...p])):[[]];let cand=[];for(let n=4;n<=6;n++){let ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ed.push([i,j]);let ix=(i,j)=>ed.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));let maps=perms(Array.from({length:n},(_,i)=>i)).map(p=>ed.map(([i,j])=>1<<ix(p[i],p[j]))),seen=new Set();for(let mask=1;mask<(1<<ed.length);mask++){let e=Pop(mask);if(e<n||e>9||seen.has(mask))continue;let E=ed.filter((_,i)=>mask>>i&1),V=Array.from({length:n},()=>[]);for(let [i,j] of E){V[i].push(j);V[j].push(i);}let c=Array(n).fill(-1),q=[0],bp=true;c[0]=0;for(let k=0;k<q.length;k++)for(let j of V[q[k]]){if(c[j]<0){q.push(j);c[j]=1-c[q[k]];}else if(c[j]===c[q[k]])bp=false;}if(q.length!==n)continue;for(let m of maps){let v=0;for(let i=0;i<ed.length;i++)if(mask>>i&1)v|=m[i];seen.add(v);}let rank=n-(bp?1:0);if(e===rank)continue;let b4=0,t3=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=V[i].filter(x=>V[j].includes(x)).length;b4+=v*(v-1)/2;if(V[i].includes(j))t3+=v;}cand.push({n,e,rank,edges:E.map(x=>x.join('')).join(':'),k:[n,e,rank,V.map(a=>a.length).sort().join(''),t3/3,b4/2].join(':')});}}
let U=new Map();for(let a of cand)if(!U.has(a.k))U.set(a.k,a);let out=[...U.values()].sort((a,b)=>a.n-b.n||(a.e-a.rank)-(b.e-b.rank)||a.e-b.e||a.edges.localeCompare(b.edges)).slice(0,50);
const energy=(E,n,M)=>{let br=(M*M*n+1),B=Array.from({length:n},(_,i)=>br**i),h=new Map();function f(i,d){if(i===E.length){h.set(d,(h.get(d)||0)+1);return;}let w=B[E[i][0]]+B[E[i][1]];for(let j=1;j<=M;j++)f(i+1,d+j*j*w);}f(0,0);let pairs=0,max=0;for(let x of h.values()){pairs+=x*(x-1);max=Math.max(max,x);}return [h.size,pairs,max];};
const det=(E,n)=>{let c=Array(n).fill(0);let ps=0;function f(i){if(i===E.length){if(c.every(x=>x===0))ps++;return;}let [a,b]=E[i];for(let j=-1;j<=1;j++){c[a]+=j;c[b]+=j;f(i+1);c[a]-=j;c[b]-=j;}}f(0);return ps-1;};
return out.map((a,i)=>{let E=a.edges.split(':').map(x=>[+x[0],+x[1]]),M2=energy(E,a.n,2),M3=energy(E,a.n,3),s=det(E,a.n);if((s>0)!==(M2[1]>0))throw Error('replay mismatch');return {...a,id:'BT'+String(i+1).padStart(2,'0'),cube2:M2.join(':'),cube3:M3.join(':'),relations2:s,holds:s>0};});
```
