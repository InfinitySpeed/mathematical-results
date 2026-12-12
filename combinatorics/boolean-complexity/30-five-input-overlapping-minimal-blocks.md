# Fractional capacity packing: roots with at least two sensitive singleton flips

**Important distinction.** Weighted disjoint outer blocks are NOT equivalent to weighted capacity packing of (possibly overlapping) outer minimal blocks. Example normalized truth table g=241133266 gives rooted minimal masks [2,5,8,17,20] (integer encoding f(0)=0, f(i)=bit i−1 for i≥1). At all capacities 2, the two singleton masks each contribute twice and the triangle of pair masks each contributes once, total packing 7, versus weighted disjoint objective 6. This is not a counterexample to the spectral inequality (a weighted star certifies at least 8).

**General support-of-at-most-two lemma.** If the packing uses one distinct inclusion-minimal sensitive set, any active coordinate of it gives a weighted edge with squared weight ≥ pack. For two distinct such sets with positive masses x,y, if they intersect, a common coordinate has weight ≥ x+y and is essential (otherwise inclusion-minimality contradicts dropping it); one edge works. If disjoint, restrict to their union. There are sensitive edges in both groups, because each group itself flips the value at root. If no star met both groups, each sensitive edge in a group would propagate across flips in all coordinates of the other group, since both endpoints of each cross-shift cannot be incident to another-group sensitive edge. Parallel propagation in the two groups forces a meeting (match the two fixed assignments on the complementary groups), contradiction. Meeting supplies weighted star squared weight ≥x+y. This is a true weighted packing lemma for two distinct types, not just for disjoint.

**New overlapping family (1,1,2,2), complete.** Let two singleton minimal sets A,B have capacities a,b. Remaining minimal types HU,HV share H, with capacities h,u,v. Their packing value is at most min(h,u+v), even fractionally; lower capacities to h=x+y, weights of U,V=x,y, with x+y=min(h,u+v), x≤u,y≤v. This is always possible and preserves objective target a+b+x+y; compare to original by spectral monotonicity. Relabel a≤b,x≤y. In the 8 selector slices (H,U,V), take the real polynomial coefficient of AB. If this coefficient depends on H in any way, there is an ABH-containing monomial, which reaches weighted degree target. If there is a U×V mixed term with H absent, there is an ABUV monomial reaching target. Therefore only the slice coefficient U,V-additive and H-invariant remains. Selector centers fixed to 0 except HU and HV true; HUV is free. Bottom AB slice fixes its center to zero and singletons to 1. Count all 8,388,608 truth tables with this normalized antichain, of which exactly 4,806 residual (independent literal scan confirms).

The residual weighted cube certificates use the same coefficientwise principal minors as Round 6, with a,b,x,y parameterized by nonnegative increments, plus the 6 order cones combining a≤b and x≤y. Exactly 3,214 tables certified by scalar and 1,592 more by order-2 minors, none unresolved; weights completely arbitrary beyond normalization. This proves an actual overlapping packing family, not a restatement of the disjoint theorem.

**Triangle family (1,1,2,2,2), reduction.** For three complementary pair types forming a triangle, its fractional capacity optimum is min((u+v+w)/2, u+v+w−max(u,v,w)). If max exceeds the sum of smaller reduce it to their sum, preserving optimum; then capacities can be written x+y,x+z,y+z for nonnegative edge masses, objective x+y+z. With A,B singleton weights a,b, an AB monomial with at least two of the remaining axes reaches a+b+x+y+z, because any two triangle capacities sum to at least x+y+z. Therefore only affine dependence in selectors of the AB coefficient is unresolved. The normalized root antichain has 8,388,608 tables and 23,949 residual (independently verified by literal scan). The exact symbolic certificates are given below.

