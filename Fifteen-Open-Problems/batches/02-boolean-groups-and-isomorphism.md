# Round 2 — pure mathematics on problems 1, 3, 4

Counts are explicit research hypotheses plus tested configurations. Configurations are not counted as separate conceptual hypotheses. No global conjecture solved and no novelty/priority claim.

## 1 — Foundations of one-way functions
We sampled no applied systems. These results concern finite collision distributions only and do not resolve asymptotic one-way-function existence.

Nine classified hypotheses: for each of q=1,...,8, the balanced positive fiber sizes minimize repeated independent random matching success at fixed domain size N and image size k; separately, the q=2 success is determined by one-guess collision probability. Exactly 2,712 partitions for each q on N=2,...,20 (21,696 checks); 2,712 profiles also grouped for same collision moments. First three hypotheses are proved; the remaining six are disproved. For normalized probabilities p_i, miss after q trials is sum p_i (1-p_i)^q. For p=a,b of fixed s=a+b and product u=ab, the contribution is const+2u for q=1, const+(4-3s)u for q=2, const+(6-9s+4s²)u-2u² for q=3. In q=3 the slope is at least 3(s-1)(s-2)>=0 since 4u<=s². Pairwise balancing therefore increases the miss (and minimizes success), including integer fibers by one-unit transfers. For every q≥4, (3,1) defeats (2,2) on N=4, with misses (3^q+3)/4^(q+1) and 1/2^q respectively. The same second moment (18/36) for (3,3) and (4,1,1) on N=6 gives misses after q=2 differing by 12/216. No experiment approximates time-bounded inversion hardness: choice of representation and asymptotic scaling are absent. Next: use a specified formal model of value queries and a theorem-level connection before attempting further record claims.

## 3 — Boolean spectral complexity
New arbitrary-size theorem candidate (priority not researched): if f is invariant independently under all permutations inside TWO blocks, then bs(f) ≤ λ(f)^2. In fact if both blocks active of sizes a,b, λ²≥a+b. In the 2D quotient grid, a sensitive edge in each direction must meet at a common vertex. Otherwise any horizontal sensitive edge propagates to the same location in the next row: both vertical incident edges must be insensitive, hence the opposite horizontal edge remains sensitive. Propagate to all rows. Any vertical sensitive edge similarly propagates to all columns, forcing a meeting, contradiction. The normalized quotient sensitivity operator at the meeting contains a weighted two-edge star whose squared edge weights are at least a and b. Its spectral radius squared is ≥a+b. If one block is inactive, discard it; the one-block result handles the remainder. For the quotient, average a nonnegative Perron vector across all within-block permutations and use orthonormal level indicators, yielding edge weight sqrt((a_i-w_i)(w_i+1)). The squared symmetric quotient restricted to one bipartition is diagonally similar to an integer squared equitable quotient. Exact Sylvester positivity of tI minus this matrix is equivalent to λ²<t and was computed by fraction-free Bareiss.

Hypotheses: (S1) bs≤λ² in two blocks proved; 35,240 profiles fixing the first output to zero modulo complementation across pairs (1,1),(1,2),(1,3),(2,2),(2,3),(3,3), including 35,234 nonconstant profiles; no violation. (S2) λ²≥a+b when both active proved and additionally checked on 35,190 both-active such profiles. (S3) analogue λ²≥a+b+c for three active blocks disproved; among 132,853 both-sides normalized active profiles from (1,1,1),(1,1,2),(1,2,2), 84 fail. Explicit f indexed by binary integer 0..7, value vector (0,1,1,1,0,1,0,0), has all three coordinates active and sensitivity graph two disjoint copies of P4. Hence λ²=(3+sqrt(5))/2<3. This does not refute bs≤λ² (S4, general three-block question); the larger check is supplementary and not a proof of S4. Next: use boundary grid runs to develop a certificate relating λ² to block packing rather than number of active coordinates.

