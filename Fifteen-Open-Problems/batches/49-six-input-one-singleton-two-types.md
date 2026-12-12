# Six-input weighted spectral sensitivity: one singleton and at most two other active types

Let f be a total Boolean function of six inputs rooted at zero (for another root, complement individual coordinates). Without loss take f(0)=0. Suppose there is exactly one singleton among inclusion-minimal sensitive blocks, and an optimal fractional packing is supported on that singleton and at most two nonsingleton types. We prove fbs(w) ≤ λ(w)^2 in this whole scope, including the disjoint case in the second certificate below. No assumption of equal or positive weights is needed.

Fractional packing assigns nonnegative masses to blocks subject to total incident mass at each coordinate ≤ the coordinate capacity. Minimal blocks suffice because shrinking any sensitive block uses no more resource. A singleton with capacity a can always be filled independently, since no other minimal block contains it. For two remaining types B,C with masses b,c, lower each capacity to incidence consumption; this preserves the optimum witness a+b+c, and only decreases the nonnegative sensitivity spectral radius. Thus it suffices to prove λ²≥a+b+c on normalized capacities, for all a,b,c≥0. If the union of active axes has ≤5 coordinates, restrict outside axes to zero and use previous exact five-input theorem; spectral radius of the subgraph cannot be larger than the original. For a single lateral type (even spanning five), mixed-star lemma on two disjoint groups gives a star hitting both groups: a sensitive edge in each group exists by the root witnesses. If sensitive edges of different groups never met, each same-direction sensitive edge would propagate unchanged across every perpendicular group step (the other step must be nonsensitive at both its endpoints); translating the two directions accordingly forces them to meet.

Five lateral axes are numbered 1,2,4,8,16 as bitmasks; the outer singleton is a separate bit. Up to permutation and exchanging B,C, the two overlapping types spanning all five axes are (2,4): (3,29); (3,3): (7,25); (3,4): (7,27); (4,4): (15,23). The known weighted spectral degree inequality is deg_w f≤λ(w)^2 (known Huang/spectral degree after disjoint integer-weight AND substitution, scaling and continuity; earlier campaign proof treats arbitrary real weights). Write the outer multilinear polynomial as f0 + X h, with h=f1−f0 the difference of the truth slices along the singleton axis. Every nonzero coefficient of h on a lateral monomial meeting both B and C supplies a monomial of f of total capacity weight at least a+b+c. Therefore only tables where all these coefficients vanish can be unresolved. Enumerate these exactly with Möbius recursion using the fixed f0 values at zero, lateral singletons, both B,C (value 1), and their proper subsets (value 0), and with f1(0)=1. No absence of other nonsingleton types was imposed, so the resulting statements also cover globally optimal choices ignoring extra types.

Exact residuals: 15,625; 13,825; 289; and 1 tables. For each, allow oriented edge matrix Q with capacity on up-steps and 1 on down-steps; it is diagonally similar to symmetric adjacency with square-root weights for strictly positive capacities (zero by continuity). For u,v at distance two, two-step entry Q²_uv is h times the product of capacities on its up directions, with h the number of sensitive two-walks, and Q²_uv Q²_vu=h² w_iw_j. The diagonal is incident capacity sum. Put T=a+b+c. Scalar certificates have every coefficient of T−Q²_uu nonpositive; pair certificates have every coefficient of (T−Q²_uu)(T−Q²_vv)−h²w_iw_j nonpositive. Such a certificate prevents T−λ² from being positive by Sylvester's criterion applied to the similar symmetric submatrix. Counts scalar/pair: (2,4) 15,545/80; (3,3) 13,773/52; (3,4) 288/1; (4,4) 1/0. No remaining cases, no weight sampling and no subdivisions. The supplied explicit two-walk polynomial replay reproduces these counts.

