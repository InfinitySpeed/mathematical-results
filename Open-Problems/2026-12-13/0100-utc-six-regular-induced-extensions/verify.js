'use strict';
const check=x=>{if(!x)throw Error("check failed")};
const bit=i=>1<<i, id=x=>31-Math.clz32(x&-x);
function pc(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
function decode(l){let a=Array.from(l,x=>x.charCodeAt()-63),n=a[0],A=Array(n).fill(0),k=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++,k++)if(a[1+(k/6|0)]>>(5-k%6)&1){A[i]|=bit(j);A[j]|=bit(i)}return A}
function encode(A){let r=String.fromCharCode(63+A.length),m=0,k=0;for(let j=1;j<A.length;j++)for(let i=0;i<j;i++){
 m=2*m+(A[i]>>j&1);if(++k===6){r+=String.fromCharCode(63+m);k=m=0}
}return k?r+String.fromCharCode(63+(m<<(6-k))):r}
function subsets(n,k,f){if(k===0)return f(0);let m=bit(k)-1;while(m<bit(n)){if(f(m)===true)return true;let a=m&-m,b=m+a;m=b|(((m^b)>>>2)/a)}return false}
function regular(A,m){let d=pc(A[id(m)]&m);for(let t=m&(m-1);t;t&=t-1)if(pc(A[id(t)]&m)!==d)return false;return true}
function clean(A){return !subsets(A.length,6,m=>regular(A,m))}
function model(A){const z=[],o=[];
subsets(A.length,5,m=>{
 let sum=0,lo=5,hi=0,ds=0,w=0;
 for(let t=m;t;t&=t-1){let d=pc(A[id(t)]&m);sum+=d;lo=Math.min(lo,d);hi=Math.max(hi,d);ds|=d<<w;w+=3}
 if((sum&3)||hi>(sum>>2)||lo<(sum>>2)-1)return;
 let b=0;for(let t=m;t;t&=t-1,ds>>=3)if((ds&7)<(sum>>2))b|=t&-t;
 z.push(m^b);o.push(b)
});return [z,o]}
function independentModel(A){let result=new Map;
subsets(A.length,5,m=>{
 let v=[];for(let q=m;q;q&=q-1)v.push(id(q));
 const D=v.map(a=>v.filter(b=>A[a]>>b&1).length);
 for(let f=0;f<32;f++){
   let k=pc(f),O=0,ok=true;
   for(let j=0;j<5;j++){let t=f>>j&1;if(D[j]+t!==k){ok=false;break}if(t)O|=bit(v[j])}
   if(ok){check(!result.has(m));result.set(m,O)}
 }
});return result}
function solve(A,[Z,O],enumerate=false,limit=5000){
 const M=bit(A.length)-1,out=[];let nodes=0;
 function go(z,o,ids){
   if(++nodes>500000||out.length>limit)throw Error("bounded model limit");
   let free=M^(z|o),s=-1,width=6,R=[];
   for(let i of ids)if(!(Z[i]&o)&&!(O[i]&z)){
      let w=pc((Z[i]|O[i])&free);if(!w)return false;
      if(w<width){width=w;s=i}R.push(i)
   }
   if(s<0){for(let f=free;;f=(f-1)&free){out.push(o|f);if(!enumerate||!f)return true}}
   let U=Z[s]&free,V=O[s]&free;
   while(U|V){let b=(U|V)&-(U|V);if(b&U){if(go(z,o|b,R)&&!enumerate)return true;z|=b;U^=b}
      else{if(go(z|b,o,R)&&!enumerate)return true;o|=b;V^=b}}
   return false
 }
 go(0,0,Array.from(Z,(_,i)=>i));return {nodes,out}
}
function fast(A,[Z,O]){
 const M=bit(A.length)-1;let nodes=0,answer=null;
 function go(z,o){
   if(++nodes>500000)throw Error("bounded node limit");
   for(;;){
     let U=0,V=0,L=0,free=M^(z|o),w=Array(A.length).fill(0);
     for(let i=0;i<Z.length;i++)if(!(Z[i]&o)&&!(O[i]&z)){
        let r=(Z[i]|O[i])&free;if(!r)return false;L++;
        if(!(r&(r-1))){if(r&Z[i])V|=r;else U|=r}
        else for(let t=r;t;t&=t-1)w[id(t)]+=1<<(5-pc(r))
     }
     if(!L){answer=o;return true}
     if(U&V)return false;
     if(U|V){z|=U;o|=V;continue}
     let k=-1;for(let t=free;t;t&=t-1){let i=id(t);if(k<0||w[i]>w[k])k=i}
     let b=bit(k);return go(z,o|b)||go(z|b,o)
   }
 }
 go(0,0);return {nodes,answer}
}
function flip(A,[a,b]){let B=A.slice();B[a]^=bit(b);B[b]^=bit(a);return B}
function append(A,mask){return A.map((x,i)=>x|((mask>>i&1)<<A.length)).concat(mask)}
function erase(A,a){let low=bit(a)-1;return A.filter((_,i)=>i!==a).map(x=>(x&low)|((x>>>1)&~low))}
function flipData(A){let n=A.length,M=bit(n)-1,E=[],u=[],w=[],index=Array.from({length:n},()=>new Int16Array(n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){index[b][a]=index[a][b]=E.length;E.push([a,b]);u.push(M);w.push(0)}
 subsets(n,6,m=>{
   let ds=[],vs=[],sum=0;
   for(let t=m;t;t&=t-1){let i=id(t),d=pc(A[i]&m);ds.push(d);vs.push(i);sum+=d}
   for(let delta of [-1,1]){
      if((sum+2*delta)%6)continue;
      let k=(sum+2*delta)/6,x=-1,y=-1,bad=false;
      for(let i=0;i<6;i++)if(ds[i]!==k){
        if(ds[i]+delta!==k||y>=0){bad=true;break}
        if(x<0)x=vs[i];else y=vs[i];
      }
      if(!bad&&y>=0&&((A[x]>>y)&1)===(delta<0?1:0)){let e=index[x][y];u[e]&=m;w[e]++}
   }
 });return {E,u,w}
}
function jointlyClean(B,S){
 const k=pc(S),V=[];for(let i=0;i<B.length;i++)if(!(S&bit(i)))V.push(i);
 return !subsets(V.length,6-k,m=>{let U=S;for(let t=m;t;t&=t-1)U|=bit(V[id(t)]);return regular(B,U)})
}
function coreTests(A,full){
 check(clean(A));
 const C=model(A),F=fast(A,C),R=solve(A,C);
 check(F.answer===null&&!R.out.length);
 if(full){const I=independentModel(A);check(I.size===C[0].length);for(let i=0;i<C[0].length;i++)check(I.get(C[0][i]|C[1][i])===C[1][i])}
 const {E,u,w}=flipData(A),single=[],pairs=[];let pairScreen=0;
 function checkAppend(B,eds){
   const M=model(B),x=fast(B,M),y=solve(B,M);
   check((x.answer!==null)===(y.out.length===1));
   if(x.answer!==null)check(clean(append(B,x.answer)));
   return {eds,clauses:M[0].length,nodes:x.nodes,otherNodes:y.nodes,witness:x.answer!==null?encode(append(B,x.answer)):null};
 }
 for(let i=0;i<E.length;i++)if(!w[i]){let B=flip(A,E[i]);check(clean(B));single.push(checkAppend(B,[E[i]]))}
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
   let a=bit(E[i][0])|bit(E[i][1]),b=bit(E[j][0])|bit(E[j][1]);if((u[i]&b)!==b||(u[j]&a)!==a)continue;
   pairScreen++;let B=flip(flip(A,E[i]),E[j]);if(jointlyClean(B,a|b)){check(clean(B));pairs.push(checkAppend(B,[E[i],E[j]]))}
 }
 return {clauses:C[0].length,nodes:F.nodes,otherNodes:R.nodes,pairScreen,single,pairs,blockChecks:w.reduce((a,b)=>a+b,0)}
}
if(typeof module!=='undefined')module.exports={decode,encode,coreTests,model,fast,solve,erase,append,pc,clean};
