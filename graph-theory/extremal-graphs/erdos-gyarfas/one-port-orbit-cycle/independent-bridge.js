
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

function alternateHole(){
 const K=7,w=6,U=symbols(K);
 const A=U.filter((a,i)=>!U.some((b,j)=>i!==j && b[0].every(x=>a[0].includes(x)) && b[1].every(x=>a[1].includes(x)) && (b[0].length+b[1].length<a[0].length+a[1].length||j<i)));
 const F=Array.from({length:7},(_,i)=>A.map(a=>A.map(b=>fits(7,a,b,i))));
 const W=[],I=new Map();
 function init(q){if(q.length===w){I.set(q.join(),W.length);W.push(q);return;}for(let i=0;i<A.length;i++)if(q.every((x,j)=>F[q.length-j][x][i]))init(q.concat(i));}
 init([]);
 const M=W.map(W=>{let s=0;W.forEach((v,i)=>{if(A[v][2]>=0)s|=1<<((A[v][2]+i)%2);});return s;});
 const links=W.map(q=>A.flatMap((_,i)=>q.every((x,j)=>F[w-j][x][i])?[I.get(q.slice(1).concat(i).join())]:[]));
 let odd=0,even=0,bad=0,bridges=0;
 for(let v=0;v<W.length;v++){
  const t=W[v], visited=new Uint8Array(4*W.length);
  const a=[4*v+(M[v]===1||M[v]===2?0:2)];visited[a[0]]=1;
  for(let i=0;i<a.length;i++){let b=a[i];for(let z of links[b>>2]){
    let k=4*z+((b&1)^1)+((b&2)||(M[z]!==1&&M[z]!==2)?2:0);
    if(!visited[k]){visited[k]=1;a.push(k);}
  }}
  for(let u=0;u<W.length;u++){
   const h=W[u];let ok=true;
   // Position j in h has j−6, position k in t has k+1; the hole is 0.
   for(let j=1;j<w&&ok;j++)for(let k=0;k<j;k++)if(!F[w+1+k-j][h[j]][t[k]]){ok=false;break;}
   if(!ok)continue;bridges++;
   if(visited[4*u]||visited[4*u+2])odd++;
   if(visited[4*u+1]||visited[4*u+3]){
    even++;
    if(visited[4*u+3]||M[u]+M[v]!==3)bad++;
   }
  }
 }
 if(odd||bad)throw Error(JSON.stringify({odd,bad}));
 return {alphabet:A.length,states:W.length,bridges,odd,even,bad};
}

const q=alternateHole();if(q.bridges!==2430637||q.even!==2296577)throw Error(JSON.stringify(q));
console.log(JSON.stringify(q));
