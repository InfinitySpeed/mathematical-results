{
'use strict';
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const bit=(x,i)=>(x>>i)&1, pc=x=>x.toString(2).replaceAll('0','').length;
let counts=[0,0,0,0,0];
for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let t=0;t<=Math.min(a,b)-1;t++){
 const p=a-1-t,q=b-1-t, d=a+b-2+t*Math.min(4,p+q);
 if(d>=19){assert(a===6&&b===6&&t===3,'big degree');counts[0]++;}
}
const E=(G,a,b)=>{G[a]|=1<<b;G[b]|=1<<a};
const X=[2,3,4],P=[5,6],Q=[7,8],R=[...P,...Q];
for(let s=0;s<4096;s++){const miss=12-pc(s);if(miss>2)continue;
 for(let f=0;f<16;f++){
  const G=Array(9).fill(0);E(G,0,1);
  for(const z of X){E(G,0,z);E(G,1,z);}
  for(const z of P)E(G,0,z);for(const z of Q)E(G,1,z);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(bit(s,4*i+j))E(G,X[i],R[j]);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(bit(f,2*i+j))E(G,P[i],Q[j]);
  for(const U of [P,Q])assert(pc(G[U[0]]&G[U[1]]&28)>0,'P/Q not forced independent');
  if(miss){
   let bad=[];
   for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(!bit(s,4*i+j)){
     const a=j<2?0:1, u=X[i], v=R[j];
     assert(pc(G[a]&G[u])<=2&&pc(G[a]&G[v])<=2,'missing pair certificate');
     bad.push([a,u],[a,v]);
   }
   assert(new Set(bad.map(x=>x.join())).size>=2,'two distinct defects');
   // Both edges are incident with the root edge, so conflict by properness.
   counts[1]++;
  }else if(f!==15){
   // In the saturated local book, the six spokes have complete neighbor lists
   // at their endpoints, so the conflict degree can be counted literally.
   const leaves=G.flatMap((x,a)=>G.flatMap((_,b)=>a<b&&bit(x,b)?[[a,b]]:[]));
   function conf([x,y],[u,v]){return x===u||x===v||y===u||y===v||bit(G[x],u)+bit(G[x],v)+bit(G[y],u)+bit(G[y],v)>=3;}
   // Edges from an exclusive vertex to any external vertex cannot conflict
   // nonincidently with a spoke: an external vertex is in neither of the
   // two saturated spoke endpoint neighborhoods.
   for(const a of [0,1])for(const u of X){
    const d=leaves.filter(e=>!(e[0]===a&&e[1]===u)&&conf([a,u],e)).length;
    assert(d===18+pc(f),'degree of spoke');
   }
   counts[2]++;
  }else{
   assert(G.every(a=>pc(a)===6),'isolated regular component');
   const parts=[[0,...Q],[1,...P],X],mod=Array.from({length:9},(_,i)=>parts.findIndex(A=>A.includes(i)));
   const list=G.flatMap((x,a)=>G.flatMap((_,b)=>a<b&&bit(x,b)?[[a,b]]:[]));
   function color([a,b]){let i=mod[a],j=mod[b];if(i>j)[a,b,i,j]=[b,a,j,i];return 3*(i+j-1)+(parts[i].indexOf(a)+parts[j].indexOf(b))%3;}
   for(let i=0;i<list.length;i++)for(let j=0;j<i;j++){
    const [x,y]=list[i],[u,v]=list[j],conf=x===u||x===v||y===u||y===v||bit(G[x],u)+bit(G[x],v)+bit(G[y],u)+bit(G[y],v)>=3;
    if(conf)assert(color(list[i])!==color(list[j]),'coloring');
    counts[4]++;
   }
   counts[3]++;
  }
 }
}
console.log(JSON.stringify(counts));
}
{
const assert=(x,msg)=>{if(!x)throw Error(msg)};
function check(G){
 let n=G.length, E=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(G[a][b])E.push([a,b]);
 if(G.some(L=>L.reduce((s,x)=>s+x,0)>6))return null;
 for(const [a,b] of E)for(const [x,y] of E)if(a<b&&b<x&&G[a][x]&&G[a][y]&&G[b][x]&&G[b][y])return null;
 let A=E.map(()=>new Set);
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){
  const [a,b]=E[i],[u,v]=E[j];
  if(a===u||a===v||b===u||b===v||G[a][u]+G[a][v]+G[b][u]+G[b][v]>=3){A[i].add(j);A[j].add(i);}
 }
 let S=new Set(E.map((_,i)=>i));
 while(S.size){let old=S.size;for(const x of S)if(A[x].size<19){S.delete(x);for(const y of A[x])A[y].delete(x);}if(S.size===old)break;}
 if(S.size){
  let unseen=new Set(S);
  for(const x of unseen){const Q=[x];unseen.delete(x);for(const y of Q)for(const z of A[y])if(unseen.delete(z))Q.push(z);
  const W=new Set(Q.flatMap(i=>E[i]));
  assert(Q.length===27&&W.size===9&&[...W].every(v=>[...W].filter(w=>G[v][w]).length===6),'unexpected 19-core');}
 }
 return S.size;
}
let found=0,all=0;
for(let mask=0;mask<32768;mask++){
 const G=Array.from({length:6},()=>new Uint8Array(6));let c=0;
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){const x=(mask>>c++)&1;G[a][b]=G[b][a]=x;}
 const v=check(G);if(v!==null){all++;found+=Number(v>0);}
}
let planted=[0,0];
for(let r=0;r<4096;r++){
 const G=Array.from({length:13},()=>new Uint8Array(13));let count=0;
 for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)if((a/3|0)!==(b/3|0)){
   const take=count>=12||((r>>count)&1);count++;
   if(take)G[a][b]=G[b][a]=1;
 }
 for(let a=9;a<13;a++)for(let b=0;b<9;b++)if((r>>((a*7+b*11)%12)&1)&&G[b].reduce((x,y)=>x+y,0)<6&&G[a].reduce((x,y)=>x+y,0)<2)G[a][b]=G[b][a]=1;
 const v=check(G);if(v!==null){planted[0]++;planted[1]+=Number(v>0);}
}
console.log({all,found,planted});
}
{
const assert=(x,msg)=>{if(!x)throw Error(msg)};
let n=0,via=0,fall=0;
for(let v=0;v<16;v++)for(let F=0;F<4;F++){
 // p-q / p'-q incidences v, then z-q incidences F.
 const c=(s,i)=>(s>>i)&1;
 if([0,1].some(i=>c(v,i)+c(v,2+i)+c(F,i)>2))continue; // degree-six q
 n++;
 const defects=1+[0,1].reduce((s,i)=>s+(1-c(v,2+i))+(1-c(F,i)),0);
 if(defects>=2){via++;continue;} // y-u has conflict degree <=20
 assert((v&3)===0,'p cannot see either q');
 fall++; // each p-c' therefore has just the common neighbor x
}
console.log({n,via,fall});
}