### Hub residual generator
```js
function hubTables(){
 const all=Array.from({length:16},(_,i)=>i),coef=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1);
 const root=[0,0,0,1,0,1,0,-1];
 let out=[];
 for(let b of [6,14])for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++){
   let groups=root.map((r,j)=>all.filter(x=>(r<0||(x&1)===r)&&coef(x)===coef(b)+((j&2)?u:0)+((j&4)?v:0)));
   groups[0]=[b];
   function go(j,row){if(j===8){out.push(row);return;}for(let x of groups[j])go(j+1,row.concat(x));}
   go(0,[]);
 }
 return out;
}
```

### Exact hub classifiers
```js
function minorsGeneric(tables,maxK){
 const bits=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const form=t=>[t[0],t[1],t[2].map((x,i)=>x+t[3][i]),t[2],t[3]];
 const L=[form([[1,0,0,0],[1,1,0,0],[0,0,1,0],[0,0,1,1]])];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let ord=Array(4).fill(-1);ord[i]=0;ord[j]=1;let u=2;for(let p=0;p<4;p++)if(ord[p]<0)ord[p]=u++;L.push(form([0,1,2,3].map(q=>[0,1,2,3].map(k=>Number(k<=ord.indexOf(q))))));}
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=Array(7).fill(0),hist={},still=[],byOrder={};
 let maskIndex=x=>bits.indexOf(x);
 for(let ss of tables){
   const F=x=>ss[x>>2]>>(x&3)&1, S=V.map(x=>bits.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>[LL[0],LL[1],LL[3],LL[4]].reduce((z,q,i)=>z.map((v,j)=>v+q[j]),[0,0,0,0]).map((v,j)=>v-bits.reduce((z,d,i)=>z+((m&d)?LL[maskIndex(d)][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=bits.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(maskIndex)]:null;
   }));
   let has=Array(7).fill(false), need=63,sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}
      let x=W[i],sign=1;
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){
        let y=W[j],e=x===y?[1,[5+x]]:edges[x][y];
        // Cofactor sign counts earlier assigned columns larger than new column.
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}
      }
     }
     dfs(0,0,1,[]);
     for(let r=0;r<7;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<5?L[r][i]:diag[r][i-5], z=new Map;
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
}
```

### Triangle residual generator
```js
function triangleTables(){
 const all=Array.from({length:16},(_,i)=>i),coef=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1); const root=[0,0,0,1,0,1,1,-1];let out=[];
 for(let b of [6,14])for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)for(let w=-4;w<=4;w++){
   let groups=root.map((r,j)=>all.filter(x=>(r<0||(x&1)===r)&&coef(x)===coef(b)+((j&1)?u:0)+((j&2)?v:0)+((j&4)?w:0)));
   groups[0]=[b];
   function go(j,row){if(j===8){out.push(row);return;}for(let x of groups[j])go(j+1,row.concat(x));}
   go(0,[]);
 }
 return out;
}
```

### Independent counts of both
```js
function auditCounts(){
 const all=Array.from({length:16},(_,i)=>i),coef=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1);
 const deg=[0,1,1,2,1,2,2,3], out=[];
 for(let triple of [false,true]){
  const root=[0,0,0,1,0,1,Number(triple),-1];
  const G=root.map((r,j)=>(j===0?[6,14]:all.filter(x=>r<0||(x&1)===r)).map(coef));
  const A=new Int8Array(8);let total=0,left=0;
  function go(j){
    if(j<8){for(let x of G[j]){A[j]=x;go(j+1);}return;}
    total++;
    if(triple){for(let i=0;i<8;i++)if(deg[i]>=2){
       let v=A[i]+(deg[i]-1)*A[0]-(i&1?A[1]:0)-(i&2?A[2]:0)-(i&4?A[4]:0);if(v)return;
    }}else {
      if(A[0]!==A[1]||A[2]!==A[3]||A[4]!==A[5]||A[6]!==A[7]||A[6]!==A[2]+A[4]-A[0])return;
    }
    left++;
  }go(0);
  out.push({triple,total,left});
 }
 return out;
}
```