## 4 — Graph isomorphism
Hypothesis G1 (arc consistency suffices on matching triangles) is false: there are 13,432 false positives among 14,048 matching triangles with m=2,3,4 when the first graph has identity matchings and the second ranges over all edge permutations. Every local edge supports every root permutation, but the cyclic product must be identity. G2 (holonomy rule in this setup) is proved and matched enumeration on all configurations. G3 (exact polynomial reduction for arbitrary sizes of color cells when nontrivial intercell blocks are perfect matchings or their complements and internal blocks homogeneous) is proved: reject mismatching type matrices, peel off globally empty/complete intercell blocks and homogeneous internal blocks, replace complements by matchings, and keep only a color-preserving matching graph. For cell size 2 use the perfect matching interpretation in both when ambiguous. This transformation preserves color isomorphism. In each remaining connected component, picking the image of one vertex forces every other image by propagation: each vertex has at most one matching neighbor of any particular color. Simultaneously check adjacency and reverse injectivity. Match components greedily among equivalent color-isomorphism classes (equivalence means no arbitrary-match trap). The algorithm tries polynomially many seeds and does not enumerate cell permutations. G3 also independently tested 500 seeded random size-three, four-cell instances, 348 yes and 152 no, zero discrepancies versus permutation brute force. No implication for arbitrary cross-cell blocks. Next: stress small regular block graphs with multiple indistinguishable per-color neighbors; look for exactly which conditions preserve seed propagation.

## Replay
The source blocks below are standalone JavaScript functions. For Node or equivalent, append console.log(functionName()); each run is deterministic. These implementations do not access the network, devices, accounts, or actual cryptographic schemes.

### 1 finite profiles
```js
function owf(){
 function parts(n,m=n){if(!n)return [[]];let p=[];for(let i=Math.min(n,m);i>0;i--)for(let z of parts(n-i,i))p.push([i,...z]);return p;}
 const first=Array(9).fill(null), totals=Array(9).fill(0), exceptions=Array(9).fill(0);
 let count=0, equalCollisionDiff=null;
 for(let n=2;n<=20;n++){
   const all=parts(n), seen={}; count+=all.length;
   const sf=(p,q)=>p.reduce((s,v)=>s+BigInt(v)*BigInt(n-v)**BigInt(q),0n);
   for(let p of all){
     let k=p.length, bal=Array.from({length:k},(_,i)=>(n/k|0)+(i<n%k?1:0));
     for(let q=1;q<=8;q++){
       totals[q]++;
       if(sf(p,q)>sf(bal,q)){exceptions[q]++;if(!first[q])first[q]={n,q,p,bal,missP:String(sf(p,q)),missBal:String(sf(bal,q)),den:String(BigInt(n)**BigInt(q+1))};}
     }
     let c=p.reduce((s,v)=>s+v*v,0), t=String(sf(p,2));
     if(c in seen && seen[c].t!==t && !equalCollisionDiff)equalCollisionDiff={n,c,p,p2:seen[c].p,missP:t,missP2:seen[c].t};
     if(!(c in seen))seen[c]={p,t};
   }
 }
 return {count,totals,exceptions,first,equalCollisionDiff};
}
```
Result: `{"count":2712,"totals":[0,2712,2712,2712,2712,2712,2712,2712,2712],"exceptions":[0,0,0,0,71,135,242,374,546],"first":[null,null,null,null,{"n":4,"q":4,"p":[3,1],"bal":[2,2],"missP":"84","missBal":"64","den":"1024"},{"n":4,"q":5,"p":[3,1],"bal":[2,2],"missP":"246","missBal":"128","den":"4096"},{"n":4,"q":6,"p":[3,1],"bal":[2,2],"missP":"732","missBal":"256","den":"16384"},{"n":4,"q":7,"p":[3,1],"bal":[2,2],"missP":"2190","missBal":"512","den":"65536"},{"n":4,"q":8,"p":[3,1],"bal":[2,2],"missP":"6564","missBal":"1024","den":"262144"}],"equalCollisionDiff":{"n":6,"c":18,"p":[3,3],"p2":[4,1,1],"missP":"54","missP2":"66"}}`

