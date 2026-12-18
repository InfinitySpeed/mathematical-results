"use strict";
const inp=[[6,10,13,19,20],[15,17,18,20,24]];
function test(rows){
 const S=[],left=[],xy=k=>[Math.floor(k/5),k%5];for(let i=0;i<25;i++){const [x,y]=xy(i);(rows[x]>>y&1?S:left).push(i);}
 const set=new Set(S);
 function verify(E){
  const occ=new Set(S.concat(E.flat()));const all=[...E,...S.map(i=>[i])];
  for(let i=0;i<E.length;i++)for(let j=i+1;j<all.length;j++){
    let disjoint=true, every=true;
    for(let a of all[i])for(let b of all[j]){
      const [x,y]=xy(a),[u,v]=xy(b);
      if(x===u||y===v)disjoint=false;
      if(!occ.has(5*x+v)||!occ.has(5*u+y))every=false;
    }
    if(disjoint&&every)return false;
  }
  const corner=E.map(([a,b])=>{
    const [x,y]=xy(a),[u,v]=xy(b);return x===u||y===v?[]:[5*x+v,5*u+y];
  });
  const G=corner.map((p,i)=>{
    if(!p.length||!p.every(x=>occ.has(x)))return [];
    if(p.every(x=>set.has(x)))return null;
    return E.flatMap((e,j)=>j!==i&&corner[j].length&&e.some(x=>p.includes(x))?[j]:[]);
  });
  if(G.includes(null))return false;
  const R=G.map(row=>new Set(row));
  for(let k=0;k<E.length;k++)for(let i=0;i<E.length;i++)if(R[i].has(k))for(let j of R[k])R[i].add(j);
  for(let i=0;i<E.length;i++){
    const s=[...R[i]].filter(j=>R[j].has(i));
    if(s.length){if(s.length!==2)return false;const j=s.find(j=>j!==i);
    if(!G[i].includes(j)||!G[j].includes(i)||!E[j].every(v=>corner[i].includes(v)))return false;}
  }return true;
 }
 function count(k){let considered=0,passed=0;
  function choose(start,U){if(U.length===2*k){match(U,[]);return;}for(let z=start;z<=left.length-(2*k-U.length);z++)choose(z+1,[...U,left[z]]);}
  function match(U,E){if(!U.length){considered++;passed+=verify(E);return;}for(let i=1;i<U.length;i++)match(U.filter((_,j)=>j!==0&&j!==i),[...E,[U[0],U[i]]]);}
  choose(0,[]);return {k,considered,passed};
 }
 return [2,3,4,5,6].map(count);
}
const result=inp.map(test); if(JSON.stringify(result.map(x=>x.map(y=>y.passed)))!=="[[182,54,0,0,0],[138,12,3,0,0]]")throw Error('mismatch');
console.log(JSON.stringify(result));