Hub output: `{"goodRegion":[4775,4362,4269,2669,3018,2335,31],"hist":{"1":3214,"2":1592},"left":0,"byOrder":{},"still":[]}`
Independent count output: `[{"triple":false,"total":8388608,"left":4806},{"triple":true,"total":8388608,"left":23949}]`

## Completed triangle family and full classification for at least 2 rooted singleton types
The exact triangle residual scan FINISHED: in the homogeneous ordered cone a≤b,x≤y≤z and all ten interleavings of these two sorted lists, every one of 23,949 tables is certified by nonpositive-coefficient determinants. New certificates by maximum order: 20,157 at order 1; 3,789 more at order 2; 3 more at order 3. No residual. All normalization claims cover zero edge masses by continuity (nonnegative weights arise from lowering capacities).
Thus the full weighted packing bound, also with fractional masses, is established for ANY five-input root with at least two singleton minimal sensitive sets. By antichain property no other minset touches those singleton coordinates. With ≥4 singletons there are no other minimal sets; with 3 only a complementary pair is possible, handled in Round 6; with 2 singleton types, the other three coordinates support no edge, one triple ([the disjoint-block support lemma](29-five-input-disjoint-blocks.md)), one pair (restrict unused coordinate and apply arity four), two intersecting pairs (hub), or a triangle of three pairs (this scan). Cases with ≤1 singleton still require separate argument except special previously proved patterns. No publication priority is asserted.

```js
const triangleMinors=function minorsGeneric(tables,maxK){
 const bits=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const plus=(x,y)=>x.map((v,i)=>v+y[i]);
 const form=t=>[t[0],t[1],plus(t[2],t[3]),plus(t[2],t[4]),plus(t[3],t[4])];
 const L=[form([[1,0,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,1,1,0],[0,0,1,1,1]])];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let ord=Array(5).fill(-1);ord[i]=0;ord[j]=1;let u=2;for(let p=0;p<5;p++)if(ord[p]<0)ord[p]=u++;L.push(form([0,1,2,3,4].map(q=>[0,1,2,3,4].map(k=>Number(k<=ord.indexOf(q))))));}
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=Array(11).fill(0),hist={},still=[],byOrder={};
 let maskIndex=x=>bits.indexOf(x);
 for(let ss of tables){
   const F=x=>ss[x>>2]>>(x&3)&1, S=V.map(x=>bits.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>LL[0].map((v,j)=>v+LL[1][j]+(LL[2][j]+LL[3][j]+LL[4][j])/2).map((v,j)=>v-bits.reduce((z,d,i)=>z+((m&d)?LL[maskIndex(d)][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=bits.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(maskIndex)]:null;
   }));
   let has=Array(11).fill(false), need=1023,sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}
      let x=W[i],sign=1;
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){
        let y=W[j],e=x===y?[1,[5+x]]:edges[x][y];
        // Cofactor sign counts earlier assigned columns larger than new column.
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}
      }
     }
     dfs(0,0,1,[]);
     for(let r=0;r<11;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<5?L[r][i]:diag[r][i-5], z=new Map;
          for(let [q,h] of t)for(let j=0;j<5;j++)if(a[j]){let b=q+(1<<(4*j));z.set(b,(z.get(b)||0)+a[j]*h);}t=z;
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
console.log(triangleMinors(triangleTables(),4));
```

Exact output: `{"goodRegion":[22920,20092,19819,19434,15555,19482,18936,13921,15556,11542,1029],"hist":{"1":20157,"2":3789,"3":3},"left":0,"byOrder":{},"still":[]}`

## Executable combined replay

