# Fifty hypothesis tests across fifteen problems

One research batch, H01–H50. A scoped proof or refutation is not an advance on the unrestricted conjecture. Enumeration counts and repeated tests are not additional hypotheses. See [the state-of-the-art audit](../PRIOR-ART-AUDIT.md) and [the scope of the five-input theorem](29-five-input-disjoint-blocks.md).

| Subject | IDs |
|---|---|
| One-way functions | H01–H04 |
| Hadamard matrices | H22–H24 |
| Boolean complexity | H05–H08 |
| Graph isomorphism | H09–H11 |
| Spherical codes | H25–H27 |
| Orientable cycle double covers | H12–H14 |
| Hirsch | H28–H30 |
| Erdős–Gyárfás | H15–H17 |
| Graph reconstruction | H18–H21 |
| Euclidean TSP | H31–H34 |
| Site percolation | H41–H43 |
| Kelvin foam | H44–H46 |
| Berry–Tabor | H35–H37 |
| KPZ | H38–H40 |
| Lehmer | H47–H50 |

**Outcome:** 39 propositions confirmed in their stated scopes (some positive controls reproduce known results), 11 refuted or rejected as useful in the stated test, 0 untested. No global conjecture closure or world record is claimed.

## Batch of 50 (H01–H11)

Counts of configurations are not extra hypotheses. Algebraic propositions are proved/refuted; source comparisons indicate methods credited and no priority claim. No new asymptotic one-way hardness result or general GI algorithm.

### Problem 1 — finite fiber distributions, four hypotheses
H01 [proved]. Among maps from N equiprobable inputs onto k image values, the largest one-shot repeated-match probability is ((N−k+1)^2+k−1)/N². Indeed for any two non-unit positive fiber sizes a≥b≥2, replacing (a,b) by (a+1,b−1) increases the sum of squares by 2(a−b+1)>0. Iterate to the maximal profile (N−k+1,1,…,1). This is the upper-extremum complement to, not a repeat of, the earlier balanced-minimization test.
H02 [proved]. For a fixed finite map, q distinct uniformly chosen candidates (1≤q≤N) are at least as likely to match the output fiber of an independent uniform input as q independent draws with replacement. Conditional on a fiber of size m, the two miss probabilities are C(N−m,q)/C(N,q) and (1−m/N)^q. In the first product every factor (N−m−j)/(N−j) is at most 1−m/N; if q>N−m first miss is zero. Average using m/N. This is purely finite probability, not attack assistance or a hardness result.
H03 [proved]. If p_i are fiber frequencies and C=Σ p_i², the success S₂ of two independent uniform candidates obeys the sharp upper bound S₂≤2C−C². Formula is S₂=2C−Σp_i³; by Jensen under random size-biased p_i, Σp_i³≥(Σp_i²)², with equality precisely for uniform positive fibers. Sharpness means equality is attained at every reciprocal-of-an-integer C; it does not assert attainability for every real C.
H04 [refuted]. N, image size k, and C do not jointly determine S₂. At N=9, k=3, fibers (4,4,1) and (5,2,2) both have Σm²=33, but Σm³=129 and 141 respectively. This is stronger than the previous counterexample, which had different image sizes. Exact enumeration of all integer partitions shows N=9 is minimal in this finite model; 2,712 profiles through N=20 were replayed. Conceptual prior art: Rényi's entropy framework https://digicoll.lib.berkeley.edu/record/112906 and Liu–Pass https://arxiv.org/abs/2009.11514 for genuine OWF existence, which this toy analysis does not settle.

