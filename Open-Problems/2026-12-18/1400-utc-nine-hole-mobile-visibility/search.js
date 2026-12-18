"use strict";
const ar=n=>Array.from({length:n},(_,i)=>i);
function each(a,k,f){const t=[];function go(i){if(t.length===k){f(t.slice());return}for(;i<=a.length-k+t.length;i++){t.push(a[i]);go(i+1);t.pop()}}go(0)}
function run(m,k,mincover=4){
 const ed=[];each(ar(m),2,x=>ed.push(x));const N=ed.length,B=ar(N).map(i=>1n<<BigInt(i));
 const hull=ar(N).filter(i=>ed[i][1]-ed[i][0]===1||ed[i][1]-ed[i][0]===m-1), interior=ar(N).filter(i=>!hull.includes(i));
 const ep=ed.map(([a,b])=>(1<<a)|(1<<b)), adj=ed.map(([a,b],i)=>ed.map(([c,d],j)=>!(ep[i]&ep[j])&&!((a<c&&c<b)!==(a<d&&d<b))));
 const neighbors=adj.map(row=>ar(N).filter(i=>row[i]));
 const bits=z=>z.reduce((a,i)=>a|B[i],0n);
 const cover=Array.from({length:1<<m},(_,x)=>hull.reduce((a,i)=>a|((ep[i]&x)?B[i]:0n),0n));
 const small=[];each(ar(m),mincover-1,v=>small.push(cover[v.reduce((a,i)=>a|1<<i,0)]));
 const pairs=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!adj[i][j])pairs.push([B[i]|B[j],cover[ep[i]|ep[j]],bits(ar(N).filter(f=>adj[i][f]&&adj[j][f]))]);
 let tried=0,good=0,maxComponent=0,tauParts=0,capSkip=0;
 const allowed=new Map();
 for(let bc=mincover;bc<=Math.min(k,m);bc++)each(hull,bc,b=>{
   const h=bits(b);if(small.some(w=>(h&w)===h))return;
   const crit=pairs.filter(([q,c])=>!(q&h)&&(c&h)===h);
   if(k-bc>3){capSkip++;return}
   each(interior,k-bc,more=>{
      const x=h|bits(more);tried++;
      if(crit.some(([q,c,hit])=>!(q&x)&&!(hit&x)))return;
      allowed.set(x,b.concat(more));good++;
   })
 });
 const visited=new Map();let proof=null;
 for(const [root] of allowed){
   if(visited.has(root))continue;let remaining=root;const queue=[root];visited.set(root,null);tauParts++;
   for(let i=0;i<queue.length;i++){
     const x=queue[i],v=allowed.get(x), nextRem=remaining&x;
     if(nextRem!==remaining&&!nextRem){
       const marked=new Set([root]);let r=root;
       for(let u=0;u<k;u++){const flag=B[allowed.get(root)[u]];const pick=queue.findLast(x=>!(x&flag));if(pick===undefined)throw Error("extraction");let z=pick;while(z!==null){marked.add(z);z=visited.get(z)}}
       proof=[...marked].map(z=>({holes:allowed.get(z).map(i=>ed[i]),parent:visited.get(z)===null?null:allowed.get(visited.get(z)).map(i=>ed[i])}));
       break
     }
     remaining=nextRem;
     for(const t of v)for(const j of neighbors[t])if(!(x&B[j])){
       const y=x^B[t]^B[j];if(allowed.has(y)&&!visited.has(y)){visited.set(y,x);queue.push(y)}
     }
   }
   maxComponent=Math.max(maxComponent,queue.length);
   if(proof)break
 }
 return {m,k,mincover,good,tried,capSkip,tauParts,maxComponent,proof}
}

