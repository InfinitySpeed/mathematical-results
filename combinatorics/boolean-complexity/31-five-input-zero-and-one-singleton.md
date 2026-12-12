# Fractional capacity packing at five inputs: zero or one sensitive singleton flip

**Theorem.** For a rooted total five-input Boolean function whose inclusion-minimal sensitive sets contain exactly one singleton, the maximum **fractional** capacity packing of the rooted minimal sets is at most the squared spectral radius of the outer weighted sensitivity graph. Capacities are arbitrary nonnegative real numbers; zero weights admitted by continuity. This solves every genuine weighted packing at those roots, not just disjoint sets or integer/fixed weights. It has not been Lean-formalized, and no publication priority is asserted.

**Support normalization.** Call the singleton axis A, capacity a. By antichain property it does not belong to any other minimal set. Fractional packing separates a plus the optimum on the remaining four axes. Choose an optimum with the smallest positive support. Its incidence columns are linearly independent: a nonzero linear dependence preserves axis consumption; at optimum the signed change of objective along it must be zero (else a sufficiently small move of chosen sign improves within positive support); ride it until a mass vanishes, contradicting minimal support. Thus at most four distinct supported types. Lower each complementary capacity to its actual incidence consumption from these masses while retaining objective. By monotonicity of the spectral radius on nonnegative adjacency, suffice to prove the bound after lowering capacities. Some true rooted antichain members can be absent from selected support, so impose only the witnesses of the selected types, not absence of other nonsingleton types.

**16 support classes.** Number complementary directions by binary bits 1,2,4,8. List all antichains of 1–4 nonempty subsets of size ≥2, keep independent incidence columns, and quotient by S4 relabeling using lexicographically least list of sorted hexadecimal masks. The 16 classes are 3, 7, f (single type), and 35, 356, 359, 3569, 359e, 35a, 35e, 3c, 3d, 3de, 7b, 7bd, 7bde. A single supported complementary block and the singleton A are disjoint, so the earlier mixed-star argument is enough regardless of sizes: in the subcube on their union, sensitive edges exist in both groups, and absent a meeting each edge propagates parallel across all coordinates of the other group, forcing a meeting. Its star squared mass is ≥a+mass of supported block.

**Weighted-degree filter.** At the normalized root zero and output zero, write f=f0+A·h for h=f1−f0 on the four complementary variables. Any nonzero monomial of h whose support intersects every supported type yields a monomial of f with mass ≥a+sum of complementary packed masses. The weighted polynomial degree is at most λ² by substituting disjoint AND gates to obtain integer weights in known spectral Huang, followed by scaling/continuity. Thus require all these transversal coefficients of h to vanish; fixed truth values are f0(0)=0, f0(singleton masks)=0, f0(T)=1 for each supported type T, f0(all proper subsets of each T)=0, f1(0)=1. Enumerate unknown f0 values; enumerate h/f1 by increasing numerical mask, using exact Möbius recursion to force h at each transversal mask and check remaining values Boolean. This leaves 3,187 truth tables across types, counted with their chosen support class; no claim these are distinct functions before class labeling. Exact per-type: 35=227, 356=972, 359=304, 3569=743, 359e=33, 35a=468, 35e=36, 3c=369, 3d=25, 3de=9, 7b=1, 7bd=0, 7bde=0. Independent replay uses Gram determinant rank, enumerates all masks of sets, and directly enforces alternating Möbius equations on h values (not the same coefficient recursion); it reproduces all orbit and residual counts.

**Uniform determinant certificates.** Let q=(a,z1,…,zr) with normalized axis capacities additively consuming masses. Set x=Σq. On each parity part, Q² is diagonally similar to symmetric weighted adjacency square; for each edge up in a direction put its whole capacity into directed Q and for each down edge put 1. Its participation formulas and principal minor certificate are detailed in [the previous determinant proof](26-five-input-one-family-closed.md). Form the homogeneous polynomial determinant of a selected principal submatrix of xI−Q²; an all-nonpositive coefficient list certifies λ²≥x in the cone of nonnegative independent masses. Exact integer tests: 3,163 tables have scalar certificates, 22 further have 2×2 certificates; two remain, both under support 3c (disjoint pairs), with truth slice integer masks [39048,4111] and [61448,4377]. On those two, split into the six total-order cones of a,z1,z2 and use increments; every order admits a scalar certificate. Hence final 3,165 scalar +22 size-2, zero unresolved. The result is not extrapolated from discrete weights.

The zero-singleton proof and its independent exact replay appear below. Together with [the case of at least two sensitive singleton flips](30-five-input-overlapping-minimal-blocks.md), this completes the arity-five weighted fractional packing result.

