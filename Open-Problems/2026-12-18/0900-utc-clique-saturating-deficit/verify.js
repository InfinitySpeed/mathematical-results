// node verify.js
const partite=()=>{
let count=0,hits=0,cases=[];
const bi=x=>x*(x-1)/2;
for(const n of [9,10,11,12]){
const p=3,q=Math.floor(n/p),r=n%p,b=Math.ceil(n/p),base=(p-r)*bi(q)+r*bi(q+1),Dmax=n===12?Math.min(4,2*q-2):2*q-2;
let best=Array(Dmax+1).fill(Infinity), cc=Array(Dmax+1).fill(0);
for(let a=1;a<=q;a++)for(let z=a;z<=n-a-z;z++){
 const W=[a,z,n-a-z],D=W.reduce((s,i)=>s+bi(i),0)-base;if(D>Dmax)continue;
 const groups=W.map((k,j)=>Array.from({length:k},(_,i)=>i+W.slice(0,j).reduce((r,x)=>r+x,0)));
 const A=Array(n).fill(0),bestPair=[];
 for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let x of groups[i])for(let y of groups[j])bestPair.push([x,y]),A[x]|=1<<y,A[y]|=1<<x;
 let I=groups.map(X=>X.reduce((s,x)=>s|1<<x,0)), P=[];
 for(let h=0;h<p;h++){const G=groups[h],u=(h+1)%p,v=(h+2)%p;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)P.push([G[i],G[j],u,v]);}
 function eval1(){let sat=0;for(const [x,y,u,v] of P){let f=A[x]&A[y],x1=f&I[u],x2=f&I[v],ok=false;for(;x1;x1&=x1-1)if(A[31-Math.clz32(x1&-x1)]&x2){ok=true;break;}sat+=ok;}return sat;}
 function eval2(){let sat=0;for(const [x,y,u,v] of P){let ok=false;for(const a of groups[u])for(const b of groups[v])if((A[x]>>a&1)&&(A[y]>>a&1)&&(A[x]>>b&1)&&(A[y]>>b&1)&&(A[a]>>b&1))ok=true;sat+=ok;}return sat;}
 function rec(j,d){count++;cc[d]++;const k=eval1();if(eval2()!==k)throw Error([n,d,k]);best[d]=Math.min(best[d],k);
 if(d===Dmax)return;
 for(let i=j;i<bestPair.length;i++){const [x,y]=bestPair[i];A[x]^=1<<y;A[y]^=1<<x;rec(i+1,d+1);A[x]^=1<<y;A[y]^=1<<x;}
 }
 rec(0,D);
}
const target=Array.from({length:Dmax+1},(_,d)=>d<q?base:d===2*q-2&&r<=p-2?base-(2*q-2):base-(b-1));if(best.join()!=target.join())throw Error(JSON.stringify({n,best,target}));cases.push({n,best,cc});
}
return{count,cases};};
const lastRemainder=()=>{
let count=0,hits=0,cases=[];
const bi=x=>x*(x-1)/2;
for(const n of [11]){
const p=3,q=Math.floor(n/p),r=n%p,b=Math.ceil(n/p),base=(p-r)*bi(q)+r*bi(q+1),Dmax=2*q-1;
let best=Array(Dmax+1).fill(Infinity), cc=Array(Dmax+1).fill(0);
for(let a=1;a<=q;a++)for(let z=a;z<=n-a-z;z++){
 const W=[a,z,n-a-z],D=W.reduce((s,i)=>s+bi(i),0)-base;if(D>Dmax)continue;
 const groups=W.map((k,j)=>Array.from({length:k},(_,i)=>i+W.slice(0,j).reduce((r,x)=>r+x,0)));
 const A=Array(n).fill(0),bestPair=[];
 for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let x of groups[i])for(let y of groups[j])bestPair.push([x,y]),A[x]|=1<<y,A[y]|=1<<x;
 let I=groups.map(X=>X.reduce((s,x)=>s|1<<x,0)), P=[];
 for(let h=0;h<p;h++){const G=groups[h],u=(h+1)%p,v=(h+2)%p;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)P.push([G[i],G[j],u,v]);}
 function eval1(){let sat=0;for(const [x,y,u,v] of P){let f=A[x]&A[y],x1=f&I[u],x2=f&I[v],ok=false;for(;x1;x1&=x1-1)if(A[31-Math.clz32(x1&-x1)]&x2){ok=true;break;}sat+=ok;}return sat;}
 function eval2(){let sat=0;for(const [x,y,u,v] of P){let ok=false;for(const a of groups[u])for(const b of groups[v])if((A[x]>>a&1)&&(A[y]>>a&1)&&(A[x]>>b&1)&&(A[y]>>b&1)&&(A[a]>>b&1))ok=true;sat+=ok;}return sat;}
 function rec(j,d){count++;cc[d]++;const k=eval1();if(eval2()!==k)throw Error([n,d,k]);best[d]=Math.min(best[d],k);
 if(d===Dmax)return;
 for(let i=j;i<bestPair.length;i++){const [x,y]=bestPair[i];A[x]^=1<<y;A[y]^=1<<x;rec(i+1,d+1);A[x]^=1<<y;A[y]^=1<<x;}
 }
 rec(0,D);
}
const target=Array.from({length:Dmax+1},(_,d)=>d<q?base:d===2*q-1?base-(2*q-1):base-(b-1));if(best.join()!=target.join())throw Error(JSON.stringify({n,best,target}));cases.push({n,best,cc});
}
return{count,cases};};
const constructions=()=>{
let ncomp=0,ncheck=0,sharp=0;
for(let p=3;p<=7;p++)for(let n=3*p;n<=3*p+12;n++){
const q=Math.floor(n/p),r=n%p;const h=x=>x*(x-1)/2;
function rec(A,l,left){if(A.length===p){
 if(left)return;let D=A.reduce((s,a)=>s+h(a-q),0);if(D>2*q-1)return;ncomp++;
 for(let i=0;i<p;i++){ncheck++;if(D+2*A[i]<(r===p-1?2*q:2*q-1))throw Error('one');
 for(let j=i+1;j<p;j++){ncheck++;if(D+A[i]+A[j]<(r===p-1?2*q+1:2*q))throw Error('two');}}
 return;}
 for(let v=l;v*(p-A.length)<=left;v++)rec(A.concat(v),v,left-v);}
rec([],1,n);
const W=Array.from({length:p},(_,i)=>q+(i<r?1:0)),ds=W.slice().sort((a,b)=>a-b);const R=ds.map((d,j)=>Array.from({length:d},(_,i)=>i+ds.slice(0,j).reduce((a,b)=>a+b,0)));
const T=Array.from({length:n},()=>new Set);const add=(a,b)=>{T[a].add(b);T[b].add(a);};const rem=(a,b)=>{T[a].delete(b);T[b].delete(a);};
for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let a of R[i])for(let b of R[j])add(a,b);
const [L,B]=R,[x]=L,[y]=B;for(let u of B)if(u!==y)rem(x,u);for(let v of L)if(v!==x)rem(y,v);
const nonsat=[];
for(let ai=0;ai<p;ai++)for(let j=0;j<R[ai].length;j++)for(let k=j+1;k<R[ai].length;k++){
let [x,y]=[R[ai][j],R[ai][k]], P=R.filter((_,i)=>i!==ai).map(A=>A.filter(v=>T[x].has(v)&&T[y].has(v)));
function rec2(i,L){if(i===P.length)return true;return P[i].some(v=>L.every(w=>T[v].has(w))&&rec2(i+1,L.concat(v)));}
if(!rec2(0,[]))nonsat.push([x,y]);
}
if(nonsat.length!==ds[0]+ds[1]-2)throw Error('witness');sharp++;
}
return {ncomp,ncheck,sharp};};
const nonpartite=()=>{
let checks=0,R=[];
for(let q=3;q<=9;q++){
 let n=3*q,best=Infinity,bestAll=Infinity, witness=null;
 for(let a=1;a<q-1;a++){
 let weights=[1,a,q-1,q-1-a,1,q],G=weights.map((d,i)=>Array.from({length:d},(_,j)=>j+weights.slice(0,i).reduce((a,b)=>a+b,0)));
 let mask=Array(n).fill(0);
 const set=(x,y,b)=>{mask[x]^=1<<y;mask[y]^=1<<x;};const edges=[];
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(j===5||j-i===1||j-i===4)for(let x of G[i])for(let y of G[j]){set(x,y);edges.push([x,y]);}
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(j===5||j-i===1||j-i===4){
  let x=G[i][0],y=G[j][0];set(x,y);
  for(let k=0;k<6;k++)for(let l=k+1;l<6;l++)if(l===5||l-k===1||l-k===4)for(let u of G[k].slice(0,k===i||k===j?2:1))for(let v of G[l].slice(0,l===i||l===j?2:1)){
   if(u===x&&v===y)continue;
   set(u,v);checks++;
   let sat=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(mask[i]>>j&1)){let z=mask[i]&mask[j];for(let w=z;w;w&=w-1)if(mask[31-Math.clz32(w&-w)]&z){sat++;break;}}
   bestAll=Math.min(bestAll,sat);
   let color=Array(2*q).fill(0),odd=false;for(let p=0;p<2*q;p++)if(!color[p]){let Q=[p];color[p]=1;for(let j=0;j<Q.length;j++)for(let w=0;w<2*q;w++)if(mask[Q[j]]>>w&1){if(color[w]===color[Q[j]])odd=true;else if(!color[w]){color[w]=3-color[Q[j]];Q.push(w);}}}
   if(odd&&sat<best){best=sat;witness=[a,x,y,u,v];}set(u,v);
  }set(x,y);
 }
 }
 R.push({q,partite:3*q*(q-1)/2-(q-1),best,bestAll,witness});
}
return{checks,R};};
console.log(JSON.stringify({partite:partite(),lastRemainder:lastRemainder(),constructions:constructions(),nonpartite:nonpartite()},null,2));
