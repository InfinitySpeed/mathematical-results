
const low=x=>x&-x;const ii=x=>31-Math.clz32(x);
function adj(n,S){const a=new Int32Array(n);for(let i=0;i<n;i++)for(let d of S)a[i]|=(1<<((i+d)%n))|(1<<((i+n-d)%n));return a;}
function hole(A,m,v=-1,add=false){
 const N=A.length,all=(1<<N)-1,goal=v>=0?1<<v:0;let nodes=0,W=null;
 if(v>=0){A[0]^=goal;A[v]^=1;}
 const S=A[0];
 function rec(u,F,k,seen,w){
  nodes++;
  if(k===m-1){let z=A[u]&F&S; if(goal&&!(seen&goal))z&=goal;if(z){W=w.concat(ii(low(z)));return true;}return false;}
  let P=A[u]&F&~S;
  if(goal&&!(seen&goal)&&!(goal&F))return false;
  while(P){const b=low(P),y=ii(b);P^=b;if(rec(y,F&~A[u]&~b,k+1,seen|b,w.concat(y)))return true;}
  return false;
 }
 let B=add?goal:S;
 while(B){let b=low(B),v=ii(b);if(rec(v,all&~(1|b),2,1|b,[0,v]))break;B^=b;}
 if(goal){A[0]^=goal;A[v]^=1;}
 return {W,nodes};
}
function scan(m,l,h,nsteps,half=false,unit=false){
 let good=[],near=[],stat=[0,0,0,0],max={score:-1};
 for(let n=l;n<=h;n++){
 if(half&&n%2)continue;
 let S=[];
 const test=()=>{
  if(half&&S.includes(n/2))return;
  let SS=S.concat(half?[n/2]:[]);
  if(unit&&!SS.includes(1))return;
  const g=(a,b)=>b?g(b,a%b):a;
  if(SS.reduce(g,n)!==1)return;
  // Canonicalize under multiplication by units.
  let s=SS.slice().sort((a,b)=>a-b).join(',');for(let t=2;t<n;t++)if(g(t,n)===1){
   let z=SS.map(x=>Math.min(x*t%n,n-x*t%n)).sort((a,b)=>a-b).join(',');if(z<s)return;
  }
  stat[0]++;const A=adj(n,SS);
  if(hole(A,m).W){stat[1]++;return;}
  const W=[];let fail=[];
  for(let i=1;i<=n/2;i++){const add=!(A[0]>>i&1),r=hole(A,m,i,add);if(r.W)W.push([i,r.W]);else fail.push(i);}
  stat[2]++;if(!fail.length){stat[3]++;good.push({n,SS,W});}
  if(fail.length<=2)near.push({n,SS,fail});
  if(W.length/(n>>1)>max.score)max={n,SS,fail,score:W.length/(n>>1)};
 };
 const rec=(i,j)=>{if(j===nsteps){test();return;}for(let x=i;x<=Math.floor(n/2);x++){S.push(x);rec(x+1,j+1);S.pop();}};
 rec(1,0);
 }return {m,l,h,nsteps,half,unit,stat,good,near,max};
}

