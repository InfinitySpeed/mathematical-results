
const solve=(d,t,previous=null,just=false)=>{
let N=40-d,b=40-3*d+2*t,cap=d-2*t,cores=new Map(), E=[],r=Array(b).fill(3), nRaw=0;
function canonical(){
 nRaw++;
 let adj=Array.from({length:b},()=>Array(b).fill(0));
 for(const [u,v] of E){adj[u][v]++; if(u!==v)adj[v][u]++;}
 function sig(c){let a=adj.map((row,i)=>[c[i],...Array.from(new Set(c)).sort((a,b)=>a-b).map(k=>row.reduce((s,x,j)=>s+(c[j]===k?x:0),0))].join(':'));let vals=[...new Set(a)].sort();return a.map(x=>vals.indexOf(x));}
 let key=null;
 function recC(from){
   for(let p=0;p<b;p++){let z=sig(from);if(z.every((x,j)=>x===from[j]))break;from=z;}
   let groups=Array.from({length:Math.max(...from)+1},()=>[]);
   from.forEach((v,i)=>groups[v].push(i));
   let G=groups.find(g=>g.length>1);
   if(!G){let P=groups.flat(),v='';for(let i=0;i<b;i++)for(let j=i;j<b;j++)v+=adj[P[i]][P[j]];if(key===null||v<key)key=v;return;}
   for(const u of G){const c=from.slice();c[u]=groups.length;recC(c);}
 }
 recC(adj.map((row,i)=>row[i]));
 if(!cores.has(key))cores.set(key,E.map(x=>x.slice()));
}
function rec(u){
 if(u===b){canonical();return;}
 function dist(v,rem){
  if(v===b){if(!rem)rec(u+1);return;}
  for(let k=0;k<=Math.min(rem,r[v]);k++){r[v]-=k;for(let i=0;i<k;i++)E.push([u,v]);dist(v+1,rem-k);for(let i=0;i<k;i++)E.pop();r[v]+=k;}
 }
 dist(u+1,r[u]);if(r[u]>=2){E.push([u,u]);dist(u+1,r[u]-2);E.pop();}
}if(b<8)rec(0);else {for(const S of previous){const a=b-2,z=b-1;E=[...S,[a,z],[a,z],[a,z]];canonical();E=[...S,[a,a],[a,z],[z,z]];canonical();for(let i=0;i<S.length;i++){let [u,v]=S[i];let R=S.filter((_,k)=>k!==i);E=[...R,[u,a],[a,z],[a,z],[z,v]];canonical();E=[...R,[u,z],[v,z],[z,a],[a,a]];canonical();for(let j=i+1;j<S.length;j++){let [x,y]=S[j];E=[...S.filter((_,k)=>k!==i&&k!==j),[u,a],[v,a],[x,z],[y,z],[a,z]];canonical();}}}}
if(just)return [...cores.values()];
let survivors=[], pCycles=0, pEquality=0, pCapacity=0, finished=0;
for(let edges of cores.values()){
 edges=edges.map(([a,b])=>[Math.min(a,b),Math.max(a,b)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let A=new Int32Array(N), mark=~((1<<b)-1),len=new Int8Array(edges.length), G=Array.from({length:b},()=>[]),C=new Set();
 edges.forEach(([u,v],i)=>{G[u].push([v,i]);if(u!==v)G[v].push([u,i]);});
 for(let u=0;u<b;u++){
  function cy(x,vs,es){for(const [v,i] of G[x]){let bit=1<<i;if(es&bit)continue;if(v===u){C.add(es|bit);continue;}if(v>=u&&!(vs&(1<<v)))cy(v,vs|1<<v,es|bit);}}
  cy(u,1<<u,0);
 }
 const fin=Array.from({length:edges.length},()=>[]);
 for(let m of C)fin[31-Math.clz32(m)].push(m);
 function path4(x,n,vis){if(!n)return (1<<x)&mark;let a=A[x]&~vis,out=0;
  while(a){let bit=a&-a;a^=bit;out|=path4(31-Math.clz32(bit),n-1,vis|bit);}return out;
 }
 let minimum=Array(edges.length+1).fill(0);for(let j=edges.length-1;j>=0;j--){let [u,v]=edges[j];minimum[j]=minimum[j+1]+(u===v?2:j&&edges[j-1][0]===u&&edges[j-1][1]===v?1:0);}
 function grow(j,n){
  if(n+minimum[j]>N)return;
  if(j===edges.length){if((N-n)%3===0){finished++;survivors.push({edges,len:[...len],tri:(N-n)/3});}return;}
  let [u,v]=edges[j];let lo=u===v?3:1;
  if(j&&u===edges[j-1][0]&&v===edges[j-1][1])lo=Math.max(lo,2,len[j-1]);
  for(let l=lo;l<=9&&n+l-1+minimum[j+1]<=N;l++){
   len[j]=l;let reject=false;
   for(let m of fin[j]){let s=0;while(m){let z=m&-m;m^=z;s+=len[31-Math.clz32(z)];}if(s===4||s===8||s===16){reject=true;break;}}
   if(reject){pCycles++;continue;}
   let seq=[u,...Array.from({length:l-1},(_,i)=>n+i),v];
   for(let k=1;k<seq.length;k++){let a=seq[k-1],z=seq[k];A[a]^=1<<z;A[z]^=1<<a;}
   let m=0,c=0;
   for(let x=b;x<n+l-1;x++){let bits=path4(x,4,1<<x);if(bits&(bits-1)){m=1;break;}if(bits)c++;}
   if(m)pEquality++;else if(c>2*cap)pCapacity++;else grow(j+1,n+l-1);
   for(let k=1;k<seq.length;k++){let a=seq[k-1],z=seq[k];A[a]^=1<<z;A[z]^=1<<a;}
  }
 }grow(0,b);
}
return {d,t,b,cores:cores.size,nRaw,pCycles,pEquality,pCapacity,finished,survivors:survivors.slice(0,30)};
};


const p=solve(12,1,null,true); console.log(JSON.stringify(solve(14,5,p))); console.log(JSON.stringify(solve(12,2,p)));
