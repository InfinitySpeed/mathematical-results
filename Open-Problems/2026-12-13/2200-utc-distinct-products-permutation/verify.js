'use strict';
const fs=require('node:fs');
const path=require('node:path');
const Q=1000000;
const A=(ok,why)=>{if(!ok)throw Error(why)};
function products(n){
 const mp=new Map();
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const k=(i+1)*(j+1);
   if(!mp.has(k))mp.set(k,{v:k,vertices:[],edges:[]});
   let p=mp.get(k);p.vertices.push(i);p.edges.push([i,j]);
 }
 return [...mp.values()].sort((p,q)=>p.v-q.v);
}
function matching(L,n,check=true){
 const left=new Int16Array(n).fill(-1),right=new Int16Array(n).fill(-1);
 for(let start=0;start<n;start++){
   const fromR=new Int16Array(n).fill(-1),seenL=new Uint8Array(n),q=[start];seenL[start]=1;
   let end=-1;
   for(let h=0;h<q.length&&end<0;h++)for(let j of L[q[h]])if(fromR[j]<0){
     fromR[j]=q[h];if(right[j]<0){end=j;break}
     let u=right[j];if(!seenL[u]){seenL[u]=1;q.push(u)}
   }
   if(end<0){
     // The failed alternating search itself gives a Hall obstruction: all
     // neighbors of the reached left rows must be reached, and fewer in number.
     const reachR=Array.from(fromR,x=>x>=0);
     if(check){
       const literal=new Set();
       for(let i=0;i<n;i++)if(seenL[i])for(let j of L[i])literal.add(j);
       A(literal.size===reachR.filter(Boolean).length&&literal.size<q.length,'invalid Hall cut');
     }
     return {S:seenL,T:reachR};
   }
   for(let j=end;j>=0;){const i=fromR[j],next=left[i];left[i]=j;right[j]=i;j=next;}
 }
 return {permutation:Array.from(left,x=>x+1)};
}
function makeL(P,n,idx){
 let L=Array.from({length:n},()=>[]);
 for(let i of idx)for(let [u,v] of P[i].edges)L[u].push(v);
 return L;
}
function exact(n, cap, weights){
 const P=products(n),m=P.length, covered=new Uint8Array(n),included=new Uint8Array(m),forbidden=new Uint8Array(m), chosen=[];
 A(weights.length===n&&weights.every(x=>Number.isSafeInteger(x)&&x>=0),'bad integer weight');
 A(P.every(p=>p.vertices.reduce((s,j)=>s+weights[j],0)<=Q),'bad weighted bound');
 let nodes=0,hallCuts=0,weightCuts=0;
 function dfs(k, weight, misses){
   nodes++;
   if(weight>k*Q){weightCuts++;return null;}
   let chosenHall;
   if(!misses){
     chosenHall=matching(makeL(P,n,chosen),n);
     if(chosenHall.permutation)return chosenHall.permutation;
   }
   if(!k)return null;
   let scores=new Int32Array(m),allowed=[], count=new Uint16Array(n);
   for(let i=0;i<m;i++)if(!included[i]&&!forbidden[i]){
      const p=P[i];let v=0;
      for(let j of p.vertices)if(!covered[j])v+=weights[j];
      if(weight-v>(k-1)*Q)continue;
      scores[i]=v;allowed.push(i);
      for(let j of p.vertices)if(!covered[j])count[j]++;
   }
   if(!matching(makeL(P,n,chosen.concat(allowed)),n).permutation){hallCuts++;return null;}
   let wanted=-1;
   for(let i=0;i<n;i++)if(!covered[i]&&(wanted<0||count[i]<count[wanted]))wanted=i;
   const opts=wanted>=0?allowed.filter(i=>P[i].vertices.includes(wanted)):
        allowed.filter(i=>P[i].edges.some(([j,l])=>chosenHall.S[j]&&!chosenHall.T[l]));
   opts.sort((a,b)=>scores[b]-scores[a]||P[b].vertices.length-P[a].vertices.length||a-b);
   for(let i of opts){
     const d=P[i].vertices.filter(j=>!covered[j]);
     for(let j of d)covered[j]=1;
     included[i]=1;chosen.push(i);
     const r=dfs(k-1,weight-scores[i],misses-d.length);
     chosen.pop();included[i]=0;for(let j of d)covered[j]=0;forbidden[i]=1;
     if(r)return r;
   }
   for(let i of opts)forbidden[i]=0;
   return null;
 }
 const result=dfs(cap,weights.reduce((a,b)=>a+b,0),n);
 return {result,nodes,hallCuts,weightCuts};
}
function verify(data,permutationsOnly=false){
 for(const f of data){
   const {n,k,weights,labels}=f,P=products(n),set=new Set(labels);
   if(f.rowCover){
      const covered=new Set(P.filter(p=>f.rowCover.includes(p.v)).flatMap(p=>p.vertices));
      A(new Set(f.rowCover).size===k-1&&covered.size===n,'literal row-cover gap');
   }
   A(set.size===k,'label list length');
   const idx=P.map((p,i)=>set.has(p.v)?i:-1).filter(i=>i>=0);
   const p=matching(makeL(P,n,idx),n).permutation;
   A(p&&p.length===n&&new Set(p).size===n&&p.every(x=>x>=1&&x<=n),'upper permutation');
   const used=new Set(p.map((x,j)=>x*(j+1)));
   A(used.size===k&&labels.every(x=>used.has(x)),'specific products');
   if(f.permutation){
      const recorded=f.permutation;
      A(recorded.length===n&&new Set(recorded).size===n&&recorded.every(x=>Number.isInteger(x)&&x>=1&&x<=n),'literal witness');
      const pset=new Set(recorded.map((x,j)=>x*(j+1)));
      A(pset.size===k&&labels.every(x=>pset.has(x)),'literal witness labels');
   }
   if(permutationsOnly){console.log(JSON.stringify({n,k,p}));continue;}
   const result=exact(n,k-1,weights);
   A(result.result===null,'smaller permutation found');
   console.log(JSON.stringify({n,k,upperProductWitness:true,...result}));
 }
}
if(require.main===module){
 const input=process.env.M_DATA ? JSON.parse(process.env.M_DATA) : JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures.json')));
 verify(input,process.env.WITNESSES_ONLY==='1');
}
module.exports={verify,exact,matching};