"use strict";
const ar=n=>Array.from({length:n},(_,i)=>i);
function each(a,k,f){const t=[];function go(i){if(t.length===k){f(t.slice());return}for(;i<=a.length-k+t.length;i++){t.push(a[i]);go(i+1);t.pop()}}go(0)}
function augmented(m,k,mincover,sign,cap=4,useAngles=true){
 const ed=[];each(ar(m+1),2,x=>ed.push(x));const N=ed.length,B=ar(N).map(i=>1n<<BigInt(i));
 const hull=ar(N).filter(i=>ed[i][1]<m&&(ed[i][1]-ed[i][0]===1||ed[i][1]-ed[i][0]===m-1)), interior=ar(N).filter(i=>!hull.includes(i));
 
 const ep=ed.map(([a,b])=>(1<<a)|(1<<b));
 function ori(a,b,c){
    if(c===m)return sign[a][b];
    if(b===m)return -sign[a][c];
    if(a===m)return sign[b][c];
    return ((a<b)+(b<c)+(c<a))===2?1:-1;
 }
 const adj=ed.map(([a,b],i)=>ed.map(([c,d],j)=>!(ep[i]&ep[j])&&!(ori(a,b,c)!==ori(a,b,d)&&ori(c,d,a)!==ori(c,d,b))));

 const neighbors=adj.map(row=>ar(N).filter(i=>row[i]));
 const bits=z=>z.reduce((a,i)=>a|B[i],0n);
 const cover=Array.from({length:1<<(m+1)},(_,x)=>hull.reduce((a,i)=>a|((ep[i]&x)?B[i]:0n),0n));
 const small=[];each(ar(m),mincover-1,v=>small.push(cover[v.reduce((a,i)=>a|1<<i,0)]));
 const pairs=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!adj[i][j])pairs.push([B[i]|B[j],cover[ep[i]|ep[j]],bits(ar(N).filter(f=>adj[i][f]&&adj[j][f]))]);
 
 const openArc=ed.map(([a,b],j)=>ar(m).map(c=>{
   if(c===a||c===b||b===m)return -1;
   let q=0;
   for(let x=0;x<m;x++)if(x!==a&&x!==b&&((a<x&&x<b)!==(a<c&&c<b)))q|=1<<x;
   return q
 }));
 const intTests=[];
 for(let i=0;i<N;i++)for(let c=0;c<m;c++)if(ed[i][1]<m&&!(ep[i]>>c&1)){
  const f=ar(N).filter(j=>adj[i][j]&&openArc[j][c]>=0);
  const poss=[[0n,openArc[i][c],openArc[i][c]|ep[i]],...f.map(j=>[B[j],openArc[j][c],openArc[j][c]|ep[j]])];
  const cert=[];
  for(let j=0;j<poss.length;j++){
   if(!poss[j][1])cert.push(poss[j][0]);
   for(let z=j+1;z<poss.length;z++)if(!(poss[j][1]&poss[z][2])||!(poss[z][1]&poss[j][2]))cert.push(poss[j][0]|poss[z][0])
  }
  
  if(useAngles){const angular=ar(m+1).filter(x=>x!==c).sort((a,b)=>-ori(c,a,b));
  const interval=([a,b])=>[Math.min(angular.indexOf(a),angular.indexOf(b)),Math.max(angular.indexOf(a),angular.indexOf(b))];
  const cut=interval(ed[i]);
  const eligible=ar(N).filter(j=>adj[i][j]&&!(ep[j]>>c&1));
  const clipped=eligible.map(j=>{const [l,r]=interval(ed[j]);return [Math.max(l,cut[0]),Math.min(r,cut[1])]});
  for(let j=0;j<eligible.length;j++){
    const [a,b]=clipped[j];if(a>=b)cert.push(B[eligible[j]]);
    for(let l=j+1;l<eligible.length;l++)if(Math.max(a,clipped[l][0])>=Math.min(b,clipped[l][1]))cert.push(B[eligible[j]]|B[eligible[l]])
  }
  }
 intTests.push([B[i],cover[ep[i]|1<<c],cert]);
 }
 let tried=0,good=0,maxComponent=0,tauParts=0,capSkip=0;
 const allowed=new Map();
 for(let bc=mincover;bc<=Math.min(k,m);bc++)each(hull,bc,b=>{
   const h=bits(b);if(small.some(w=>(h&w)===h))return;
   const crit=pairs.filter(([q,c])=>!(q&h)&&(c&h)===h);const ext=mincover===3?intTests.filter(([q,c])=>!(q&h)&&(c&h)===h):[];
   if(k-bc>cap){capSkip++;return}
   each(interior,k-bc,more=>{
      const x=h|bits(more);tried++;
      if(crit.some(([q,c,hit])=>!(q&x)&&!(hit&x)))return;
      if(ext.some(([q,c,cs])=>!(q&x)&&!cs.some(z=>(z&x)===z)))return;
      allowed.set(x,b.concat(more));good++;
   })
 });
 const visited=new Map();let proof=null;
 for(const [root] of allowed){
   if(visited.has(root))continue;let remaining=root;const queue=[root];visited.set(root,null);tauParts++;
   for(let i=0;i<queue.length;i++){
     const x=queue[i],v=allowed.get(x), nextRem=remaining&x;
     if(nextRem!==remaining&&!nextRem){
       const marked=new Set([root]);let r=root;
       for(let u=0;u<k;u++){const flag=B[allowed.get(root)[u]];const pick=queue.findLast(x=>!(x&flag));if(pick===undefined)throw Error("extraction");let z=pick;while(z!==null){marked.add(z);z=visited.get(z)}}
       proof=[...marked].map(z=>({holes:allowed.get(z).map(i=>ed[i]),parent:visited.get(z)===null?null:allowed.get(visited.get(z)).map(i=>ed[i])}));
       break
     }
     remaining=nextRem;
     for(const t of v)for(const j of neighbors[t])if(!(x&B[j])){
       const y=x^B[t]^B[j];if(allowed.has(y)&&!visited.has(y)){visited.set(y,x);queue.push(y)}
     }
   }
   maxComponent=Math.max(maxComponent,queue.length);
   if(proof)break
 }
 return {m,k,mincover,good,tried,capSkip,tauParts,maxComponent,proof}
}