### 3 two block block-sensitivity vs spectrum
```js
function spectral(){
  function scan(a,b){
    const W=b+1,N=(a+1)*W;
    const init=Array.from({length:N},(_,i)=>[i/W|0,i%W]);
    const pairs=init.flatMap(([x,y],i)=>[[x+1,y,a-x,x+1],[x,y+1,b-y,y+1]].filter(([u,v])=>u<=a&&v<=b).map(([u,v,d,e])=>[i,u*W+v,d,e]));
    const V=init.map(([x,y],i)=>(x+y)%2===0?i:-1).filter(i=>i>=0);
    let spectra=0, screened=0,violations=[],bsCounts={},nontrivial=0;
    for(let g=0;g<(1<<(N-1));g++){  // fix f(0,0)=0 by output complement
      ++screened;
      const F=i=>i>0?g>>(i-1)&1:0;
      let bs=0;
      for(let i=0;i<N;i++){
        const [x,y]=init[i],caps=[a-x,x,b-y,y];
        const types=init.flatMap(([u,v],j)=>F(i)===F(j)?[]:[[Math.max(0,u-x),Math.max(0,x-u),Math.max(0,v-y),Math.max(0,y-v)]]);
        const memo={}; 
        function solve(s){
          const k=s.join(); if(k in memo)return memo[k];
          let out=0;
          for(let t of types)if(t.every((v,j)=>v<=s[j]))out=Math.max(out,1+solve(s.map((v,j)=>v-t[j])));
          return memo[k]=out;
        }
        bs=Math.max(bs,solve(caps));
      }
      bsCounts[bs]=(bsCounts[bs]||0)+1;
      if(!bs)continue;
      nontrivial+=bs>Math.max(a,b);
      const Q=Array.from({length:N},()=>Array(N).fill(0));
      for(let [i,j,d,e] of pairs)if(F(i)!==F(j)){Q[i][j]=d;Q[j][i]=e;}
      const M=V.map(i=>V.map(j=>BigInt((i===j?bs:0)-Q[i].reduce((z,q,k)=>z+q*Q[k][j],0))));
      let prev=1n,pd=true;
      for(let k=0;k<M.length;k++){
        const p=M[k][k];if(p<=0n){pd=false;break;}
        for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/prev;
        prev=p;
      }
      spectra++;
      if(pd)violations.push({g,bs});
    }
    return {a,b,screened,spectra,nontrivial,violations,bsCounts};
  }
  return [[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]].map(([a,b])=>scan(a,b));
}
```
Result: `[{"a":1,"b":1,"screened":8,"spectra":7,"nontrivial":5,"violations":[],"bsCounts":{"0":1,"1":2,"2":5}},{"a":1,"b":2,"screened":32,"spectra":31,"nontrivial":21,"violations":[],"bsCounts":{"0":1,"1":1,"2":9,"3":21}},{"a":1,"b":3,"screened":128,"spectra":127,"nontrivial":94,"violations":[],"bsCounts":{"0":1,"1":1,"2":1,"3":31,"4":94}},{"a":2,"b":2,"screened":256,"spectra":255,"nontrivial":245,"violations":[],"bsCounts":{"0":1,"2":10,"3":52,"4":193}},{"a":2,"b":3,"screened":2048,"spectra":2047,"nontrivial":1997,"violations":[],"bsCounts":{"0":1,"2":4,"3":46,"4":339,"5":1658}},{"a":3,"b":3,"screened":32768,"spectra":32767,"nontrivial":32733,"violations":[],"bsCounts":{"0":1,"2":2,"3":32,"4":438,"5":4002,"6":28293}}]`

