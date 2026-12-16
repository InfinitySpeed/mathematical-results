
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

function independentConnector(){
 const K=7,w=6,U=symbols(K), A=U;
 function calcBase(n){
  let P=new Map(),cnt=0;const B=symbols(15);
  function r(W){if(W.length===n-1){cnt++;if(n===6&&W.some((x,i)=>x[0].some(d=>(d+i+1)%2!==1)))throw Error("phase n6");
    const q=[0,1].map(k=>[...new Set(W.flatMap((x,i)=>x[k].flatMap(d=>[i+1+d,n-i-1+d])).filter(d=>d<=7))].sort((a,b)=>a-b));
    if(n===6&&[1,3,5].some(d=>!q[0].includes(d)))throw Error("missing M distance");P.set(JSON.stringify(q),q);return;}
   for(let x of B)if(W.every((y,i)=>fits(15,x,y,W.length-i)&&fits(15,x,y,n-W.length+i)))r(W.concat([x]));}
  r([]);return {p:[...P.values()],cnt};
 }
 const bases=[3,5,6].map(calcBase),E=[[1,3,5],[]], P=bases.map(x=>x.p).concat([[E]]);
 const t=Array.from({length:7},(_,i)=>A.map(x=>A.map(y=>fits(7,x,y,i))));
 let wv=[],idx=new Map;
 function path(V){if(V.length===w){idx.set(V.join(),wv.length);wv.push(V);return;}for(let j=0;j<A.length;j++)if(V.every((x,i)=>t[V.length-i][x][j]))path(V.concat(j));}
 path([]);
 const rev=wv.map(()=>[]);
 wv.forEach((v,i)=>{for(let j=0;j<A.length;j++)if(v.every((x,k)=>t[w-k][x][j]))rev[idx.get(v.slice(1).concat(j).join())].push(i);});
 let phase=wv.map(v=>v.reduce((p,x,i)=>A[x][2]<0?p:p|(1<<((i+1+A[x][2])%2)),0));
 const start=X=>wv.flatMap((v,i)=>v.every((j,k)=>fits(7,X,A[j],k+1))?[i]:[]);
 const finish=Y=>wv.flatMap((v,i)=>v.every((j,k)=>fits(7,A[j],Y,w-k))?[i]:[]);
 let shortOdd=0,longOdd=0;
 for(let a=0;a<2;a++)for(let b=a;b<P.length;b++)for(let X of P[a])for(let Y of P[b]){
   let source=start(X),walk=finish(Y),seen=new Set(walk);
   for(let j=0;j<walk.length;j++)for(let i of rev[walk[j]])if(!seen.has(i)){seen.add(i);walk.push(i);}
   if(source.some(x=>seen.has(x)))throw Error("long odd-ended connector survives");
   longOdd++;
   let has=(L)=>{if(!fits(7,X,Y,L))return false;
     const search=V=>{let i=V.length+1;if(i>=L)return true;for(let j=0;j<A.length;j++)if(fits(7,X,A[j],i)&&fits(7,Y,A[j],L-i)&&V.every((x,k)=>t[V.length-k][x][j])&&search(V.concat(j)))return true;return false;};
     return search([]);};
   for(let L=0;L<=w;L++){shortOdd++;if(has(L))throw Error("short odd-ended connector survives");}
 }
 // Reach backwards from the right. r marks the parity of the number of
 // shifts to the final window, and b marks failure of the right-hand phase.
 let done=new Set(),walk=[];
 for(let i of finish(E)){let s=4*i+(phase[i]===1?0:2);if(!done.has(s)){done.add(s);walk.push(s);}}
 for(let j=0;j<walk.length;j++)for(let i of rev[walk[j]>>2]){
   let r=(walk[j]&1)^1,s=4*i+r+((walk[j]&2)||phase[i]!==1<<r?2:0);
   if(!done.has(s)){done.add(s);walk.push(s);}
 }
 let good=0;
 for(let i of start(E)){if(done.has(4*i)||done.has(4*i+2)||done.has(4*i+3))throw Error("odd length or phase failure");good+=done.has(4*i+1);}
 let shortEven=0;
 const small=(L,V)=>{let i=1+V.length;if(i>=L){shortEven++;if(V.some((x,k)=>A[x][2]>=0&&(A[x][2]+k+1)%2!==1))throw Error("short phase");return;}
 for(let j=0;j<A.length;j++)if(fits(7,E,A[j],i)&&fits(7,E,A[j],L-i)&&V.every((x,k)=>t[V.length-k][x][j]))small(L,V.concat(j));};
 for(let L of [2,4,6])small(L,[]);
 return {b: bases.map(x=>[x.cnt,x.p.length]),alphabet:A.length,states:wv.length,good,longOdd,shortOdd,shortEven};
}
console.log(JSON.stringify(independentConnector()));
