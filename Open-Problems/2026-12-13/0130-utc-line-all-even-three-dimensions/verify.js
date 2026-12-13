'use strict';
const ck=x=>{if(!x)throw Error("check failed")};
const P=[[0,-1],[3,-1],[-4,0],[0,0],[6,0],[-1,1],[2,1],[0,2]];
const lift=(K,P0=P)=>K.flatMap(k=>P0.map(([x,y])=>[k*x,k*y,k]));
const sub=(A,B)=>A.map((x,i)=>x-B[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function direction(v){const g=v.reduce((g,x)=>gcd(g,Math.abs(x)),0);if(!g)return null;let a=v.map(x=>x/g);if(a.find(x=>x!==0)<0)a=a.map(x=>-x);return a}
function rank3(S){if(S.length<4)return false;let d=S.slice(1).map(a=>sub(a,S[0]));for(let x of d)for(let y of d){let z=cross(x,y);if(z.some(t=>t!==0)&&d.some(t=>dot(t,z)!==0))return true}return false}
function dirset(S){let m=new Map;for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){let d=direction(sub(S[i],S[j]));ck(d);m.set(d.join(','),d)}return m}
function literal(S){let out=[];for(let d of dirset(S).values()){
 const lines=new Set(S.map(x=>cross(x,d).join(',')));
 if(lines.size%2)out.push(d.join(','));
}return out}
function constraints(S){
 const E=[],D=dirset(S);for(let d of D.values()){
 let F=new Map;for(let i=0;i<S.length;i++){
  let key=cross(S[i],d).join(',');if(!F.has(key))F.set(key,[]);F.get(key).push(i);
 }
 let groups=[...F.values()].filter(x=>x.length>=2);
 E.push({d,groups,scope:groups.flat()});
 }return E
}
function exactSubsets(S,cap=800000,custom=null){
 const C=(custom||constraints(S)).sort((a,b)=>a.scope.length-b.scope.length),n=S.length,score=Array(n).fill(0);
 for(const c of C)for(const i of c.scope)score[i]+=1/c.scope.length;
 const order=Array.from({length:n},(_,i)=>i).sort((i,j)=>score[j]-score[i]||i-j),F=new Int8Array(n).fill(-1);
 let nodes=0,prop=0,out=[];
 function lineCan(L){
   let m=0,f=0;for(let i of L){if(F[i]===1)m++;else if(F[i]<0)f++;}
   let poss=0;for(let x=m;x<=m+f;x++)poss|=1<<(x>0&&x%2===0?1:0);
   return [poss,m,f]
 }
 function push(i,v,trail){if(F[i]>=0)return F[i]===v;F[i]=v;trail.push(i);prop++;return true}
 function stable(trail){
   for(;;){
    let n0=trail.length,one=0,free=0,last=-1;
    for(let i=0;i<n;i++){if(F[i]===1)one++;if(F[i]<0){free++;last=i}}
    if(!free&&one%2)return false;
    if(free===1&&!push(last,one%2,trail))return false;
    for(let c of C){
      let flexible=0,parity=0,j=-1,info;
      for(let i=0;i<c.groups.length;i++){
        let v=lineCan(c.groups[i]);
        if(v[0]===3){flexible++;if(flexible===2)break;j=i;info=v}
        else if(v[0]===2)parity^=1;
      }
      if(flexible===0){if(parity)return false}
      else if(flexible===1){
        let [,m,f]=info;
        let low=0,high=0;
        for(let t=m;t<m+f;t++){
          if(+(t>0&&t%2===0)===parity)low=1;
          if(+((t+1)>0&&(t+1)%2===0)===parity)high=1;
        }
        if(!low&&!high)return false;
        if(!low||!high)for(let i of c.groups[j])if(F[i]<0)push(i,high,trail)
      }
    }
    if(trail.length===n0)return true;
   }
 }
 function undo(T){for(let i of T)F[i]=-1}
 function dfs(){
   if(++nodes>cap)throw Error("node cap");
   let T=[];
   if(stable(T)){
     let i=order.find(i=>F[i]<0);
     if(i===undefined){let S0=[];for(let j=0;j<n;j++)if(F[j]===1)S0.push(j);out.push(S0)}
     else{F[i]=0;dfs();F[i]=1;dfs();F[i]=-1}
   }
   undo(T)
 }
 dfs();
 for(let v of out){ck(v.length%2===0);if(!custom)ck(literal(v.map(i=>S[i])).length===0)}
 return {nodes,prop,directions:C.length,solutions:out,spanning:custom?[]:out.filter(v=>rank3(v.map(i=>S[i])))}
}


function si(x){ck(Number.isSafeInteger(x));return x}
function trim(v){while(v.length&&v[v.length-1]===0)v.pop();return v}
function pcnt(v){return v.reduce((g,x)=>gcd(g,Math.abs(x)),0)}
function norm(v){v=trim(v);if(!v.length)return [];let g=pcnt(v)*Math.sign(v.at(-1));return v.map(x=>x/g)}
function add(a,b,k=1){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>si((a[i]||0)+si(k*(b[i]||0)))))}
function mul(a,b){
 if(!a.length||!b.length)return [];
 let v=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]=si(v[i+j]+si(a[i]*b[j]));
 return trim(v)
}
function rem(a,b){
 a=norm(a.slice());b=norm(b.slice());
 while(a.length>=b.length&&a.length){
  let d=a.length-b.length,L=a.at(-1),K=b.at(-1), G=gcd(Math.abs(L),Math.abs(K));
  a=norm(add(a.map(x=>si(x*(K/G))),[...Array(d).fill(0),...b],-L/G));
  ck(a.every(Number.isSafeInteger));
 }
 return a
}
function pgcd(a,b){a=norm(a.slice());b=norm(b.slice());while(b.length)[a,b]=[b,rem(a,b)];return a}


