# Perfect cuboid: complete prime-local exceptions and their limits

## literature review (before experiments)

A perfect cuboid has positive rational sides a,b,c and rational four diagonal lengths, equivalently positive integer lengths after clearing denominators. This exact problem is independent of the fifteen and no accepted complete solution was found in the checked primary literature. Cipollini, https://arxiv.org/abs/2609.14526 (Sep 2026), excludes all 2,040 admissible master fibers m≤100, using Peschmann's earlier result https://arxiv.org/abs/2604.28072 and reduction https://arxiv.org/abs/2604.09328 . The scope is expressly bounded fibers. Paulsen https://www.cambridge.org/core/services/aop-cambridge-core/content/view/07722A7F85568D37E8A8AEC20E184B06/S0004972717000697a.pdf is a distinct number-field solvability result. Plick, INTEGERS 17 (2017), https://math.colgate.edu/~integers/r3/r3.pdf and earlier Glasnik https://web.math.pmf.unizg.hr/glasnik/50.2/50%282%29-02.pdf already record the familiar mandatory prime divisors of products of integer lengths. In particular don't advertise rediscovery of those small primes as a new divisibility condition. We prove/test completeness of two finite-field exception lists, a stronger all-seven distinction refinement, and genuinely local shadowing only. No rational cuboid construction or record claim.

## Statement and results

For prime p, define an **all-unit** local pattern to mean a pattern over F_p with the three side lengths and four diagonals all nonzero modulo p, and valid squared diagonal equations; define **all-distinct** to require in addition that all seven squared lengths are pairwise distinct modulo p. An all-unit pattern exists for every prime except
[
  2,3,5,7,11,13,17,19,29,37.
]
An all-distinct pattern exists for every prime except that same set together with 23 and 31. In fact at those two extra primes even the three side squares cannot be pairwise distinct; prime 41 is the first with all-distinct, e.g. a,b,c≡1,2,14. These are statements on local patterns, not that any actual cuboid realizes all their possibilities.

When every length is a p-adic unit, define D to be the product of all 21 pair differences of the seven squared lengths. At p=23 the minimum valuation v_p(D) is exactly 3, at 31 it is exactly 2. Thus for an actual perfect cuboid all of whose lengths are units at the specified prime, the corresponding valuations are necessary. They are sharp **locally**, not claimed globally. Explicit sharp p-adic side prefixes are (a,b,c)=(1,24,5) at 23 and (1,32,7) at 31. Each case lifts with these same rational side values to all four square roots in Q_p; a rational square root is not asserted.

### Proof of completeness above the finite table

Normalize a=1 in odd characteristic. Choose a b for which x=b²≠0,1, 1+x≠0, and 1+x is a square. From solutions s²−b²=1 parameterized by (s−b,s+b)=(u,u^(−1)), u∈F_p^*, at most 8 choices are excluded by b=0, b=±1 or s=0; so such a b exists once p>9. In c, use f_1=c²+1,f_2=c²+x,f_3=c²+1+x. Their constants are nonzero and mutually distinct; all products of nonempty subsets are squarefree of degrees 2,4,6 over algebraic closure. With χ the quadratic character set
[
 T=\sum_{c\in F_p}\prod_{i=1}^3(1+\chi(f_i(c))).
]
Each degree-two singleton sum is exactly −1, by the same hyperbola count applied to y²−c²=constant. Weil’s character-sum bound for squarefree nonsquares (standard finite-field curve bound) gives for the other subsets magnitudes ≤3√p for each of three quartics and ≤5√p for the sextic. Therefore T≥p−3−14√p. The four c-varying squared lengths have form c²+v, v∈{0,1,x,1+x}, mutually distinct; the three fixed values {1,x,1+x} likewise. To obtain all seven nonzero and distinct, remove at most eight roots of c²+v=0 and at most twenty-four roots of c²+v=u for fixed u among the three constants. Each removed c contributes at most 8 to T. For p≥607, p−3−14√p−256>0 (strict at 607 and increasing thereafter), hence a fully distinct good c exists. The exact two-independent finite enumeration of every odd prime through 607 handles the rest. The proof also gives normalized all-unit and all-distinct **ordered squared side-pair counts** p²/64+O(p^(3/2)): there are p/2+O(1) valid choices of signed b (fixed exclusions only), and for each, p/8+O(√p) signed choices of c by the same character-sum expansion with bounded exclusions. Divide by four for signs. All-unit choices excluded by b²=1, b=0 or 1+b²=0 are O(p) or disallowed, and do not change this estimate.

