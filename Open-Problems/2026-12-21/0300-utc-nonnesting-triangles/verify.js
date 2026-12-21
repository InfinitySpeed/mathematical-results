// Compatibility maximum by link-pair checks
console.log((()=>{

function data(n){
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const B=(i)=>1n<<BigInt(i);
 function bad(A,B){let common=A.filter(x=>B.includes(x));if(common.length!==1)return false;let v=common[0];const to=a=>a.filter(x=>x!==v).map(x=>(x+n-v)%n).sort((a,b)=>a-b);
 const [a,d]=to(A),[b,c]=to(B);return a<b&&b<c&&c<d||b<a&&a<d&&d<c;
 }
 const list=T.map((A,i)=>T.reduce((s,D,j)=>s+(i!==j&&!bad(A,D)?1:0),0));T=T.map((a,i)=>[a,list[i]]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
 return {T, bad, adj:T.map((A,i)=>T.reduce((m,D,j)=>m|(i!==j&&!bad(A,D)?B(j):0n),0n)),B};
}
function run(n,cap){
 const {T,bad,adj,B}=data(n),N=T.length,all=B(N)-1n,idx=new Map(T.map((_,i)=>[B(i),i]));
 let best=0,bestT=[],calls=0,stopped=false,pr=0;let goal=Math.floor(n*n/4)-1;
 for(let shift=0;shift<N;shift++){let Q=all,P=[];for(let j=shift;j<shift+N;j++){let i=j%N;if(Q&B(i)){Q&=adj[i];P.push(i);}}if(P.length>best){best=P.length;bestT=P;}}
 
 const base=T.flatMap((t,i)=>{const a=Math.ceil(n/2)-1;return ((t[0]<a&&t[1]>=a&&t[2]===t[1]+1)||(t[0]>=a&&t[1]===t[0]+1&&t[2]===t[1]+1))?[i]:[];});
 if(base.length!==goal||base.some((x,i)=>base.slice(0,i).some(y=>bad(T[x],T[y]))))throw Error("reported construction mismatch");if(base.length>best){best=base.length;bestT=base;}
 function visit(P,C){
 if(++calls>cap){stopped=true;return;}
 let seen=[],W=P,bounds=[],color=0;
 while(W){let L=W;++color;while(L){let a=L&-L,i=idx.get(a);seen.push(i);bounds.push(color);W^=a;L&=W&~adj[i];}}
 for(let j=seen.length-1;j>=0;j--){
  if(C.length+bounds[j]<=best){pr++;return;}
  let i=seen[j],a=B(i),U=P&adj[i];
  if(U){C.push(i);visit(U,C);C.pop();if(stopped)return;}else if(C.length+1>best){best=C.length+1;bestT=[...C,i];}
  P^=a;
 }
 }
 const orbit=new Map();
 for(let i=0;i<N;i++){const t=T[i];const K=[t[1]-t[0],t[2]-t[1],t[0]+n-t[2]].sort((a,b)=>a-b).join();if(!orbit.has(K))orbit.set(K,[]);orbit.get(K).push(i);}
 const or=[...orbit.values()].sort((a,b)=>b[0]-a[0]);let P=all;
 for(const O of or){let i=O[0],Q=P&adj[i];visit(Q,[i]);if(stopped)break;for(const j of O)P&=~B(j);}
 
 if(bestT.some((x,i)=>bestT.slice(0,i).some(y=>bad(T[x],T[y]))))throw Error('not witness');
 return {n,best,goal,calls,pr,stopped,witness:bestT.map(x=>T[x])};
}
return Array.from({length:8},(_,i)=>run(i+5,2000000));

})());

// Independent literal conflict generation
console.log((()=>{

function data(n){
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const B=(i)=>1n<<BigInt(i), idx=new Map(T.map((a,i)=>[a.join(),i])),Q=Array(T.length).fill(0n);
 for(let v=0;v<n;v++)for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const i=idx.get([v,(v+a)%n,(v+d)%n].sort((a,b)=>a-b).join()),j=idx.get([v,(v+b)%n,(v+c)%n].sort((a,b)=>a-b).join());Q[i]|=B(j);Q[j]|=B(i);}
 function bad(A,V){return Boolean(Q[idx.get(A.join())]&B(idx.get(V.join())));}
 const degree=x=>{let s=0;while(x){s++;x&=x-1n;}return s;};
 const J=T.map((_,i)=>i).sort((a,b)=>degree(Q[b])-degree(Q[a])||b-a);
 T=J.map(i=>T[i]);return {T,bad,adj:J.map(i=>J.reduce((s,j,k)=>s|(i!==j&&!(Q[i]&B(j))?B(k):0n),0n)),B};
}
function run(n,cap){
 const {T,bad,adj,B}=data(n),N=T.length,all=B(N)-1n,idx=new Map(T.map((_,i)=>[B(i),i]));
 let best=0,bestT=[],calls=0,stopped=false,pr=0;let goal=Math.floor(n*n/4)-1;
 for(let shift=0;shift<N;shift++){let Q=all,P=[];for(let j=shift;j<shift+N;j++){let i=j%N;if(Q&B(i)){Q&=adj[i];P.push(i);}}if(P.length>best){best=P.length;bestT=P;}}
 
 const base=T.flatMap((t,i)=>{const a=Math.ceil(n/2)-1;return ((t[0]<a&&t[1]>=a&&t[2]===t[1]+1)||(t[0]>=a&&t[1]===t[0]+1&&t[2]===t[1]+1))?[i]:[];});
 if(base.length!==goal||base.some((x,i)=>base.slice(0,i).some(y=>bad(T[x],T[y]))))throw Error("reported construction mismatch");if(base.length>best){best=base.length;bestT=base;}
 function visit(P,C){
 if(++calls>cap){stopped=true;return;}
 let seen=[],W=P,bounds=[],color=0;
 while(W){let L=W;++color;while(L){let a=L&-L,i=idx.get(a);seen.push(i);bounds.push(color);W^=a;L&=W&~adj[i];}}
 for(let j=seen.length-1;j>=0;j--){
  if(C.length+bounds[j]<=best){pr++;return;}
  let i=seen[j],a=B(i),U=P&adj[i];
  if(U){C.push(i);visit(U,C);C.pop();if(stopped)return;}else if(C.length+1>best){best=C.length+1;bestT=[...C,i];}
  P^=a;
 }
 }
 const orbit=new Map();
 for(let i=0;i<N;i++){const t=T[i];const K=[t[1]-t[0],t[2]-t[1],t[0]+n-t[2]].sort((a,b)=>a-b).join();if(!orbit.has(K))orbit.set(K,[]);orbit.get(K).push(i);}
 const or=[...orbit.values()].sort((a,b)=>b[0]-a[0]);let P=all;
 for(const O of or){let i=O[0],Q=P&adj[i];visit(Q,[i]);if(stopped)break;for(const j of O)P&=~B(j);}
 
 if(bestT.some((x,i)=>bestT.slice(0,i).some(y=>bad(T[x],T[y]))))throw Error('not witness');
 return {n,best,goal,calls,pr,stopped,witness:bestT.map(x=>T[x])};
}
return Array.from({length:8},(_,i)=>run(i+5,4000000));

})());