### Enumerator of the 16 support classes
```js
function supportTypes(){
 const moves=[1,2,4,8], E=Array.from({length:16},(_,i)=>i).filter(i=>i.toString(2).replaceAll("0","").length>=2);
 function perms(v){return v.length?v.flatMap((x,i)=>perms(v.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
 const ps=perms(moves);
 function canon(L){return ps.map(P=>L.map(m=>moves.reduce((s,v,i)=>s+(m&v?P[i]:0),0)).sort((a,b)=>a-b).map(i=>i.toString(16)).join("")).sort()[0];}
 function ind(L){
  let A=moves.map(x=>L.map(e=>Number(Boolean(x&e)))), k=0;
  for(let i=0;i<L.length;i++){
    let j=A.findIndex((r,z)=>z>=k&&r[i]!==0);if(j<0)continue;
    [A[k],A[j]]=[A[j],A[k]];
    for(let z=k+1;z<A.length;z++){let h=A[z][i],d=A[k][i];A[z]=A[z].map((v,b)=>v*d-A[k][b]*h);}
    k++;
  }
  return k===L.length;
 }
 let groups={};
 function go(i,S){if(S.length&&ind(S)){let c=canon(S);groups[c]=(groups[c]||0)+1;}
 if(S.length===4)return;for(let j=i;j<E.length;j++)if(S.every(e=>(e&E[j])!==e&&(e&E[j])!==E[j]))go(j+1,S.concat(E[j]));}
 go(0,[]);
 return groups;
}
```

### Exact residual Möbius enumerator
```js
function residualSets(ids,emit=false){
 const E=[...ids].map(x=>parseInt(x,16)),N=16, all=Array.from({length:N},(_,i)=>i),F=new Int8Array(N).fill(-1),v1=new Int8Array(N),coef=new Int32Array(N);
 for(let i of [0,1,2,4,8])F[i]=0;
 for(let e of E){F[e]=1;for(let s=(e-1)&e;s;s=(s-1)&e)F[s]=0;}
 const free=all.filter(i=>F[i]<0), H=all.map(s=>E.every(e=>e&s)), output=[];let num=0;
 function step(j){
   if(j===N){num++;if(emit)output.push([F.reduce((s,v,i)=>s+(v<<i),0),v1.reduce((s,v,i)=>s+(v<<i),0)]);return;}
   let h=0;if(j)for(let s=(j-1)&j;;s=(s-1)&j){h+=coef[s];if(!s)break;}
   if(j===0){coef[0]=1;v1[0]=1;step(1);return;}
   if(H[j]){
      let f=F[j]+h;if(f!==0&&f!==1)return;coef[j]=0;v1[j]=f;step(j+1);
   }else for(let f=0;f<=1;f++){v1[j]=f;coef[j]=f-F[j]-h;step(j+1);}
 }
 for(let z=0;z<1<<free.length;z++){for(let j=0;j<free.length;j++)F[free[j]]=z>>j&1;step(0);}
 return {ids,count:num,total:2**(free.length+15),output};
}
```

### Homogeneous determinant verifier
```js
function allSigns(ids,tables,maxK,split=false){
 const E=[...ids].map(x=>parseInt(x,16)), nVar=E.length+1, B=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const L=[];
 function build(t){
   let target=Array(nVar).fill(0),d=B.map((_,i)=>Array(nVar).fill(0));
   for(let j=0;j<nVar;j++)for(let q=0;q<nVar;q++){target[q]+=t[j][q];for(let i=0;i<5;i++)if(j===0?i===0:i>0&&(E[j-1]>>(i-1)&1))d[i][q]+=t[j][q];}
   return {d,target};
 }
 L.push(build(Array.from({length:nVar},(_,i)=>Array.from({length:nVar},(_,j)=>Number(i===j)))));
 function perms(v){return v.length?v.flatMap((x,i)=>perms(v.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
 if(split)for(let ord of perms(Array.from({length:nVar},(_,i)=>i)))L.push(build(Array.from({length:nVar},(_,i)=>Array.from({length:nVar},(_,j)=>Number(j<=ord.indexOf(i))))));
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=Array(L.length).fill(0),hist={},still=[],byOrder={};
 for(let ss of tables){
   const F=x=>ss[x&1]>>(x>>1)&1,S=V.map(x=>B.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>LL.target.map((v,j)=>v-B.reduce((z,d,i)=>z+((m&d)?LL.d[i][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=B.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(d=>B.indexOf(d))]:null;
   }));
   let has=Array(L.length).fill(false), need=Math.max(1,L.length-1),sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}let x=W[i];
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){let y=W[j],e=x===y?[1,[5+x]]:edges[x][y];
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}}
     }
     dfs(0,0,1,[]);
     for(let r=0;r<L.length;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<5?L[r].d[i]:diag[r][i-5], z=new Map;
          for(let [q,h] of t)for(let j=0;j<nVar;j++)if(a[j]){let b=q+(1<<(4*j));z.set(b,(z.get(b)||0)+a[j]*h);}t=z;
        }
        for(let [b,v] of t)acc.set(b,(acc.get(b)||0)+v);
       }
       if([...acc.values()].every(v=>v<=0)){has[r]=true;goodRegion[r]++;if(r===0){need=0;break;}need--;}
     }
     if(!need){sz=k;break;}
    }
    if(!need)break;
   }
   if(!need){hist[sz]=(hist[sz]||0)+1;}
   else {still.push({ss,need,has});byOrder[need]=(byOrder[need]||0)+1;}
 }
 return {ids,hist,left:still.length,byOrder,still};
}
```