### Sharp coincidence valuations

For the all-unit case at 23 and 31, normalize a=1. The squared side multisets after common square scaling and permutation are exactly:
- mod 23: (1,1,1) and (1,1,2);
- mod 31: (1,1,x), x∈{7,8,18}.

Direct exhaustive squared-pair counts are 4 and 9 respectively (ordered pairs after fixing first squared side 1, but before projectivizing arbitrary sign). The table shows that at 23, among signed normalized (b,c) residues, 12 patterns have three pair coincidences among the seven squared lengths, and four have six. At 31 the 36 patterns all have precisely two. Every coincidence contributes valuation at least one to D. Exact mod-p² examples (1,24,5), (1,32,7) have all four squared diagonals nonzero roots modulo p, and precisely those three, respectively two, marked differences divisible by p but no marked difference divisible by p². Computed seven residues mod p² are [1,47,25,48,26,72,73] and [1,63,49,64,50,112,113]. Hensel guarantees roots because all four diagonal squares are units at odd p. The minimum valuations are thus sharp. Division by unit side a preserves all valuations of pair differences. Higher-modulus exhaustive lift histograms are in replay B; only the lower bounds and explicit sharp lifts are needed for proof.

### Why these finite gates cannot close the problem

In fact every single Q_p admits positive integral sides with four nonzero p-adic diagonal roots: use a=1,b=3p^s,c=4p^s. Their common small face diagonal is exactly 5p^s, and the other three squared diagonals are 1+9p^(2s), 1+16p^(2s), 1+25p^(2s). For odd p and s≥1 they are squares by Hensel; for p=2 and s≥2 they are units congruent to 1 mod8 and hence 2-adic squares. All seven squared lengths are actually distinct for s≥2 (indeed for p^s≥2), though some must share residues mod small primes. This is p-adic strict nondegeneracy, not an all-unit statement. For a finite menu of fixed integer moduli, apply the construction separately at their prime powers and choose b,c by CRT (with a=1); diagonal root residues combine separately by CRT too. There are arbitrarily large positive primitive integer triples with all three sides large which meet those exact modular equations: after CRT choose positive b,c arbitrarily large in their classes, and choose a=1+k Mbc with M the combined modulus, so gcd(a,b,c)=1. Such a finite raw modular sieve admits false positives; nothing here precludes constraints depending on the unknown values or rational global obstructions. P-adic choices do not imply a common rational solution.

[Hypothesis ledger](hypotheses.md) · [Verification outputs](verification/results.json)

## Replay A — two independent exact finite field counts

```js
const primes=N=>Array.from({length:N-2},(_,i)=>i+3).filter(p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;});
function classify(p){let Q=new Uint8Array(p),roots=new Int32Array(p);for(let a=1;a<=(p-1)/2;a++){let x=a*a%p;Q[x]=1;roots[x]=a;}let X=[];for(let x=1;x<p;x++)if(Q[x])X.push(x);let c=[0,0,0],sample=null;for(let x of X)for(let y of X){let v=[1,x,y,(1+x)%p,(1+y)%p,(x+y)%p,(1+x+y)%p];if(v.some(z=>!Q[z]))continue;c[0]++;if(1!==x&&1!==y&&x!==y)c[1]++;if(new Set(v).size===7){c[2]++;if(!sample)sample=[roots[x],roots[y]];}}return {p,unit:c[0],edgeDistinct:c[1],allDistinct:c[2],sample};}
function independent(p){let Q=new Uint8Array(p);function pow(a,e){let r=1;for(;e;e>>=1,a=a*a%p)if(e&1)r=r*a%p;return r;}for(let a=1;a<p;a++)Q[a]=+(pow(a,(p-1)/2)===1);let c=[0,0,0];for(let b=1;b<p;b++)for(let d=1;d<p;d++){let x=b*b%p,y=d*d%p,u=(1+x)%p,v=(1+y)%p,w=(x+y)%p,t=(w+1)%p;if(!(Q[u]&&Q[v]&&Q[w]&&Q[t]))continue;c[0]++;if(1!==x&&1!==y&&x!==y)c[1]++;let z=[1,x,y,u,v,w,t],ok=true;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(z[i]===z[j])ok=false;if(ok)c[2]++;}return c;}
return primes(607).map(p=>{let r=classify(p),t=independent(p);if(t.join()!==[r.unit,r.edgeDistinct,r.allDistinct].map(x=>4*x).join())throw Error('control mismatch '+p);return r;});
```