// Complete labeled enumeration through n=10
console.log((()=>{

function data(n){
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const B=(i)=>1n<<BigInt(i);
 function bad(A,B){let common=A.filter(x=>B.includes(x));if(common.length!==1)return false;let v=common[0];const to=a=>a.filter(x=>x!==v).map(x=>(x+n-v)%n).sort((a,b)=>a-b);
 const [a,d]=to(A),[b,c]=to(B);return a<b&&b<c&&c<d||b<a&&a<d&&d<c;
 }
 const list=T.map((A,i)=>T.reduce((s,D,j)=>s+(i!==j&&!bad(A,D)?1:0),0));T=T.map((a,i)=>[a,list[i]]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
 return {T, bad, adj:T.map((A,i)=>T.reduce((m,D,j)=>m|(i!==j&&!bad(A,D)?B(j):0n),0n)),B};
}

function count(n){
 const {T,B,adj}=data(n),N=T.length,L=new Map(T.map((_,i)=>[B(i),i])),k=Math.floor(n*n/4)-1;
 let calls=0,total=0,maxLinkMin=n,types=new Map,maxNonBoundary=0,byMin=new Map;
 function see(C){total++;let t=C.map(i=>T[i]),deg=Array(n).fill(0);t.forEach(U=>U.forEach(x=>deg[x]++));let dl=Math.min(...deg);byMin.set(dl,(byMin.get(dl)||0)+1);maxLinkMin=Math.min(maxLinkMin,dl);
 let non=t.filter(([a,b,c])=>b-a>1&&c-b>1&&a+n-c>1).length;
 maxNonBoundary=Math.max(non,maxNonBoundary);
 let codes=[];for(let i=0;i<n;i++)for(let d of [1,-1])codes.push(t.map(A=>A.map(x=>(i+d*x+n)%n).sort((a,b)=>a-b).join(',')).sort().join(';'));codes.sort();
 if(!types.has(codes[0]))types.set(codes[0],{count:0,non,dl});
 types.get(codes[0]).count++;
 }
 function visit(P,C){calls++;if(C.length===k){see(C);return;}
 let seen=[],W=P,bounds=[],color=0;
 while(W){let L0=W;++color;while(L0){let a=L0&-L0,i=L.get(a);seen.push(i);bounds.push(color);W^=a;L0&=W&~adj[i];}}
 for(let j=seen.length-1;j>=0;j--){if(C.length+bounds[j]<k)return;let i=seen[j],a=B(i);C.push(i);visit(P&adj[i],C);C.pop();P^=a;}
 }
 visit(B(N)-1n,[]);
 return {n,total,k,orbits:types.size,maxLinkMin,maxNonBoundary,calls,byMin:[...byMin.entries()],byType:[...types.values()].reduce((x,t)=>(x[t.non]=(x[t.non]||0)+1,x),{}),witnesses:[...types.keys()]};
}
return Array.from({length:6},(_,i)=>count(5+i));
})());

// Dihedral classification through n=12
console.log((()=>{

function data(n){
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const B=(i)=>1n<<BigInt(i);
 function bad(A,B){let common=A.filter(x=>B.includes(x));if(common.length!==1)return false;let v=common[0];const to=a=>a.filter(x=>x!==v).map(x=>(x+n-v)%n).sort((a,b)=>a-b);
 const [a,d]=to(A),[b,c]=to(B);return a<b&&b<c&&c<d||b<a&&a<d&&d<c;
 }
 const list=T.map((A,i)=>T.reduce((s,D,j)=>s+(i!==j&&!bad(A,D)?1:0),0));T=T.map((a,i)=>[a,list[i]]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
 return {T, bad, adj:T.map((A,i)=>T.reduce((m,D,j)=>m|(i!==j&&!bad(A,D)?B(j):0n),0n)),B};
}

function count(n){
 const {T,B,adj}=data(n),N=T.length,L=new Map(T.map((_,i)=>[B(i),i])),k=Math.floor(n*n/4)-1;
 let calls=0,total=0,maxLinkMin=n,types=new Map,maxNonBoundary=0,byMin=new Map;
 function see(C){total++;let t=C.map(i=>T[i]),deg=Array(n).fill(0);t.forEach(U=>U.forEach(x=>deg[x]++));let dl=Math.min(...deg);byMin.set(dl,(byMin.get(dl)||0)+1);maxLinkMin=Math.min(maxLinkMin,dl);
 let non=t.filter(([a,b,c])=>b-a>1&&c-b>1&&a+n-c>1).length;
 maxNonBoundary=Math.max(non,maxNonBoundary);
 let codes=[];for(let i=0;i<n;i++)for(let d of [1,-1])codes.push(t.map(A=>A.map(x=>(i+d*x+n)%n).sort((a,b)=>a-b).join(',')).sort().join(';'));codes.sort();
 if(!types.has(codes[0]))types.set(codes[0],{count:codes.filter(x=>x===codes[0]).length,non,dl});
 
 }
 function visit(P,C){calls++;if(C.length===k){see(C);return;}
 let seen=[],W=P,bounds=[],color=0;
 while(W){let L0=W;++color;while(L0){let a=L0&-L0,i=L.get(a);seen.push(i);bounds.push(color);W^=a;L0&=W&~adj[i];}}
 for(let j=seen.length-1;j>=0;j--){if(C.length+bounds[j]<k)return;let i=seen[j],a=B(i);C.push(i);visit(P&adj[i],C);C.pop();P^=a;}
 }
  const orbit=new Map();
 for(let i=0;i<N;i++){const t=T[i];const K=[t[1]-t[0],t[2]-t[1],t[0]+n-t[2]].sort((a,b)=>a-b).join();if(!orbit.has(K))orbit.set(K,[]);orbit.get(K).push(i);}
 const or=[...orbit.values()].sort((a,b)=>b[0]-a[0]);let P=B(N)-1n;
 for(const O of or){let i=O[0];visit(P&adj[i],[i]);for(const j of O)P&=~B(j);}
 total=[...types.values()].reduce((s,t)=>s+2*n/t.count,0);
 
 return {n,total,k,orbits:types.size,maxLinkMin,maxNonBoundary,calls,byMin:[...byMin.entries()],byType:[...types.values()].reduce((x,t)=>(x[t.non]=(x[t.non]||0)+1,x),{}),witnesses:[...types.keys()]};
}
return Array.from({length:8},(_,i)=>count(5+i));
})());

// Independent memoized maximum recurrence through n=8
console.log((()=>{

function run(n,cap=1000000){
 const T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const N=T.length,B=i=>1n<<BigInt(i),L=new Map(T.map((_,i)=>[B(i),i])),Q=Array(N).fill(0n);
 // Literal cyclic pattern: apex(v) then inner vertices a,b between the two outer ones.
 const keys=new Map(T.map((a,i)=>[a.join(),i]));
 for(let v=0;v<n;v++)for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const i=keys.get([v,(v+a)%n,(v+d)%n].sort((a,b)=>a-b).join()),j=keys.get([v,(v+b)%n,(v+c)%n].sort((a,b)=>a-b).join());Q[i]|=B(j);Q[j]|=B(i);
 }
 const get=x=>L.get(x&-x),pop=x=>{let s=0;while(x){s++;x&=x-1n;}return s;};
 const cache=new Map;let calls=0,local=0,split=0;
 function f(x){
 if(!x)return 0; if(cache.has(x))return cache.get(x);
 if(++calls>cap)throw Error('cap');
 let W=x,off=-1,of=-1,ans;
 while(W){const a=W&-W,i=L.get(a),nb=Q[i]&x,z=pop(nb);W^=a;
 if(z<=1){ans=1+f(x&~(a|nb));local++;break;}
 if(z>of){off=i;of=z;}}
 if(ans===undefined){
 let connected=0n,front=B(off);
 while(front){const a=front&-front;front^=a;connected|=a;front|=Q[L.get(a)]&x&~connected;}
 if(connected!==x){split++;ans=f(connected)+f(x&~connected);}
 else{const a=B(off);ans=Math.max(f(x&~a),1+f(x&~(a|Q[off])));}
 }
 if(cache.size<cap)cache.set(x,ans);return ans;
 }
 try{return {n,maximum:f(B(N)-1n),calls,split,local};}catch(e){if(String(e).includes("cap"))return{n,calls,split,local,status:"incomplete"};throw e;}
}
return Array.from({length:4},(_,i)=>run(i+5,300000));
})());

// Full weighted missing-pair replays
console.log((()=>{

let seed=885920;const R=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n};
function run(n,hyp){
 const T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const B=(i)=>1n<<BigInt(i),keys=new Map(T.map((a,i)=>[a.join(),i])),Q=Array(T.length).fill(0n);
 for(let v=0;v<n;v++)for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const i=keys.get([v,(v+a)%n,(v+d)%n].sort((a,b)=>a-b).join()),j=keys.get([v,(v+b)%n,(v+c)%n].sort((a,b)=>a-b).join());Q[i]|=B(j);Q[j]|=B(i);}
 let strict=0,triangleMissing=0,badRed=0,noSinks=0,redex=null,weightedStrict=0,weightedCount=0,maxCharge=0;
 for(let h=0;h<hyp;h++){
 const K=T.map((_,i)=>i);for(let i=K.length-1;i>0;i--){const j=R(i+1);[K[i],K[j]]=[K[j],K[i]];}
 let S=0n;const H=[],W=Array.from({length:n*n},()=>[]);
 for(const i of K)if(!(Q[i]&S)&&R(5)){S|=B(i);const t=T[i];H.push(t);for(let j=0;j<3;j++)W[t[j]*n+t[(j+1)%3]].push(t[(j+2)%3]);}
 let bad=0,sinks=0;
 for(let j=0;j<T.length;j++){
  const t=T[j],A=t.map((b,k)=>W[b*n+t[(k+1)%3]]);if(A.every(x=>x.length)&&!(S&B(j)))triangleMissing++;
  if(!(S&B(j)))continue;
  const good=A.filter((a,k)=>a.every(c=>((c-t[(k+1)%3]+n)%n)>=((t[(k+2)%3]-t[(k+1)%3]+n)%n))).length;
  if(good===3)sinks++;
  if(good<2)throw Error('good pairs');
  if(t.every((b,k)=>W[b*n+t[(k+1)%3]].length&&W[t[(k+1)%3]*n+b].length)&&good<3){badRed++;redex??={t,H};}
 }
 if(!sinks)noSinks++;
 let missing=0;for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(!W[i*n+j].length&&!W[j*n+i].length)missing++;
 for(let y=0;y<n;y++){
  const L=[]; // Normalize the matching sum to 0 or n-1.
  let rot=0;const target=(n%2===0&&y%2)?n-1:0;while((y-2*rot+n*4)%n!==target)rot++;
  for(let i=0;i<n;i++){let j=(target-i+n)%n;if(i>=j)continue;let a=(rot+i)%n,b=(rot+j)%n,A=W[a*n+b],B0=W[b*n+a];if(A.length&&B0.length)L.push({a,b,A,B0});}
  const out=new Set();let naive=0;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){naive++;for(const a of L[i].A)for(const b of L[j].B0){
   if(a===b||W[a*n+b].length||W[b*n+a].length)throw Error('missing');
   const K=Math.min(a,b)*n+Math.max(a,b);if(out.has(K))throw Error('unique');out.add(K);
  }}
  const count=L.filter(o=>o.A.length+o.B0.length>=3).length, rob=L.filter(o=>Math.min(o.A.length,o.B0.length)>=2).length, g=k=>k*(k-1)/2;
  if(out.size<Math.max(naive+Math.floor((count-1)**2/4),g(L.length+rob)-rob))throw Error('heavy bound');
  if(out.size>missing)throw Error('overcharge');if(out.size>naive)weightedStrict++;weightedCount+=out.size;maxCharge=Math.max(maxCharge,out.size-naive);
 }
 }
 return {n,hyp,triangleMissing,badRed,noSinks,redex,weightedStrict,weightedCount,maxCharge};
}
return Array.from({length:12},(_,i)=>run(i+5,i>8?120:320));
})());

