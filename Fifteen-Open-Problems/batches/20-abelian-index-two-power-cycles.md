# Erdős–Gyárfás for abelian-index-two groups: a cycle-length bound

## Theorem
Let G be a finite group with an abelian subgroup A of index two. Every simple undirected Cayley graph Cay(G,S) for inverse-closed identity-free S with |S|≥3 contains a simple cycle of length 4, 8, or 16. If |S|≥4, 4 or 8 suffices. Connectivity is not necessary.

A is normal. If S⊂A, choose t,u∈S with u≠t^{±1}; the usual 4-cycle in the abelian subgroup works. If t∈S∩A and s∈S\A, put u=sts^-1. When u=t use the commuting square t s t^-1 s^-1; when u=t^-1 use t s t s^-1. Both squares have two distinct vertices in each of two cosets. Otherwise the commutator [t,sts^-1] expands to the length-eight word t s t s^-1 t^-1 s t^-1 s^-1. Its partial products before closure lie at 1,t,tu,u in A and at t s,tu s,u s,s in the other coset, all distinct because t,u are nonidentity and u≠t^{±1}. The mixed argument in fact needs only A abelian normal and s outside it, of arbitrary index.

If S⊂G\A, choose any representative r of that coset and write the generators as a_i r. Cross edges identify the graph with the abelian Haar graph on A and A r with shifts a_i, regardless of the conjugation action and square of r. Three shifts, after normalization 0,a,b, restrict to cubic honeycomb toroidal connected components on the group <a,b>. Either there is a C4 or girth is 6: word 012012 never collides for three distinct shifts because differences between positions of equal parity are ±a, ±b, ±(a−b). Šparl (JGT 2022), https://doi.org/10.1002/jgt.22747, gives the precise identification of connected cubic generalized-dihedral reflection Cayley graphs with honeycomb tori (an abelian three-shift Haar graph has that Cayley representation, taking inversion on its underlying subgroup). Gebendorfer's prior deposited theorem https://doi.org/10.5281/zenodo.18349779 then supplies C8 or C16; alternatively use our prior finite lattice replay, not an original covered family.

With four shifts and no C4 their directed nonzero differences are distinct: a collision between distinct ordered pairs gives two common neighbors of a pair of vertices in one part. For pairwise distinct shifts a,b,c,d, set x=a−b and y=c−d. The alternating word a b c d b a d c closes; even positions 0,x,x+y,y are distinct by the Sidon property. Odd positions a,x+c,a+y,c are distinct because their six pairwise differences up to sign are b−c,y,a−c,d−b,x,a−d. Thus C8 occurs with no prerequisites beyond four shifts and absence of C4.

