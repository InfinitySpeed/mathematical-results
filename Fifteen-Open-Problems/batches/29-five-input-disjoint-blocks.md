# Weighted disjoint-block bound for every Boolean gate of arity at most five

Let f be a Boolean function on at most five inputs and let w_i≥0 be the squared edge weight of coordinate i in its sensitivity graph. For every root x and every collection of pairwise disjoint nonempty sets B_j with f(x^B_j)≠f(x), the weighted sensitivity graph has squared spectral radius at least Σ_j min_{i∈B_j} w_i. In particular bs(f)≤λ(f)² for every Boolean function on at most five variables. **This is not a weighted packing theorem for overlapping outer blocks, and it does not prove a five-input composition theorem.** Review of published priority is incomplete.

Restrict to the subcube on the union of blocks, reduce each capacity to its common block minimum, and pass to positive capacities by continuity. Translate and complement so f(0)=0. One block has a sensitive edge along a path to its witness. For two blocks, take a sensitive edge in each group (on paths from 0 to the two witness subsets). If no star meets both groups, either endpoint of any sensitive A-edge is insensitive in all B directions; translating that edge along any B-coordinate therefore preserves sensitivity. Likewise a B-edge propagates along all A coordinates. Translate the A-edge into the B-settings of the B-edge, and the B-edge into the A-settings of the A-edge. They then meet, contradiction. A mixed star gives the sum of the two minima. This argument works with more than five variables for the two-block statement.

On at most four coordinates use the previously proved [weighted packing inequality](17-four-input-spectral-composition.md), which implies the disjoint-set bound: either a star intersects every minimal sensitive set, or the exact exceptional antichain is disjoint and has the explicit continuous proof. In five coordinates five blocks are singletons and the root star suffices. For four blocks the only type is (1,1,1,2). If one selector singleton is sensitive then the root star suffices. Otherwise the inclusion-minimal sensitive sets are exactly the three singletons and the pair (any other sensitive set contains one of them), hence the [previous exact certificate](26-five-input-one-family-closed.md) applies.

There are just two five-coordinate three-block types. The weighted spectral Huang inequality follows from [Aaronson et al.](https://arxiv.org/abs/2010.12629) by the disjoint AND substitution in the linked proof above. The only required root values in the remainder are f(0)=0 and the three specified block flips.

- **(1,1,3):** in each of eight selector slices compute the AB mixed coefficient. If it differs between slices, a monomial contains A, B and at least one selector, certifying the bound by weighted Huang. If the coefficient is constant, the bottom slice with center 0 and singleton-flips 1 makes it −2 or −1, while the top slice with center 1 makes it at least −1. Thus it is −1. Bottom and top masks must be 14 and 7 respectively; each of the six interior slices has four choices 2, 4, 14, 7. Exact replay for all 4,096 residuals finds 4,030 scalar certificates and 66 further order-two certificates (allowing additional within-triple sensitive subsets).
- **(1,2,2):** fix A to 0 and 1, and consider the difference h of those slices on the 4×4 pair-state grid. A mixed monomial in h touching both pairs gives a qualifying monomial of f containing A. Otherwise h(i,j)=h(i,0)+h(0,j)−h(0,0). Bottom slice f₀ has only three fixed values: f₀(0,0)=0 and f₀(3,0)=f₀(0,3)=1. Enumerate 8,192 free completions; f₁(0,0)=1 and its other six boundary values determine the rest using the displayed equality. Exactly 1,312 0/1 completions survive. The order-two determinant checker closes all 1,312 (1,280 scalar, 32 further with order-two certificates), over all weights and in particular allowing any overlapping minimal sets present in the truth table.

Both enumerations use the nonpositive-coefficient determinant test for xI−A², with x equal to the sum of the three common capacities. For numerical stability this is exact integer polynomial arithmetic: the verifier uses the operator similar to the symmetric adjacency that assigns w to the 0→1 direction and 1 to 1→0, and expands principal minors by permutations. With one of the two symmetric weights ordered first, it uses nonnegative difference variables and if needed splits into the three relative positions of the third weight. Swapping the two symmetric groups preserves the whole table set, so checking one order on the whole set suffices. A nonpositive determinant on each cone rules out positive definiteness throughout that cone. No sampled eigenvalues are used.

## Reproducible certificate
```js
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

function looseTrip(){
let a=[];for(let i=0;i<4096;i++){let p=[14];for(let z=0;z<6;z++)p.push([2,4,14,7][i>>(2*z)&3]);p.push(7);a.push(p);}return a;
}
function loosePairs(){
 let out=[];
 for(let m=0;m<8192;m++){
  const fixed={0:0,3:1,12:1};
  const b=Array.from({length:16},(_,i)=>i), free=b.filter(i=>!(i in fixed)); 
  const f0=b.map(i=>i in fixed?fixed[i]:(m>>free.indexOf(i)&1));
  for(let n=0;n<64;n++){
   const h0i=[1,4,8,12,2,3];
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
const r=[classifyTriples(looseTrip(),2),classifyPairs(loosePairs(),2)];
const got=r.map(x=>[x.hist[1],x.hist[2],x.left]);
if(JSON.stringify(got)!==JSON.stringify([[4030,66,0],[1280,32,0]]))throw Error(JSON.stringify(r));
console.log(got);
```

Known global counterexamples to the quadratic inequality, such as [Meiburg](https://arxiv.org/abs/2608.00851), are unaffected.