// Exact local blocker checks
console.log((()=>{

let tests=0,families=0,probes=0,maxBlock=0;
for(let a=2;a<=10;a++)for(let b=4;b<=12;b++){
 const n=a+b,T=[],H=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  const t=[i,j,k];if((i<a&&j>=a&&k===j+1)||(i>=a&&j===i+1&&k===j+1))H.push(t);else T.push(t);
 }
 function bad(X,Y){
  const v=X.find(x=>Y.includes(x));if(v===undefined||X.filter(x=>Y.includes(x)).length!==1)return false;
  const e=X.filter(x=>x!==v).map(x=>(x+n-v)%n),f=Y.filter(x=>x!==v).map(x=>(x+n-v)%n);
  const a=Math.min(...e),d=Math.max(...e),b=Math.min(...f),c=Math.max(...f);
  return a<b&&c<d||b<a&&d<c;
 }
 const M=[Infinity,Infinity,Infinity,Infinity];
 for(const t of T){
  let j=t.filter(x=>x<a).length,z=0;
  for(const s of H){z+=Number(bad(s,t));probes++;}
  M[j]=Math.min(M[j],z);tests++;maxBlock=Math.max(maxBlock,z);
  if(j===3&&z!==b-1)throw Error('type3');
  if(j===2){let i=t[2]-a,m=b-2+Number(i>0)*t[0]+Number(i<b-1)*(a-1-t[1]);if(z!==m)throw Error('type2');}
  if(j===1){const i=t[1]-a,k=t[2]-a,m=a-1+k-i-2+Number(i>0)+Number(k<b-1);if(z!==m)throw Error('type1');}
  if(j===0&&z<a)throw Error('type0');
 }
 if(M[0]!==a||M[1]!==a||M[2]!==b-2||a>=3&&M[3]!==b-1)throw Error('sharpness');
 families++;
}
return {families,tests,probes,maxBlock};
})());

