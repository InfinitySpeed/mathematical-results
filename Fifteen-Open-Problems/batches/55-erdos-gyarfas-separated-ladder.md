# Uniform dyadic-cycle certificate for a separated involutive ladder in a metabelian Cayley graph

Verified in exact integer arithmetic. This is a sufficient condition for Erdős–Gyárfás, not the general conjecture. The literature comparison included Burkhart's primary preprint https://arxiv.org/html/2611.05060v1 (odd order or normal Sylow 2 subgroup; the odd-order symmetric figure-eight does not directly apply to the cubic ladder), and Davis https://itsdavis.com/solved-conjectures/results/erdos-gyarfas-abelian-covers/proof/ (different base, similar collision method). No priority claim.

**Theorem.** Suppose G has an abelian normal subgroup A with abelian quotient, p,t are elements, t²=1, and the 14 elements p^i t^e for 0≤i≤6 and e=0,1 have distinct images in G/A. Then Cay(G,{p,p^-1,t}) has a simple cycle of length 4, 8, 16 or 32. The assumption holds for independent generating projections in C_m × C2 for every m≥7, and in cyclic C_m with generating p and half-turn t for every even m≥14. It suffices that the indicated graph is a subgraph.

**Coordinates.** Put T=conjugation by p on A, t_i=p^i t p^-i, x=t_0 t_1∈A. Then t_i t_0=−Σ_(0≤j<i)T^j x in additive notation, by telescoping. Conjugation by t_0 negates each t_i t_0 because t_i and t_0 are involutions. In a walk, express the current state as v t_0^e p^i. Multiplication on the right by p or p^-1 changes level by +1 or −1; multiplication by t changes e and adds ±Σ_(0≤j<i) T^j x, with sign alternating according to e. Closure means return to starting level and parity with zero translation, and repeated vertices require equal (level, parity) by hypothesis. Changing the sign of all translation values throughout changes no conclusion.

**Certificate words.** For a digit string giving levels, start at that first level with parity zero. At each listed level take one t-step, then move monotonically to the next listed level via p or p^-1, including the cyclic return to the initial level. Translating a basepoint changes neither closure nor simplicity. Let P=1+T+T². The following three have length 32 and zero net translation formally. The list is exactly the possible same-level/same-parity collision differences, up to sign:

- 03653056: P x, T⁵x, (P+T⁵)x, (P−T⁵)x.
- 63013610: T³P x, x, (T³P+1)x, (T³P−1)x.
- 15610650: x, T⁵x, (1+T⁵)x, (1−T⁵)x.

If x=0, the quotient rectangle from levels 0 to 1 lifts to C4. If Px=0, the quotient rectangle from levels 0 to 3 lifts to C8. The base rectangles are simple by the 14-position hypothesis. Otherwise x and Px, hence their T-translates, are nonzero. If the first two 32-words both collide, Px=s T⁵x and T³Px=s' x for signs s,s', so T⁸x=u x where u=s s'. If the third word also collides, T⁵x=q x for a sign q; using 5·5−8·3=1 gives Tx=q u x. If Tx=x, (3−s)x=0; the 4-rectangle lifts to a simple cycle of length 4 times the order of its voltage x, which is 1, 2 or 4. If Tx=−x, take the literal step word 0000212021121212, where 0=p, 1=p^-1, 2=t. This stays within levels 0–4, closes when Tx=−x, and all same-projection collision differences are ±x. Thus it is a simple C16. These alternatives exhaust all possibilities.

**Exact replay.** JavaScript (Node). The independent enumeration below emits the signed collision vectors and checks closure; for the last word it reduces using Tx=−x.

```js
function steps(w){const a=[...w].map(Number);let v='';for(let j=0;j<a.length;j++){let d=a[(j+1)%a.length]-a[j];v+='2'+(d>0?'0':'1').repeat(Math.abs(d))}return [a[0],v];}
function profile(start,w,alt=false){let i=start,e=0,z=Array(6).fill(0),walk=[];for(let a of w){walk.push([i,e,z.slice()]);if(a==='2'){for(let k=0;k<i;k++)z[k]+=e?-1:1;e^=1;}else i+=a==='0'?1:-1;}let val=a=>alt?[a.reduce((s,v,j)=>s+(-1)**j*v,0)]:a;if(i!==start||e||val(z).some(Boolean))throw Error('not closed');let out=new Set();for(let j=0;j<walk.length;j++)for(let k=0;k<j;k++){let [p,q,b]=walk[j],[r,s,c]=walk[k];if(p!==r||q!==s)continue;let d=val(b.map((v,l)=>v-c[l]));if(!d.some(Boolean))throw Error('generic collision');if(d.find(v=>v)<0)d=d.map(v=>-v);out.add(d.join(','));}return [...out].sort();}
for(let w of ['03653056','63013610','15610650']){let [i,v]=steps(w);console.log(w,v.length,profile(i,v))}
console.log('period2',profile(0,'0000212021121212',true));
```

Notice this proof uses no bound on |G|. It does not apply to all generating supports, to low-length projection overlap, or to noninvolutive t.

This is one analytic structural hypothesis tested; the collision vectors are proof cases, not extra hypotheses.