### Problem 3 — new five-input antichain families, four hypotheses
Use weighted spectral Huang (Aaronson et al. https://arxiv.org/abs/2010.12629 applied via disjoint AND substitutions as detailed in Round 5), plus exact determinant method from Round 6; credit Tal https://eccc.weizmann.ac.il/report/2012/163/ and Gilmer–Saks–Srinivasan https://arxiv.org/abs/1306.0630 for composition mechanics. All weighted graph conclusions concern all positive real capacities unless explicit finite counterexample. An outer-root minimal-set family is an antichain; a family of sets with no one containing another.

H05 [proved]. For antichain type (1,1,3), weighted degree settles all but 729 of the 4,194,304 normalized rooted truth tables, for every positive capacity tuple simultaneously. Name the two singleton coordinates A and B; normalize the three complementary selector capacities to their minimum d, which suffices by monotonicity. The packing target is a+b+d. Represent the outer function by eight 4-bit truth slices across A,B; selector centers are 0 except the all-ones selector whose center is 1. Bottom slice has A/B neighbors 1. If the coefficient of AB differs across the eight slices, some monomial contains A,B plus at least one selector, so spectral Huang proves the bound. Otherwise common coefficient is necessarily −1: bottom coefficient is −2 or −1; top center 1 gives coefficient ≥−1. Bottom and top both then unique (masks 14,7), each other slice has exactly three possibilities (masks 2,4,14). Thus 3^6=729 residual.
H06 [refuted]. For these 729 residual tables a single weighted sensitivity star does NOT always reach a+b+d. Explicit slice masks [14,2,2,2,2,2,2,7] at (a,b,d)=(3,5,1) give maximal star squared weight 8 vs threshold 9. Indeed all eight slice profiles and 32 vertices can be checked directly. Across 729 residuals the chosen weights produce exactly 28 star failures. This is a new antichain and not the earlier (1,1,1,2) local obstruction.
H07 [proved]. Arity-five family (1,1,3) satisfies the full spectral bound. For all 729 H05 residuals, exact principal determinants in unsplit homogeneous ordered cone a≤b,d arbitrary give 701 with order-1 certificate and 28 more with order-2; zero unresolved. The weighted guarantee does not depend on test-selected weights. Counts are for labeled table instances in the ordered cone (WLOG relabel the two singleton directions; entire table set exhausted).
H08 [proved]. Arity-five family (1,2,2), one singleton A and disjoint pairs, also satisfies the weighted spectral bound. Normalize each pair to its own minimum b or c; target a+b+c. Let f_0(B,C), f_1(B,C) be 4×4 selector pair-state tables obtained by fixing A. If h=f_1−f_0 has a mixed monomial using at least one variable from each pair, the monomial times A reaches weighted degree target. Otherwise h(x,y)=h(x,0)+h(0,y)−h(0,0) on the 4×4 grid. The antichain fixes f_0 to zero on the 3×3 square of each pair state 00,01,10 and to one at (11,00),(00,11); f_1 root is one. Hence there are 2^20 total normalized tables, only 32 candidates for f_0 and 64 free boundary seeds for f_1 under additive h; exactly 56 of those give Boolean interior completions (checked constructively). Residual exact certificates over ordered b≤c, a arbitrary: 52 scalar and 4 order-two, all pass. Weighted closings are independent of finite controls; candidate original restricted lemmas, priority not asserted.

### Problem 4 — colored graph isomorphism as finite-domain permutation CSP, three hypotheses
Assume fixed labeled corresponding color cells of the same size, with a variable choosing a bijection for each, and a binary relation given by intercell adjacency consistency; intracell information is encoded as unary restrictions. Noninteractions (common empty/complete blocks) are omitted. These are restricted GI statements, not bounds on general GI. Classical tree consistency prior art: Freuder (1982) https://www.cs.cmu.edu/~arielpro/mfai_papers/jacm82.pdf and Dechter–Pearl https://doi.org/10.1016/0004-3702(89)90037-4 ; benchmark general GI against Babai quasi-P or https://arxiv.org/abs/2611.01399 (claim n^{O(log d)} as of that preprint, not polynomial general).
H09 [proved; known CSP idea, new controlled GI experiment]. If the graph of genuinely constraining intercell blocks is a forest, nonempty arc-consistent permutation domains imply a full color-preserving isomorphism. Root each tree and choose root values; every node value has a support in each child domain; independently recurse. Converse since a global solution survives every pruning. Across 1,000 seeded five-cell (size-three each) forest pairs, 610 satisfiable, zero discrepancies versus permutation brute force.
H10 [proved]. Intercell compatibility relations between row/column permutations are empty or left cosets of subgroups in the product of the coordinate symmetric groups, and relational composition along a path preserves 'empty or coset'. The first claim is the transporter/stabilizer identity for a group action. For composition, lift both cosets to inverse images under coordinate projections of G×H×J; each nonempty inverse image is a left coset, their intersection is empty or a coset of the intersected subgroups, and projection to G×J again preserves cosets. Note caveat: arbitrary unary domain pruning is not generally coset-preserving. Independent exact closure checks on 9,000 local relations and 2,000 two-edge path relations, zero mismatches.
H11 [proved/exact method; distinct from old matching-triangle holonomy]. For arbitrary intercell blocks on a unicyclic interaction component, after ordinary arc-consistency removes unsupported tree branches, the Boolean matrix product of the restricted relations around the cycle has a nonzero diagonal entry iff a global isomorphism exists. Each such diagonal fixes a consistent closed path around the cycle; attach the trees using H09. No group action simplification or matching-only assumption needed. Across 1,000 seeded five-cell unicyclic pairs (arbitrary 3×3 binary intercell relations, with adversarial matching controls), 428 satisfiable, zero discrepancies vs brute force; arc consistency alone false on 172 pairs. Complexity polynomial in EXPLICIT relation tables, not polynomial in arbitrary color-cell size (domains may have factorial size).

### OWF finite replay
```js
function countOWF(){
 function parts(n,m=n){if(!n)return [[]];let p=[];for(let i=Math.min(n,m);i>0;i--)for(let z of parts(n-i,i))p.push([i,...z]);return p;}
 let total=0,mom=0,min=null,hyp1=0,rows=[];
 let C=(n,k)=>{if(n<k)return 0n;let y=1n;for(let i=1;i<=k;i++)y=y*BigInt(n+1-i)/BigInt(i);return y;},wtest=0;
 for(let n=2;n<=20;n++){
  let vals=parts(n),seen=new Map,found=0;total+=vals.length;
  for(let p of vals){
   let k=p.length,u=p.reduce((s,v)=>s+v*v,0),v=p.reduce((s,v)=>s+v**3,0);
   if(u>(n-k+1)**2+k-1)hyp1++;
   if(n*v<u*u)mom++;
   let key=k+":"+u,old=seen.get(key);
   if(old&&old.v!==v){found++;if(!min)min={n,k,u,p,p2:old.p,v,v2:old.v};}
   else if(!old)seen.set(key,{v,p});
   for(let q=1;q<=Math.min(8,n);q++){
    let missNo=p.reduce((s,m)=>s+BigInt(m)*C(n-m,q),0n),missRe=p.reduce((s,m)=>s+BigInt(m)*BigInt(n-m)**BigInt(q),0n);
    if(missNo*BigInt(n)**BigInt(q)>missRe*C(n,q))wtest++;
   }
  }
  rows.push({n,profiles:vals.length,found});
 }
 return {total,hyp1,mom,min,wtest,rows};
}
```
Result: `{"total":2712,"hyp1":0,"mom":0,"min":{"n":9,"k":3,"u":33,"p":[4,4,1],"p2":[5,2,2],"v":129,"v2":141},"wtest":0,"rows":[{"n":2,"profiles":2,"found":0},{"n":3,"profiles":3,"found":0},{"n":4,"profiles":5,"found":0},{"n":5,"profiles":7,"found":0},{"n":6,"profiles":11,"found":0},{"n":7,"profiles":15,"found":0},{"n":8,"profiles":22,"found":0},{"n":9,"profiles":30,"found":1},{"n":10,"profiles":42,"found":2},{"n":11,"profiles":56,"found":3},{"n":12,"profiles":77,"found":7},{"n":13,"profiles":101,"found":10},{"n":14,"profiles":135,"found":20},{"n":15,"profiles":176,"found":31},{"n":16,"profiles":231,"found":48},{"n":17,"profiles":297,"found":73},{"n":18,"profiles":385,"found":119},{"n":19,"profiles":490,"found":163},{"n":20,"profiles":627,"found":235}]}`

### GI seeded replay
```js
function coloredCSP(){
 const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], U=[0,1,2,3,4,5]; 
 const comp=(a,b)=>P.findIndex(p=>p.every((y,i)=>y===P[a][P[b][i]])), inv=U.map(a=>U.find(b=>comp(a,b)===0));
 const move=(mask,r,c)=>{let o=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)o|=(mask>>(3*i+j)&1)<<(3*P[r][i]+P[c][j]);return o;};
 function relation(A,B){return U.map(p=>U.map(q=>move(A,p,q)===B));}
 function coset(R){
   let A=[];for(let p of U)for(let q of U)if(R[p][q])A.push([p,q]);
   if(!A.length)return true;
   const [u,v]=A[0],Z=A.map(([a,b])=>[comp(inv[u],a),comp(inv[v],b)]),W=new Set(Z.map(x=>6*x[0]+x[1]));
   return Z.every(([a,b])=>Z.every(([c,d])=>W.has(6*comp(a,c)+comp(b,d))));
 }
 let seed=10548213;function r(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
 const N=5, tree=[[0,1],[1,2],[2,3],[2,4]], cyc=[[0,1],[1,2],[2,0],[2,3],[3,4]];
 function brute(E,R){
   function go(a){let i=a.length;if(i===N)return true;for(let p of U){let z=a.concat(p);if(E.every(([v,w],k)=>v>=z.length||w>=z.length||R[k][z[v]][z[w]])&&go(z))return true;}return false;
   }return go([]);
 }
 function reduce(E,R){
  const D=Array.from({length:N},()=>U.slice());let pace=true;
  while(pace){pace=false;for(let t=0;t<E.length;t++){
    let [v,w]=E[t],a=D[v].filter(i=>D[w].some(j=>R[t][i][j])),b=D[w].filter(j=>a.some(i=>R[t][i][j]));
    if(a.length!==D[v].length||b.length!==D[w].length)pace=true;
    D[v]=a;D[w]=b;
  }}return D;
 }
 const chain=(A,B)=>U.map(i=>U.map(j=>U.some(k=>A[i][k]&&B[k][j])));
 const result={forest:{count:0,sat:0,wrong:0},cycle:{count:0,sat:0,wrong:0,arcFalse:0,counter:null},pairChecks:0,pathChecks:0,cosetMismatch:0};
 for(let trial=0;trial<1000;trial++)for(let c=0;c<2;c++){
  const E=c?cyc:tree,best=U.map(()=>r(6)), masks=[],R=E.map(([u,v],k)=>{
    let a=r(512),s=trial%5;
    let b=s===0?move(a,best[u],best[v]):s===1?move(a,r(6),r(6)):s===2?r(512):s===3?move(273,best[u],best[v]):move(273,r(6),r(6));
    if(s>=3)a=273;
    masks.push([a,b]);
    return relation(a,b);
  });
  for(let M of R){result.pairChecks++;result.cosetMismatch+=!coset(M);}
  let rpath=chain(R[0],R[1]);result.pathChecks++;result.cosetMismatch+=!coset(rpath);
  let exact=brute(E,R),D=reduce(E,R),ac=D.every(d=>d.length), val=ac;
  if(c&&ac){
    const Rg=[0,1,2].map(k=>U.map(i=>U.map(j=>D[E[k][0]].includes(i)&&D[E[k][1]].includes(j)&&R[k][i][j])));
    const C=chain(chain(Rg[0],Rg[1]),Rg[2]);val=U.some(i=>C[i][i]);
  }
  let B=c?result.cycle:result.forest;
  B.count++;B.sat+=exact;B.wrong+=exact!==val;
  if(c&&ac&&!exact){B.arcFalse++;if(!B.counter)B.counter={masks,domains:D};}
 }
 return result;
}
```
Result: `{"forest":{"count":1000,"sat":610,"wrong":0},"cycle":{"count":1000,"sat":428,"wrong":0,"arcFalse":172,"counter":{"masks":[[273,266],[273,161],[273,140],[273,266],[273,98]],"domains":[[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5]]}},"pairChecks":9000,"pathChecks":2000,"cosetMismatch":0}`

### Weighted certificate replay for H05–H08
```js
function tripSlices(){
 const c=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1);
 const arr=[3,5,7].filter(f=>false); const m=Array.from({length:16},(_,i)=>i).filter(x=>!(x&1)&&c(x)===-1);
 const tables=[];
 for(let z=0;z<3**6;z++){let k=z,x=[14];for(let j=0;j<6;j++){x.push(m[k%3]);k=k/3|0;}x.push(7);tables.push(x);}
 return tables;
}
function twoPairs(){
 let out=[];
 for(let m=0;m<32;m++){
  const fixed={0:0,1:0,2:0,4:0,5:0,6:0,8:0,9:0,10:0,3:1,12:1};
  const b=Array.from({length:16},(_,i)=>i), free=b.filter(i=>!(i in fixed)); 
  const f0=b.map(i=>i in fixed?fixed[i]:(m>>free.indexOf(i)&1));
  for(let n=0;n<64;n++){
   const h0i=[1,4,8,12,2,3];  // all first row/column except 0, order irrelevant
   const f1=Array(16).fill(0); f1[0]=1;
   for(let j=0;j<6;j++)f1[h0i[j]]=n>>j&1;
   let ok=true; 
   for(let x=1;x<4;x++)for(let y=1;y<4;y++){
      let i=x+4*y;
      f1[i]=f0[i]+f1[x]-f0[x]+f1[4*y]-f0[4*y]-1;
      if(f1[i]<0||f1[i]>1)ok=false;
   }
   if(ok)out.push(Array.from({length:32},(_,i)=>(i&1?f1:f0)[i>>1]));
  }
 }
 return out;
}
const classifyTriples=function minorsGeneric(tables,maxK){
 const bits=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const L=[[[0,1,0,0],[0,1,1,0],[1,0,0,0]]]; // cone 0: a≤b≤c, selector unrestricted
 for(let r=0;r<3;r++){
  let ord=[0,1];ord.splice(r,0,2);
  L.push([0,1,2].map(i=>[0,1,2,3].map(j=>Number(j<=ord.indexOf(i)))));
 }
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=[0,0,0,0,0],hist={},still=[],byOrder={};
 let maskIndex=x=>x>=4?2:bits.indexOf(x);
 for(let ss of tables){
   const F=x=>ss[x>>2]>>(x&3)&1, S=V.map(x=>bits.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>LL.slice(0,4).reduce((z,q,i)=>z.map((v,j)=>v+q[j]),[0,0,0,0]).map((v,j)=>v-bits.reduce((z,d,i)=>z+((m&d)?LL[maskIndex(d)][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=bits.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(maskIndex)]:null;
   }));
   let has=Array(4).fill(false), need=7,sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}
      let x=W[i],sign=1;
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){
        let y=W[j],e=x===y?[1,[4+x]]:edges[x][y];
        // Cofactor sign counts earlier assigned columns larger than new column.
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}
      }
     }
     dfs(0,0,1,[]);
     for(let r=0;r<4;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<4?L[r][i]:diag[r][i-4], z=new Map;
          for(let [q,h] of t)for(let j=0;j<4;j++)if(a[j]){let b=q+(1<<(4*j));z.set(b,(z.get(b)||0)+a[j]*h);}t=z;
        }
        for(let [b,v] of t)acc.set(b,(acc.get(b)||0)+v);
       }
       if([...acc.values()].every(v=>v<=0)){has[r]=true;goodRegion[r]++;if(r===0){need=0;break;}need&=~(1<<(r-1));}
     }
     if(!need){sz=k;break;}
    }
    if(!need)break;
   }
   if(!need){hist[sz]=(hist[sz]||0)+1;}
   else {still.push({ss,need});byOrder[need]=(byOrder[need]||0)+1;}
 }
 return {goodRegion,hist,left:still.length,byOrder,still};
};
const classifyPairs=function minorsGeneric(tables,maxK){
 const bits=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const L=[[[1,0,0,0],[0,1,0,0],[0,1,1,0]]]; // cone 0: a≤b≤c, selector unrestricted
 for(let r=0;r<3;r++){
  let ord=[1,2];ord.splice(r,0,0);
  L.push([0,1,2].map(i=>[0,1,2,3].map(j=>Number(j<=ord.indexOf(i)))));
 }
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=[0,0,0,0,0],hist={},still=[],byOrder={};
 let maskIndex=x=>x===1?0:x<8?1:2;
 for(let ss of tables){
   const F=x=>ss[x], S=V.map(x=>bits.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>LL.slice(0,4).reduce((z,q,i)=>z.map((v,j)=>v+q[j]),[0,0,0,0]).map((v,j)=>v-bits.reduce((z,d,i)=>z+((m&d)?LL[maskIndex(d)][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=bits.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(maskIndex)]:null;
   }));
   let has=Array(4).fill(false), need=7,sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}
      let x=W[i],sign=1;
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){
        let y=W[j],e=x===y?[1,[4+x]]:edges[x][y];
        // Cofactor sign counts earlier assigned columns larger than new column.
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}
      }
     }
     dfs(0,0,1,[]);
     for(let r=0;r<4;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<4?L[r][i]:diag[r][i-4], z=new Map;
          for(let [q,h] of t)for(let j=0;j<4;j++)if(a[j]){let b=q+(1<<(4*j));z.set(b,(z.get(b)||0)+a[j]*h);}t=z;
        }
        for(let [b,v] of t)acc.set(b,(acc.get(b)||0)+v);
       }
       if([...acc.values()].every(v=>v<=0)){has[r]=true;goodRegion[r]++;if(r===0){need=0;break;}need&=~(1<<(r-1));}
     }
     if(!need){sz=k;break;}
    }
    if(!need)break;
   }
   if(!need){hist[sz]=(hist[sz]||0)+1;}
   else {still.push({ss,need});byOrder[need]=(byOrder[need]||0)+1;}
 }
 return {goodRegion,hist,left:still.length,byOrder,still};
};
console.log(classifyTriples(tripSlices(),4));
console.log(classifyPairs(twoPairs(),4));
// Direct local-star obstruction check
const f=[14,2,2,2,2,2,2,7];
const val=x=>f[x>>2]>>(x&3)&1;
console.log(Math.max(...Array.from({length:32},(_,x)=>[1,2,4,8,16].reduce((s,d,i)=>s+(val(x)!==val(x^d)?[3,5,1,1,1][i]:0),0))));
```
Triples: `{"goodRegion":[729,0,68,462,0],"hist":{"1":701,"2":28},"left":0,"byOrder":{},"still":[]}`

Pairs: `{"goodRegion":[56,41,26,0,0],"hist":{"1":52,"2":4},"left":0,"byOrder":{},"still":[]}`

Star tests: `[{"D0":[1,1,1],"bad":0},{"D0":[1,2,1],"bad":3,"first":{"ss":[14,14,14,4,2,2,2,7],"M":3,"th":4}},{"D0":[1,3,7],"bad":0},{"D0":[3,5,1],"bad":28,"first":{"ss":[14,2,2,2,2,2,2,7],"M":8,"th":9}},{"D0":[3,5,10],"bad":0}]`


## 50-hypothesis campaign: H12–H21 graph ledger

All counts below are exact for the stated protocol. No result here claims general closure or scientific priority. For #6 the target is specifically orientable colored cycle double covers (OCDC), not the ordinary CDC theorem.

### Orientable covers
- **H12, proved:** A cubic graph has an orientable 3-color cover iff it is bipartite (for finite simple cubic graphs). Each vertex's three ordered color pairs constitute a balanced directed loop-free multigraph on the palette and therefore a directed triangle. Its sign reverses along every edge, giving a bipartition. Conversely, properly 3-edge-color the cubic bipartite graph by König, map each edge label i to one of the three color pairs (1→2,2→3,3→1) from one side to the other, reverse the pair at the other side. This gives balanced colored darts and a directed decomposition into cycles.
- **H13, confirmed known equivalence:** A cubic graph has an orientable 4-color cover iff it has a Tait coloring. In the forward direction assign four colors bijectively to F₂²; assign the sum of opposite dart labels to each undirected edge. It is nonzero and the values around each vertex sum to zero, hence the three nonzero values must be distinct. For the reverse implication see the 4-OCDC statement cited in Theorem 19 of *Multidimensional flows* https://epub.uni-bayreuth.de/id/eprint/8626/1/Multidimensional_flows%20%281%29.pdf . This is a known comparison, not priority.
- **H14, proved:** Every 5-OCDC of a non-Tait cubic graph realizes all ten unordered pairs of colors as edge pairs. A missing pair could otherwise be merged, preserving balance and preserving the distinct colors on opposite darts, so H13 would imply a Tait coloring. Thus ten pair-occurrence constraints are safe when encoding such instances.

### Erdős–Gyárfás structural extensions
- **H15, proved as corollary:** If G has a normal 2-subgroup P and G/P has an abelian normal subgroup with cyclic quotient 3 or 4, every Cayley graph of G of degree≥3 has a dyadic cycle. Burkhart https://arxiv.org/html/2611.05060v1 Lemma 1.3 and its proof give direct dyadic cycles when a generator lies in P or two distinct generators have the same nontrivial image. Otherwise projected degree stays≥3 and the quotient theorem applies; its simple cycle lifts with length multiplied by the power-of-two order of the voltage in P. Scope is a synthesis, no new lifting method. Similarly applies to earlier quotient-2 family.
- **H16, proved:** Let G/A be cyclic of order q≥3 with A abelian normal. If Cayley degree is ≥q+1, the graph has C4, C8 or C16. Inside/mixed generators give C4/C8 by earlier proof. If all lie outside, and two have same quotient image of order>2, the same-coset commutator gives C4/C8 (see quotient-C4 note). Otherwise nonidentity images all occur at most once except the unique involutive image if q even. Either q is odd and pigeonhole contradicts this, or q even forces ≥3 coset generators over the involutive image, inducing an abelian Haar cubic subgraph on two cosets (cover via C4 or C8/C16 from cited honeycomb theorem). No universal smaller bound asserted.
- **H17, proved with exact check:** In the quotient-C4 theorem, degree≥4 strengthens C4/C8/C16 to C4/C8. All previously reduced cases already give C4/C8 except an odd pair p,p⁻¹ plus involutions over quotient element 2. Degree≥4 now supplies t=a p²,u=c p² distinct. For 0=p,1=p⁻¹,2=t,3=u, the word 00231123 has zero displacement using α²(a)=−a−z, α²(c)=−c−z, z=p⁴. Its possible equal-coset collisions are only a=0,c=0,a−c=0. Distinct t,u exclude the last; either of the first gives the commuting square with p. Checked directly by the symbolic replay below. An independent exhaustive restricted-instance DFS over 8,171 cyclic-kernel presentations/generator-set cases (orders of kernel 2–40, two involution lifts) finds 7,379 with C4, 792 with C8 but no C4; none fail both. Not counts of nonisomorphic groups.

```js
function find(){
function step([j,...v],g){if(g===0){v[4]+=(j===3);return [(j+1)%4,...v];}if(g===1){v[4]-=(j===0);return [(j+3)%4,...v];}
 const b=2*(g-2)+(j%2);v[b]+=j<2?1:-1;return [(j+2)%4,...v];}
const ds=(p)=>[...new Set(p.flatMap((x,i)=>p.slice(i+1).filter(y=>y[0]===x[0]).map(y=>{const d=x.slice(1).map((u,i)=>u-y[i+1]);if(d.find(z=>z)<0)return d.map(z=>-z).join(',');return d.join(',');})))];
let out=[];for(const L of [4,8]){const x0=[0,0,0,0,0,0],codes=[];
function go(p,w){const x=p.at(-1);for(let g=0;g<4;g++){if(w.length&&[1,0,2,3][g]===w.at(-1))continue;const y=step(x,g);if(w.length+1===L){if(y.every(z=>!z)&&[1,0,2,3][g]!==w[0])codes.push({w:[...w,g].join(''),d:ds(p)});}else if(!p.some(old=>old.every((z,i)=>z===y[i])))go([...p,y],[...w,g]);}}
go([x0],[]);codes.sort((a,b)=>a.d.length-b.d.length);out.push({L,n:codes.length,best:codes.slice(0,3)});}
return out;}
console.log(JSON.stringify(find()));
```
```js
function run(){const out={total:0,has4:0,only8:0,fail:0,witness:null};
for(let m=2;m<=40;m++)for(let k=0;k<m;k++)if((k*k*k*k)%m===1)for(let z=0;z<m;z++)if((k*z-z)%m===0){
 const mod=x=>(x%m+m)%m,P=[1,k,k*k%m,k*k*k%m];const I=[];for(let a=0;a<m;a++)if(mod(a+P[2]*a+z)===0)I.push(a);
 for(let i=0;i<I.length;i++)for(let j=i+1;j<I.length;j++){
 const B=[I[i],I[j]];function has(L){const path=new Set([0]);function go(q,x,d){if(d===L)return (q===3&&mod(x+z)===0)||(q===1&&x===0)||(q===2&&B.some(a=>mod(x+P[2]*a+z)===0));
 const next=[[(q+1)%4,mod(x+(q===3?z:0))],[(q+3)%4,mod(x-(q===0?z:0))],...B.map(a=>[(q+2)%4,mod(x+P[q]*a+(q>=2?z:0))])];
 for(const [r,y] of next){const key=r*m+y;if(!path.has(key)){path.add(key);if(go(r,y,d+1))return true;path.delete(key);}}return false;}return go(0,0,1);}
 out.total++;if(has(4))out.has4++;else if(has(8))out.only8++;else{out.fail++;out.witness??={m,k,z,B};}
 }}
return out;}
console.log(JSON.stringify(run()));
```

### Reconstruction hypotheses
All three finite universality conjectures H18–H20 below are **refuted**, even in the one-color case. For any one card, the full degree histogram and the deleted degree imply a quota for each card-degree cell by the wounded-count recurrence in the profile proof; use only this information. A mask uses bit j(j−1)/2+i for edge {i,j}, i<j, with zero-indexed vertices. We used one representative of every underlying graph; check each card. Full automorphisms are degree-preserving and thus preserve cells, so their orbit lies inside the quota-feasible attachment sets. The criterion checks if its orbit size equals the full candidate count, the product of binomial coefficients. This does not claim the resulting graphs are nonreconstructible, only failure of sufficient certificate.

- **H18, refuted:** Every graph has a card with unique quota-compatible attachment. First failed by P4 (mask 44), and 7,311/12,346 n=8 graphs pass.
- **H19, refuted:** Allowing partial twin classes covers every graph. First failed at n=6 mask 25760; n=8 count 8,343/12,346.
- **H20, refuted but stronger than H19:** Entire card automorphism group always acts transitively on feasible attachments for some card. First failure n=6 mask 22176; n=8 count 9,077/12,346. At n=6 mask 25760 passes H20 but fails H19, showing strict gain. This is orbit existence for some card, not whole-deck or colored threshold closure.
- **H21, proved:** Running the preceding tests also on the complement cannot rescue a failed graph. Full and card degree (or color-profile) cells are relabeled by complement; for a card, neighbors chosen into the removed vertex become exactly those not chosen in each corresponding cell; weights w swap to size−w (and profiles biject). A card and its complement have the same automorphisms and twin pairs, so this is an equivariant bijection of quota-feasible sets. Each of the three sufficient checks is invariant, including existence over all cards.

Order totals for the executed finite replay: [{"n":3,"graphs":4,"unique":4,"twin":4,"orbit":4,"failU":null,"failT":null,"failO":null,"strictOrbit":null},{"n":4,"graphs":11,"unique":10,"twin":11,"orbit":11,"failU":44,"failT":null,"failO":null,"strictOrbit":null},{"n":5,"graphs":34,"unique":32,"twin":34,"orbit":34,"failU":368,"failT":null,"failO":null,"strictOrbit":null},{"n":6,"graphs":156,"unique":128,"twin":146,"orbit":152,"failU":12032,"failT":25760,"failO":22176,"strictOrbit":25760},{"n":7,"graphs":1044,"unique":768,"twin":876,"orbit":930,"failU":913408,"failT":829696,"failO":829696,"strictOrbit":1878272},{"n":8,"graphs":12346,"unique":7311,"twin":8343,"orbit":9077,"failU":41558016,"failT":41558016,"failO":58462208,"strictOrbit":41558016}].

Standalone generator and check:
```js
function A(){
function edges(n){let out=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)out.push([i,j]);return out;}
const es=Array.from({length:9},(_,i)=>edges(i)), ib=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?0:1<<(Math.max(i,j)*(Math.max(i,j)-1)/2+Math.min(i,j))));
function canon(n,g,full){let deg=new Uint8Array(n), V=[];for(let i=0;i<n;i++){V.push(i);for(let j=0;j<n;j++)if(ib[i][j]&g)deg[i]++;}V.sort((a,b)=>deg[a]-deg[b]);let best=1<<es[n].length, perms=[];let p=new Uint8Array(n);
function go(i,used,mask){if(i===n){if(mask<best){best=mask;perms=[];}if(full&&mask===best)perms.push([...p]);return;}
for(const j of V){if(deg[j]<deg[V[i]])continue;if(deg[j]>deg[V[i]])break;if((used>>j)&1)continue;p[i]=j;let m=mask;for(let h=0;h<i;h++)if(ib[p[h]][j]&g)m|=ib[h][i];go(i+1,used|1<<j,m);}}
go(0,0,0);return {best,perms};}
const reps=[new Set([0])];for(let n=1;n<=8;n++){const s=new Set;for(const g of reps.at(-1))for(let v=0;v<(1<<(n-1));v++)s.add(canon(n,g|(v<<(es[n-1].length)),false).best);reps.push(s);}
return {es,ib,canon,reps};}
function run(reps,es,ib,canon){
const total=[];for(let n=3;n<=8;n++){
 const a={n,graphs:reps[n].length,unique:0,twin:0,orbit:0,failU:null,failT:null,failO:null,strictOrbit:null};
 for(const g of reps[n]){
 const d=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(g&ib[i][j])d[i]++;
 let u=false,t=false,o=false;
 for(let v=0;v<n;v++){
 const cells=Array.from({length:n},()=>({vs:[],w:0})); const vs=[];
 for(let i=0;i<n;i++)if(i!==v){const adj=!!(g&ib[i][v]);const bucket=cells[d[i]-adj];bucket.vs.push(i);bucket.w+=adj;vs.push(i);}
 const partial=cells.filter(c=>c.w&&c.w<c.vs.length);
 if(!partial.length){u=t=o=true;break;}
 const twins=partial.every(c=>c.vs.every(x=>c.vs.every(y=>vs.every(z=>z===x||z===y||!!(g&ib[x][z])===!!(g&ib[y][z])))));
 if(twins){t=o=true;continue;}if(o)continue;
 let card=0;for(let j=1;j<vs.length;j++)for(let i=0;i<j;i++)if(g&ib[vs[i]][vs[j]])card|=ib[i][j];
 // Label-preserving card automorphisms: in monochromatic case all preserve degree cells.
 const {best,perms}=canon(n-1,card,true);const target=perms[0];const aut=perms.map(p=>{const x=[];for(let j=0;j<p.length;j++)x[target[j]]=p[j];return x;});let reference=0;for(let i=0;i<vs.length;i++)if(g&ib[vs[i]][v])reference|=1<<i;
 const orbit=new Set(aut.map(p=>p.reduce((s,j,i)=>s|(((reference>>i)&1)<<j),0)));
 let number=0;function bin(x,y){let s=1;for(let i=1;i<=y;i++)s=s*(x-i+1)/i;return s;}number=partial.reduce((x,c)=>x*bin(c.vs.length,c.w),1);
 if(orbit.size===number)o=true;
 }
 if(u)a.unique++;else a.failU??=g;if(t)a.twin++;else a.failT??=g;if(o)a.orbit++;else a.failO??=g;
 if(o&&!t)a.strictOrbit??=g;
 }
 total.push(a);
}
return total;}
const {es,ib,canon,reps}=A();
console.log(JSON.stringify(run(reps.map(s=>[...s]),es,ib,canon)));
```


## Hadamard matrices (H22–H24)

**H22 (confirmed, product-congruence screen).** In an odd-order Williamson quadruple, normalize all four origin entries to +1. [Williamson's product theorem](https://cs.uwaterloo.ca/~cbright/reports/williamson-product-theorem.pdf) then says the four signs have an odd number of negatives in each nonzero position. Under compression along a subgroup of odd size m, the sum of the four compressed values at any nonzero quotient position is 2 mod 4, while at the zero position it is 0 mod 4. In fact summing signs within a fiber gives 4m−2 times its negative count: that count has parity m away from the zero fiber and m−1 in the zero fiber. The individual compressed origin entry in each row is m mod 4 by symmetry and normalization. This is a screening consequence of a known theorem, not construction of a missing order.

**H23 (confirmed, repeated-row screen at Williamson length 669).** If two of the four normalized Williamson sequences coincide, name them A=B. The same product theorem forces D=2δ₀−C. In the symmetric group algebra the sum of squared sequences is 4nδ₀. Substitution and division by two give A²+(C−δ₀)²=(2n−1)δ₀. Evaluation at the trivial character expresses 2n−1 as a sum of two integer squares. At n=669, 2n−1=1337=7·191, where primes 7 and 191 are 3 mod 4 and have odd exponents; no repeated normalized row is possible at this particular Williamson length. This leaves unrestricted Williamson quadruples with distinct rows and all other Hadamard constructions open.

**H24 (confirmed, known extension result, new elementary replay proof).** For n≥4 divisible by four, every partial (n−3)×n sign matrix with orthogonal rows extends to n×n. This is within the stronger range of [Verheiden's thesis](https://thesis.caltech.edu/2899/). If the partial matrix is B, the orthogonal-complement projector I−BᵀB/n has rank 3 and diagonal 3/n. Its off-diagonal entries are odd multiples of 1/n bounded in magnitude by 3/n. Normalize its coordinate-frame vectors to unit length: two projective lines are distinct only when their representatives have absolute dot 1/3. Tightness implies any line appears with multiplicity m satisfying m+(n−m)/9=n/3, hence m=n/4 and there are exactly four lines. Choosing one unit representative per line gives a four-vector tight frame with Gram matrix (4/3)(I−zzᵀ). Its diagonal gives every |z_i|=1/2, so the four representatives can be reoriented to a regular tetrahedron. Rotate onto tetrahedral cube diagonals (coordinates ±1/√3) and undo the signs. The coordinate vectors of the rank-three projector then provide exactly the three missing sign rows after rescaling.

Exact finite replay for H22 and H23: [{"n":3,"tested":5,"passed":1,"duplicate":1,"compression":1},{"n":5,"tested":35,"passed":1,"duplicate":1,"compression":1},{"n":7,"tested":330,"passed":4,"duplicate":3,"compression":4},{"n":9,"tested":3876,"passed":7,"duplicate":3,"compression":14},{"n":11,"tested":52360,"passed":5,"duplicate":0,"compression":5}]; each size tested all unordered normalized symmetric row quadruples, and valid ones checked every proper fiber quotient and every repeat. Eight valid duplicate-bearing tuples across the bank, zero at n=11. 

Standalone replay:
```js
function run(){const out=[];for(const n of [3,5,7,9,11]){const rows=Array.from({length:1<<((n-1)/2)},(_,i)=>Array.from({length:n},(_,j)=>j>0&&i>>(Math.min(j,n-j)-1)&1?-1:1));
 const ac=rows.map(x=>Array.from({length:(n-1)/2},(_,s)=>x.reduce((r,y,j)=>r+y*x[(j+s+1)%n],0)));
 let tested=0,passed=0,duplicate=0,compression=0;for(let a=0;a<rows.length;a++)for(let b=a;b<rows.length;b++)for(let c=b;c<rows.length;c++)for(let d=c;d<rows.length;d++){
 tested++;if(ac[a].some((x,i)=>x+ac[b][i]+ac[c][i]+ac[d][i]))continue;passed++;
 const A=[a,b,c,d].map(i=>rows[i]);
 for(let j=1;j<n;j++)if(A.reduce((x,r)=>x*r[j],1)!==-1)throw Error('product');
 if(a===b||b===c||c===d){duplicate++;const k=a===b?0:b===c?1:2;const xs=A.filter((r,i)=>i!==k&&i!==k+1),U=xs[0];if(xs[1].some((x,i)=>x!==(i===0?1:-U[i])))throw Error('duplicate match');const ra=A[k].reduce((x,y)=>x+y),rc=U.reduce((x,y)=>x+y);if(ra*ra+(rc-1)*(rc-1)!==2*n-1)throw Error('duplicate norm');}
for(let q=1;q<n;q++)if(n%q===0){compression++;const Y=A.map(R=>Array.from({length:q},(_,j)=>R.reduce((x,y,k)=>x+(k%q===j?y:0),0)));for(let j=0;j<q;j++)if(((Y.reduce((x,y)=>x+y[j],0)%4+4)%4)!==(j===0?0:2))throw Error('compressed tuple');if(Y.some(R=>((R[0]-n/q)%4)!==0))throw Error('compressed zero');}
}out.push({n,tested,passed,duplicate,compression});}return out;}
console.log(JSON.stringify(run()));
```

The tracked smallest open order remains 2676 in the [current ledger](https://u00dxk2.github.io/bounds-ledger/c/23a.html); compare the [underlying research survey](https://arxiv.org/abs/2610.27175). None of these screens constructs a matrix at that order.


## Spherical codes and real basis packings (H25–H27)

**H25 (confirmed, classical-style bound).** For real unit vectors with all off-diagonal inner products ≤s in [0,1/d), their number is at most 2d(1−s)/(1−ds). In their Gram matrix G, for an off-diagonal value g, (g+1)(g−s)≤0, so g²≤(s−1)g+s. The off-diagonal sum is at least −N, since the total sum is the squared norm of the sum of the vectors; adding gives tr(G²)≤2N(1−s)+sN². Its rank ≤d and trace N also give tr(G²)≥N²/d. This is a relative-bound argument in a different parameter regime, not an improvement at the kissing-code angle s=1/2.

**H26 (refuted perfect flatness in dimension d≡2 mod 4, d>2; quantitative floor).** The largest absolute cross-inner-product of two real orthonormal bases is at least 1/√(d−1), not just 1/√d. In the orthogonal transition matrix put α=√d times its largest entry magnitude. Choose rows whose sign patterns have a nonzero sign inner product Δ≥2. Such a pair exists: if the first sign row is normalized to all positive, two rows orthogonal to its signs have odd counts of minus signs, hence even mutual Hamming distance, unlike d/2. For the selected two rows with scaled magnitudes x_i,y_i and sign products ε_i, orthogonality gives Σ ε_i x_i y_i=0. The pointwise inequality (x_i−y_i)²≤2α²−x_i²−y_i² and unit row norms give Σ x_i y_i≥d(2−α²). Thus α²Δ=|Σ ε_i(α²−x_i y_i)|≤2d(α²−1); solving yields α²≥d/(d−1). Zero entries can be assigned either sign. Sharp at d=6: the symmetric conference matrix with indices ∞,0,…,4 has entries C∞x=Cx∞=1 for finite x, C∞∞=0, Cxy=χ(x−y mod 5), with χ(0)=0 the quadratic character. Its product CCᵀ=5I, and C/√5 attains the claimed bound. See [Jaming–Matolcsi](https://math.bme.hu/~matolcsi/45onflatorthogonalmatrices.pdf) for nearby flatness questions; no priority asserted.

**H27 (confirmed, known style of mutually unbiased basis bound).** At most d/2+1 real orthonormal bases can be pairwise perfectly flat. Map each basis vector v to vvᵀ−I/d in the space of traceless symmetric matrices. Each basis spans dimension d−1, and cross-flatness forces these subspaces to be orthogonal, since the matrix inner product of mapped vectors is |v·w|²−1/d. Ambient dimension is d(d+1)/2−1.

Kissing benchmark context: [Cohn–Li](https://arxiv.org/abs/2411.04916) construct 5,730 points in dimension 17. [The current catalogue](https://leapsinbounds.org/constants/kissing-number-17/) lists a more recent upper-bound preprint at 10,974, versus 10,978 in Cohn's table. The precise preprint certificate was not independently replayed here. None of H25–H27 improves either side of that range.


## H28–H34: exact structural checks, polytope diameter and Euclidean TSP

Seven separate propositions. No publication priority or improvement on the unrestricted state of the art is claimed.

**H28 — Proved, endpoint-aware truncation metric.** In a graph of a simple polytope, replace selected vertices by cliques on their incident ports. For any two endpoints projecting to distinct old vertices, minimize over simple old paths Q the sum of: |E(Q)|; one for each selected *internal* vertex; one for each endpoint in a selected clique whose specified port is not the first/last arc of Q. A direct lift incurs precisely this toll. Conversely, a shortest path never leaves and reenters the same clique: the outside detour can be replaced by at most one clique edge, strictly shortening. Its projection is therefore simple and the port costs are compulsory. Endpoints in a shared clique are at distance 0 or 1. This extends the earlier uncut-endpoint formula. Checked exactly on 392 subset configurations and 123,816 ordered endpoint pairs.

**H29 — Proved in general graphs, additive ±1 law and both signs.** For simultaneous truncation at EVERY vertex of any connected simple graph with at least two vertices (replace each vertex by a clique on its incident ports), if D is diameter before truncation, then 2D−1 ≤ D' ≤ 2D+1. Lower: any lifts of a diametral old pair require at least D original edges and D−1 internal hops. Upper: via an old path of length ≤D, ≤D−1 internal hops plus at most two endpoint hops. Paths attain −1, even cycles 0, and complete graphs with ≥3 vertices attain +1 (pick unique original edge between original endpoints, ports other than this edge; if taking two original edges it costs ≥3). The −1 witness is not a polytope graph; no polytope-specific sharpness is claimed at that endpoint. Tested 84 finite graphs (paths, cycles, complete graphs at n=3…30).

**H30 — Proved, sharp factor 3/2 for independent-cut old endpoints.** If the selected vertices form an independent set, an old shortest path of length l joining unselected endpoints crosses at most floor(l/2) selected vertices. Its lifted length is ≤floor(3l/2). On the cycle C_(4k), truncate every odd-indexed vertex, and use 0 and 2k as endpoints. Each of the two arcs now costs 3k instead of 2k, so the factor is sharp even for convex polygons. Checked on k=1…25.

Hirsch prior art: [Holt and Klee 1998, §4](https://doi.org/10.1007/PL00009372), vertex truncation and tight natural images; [Zhang et al., clique insertion](https://www.sciencedirect.com/science/article/pii/S0022247X08008494) as the line graph of a subdivision. In this context these are elementary exact refinements, not an advance on general Hirsch.

**H31 — Proved, exact bottleneck TSP preservation.** Let each vertex omit its s farthest neighbors; retain an edge if either end keeps it. For n≥2s+2 and n≥3, the least possible largest edge on a Hamiltonian cycle stays exactly the same, even for arbitrary symmetric weights (no triangle inequality needed). At unrestricted optimal threshold t, each omitted edge uv of weight ≤t has both ends incident to at least n−1−s retained threshold edges, since all its retained edges at that endpoint weigh no more than uv. As endpoint degrees sum to ≥n, apply the Bondy–Chvátal closure lemma to re-add all omitted threshold edges without changing Hamiltonicity. The original threshold graph has a tour. At n=2s+1 the conclusion can fail: two size-s clusters have within-cluster distances 1, all inter-cluster distances 4 and distance 2 from a singleton. All inter-cluster edges are omitted so the singleton is a cut vertex. Tested on 400 exact symmetric integer arrays, not necessarily metrics.

**H32 — Proved, sharp Hamilton-connectedness threshold.** If n≥2s+3, every pair of distinct chosen endpoints has a retained Hamiltonian path. Let w be an additional vertex joined only to the desired pair. Degrees of any nonadjacent original vertices sum to ≥2(n−1−s)≥n+1; apply closure in this n+1 vertex graph to add all missing original edges, never adding edges at w. The resulting graph has a Hamilton cycle, so the former did too; remove w. Sharp at n=2s+2: the previous two-block metric with independent outliers and a clique cluster, both sizes s+1, cannot have a Hamiltonian path between two cluster vertices, as the independent set would need s+2 cluster points to separate and flank it. Tested 320 graphs with exhaustive subset dynamic programming for every start vertex.

**H33 — Proved, exact length preservation for collinear Euclidean points.** With distinct sorted 1D positions and n≥2s+2, every edge of index gap at most two is retained. If i<j and both ends dropped this edge, there must be fewer than s vertices farther out on the right at i, and fewer than s farther out on the left at j: in zero-based notation i≤s−1, j≥n−s. Hence j−i≥3. A tour ascending on one index parity and descending on the other uses only edges of index gap at most two, consists of two monotone chains between the extrema, and has length twice the range, the unrestricted lower bound. Checked by exact TSP dynamic programming on 400 random gap patterns.

**H34 — Proved, 4/3 lower bound already in strictly convex planar position.** For each fixed n≥4, place A,B=(±1,0) and n−2 other vertices along a short strictly concave parabolic arc near (0,h), h<sqrt(3) approaching sqrt(3), with its width tending to zero. Choose the arc narrow enough that the tangent slope at either end lies strictly between the two outer side slopes; then every point is a strict convex-hull vertex. Length AB=2 uniquely longest; each arc vertex's farthest point is A or B. Under s=1 exactly AB is discarded. Every restricted tour uses four cross-edges between {A,B} and the arc, each of length approaching sqrt(1+h²). The unrestricted tour can use AB and just two cross-edges, with arc travel arbitrarily small. Letting h increase proves sharp lower bound 4/3 also on the planar convex-position subclass (upper from earlier generic theorem). 10 exact integer-coordinate instances with n=4…13 and checked strict convexity. This is stronger as a restriction than the earlier full-dimensional 3D result, not a practical sparsification result.

Primary prior art (TSP): [Bondy and Chvátal 1976](https://doi.org/10.1016/0012-365X(76)90078-9) closure; [Helsgaun 2000](https://doi.org/10.1016/S0377-2217(99)00284-2) candidate sets; [Cook et al. 2024](https://doi.org/10.1007/s12532-024-00262-y) practical, exact-preserving elimination with a much sparser graph, unlike our near-complete-rank model.

### Replays
Node compatible; prepend `const text = console.log;`.

```js
function bulk(A,S){const H=[],P=A.map((row,v)=>{const a=S.has(v)?row.map(()=>H.push([])-1):[H.push([])-1]; if(S.has(v))for(const x of a)H[x].push(...a.filter(y=>x!==y));return a;});for(let v=0;v<A.length;v++)for(let j=0;j<A[v].length;j++){const u=A[v][j];H[P[v][S.has(v)?j:0]].push(P[u][S.has(u)?A[u].indexOf(v):0]);}return [H,P];}
function bfs(A,s){const d=Array(A.length).fill(-1),q=[s];d[s]=0;for(let i=0;i<q.length;i++)for(const u of A[q[i]])if(d[u]<0){d[u]=1+d[q[i]];q.push(u);}return d;}
function wds(A,s,S){const d=Array(A.length).fill(Infinity),seen=new Set();d[s]=0;while(seen.size<A.length){let i=-1;for(let j=0;j<A.length;j++)if(!seen.has(j)&&(i<0||d[j]<d[i]))i=j;seen.add(i);for(const j of A[i])d[j]=Math.min(d[j],d[i]+1+Number(S.has(j)));}return d;}
function expectation(A,S,u,i,v,j){if(u===v)return +(i!==j);let best=Infinity;function rec(x,prior,mask,len){if(x===v){best=Math.min(best,len+(S.has(v)&&A[v][j]!==prior));return;}if(len>=best)return;for(const y of A[x])if(!(mask>>y&1))rec(y,x,mask|1<<y,len+1+(S.has(x)&&(x!==u||A[u][i]!==y)));}rec(u,-1,1<<u,0);return best;}
const K=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i));
let cnt=0,cmp=0;for(let d=2;d<=4;d++)for(const A of [K(d+1),bulk(K(d+1),new Set([0]))[0]])for(let mask=0;mask<1<<A.length;mask++){const S=new Set(A.map((_,i)=>i).filter(i=>mask>>i&1));const [B,P]=bulk(A,S);for(let u=0;u<A.length;u++)for(let i=0;i<P[u].length;i++){const D=bfs(B,P[u][i]);for(let v=0;v<A.length;v++)for(let j=0;j<P[v].length;j++){if(D[P[v][j]]!==expectation(A,S,u,i,v,j))throw "port";cmp++;}}cnt++;}
const cycle=n=>Array.from({length:n},(_,i)=>[(i+1)%n,(i+n-1)%n]);const path=n=>Array.from({length:n},(_,i)=>[i-1,i+1].filter(j=>j>=0&&j<n));const diam=A=>Math.max(...A.map((_,v)=>Math.max(...bfs(A,v))));const tr=A=>bulk(A,new Set(A.map((_,i)=>i)))[0];let residual=[];for(let n=3;n<=30;n++){const G=[path(n),cycle(n),K(n)];residual.push(G.map(A=>diam(tr(A))-2*diam(A)));}let ratios=[];for(let k=1;k<=25;k++){const A=cycle(4*k);const [B,P]=bulk(A,new Set(A.map((_,i)=>i).filter(i=>i%2)));ratios.push(bfs(B,P[0][0])[P[2*k][0]]/(2*k));}text([cnt,cmp,new Set(residual.map(x=>x.join(','))).size, residual[1],residual[2],ratios.every(r=>r===1.5)]);
```

```js
function isqrt(x){if(x<2n)return x;let r=1n<<BigInt(Math.ceil(x.toString(2).length/2)); for(;;){let s=(r+x/r)>>1n;if(s>=r)return r;r=s;}}
function hk(D,ban){const n=D.length,m=1<<(n-1),F=new Float64Array(m*n).fill(Infinity);F[0]=0;for(let s=0;s<m;s++)for(let u=0;u<n;u++)if(F[s*n+u]<Infinity)for(let v=1;v<n;v++)if(!ban[u][v]&&!(s&(1<<(v-1)))&&!(u===0&&ban[0][v])){const t=(s|(1<<(v-1)))*n+v;F[t]=Math.min(F[t],F[s*n+u]+D[u][v]);}return Math.min(...D[0].map((x,u)=>u>0&&!(ban[u][0])?F[(m-1)*n+u]+x:Infinity));}
function mask(D,s){const n=D.length, omit=D.map((row,u)=>new Set(row.map((_,i)=>i).filter(i=>i!==u).sort((a,b)=>row[b]-row[a]||a-b).slice(0,s)));return D.map((row,u)=>row.map((_,v)=>omit[u].has(v)&&omit[v].has(u)));}
const matrix=n=>Array.from({length:n},()=>Array(n).fill(false));
const bottleneck=eval("("+hk.toString().replace("function hk","function").replace("F[s*n+u]+D[u][v]","Math.max(F[s*n+u],D[u][v])").replace("F[(m-1)*n+u]+x","Math.max(F[(m-1)*n+u],x)")+")");
function endpaths(B,start){const n=B.length,m=1<<n,R=new Uint16Array(m);R[1<<start]=1<<start;for(let S=0;S<m;S++)for(let u=0;u<n;u++)if(R[S]>>u&1)for(let v=0;v<n;v++)if(!(S>>v&1)&&!B[u][v])R[S|1<<v]|=1<<v;return R[m-1];}
let seed=314159265;function rnd(x){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%x;}let stats=[0,0,0];
for(let n=4;n<=11;n++)for(let s=1;n>=2*s+2;s++)for(let j=0;j<20;j++){const D=Array.from({length:n},()=>Array(n).fill(0));for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)D[u][v]=D[v][u]=1+rnd(99);const B=mask(D,s);if(bottleneck(D,B)!==bottleneck(D,matrix(n)))throw "bottleneck";stats[0]++;if(n>=2*s+3){for(let u=0;u<n;u++)if(endpaths(B,u)!==((1<<n)-1-(1<<u)))throw "connected";stats[1]++;}const X=[0];for(let i=1;i<n;i++)X.push(X.at(-1)+1+rnd(20));const W=X.map(x=>X.map(y=>Math.abs(x-y)));if(hk(W,mask(W,s))!==2*X.at(-1))throw "line";stats[2]++;}
const out=[];for(let n=4;n<=13;n++){const R=100000*n*n,H=Math.floor(R*17319/10000); const P=[[-R,0],[R,0],...Array.from({length:n-2},(_,i)=>[100*(n-3-2*i),H-(n-3-2*i)**2])];const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(P.some((a,i)=>P.some((c,j)=>i!==j&&(i+1)%n!==j&&orient(a,P[(i+1)%n],c)<=0)))throw "not convex";const S=P.map(a=>P.map(b=>a.reduce((s,x,j)=>s+(x-b[j])**2,0)));const B=mask(S,1);if(B.flat().filter(Boolean).length!==2||!B[0][1])throw "bad instance";const L=S.map(a=>a.map(x=>Number(isqrt(BigInt(x)*10000000000n)))); const U=L.map(a=>a.map(x=>x+1));out.push([n,hk(U,matrix(n)),hk(L,B)]);}
text([stats,out]);
```


## Six hypothesis tests, #13 Berry–Tabor and #14 higher-dimensional KPZ

All six have actual deductions below. They are scoped statements, not solved global conjectures and not counted as novel theorems or computational runs. Context: Kim–Marklof–Welsh https://arxiv.org/html/2601.03209v2 ; Fitzsimmons–Pitman https://www.stat.berkeley.edu/~pitman/kac.pdf; see the [batch index](../BATCH-STATUS.md) for prior tests.

### H35. A rational shift cannot rescue a commensurable coordinate pair. Pass.
Consider diagonal positive energies with fixed affine shifts n_i+s_i in rectangular lattice indices n_i≥1. Suppose the first two coefficients are commensurable and that s_1,s_2 are rational. After scaling the pair's energy by a fixed constant and clearing shift denominators, its possible values are a u²+b v² with coprime positive integers a,b, with u,v restricted to two congruence classes. Restriction cannot increase the unrestricted distinct count. For primes p∤2ab where (−ab/p)=−1, no represented integer can have valuation exactly one, so CRT over finite collections of such primes, and divergence of their reciprocal sum, give o(E) distinct values through E. The other coordinates offer O(E^((d−2)/2)) choices and the spectrum counts Ω(E^(d/2)) terms through E. Hence exact zero gaps still have density one. This is a rational-offset arithmetic model; it does not assert shifted spectra always come from Dirichlet boxes.

### H36. A rank-two dependence with no commensurable pair creates extensive exact collisions in dimension three. Refuted strongly.
Let c_1,c_2,c_3>0 have Q-rank two and pairwise irrational ratios. The integer relation lattice ker(c·)∩Z³ equals Zk for a primitive k with all three entries nonzero. Suppose two distinct states with energies ≤E collide; all coordinates have size O(M), M=sqrt(E). Then n_i²−m_i²=t k_i for a nonzero integer t with |t|=O(M²). For any fixed t and each coordinate, factor (n_i−m_i)(n_i+m_i)=t k_i. There are at most O_ε(M^ε) choices for each coordinate by the divisor bound, after adjusting the exponent for the square-sized argument; no coordinate difference is zero. Summing over t gives O_ε(M^(2+ε)) ordered equal-energy pairs, versus Θ(M³) levels. Thus the exact zero-gap fraction tends to zero, with O_ε(E^(−1/2+ε)) upper bound after relabeling epsilon. In particular, rational rank two alone in dimension three neither forces nor excludes exact-gap collapse; compare the commensurable-pair example (a,b,irrational). This addresses exact equalities, not very small positive gaps.

### H37. This sparse-collision rank-two example must have uniformly bounded single-level multiplicity. Refuted.
For c=(1,α,1+α), α>0 irrational, the subclass n_1=n_2 yields energy (1+α)(n_1²+n_3²). Let P be a product of k distinct primes 1 mod 4. In the Gaussian integers each splits as p=π conjugate(π), into two nonassociate primes. Choose one prime from each of the k pairs and multiply. Unique factorization makes the 2^k products pairwise distinct modulo units. None is on an axis because its norm P is squarefree and not a square. Rotate each by a unit into the positive quadrant. Their resulting 2^k distinct ordered positive pairs (n_1,n_3) agree on the energy (1+α)P. Thus multiplicity can be unbounded even while the exact-collision proportion vanishes by H36. This is a classical sum-of-two-squares mechanism applied to a different spectral statement.

### H38/H39. The sign of off-origin covariance changes the Gaussian polymer L² threshold in opposite strict directions. Both pass.
Fix spatial dimension d≥3, independent centered Gaussian time layers, and covariance C(0)=1, C(±2e₁)=σ/2, zero elsewhere, with σ∈{−1,0,+1}. For σ=±1 this is the covariance of (ξ(x)+σ ξ(x−2e₁))/sqrt(2) with iid Gaussian ξ; σ=0 is iid. Gaussian averaging expresses the second moment as E_0 exp(t∑ C(X_n)), t=β², where X is the difference of two independent nearest-neighbor walks. Work on A={−2e₁,0,2e₁}. Let R_ij be the probability that the next visit to A strictly after time zero, starting at i∈A, is at j. Define D_σ(t)=diag(exp(σt/2),exp(t),exp(σt/2)). The difference walk is transient, so it visits finite A only finitely often almost surely. By conditioning on the embedded visits the infinite-horizon expected weight is e_0^T∑_{k≥0}(R D_σ(t))^k(1−R1), with nonnegative terms. This remains a valid limit of second moments even when individual path weights are nonmonotone in time: second moments of the normalized polymer martingale are nondecreasing; to identify the limit with the infinite gauge, Fatou gives one direction, and the reverse or simultaneous divergence follows from the following stopping argument. At a finite horizon, the truncated visit transform has kth contribution paths with exactly k visits so far; it is bounded by the unrestricted total weight of paths with at least k visits, namely e_0^T(RD)^k1. Thus if ρ(RD)<1 it yields uniform L² bound. If ρ≥1, the infinite gauge diverges by the Perron lower bound on R positive powers and a nonzero escape vector, and Fatou gives unboundedness. R is irreducible with positive diagonal: nearest neighbors in A communicate via differences ±2e₁ and the difference walk holds with positive probability. The escape vector is nonzero by transience: otherwise visits could not terminate. This also proves ρ(R)<1 by Perron and transience.

For t>0, strict entrywise monotonicity on the affected columns and irreducibility give ρ(RD_−(t))<ρ(RD_0(t))<ρ(RD_+(t)). Let t₀>0 be the iid L² boundary. At t₀, for σ=−1 the radius is strictly below 1 and for σ=+1 strictly above. As functions of t the radii are continuous, with log convexity from Hölder on the weighted sum of k embedded paths and then taking kth roots as k→∞. They start below 1 and diverge to ∞ as t→∞ since ρ≥R_00 exp(t) with index 0 the origin. Hence each <1 set is an initial interval, and its right endpoint obeys strict ordering t_+<t₀<t_−. Below threshold means L² boundedness only; above it does not identify strong disorder or KPZ scaling. The mechanism is finite-state Feynman–Kac and Perron as known general tools; no priority claimed.

### H40. Off-origin correlations always affect the one-start polymer law. Refuted via exact parity invisibility.
Take any centered temporally iid Gaussian spatial fields C and C' whose covariance functions agree on all displacements with even coordinate sum. An ordinary nearest-neighbor lattice walk from one fixed origin accesses only one parity class at a fixed time, so differences between any two accessible points have even coordinate sum. The entire Gaussian field restricted to reachable space-time indices therefore has the same joint law in both environments. All endpoint partition functions (and the joint law over every horizon) agree. In particular, the field (ξ(x)+ξ(x−e₁))/sqrt(2) has nonzero covariance at ±e₁, yet induces the exact same one-origin polymer law as iid Gaussian noise. This identity does not hold automatically for walks with holding, or joint laws from simultaneously started origins of opposite parity. It is an exact equivalence, not evidence for broader strong-coupling universality.


## Batch of 50: H41–H46, site percolation and Kelvin foam

This pass treats six distinct hypotheses, five true in their stated scopes and one false. No world-record or main-conjecture improvement.

### Square lattice independent site percolation
**H41. Exponential aspect theorem.** When a left–right crossing is measured through a width-n rectangle of height m=ceil(exp(c n)), c>0, the median level p(n) satisfies liminf p(n)≥exp(−c)/3, limsup p(n)≤exp(−c). Each left–right open path contains a simple path; a crossing simple path has a prefix with n vertices, of which there are at most m·4·3^(n−2) (starting vertex at left edge, first direction 4 choices, subsequent choices cannot backtrack). Union bound tends to zero if 3p exp(c)<1. Conversely m independent horizontal rows have chance 1−(1−p^n)^m of at least one straight crossing, tending to one if p exp(c)>1. This is a joint-diverging regime, distinct from the fixed-width/height checks; the bounds are not claimed exact.

**H42. Independence of overlapping block-crossing indicators. False.** Consider two adjacent overlapping 2×2 blocks in a 2×3 rectangle, with their middle column in common. A crossing of a 2×2 block occurs exactly when an entire row is open. If K is the open-site count in the common column, then the crossing indicators are conditionally independent and their common conditional probability is q(K)=1−(1−p)^K. Therefore their covariance equals Var(q(K))>0 for 0<p<1. At p=1/2, enumeration gives marginal and intersection counts (28,28,17) in 64 states and covariance 19/256. This falsifies using these neighboring events directly as an independent coarse process.

**H43. A three-state short-loop bound.** Relative turns allowed after one step are straight, left or right, and no self-avoiding walk can contain three consecutive left or three consecutive right turns, which would traverse a unit square back to a visited vertex. Count turn strings ending in straight/empty, a run of one nonstraight turn, or a run of two same turns. Their state counts transform as (a,b,c)→(a+b+c,2a+b+c,b). Its positive Perron root λ≈2.831177207208337 is the largest root of x³−2x²−2x−1 (the matrix is primitive). A count of possible n-step SAWs is O(λ^n); union bounding all open such paths starting at the origin shows no percolation if pλ<1. Thus p_c≥1/λ≈0.3532099642, sharpening the elementary non-backtracking 1/3 but far weaker than the literature. Source comparators for finite-memory methods and current rigorous intervals: https://arxiv.org/abs/2211.16146, https://hexagonmath.org/pdf/2611.00474v2 and https://hexagonmath.org/pdf/2612.00400v2.

### Replay
```js
let ex=[0,0,0];for(let s=0;s<64;s++){let A=((s&3)===3)||((s&24)===24),B=((s&6)===6)||((s&48)===48);ex[0]+=A;ex[1]+=B;ex[2]+=A&&B}console.log(ex);
let a=1,b=0,c=0;let counts=[1];for(let i=0;i<10;i++){[a,b,c]=[a+b+c,2*a+b+c,b];counts.push(a+b+c)}console.log(counts);
// [28,28,17]; [1,3,9,25,71,201,569,1611,4561,12913,36559]
```

### Equal-volume three-dimensional Kelvin foam
**H44. Necessity of normal isotropy for affine stationarity.** For interface area measure μ on unit outward normals, M=∫nnᵀdμ, and symmetric H with trace zero, F(t)=exp(tH) is volume preserving and area under F(t) is ∫‖exp(−tH)n‖dμ. Its derivative at zero is −tr(HM); differentiating under the integral holds since μ is finite and the integrand is uniformly smooth near zero. If M is not scalar, take H=M−tr(M)I/3, giving derivative −tr(H²)<0, and a strict improving affine strain. If M is scalar the cofactor and trace argument in the earlier checkpoint gives global affine minimality. This is a foam-interface version of the classical Petty approach; contextual source https://doi.org/10.1112/S0025579300007518.

**H45. All equal-base-area straight periodic prismatic layer foams are worse than A15, even without hexagonal assumption.** In common-height layers of thickness h, each unit-volume prism has a planar base of area 1/h. Hales's honeycomb theorem https://arxiv.org/abs/math/9906042 implies mean base perimeter is at least sqrt(8√3)/sqrt(h) for any such planar periodic equal-area partition. Mean full-cell area is then at least 2/h+sqrt(8√3) sqrt(h); this is attained by hexagonal bases, and optimizing in h yields approximately 5.719105758. The conclusion even allows different equal-base-area partitions in different layers, since each bound is unchanged and horizontal interlayer faces simply tile the layer interfaces. Not a statement about arbitrary nonprismatic cells or about unequal base areas at common h (unit volume itself rules the latter out).

**H46. Convex centrally symmetric cells with at most six faces cannot compete.** A bounded three-dimensional centrally symmetric polyhedron has paired opposite facets and their normals must span R³, so at most six facets means exactly three pairs with independent normal directions. It is the intersection of three slabs, hence a parallelepiped. With edges u,v,w and unit volume, Hadamard’s determinant inequality applied to (v×w,w×u,u×v) gives product of the three area norms at least |det(u,v,w)|²=1. AM–GM implies full area at least 6. Equality in both inequalities forces mutually orthogonal equal edge lengths, i.e. a cube. This includes arbitrary sheared geometries and different cell orientations. Neither H45 nor H46 matches the current approximately 5.28833899 relaxed A15 full-cell area, https://hexagonmath.org/2612.00384v1.


## H47–H50: reciprocal Mahler filters

The objective is smaller internal candidate counts, not a stronger lower bound on Mahler measure. Compare [Mossinghoff–Rhin–Wu](https://www.tandfonline.com/doi/abs/10.1080/10586458.2008.10128872), who already determined minimal measures in even degrees through 54. Start from the exact [degree-12 phase-moment baseline](24-lehmer-phase-moment-psd.md), 17,973 Schur disk tests, 1,343 disk survivors, and 1,001 cyclotomic products. Treat each proposed change separately.

- **H47, confirmed:** replace maximum row-sum padding by row-specific diagonal padding. The unknown real symmetric Toeplitz error E has entrywise envelope B. The difference between the new diagonal and E is diagonally dominant with nonnegative diagonal and hence PSD, so the resulting shifted matrix remains necessary. Disk checks 17,973 → 16,091; survivors 1,343 → 1,333.
- **H48, confirmed:** the maximum row sum can be replaced by max_i (Bv)_i/v_i, v>0. For a real symmetric error matrix, comparison of the absolute envelope and the matrix similar to B using diag(v) bounds its spectral norm by that maximum; compute 3 positive iterations v←Bv exactly. Disk checks 17,973 → 15,753; survivors 1,343 → 1,321.
- **H49, confirmed:** restrict the symmetric Toeplitz matrix to the + and − eigenspaces of the index-reversal permutation, sum repeated signed lags first, and then pad each reflected block by its own row sums. Congruence preserves PSD necessity, and signed repetitions reduce the magnitude envelope. Disk checks 17,973 → 15,751; survivors 1,343 → 1,333. This is not a wall-clock claim, and the two strongest filters do not necessarily dominate one another.
- **H50, rejected as useful on this corpus:** replace the coarse centered trace lower bound −m(R−R⁻¹)² by −(R−R⁻¹)², where m is the number of reciprocal pairs and R=6/5. For transformed roots t_i=x_i+x_i⁻¹ and radii |x_i|≥1, the imaginary squared magnitude is bounded by 4 sinh²(log|x_i|). The sum of log radii is ≤log R and the function 4 sinh² is convex, nonnegative and zero at zero, hence superadditive on the nonnegative axis. This gives the stronger bound on Σ(Im t_i)², while the real centered squares are nonnegative. It rejected zero additional nodes/candidates at degree 12; disk checks stayed at 17,973. A stronger valid inequality does not imply a measurable pruning improvement.

All variants retained the same 1,001 cyclotomic products. Exact integer replay:
```js

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a;};
const abs=a=>a<0n?-a:a;
const pow=(x,n)=>x**BigInt(n);
function unit(q){while(q.length>1){let n=q.length-1, a=q[0],z=q[n];if(abs(a)>=abs(z))return false;
 const b=[];let d=0n;for(let i=1;i<=n;i++){const y=z*q[i]-a*q[n-i];b.push(y);d=gcd(d,y);}
 if(d>1n)for(let i=0;i<b.length;i++)b[i]/=d;q=b;
 }return true;}
function radius(p,a,b){const n=p.length-1;return unit(p.map((x,j)=>x*pow(a,j)*pow(b,n-j)));}
function choose(n,k){let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return Math.round(r);}
function expf(g){const m=g.length-1,p=Array(2*m+1).fill(0n);for(let k=0;k<=m;k++)for(let j=0;j<=k;j++)p[m+2*j-k]+=BigInt(g[k]*choose(k,j));return p;}
function rootsPowers(f,len){const n=f.length-1,p=[BigInt(n)];for(let j=1;j<=len;j++){let v=0n;for(let k=1;k<=Math.min(n,j-1);k++)v+=f[n-k]*p[j-k];if(j<=n)v+=BigInt(j)*f[n-j];p.push(-v);}return p;}
function wedgePoly(f,k){const n=f.length-1,d=choose(n,k),p=rootsPowers(f,d*k),t=[0n];for(let r=1;r<=d;r++){const e=[1n];for(let j=1;j<=k;j++){let z=0n;for(let l=1;l<=j;l++)z+=(l%2?1n:-1n)*e[j-l]*p[r*l];if(z%BigInt(j))throw Error('Newton division');e.push(z/BigInt(j));}t.push(e[k]);}
 const c=[1n];for(let j=1;j<=d;j++){let u=0n;for(let l=1;l<=j;l++)u+=c[j-l]*t[l];if(u%BigInt(j))throw Error('wedge division');c.push(-u/BigInt(j));}return c.reverse();}
function rem(a,b){const r=a.slice(),d=b.length-1;for(let i=r.length-1;i>=d;i--){const c=r[i];for(let j=0;j<=d;j++)r[i+j-d]-=c*b[j];}return r.slice(0,d);}
function hasDiv(a,b){return rem(a,b).every(x=>x===0n);}
function div(a,b){const r=a.slice(),d=b.length-1,q=Array(a.length-d).fill(0n);for(let i=r.length-1;i>=d;i--){const c=r[i];q[i-d]=c;for(let j=0;j<=d;j++)r[i+j-d]-=c*b[j];}return q;}
const cyclo=[];for(let n=1;n<=60;n++){let p=Array(n+1).fill(0n);p[0]=-1n;p[n]=1n;for(let d=1;d<n;d++)if(n%d===0)p=div(p,cyclo[d-1]);cyclo.push(p);}
function cyclotomicProduct(f){let a=f;const fs=[];for(let i=0;i<cyclo.length;i++){const b=cyclo[i];while(a.length>=b.length&&hasDiv(a,b)){fs.push(i+1);a=div(a,b);}}return {ok:a.length===1,fs};}

function compare(m,gram,mode){
 const g=[1],s=[m],t=[2*m],st=[[]],passes=Array(m).fill(0);
 let tested=0,ws=0,cy=0;
 const den=30n**BigInt(m),err=[0n];
 for(let k=1;k<=m;k++){const h=BigInt(k);err.push((36n**h+25n**h-2n*30n**h)*30n**BigInt(m-k));}
 for(let k=1;k<=m;k++){
  const out=new Map(),v=Array(k+1).fill(0);v[0]=1;
  function go(j){if(j===k){for(const end of [-1,1]){
   v[k]=end;const a=[];for(let l=1;l<=k;l++){let x=0;for(let i=0;i+l<=k;i++)x+=v[i]*v[i+l];a.push(x);}
   const q=v.reduce((S,x)=>S+x*x,0),key=a.join(',');if(!out.has(key)||out.get(key).q>q)out.set(key,{a,q});}return;}
   for(const x of [-1,0,1]){v[j]=x;go(j+1);}
  }if(gram)go(1);
  st.push([...out.values()].map(({a,q})=>({a,K:m*q+Number(a.reduce((z,x,j)=>z+BigInt(Math.abs(x))*err[j+1],0n)/den)})));
 }
 function dfs(k){
   if(k===m+1){const tf=g.slice().reverse(),f=expf(tf);tested++;if(radius(f,6n,5n)){ws++;if(cyclotomicProduct(f).ok)cy++;}return;}
   const max=Number(BigInt(choose(m,k))*pow(61n,k)/pow(30n,k));
   const common=g.slice(1).reduce((u,c,i)=>u+c*s[k-1-i],0);
   let shift=-common;for(let j=1;2*j<=k;j++)shift-=choose(k,j)*(2*j===k?m:t[k-2*j]);
   const cap=2*m+Number(err[k]/den);
   for(let a=Math.max(-max,Math.ceil((shift-cap)/k));a<=Math.min(max,Math.floor((shift+cap)/k));a++){
     s[k]=-k*a-common;if(k===2&&(s[k]*900>3721*m||(s[k]*m-g[1]*g[1])*900 < -121*(mode===4?m:m*m)))continue;
     t[k]=shift-k*a;
     
     if(st[k].some(({a,K})=>a.reduce((z,x,i)=>z+x*t[i+1],K)<0))continue;

     let ok=true;const dim=k+1,scale=den;
     const check=B=>{let prev=1n;for(let i=0;i<B.length;i++){B[i][i]++;}
       for(let i=0;i<B.length;i++){const p=B[i][i];if(p<=0n)return false;
       for(let j=i+1;j<B.length;j++)for(let l=i+1;l<B.length;l++)B[j][l]=(p*B[j][l]-B[j][i]*B[i][l])/prev;prev=p;}return true;};
     if(mode===3){
       // Reflection-invariant Toeplitz matrix: unnormalized ± reflection basis.
       for(const sig of [-1,1]){
        const rows=[];
        for(let i=0;i<dim;i++){let j=dim-1-i;if(i<j)rows.push([[i,1],[j,sig]]);else if(i===j&&sig===1)rows.push([[i,1]]);}
        const B=rows.map(a=>rows.map(b=>a.reduce((s,[i,u])=>s+b.reduce((z,[j,v])=>z+BigInt(u*v*t[Math.abs(i-j)])*scale,0n),0n)));
        let pads=[];
        for(let a of rows){let p=0n;for(let b of rows){let cs=Array(dim).fill(0);
          for(let [i,u] of a)for(let [j,v] of b)cs[Math.abs(i-j)]+=u*v;
          for(let r=1;r<dim;r++)p+=BigInt(Math.abs(cs[r]))*err[r];}
          pads.push(p);}
        for(let i=0;i<rows.length;i++)B[i][i]+=pads[i];
        if(!check(B)){ok=false;break;}
       }
     }else{
       const row=Array(dim).fill(0n).map((_,i)=>Array(dim).fill(0n).reduce((s,_,j)=>s+err[Math.abs(i-j)],0n));
       let H=Array(dim).fill(1n);
       if(mode===2){for(let z=0;z<3;z++)H=H.map((h,i)=>H.reduce((s,v,j)=>s+v*err[Math.abs(i-j)],0n));}
       const pad=H.map((h,i)=>mode===2?(H.reduce((s,v,j)=>s+v*err[Math.abs(i-j)],0n)+h-1n)/h:row[i]).reduce((a,b)=>a>b?a:b,0n);
       const B=Array.from({length:dim},(_,i)=>Array.from({length:dim},(_,j)=>BigInt(t[Math.abs(i-j)])*scale+(i===j?(mode===1?row[i]:pad):0n)));
       ok=check(B);
     }
     if(!ok)continue;
     passes[k-1]++;g.push(a);dfs(k+1);g.pop();
   }
 }
 dfs(1);return {m,gram,passes,tested,ws,cy};
}

console.log([0,1,2,3,4].map(mode=>({...compare(6,true,mode),mode})));
```