## Exact JS replay
Wrap in a function and execute. The disjoint check, if appended, is separate.
```js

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

const mask=[1,2,4,8,16,32];
const pairs=[];for(let x=0;x<64;x++)for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let y=x^mask[i]^mask[j];if(x<y)pairs.push([x,y,i,j]);}
function audit(E,L,divided=false) {
 let regions=divided?[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]:[null];
 const out=[];
 for(const T of L){
  const F=x=>(T[x&1]>>>(x>>1))&1, S=Array.from({length:64},(_,i)=>mask.reduce((s,d)=>s+(F(i)!==F(i^d)?d:0),0));
  const cols=[1,E[0]<<1,E[1]<<1];let winners=[];
  for(const order of regions){
    const tr=v=>!order?v:order.map((_,j)=>order.slice(j).reduce((s,k)=>s+v[k],0));
    const w=mask.map(v=>tr(cols.map(a=>+(!!(a&v)))));
    const d=S.map(v=>tr(cols.map(a=>1-((a&v).toString(2).replaceAll('0','').length))));
    if(d.some(b=>b.every(x=>x<=0))){winners.push(1);continue;}
    let won=false;
    for(const [x,y,i,j] of pairs){
      const h=Number((S[x]&mask[i])!==0&&(S[y]&mask[j])!==0)+Number((S[x]&mask[j])!==0&&(S[y]&mask[i])!==0);if(!h)continue;
      let okay=true;
      for(let a=0;a<3&&okay;a++)for(let b=a;b<3&&okay;b++){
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
for(const E of [[3,29],[7,25],[7,27],[15,23]]){
 const r=paired(E),h=[0,0,0];
 for(const row of audit(E,r.output)) h[row[0]]++;
 console.log(E,r.count,h);
}
```

## Disjoint addendum: sizes 2 and 3, so all supports of size at most two are now closed

Use E=[3,28]; its two blocks and the outer singleton are disjoint and cover all six axes. The same paired Möbius recursion yields exactly 904,689 derivative-degree survivors. A star hits all three abstract types exactly when its direction mask meets all of {1}, {2,4}, and {8,16,32}. This certifies 899,098 exactly. Of the 5,591 others, 5,569 have a global quadratic determinant certificate. The last 22 each have a scalar or quadratic certificate on every one of the six possible total order cones of a,b,c. On an order cone, substitute the increments from the least to greatest parameter: if a≤b≤c put a=x, b=x+y, c=x+y+z with x,y,z≥0. The coefficient check is identical under the resulting integer linear transform. No unresolved weights remain.

The theorem now covers the full exactly-one-singleton family with an optimal fractional packing supported on the singleton plus at most two lateral types, without exclusions. The outstanding exactly-one case has all optimal fractional packings requiring at least three positive nonsingleton types. This does not claim complete six-input closure, nor analyze any multi-singleton cases in this pass.

Order-cone certificate counts [number of scalar, number of pair] per order:
`[[22,0],[22,0],[22,0],[22,0],[22,0],[20,2]]`.
The 22 residual truth-slice witnesses are `[[4026531848,286331161],[4027056136,286855449],[4026533896,286333209],[4027058184,286857497],[4026531976,286331289],[4027056264,286855577],[4026534024,286333337],[4027058312,286857625],[4026531848,1431655773],[4026531848,858993467],[2559084680,268435471],[3632826504,1342177295],[3095955592,805306383],[4169697416,1879048207],[2559084680,269418511],[2559084680,268439311],[2559084680,269422351],[4026531848,2004318079],[2559084680,268435711],[2559084680,269418751],[2559084680,268439551],[2559084680,269422591]]`.

Replay after previous two functions, using a fast star prescan:
```js
const E=[3,28], result=paired(E), remain=[];
for(const T of result.output){
 const F=x=>(T[x&1]>>>(x>>1))&1; let star=false;
 for(let x=0;x<64;x++){
  const f=F(x);
  if(f!==F(x^1)&&(f!==F(x^2)||f!==F(x^4))&&(f!==F(x^8)||f!==F(x^16)||f!==F(x^32))){star=true;break;}
 }
 if(!star)remain.push(T);
}
const rows=audit(E,remain), bad=remain.filter((_,i)=>rows[i][0]===0);
const checks=audit(E,bad,true);
if(checks.some(q=>q.includes(0)))throw Error("unverified order cone");
console.log({degreeSurvivors:result.count,stars:result.count-remain.length,pairs:remain.length-bad.length,conesNeeded:bad.length,checks});
```

## Scope and prior work

The weighted-degree filter is the spectral-degree lifting of [Aaronson, Ben-David, Kothari, Rao and Tal](https://arxiv.org/abs/2010.12629), previously detailed in the [five-input dossier](32-five-input-fractional-composition.md). The root hypotheses here are narrower than a theorem for every six-input gate. The unrestricted quadratic inequality is [false](https://arxiv.org/abs/2608.00851). This batch has five tested full-union two-type overlap/disjoint patterns, and the 934,429 degree-surviving tables in their finite certificates are cases, not additional hypotheses. No publication priority is asserted.
