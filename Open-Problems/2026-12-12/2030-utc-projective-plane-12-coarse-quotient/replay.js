
function tuples(q,n){if(!n)return [[]];return tuples(q,n-1).flatMap(a=>Array.from({length:q},(_,b)=>[...a,b]));}
function space(q){
 const all=tuples(q,q+1), affine=tuples(q,2).map(([x,y])=>[x,...Array.from({length:q},(_,k)=>(y+k*x)%q)]);
 const K=new Set(affine.map(x=>x.join()));
 return {affine,other:all.filter(x=>!K.has(x.join()))};
}
function scan(q,b,cap){
 const {affine:A,other:O}=space(q), T=O.map(w=>A.map(u=>u.reduce((a,x,i)=>a+(x===w[i]),0)));
 const rows=[],s=Array(A.length).fill(0);
 for(let r=0;r<=cap;r++){
  let num=0,one;
  function go(lo,k,H){
   if(!k){
    const y=s.map(v=>b+r-v);
    if(y.some(t=>t<0||t%q))return;
    if(y.reduce((a,b)=>a+b,0)/q!==q*b-r)throw Error('sum');
    num++;
    if(one===undefined)one={off:H.map(j=>O[j]),weights:y.map(z=>z/q)};
    return;
   }
   for(let j=lo;j<O.length;j++){
    for(let i=0;i<A.length;i++)s[i]+=T[j][i];
    go(j,k-1,[...H,j]);
    for(let i=0;i<A.length;i++)s[i]-=T[j][i];
   }
  }
  go(0,r,[]);rows.push({r,num,one});if(num)return {q,b,rows};
 }
 return {q,b,rows};
}

function lineCounts(rows,q){let t=Array.from({length:q+1},()=>Array(q).fill(0));for(let a of rows)for(let j=0;j<a.length;j++)t[j][a[j]]++;return t;}
function make(q,b){
 const A=tuples(q,2).map(([x,y])=>[x,...Array.from({length:q},(_,k)=>(y+k*x)%q)]);
 const rows=[],copies=Math.floor(b/q),r=b%q;
 for(let k=0;k<copies;k++)rows.push(...A);
 for(let c=0;c<r;c++){
  const subset=A.filter(x=>x[0]===c).map(x=>x.slice());
  for(let j=r;j<q;j++)subset[j-r][0]=j;
  rows.push(...subset);
 }
 if(rows.length!==q*b||!lineCounts(rows,q).every(v=>v.every(n=>n===b)))throw Error('balance');
 let actual=0;
 for(let w of rows)actual+=Math.min(...A.map(v=>v.reduce((m,x,i)=>m+(x!==w[i]),0)));
 if(actual!==r*(q-r))throw Error('cost');
 return actual;
}
function exactSmall(){
 const {affine:A,other:O}=space(3), pairs=[];
 function profile(w){let best=A.map((v,i)=>[v.reduce((m,x,k)=>m+(x!==w[k]),0),i]).filter(v=>v[0]===1);
  if(best.length!==1)throw Error('perfect parity');
  let c=A[best[0][1]],j=c.findIndex((x,k)=>x!==w[k]);return [j,c[j],w[j]];
 }
 let H=O.map(profile),num=0;
 for(let i=0;i<O.length;i++)for(let j=i;j<O.length;j++){
  const [a,b]=[O[i],O[j]];
  const rel=H[i][0]===H[j][0]&&H[i][1]===H[j][1]&&H[i][2]!==H[j][2];
  const w=A.map(x=>Math.floor((6-x.reduce((v,r,k)=>v+(r===a[k])+(r===b[k]),0))/3));
  const rows=[a,b];for(let k=0;k<9;k++)for(let h=0;h<w[k];h++)rows.push(A[k]);
  const ok=rows.length===12&&lineCounts(rows,3).every(v=>v.every(x=>x===4));
  if(rel!==ok)throw Error('equality classification');
  if(ok){num++;pairs.push([a,b]);}
 }
 return {num,total:O.length*(O.length+1)/2};
}
const controls=Array.from({length:6},(_,i)=>[2,3,5,7,11,13][i]).flatMap(q=>Array.from({length:3*q},(_,i)=>i+1).map(b=>[q,b,make(q,b)]));
const result={hold:controls.length,maximum:Math.max(...controls.map(x=>x[2])),counts:exactSmall(),bscan:[1,2,3,4,5,6,7,8].map(b=>scan(3,b,4)),controls};

function exactMarginals(){
 const {affine:A,other:O}=space(3), pair=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pair.push([i,j]);
 const candidates=[];
 for(let i=0;i<O.length;i++)for(let j=i;j<O.length;j++){
  const h=[O[i],O[j]],y=A.map(x=>6-x.reduce((v,r,k)=>v+(r===h[0][k])+(r===h[1][k]),0));
  if(y.some(z=>z<0||z%3))continue;
  const rows=[...h];for(let i=0;i<9;i++)for(let k=0;k<y[i]/3;k++)rows.push(A[i]);
  if(rows.length!==12||!lineCounts(rows,3).every(v=>v.every(n=>n===4)))throw Error('class');
  candidates.push(rows);
 }
 function marg(rows){
  const n=Array(54).fill(0);
  for(let w of rows)for(let k=0;k<6;k++){let [i,j]=pair[k];n[k*9+3*w[i]+w[j]]++;}
  return n;
 }
 function orbit(rows,v){
  const D=Array.from({length:3},(_,k)=>rows.map(w=>w.map((x,j)=>(x+k*v[j])%3)));
  return {D,m:marg(D.flat())};
 }
 const shifts=[[1,0,1,2],[0,1,1,1],[1,1,2,0],[1,2,0,1]];
 let used=0;
 for(let v of shifts){
  let orbits=[...new Map(candidates.map(rows=>{const z=orbit(rows,v);return [z.m.join(),z]})).values()];
  let parts=new Map(),best=10**9,sol=null;
  for(let i=0;i<orbits.length;i++)for(let j=i;j<orbits.length;j++){
   let x=orbits[i].m.map((v,k)=>v+orbits[j].m[k]);parts.set(x.join(),[i,j,x]);
  }
  for(let [i,j,x] of parts.values()){
   used++;let hit=parts.get(x.map(z=>16-z).join());if(hit){
    const sel=[i,j,hit[0],hit[1]].map(h=>orbits[h]).flatMap(z=>z.D);
    if(!marg(sel.flat()).every(z=>z===16))throw Error('pair balance');
    return {selected:sel,shift:v,used,orbits:orbits.length,pairSums:parts.size};
   }
  }
 }
 return {used};
}

const g=exactMarginals(), core=new Set(space(3).affine.map(x=>x.join()));
if(!g.selected||g.selected.length!==12||g.selected.some(c=>c.length!==12||!lineCounts(c,3).every(v=>v.every(n=>n===4))))throw Error('class control');
if(g.selected.flat().filter(x=>!core.has(x.join())).length!==24)throw Error('corruption count');
console.log(JSON.stringify({result,g},null,2));