## Status and strict examples
This is an explicit synthesis over the stated prior EG families (ordinary dihedral, generalized quaternion, semidihedral, order p³, 2p² or 4p, odd-order, nilpotent, and cubic honeycomb). Priority not established. Closely related Burkhart (https://arxiv.org/html/2611.05060v1, proof of Theorem 1.1 special case (4)) already uses exactly the commutator and partial-products pattern in an odd-order field-affine setting. Elder et al., *Finite Groups with Geodetic Cayley Graphs*, https://arxiv.org/abs/2406.00261, Theorem 5.4, treats the same full index-two family but for a different property (only complete Cayley graphs can have unique geodesics); it does not assert this cycle theorem. A mixed order-70 group C5×D14, nonnilpotent and with center of order 5, lies outside ordinary/generalized dihedral over an abelian subgroup of order 35, and outside numerical named orders previously cited. Use t of order 35 and s an involution acting as identity modulo 5 and inversion modulo 7; S={t,t^-1,s}. Exact DFS: zero rooted 4-cycles, four rooted 8-cycles. This demonstrates that C4 alone does not suffice in the mixed proof, not that this specific graph was unpublished. The 16 bound can also be necessary in degree three: cyclic shifts 0,1,10 modulo 101 have exact rooted counts C4=0, C8=0, C16=144. This latter ordinary-dihedral example is not claimed new.

## Replays
The mixed-case check tests all pairs of a nonidentity translation and a coset element in cyclic-kernel presentations with m≤40, k²=1 and k c=c. We count presentations (often duplicate abstract groups) and generator pairs, not independent mathematical hypotheses. 928,988 pairs across 1,142 presentations; 728,106 commuting square, 60,834 inversion square, 140,048 C8. The four-shift check enumerates 237,336 4-subsets in cyclic groups of order 4–32, 97,828 with all 12 directed differences distinct; the same eight-word is simple in all of them. These checks complement, not replace, the proof for arbitrary A.

```js
function run(){const out={groups:0,pairs:0,c4commute:0,c4invert:0,c8:0,nonsplitPresentation:0};
for(let m=2;m<=40;m++)for(let k=0;k<m;k++)if((k*k)%m===1)for(let c=0;c<m;c++)if((k*c-c)%m===0){
const mod=x=>(x%m+m)%m;
const mul=([a,b],[x,y])=>[mod(a+(b?k*x:x)+c*b*y),b^y];
const inv=([a,b])=>[mod(b?-k*(a+c):-a),b];
const key=([a,b])=>a+m*b; const id=[0,0];out.groups++;if(c)out.nonsplitPresentation++;
for(let x=1;x<m;x++)for(let y=0;y<m;y++){const t=[x,0],s=[y,1],T=inv(t),S=inv(s),u=mul(mul(s,t),S);let w;
if(key(u)===key(t)){w=[t,s,T,S];out.c4commute++;}
else if(key(u)===key(T)){w=[t,s,t,S];out.c4invert++;}
else{w=[t,s,t,S,T,s,T,S];out.c8++;}
let z=id;const v=[];for(const z1 of w){v.push(key(z));z=mul(z,z1);}
if(key(z)!==0||new Set(v).size!==w.length)throw Error('non-simple or nonclosed word');
out.pairs++;
}}
const m=35,k=6,c=0; // 6 ≡ 1 mod 5 and −1 mod 7.
const mod=x=>(x%m+m)%m,mul=([a,b],[x,y])=>[mod(a+(b?k*x:x)+c*b*y),b^y];
const A=[[1,0],[34,0],[0,1]],key=([x,b])=>x+b*m;function cycles(L){let n=0;function go(v,p){if(p.length===L){if(A.some(a=>key(mul(v,a))===0))n++;return;}for(const a of A){const u=mul(v,a),q=key(u);if(!p.includes(q))go(u,[...p,q]);}}go([0,0],[0]);return n/2;}
out.witness70={rooted4:cycles(4),rooted8:cycles(8)};return out;}
console.log(JSON.stringify(run()));
```

```js
function run(){let all=0,sidon=0;for(let m=4;m<=32;m++)for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)for(let c=b+1;c<m;c++)for(let d=c+1;d<m;d++){all++;let B=[a,b,c,d],D=new Set;const mod=x=>(x%m+m)%m;
for(const r of B)for(const s of B)if(r!==s)D.add(mod(r-s));
if(D.size!==12)continue;sidon++;const I=new Set;let x=0,W=[a,b,c,d,b,a,d,c];for(let j=0;j<8;j++){I.add((j%2)*m+x);x=mod(x+(j%2?-1:1)*W[j]);}if(x!==0||I.size!==8)throw Error('bad word');}return {all,sidon};}
console.log(JSON.stringify(run()));
```

```js
function count(m,B,L){const mod=x=>(x%m+m)%m;let n=0;function go(v,p){if(p.length===L){if(B.some(a=>mod((v%m)-a)===0))n++;return;}const odd=v>=m;for(const a of B){const w=odd?mod(v-m-a):m+mod(v+a);if(!p.includes(w))go(w,[...p,w]);}}go(0,[0]);return n/2;}
console.log([4,8,16].map(L=>[L,count(101,[0,1,10],L)]));
```

### Independent direct graph check

A separately written program constructs actual graph adjacencies for sampled inverse-closed sets, and searches rooted simple cycles by depth first search rather than using the witness words. It found a dyadic cycle in all 5,511 tested generator sets, including 2,053 genuinely nonsplit presentations (none of the other coset squares to the identity). All 12 cases needing length 16 in this check were three-shift cases. The theorem itself is analytic.

```js
console.log(Function("\nfunction go(){\n let st=904618;const rand=n=>((st=(Math.imul(st,1664525)+1013904223)>>>0)>>>8)%n;\n let totals={tries:0,mixed:0,nonsplit:0,allOutside:0,zero:0,C4:0,C8:0,C16:0};\n for(const n of [4,6,8,9,10,12,14,15,16,18,20,21,24,28,30]){\n  for(let u=1;u<n;u++)if(u*u%n===1)for(let z=0;z<n;z++)if(u*z%n===z){\n   const mult=(a,b)=>((a%n+(a>=n?u:1)*(b%n)+(a>=n&&b>=n?z:0))%n)+((a>=n)!==(b>=n)?n:0);\n   const inv=Array.from({length:2*n},(_,a)=>Array.from({length:2*n},(_,b)=>b).find(b=>mult(a,b)===0));\n   let split=Array.from({length:n},(_,a)=>a+n).some(a=>mult(a,a)===0);\n   for(let q=0;q<15;q++){\n    let S=new Set;for(let i=0;i<2+q%3;i++){let s=1+rand(2*n-1);if(q%3===0)s=n+rand(n);S.add(s);S.add(inv[s]);}\n    if(S.size<3)continue;\n    const A=Array.from({length:2*n},(_,x)=>[...S].map(y=>mult(x,y)));\n    function cyc(L){const seen=new Uint8Array(2*n);seen[0]=1;function dfs(x,j){if(j===L-1)return A[x].includes(0);for(const y of A[x])if(!seen[y]){seen[y]=1;const ok=dfs(y,j+1);seen[y]=0;if(ok)return true;}return false;}return dfs(0,0);}\n    const mixed=[...S].some(x=>x<n)&&[...S].some(x=>x>=n);\n    const out=[...S].every(x=>x>=n);\n    let L=cyc(4)?4:cyc(8)?8:cyc(16)?16:null;\n    if(!L)throw Error('no EG witness');\n    if(L===16&&(!out||S.size>=4))throw Error('sharpen');\n    totals.tries++;totals.mixed+=Number(mixed);totals.nonsplit+=Number(!split);totals.allOutside+=Number(out);totals['C'+L]++;\n   }\n  }\n }\n return totals;\n}\nreturn go();")());
```
