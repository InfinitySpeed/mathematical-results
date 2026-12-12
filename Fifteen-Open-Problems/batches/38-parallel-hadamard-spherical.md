# A prime-adic obstruction to symmetric Legendre pairs

Let n be odd and let A,B be length-n symmetric (palindromic cyclically, A_j=A_{−j} and B_j=B_{−j}) sign sequences with the Legendre-pair autocorrelation identity. Then at each nontrivial n-th-root frequency the squared Fourier magnitudes add to 2n+2 (Fourier transform of total PAF with 2n at zero and −2 elsewhere). Since the sequences are symmetric, both Fourier values themselves are real under the complex embedding, and at a primitive q-th root ζ (q≥3 divides n) their exact values lie in Z[ζ+ζ⁻¹]. See [Kotsireas et al.](https://www.ricam.oeaw.ac.at/files/reports/21/rep21-01.pdf) for the standard autocorrelation/DFT formulation.

**General obstruction.** If a prime p≡3 mod 4 divides n+1 to odd valuation, and p≡±1 mod q for some q≥3 dividing n, no such symmetric pair can exist. Since p is coprime to n, choose a primitive q-th root in F_p when p≡1, or F_{p²} when p≡−1. Its sum with its inverse belongs to F_p and is a simple root of the minimal polynomial of ζ+ζ⁻¹ modulo p. Indeed the primitive q-th roots are distinct in characteristic p, and their traces identify only inverse pairs. Hensel lifting gives a ring map Z[ζ+ζ⁻¹]→Z_p. Over Z_p, a sum of two squares has even p-adic valuation: after factoring the lesser common p-power, at least one summand is a unit and −1 is nonsquare, so no additional valuation occurs. But 2n+2 has odd valuation since p is odd. This contradiction only excludes the symmetric subclass, not general Legendre pairs or general Hadamards.

**Order 2676.** A bordered two-circulant construction from a Legendre pair would use n=1337. Here q=7, p=223, v_p(2n+2)=1, and p≡−1 mod 7. A completely explicit modular replay is available: the cubic of r=ζ+ζ⁻¹ is r³+r²−2r−1 and r=7674 is a root modulo 223². Under this substitution the sum of the two squares would be 2676 mod 223². Modulo 223 both values must be zero, hence their squares vanish modulo 223², contradiction. No assertion about asymmetric sequences or any other construction. The general screen meets 161 odd lengths n≤1337; these are tests of this subclass only, not a count of previously open orders solved.

```js
function symLegTest(N){
 const fac=n=>{let ff=[];for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){n/=p;e++;}ff.push([p,e]);}if(n>1)ff.push([n,1]);return ff;};
 let out=[];for(let n=3;n<=N;n+=2){
  let P=fac(n+1).filter(([p,e])=>p%4===3&&(e&1));const V=[];for(let q=3;q<=n;q+=2)if(n%q===0){const f=P.find(([p])=>p%q===1||p%q===q-1);if(f)V.push({q,p:f[0]});}
  if(V.length)out.push({n,w:V[0],count:V.length});
 }return out;
}
const all=symLegTest(1337), r=7674n,p=223n;
if(all.length!==161||all.at(-1).n!==1337||(r**3n+r*r-2n*r-1n)%(p*p)!==0n||2676n%(p*p)===0n)throw Error("replay discrepancy");
console.log({qualified:all.length,last:all.at(-1)});
```

---

# No half-integral site can extend the fixed dimension-17 construction

Use the physical coordinate scale of [Cohn–Li §3](https://arxiv.org/html/2411.04916v3): squared vector norm 8, inner-product cap 4, and retain all 4,320 equatorial vectors and both poles. The poles impose |z|≤√2. If a candidate point lies in the lattice (1/2)Z¹⁷, let y_i=2|x_i| on the 16 equatorial coordinates and let z₂=2|z|. Then z₂∈{0,1,2} and Σy_i²=32−z₂². The 480 two-coordinate equatorial vectors enforce y_i+y_j≤4 for distinct i,j.

The 3,840 remaining equatorial vectors have 30 fixed 8-coordinate supports, each with all odd-negative signings. For a fixed magnitude profile, taking all candidate signs positive gives the least possible maximum dot product on every support simultaneously: whenever the candidate signs on a given support already have odd parity, the match achieves the whole sum; otherwise it achieves the sum minus twice the smallest magnitude (and zeros are harmless). Thus any compatible signed pattern requires Σ_{i∈S} y_i−2min_{i∈S} y_i≤8 for each support. This excludes every three-height magnitude profile in exact enumeration; no need to test signs or the later extra 1,408 points.

Exact case counts for z₂=0,1,2: 1,814,670, 1,926,288, 2,415,660 magnitude profiles, zero feasible in each. For additional control, equator alone also rejects all 2,206,080 profiles at z₂=3, and permits examples at z₂=4 and 5, which the poles exclude. The enumeration is complete because if max y≤2 only counts of entries 1 and 2 matter; if max y=3 all other entries are 0 or 1; if max y=4 all other entries are zero; no larger coordinate is possible. It is an obstruction to appending half-integral points without changing the existing configuration, not a proof of maximality over real points or a new kissing bound. The published lower bound is 5,730; the [recent catalogue](https://leapsinbounds.org/constants/kissing-number-17/) lists a preprint upper bound of 10,974, not independently replayed here.

```js
function sphereHalf301(){
const N=65536,full=N-1,pop=new Uint8Array(N);
for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
let S=new Set();
for(let R=1;R<16;R++)for(let C=1;C<16;C++)if(pop[R]===2&&pop[C]===2){let m=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(((R>>i)^(C>>j))%2===0)m|=1<<(4*i+j);S.add(m);}
for(let R=1;R<16;R++)if(pop[R]===2){let a=0,b=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(R>>i&1)a|=1<<(4*i+j);if(R>>j&1)b|=1<<(4*i+j);}S.add(a);S.add(b);}
const A=Array.from(S), bag=Array.from({length:17},()=>[]);
for(let i=0;i<N;i++)bag[pop[i]].push(i);
function near(){
 const out=[];
 for(let z=0;z<=5;z++){
  let target=32-z*z,count=0,good=0,witness=null;
  function verify(P,Q,T,U){
   count++;
   for(let s of A){let a=pop[s&P],b=pop[s&Q],c=pop[s&T],d=pop[s&U];let low=a+b+c+d<8?0:a?1:b?2:c?3:4;if(a+2*b+3*c+4*d-2*low>8)return;}
   good++;if(!witness)witness={P,Q,T,U};
  }
  for(let k=0;k<=8;k++){let l=target-4*k;if(l<0||l+k>16)continue;
   for(let Q of bag[k]){let h=full^Q;if(bag[l].length<2**(16-k)){for(let P of bag[l])if(!(P&Q))verify(P,Q,0,0);}else{
    for(let P=h;;P=(P-1)&h){if(pop[P]===l)verify(P,Q,0,0);if(!P)break;}
   }}
  }
  let l=target-9;if(l>=0&&l<=15)for(let k=0;k<16;k++)for(let p of bag[l])if(!(p&(1<<k)))verify(p,0,1<<k,0);
  if(target===16)for(let k=0;k<16;k++)verify(0,0,0,1<<k);
  out.push({z,count,good,witness});
 }
 return {supports:A.length,out};
}
return near();
}
const r=sphereHalf301();
if(r.supports!==30||r.out.slice(0,4).some(t=>t.good!==0)||!r.out[4].good||!r.out[5].good)throw Error("replay discrepancy");
console.log(r);
```