function quot(a,b){
 a=a.slice();const q=Array(a.length-b.length+1).fill(0);ck(q.length>0);
 while(a.length>=b.length){let k=a.length-b.length,c=a.at(-1)/b.at(-1);ck(Number.isInteger(c));q[k]=c;a=add(a,[...Array(k).fill(0),...b],-c)}
 ck(!a.length);return norm(q)
}
function rsturm(a){
 // Exact integer signed pseudo-remainder; each step scales the numerator by a positive integer.
 let m=a.slice(),n=a.slice(1).map((x,i)=>si(x*(i+1))), seq=[m,n];
 while(n.length){
   let r=m.slice();
   while(r.length>=n.length){
     let k=r.length-n.length,L=r.at(-1),B=n.at(-1),g=gcd(Math.abs(L),Math.abs(B));
     r=add(r.map(x=>si(x*(Math.abs(B)/g))),[...Array(k).fill(0),...n],-L*Math.sign(B)/g);
     let d=pcnt(r);if(d)r=r.map(x=>x/d);
     ck(r.every(Number.isSafeInteger));
   }
   if(!r.length)break;
   r=r.map(x=>-x);seq.push(r);m=n;n=r;
 }
 function variations(P){P=P.filter(x=>x);return P.slice(1).filter((x,i)=>Math.sign(x)!==Math.sign(P[i])).length}
 return variations(seq.map(x=>x.reduce((a,b)=>si(a+b),0)))-variations(seq.map(x=>x.at(-1)))
}
function splitBlocks(polys){
 let B=[];
 for(let p of polys){
  p=quot(p,pgcd(p,p.slice(1).map((x,i)=>si(x*(i+1)))));
  let next=[];
  for(let b of B){
    let f=pgcd(p,b);
    if(f.length>1){
      let q=quot(b,f);next.push(f);if(q.length>1)next.push(q);p=quot(p,f)
    }else next.push(b)
  }
  if(p.length>1)next.push(p);
  B=next
 }
 for(let i=0;i<B.length;i++)for(let j=0;j<i;j++)ck(pgcd(B[i],B[j]).length===1);
 return B
}
function getSectors(){
 const K=[[0,0,-1],[-1],[1],[0,1],[0,0,1]],Q=K.flatMap(k=>P.map(([x,y])=>[k.map(u=>u*x),k.map(u=>u*y),k])),eds=[];
 for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)eds.push({i,j,F:Q[i].map((x,c)=>add(x,Q[j][c],-1))});
 const by=new Map,permanent=[];
 for(let i=0;i<eds.length;i++)for(let j=0;j<i;j++){
  let a=eds[i].F,b=eds[j].F;
  if(Boolean(a[2].length)!==Boolean(b[2].length))continue;
  if(!a[2].length){
    let G=add(mul(a[0],b[1]),mul(a[1],b[0]),-1);
    if(!G.length)permanent.push([i,j]);
    else ck(rsturm(norm(G))===0);
    continue;
  }
  let x=add(mul(a[0],b[2]),mul(a[2],b[0]),-1),y=add(mul(a[1],b[2]),mul(a[2],b[1]),-1);
  if(!x.length&&!y.length){permanent.push([i,j]);continue}
  let p=pgcd(x,y);if(p.length<=1)continue;
  while(p.length&&!p[0])p.shift();
  for(let t of [-1,1])while(p.length>1&&p.reduceRight((s,x)=>si(s*t+x),0)===0)p=quot(p,[-t,1]);
  if(p.length>1){let k=p.join(',');if(!by.has(k))by.set(k,{p,edges:[]});by.get(k).edges.push([i,j])}
 }
 const B=splitBlocks([...by.values()].map(x=>x.p)),live=B.map(p=>({p,n:rsturm(p)})).filter(x=>x.n>0);
 for(const v of live){
    v.edges=[];
    for(const {p,edges} of by.values())if(rem(p,v.p).length===0)v.edges.push(...edges);
 }
 return {eds,permanent,live,counts:[by.size,B.length,live.length,live.reduce((a,b)=>a+b.n,0)]}
}
function groupConstraints(eds,pairs){
 const L=Array.from(eds,(_,i)=>i);
 function root(P,i){while(i!==P[i]){P[i]=P[P[i]];i=P[i]}return i}
 for(let [i,j] of pairs){let a=root(L,i),b=root(L,j);L[b]=a}
 const G=new Map;
 for(let i=0;i<eds.length;i++){
   let r=root(L,i);if(!G.has(r))G.set(r,[]);G.get(r).push(eds[i]);
 }
 const C=[];
 for(const E of G.values()){
   let D=Array.from({length:40},(_,i)=>i);
   for(let {i,j} of E)D[root(D,j)]=root(D,i);
   let M=new Map;
   for(let i=0;i<40;i++){let a=root(D,i);if(!M.has(a))M.set(a,[]);M.get(a).push(i)}
   let groups=[...M.values()].filter(x=>x.length>=2);
   C.push({groups,scope:groups.flat()})
 }return C
}


