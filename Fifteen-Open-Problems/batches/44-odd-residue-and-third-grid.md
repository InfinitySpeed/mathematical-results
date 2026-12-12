# Odd residue degrees for symmetric Legendre pairs, and a third-integral spherical exclusion

## #2: stronger prime-adic sieve for symmetric Legendre pairs

In a length-n symmetric binary Legendre pair (n odd), the standard Fourier identity makes 2n+2 a sum of two squares in the real cyclotomic integer ring at each nontrivial frequency of order q dividing n. See [the preceding Fourier derivation](38-parallel-hadamard-spherical.md) and [the standard Legendre-pair setup](https://www.ricam.oeaw.ac.at/files/reports/21/rep21-01.pdf).

For any prime p≡3 mod 4 with v_p(n+1) odd, let f be the least positive integer with p^f≡±1 mod q for some q≥3 dividing n. **If f is odd, this excludes a symmetric pair.** Since p does not divide q, use a primitive q-th root ζ over the algebraic closure of F_p. Its trace ζ+ζ⁻¹ has Frobenius degree exactly f: trace equality is equivalent to equality up to inversion of its two quadratic roots. All distinct trace roots remain simple in characteristic p, so the trace lifts by Hensel to the ring of integers of the unramified p-adic extension of degree f. Its residue field has p^f≡3 mod 4 elements, where −1 is nonsquare. For any two local integers U,V, a nonzero sum U²+V² has even valuation: divide by the smaller common p-power, at least one normalized input is a unit, and then the normalized squares cannot cancel modulo p. This contradicts the odd valuation of 2n+2. The preceding congruence p≡±1 mod q was only f=1.

Among odd n≤1337 the exact arithmetic screen excludes 340 lengths, up from 161 (+179) in this symmetric ansatz. Examples newly excluded include (n,p,q,f)=(11,3,11,5), (23,3,23,11), (77,3,7,3). This does not exclude asymmetric Legendre pairs and does not settle any general Hadamard order.

```js
function oddDegree311(N){
const fac=n=>{let ff=[];for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){n/=p;e++;}ff.push([p,e]);}if(n>1)ff.push([n,1]);return ff;};
let only=[],old=0,newN=0;for(let n=3;n<=N;n+=2){let P=fac(n+1).filter(([p,e])=>p%4===3&&(e&1));let a=false,b=false;let info=null;
 for(let q=3;q<=n;q+=2)if(n%q===0)for(let [p,e] of P){
  let r=1,f=0;do{r=r*p%q;f++;}while(r!==1&&r!==q-1);
  if(f===1)a=true;if(f&1){b=true;if(!info)info=[n,p,q,f]}
 }
 old+=a;newN+=b;if(b&&!a)only.push(info);
}
return {old,newN,only};
}
const r=oddDegree311(1337);
if(r.old!==161||r.newN!==340)throw Error("replay discrepancy");
console.log({old:r.old,newN:r.newN,additional:r.only.length,first:r.only.slice(0,5)});
```

## #5: no point of the third-integral lattice can be appended even to the 5,346-point core

Use [Cohn–Li §3](https://arxiv.org/html/2411.04916v3) with norm² 8 and cap 4. Keep just the 5,346-point core (4,320 equator vectors, both poles, and the 1,024 cross vectors at height ±√2), a subset of the 5,730 construction. The poles impose |z|≤√2. If coordinates lie in (1/3)Z, the scaled height z₃=3|z| is in {0,1,2,3,4}; put y_i=3|x_i| on the 16 remaining coordinates. Then Σy_i²=72−z₃². The 480 two-coordinate vectors impose y_i+y_j≤6. On each size-eight support of the equator, the odd minus-sign requirement imposes Σy_i−2min(y_i)≤12; on each six-coordinate cross support it imposes ≤floor(12−z₃√2), since both vertical signs occur. Taking candidate signs all positive minimizes these two maximum inner products simultaneously; failure for that candidate profile rules out all of its signings.

Row/column permutations act transitively and preserve all 46 supports, so put a maximal component A in position (0,0). Every remaining component is an integer between zero and min(A,6−A), and 0≤A≤6. Branch on all assignments satisfying the norm, with exact necessary support-bound pruning: if some coordinates are assigned, put the unique negative sign at the smallest assigned magnitude for lower bound T−2m (T is the assigned sum), or at any unassigned coordinate for lower bound T−M where M is their maximum possible magnitude. At a complete assignment the full signed maximum is tested. Using these bounds rejects every case at all five heights; exact replay visited **3,826,786** partial assignment nodes. No real-coordinate maximality and no kissing-number improvement follow, because existing gains use non-third-integral coordinates.

```js
function sphereThird311(){
const P=Array.from({length:16},(_,i)=>i),pop=x=>{let u=0;while(x){x&=x-1;u++}return u;};let S=new Set();
for(let R=1;R<16;R++)for(let C=1;C<16;C++)if(pop(R)===2&&pop(C)===2){let m=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(((R>>i)^(C>>j))%2===0)m|=1<<(4*i+j);S.add(m);}
for(let R=1;R<16;R++)if(pop(R)===2){let a=0,b=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(R>>i&1)a|=1<<(4*i+j);if(R>>j&1)b|=1<<(4*i+j);}S.add(a);S.add(b);}
const C=[];
for(let i=0;i<4;i++)for(let j=0;j<4;j++){let m=0;for(let r=0;r<4;r++)for(let c=0;c<4;c++)if((r===i)!==(c===j))m|=1<<(4*r+c);C.push(m)}
const support=[...S,...C].map(m=>P.filter(i=>m>>i&1));
const at=P.map(i=>support.flatMap((s,id)=>s.includes(i)?[id]:[]));
const out=[];
for(let z=0;z<=4;z++){
 let nodes=0,full=0,witness=null;
 const caps=[12,10,9,7,6]; // floor(12 − z√2) exactly for the five integers
 for(let A=0;A<=6&&!witness;A++){
 let M=Math.min(A,6-A),goal=72-z*z-A*A;if(goal<0||goal>15*M*M)continue;
 const x=Array(16).fill(0),T=Array(46).fill(0),K=support.map(a=>a.length),mi=Array(46).fill(M+1);
 function go(i,rem){
  nodes++;if(!rem&&i===16){full++;witness=x.slice();return;}
  if(i===16||rem<0||rem>(16-i)*M*M)return;
  for(let a=(i===0?A:0);a<=(i===0?A:Math.min(M,Math.floor(Math.sqrt(rem))))&&!witness;a++){
    x[i]=a;let old=[],ok=true;
    for(let j of at[i]){old.push(mi[j]);mi[j]=Math.min(mi[j],a);T[j]+=a;K[j]--;
      // Already assigned minus-coordinate, or use an unassigned minus and drop its magnitude (at most M).
      let low=T[j]-2*mi[j];if(K[j])low=Math.max(low,T[j]-M);
      if(low>(j<30?12:caps[z]))ok=false;
    }
    if(ok){if(i===0)go(1,rem);else go(i+1,rem-a*a);}
    at[i].forEach((j,k)=>{T[j]-=a;K[j]++;mi[j]=old[k];});
  }
 }
 go(0,goal);
 }
 out.push({z,nodes,full,witness});
}
return {equator:S.size,cross:C.length,out};
}
const s=sphereThird311();
if(s.equator!==30||s.cross!==16||s.out.some(t=>t.full)||s.out.reduce((u,t)=>u+t.nodes,0)!==3826786)throw Error("replay discrepancy");
console.log(s);
```
