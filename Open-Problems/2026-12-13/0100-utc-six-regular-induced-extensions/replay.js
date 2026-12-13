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

function iso(A,B){
 let n=A.length,x=A.map(pc),y=B.map(pc);
 function hist(c){return c.slice().sort((a,b)=>a-b).join(',')}
 for(let t=0;t<n;t++){
  if(hist(x)!==hist(y))return null;
  let M=new Map;
  function rec(A,C){return C.map((v,i)=>{let z=[];for(let b=A[i];b;b&=b-1)z.push(C[id(b)]);let K=v+":"+hist(z);if(!M.has(K))M.set(K,M.size);return M.get(K)})}
  let X=rec(A,x),Y=rec(B,y);
  if(M.size===new Set(x).size){x=X;y=Y;break}x=X;y=Y;
 }
 if(hist(x)!==hist(y))return null;
 let map=new Int8Array(n).fill(-1),used=0,p=Array.from(x,(_,i)=>i).sort((i,j)=>x.filter(v=>v===x[i]).length-x.filter(v=>v===x[j]).length);
 function dfs(d){if(d===n)return true;let i=p[d];outer:for(let j=0;j<n;j++)if(x[i]===y[j]&&!(used>>j&1)){
   for(let e=0;e<d;e++){let v=p[e];if((A[i]>>v&1)!==(B[j]>>map[v]&1))continue outer}
   map[i]=j;used|=1<<j;if(dfs(d+1))return true;map[i]=-1;used^=1<<j
 }return false}
 return dfs(0)?Array.from(map):null
}
function complements(D){
 const A=D.map(decode);let out=[];
 for(let i=0;i<8;i++){
    const a=A[i],M=bit(a.length)-1,C=a.map((x,j)=>M^x^bit(j));
    let q=null;for(let j=8;j<16&&!q;j++){let p=iso(C,A[j]);if(p)q={i,j,p}}
    check(q&&new Set(q.p).size===27);
    for(let a=0;a<27;a++)for(let b=0;b<27;b++)check((C[a]>>b&1)===(A[q.j][q.p[a]]>>q.p[b]&1));
    out.push(q)
 }
 check(new Set(out.map(x=>x.j)).size===8);return out
}
function reattach(A,searchCap=5000){
 let out=[];const ds=A.map(pc);
 for(let a of [ds.indexOf(Math.min(...ds)),ds.indexOf(Math.max(...ds))]){
   const B=erase(A,a),E=solve(B,model(B),true,searchCap);let R=[],checks=0;
   for(let i of E.out){
     const D=append(B,i),z=fast(D,model(D));
     check(clean(D));checks+=z.nodes;
     if(z.answer!==null){const F=append(D,z.answer);check(clean(F));R.push(encode(F))}
   }
   out.push({a,nodes:E.nodes,neighbors:E.out.slice().sort((a,b)=>a-b),checks,witnesses:R})
 }
 return out
}

function finiteControls(){
 let state=2354132, tests=0, neighborhoods=0, cleanCertificates=0;function next(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
 for(let n=5;n<=10;n++)for(let t=0;t<9;t++){
   let A=Array(n).fill(0);
   for(let j=1;j<n;j++)for(let i=0;i<j;i++)if((next()>>>26)<4+t*7){A[i]|=bit(j);A[j]|=bit(i)}
   let C=model(A),R=independentModel(A),l=[];
   check(C[0].length===R.size);
   for(let i=0;i<C[0].length;i++)check(R.get(C[0][i]|C[1][i])===C[1][i]);
   for(let o=0;o<bit(n);o++){
      neighborhoods++;
      let G=append(A,o),bad=false;
      subsets(n,5,m=>{if(regular(G,m|bit(n))){bad=true;return true}});
      if(!bad)l.push(o);
   }
   const f=solve(A,C,true,10000).out.sort((a,b)=>a-b);
   check(f.join(',')===l.join(','));
   if(clean(A)&&f.length){check(clean(append(A,f[0])));cleanCertificates++}
   tests++;
 }
 return {tests,neighborhoods,cleanCertificates}
}

function editOrbit(D,C,maps){
 const A=D.map(decode);
 for(let i=0;i<16;i++)for(let j=0;j<i;j++)check(!iso(A[i],A[j]));
 const pi=Array(16);
 for(let r of maps){pi[r.i]=r.j;pi[r.j]=r.i}
 const G=Array.from({length:16},()=>new Set),edges=[];
 for(let i=0;i<8;i++){
  const d=A[i].map(pc),l=Math.min(...d),h=Math.max(...d),extremes=[d.indexOf(l),d.indexOf(h)];
  check(d.filter(t=>t===l).length===1&&d.filter(t=>t===h).length===1);
  check(C[i].single.length===1&&extremes.every(t=>C[i].single[0].eds[0].includes(t)));
  for(let x of C[i].pairs)check(extremes.some(t=>x.eds.every(e=>e.includes(t))));
  const infos=[];
  for(let x of [...C[i].single,...C[i].pairs]){
   check(!x.witness);let B=A[i];for(let e of x.eds)B=flip(B,e);
   let found=null;
   for(let j=0;j<16&&!found;j++){let p=iso(B,A[j]);if(p)found={j,p}}
   check(found&&new Set(found.p).size===27);
   for(let a=0;a<27;a++)for(let b=0;b<27;b++)check((B[a]>>b&1)===(A[found.j][found.p[a]]>>found.p[b]&1));
   G[i].add(found.j);G[pi[i]].add(pi[found.j]);infos.push(found)
  }
  edges.push(infos)
 }
 for(let i=0;i<16;i++)for(let j of G[i])check(G[j].has(i));
 const seen=new Set([0]),q=[0];
 for(let i=0;i<q.length;i++)for(let j of G[q[i]])if(!seen.has(j)){seen.add(j);q.push(j)}
 check(q.length===16);
 return {edges,component:q}
}

if(typeof require!=='undefined'&&require.main===module){
 const fs=require("node:fs");
 const crypto=require("node:crypto");
 const original=fs.readFileSync(process.argv[2]||"seeds.g6");
 check(crypto.createHash("md5").update(original).digest("hex")==="a6e3e3f0c0338ab809d4663c9885de8a");
 const D=original.toString().trim().split(/\r?\n/);check(D.length===16);
 for(let line of D)check(encode(decode(line))===line);
 const maps=complements(D),controls=finiteControls();
 const core=D.slice(0,8).map(line=>coreTests(decode(line),true));
 const orbit=editOrbit(D,core,maps);
 if(process.argv.includes('--rewire'))for(let i of [0,2])console.error(JSON.stringify([i,reattach(decode(D[i]),1000)]));
 console.log(JSON.stringify({maps,controls,core,orbit},null,2));
}
