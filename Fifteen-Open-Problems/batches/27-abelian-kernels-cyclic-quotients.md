# Erdős–Gyárfás for abelian kernels with cyclic quotients 3 and 4

## Scope
Let G be finite, A◁G abelian. If G/A is cyclic order 3, every simple undirected Cayley graph of degree≥3 has a C4 or C8. If G/A is cyclic order 4, every such graph has a C4, C8 or C16. Connectivity is not necessary if known quotient-order ≤2 conclusions are used for generator subgroups whose image is proper. No priority claim or resolution of general Erdős–Gyárfás. See the [index-two case](20-abelian-index-two-power-cycles.md).

## Mixed and same-coset generators
If S⊂A use the ordinary abelian rectangle. If t∈S∩A and s∈S\A use the commutator [t,sts⁻¹]: four vertices 1,t,tu,u∈A for u=sts⁻¹ and the same four multiplied by s in the other coset, all distinct unless u=t^{±1}, where a square exists. This part is independent of index.

If p,q are distinct generators with the same image in G/A and that image has order >2, set a=qp⁻¹ and b=p⁻¹q in A, and use [a,b]=q p⁻¹ p⁻¹ q p q⁻¹ q⁻¹ p. Its A vertices are 1,a,ab,b; the two +coset vertices q,abp are distinct since b≠1; the two −coset vertices ap⁻¹,p⁻¹ are distinct since a≠1. If b≠a^{±1}, the four A vertices are distinct, giving C8. If b=a then p,q commute and there is a square with vertices 1,p,pq,q. If b=a⁻¹ then p²=q², giving square 1,p,p²,q. These squares have distinct vertices by their quotient images and p≠q. When quotient is C3, after the mixed case inversion swaps the two nontrivial cosets, so |S|≥3 guarantees such a p,q.

## Reduction to p,p⁻¹,t and non-involutive t
When quotient is C4 assume S generates the quotient (else use index 1 or 2), and S contains no generator in A by the mixed result. If one of the odd cosets contains two or more elements, the same-coset result handles it. Thus the odd cosets contain exactly p and p⁻¹, and some t maps to 2, by |S|≥3. Relabel +1 as the image of p. If t²≠1, p² and t² belong to A and commute. Their commutator word 00221133 (0=p,1=p⁻¹,2=t,3=t⁻¹) gives partial products 1,p,p²,p²t,p²t²,t²p,t²,t before returning to 1. Comparing only the vertices of each common quotient image, the only possible collisions are t²=1, t=p² or t=p⁻². The last two give a commuting square 1,p,pt,t, with four different quotient positions 0,1,3,2. Thus either C4 or C8 in this case.

## Involutive t, complete finite word table
Write t=a p² and z=p⁴, using additive notation inside A, and let α be conjugation by p. Then αz=z, α⁴ is the identity on A and t²=1 implies α²(a)=−a−z. Put b=α(a), so α³(a)=−b−z. Track a partial product (x p^j) in four cosets j=0,1,2,3 by x's coefficients on (a,b,z), starting from the identity. Multiplying by p increments j and adds z when crossing 3→0; multiplying by p⁻¹ decrements j and subtracts z on 0→3. Multiplying by t adds αʲ(a) and adds z when j≥2, then switches j→j+2 (mod 4). Different j never collide. The exact table, where a possible difference is listed up to negation, is:

```
word                  end position       all possible same-coset collisions (difference = 0)
0000200211112112      0                  z, a+2z, 2a+2z, a+z, 2a+z, a
20212120              2a+z               a−b, a
0000211211112002      0                  z, a+z, 2a+z, a, 2a, a−z
```
The first word gives C16 unless a listed relation vanishes. If z=0, p has order 4. If a=0, a+z=0, or a+2z=0, a is a multiple of z and t commutes with p, giving the square above. If 2a+z=0, use the second word to obtain C8; a=0 and a=b both force t to commute with p instead. If 2a+2z=0, use the third word. Its collisions z=0, a+z=0, 2a+z=0, or a=0 were handled; a−z=0 makes t commute with p. The only other collision is 2a=0, and together with 2a+2z=0 this forces 2z=0, hence p has order either 4 or 8. This exhausts the branches. Words list visited vertices before repeated endpoint and test simplicity, not merely closure.

## Prior and tests
Burkhart https://arxiv.org/html/2611.05060v1 Lemma 1.3 and Theorem 1.1 jointly cover plain existence when there is a normal Sylow 2-subgroup; since A has odd index if G/A=C3, A's characteristic Sylow 2-subgroup is such a subgroup. The direct bound C4/C8 above uses commutator patterns also present in his proof for a restricted odd-order family. For quotient C4, targeted searches did not locate the full theorem. Ghasemi–Varmazyar prior groups of orders 2p² or 4p, and Davis, *Abelian covers of a singly subdivided tetrahedron*, https://itsdavis.com/solved-conjectures/results/erdos-gyarfas-abelian-covers/proof/, are distinct scopes. The targeted result should not be claimed as settled priority or a novel bound for arbitrary abelian voltage covers.