### 3 strengthened full-size bound
```js
function spectral(){
  function scan(a,b){
    const W=b+1,N=(a+1)*W;
    const init=Array.from({length:N},(_,i)=>[i/W|0,i%W]);
    const pairs=init.flatMap(([x,y],i)=>[[x+1,y,a-x,x+1],[x,y+1,b-y,y+1]].filter(([u,v])=>u<=a&&v<=b).map(([u,v,d,e])=>[i,u*W+v,d,e]));
    const V=init.map(([x,y],i)=>(x+y)%2===0?i:-1).filter(i=>i>=0);
    let spectra=0, screened=0,violations=[],bsCounts={},nontrivial=0;
    for(let g=0;g<(1<<(N-1));g++){  // fix f(0,0)=0 by output complement
      ++screened;
      const F=i=>i>0?g>>(i-1)&1:0;
      if(!pairs.some(([i,j])=>j-i===W&&F(i)!==F(j))||!pairs.some(([i,j])=>j-i===1&&F(i)!==F(j)))continue; 
const bs=a+b; bsCounts[bs]=(bsCounts[bs]||0)+1;
      if(!bs)continue;
      nontrivial+=bs>Math.max(a,b);
      const Q=Array.from({length:N},()=>Array(N).fill(0));
      for(let [i,j,d,e] of pairs)if(F(i)!==F(j)){Q[i][j]=d;Q[j][i]=e;}
      const M=V.map(i=>V.map(j=>BigInt((i===j?bs:0)-Q[i].reduce((z,q,k)=>z+q*Q[k][j],0))));
      let prev=1n,pd=true;
      for(let k=0;k<M.length;k++){
        const p=M[k][k];if(p<=0n){pd=false;break;}
        for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/prev;
        prev=p;
      }
      spectra++;
      if(pd)violations.push({g,bs});
    }
    return {a,b,screened,spectra,nontrivial,violationCount:violations.length,first:violations[0],bsCounts};
  }
  return [[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]].map(([a,b])=>scan(a,b));
}
```
Result: `[{"a":1,"b":1,"screened":8,"spectra":5,"nontrivial":5,"violationCount":0,"bsCounts":{"2":5}},{"a":1,"b":2,"screened":32,"spectra":27,"nontrivial":27,"violationCount":0,"bsCounts":{"3":27}},{"a":1,"b":3,"screened":128,"spectra":119,"nontrivial":119,"violationCount":0,"bsCounts":{"4":119}},{"a":2,"b":2,"screened":256,"spectra":249,"nontrivial":249,"violationCount":0,"bsCounts":{"4":249}},{"a":2,"b":3,"screened":2048,"spectra":2037,"nontrivial":2037,"violationCount":0,"bsCounts":{"5":2037}},{"a":3,"b":3,"screened":32768,"spectra":32753,"nontrivial":32753,"violationCount":0,"bsCounts":{"6":32753}}]`

### 3 full-size bound failure in three blocks
```js
function three(){
 function trial(D){
  const [a,b,c]=D,W=c+1,U=(b+1)*W;
  const N=(a+1)*U,A=Array.from({length:N},(_,i)=>[i/U|0,(i%U)/W|0,i%W]),stride=[U,W,1];
  const pairs=A.flatMap((w,i)=>w.flatMap((h,k)=>h<D[k]?[[i,i+stride[k],D[k]-h,h+1,k]]:[]));
  const V=A.map((w,i)=>w.reduce((s,x)=>s+x,0)%2===0?i:-1).filter(i=>i>=0);
  let checked=0, fail=0,first=null;
  for(let g=0;g<(1<<(N-1));g++){
    const F=i=>i>0?g>>(i-1)&1:0;
    let active=0, Q=Array.from({length:N},()=>Array(N).fill(0));
    for(let [i,j,d,e,k] of pairs)if(F(i)!==F(j)){Q[i][j]=d;Q[j][i]=e;active|=1<<k;}
    if(active!==7)continue;checked++;
    const M=V.map(i=>V.map(j=>BigInt((i===j?a+b+c:0)-Q[i].reduce((z,q,k)=>z+q*Q[k][j],0))));
    let prev=1n,pd=true;
    for(let k=0;k<M.length;k++){
     const p=M[k][k];if(p<=0n){pd=false;break;}
     for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/prev;
     prev=p;
    }
    if(pd){fail++;if(first===null)first=g;}
  }
  return {D,checked,fail,first};
 }
 return [[1,1,1],[1,1,2],[1,2,2]].map(trial);
}
```
Result: `[{"D":[1,1,1],"checked":109,"fail":12,"first":23},{"D":[1,1,2],"checked":1983,"fail":24,"first":158},{"D":[1,2,2],"checked":130761,"fail":48,"first":1278}]`

