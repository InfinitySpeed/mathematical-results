const result=(()=>{
let stats={graphs:0,cycleSets:0,contractions:0,quotientCycles:0,ports:0,adjacentStrips:0,portCycles:0};
const pop=(x)=>{let n=0;while(x){x&=x-1;n++;}return n;};
function allcycles(A,E){let n=A.length,ix=Array.from({length:n},()=>new Int8Array(n).fill(-1));E.forEach(([a,b],i)=>{ix[a][b]=ix[b][a]=i;});
let res=[];
for(let s=0;s<n;s++)for(let v=s+1;v<n;v++)if(ix[s][v]>=0){
 function dfs(a,B,m,l){if(l>=3&&a>v&&ix[a][s]>=0)res.push([m|1<<ix[a][s],l]);for(let u=s+1;u<n;u++)if(!(B>>u&1)&&ix[a][u]>=0)dfs(u,B|1<<u,m|1<<ix[a][u],l+1);}
 dfs(v,(1<<s)|(1<<v),1<<ix[s][v],2);
}return res;}
function graph(n,E){let A=Array.from({length:n},()=>[]);for(let [a,b] of E){A[a].push(b);A[b].push(a)}return A;}
function quotient(A,E,F){
 const n=A.length,p=Array.from({length:n},(_,i)=>i), f=(v)=>p[v]===v?v:f(p[v]);
 for(const [a,b] of F)p[f(a)]=f(b);
 let K=[...new Set(p.map((_,i)=>f(i)))], Z=[],used=new Set();
 for(const [a,b] of E){const u=K.indexOf(f(a)),v=K.indexOf(f(b));if(u===v){if(!F.some(([x,y])=>a===x&&b===y))throw Error("loop");continue;}let k=n*Math.min(u,v)+Math.max(u,v);if(used.has(k))throw Error("duplicate");used.add(k);Z.push([u,v]);}
 return [graph(K.length,Z),Z];}
for(let n=1;n<=6;n++){
 const T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)T.push([i,j]);
 for(let m=0;m<1<<T.length;m++){
  const E=T.filter((_,i)=>m>>i&1), A=graph(n,E), Z=allcycles(A,E), even=new Set(Z.filter(c=>!(c[1]&1)).map(c=>c[1]));stats.graphs++;stats.cycleSets+=Z.length;
  let odd=0;for(let [e,l] of Z)if(l&1)odd|=e;
  let good=((1<<E.length)-1)^odd;
  function branch(X,F){if(F){stats.contractions++;const [a,b]=quotient(A,E,E.filter((_,i)=>F>>i&1));for(const [,l] of allcycles(a,b))if(!(l&1)){stats.quotientCycles++;if(!even.has(l))throw Error("bad length");}}
  while(X){let x=X&-X;X^=x;if(Z.some(([e])=>(e&x)&&(e&F)))continue;branch(X,F|x);}}
  branch(good,0);
  let ports=[];if(A.some((a,i)=>{if(a.length===2)ports.push(i);return a.length<2;})||ports.length!==2)continue;
  const [u,v]=ports;
  function allodd(G,s,t){let ok=true,k=0;function dfs(x,vis,len){if(x===t){k++;if(!(len&1))ok=false;return;}for(let y of G[x])if(!(vis>>y&1))dfs(y,vis|1<<y,len+1);}dfs(s,1<<s,0);return {ok,k};}
  if(!allodd(A,u,v).ok)continue;stats.ports++;
  let live=Array.from({length:n},(_,i)=>i),s=u,t=v;
  for(;;){
   const f=E.filter(([x,y])=>live.includes(x)&&live.includes(y)).map(([x,y])=>[live.indexOf(x),live.indexOf(y)]);
   const G=graph(live.length,f),a=live.indexOf(s),b=live.indexOf(t);
   if(G[a].includes(b)){stats.adjacentStrips++;const x=live[G[a].find(i=>i!==b)],y=live[G[b].find(i=>i!==a)];if(x===y)throw Error('even path');live=live.filter(z=>z!==s&&z!==t);s=x;t=y;continue;}
   const q=f.concat(a<b?[[a,b]]:[[b,a]]);
   const [F,B]=quotient(G,q,a<b?[[a,b]]:[[b,a]]);
   if(F.some(w=>w.length<3))throw Error('degree lost');
   for(const [,l] of allcycles(F,B))if(!(l&1)){stats.portCycles++;if(!even.has(l))throw Error('bad port length');}
   break;
  }
 }
}


let ladderControls=0, peelSteps=0;
for(let k=2;k<=10;k++)for(let r=1;r<=16;r++){
 const q=2*k,E=[];for(let i=0;i<q;i++){E.push([i,(i+1)%q]);E.push([q+i,q+(i+1)%q]);if(i)E.push([i,q+i]);}
 let s=0,t=q;
 for(let j=0;j<r;j++){const a=2*q+2*j,b=a+1;E.push([Math.min(s,a),Math.max(s,a)],[a,b],[Math.min(b,t),Math.max(b,t)]);s=a;t=b;}
 let live=Array.from({length:2*q+2*r},(_,i)=>i),steps=0;
 for(;;){
   const f=E.filter(([x,y])=>live.includes(x)&&live.includes(y)).map(([x,y])=>[live.indexOf(x),live.indexOf(y)]);
   const G=graph(live.length,f),a=live.indexOf(s),b=live.indexOf(t);
   if(G[a].length!==2||G[b].length!==2)throw Error('not degree two');
   if(G[a].includes(b)){const x=live[G[a].find(i=>i!==b)],y=live[G[b].find(i=>i!==a)];live=live.filter(z=>z!==s&&z!==t);s=x;t=y;steps++;continue;}
   if(steps!==r||a!==0||b!==q)throw Error('wrong endpoint');
   const [F]=quotient(G,f.concat([[a,b]]),[[a,b]]);
   if(F.length!==2*q-1||F.some(x=>x.length<3))throw Error('wrong contraction');
   break;
 }
 peelSteps+=steps;ladderControls++;
}
return {...stats,ladderControls,peelSteps};
})();
console.log(JSON.stringify(result));