function types(m){
 const map=new Map();
 for(let b=0;b<1<<(m-1);b++){
  const p=Array.from({length:m},(_,i)=>i),a=ar(m-1).filter(i=>b>>i&1).length;
  let j=1,k=a+1;
  for(let i=1;i<m;i++)if(b>>(i-1)&1)p[j++]=i;else p[k++]=i+m;
  const sig=p.map(x=>p.map(y=>(((y-x+2*m)%(2*m))<m)?1:-1));
  if(ar(m).some(i=>ar(m).every(j=>sig[i][j]>0)))continue;
  let key=null;
  for(let shift=0;shift<m;shift++)for(const d of [1,-1]){
   let t="";
   for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)t+=(sig[(shift+i*d+m)%m][(shift+j*d+m)%m]*d>0?"1":"0");
   if(key===null||t<key)key=t;
  }
  if(!map.has(key))map.set(key,{b,sig,key});
 }
 return [...map.values()];
}

const basic=[[7,9],[8,9],[9,8],[10,7],[11,6],[9,9],[10,8],[11,7]].map(x=>run(...x));
const jobs=[];
for(const st of types(8)){
 jobs.push([8,9,4,st,3,false],[8,8,3,st,5,true]);
 if([24,42,44].includes(st.b))jobs.push([8,9,3,st,4,false],[8,9,3,st,4,true]);
}
for(const st of types(7))jobs.push([7,9,4,st,3,false],[7,9,3,st,4,false],[7,9,3,st,4,true],[7,9,3,st,6,true]);
const results=basic.concat(jobs.map(([m,k,cover,st,cap,angle])=>({...augmented(m,k,cover,st.sig,cap,angle),b:st.b,cap,angle})));
console.log(JSON.stringify(results.map(({proof,...r})=>({...r,certificateStates:proof?.length??0})),null,2));