### Independent counts
```js
function auditR8(){
 const E=[3,5,6,7,9,10,11,12,13,14,15],B=[1,2,4,8],pop=x=>x.toString(2).replaceAll("0","").length;
 const P=[];
 for(let a of B)for(let b of B)for(let c of B)for(let d of B)if(new Set([a,b,c,d]).size===4)P.push([a,b,c,d]);
 function det(A){return A.length===0?1:A[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);}
 let tally={};
 for(let a=1;a<1<<E.length;a++){
  if(pop(a)>4)continue;let T=E.filter((_,i)=>a>>i&1);
  if(T.some(x=>T.some(y=>x!==y&&(x&y)===x)))continue;
  if(!det(T.map(x=>T.map(y=>pop(x&y)))))continue;
  let canon=P.map(p=>T.map(t=>B.reduce((s,v,i)=>s+(t&v?p[i]:0),0)).sort((x,y)=>x-y).map(x=>x.toString(16)).join("")).sort()[0];
  tally[canon]=(tally[canon]||0)+1;
 }
 let count={};
 for(let id of Object.keys(tally).filter(x=>x.length>1)){
   const T=[...id].map(x=>parseInt(x,16)), f=[];
   const trans=Array.from({length:16},(_,i)=>T.every(t=>i&t)), all=Array.from({length:16},(_,i)=>i);
   const zero=all.filter(i=>i===0||B.includes(i)||T.some(t=>t!==i&&(t&i)===i));
   let total=0,H=[1];
   function go(i){
    if(i===16){total++;return;}
    let v=0;if(trans[i])for(let s of all)if(s!==i&&(s&i)===s)v+=(pop(i^s)%2?-1:1)*H[s];
    let A=zero.includes(i)?[0]:T.includes(i)?[1]:[0,1];
    let V=trans[i]?[-v]:[-1,0,1];
    for(let d of V)if(A.some(a=>a+d===0||a+d===1)){
      const freq=A.filter(a=>a+d===0||a+d===1).length;
      H[i]=d;let old=total;go(i+1);total+=(freq-1)*(total-old);
    }
   }go(1);count[id]=total;
 }
 return {tally,count};
}
```
Replay after combining:
```js
const types=supportTypes();
const result=Object.keys(types).filter(k=>k.length>1).map(ids=>allSigns(ids,residualSets(ids,true).output,3));
console.log(types,result,auditR8());
console.log(allSigns("3c",result.find(t=>t.ids==="3c").still.map(x=>x.ss),4,true));
```

Exact first pass: `[{"ids":"35","hist":{"1":227},"left":0,"byOrder":{},"still":[]},{"ids":"356","hist":{"1":972},"left":0,"byOrder":{},"still":[]},{"ids":"359","hist":{"1":304},"left":0,"byOrder":{},"still":[]},{"ids":"3569","hist":{"1":743},"left":0,"byOrder":{},"still":[]},{"ids":"359e","hist":{"1":30,"2":3},"left":0,"byOrder":{},"still":[]},{"ids":"35a","hist":{"1":468},"left":0,"byOrder":{},"still":[]},{"ids":"35e","hist":{"1":34,"2":2},"left":0,"byOrder":{},"still":[]},{"ids":"3c","hist":{"1":351,"2":16},"left":2,"byOrder":{"1":2},"still":[{"ss":[39048,4111],"need":1,"has":[false]},{"ss":[61448,4377],"need":1,"has":[false]}]},{"ids":"3d","hist":{"1":24,"2":1},"left":0,"byOrder":{},"still":[]},{"ids":"3de","hist":{"1":9},"left":0,"byOrder":{},"still":[]},{"ids":"7b","hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":"7bd","hist":{},"left":0,"byOrder":{},"still":[]},{"ids":"7bde","hist":{},"left":0,"byOrder":{},"still":[]}]`