function bigscan(m,l,h,nsteps,half=false,unit=false){
 let good=[],near=[],stat=[0,0,0,0],max={score:-1};
 for(let n=l;n<=h;n++){
 if(half&&n%2)continue;
 const bits=Array.from({length:n},(_,i)=>1n<<BigInt(i)), index=new Map(bits.map((b,i)=>[b,i])),all=(1n<<BigInt(n))-1n;
 let S=[];
 const test=()=>{
  if(half&&S.includes(n/2))return;
  let SS=S.concat(half?[n/2]:[]);
  if(unit&&!SS.includes(1))return;
  const g=(a,b)=>b?g(b,a%b):a;
  if(SS.reduce(g,n)!==1)return;
  let s=SS.slice().sort((a,b)=>a-b).join(',');for(let t=2;t<n;t++)if(g(t,n)===1){
   let z=SS.map(x=>Math.min(x*t%n,n-x*t%n)).sort((a,b)=>a-b).join(',');if(z<s)return;
  }
  stat[0]++;const A=bits.map((_,i)=>SS.reduce((a,d)=>a|bits[(i+d)%n]|bits[(i+n-d)%n],0n));
  function run(v){
   const goal=v?bits[v]:0n,add=v&&!(A[0]&goal);
   if(v){A[0]^=goal;A[v]^=1n;}
   const S=A[0],path=[0];let out=null;
   function rec(u,F,k,seen){
    if(k===m-1){let z=A[u]&F&S;if(goal&&!(seen&goal))z&=goal;if(z){out=path.slice(0,k).concat(index.get(z&-z));return true;}return false;}
    if(goal&&!(seen&goal)&&!(goal&F))return false;
    let B=A[u]&F&~S;
    while(B){let b=B&-B,y=index.get(b);B^=b;path[k]=y;if(rec(y,F&~(A[u]|b),k+1,seen|b))return true;}
    return false;
   }
   let B=add?goal:S;
   while(B){let b=B&-B,y=index.get(b);B^=b;path[1]=y;if(rec(y,all&~(1n|b),2,1n|b))break;}
   if(v){A[0]^=goal;A[v]^=1n;}return out;
  }
  if(run(0)){stat[1]++;return;}
  const W=[];let fail=[];
  for(let i=1;i<=n/2;i++){let w=run(i);if(w)W.push([i,w]);else fail.push(i);}
  stat[2]++;if(!fail.length){stat[3]++;good.push({n,SS,W});}
  if(fail.length<=2)near.push({n,SS,fail});
  if(W.length/(n>>1)>max.score)max={n,SS,fail,score:W.length/(n>>1)};
 };
 const rec=(i,j)=>{if(j===nsteps){test();return;}for(let x=i;x<=Math.floor(n/2);x++){S.push(x);rec(x+1,j+1);S.pop();}};
 rec(1,0);
 }return {m,l,h,nsteps,half,unit,stat,good,near,max};
}

function full(A,m,roots=A.map((_,i)=>i),edit=null){
 const N=A.length,all=(1<<N)-1;let W=null,nodes=0;
 const want=edit?(1<<edit[1]):0;
 for(let s of roots){
 const root=1<<s,S=A[s];let B=edit&&edit[2]?want:S;
 function r(u,F,k,seen,w){
  nodes++;
  if(k===m-1){let z=A[u]&F&S;if(want&&!(seen&want))z&=want;if(z){W=w.concat(ii(low(z)));return true;}return false;}
  let P=A[u]&F&~S;
  if(want&&!(seen&want)&&!(want&F))return false;
  while(P){const b=low(P),y=ii(b);P^=b;if(r(y,F&~A[u]&~b,k+1,seen|b,w.concat(y)))return true;}
  return false;
 }
 while(B){let b=low(B),v=ii(b);if(r(v,all&~(root|b),2,root|b,[s,v]))break;B^=b;}
 if(W)break;
 }return {W,nodes};
}
function flip(A,u,v){A[u]^=1<<v;A[v]^=1<<u;}
function testHost(A,m){
 let N=A.length;const P=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
  const add=!(A[i]>>j&1);flip(A,i,j);let r=full(A,m,[i],[i,j,add]);flip(A,i,j);
  if(!r.W)return {fail:[i,j]};P.push([i,j,r.W]);
 }return {P};
}
function repair(n,S,m){
 const A=adj(n,S);let cand=[],C=0,F=0,D=0,near=[];
 for(let j=1;j<=n/2;j++){
  const add=!(A[0]>>j&1);flip(A,0,j);const first=full(A,m,[0],[0,j,add]);flip(A,0,j);
  if(!first.W)continue;
  const w=first.W;
  for(let u of w)for(let v of w)if(u<v&&(u!==0||v!==j)&&Math.min(v-u,n-v+u)!==n/2){
   C++;
   flip(A,u,v);const second=full(A,m,[u],[u,v,!!(A[u]>>v&1)]);
   if(!second.W||!second.W.includes(0)||!second.W.includes(j)){flip(A,u,v);continue;}
   F++;flip(A,0,j);
   // Any target cycle must touch an edited pair, since base is C_m-free.
   if(!full(A,m,[0,u]).W){
     D++;let r=testHost(A,m);if(r.P)cand.push({n,S,m,flips:[[0,j],[u,v]],r});else near.push({j,u,v,fail:r.fail});
   }
   flip(A,0,j);flip(A,u,v);
  }
 }
 return {n,S,m,C,F,D,near,cand};
}

