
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


console.log(JSON.stringify((()=>{
const K=15,w=7,A=symbols(K);
const good=Array.from({length:8},(_,d)=>A.map(x=>A.map(y=>fits(K,x,y,d))));
const tiles=[ [[]] ];
for(let l=1;l<=8;l++)tiles[l]=tiles[l-1].flatMap(W=>A.flatMap((_,i)=>W.every((j,k)=>good[l-k-1][i][j])?[W.concat(i)]:[]));
function phase(W){let t=new Set;W.forEach((v,i)=>A[v][0].forEach(d=>t.add((d+i+1)%2)));return [...t].reduce((x,y)=>x|1<<y,0);}
const F=tiles[7].map(phase);
if(F.some(x=>x!==1&&x!==2))throw Error("mixed window");
if(tiles[8].some(W=>phase(W)!==1&&phase(W)!==2))throw Error("mixed overlap");
function profile(W){return [0,1].map(k=>[...new Set(W.flatMap((j,i)=>A[j][k].map(d=>i+1+d)).filter(d=>d<=K))].sort((a,b)=>a-b));}
const R=new Map;
for(let W of tiles[7]){let v=profile(W);v.push(phase(W));R.set(JSON.stringify(v),v);}
const rr=[...R.values()],duo=new Map();
const adj=rr.map(a=>rr.map(b=>fits(K,a,b,0)));
let triples={};
for(let i=0;i<rr.length;i++)for(let j=i;j<rr.length;j++)if(adj[i][j]){
 let a=rr[i],b=rr[j],x=[0,1].map(k=>[...new Set(a[k].concat(b[k]))].sort((i,j)=>i-j));x.push(a[2]|b[2]);duo.set(JSON.stringify(x),x);
 for(let k=j;k<rr.length;k++)if(adj[i][k]&&adj[j][k]){let key=[a[2],b[2],rr[k][2]].join('');triples[key]=(triples[key]??0)+1;}
}
if(Object.keys(triples).join()!=="222")throw Error("wrong triple phase");
const z=[...duo.values()];let out={};
for(let L=1;L<=7;L++){
 let P={};const adjacent=z.map(a=>z.map(b=>fits(K,a,b,L)));
 for(let W of tiles[L-1]){let p=phase(W);
  const a=z.flatMap((x,i)=>W.every((j,k)=>fits(K,x,A[j],k+1))?[i]:[]);
  const b=z.flatMap((x,i)=>W.every((j,k)=>fits(K,x,A[j],L-1-k))?[i]:[]);
  for(let i of a)for(let j of b)if(adjacent[i][j]){let k=[z[i][2],z[j][2],p].join('');P[k]=(P[k]??0)+1;}
 }
 if(Object.keys(P).some(x=>L%2||x!=="220"&&x!=="222"))throw Error("wrong connector");
 out[L]=P;
}
return {alphabet:A.length,windows:F.length,even:F.filter(x=>x===1).length,trans:tiles[8].length,ray:rr.length,pair:z.length,triples,out,links:tiles.slice(0,7).map(x=>x.length)};
})()));