Exact second pass: `{"ids":"3c","hist":{"1":2},"left":0,"byOrder":{},"still":[]}`

Independent counts: `{"tally":{"3":6,"7":4,"35":12,"356":4,"359":4,"3569":12,"3c":3,"35a":12,"3d":12,"35e":12,"7b":6,"359e":4,"3de":6,"7bd":4,"7bde":1,"f":1},"count":{"35":227,"356":972,"359":304,"3569":743,"3c":369,"35a":468,"3d":25,"35e":36,"7b":1,"359e":33,"3de":9,"7bd":0,"7bde":0}}`

## Zero-singleton proof and independent exact replay
If ordinary real degree ≥4, a degree-4 (or degree-5) monomial touches every rooted minimal set of size ≥2, hence weighted degree at least the mass of any fractional packing after lowering capacities to exact incidence consumption. If ordinary degree ≤3 and the normalized root and each singleton have output zero, the table is determined by the ten weight-2 outputs p_ij and ten weight-3 outputs t_ijk. For a 4-set U, its output is Σ_{T⊂U,|T|3} t_T−Σ_{P⊂U,|P|2} p_P, and full weight-5 output is Σt−2Σp, by inclusion-exclusion. Independently exhausted 2^20 choices with these direct formulas instead of generic interpolation. Exactly 7,968 valid Boolean tables including 1 constant; zero tables failed sensitive-star hitting every minset. This certifies all root packings at zero-singleton roots uniformly in real weights.

Together with the exactly-one and at-least-two singleton cases, the ambient five-input fractional packing theorem follows. For actual disjoint Boolean compositions, grouping a sensitive input block by which inner outputs change yields a sensitive outer block, which may be shrunk to any inclusion-minimal sensitive set inside it. If composite sensitive blocks carry fractional masses respecting capacities one at input-coordinate level, then all blocks assigned each outer direction use sensitive inner blocks of the same masses. Their total mass is at most that inner function's fractional block-sensitivity. When each inner fbs≤λ², these are legitimate capacities d_i=λ(h_i)². Hence the same theorem yields fbs-closure (in addition to bs-closure with inner bs hypotheses), no integrality claim needed. Cartesian sector spectral identity gives exactly λ of the composite. Both apply recursively to arbitrary-depth read-once formulas with gates of fan-in ≤5, since literals/constants provide the base.

```js
function zeroFiveAudit(){
 const p=x=>x.toString(2).replaceAll("0","").length,A=Array.from({length:32},(_,i)=>i),below=(i,j)=>(i&j)===i;
 const W=[[],[],A.filter(v=>p(v)===2),A.filter(v=>p(v)===3),A.filter(v=>p(v)===4),[31]];
 const pairIndex=Object.fromEntries(W[2].map((x,i)=>[x,i])),tripIndex=Object.fromEntries(W[3].map((x,i)=>[x,i]));
 const map=W[4].map(Q=>[W[2].filter(i=>below(i,Q)).reduce((s,i)=>s|1<<pairIndex[i],0),W[3].filter(i=>below(i,Q)).reduce((s,i)=>s|1<<tripIndex[i],0)]);
 let valid=0,bad=0,zeros=0,example=null;
 for(let a=0;a<1024;a++)for(let b=0;b<1024;b++){
  const peak=p(b)-2*p(a);if(peak!==0&&peak!==1)continue;
  const R=map.map(([i,j])=>p(j&b)-p(i&a));if(R.some(x=>x!==0&&x!==1))continue;
  const F=Array(32).fill(0);W[2].forEach((x,i)=>{F[x]=a>>i&1;});W[3].forEach((x,i)=>{F[x]=b>>i&1;});W[4].forEach((x,i)=>{F[x]=R[i];});F[31]=peak;
  valid++;let stars=A.map(i=>[1,2,4,8,16].reduce((s,t)=>s+(F[i]!==F[i^t]?t:0),0));
  let min=[];for(let i=1;i<32;i++)if(F[i]&&!min.some(j=>below(j,i)))min.push(i);
  zeros+=!min.length;
  if(!stars.some(s=>min.every(m=>m&s))){bad++;if(!example)example=[a,b,F];}
 }
 return {valid,bad,zeros,example};
}
console.log(zeroFiveAudit());
```

Independent output: `{"valid":7968,"bad":0,"zeros":1,"example":null}`