The exact finite replay checked 60,894 cyclic-kernel generator cases (1,850 presentations): 5,800 square, 54,726 length 8, 368 length 16; 3,240 t involutions. The quotient-C4 subgroup cannot simply be replaced by an abelian index-2 subgroup: for m=15, α multiplication by 7, p⁴=z=5, t=a p² with a=2, G has order 60, A has odd order, and any index-two subgroup must be the preimage of C2; its conjugation on A includes α²•=4•, so not abelian. S={p,p⁻¹,t} is connected (a generates A); it is not bipartite since any homomorphism to C2 kills odd-order A and sends t to zero. DFS witnesses exactly zero rooted C4/C8, and 604 rooted undirected C16. This establishes that at degree three the C16 option is necessary for the new group class. No novelty or classification assertion for this individual graph.

## Exact replays (Node JS)
Symbolic table generation:
```js
function formal(w){
const a=[[1,0,0],[0,1,0],[-1,0,-1],[0,-1,-1]];
function step([j,x,y,z],g){if(g===0)return [(j+1)%4,x,y,z+(j===3)];if(g===1)return [(j+3)%4,x,y,z-(j===0)];return [(j+2)%4,x+a[j][0],y+a[j][1],z+a[j][2]+(j>=2)];}
let p=[[0,0,0,0]];for(const g of w)p.push(step(p.at(-1),+g));
const ds=new Set;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(p[i][0]===p[j][0]){let d=p[i].slice(1).map((u,k)=>u-p[j][k+1]);if(d.find(z=>z)<0)d=d.map(z=>-z);ds.add(d.join(','));}
return {w,total:p.at(-1),sameCosetDifferences:[...ds]};}
console.log(['0000200211112112','20212120','0000211211112002'].map(formal));
```

Cyclic-kernel finite check:
```js
function run(){const out={presentations:0,cases:0,square:0,eight:0,sixteen:0,involutions:0};
for(let m=2;m<=48;m++)for(let k=0;k<m;k++)if((k*k*k*k)%m===1)for(let z=0;z<m;z++)if((k*z-z)%m===0){
 const mod=x=>(x%m+m)%m,P=[1,k,k*k%m,k*k*k%m];out.presentations++;
 for(let a=0;a<m;a++){
const inv=mod(a+P[2]*a+z)===0,b=mod(k*a);let W;
if(!inv){if(a===0||mod(P[2]*a+z)===0)W='0213';else W='00221133';}
else{out.involutions++;
if(z===0)W='0000';
else if(a===0||mod(a+z)===0||mod(a+2*z)===0)W='0212';
else if(mod(2*a+z)===0){if(a===b)W='0212';else W='20212120';}
else if(mod(2*a+2*z)===0){
 if(mod(a-z)===0)W='0212';
 else if(mod(2*a)===0)W='00000000';
 else W='0000211211112002';
}else W='0000200211112112';
}
let i=0,x=0;const path=new Set;
for(const ch of W){const g=Number(ch);path.add(i*m+x);if(g===0){if(i===3)x=mod(x+z);i=(i+1)%4;}
if(g===1){if(i===0)x=mod(x-z);i=(i+3)%4;}
if(g===2){x=mod(x+P[i]*a+(i>=2?z:0));i=(i+2)%4;}
if(g===3){x=mod(x-P[(i+2)%4]*a-(i<2?z:0));i=(i+2)%4;}}
if(i||x||path.size!==W.length)throw Error(JSON.stringify({m,k,z,a,i,x,W}));
out.cases++;out[W.length===4?'square':W.length===8?'eight':'sixteen']++;
}}
return out;}
console.log(JSON.stringify(run()));
```

Sharpness direct enumeration, first returned object is the case in the text:
```js
function find(){let out=[];
for(let m=2;m<=48;m++)for(let k=0;k<m;k++)if((k*k*k*k)%m===1&&(k*k)%m!==1)for(let z=1;z<m;z++)if((k*z-z)%m===0){
 const mod=x=>(x%m+m)%m,P=[1,k,k*k%m,k*k*k%m];
 for(let a=1;a<m;a++)if(mod(a+P[2]*a+z)===0){
 function count(L){let n=0;function go(i,x,path){if(path.length===L){if((i===3&&mod(x+z)===0)||(i===1&&x===0)||(i===2&&mod(x+P[2]*a+z)===0))n++;return;}
const next=[[(i+1)%4,mod(x+(i===3?z:0))],[(i+3)%4,mod(x-(i===0?z:0))],[(i+2)%4,mod(x+P[i]*a+(i>=2?z:0))]];
for(const [j,y] of next){const key=j*m+y;if(!path.includes(key))go(j,y,[...path,key]);}}
go(0,0,[0]);return n/2;}
const c4=count(4),c8=count(8);if(!c4&&!c8){const c16=count(16);out.push({m,k,z,a,c4,c8,c16});if(out.length===10)return out;}
}}return out;}
console.log(JSON.stringify(find()));
```