// Slow: enumerate every anchored branch required to exclude 42 triangles.
if(process.argv.includes('--order13')) console.log((()=>{

function data(n){
 let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);
 const B=(i)=>1n<<BigInt(i), idx=new Map(T.map((a,i)=>[a.join(),i])),Q=Array(T.length).fill(0n);
 for(let v=0;v<n;v++)for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const i=idx.get([v,(v+a)%n,(v+d)%n].sort((a,b)=>a-b).join()),j=idx.get([v,(v+b)%n,(v+c)%n].sort((a,b)=>a-b).join());Q[i]|=B(j);Q[j]|=B(i);}
 function bad(A,V){return Boolean(Q[idx.get(A.join())]&B(idx.get(V.join())));}
 const degree=x=>{let s=0;while(x){s++;x&=x-1n;}return s;};
 const J=T.map((_,i)=>i).sort((a,b)=>degree(Q[b])-degree(Q[a])||b-a);
 T=J.map(i=>T[i]);return {T,bad,adj:J.map(i=>J.reduce((s,j,k)=>s|(i!==j&&!(Q[i]&B(j))?B(k):0n),0n)),B};
}
function run(n,cap){
 const {T,bad,adj,B}=data(n),N=T.length,all=B(N)-1n,idx=new Map(T.map((_,i)=>[B(i),i]));
 let best=0,bestT=[],calls=0,stopped=false,pr=0;let goal=Math.floor(n*n/4)-1;
 for(let shift=0;shift<N;shift++){let Q=all,P=[];for(let j=shift;j<shift+N;j++){let i=j%N;if(Q&B(i)){Q&=adj[i];P.push(i);}}if(P.length>best){best=P.length;bestT=P;}}
 
 const base=T.flatMap((t,i)=>{const a=Math.ceil(n/2)-1;return ((t[0]<a&&t[1]>=a&&t[2]===t[1]+1)||(t[0]>=a&&t[1]===t[0]+1&&t[2]===t[1]+1))?[i]:[];});
 if(base.length!==goal||base.some((x,i)=>base.slice(0,i).some(y=>bad(T[x],T[y]))))throw Error("reported construction mismatch");if(base.length>best){best=base.length;bestT=base;}
 function visit(P,C){
 if(++calls>cap){stopped=true;return;}
 let seen=[],W=P,bounds=[],color=0;
 while(W){let L=W;++color;while(L){let a=L&-L,i=idx.get(a);seen.push(i);bounds.push(color);W^=a;L&=W&~adj[i];}}
 for(let j=seen.length-1;j>=0;j--){
  if(C.length+bounds[j]<=best){pr++;return;}
  let i=seen[j],a=B(i),U=P&adj[i];
  if(U){C.push(i);visit(U,C);C.pop();if(stopped)return;}else if(C.length+1>best){best=C.length+1;bestT=[...C,i];}
  P^=a;
 }
 }
 const orbit=new Map();
 for(let i=0;i<N;i++){const t=T[i];const K=[t[1]-t[0],t[2]-t[1],t[0]+n-t[2]].sort((a,b)=>a-b).join();if(!orbit.has(K))orbit.set(K,[]);orbit.get(K).push(i);}
 const or=[...orbit.values()].sort((a,b)=>b[0]-a[0]);let P=all;
 for(const O of or){let i=O[0],Q=P&adj[i];visit(Q,[i]);if(stopped)break;for(const j of O)P&=~B(j);}
 
 if(bestT.some((x,i)=>bestT.slice(0,i).some(y=>bad(T[x],T[y]))))throw Error('not witness');
 return {n,best,goal,calls,pr,stopped,witness:bestT.map(x=>T[x])};
}
return [run(13,12000000)];

})());
