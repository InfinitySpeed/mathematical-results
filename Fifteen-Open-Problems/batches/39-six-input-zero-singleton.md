# Six-input weighted packing, no rooted singleton — closed

**Scope.** Let g be any total Boolean gate on six variables, and x a root at which there is no sensitive single-coordinate flip. For arbitrary nonnegative coordinate capacities d, the fractional packing optimum of the rooted inclusion-minimal sensitive sets is at most the squared spectral radius of g's sensitivity graph with directional edge weight sqrt(d_i). This is an exact restricted six-input result, stronger than just disjoint/integer packings. It does NOT prove general fan-in six closure; roots with sensitive singletons are not covered here. No priority claim or Lean formalization.

Normalize x=0, g(0)=0 by axis flips/output negation. All rooted minimal sets then have size at least 2. Choose optimum fractional packing with minimal positive support; its incidence columns are linearly independent (by the minimum-support argument in [the five-input proof](31-five-input-zero-and-one-singleton.md)), and lower capacities to incidence consumption d=Σ mass_T·1_T without changing the objective or increasing λ. A nonzero real multilinear monomial whose variable set meets every packed type yields weighted polynomial degree at least the objective; weighted spectral Huang follows from the heterogeneous spectral identity, disjoint AND substitution, scaling and continuity ([weighted-degree argument](25-five-input-singletons-and-pair.md), Aaronson et al. https://arxiv.org/abs/2010.12629). Supports of ≤2 distinct minsets are solved by common-coordinate edge or separated-group mixed-star lemma ([two-type lemma](30-five-input-overlapping-minimal-blocks.md)). A sensitive star hitting every minimal set also directly suffices for arbitrary masses.

## Degrees ≥4: analytic restrictions
Any nonzero monomial of size ≥5 hits all rooted minimal sets. For degree 4, every quartic monomial whose complementary pair is not a rooted sensitive pair also hits all minimal sets. Let E be a complementary pair of a quartic monomial; the weighted mass of this monomial hits every support set except possibly E. If two such pairs E,F are disjoint, choose E with packed mass ≤ packed mass of F, setting absent masses to zero. Then the monomial E-complement hits F twice, and weighted degree ≥ objective−mass_E+mass_F ≥ objective. Thus the remaining quartic complement pairs must form a nonempty pairwise-intersecting family of rooted sensitive pairs. Such a graph is a star or triangle. A star cannot have ≥4 leaves: every quartic omits its common hub H, so Q=g|H=1−g|H=0 has real degree ≤2. At the empty leaf assignment Q(0)=0, at each leaf j of the star Q(j)=1 (g({H,j})=1 and g({j})=0). Then Q({i,j})≤1 forces every mixed pair coefficient among these leaves to be ≤−1. For four selected leaves Q≤4−6=−2, impossible since Q∈{−1,0,1}. Thus, up to relabeling, the four hard quartic complement shapes are single pair (mask 3), two-edge star (3,5), three-edge star (3,5,9), triangle (3,5,6).

## Exact enumeration, cubic and quartic
For degrees ≤3, fixing pair/triple outputs determines the entire table: for any S with ≥4 vertices, cubic continuation is Σ_{T⊂S,|T|=3} g(T)−(|S|−3)Σ_{P⊂S,|P|=2} g(P), from Möbius inversion. The full-set value forces at most six sensitive pairs (there are 20 triples). Enumerate pair graphs modulo S6 and branch over Boolean triple values with exact cardinality sums. Counts: 54 pair-graph reps, 9,949 labeled graphs, 1,131 valid rooted tables across reps, 78,613 labeled. EVERY table has a sensitive star transversal of rooted minimal sets, covering arbitrary weights.

For each of the four hard degree-4 shapes, enumerate pair masks containing the selected complement pairs modulo permutations preserving that shape. At most 13 pair outputs 1: the full-set value for any quartic is 3Σ_{|P|=2}g(P)−2Σ_{|T|=3}g(T)+Σ_{|Q|=4}g(Q) ≤1, with at most 20 triple outputs 1. Branch over 20 triple values with interval pruning: every nonselected quartic vertex must equal its cubic continuation (quartic coefficient zero) and be Boolean. Each selected quartic vertex has at most two Boolean choices, excluding its cubic continuation (its quartic coefficient must be nonzero). Then evaluate all five- and six-vertex subset outputs by cubic continuation plus selected quartic coefficients; keep exactly the Boolean tables. These tests are logically necessary and sufficient for the indicated degree, Boolean property, and quartic support. No assumption on nonselected minsets.
Counts by shape respectively:
- one complementary pair: 569 pair-graph reps /16,369 labeled pair graphs, 3,153 valid truth tables /31,590 labeled at fixed shape, 13 star-transversal failures /78 labeled;
- two-edge star: 963 /8,178 pair graphs, 1,119 /4,485 valid truth tables, all star transversals;
- three-edge star: 531 /4,083 pair graphs, 18 /23 valid tables, all star transversals;
- triangle: 217 /4,083 pair graphs, 105 /147 valid tables, all star transversals.
Labeled counts keep the designated quartic support shape fixed. Representative counts quotient only the pair graph; they do not quotient the remaining assignments by its stabilizer, and are not counts of truth-table orbits.

## Final 13 tables
There are exactly 337 independent subsets of rooted minsets across the 13 representative tables without a single star transversal. Their minimal-set size signatures: ten with (2,2,2), one with (2,2,2,2), two with (2,2,2,2,2,3,3). Support-of-size≤2 or weighted degree closes 311, leaving 26 independent mass supports. Use Q² on a parity sector from previous rounds (directed Q gives edges of full d_i when increasing axis i, weight 1 when decreasing). At x=sum masses, nonpositive coefficients of any principal determinant of xI−Q² imply the spectral inequality on the entire nonnegative cone. No order splits were needed: 8 remaining supports have scalar certificates, 18 have order-2 certificates, none unresolved. This finishes weighted fractional packing for ALL six-variable gates at every root without sensitive singletons. No hypothesis about the other five-variable arity classes is needed except proof ingredients.

## Replay
Standalone JS sources below should be joined into one file and run. All enumerations and polynomial checks use exact integers, except that JS Number is used for small exactly representable integers. No live solver or remote service is needed. Sources listed with their exact outputs when completed.

### Cubic table enumeration
```js
function cubicSix(){
 const V=Array.from({length:64},(_,i)=>i), B=[1,2,4,8,16,32], p=x=>x.toString(2).replaceAll("0","").length, P=V.filter(x=>p(x)===2),T=V.filter(x=>p(x)===3),Q=V.filter(x=>p(x)>=4);
 const pQ=Q.map(q=>P.map((t,i)=>(t&q)===t?i:-1).filter(i=>i>=0)),
       tQ=Q.map(q=>T.map((t,i)=>(t&q)===t?i:-1).filter(i=>i>=0)),
       tAdj=T.map((_,k)=>tQ.map((q,i)=>q.includes(k)?i:-1).filter(i=>i>=0));
 function perm(a){return a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
 const ps=perm(B), pMaps=ps.map(v=>P.map(q=>P.indexOf(B.reduce((z,x,i)=>z+(q&x?v[i]:0),0)))),vis=new Uint8Array(1<<15);
 const stats={graphs:0,labeledGraphs:0,cubic:0,labeledCubic:0,nodes:0,bad:0,labeledBad:0,types:{},first:[]};let badAll=[];
 for(let mask=0;mask<1<<15;mask++){
  if(vis[mask]||p(mask)>6)continue;
  const orb=new Set(pMaps.map(m=>m.reduce((z,x,i)=>z+(mask>>i&1?1<<x:0),0)));
  for(let m of orb)vis[m]=1;
  stats.graphs++;stats.labeledGraphs+=orb.size;
  const f=V.map(x=>p(x)===2?mask>>P.indexOf(x)&1:0);
  const target=pQ.map((q,i)=>(p(Q[i])-3)*q.reduce((z,t)=>z+(mask>>t&1),0));
  const pending=tQ.map(q=>q.length),ones=Q.map(()=>0);
  const seq=Array.from({length:T.length},(_,i)=>i).sort((a,b)=>tAdj[b].reduce((z,j)=>z+Math.abs(target[j]-tQ[j].length/2)*10/tQ[j].length,0)-tAdj[a].reduce((z,j)=>z+Math.abs(target[j]-tQ[j].length/2)*10/tQ[j].length,0));
  function rec(i,msk){
    stats.nodes++;
    if(i===20){
      Q.forEach((q,j)=>f[q]=ones[j]-target[j]);stats.cubic++;stats.labeledCubic+=orb.size;
      const mins=[];for(let x=1;x<64;x++)if(f[x]&&!mins.some(y=>(y&x)===y))mins.push(x);
      const star=V.some(x=>{let s=B.reduce((z,b)=>z+(f[x]!==f[x^b]?b:0),0);return mins.every(m=>m&s);});
      if(!star){stats.bad++;stats.labeledBad+=orb.size;let k=mins.map(p).sort().join(",");stats.types[k]=(stats.types[k]||0)+1;
       let ex={mask,msk,mins,f:f.join("")};if(stats.first.length<10)stats.first.push(ex);badAll.push(ex);}
      return;
    }
    const j=seq[i],ad=tAdj[j];for(let q of ad)pending[q]--;
    for(let b=0;b<2;b++){f[T[j]]=b;for(let q of ad)ones[q]+=b;
      if(ad.every(q=>ones[q]<=target[q]+1&&ones[q]+pending[q]>=target[q]))rec(i+1,msk|(b<<j));
      for(let q of ad)ones[q]-=b;
    }
    for(let q of ad)pending[q]++;
  }
  if(target.every((t,j)=>t<=pending[j]))rec(0,0);
 }
 return {stats,badAll};
}
```

### Quartic table enumeration
```js
function quarticSix(shapes){
 const V=Array.from({length:64},(_,i)=>i),B=[1,2,4,8,16,32], p=x=>x.toString(2).replaceAll("0","").length,P=V.filter(x=>p(x)===2),T=V.filter(x=>p(x)===3),Q=V.filter(x=>p(x)===4),R=V.filter(x=>p(x)>=5);
 const bags=q=>[P.map((t,i)=>(t&q)===t?i:-1).filter(i=>i>=0),T.map((t,i)=>(t&q)===t?i:-1).filter(i=>i>=0)];
 const Qbag=Q.map(bags),Rbag=R.map(bags);
 function perm(a){return a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
 const ps=perm(B),pMaps=ps.map(v=>P.map(q=>P.indexOf(B.reduce((z,x,i)=>z+(q&x?v[i]:0),0))));
 const result=[];
 for(let shape of shapes){
  const keep=shape.reduce((s,x)=>s|1<<P.indexOf(x),0), autos=pMaps.filter(m=>m.reduce((z,v,i)=>z+(keep>>i&1?1<<v:0),0)===keep);
  const F4=shape.map(x=>63^x), add4=F4.map(q=>Q.indexOf(q)),R4=R.map(x=>F4.map((q,i)=>(q&x)===q?i:-1).filter(i=>i>=0));
  const qs=Q.map((q,i)=>F4.includes(q)?null:i).filter(i=>i!==null),tAdj=T.map((_,k)=>qs.filter(i=>Qbag[i][1].includes(k)));
  const vis=new Uint8Array(1<<15);
  const stats={shape,autos:autos.length,graphs:0,labeledGraphs:0,tables:0,labeledByShape:0,nodes:0,bad:0,badLabeled:0,types:{},first:[]};let badAll=[];
  for(let mask=0;mask<1<<15;mask++){
   if(vis[mask]||p(mask)>13||(mask&keep)!==keep)continue;
   const orb=new Set(autos.map(m=>m.reduce((z,x,i)=>z+(mask>>i&1?1<<x:0),0)));
   for(let m of orb)vis[m]=1;
   stats.graphs++;stats.labeledGraphs+=orb.size;
   const f=V.map(x=>p(x)===2?mask>>P.indexOf(x)&1:0);
   const target=Qbag.map(([q,t])=>q.reduce((z,i)=>z+(mask>>i&1),0));
   const rt=Rbag.map(([q,t],i)=>(p(R[i])-3)*q.reduce((z,j)=>z+(mask>>j&1),0));
   const pending=Qbag.map(([q,t])=>t.length),ones=Q.map(()=>0);
   const seq=Array.from({length:T.length},(_,i)=>i).sort((a,b)=>tAdj[b].reduce((z,j)=>z+Math.abs(target[j]-2)*2,0)-tAdj[a].reduce((z,j)=>z+Math.abs(target[j]-2)*2,0));
   function finish(i,vals,coeff,msk){
     if(i===F4.length){
       for(let j=0;j<R.length;j++){let v=vals[j]+R4[j].reduce((s,k)=>s+coeff[k],0);if(v!==0&&v!==1)return;f[R[j]]=v;}
       stats.tables++;stats.labeledByShape+=orb.size;
       const mins=[];for(let x=1;x<64;x++)if(f[x]&&!mins.some(y=>(y&x)===y))mins.push(x);
       const star=V.some(x=>{let s=B.reduce((z,b)=>z+(f[x]!==f[x^b]?b:0),0);return mins.every(m=>m&s);});
       if(!star){stats.bad++;stats.badLabeled+=orb.size;let k=mins.map(p).sort().join(",");stats.types[k]=(stats.types[k]||0)+1;
        let ex={mask,msk,mins,f:f.join("")};if(stats.first.length<10)stats.first.push(ex);badAll.push(ex);}
       return;
     }
     let old=ones[add4[i]]-target[add4[i]];
     for(let b=0;b<2;b++)if(b!==old){f[F4[i]]=b;coeff.push(b-old);finish(i+1,vals,coeff,msk);coeff.pop();}
   }
   function rec(i,msk){
     stats.nodes++;
     if(i===20){
       qs.forEach(q=>f[Q[q]]=ones[q]-target[q]);
       let vals=Rbag.map(([q,t],j)=>t.reduce((z,k)=>z+(msk>>k&1),0)-rt[j]);
       finish(0,vals,[],msk);return;
     }
     const j=seq[i],ad=tAdj[j],other=add4.filter(q=>(Q[q]&T[j])===T[j]);
     for(let q of ad)pending[q]--;
     for(let b=0;b<2;b++){f[T[j]]=b;for(let q of [...ad,...other])ones[q]+=b;
      if(ad.every(q=>ones[q]<=target[q]+1&&ones[q]+pending[q]>=target[q]))rec(i+1,msk|(b<<j));
      for(let q of [...ad,...other])ones[q]-=b;
     }
     for(let q of ad)pending[q]++;
   }
   if(qs.every(j=>target[j]<=pending[j]))rec(0,0);
  }
  result.push({stats,badAll});
 }
 return result;
}
```

### Residual supports
```js
function sixSupports(bad){
 const V=Array.from({length:64},(_,i)=>i),pc=x=>x.toString(2).replaceAll("0","").length,out=[];
 const det=A=>!A.length?1:A[0].reduce((z,x,j)=>z+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
 let total=0,sup=0;
 for(let f of bad){
  const co=V.map(x=>V.reduce((s,y)=>s+((x&y)===y?Number(f.f[y])*(pc(x^y)%2?-1:1):0),0));
  for(let m=1;m<(1<<f.mins.length);m++){
    const L=f.mins.filter((x,i)=>m>>i&1);
    if(L.length>6||!det(L.map(x=>L.map(y=>pc(x&y)))))continue;total++;
    if(L.length<=2)continue;
    if(V.some(s=>co[s]&&L.every(x=>x&s)))continue;
    out.push({f:f.f,ids:L});
  }
 }
 return {total,count:out.length,out};
}
```

### Uniform mass minor certificates
```js
function allSigns(ids,tables,maxK,split=false){
 const E=ids, nVar=E.length, B=[1,2,4,8,16,32],V=Array.from({length:64},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const L=[];
 function build(t){
   let target=Array(nVar).fill(0),d=B.map((_,i)=>Array(nVar).fill(0));
   for(let j=0;j<nVar;j++)for(let q=0;q<nVar;q++){target[q]+=t[j][q];for(let i=0;i<6;i++)if(E[j]>>i&1)d[i][q]+=t[j][q];}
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
   const F=x=>Number(ss[x]),S=V.map(x=>B.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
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
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){let y=W[j],e=x===y?[1,[6+x]]:edges[x][y];
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}}
     }
     dfs(0,0,1,[]);
     for(let r=0;r<L.length;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<6?L[r].d[i]:diag[r][i-6], z=new Map;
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

Run after combining sources: 
```js
const cu=cubicSix();  console.log(cu.stats);
const qu=quarticSix([[3],[3,5],[3,5,9],[3,5,6]]); console.log(qu.map(r=>r.stats));
const su=sixSupports(qu[0].badAll); console.log(su.total,su.count);
console.log(su.out.map(o=>allSigns(o.ids,[o.f],3)));
```
To run in Node, replace notify(stats) by console.log(stats), or omit it.

Cubic output: `{"graphs":54,"labeledGraphs":9949,"cubic":1131,"labeledCubic":78613,"nodes":40297,"bad":0,"labeledBad":0,"types":{},"first":[]}`

Quartic output (without example tables): `[{"shape":[3],"autos":48,"graphs":569,"labeledGraphs":16369,"tables":3153,"labeledByShape":31590,"nodes":247483,"bad":13,"badLabeled":78,"types":{"2,2,2":10,"2,2,2,2":1,"2,2,2,2,2,3,3":2}},{"shape":[3,5],"autos":12,"graphs":963,"labeledGraphs":8178,"tables":1119,"labeledByShape":4485,"nodes":217003,"bad":0,"badLabeled":0,"types":{}},{"shape":[3,5,9],"autos":12,"graphs":531,"labeledGraphs":4083,"tables":18,"labeledByShape":23,"nodes":40626,"bad":0,"badLabeled":0,"types":{}},{"shape":[3,5,6],"autos":36,"graphs":217,"labeledGraphs":4083,"tables":105,"labeledByShape":147,"nodes":22751,"bad":0,"badLabeled":0,"types":{}}]`

Mass certificate output: `[{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,5,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,42],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,36,42],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,49],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,36,49],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,42,49],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,36],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,41],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,36,41],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,50],"hist":{"1":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,36,50],"hist":{"2":1},"left":0,"byOrder":{},"still":[]},{"ids":[3,12,20,24,41,50],"hist":{"1":1},"left":0,"byOrder":{},"still":[]}]`

## Independent cubic completeness replay
Direct labeled enumeration, no isomorphism quotient at all, with fixed triple-bit order and bitset lower/upper feasibility pruning (not the orbit-representative solver's mutable constraint counters). Exact: 9,949 pair graphs, 6,907,699 search nodes, 78,613 Boolean tables, 0 star-transversal failures.

```js
function auditCubicFast(){
 const pc=new Uint8Array(1<<20);for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
 const V=Array.from({length:64},(_,i)=>i),B=[1,2,4,8,16,32],P=V.filter(x=>pc[x]===2),T=V.filter(x=>pc[x]===3),Q=V.filter(x=>pc[x]>=4);
 const G=Q.map(q=>[P.reduce((a,t,i)=>a+((t&q)===t?1<<i:0),0),T.reduce((a,t,i)=>a+((t&q)===t?1<<i:0),0),pc[q]-3]);
 let count=0,bad=0,graphs=0,nodes=0;
 for(let e=0;e<32768;e++){
  if(pc[e]>6)continue;graphs++;
  const W=G.map(([m,n,k])=>[n,k*pc[e&m]]),F=V.map(x=>pc[x]===2?e>>P.indexOf(x)&1:0);
  function search(use,ones){
    nodes++;
    for(let [m,s] of W)if(pc[m&ones]>s+1||pc[m&((use^1048575)|ones)]<s)return;
    if(use===1048575){
      count++;T.forEach((v,i)=>F[v]=ones>>i&1);Q.forEach((q,i)=>F[q]=pc[W[i][0]&ones]-W[i][1]);
      let min=[];for(let x=1;x<64;x++)if(F[x]&&!min.some(v=>(v&x)===v))min.push(x);
      if(!V.some(x=>{let star=B.reduce((s,b)=>s+(F[x]!==F[x^b]?b:0),0);return min.every(k=>k&star);}))bad++;
      return;
    }
    const b=(~use)&(use+1);search(use|b,ones);search(use|b,ones|b);
  }
  search(0,0);
 }
 return {graphs,count,bad,nodes};
}
console.log(auditCubicFast());
```
Result: `{"graphs":9949,"count":78613,"bad":0,"nodes":6907699}`

## Independent quartic verification
Checked every labeled pair graph containing each fixed quartic-complement shape, independently of the symmetry reduction. Uses bitset bounds instead of mutable interval counters, and separate reconstruction. Exact (labeled graphs, tables, no-star tables): single (16,369;31,590;78), two-leaf star (8,178;4,485;0), three-leaf star (4,083;23;0), triangle (4,083;147;0). Perfect agreement. Multiplying by the numbers of distinct labels for each complement shape (15,60,60,20) gives 747,270 labeled hard-quartic tables globally; no double counting because each table has a unique quartic support. There are 1,170 labeled tables in this hard quartic subfamily with no star transversal (all handled by exact weighted-mass residues).

```js
function auditQuarticFast(){
 const pc=new Uint8Array(1<<20);for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
 const V=Array.from({length:64},(_,i)=>i),B=[1,2,4,8,16,32],P=V.filter(x=>pc[x]===2),T=V.filter(x=>pc[x]===3),Q=V.filter(x=>pc[x]===4),R=V.filter(x=>pc[x]>=5);
 function mask(L,S){return L.reduce((m,x,i)=>m|((x&S)===x?1<<i:0),0);}
 const QQ=Q.map(x=>[mask(P,x),mask(T,x)]),RR=R.map(x=>[mask(P,x),mask(T,x),pc[x]-3]);
 let out=[];
 for(let shape of [[3],[3,5],[3,5,9],[3,5,6]]){
  const keep=shape.reduce((s,x)=>s|1<<P.indexOf(x),0),S=shape.map(x=>63^x),NQ=Q.filter(x=>!S.includes(x)).map(x=>Q.indexOf(x));let total=0,bad=0,graphs=0,nodes=0;
  for(let m=0;m<32768;m++){
   if((m&keep)!==keep||pc[m]>13)continue;graphs++;
   let F=V.map(x=>pc[x]===2?m>>P.indexOf(x)&1:0),target=QQ.map(a=>pc[a[0]&m]);
   const strength=i=>NQ.reduce((z,k)=>z+((QQ[k][1]&(1<<i))?Math.abs(2-target[k]):0),0);
   const order=T.map((_,i)=>i).sort((i,j)=>strength(j)-strength(i));
   function go(i,u,w){
    nodes++;
    for(let j of NQ){let q=QQ[j][1];if(pc[q&w]>target[j]+1||pc[q&(w|(~u&1048575))]<target[j])return;}
    if(i===20){
      let bs=QQ.map(([pm,tm],j)=>pc[tm&w]-target[j]);
      NQ.forEach(j=>F[Q[j]]=bs[j]);T.forEach((v,j)=>F[v]=w>>j&1);
      const full=RR.map(([pm,tm,a])=>pc[w&tm]-a*pc[m&pm]);
      for(let z=0;z<1<<S.length;z++){
        let delta=S.map((q,j)=>(z>>j&1)-bs[Q.indexOf(q)]);
        if(delta.includes(0))continue;
        let vv=full.map((r,j)=>r+S.reduce((a,q,k)=>a+((q&R[j])===q?delta[k]:0),0));
        if(vv.some(x=>x!==0&&x!==1))continue;
        S.forEach((v,j)=>F[v]=z>>j&1);R.forEach((v,j)=>F[v]=vv[j]);
        total++;let L=[];for(let x=1;x<64;x++)if(F[x]&&!L.some(y=>(x&y)===y))L.push(x);
        if(!V.some(x=>{let s=B.reduce((r,b)=>r+(F[x]!==F[x^b]?b:0),0);return L.every(k=>k&s);}))bad++;
      }return;
    }
    const b=1<<order[i];go(i+1,u|b,w);go(i+1,u|b,w|b);
   }
   go(0,0,0);
  }
  out.push({shape,graphs,total,bad,nodes});console.log(out.at(-1));
 }
 return out;
}
console.log(auditQuarticFast());
```
Result: `[{"shape":[3],"graphs":16369,"total":31590,"bad":78,"nodes":8990449},{"shape":[3,5],"graphs":8178,"total":4485,"bad":0,"nodes":2315408},{"shape":[3,5,9],"graphs":4083,"total":23,"bad":0,"nodes":318801},{"shape":[3,5,6],"graphs":4083,"total":147,"bad":0,"nodes":209663}]`