### 4 triangle runs
```js
function GI(){
 function permutations(n){if(!n)return [[]];return permutations(n-1).flatMap(p=>Array.from({length:n},(_,i)=>p.slice(0,i).concat(n-1,p.slice(i))));}
 let results=[];
 for(let m=2;m<=4;m++){
   let P=permutations(m),id=Array.from({length:m},(_,i)=>i);
   const comp=(a,b)=>a.map((_,i)=>a[b[i]]);
   const eq=(a,b)=>a.every((e,i)=>e===b[i]);
   let total=0,sat=0,arcFalse=0,propFail=0;
   for(let p of P)for(let q of P)for(let r of P){
     ++total;  // G has identity along all 3 directed matching edges; H has p,q,r
     let enumerate=P.some(h0=>{let h1=comp(p,h0),h2=comp(q,h1);return eq(h0,comp(r,h2));});
     const holonomy=eq(comp(r,comp(q,p)),id);
     sat+=enumerate; arcFalse+=!enumerate; propFail+=enumerate!==holonomy;
   }
   results.push({m,total,sat,arcFalse,propFail});
 }
 return results;
}
```
Result: `[{"m":2,"total":8,"sat":4,"arcFalse":4,"propFail":0},{"m":3,"total":216,"sat":36,"arcFalse":180,"propFail":0},{"m":4,"total":13824,"sat":576,"arcFalse":13248,"propFail":0}]`

### 4 general matching components
```js
function GI_general(){
 function perms(n){if(!n)return [[]];return perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>p.slice(0,i).concat(n-1,p.slice(i))));}
 const m=3,n=4,P=perms(m),E=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];
 let state=9158119;function rng(k){state=(Math.imul(state,1664525)+1013904223)>>>0;return ((state>>>8)%k);}
 function brute(A,B,edges){
   function f(h){if(h.length===n)return true;for(let p of P){let hs=h.concat([p]);if(edges.every(([i,j],k)=>i>=hs.length||j>=hs.length||p.every((_,x)=>hs[j][A[k][x]]===B[k][hs[i][x]]))&&f(hs))return true;}return false;
   }return f([]);
 }
 function componentSolver(A,B,edges){
  const adj=x=>{const out=Array.from({length:n*m},()=>[]);for(let e=0;e<edges.length;e++){let [i,j]=edges[e];for(let q=0;q<m;q++){const a=i*m+q,b=j*m+x[e][q];out[a].push([e,b]);out[b].push([e,a]);}}return out;},S=adj(A),T=adj(B);
  function traverse(i,j){
    let u=[i],v=[j],fm=new Map([[i,j]]),inv=new Map([[j,i]]);if((i/m|0)!==(j/m|0))return null;
    for(let k=0;k<u.length;k++){if(S[u[k]].length!==T[v[k]].length)return null;
      for(let f=0;f<S[u[k]].length;f++){
       let [ei,x]=S[u[k]][f],[ej,y]=T[v[k]][f];
       if(ei!==ej||(x/m|0)!==(y/m|0)||(fm.has(x)&&fm.get(x)!==y)||(inv.has(y)&&inv.get(y)!==x))return null;
       if(!fm.has(x)){fm.set(x,y);inv.set(y,x);u.push(x);v.push(y);}
      }
    }return [u,v];
  }
  let usedS=new Set,usedT=new Set;
  for(let i=0;i<n*m;i++)if(!usedS.has(i)){
    let pair=null;
    for(let j=0;j<n*m;j++)if(!usedT.has(j)&&(pair=traverse(i,j)))break;
    if(!pair)return false;pair[0].forEach(x=>usedS.add(x));pair[1].forEach(x=>usedT.add(x));
  }return true;
 }
 let trueCt=0,falseCt=0,bad=0;
 for(let tt=0;tt<500;tt++){
  const edges=E.filter(()=>rng(2)),A=edges.map(()=>P[rng(P.length)]),B=edges.map(()=>P[rng(P.length)]);
  const x=brute(A,B,edges),y=componentSolver(A,B,edges); if(x)trueCt++;else falseCt++;bad+=x!==y;
 }
 return {trueCt,falseCt,bad};
}
```
Result: `{"trueCt":348,"falseCt":152,"bad":0}`

