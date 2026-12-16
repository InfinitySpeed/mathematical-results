console.log(JSON.stringify((()=>{
function canon(a){let d=new Map;return a.map(x=>{if(!d.has(x))d.set(x,d.size);return d.get(x)}).join("");}
const axes=[1,2,4];
function all3(q){const a=[];for(let i=0;i<q;i++)for(let j=0;j<q;j++)for(let k=0;k<q;k++)a.push([i,j,k]);return a}
function skel(P){
 let V=Array.from({length:8},(_,i)=>i).filter(i=>!P.includes(i));
 let D=Array.from({length:8},(_,i)=>V.includes(i)?axes.map(x=>x^i).filter(j=>V.includes(j)):[]);
 const nb=P.map(p=>axes.map(x=>p^x));
 return {V,D,nb};}
function feasibleMulti(q,P,states,parent=null,witness=false){
 const {V,D,nb}=skel(P), C=Array(8).fill(-1), T=all3(q);let used=0;
 let Q=D.map((a,v)=>[...new Set(a.flatMap(x=>[x,...D[x]]).filter(x=>x!==v))]);
 let usedAt=Array(8).fill(0);
 function ext(i){
  if(i>=P.length)return true;
  if(i===0&&parent)return ext(i+1);
  const a=nb[i].map(v=>C[v]);
  for(let b of T){
   if(!states[i].has(canon(b.concat(a))))continue;
   if(nb[i].some((v,j)=>usedAt[v]>>b[j]&1))continue;
   nb[i].forEach((v,j)=>usedAt[v]^=1<<b[j]);
   if(ext(i+1))return true;
   nb[i].forEach((v,j)=>usedAt[v]^=1<<b[j]);
  }
  return false;
 }
 function fill(k){
  if(k===V.length){
   usedAt.fill(0);for(let v of V){usedAt[v]=1<<C[v];for(let j of D[v])usedAt[v]|=1<<C[j];}
   if(parent){let b=parent.slice(3);
    if(nb[0].some((v,j)=>usedAt[v]>>b[j]&1))return false;
    nb[0].forEach((v,j)=>usedAt[v]|=1<<b[j]);
   }
   return ext(0);
  }
  let v=V[k];if(C[v]>=0)return fill(k+1);
  for(let c=0;c<q;c++)if(Q[v].every(u=>C[u]!==c)){C[v]=c;if(fill(k+1))return true;C[v]=-1;}
  return false;
 }
 if(parent){for(let j=0;j<3;j++)C[nb[0][j]]=parent[j];for(let v of V)if(C[v]>=0&&Q[v].some(j=>C[j]===C[v]))return false;}
 return fill(0);
}

function compose(q){
 const T=all3(q), all=new Set;for(let a of T)for(let b of T)if(a.every((x,i)=>x!==b[i]))all.add(canon(a.concat(b)));
 const L=[...all].sort(),id=new Map(L.map((x,i)=>[x,i])),idx=s=>id.get(s),bit=i=>1n<<BigInt(i);
 const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 function im(a,p){return p.map(i=>a[i]);}
 function relation(P,s,pi){
  const par=[...s].map(Number), {V,D,nb}=skel(P), C=Array(8).fill(-1);let c=0n;
  let Q=D.map((a,v)=>[...new Set(a.flatMap(x=>[x,...D[x]]).filter(x=>x!==v))]);
  let usedAt=Array(8).fill(0);
  function fill(k){
   if(k===V.length){
    usedAt.fill(0);for(let v of V){usedAt[v]=1<<C[v];for(let j of D[v])usedAt[v]|=1<<C[j];}
    let b=par.slice(3);
    if(nb[0].some((v,j)=>usedAt[v]>>b[j]&1))return;
    if(P.length===1){ c=1n;return;}
    nb[0].forEach((v,j)=>usedAt[v]|=1<<b[j]);
    const a=nb[1].map(v=>C[v]);
    for(let b of T){if(nb[1].some((v,j)=>usedAt[v]>>b[j]&1))continue;
    let child=canon(im(b,pi).concat(im(a,pi))),ix=idx(child);if(ix===undefined)throw Error(child);c|=bit(ix);}
    return;
   }
   let v=V[k];if(C[v]>=0)return fill(k+1);
   for(let j=0;j<q;j++)if(Q[v].every(u=>C[u]!==j)){C[v]=j;fill(k+1);C[v]=-1;}
  }
  for(let j=0;j<3;j++)C[nb[0][j]]=par[j];
  for(let v of V)if(C[v]>=0&&Q[v].some(j=>C[j]===C[v]))return c;
  fill(0);return c;
 }
 const leaf=L.reduce((x,s,i)=>x|(relation([0],s,[0,1,2])?bit(i):0n),0n);
 const tabs=[[0,3],[0,7]].flatMap(P=>perm.map(pi=>L.map(s=>relation(P,s,pi))));
 const C=new Map([[leaf,[]]]), Q=[leaf];let rejects=0,min=999,witness=null;
 function accepts(u){for(let j=0;j<L.length;j++)if((leaf&bit(j))&& (u&bit(idx(canon(L[j].slice(3).concat(L[j].slice(0,3)).split("").map(Number))))))return true;return false;}
 for(let i=0;i<Q.length;i++){
  const m=Q[i],word=C.get(m);if(!accepts(m)){rejects++;if(!witness)witness=word;}
  min=Math.min(min,m.toString(2).replaceAll("0","").length);
  for(let k=0;k<tabs.length;k++){let x=tabs[k].reduce((z,row,i)=>row&m?z|bit(i):z,0n);
   if(!C.has(x)){C.set(x,word.concat(k));Q.push(x);}
  }
 }
 return {q,L,menus:Q.map(x=>L.filter((_,i)=>x&bit(i))),words:Q.map(x=>C.get(x))};
}


const X=compose(5),L=X.L,pm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function permute(S,p){return new Set([...S].map(x=>{let a=[...x].map(Number);return canon(p.map(i=>a[i]).concat(p.map(i=>a[i+3])))}));}
function insert(Q,S,src){if(Q.some(a=>[...a.S].every(s=>S.has(s))))return false;for(let i=Q.length;i-->0;)if([...S].every(s=>Q[i].S.has(s)))Q.splice(i,1);Q.push({S,src});return true;}
let Q=[], stats=[];
for(let i=0;i<X.menus.length;i++)insert(Q,new Set(X.menus[i]),{word:X.words[i]});
for(let step=0;step<5;step++){
 let prev=Q.slice(),n=prev.length,nt=0,add=0,short=99,bad=null;
 for(let P of [[0,3],[0,7],[0,3,5],[0,3,5,6]])for(let z=0;z<n**(P.length-1);z++){
  let A=[null],ids=[],w=z;for(let j=1;j<P.length;j++){let i=w%n;w=Math.floor(w/n);A.push(prev[i].S);ids.push(i);}
  const S=new Set(L.filter(s=>feasibleMulti(5,P,A,[...s].map(Number))));
  nt++;short=Math.min(short,S.size);let a={P,c:ids.map(i=>prev[i].src)};if(!S.size){bad=a;break;}
  for(let i=0;i<pm.length;i++)if(insert(Q,permute(S,pm[i]),a)){add++;if(Q.length>30)break;}
  if(Q.length>30)break;
 }
 let totals=Q.map(z=>z.S.size).sort((a,b)=>a-b);stats.push({n,nt,add,short,totals,bad});
 if(bad||!add||Q.length>30)break;
}
let root=0,badRoot=null;
if(Q.length<=30)for(let P of [[0],[0,3],[0,7],[0,3,5],[0,3,5,6]])for(let j=0;j<Q.length**P.length;j++){let w=j,A=[],I=[];for(let k=0;k<P.length;k++){let i=w%Q.length;w=Math.floor(w/Q.length);A.push(Q[i].S);I.push(i);}root++;
 if(!feasibleMulti(5,P,A,null)){badRoot={P,I,src:I.map(i=>Q[i].src)};break;}}
return {stats,root,badRoot,menus:Q.map(z=>[...z.S].sort()),src:Q.map(z=>z.src)};})()));