function sectorAudit(){
 const g=getSectors(),S=Array(40).fill(0),cases=[{p:null,edges:[]},...g.live];
 return {counts:g.counts,permanent:g.permanent.length,rows:cases.map(({p,edges})=>{
   const C=groupConstraints(g.eds,g.permanent.concat(edges));
   const R=exactSubsets(S,5e5,C), crosslayer=R.solutions.filter(s=>new Set(s.map(i=>i>>3)).size>1);
   return {p,edges:edges.length,directions:R.directions,nodes:R.nodes,sol:R.solutions.map(x=>x.length),crosslayer};
 })};
}

function independent(C,n){
 const score=Array(n).fill(0);for(const c of C)for(const i of c.scope)score[i]+=1/c.scope.length;
 const order=Array.from({length:n},(_,i)=>i).sort((a,b)=>score[b]-score[a]||b-a);
 const by=Array.from({length:n},()=>[]),A=new Int8Array(n).fill(-1),out=[];let nodes=0;
 function feasible(groups){let parity=0;for(const L of groups){
 let m=0,f=0;for(const i of L){m+=A[i]===1;f+=A[i]===-1;}
 if(f>0&&m+f>=2)return true;
 if(!f&&m>=2&&m%2===0)parity^=1;
 }return parity===0;}
 for(let c of C)for(let i of c.scope)by[i].push(c.groups);
 function dfs(t,par){nodes++;if(t===n){if(!par)out.push(Array.from({length:n},(_,i)=>i).filter(i=>A[i]===1));return;}
 const i=order[t];for(let c=0;c<=1;c++){A[i]=c;if((t<n-1||!(par^c))&&by[i].every(feasible))dfs(t+1,par^c);}A[i]=-1;
 }
 dfs(0,0);return {out,nodes};
}
function independentlyCheck(){
 const g=getSectors(),cases=[{p:null,edges:[]},...g.live],rows=cases.map(({p,edges})=>{
 const C=groupConstraints(g.eds,g.permanent.concat(edges));
 const R=independent(C,40),crosslayer=R.out.filter(v=>new Set(v.map(i=>i>>3)).size>1);
 ck(R.out.filter(v=>v.length===8).length===5);
 ck(crosslayer.every(v=>v.length===40));
 return {p,nodes:R.nodes,sol:R.out.map(x=>x.length).sort((a,b)=>a-b)};
 });return rows;
}