## Follow-up — exact challenge of S4
For the 84 profiles with λ² < total inputs, computed true raw-cube block sensitivity by independent disjoint-block subset DP, then tested the integer (bs) using fraction-free Sylvester again. Found zero counterexamples. Other both-active profiles in these 132,853 pass automatically since bs ≤ input count. Cases with inactive blocks are already covered by the ≤2-block theorem. Counts by exceptional profile: (1,1,1) 12 with bs=2; (1,1,2) 24 with bs=3; (1,2,2) 32 with bs=3 and 16 with bs=4. S4 remains a finite pass, not an arbitrary-size theorem. This candidate follows a falsified stronger generalization (S3), rather than counting a repeat of that check.

```js
function three(){
 function trial(D){
  const [a,b,c]=D,W=c+1,U=(b+1)*W;
  const N=(a+1)*U,A=Array.from({length:N},(_,i)=>[i/U|0,(i%U)/W|0,i%W]),stride=[U,W,1];
  const pairs=A.flatMap((w,i)=>w.flatMap((h,k)=>h<D[k]?[[i,i+stride[k],D[k]-h,h+1,k]]:[]));
  const V=A.map((w,i)=>w.reduce((s,x)=>s+x,0)%2===0?i:-1).filter(i=>i>=0);
  let checked=0, fail=0,first=null,bsFailures=0, byBs={};
  for(let g=0;g<(1<<(N-1));g++){
    const F=i=>i>0?g>>(i-1)&1:0;
    let active=0, Q=Array.from({length:N},()=>Array(N).fill(0));
    for(let [i,j,d,e,k] of pairs)if(F(i)!==F(j)){Q[i][j]=d;Q[j][i]=e;active|=1<<k;}
    if(active!==7)continue;checked++;
    function pdAt(cut) {
    const M=V.map(i=>V.map(j=>BigInt((i===j?cut:0)-Q[i].reduce((z,q,k)=>z+q*Q[k][j],0))));
    let prev=1n,pd=true;
    for(let k=0;k<M.length;k++){
     const p=M[k][k];if(p<=0n){pd=false;break;}
     for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/prev;
     prev=p;
    }
    return pd;
    }
    if(pdAt(a+b+c)){
        fail++;if(first===null)first=g;
        let X=1<<(a+b+c);
        const pc=x=>x.toString(2).replaceAll('0','').length;
        const Fraw=x=>F(pc(x&((1<<a)-1))*U+pc(x>>a&((1<<b)-1))*W+pc(x>>(a+b)));
        let best=0;
        for(let x=0;x<X;x++){
          const dp=Array(X).fill(0);
          for(let S=1;S<X;S++)for(let B=S;B;B=(B-1)&S)if(Fraw(x)!==Fraw(x^B))dp[S]=Math.max(dp[S],1+dp[S^B]);
          best=Math.max(best,dp[X-1]);
        }
        byBs[best]=(byBs[best]||0)+1;
        if(pdAt(best))bsFailures++;
    }
  }
  return {D,checked,fail,first,bsFailures,byBs};
 }
 return [[1,1,1],[1,1,2],[1,2,2]].map(trial);
}
```
Result: `[{"D":[1,1,1],"checked":109,"fail":12,"first":23,"bsFailures":0,"byBs":{"2":12}},{"D":[1,1,2],"checked":1983,"fail":24,"first":158,"bsFailures":0,"byBs":{"3":24}},{"D":[1,2,2],"checked":130761,"fail":48,"first":1278,"bsFailures":0,"byBs":{"3":32,"4":16}}]`