```js
function hubTables(){
 const all=Array.from({length:16},(_,i)=>i),coef=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1);
 const root=[0,0,0,1,0,1,0,-1];
 let out=[];
 for(let b of [6,14])for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++){
   let groups=root.map((r,j)=>all.filter(x=>(r<0||(x&1)===r)&&coef(x)===coef(b)+((j&2)?u:0)+((j&4)?v:0)));
   groups[0]=[b];
   function go(j,row){if(j===8){out.push(row);return;}for(let x of groups[j])go(j+1,row.concat(x));}
   go(0,[]);
 }
 return out;
}
function minorsGeneric(tables,maxK){
 const bits=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const form=t=>[t[0],t[1],t[2].map((x,i)=>x+t[3][i]),t[2],t[3]];
 const L=[form([[1,0,0,0],[1,1,0,0],[0,0,1,0],[0,0,1,1]])];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let ord=Array(4).fill(-1);ord[i]=0;ord[j]=1;let u=2;for(let p=0;p<4;p++)if(ord[p]<0)ord[p]=u++;L.push(form([0,1,2,3].map(q=>[0,1,2,3].map(k=>Number(k<=ord.indexOf(q))))));}
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=Array(7).fill(0),hist={},still=[],byOrder={};
 let maskIndex=x=>bits.indexOf(x);
 for(let ss of tables){
   const F=x=>ss[x>>2]>>(x&3)&1, S=V.map(x=>bits.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>[LL[0],LL[1],LL[3],LL[4]].reduce((z,q,i)=>z.map((v,j)=>v+q[j]),[0,0,0,0]).map((v,j)=>v-bits.reduce((z,d,i)=>z+((m&d)?LL[maskIndex(d)][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=bits.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(maskIndex)]:null;
   }));
   let has=Array(7).fill(false), need=63,sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}
      let x=W[i],sign=1;
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){
        let y=W[j],e=x===y?[1,[5+x]]:edges[x][y];
        // Cofactor sign counts earlier assigned columns larger than new column.
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}
      }
     }
     dfs(0,0,1,[]);
     for(let r=0;r<7;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<5?L[r][i]:diag[r][i-5], z=new Map;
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
}
function triangleTables(){
 const all=Array.from({length:16},(_,i)=>i),coef=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1); const root=[0,0,0,1,0,1,1,-1];let out=[];
 for(let b of [6,14])for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)for(let w=-4;w<=4;w++){
   let groups=root.map((r,j)=>all.filter(x=>(r<0||(x&1)===r)&&coef(x)===coef(b)+((j&1)?u:0)+((j&2)?v:0)+((j&4)?w:0)));
   groups[0]=[b];
   function go(j,row){if(j===8){out.push(row);return;}for(let x of groups[j])go(j+1,row.concat(x));}
   go(0,[]);
 }
 return out;
}
function auditCounts(){
 const all=Array.from({length:16},(_,i)=>i),coef=f=>(f>>3&1)-(f>>2&1)-(f>>1&1)+(f&1);
 const deg=[0,1,1,2,1,2,2,3], out=[];
 for(let triple of [false,true]){
  const root=[0,0,0,1,0,1,Number(triple),-1];
  const G=root.map((r,j)=>(j===0?[6,14]:all.filter(x=>r<0||(x&1)===r)).map(coef));
  const A=new Int8Array(8);let total=0,left=0;
  function go(j){
    if(j<8){for(let x of G[j]){A[j]=x;go(j+1);}return;}
    total++;
    if(triple){for(let i=0;i<8;i++)if(deg[i]>=2){
       let v=A[i]+(deg[i]-1)*A[0]-(i&1?A[1]:0)-(i&2?A[2]:0)-(i&4?A[4]:0);if(v)return;
    }}else {
      if(A[0]!==A[1]||A[2]!==A[3]||A[4]!==A[5]||A[6]!==A[7]||A[6]!==A[2]+A[4]-A[0])return;
    }
    left++;
  }go(0);
  out.push({triple,total,left});
 }
 return out;
}
const triangleMinors=function minorsGeneric(tables,maxK){
 const bits=[1,2,4,8,16],V=Array.from({length:32},(_,i)=>i), pc=x=>x.toString(2).replaceAll("0","").length;
 const plus=(x,y)=>x.map((v,i)=>v+y[i]);
 const form=t=>[t[0],t[1],plus(t[2],t[3]),plus(t[2],t[4]),plus(t[3],t[4])];
 const L=[form([[1,0,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,1,1,0],[0,0,1,1,1]])];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let ord=Array(5).fill(-1);ord[i]=0;ord[j]=1;let u=2;for(let p=0;p<5;p++)if(ord[p]<0)ord[p]=u++;L.push(form([0,1,2,3,4].map(q=>[0,1,2,3,4].map(k=>Number(k<=ord.indexOf(q))))));}
 const allsets=[];
 function comb(arr,k,i=0,p=[]){if(!k)return [p];let res=[];for(let j=i;j<=arr.length-k;j++)res.push(...comb(arr,k-1,j+1,p.concat(arr[j])));return res;}
 for(let k=1;k<=maxK;k++)allsets[k]=[0,1].flatMap(b=>comb(V.filter(x=>pc(x)%2===b),k)).filter(w=>{let reach=new Set([w[0]]);while(true){let m=reach.size;for(let y of w)if([...reach].some(x=>pc(x^y)===2))reach.add(y);if(reach.size===m)return m===w.length;}});
 let goodRegion=Array(11).fill(0),hist={},still=[],byOrder={};
 let maskIndex=x=>bits.indexOf(x);
 for(let ss of tables){
   const F=x=>ss[x>>2]>>(x&3)&1, S=V.map(x=>bits.reduce((m,d)=>m+(F(x)!==F(x^d)?d:0),0));
   let diag=L.map(LL=>S.map(m=>LL[0].map((v,j)=>v+LL[1][j]+(LL[2][j]+LL[3][j]+LL[4][j])/2).map((v,j)=>v-bits.reduce((z,d,i)=>z+((m&d)?LL[maskIndex(d)][j]:0),0))));
   let edges=V.map(x=>V.map(y=>{
     if(x===y||pc(x^y)!==2)return null;let z=bits.filter(t=>(x^y)&t),h=Number(Boolean(S[x]&z[0])&&Boolean(S[y]&z[1]))+Number(Boolean(S[x]&z[1])&&Boolean(S[y]&z[0]));
     return h?[-h,z.filter(d=>(x&d)===0).map(maskIndex)]:null;
   }));
   let has=Array(11).fill(false), need=1023,sz=0;
   for(let k=1;k<=maxK;k++){
    for(let W of allsets[k]){
     if(k>1){let seen=new Set([W[0]]);while(true){let q=seen.size;for(let y of W)if([...seen].some(x=>edges[x][y]))seen.add(y);if(seen.size===q)break;}if(seen.size!==k)continue;}
     let terms=[];
     function dfs(i,used,m,fs){
      if(i===k){terms.push([m,fs]);return;}
      let x=W[i],sign=1;
      for(let j=k-1;j>=0;j--)if(!(used>>j&1)){
        let y=W[j],e=x===y?[1,[5+x]]:edges[x][y];
        // Cofactor sign counts earlier assigned columns larger than new column.
        if(e){let odd=pc(used>>(j+1))&1;dfs(i+1,used|1<<j,(odd?-1:1)*m*e[0],fs.concat(e[1]));}
      }
     }
     dfs(0,0,1,[]);
     for(let r=0;r<11;r++)if(!has[r]){
       const acc=new Map;
       for(let [m,fac] of terms){
        let t=new Map([[0,m]]);
        for(let i of fac){
          let a=i<5?L[r][i]:diag[r][i-5], z=new Map;
          for(let [q,h] of t)for(let j=0;j<5;j++)if(a[j]){let b=q+(1<<(4*j));z.set(b,(z.get(b)||0)+a[j]*h);}t=z;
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
const one=minorsGeneric(hubTables(),2),two=triangleMinors(triangleTables(),3),ctl=auditCounts();
const z=[one.hist,two.hist,one.left,two.left,ctl];
if(JSON.stringify(z)!==JSON.stringify([{"1":3214,"2":1592},{"1":20157,"2":3789,"3":3},0,0,[{triple:false,total:8388608,left:4806},{triple:true,total:8388608,left:23949}]]))throw Error(JSON.stringify(z));
console.log(z);
```
