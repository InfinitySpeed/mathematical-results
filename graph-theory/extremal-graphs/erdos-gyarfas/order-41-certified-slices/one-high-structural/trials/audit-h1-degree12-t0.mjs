const b=4, t=0, F=new Set([4,8,16]);
const perm=(a)=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(z=>[x,...z]));
const perms=perm([0,1,2,3]), T=new Set();
// Use stub pairings, not degree-residual branching, to enumerate cores.
function pairs(S,E){
 if(S.length===0){
  let key=null;
  for(const p of perms){let z=E.map(([u,v])=>[p[u],p[v]].sort((a,b)=>a-b).join('')).sort().join('');
   if(key===null||z<key)key=z;
  }
  T.add(key);return;
 }
 for(let i=1;i<S.length;i++)pairs(S.slice(1,i).concat(S.slice(i+1)),[...E,[S[0],S[i]]]);
}
pairs(Array.from({length:12},(_,i)=>Math.floor(i/3)),[]);
let cycle=0,labels=0,capacity=0,survive=0;
for(const K of T){
 const E=K.match(/../g).map(s=>s.split('').map(Number));
 const cycles=new Set(), I=Array.from({length:b},()=>[]);
 E.forEach(([u,v],k)=>{I[u].push([v,k]);if(v!==u)I[v].push([u,k]);});
 // Enumerate all core cycles by edge ID, including loops and parallel pairs.
 for(let root=0;root<b;root++){
  function go(u,visited,path){
   for(const [v,k] of I[u]){
    if(path.includes(k))continue;
    if(v===root){cycles.add([...path,k].sort((a,b)=>a-b).join(','));continue;}
    if(v<root||visited.includes(v))continue;
    go(v,visited.concat(v),path.concat(k));
   }
  }
  go(root,[root],[]);
 }
 const cys=[...cycles].map(s=>s.split(',').map(Number)), L=[];
 function examine(n){
  if((28-n)%3!==0)return;
  if(cys.some(c=>F.has(c.reduce((s,j)=>s+L[j],0)))){cycle++;return;}
  const A=Array.from({length:28},()=>[]);
  const add=(u,v)=>{A[u].push(v);A[v].push(u);};
  let pos=b;
  E.forEach(([u,v],i)=>{let w=u;for(let j=1;j<L[i];j++){add(w,pos);w=pos++;}add(w,v);});
  for(;pos<28;pos+=3){add(pos,pos+1);add(pos+1,pos+2);add(pos+2,pos);}
  let nends=0;
  for(let u=b;u<28;u++){
   const ends=new Set();
   function tr(v,path){
    if(path.length===5){if(v>=b)ends.add(v);return;}
    for(const w of A[v])if(!path.includes(w))tr(w,path.concat(w));
   }
   tr(u,[u]);
   if(ends.size>1){labels++;return;}
   nends+=ends.size;
  }
  if(nends/2>12-2*t){capacity++;return;}
  survive++;
 }
 function lens(j,n){
  if(n>28)return;
  if(j===E.length){examine(n);return;}
  const [u,v]=E[j], repeat=j>0&&E[j-1][0]===u&&E[j-1][1]===v;
  for(let l=repeat?Math.max(2,L[j-1]):u===v?3:1;l<=9;l++){
   L[j]=l;lens(j+1,n+l-1);
  }
 }
 lens(0,b);
}
if(T.size!==8||cycle!==164003||labels!==105049||capacity!==0||survive!==0)
 throw Error(JSON.stringify({core:T.size,cycle,labels,capacity,survive}));
console.log(JSON.stringify({core:T.size,cycle,labels,capacity,survive}));