function choi(q){
 const n=8*q,B=2*q,A=Array.from({length:n},()=>0n);
 for(let i=0;i<B;i++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const u=4*i+2*a+b,v=4*i+2*a+1-b;
  A[u]|=1n<<BigInt(v);
  for(let c=0;c<2;c++){let w=4*((i+1)%B)+2*b+c;A[u]|=1n<<BigInt(w);A[w]|=1n<<BigInt(u);}
 }return A;
}
function toggleProbe(A,m,i,j,allowed,cap=3000000){
 const n=A.length,bits=A.map((_,i)=>1n<<BigInt(i)),index=new Map(bits.map((b,k)=>[b,k]));
 const root=bits[i],goal=bits[j],add=!(A[i]&goal);
 A[i]^=goal;A[j]^=root;
 const S=A[i],path=[i];let out=null,nodes=0,stopped=false;
 function rec(u,F,k,seen){
  if(++nodes>cap){stopped=true;return true;}
  if(k===m-1){let z=A[u]&F&S;if(!(seen&goal))z&=goal;if(z){out=path.slice(0,k).concat(index.get(z&-z));return true;}return false;}
  if(!(seen&goal)&&!(goal&F))return false;
  let B=A[u]&F&~S;
  while(B){let b=B&-B,y=index.get(b);B^=b;path[k]=y;if(rec(y,F&~(A[u]|b),k+1,seen|b))return true;}
  return false;
 }
 let B=(add?goal:S)&allowed;
 while(B){let b=B&-B,y=index.get(b);B^=b;path[1]=y;if(rec(y,allowed&~(root|b),2,root|b))break;}
 A[i]^=goal;A[j]^=root;return {out,stopped,nodes};
}
function strip(q,deleted){
 const A=choi(q),m=2*q+2,n=A.length;
 const bits=A.map((_,i)=>1n<<BigInt(i)),allowed=((1n<<BigInt(n))-1n)^deleted.reduce((x,k)=>x|bits[k],0n);
 let tries=0,nodes=0,W=[],fail=[];
 for(let i=0;i<n;i++)if(allowed&bits[i])for(let j=i+1;j<n;j++)if(allowed&bits[j]){
  const r=toggleProbe(A,m,i,j,allowed,200000);tries++;nodes+=r.nodes;
  if(!r.out){fail.push([i,j,r.stopped]);return {q,deleted,tries,nodes,fail};}
  W.push([i,j,r.out]);
 }
 return {q,deleted,tries,nodes,W};
}

function brief(x){return {m:x.m,l:x.l,h:x.h,nsteps:x.nsteps,half:x.half,stat:x.stat,good:x.good.map(v=>[v.n,v.SS]),near:x.near,max:x.max};}
for(let a of [[12,13,25,2,false],[14,15,30,2,false],[16,17,30,2,false],[12,14,24,1,true],[14,16,30,1,true],[16,18,30,1,true],[14,15,27,3,false],[16,17,27,3,false]])console.log(JSON.stringify(brief(scan(...a))));
for(let a of [[14,31,40,2],[16,31,40,2],[14,32,40,1,true],[16,32,40,1,true]])console.log(JSON.stringify(brief(bigscan(...a))));
const rr=repair(30,[1,12],16);console.log(JSON.stringify([rr.C,rr.F,rr.D,rr.cand.length]));
for(let q=4;q<=7;q++){
const out=[];for(let D of [[0],[0,1],[0,2],[0,4],Array.from({length:2*q},(_,i)=>4*i+3)])out.push(strip(q,D));
console.log(JSON.stringify(out.map(x=>({q:x.q,deleted:x.deleted,tries:x.tries,nodes:x.nodes,fail:x.fail}))));
}