function boxes(){const out=[];for(const M of [[2,2,2],[2,2,3],[2,2,4],[2,2,5],[2,3,3],[2,3,4],[3,3,3]]){const S=[];for(let i=0;i<M[0];i++)for(let j=0;j<M[1];j++)for(let k=0;k<M[2];k++)S.push([i,j,k]);try{const R=exactSubsets(S,8e5);out.push({M,nodes:R.nodes,sol:R.solutions.map(v=>v.length),spanning:R.spanning.map(v=>v.length)});}catch(e){if(e.message!=="node cap")throw e;out.push({M,cap:8e5});}}return out;}


function rationalAudit(){
 const g=getSectors(),canon=C=>C.map(c=>c.groups.map(v=>v.join(',')).sort().join(';')).sort().join('|');
 const by=new Map(g.live.map(x=>[x.p.join(','),canon(groupConstraints(g.eds,g.permanent.concat(x.edges)))]));
 const generic=canon(groupConstraints(g.eds,g.permanent));let visits=0,zeros=0,good=0;
 for(let a=2;a<=23;a++)for(let b=1;b<a;b++)if(gcd(a,b)===1){
 const S=lift([-a*a,-b*b,b*b,a*b,a*a]),hit=g.live.filter(x=>!x.p.reduce((sum,c,i)=>sum+c*a**i*b**(x.p.length-1-i),0));
 ck(hit.length<=1);const E=constraints(S);
 ck(canon(E)===(hit.length?by.get(hit[0].p.join(',')):generic));
 const R=exactSubsets(S,30000,E),bad=literal(S),valid=R.solutions.filter(v=>v.length===40);
 ck(R.solutions.filter(v=>v.length===8).length===5 && R.solutions.length===6+valid.length && valid.length===+(bad.length===0));
 visits++;zeros+=!!hit.length;good+=!!valid.length;
 }
 return {visits,zeros,good};
}
function alternate(){const out=[];for(const r of [2,3,4]){let p=r,q=r-1;for(const M of [[-p*p,-q*q,p*q,p*p],[-p*p,-q*q,p*q,p*p,p*q+1],[-p*p,-p*q,-q*q,p*q,p*p],[-p*p,-p*q,-q*q,q*q,p*q,p*p]]){const S=lift(M);try{const R=exactSubsets(S,8000);out.push({M,nodes:R.nodes,spanning:R.spanning.map(v=>v.length),small:R.spanning.filter(v=>v.length<40)});}catch(e){if(e.message!=="node cap")throw e;out.push({M,cap:8000});}}}return out;}
function run(){
 const s=sectorAudit(),i=independentlyCheck();
 ck(JSON.stringify(s.counts)===JSON.stringify([313,254,51,51]));
 ck(s.rows.every((r,j)=>JSON.stringify(r.sol.slice().sort((a,b)=>a-b))===JSON.stringify(i[j].sol)));
 ck(s.rows.filter(r=>r.crosslayer.length===1).length===42);
 ck(s.rows.every(r=>r.crosslayer.every(x=>x.length===40)));
 ck(rank3(lift([-16,-9,9,12,16])));
 const rational=rationalAudit(),integerBoxes=boxes(),alternatives=alternate();
 ck(rational.visits===171 && integerBoxes.every(r=>r.sol?.length===1&&r.sol[0]===0));
 return {symbolic:s,independent:i,rational,integerBoxes,alternatives};
}
if(typeof process!=="undefined" && process.argv[1]?.endsWith("verify.js"))console.log(JSON.stringify(run(),null,2));
