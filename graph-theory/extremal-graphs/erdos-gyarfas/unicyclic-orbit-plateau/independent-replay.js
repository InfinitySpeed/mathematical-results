
"use strict";
// Independent computation: recursion on depth sets, all unique symbols retained,
// fixed-length word generation, and SCCs rather than the in/out-degree core.
function symbols(K){
  const maxH=K+(4<<Math.floor(Math.log2(K+1)))-1, D=[new Set([0])];
  for(let h=1;h<=maxH;h++){
    let w=new Set;
    for(let i=h-1;i>=0;i-=4)w.add(i);
    if(h&1)for(let x of D[(h-1)>>1])w.add(2*x+1);
    else for(let x of D[(h>>1)-1])w.add(2*x+2);
    D.push(w);
  }
  let out=[[[0],[],0],[[],[0],-1]];
  for(let h=0;h<=maxH;h++){
    const m=[],d=[];
    for(let i=1;i<=K&&i<=h+1;i++){
      if((h+1-i)%2===0)m.push(i);
      if(D[h].has(i-1))d.push(i);
    }
    out.push([m,d,(h+1)%2]);
  }
  return [...new Map(out.map(a=>[JSON.stringify(a),a])).values()];
}
function fits(K,a,b,d){
  const p2=v=>v>0&&(v&(v-1))===0;
  for(let j=0;j<2;j++)for(let x of a[j])for(let y of b[j]){
    let z=x+y+d;
    if(z<=K&&p2(z+j+1))return false;
  }
  return true;
}
function phase(){
 const K=7,w=6,A=symbols(K),n=A.length;
 const C=Array.from({length:w+1},(_,d)=>A.map(a=>A.map(b=>fits(K,a,b,d))));
 let words=[],ids=new Map;
 function gen(wd){
  if(wd.length===w){ids.set(wd.join(","),words.length);words.push(wd);return;}
  for(let j=0;j<n;j++)if(wd.every((k,i)=>C[wd.length-i][k][j]))gen(wd.concat(j));
 }
 gen([]);
 const out=words.map(wd=>Array.from({length:n},(_,j)=>j)
   .filter(j=>wd.every((k,i)=>C[w-i][k][j])).map(j=>ids.get(wd.slice(1).concat(j).join(","))));
 const rev=words.map(()=>[]);
 for(let i=0;i<out.length;i++)for(let j of out[i])rev[j].push(i);
 let vis=new Uint8Array(words.length),order=[];
 for(let i=0;i<vis.length;i++)if(!vis[i]){
   vis[i]=1;const l=[[i,0]];
   for(;l.length;){const k=l.at(-1),v=out[k[0]][k[1]++];
     if(v===undefined){order.push(k[0]);l.pop();}
     else if(!vis[v]){vis[v]=1;l.push([v,0]);}}
 }
 vis.fill(0);let periodic=0,components=0;
 for(let i of order.reverse())if(!vis[i]){
   let q=[i];vis[i]=1;
   for(let j of q)for(let k of rev[j])if(!vis[k]){vis[k]=1;q.push(k);}
   if(q.length===1&&!out[i].includes(i))continue;
   components++;periodic+=q.length;
   for(let j of q){const Q=new Set(words[j].flatMap((t,k)=>A[t][2]<0?[]:[(k+A[t][2])%2]));
     if(Q.size!==1)throw Error("phase violation");}
 }
 return {alphabet:n,words:words.length,edges:out.reduce((s,t)=>s+t.length,0),periodic,components};
}
function bases(){
 let R=[];
 for(let n of [3,5,6,7]){
  let A=symbols(15);
  const F=Array.from({length:n},(_,i)=>A.map(a=>A.map(b=>fits(15,a,b,i)&&fits(15,a,b,n-i))));
  let nodes=0;
  function go(wd){nodes++;if(wd.length===n)return true;for(let i=0;i<A.length;i++){
    let ok=true;for(let j=0;j<wd.length;j++)ok&&=F[wd.length-j][wd[j]][i];
    if(ok&&go(wd.concat(i)))return true;
  }return false;}
  if(go([]))throw Error("short cycle survived");
  R.push([n,A.length,nodes]);
 }
 return R;
}
console.log(JSON.stringify({reference:phase(),bases:bases()}));