All 110 odd primes through 607 agree between squared-residue lookup and the signed b,c scan using Euler's criterion; normalize count by the latter's independent fourfold sign factor. Serialize the returned array to obtain the per-prime ledger; p41 gives unit count 12, side-distinct count 6, all-distinct count 6, sample (b,c)=(2,14).

## Replay B — exact mod p² lifts of the discriminant valuation

```js
const C=(a,b,c,M)=>([a*a,b*b,c*c,a*a+b*b,a*a+c*c,b*b+c*c,a*a+b*b+c*c].map(t=>t%M));let out=[];for(let p of [23,31]){let q=p*p,Q=new Uint8Array(p),qq=new Uint8Array(q);for(let z=1;z<q;z++)qq[z*z%q]=1;for(let z=1;z<p;z++)Q[z*z%p]=1;let hist={},hist2={},first;for(let b=1;b<p;b++)for(let c=1;c<p;c++){let a=C(1,b,c,p);if(a.some(z=>!Q[z]))continue;let e=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)e+=+(a[i]===a[j]);hist[e]=(hist[e]||0)+1;for(let B=b;B<q;B+=p)for(let C0=c;C0<q;C0+=p){let a2=C(1,B,C0,q);if(a2.some(z=>!qq[z]))throw Error('nonsimple lift');let E=e;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)E+=+(a2[i]===a2[j]);hist2[E]=(hist2[E]||0)+1;if((!first||E<first.E)&&E===e)first={B,C:C0,E,seven:a2};}}out.push({p,hist,hist2,first});}return out;
```

Outputs min sharp witnesses and complete observed truncated valuation histograms for p23 and p31. Truncation counts equality mod p and mod p² only; entries at the minimum with no difference divisible by p² certify actual Q_p valuation, higher entries are not equalities of full valuations.

## Replay C — explicit eight-prime CRT control

```js
const mod=(a,m)=>(a%m+m)%m;
const rows=[[2,8,2],[3,5,1],[5,4,1],[7,4,1],[11,3,1],[17,3,1],[23,2,1],[31,2,1]];
let B=0n,C=0n,N=1n;for(let [p,e,s] of rows){let q=BigInt(p)**BigInt(e),T=BigInt(p)**BigInt(s),b=3n*T,c=4n*T;while(mod(B-b,q)!==0n)B+=N;while(mod(C-c,q)!==0n)C+=N;N*=q;}
let out=[];for(let [p,e,s] of rows){let q=BigInt(p)**BigInt(e);let vals=[1n+B*B,1n+C*C,B*B+C*C,1n+B*B+C*C].map(x=>mod(x,q));let roots=[];for(let v of vals){let z;for(z=0n;z<q;z++)if(z*z%q===v)break;if(z===q)throw Error('nonsquare CRT');roots.push(z.toString());}out.push([p,e,...roots]);}
return {B:B.toString(),C:C.toString(),modulus:N.toString(),out};
```

Outputs positive b=220470450067161959728140, c=87074631688524234197520, combined modulus 310328952601537568160000. The script explicitly checks diagonal residues in all eight prime-power components. This is a modular shadow with a=1, not a cuboid solution.
