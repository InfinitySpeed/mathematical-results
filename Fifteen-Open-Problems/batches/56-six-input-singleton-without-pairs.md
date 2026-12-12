# Six-input one-singleton weighted bound when all chosen lateral blocks have size at least three

**Theorem.** For a total six-input Boolean function rooted at a vertex with exactly one singleton sensitive block, arbitrary nonnegative real weights (w), and an optimum fractional capacity packing for which every positively used nonsingleton block has size at least three, its packed mass is at most λ_w². This hypothesis concerns an available optimum, not every sensitive block: extra unused pairs can exist. This is not a full arity-six theorem and does not reverse [Meiburg, 2026](https://arxiv.org/abs/2608.00851)'s general counterexample.

**Reduction.** Root and output may be normalized to zero. A minimal sensitive singleton never overlaps another minimal sensitive block, so fill its capacity separately. Choose a minimum-support optimum among optimum packings not using pairs; its positive lateral incidence columns are linearly independent. Indeed any linear dependence would permit a signed step preserving capacity; the change in total mass must be zero by optimality and then continue until one mass is zero. Lower each weight to its actual consumed mass by spectral monotonicity. There are at most five positive lateral types. If their union has at most four coordinates restrict to five inputs and invoke the previously proved five-input result; if number of types ≤2 use the previous six-input pass. Remaining independent non-singleton supports spanning all five lateral axes have 82 orbits under the five coordinate permutations, with multiplicities 17/34/31 by support size 3/4/5. Exactly 24 have every block size ≥3.

**Direct exact certificates.** For each orbit, fix the appropriate inclusion-minimal sensitive set witnesses in the lower slice, and a sensitive singleton at the root. Write f=f0+Xh. A nonzero multilinear coefficient of h at a set intersecting each active type certifies the bound by weighted degree ≤ weighted spectral radius squared. Enumerate only those tables for which every such coefficient is zero using the exact coefficient recurrence c(J)=h(J)−sum_{S strict subset J}c(S) and Boolean slice values. There are 60,769 truth-table/support pairs remaining among the 24 types. Of those, 60,757 are certified by a single vertex (incident sensitivity cap covers all active masses) and 12 by a 2×2 principal minor certificate directly on the full nonnegative orthant. No subdivisions or sampling needed for the 24-type theorem.

For each type with packed masses m0 (singleton) and m1…mr (lateral), expand each weight as the sum of masses of its incident active types; T=sum m_i. The diagonal entry of T I−A_w² at vertex x is T minus total incident sensitive weight. Offdiagonal entry between vertices distance two is −h√(w_i w_j), where h∈{0,1,2} is the number of sensitive two-walks. A scalar or a 2×2 principal minor with all monomial coefficients nonpositive prevents positive definiteness everywhere in the nonnegative orthant. This certifies λ_w²≥T, including boundary; where order cones are optionally used for separate pair-containing types, substitute ordered variables as sums of consecutive nonnegative increments, and verify all orders.

**Family counts and replay**
```js
const supportOrbits=Function("\nconst pop=x=>x.toString(2).replaceAll(\"0\",\"\").length,A=[1,2,4,8,16];\nconst E=Array.from({length:32},(_,i)=>i).filter(i=>pop(i)>=2);\nfunction perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}\nconst P=perms(A),Mp=P.map(p=>Array.from({length:32},(_,i)=>A.reduce((s,v,k)=>s+((i&v)?p[k]:0),0)));\nfunction indep(T){let M=A.map(a=>T.map(t=>+(!!(t&a)))),k=0;\n for(let i=0;i<T.length;i++){let j=M.findIndex((r,z)=>z>=k&&r[i]!==0);if(j<0)continue;[M[k],M[j]]=[M[j],M[k]];for(let z=k+1;z<5;z++){let h=M[z][i],d=M[k][i];M[z]=M[z].map((v,b)=>v*d-M[k][b]*h);}k++;}\n return k===T.length;}\nconst out=[];\nfunction go(T,i){\n if(T.length>=3&&T.reduce((a,b)=>a|b,0)===31&&indep(T)){\n  let key=T.join(',');if(Mp.every(p=>p&&T.map(i=>p[i]).sort((a,b)=>a-b).join(',')>=key)){\n   let free=0,unforced=0;for(let i=0;i<32;i++){if(pop(i)>1&&!T.some(e=>(e&i)===i))free++;if(T.some(e=>!(e&i)))unforced++;}\n   out.push({T,free,unforced,score:free+unforced-1});}\n }\n if(T.length===5||!indep(T))return;\n for(let j=i;j<E.length;j++)if(T.every(t=>((t&E[j])!==t&&(t&E[j])!==E[j])))go([...T,E[j]],j+1);\n}go([],0);return out.sort((a,b)=>a.score-b.score);");
const mask=[1,2,4,8,16,32];
const pairs=[];for(let x=0;x<64;x++)for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let y=x^mask[i]^mask[j];if(x<y)pairs.push([x,y,i,j]);}
function audit(E,L,divided=false) {
 function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
let k=E.length+1, regions=divided?perms(Array.from({length:k},(_,i)=>i)):[null];
 const out=[];
 for(const T of L){
  const F=x=>(T[x&1]>>>(x>>1))&1, S=Array.from({length:64},(_,i)=>mask.reduce((s,d)=>s+(F(i)!==F(i^d)?d:0),0));
  const cols=[1,...E.map(e=>e<<1)];let winners=[];
  for(const order of regions){
    const tr=v=>!order?v:order.map((_,j)=>order.slice(j).reduce((s,k)=>s+v[k],0));
    const w=mask.map(v=>tr(cols.map(a=>+(!!(a&v)))));
    const d=S.map(v=>tr(cols.map(a=>1-((a&v).toString(2).replaceAll('0','').length))));
    if(d.some(b=>b.every(x=>x<=0))){winners.push(1);continue;}
    let won=false;
    for(const [x,y,i,j] of pairs){
      const h=Number((S[x]&mask[i])!==0&&(S[y]&mask[j])!==0)+Number((S[x]&mask[j])!==0&&(S[y]&mask[i])!==0);if(!h)continue;
      let okay=true;
      for(let a=0;a<k&&okay;a++)for(let b=a;b<k&&okay;b++){
        let z=d[x][a]*d[y][b]-h*h*w[i][a]*w[j][b];
        if(a!==b)z+=d[x][b]*d[y][a]-h*h*w[i][b]*w[j][a];
        if(z>0)okay=false;
      }
      if(okay){won=true;break;}
    }
    winners.push(won?2:0);
  }
  out.push(winners);
 }
 return out;
}
function paired(E,cb){
 const all=Array.from({length:32},(_,i)=>i),F=new Int8Array(32).fill(-1),v1=new Int8Array(32),coef=new Int32Array(32);
 for(let i of [0,1,2,4,8,16])F[i]=0;
 for(let e of E){F[e]=1;for(let s=(e-1)&e;s;s=(s-1)&e)F[s]=0;}
 const H=all.map(s=>E.every(e=>e&s)), subsets=all.map(j=>all.filter(s=>s!==j&&(s&j)===s));
 const out=[];let total=0;
 function step(j,s0,s1){
   if(j===32){total++;out.push([s0>>>0,s1>>>0]);if(cb)cb(s0>>>0,s1>>>0);return;}
   let h=0;for(let s of subsets[j])h+=coef[s];
   const i0=F[j]>=0?F[j]:0,i1=F[j]>=0?F[j]:1;
   if(H[j]){
    for(let b=i0;b<=i1;b++){const f=b+h;if(f!==0&&f!==1)continue;coef[j]=0;step(j+1,s0|(b<<j),s1|(f<<j));}
   }else for(let b=i0;b<=i1;b++)for(let f=0;f<=1;f++){coef[j]=f-b-h;step(j+1,s0|(b<<j),s1|(f<<j));}
 }
 coef[0]=1;step(1,0,1);return {count:total,output:out};
}
const selected=supportOrbits().filter(o=>o.T.every(e=>e.toString(2).replaceAll("0","").length>=3));
for(const {T} of selected){
 const {count,output}=paired(T),h=[0,0,0];
 for(const row of audit(T,output))h[row[0]]++;
 console.log(T.join(","),count,h,h[0]);if(h[0])throw Error("unresolved");
}
```

All 24 representative supports (integer binary masks):
`[[15,23,27,29],[15,23,27,29,30],[15,23,27],[11,23,29,30],[11,23,29],[11,13,23,25,30],[11,13,23,30],[11,13,23,25],[11,13,14,23,25],[11,13,19,30],[11,13,23],[11,21,30],[11,13,14,23],[11,13,14,19,28],[11,13,19,22,28],[11,13,22,25],[11,13,14,19,25],[11,13,14,25],[11,13,19,22],[11,13,25],[11,13,14,19],[11,13,19],[11,13,19,25,26],[11,13,22]]`.

The exact integer replay was executed again after saving. No separate second implementation covers the whole 24-type family. The support orbit enumeration and signed coefficient search are exact integer execution, not formalized in Lean. Weighted-degree bound and five-input theorem are dependencies, not newly established by this note. Larger remaining possibilities can contain lateral pairs; see below for any further subset.

Scope ledger: 24 exact support-orbit hypotheses, 24 proved for the stated condition; 60,769 truth-table/support checks are not additional hypotheses. The all-support weighted inequality on six inputs remains unresolved.
