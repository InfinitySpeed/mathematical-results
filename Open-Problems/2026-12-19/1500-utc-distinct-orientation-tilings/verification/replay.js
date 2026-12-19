console.log(JSON.stringify((function(){
"use strict";
const pi=Math.PI;
const Aadd=(a,b)=>a.map((x,i)=>x+b[i]),Asub=(a,b)=>a.map((x,i)=>x-b[i]),Aprod=(a,c)=>a.map(x=>c*x);
const aNorm=([a,b,c])=>[a,b,(c%2+2)%2].join(",");
const ang=[[1,0,0],[0,1,0],[-1,-1,1]];
const edges=[[2,1],[0,2],[1,0]];
const dirs=[[[0,0,0],[1,0,0]],[[0,-1,1],[0,0,1]],[[1,0,1],[0,-1,2]]];
function pkey(x,L,C){const j=L[x],i=C[x],start= L.slice(0,x).reduce((s,t)=>Aadd(s,ang[t]),[0,0,0]);return i+":"+aNorm(Asub(start,Aprod(dirs[j][i===1?0:1],i)));}
function patterns(){const all=[];function go(L,F){if(L.length===6){all.push(L);return;}for(let j=0;j<3;j++)if(F[j]<2){F[j]++;go([...L,j],F);F[j]--;}}go([],Array(3).fill(0));return all;}
const h={},unique={},starRows=[];
for(const L of patterns())for(let b=0;b<64;b++){
 const C=L.map((_,i)=>b>>i&1?1:-1),p=L.map((_,i)=>pkey(i,L,C));
 const E=L.map((j,i)=>C[i]===1?edges[j]:[...edges[j]].reverse());
 const m=E.reduce((z,x,i)=>z+(x[1]!==E[(i+1)%6][0]),0);
 h[m]=(h[m]??0)+1;
 const pairs=p.reduce((z,x,i)=>z+p.slice(0,i).filter(y=>y===x).length,0);
 if(!pairs)unique[m]=(unique[m]??0)+1;
 if(m===0){if(pairs<2)throw Error('matching local rays');starRows.push({L,C,pairs});}
}
function rel(p,q){return [p[0]-q[0],p[1]-q[1]];}
function rotate(v,cos,sin){return [v[0]*cos-v[1]*sin,v[0]*sin+v[1]*cos];}
const shapes=[[.621,.919],[.8,1.023],[1.162,.719],[.438,1.518],[1.316,.408],[.521,.973],[1.324,.748],[.889,1.296]];
let controls=0,local=0;
function analyze(L,C,alpha,beta){
 const gamma=pi-alpha-beta,ang=[alpha,beta,gamma];
 const len=[Math.sin(alpha),Math.sin(beta),Math.sin(gamma)];
 const verts=[[0,0],[len[2],0],[len[1]*Math.cos(alpha),len[1]*Math.sin(alpha)]];
 let ray=0,out=[];
 for(let i=0;i<6;i++){
  const j=L[i],s=C[i],V=verts[j],other=s===1?(j+1)%3:(j+2)%3;const v=rel(verts[other],V);v[1]*=s;
  const theta=ray-Math.atan2(v[1],v[0]),ct=Math.cos(theta),st=Math.sin(theta);
  const pts=verts.map(p=>{const q=rel(p,V);q[1]*=s;return rotate(q,ct,st);});
  const centroid=[0,1].map(t=>pts.reduce((x,p)=>x+p[t],0)/3);
  out.push(pts.map(p=>rel(p,centroid)));ray+=ang[j];
 }
 const dist=(P,Q)=>Math.hypot(...rel(P,Q));
 let pairs=0;for(let i=0;i<6;i++)for(let j=0;j<i;j++)if(out[i].every(P=>out[j].some(Q=>dist(P,Q)<1e-8)))pairs++;
 return pairs;
}
for(const [a,b] of shapes){
 for(const {L,C,pairs} of starRows){if(analyze(L,C,a,b)!==pairs)throw Error("Euclidean star disagrees");controls++;}
 for(const L of patterns())for(let bits=0;bits<64;bits+=7){const C=L.map((_,i)=>bits>>i&1?1:-1),p=L.map((_,i)=>pkey(i,L,C));
 const n=p.reduce((z,x,i)=>z+p.slice(0,i).filter(y=>y===x).length,0);if(analyze(L,C,a,b)!==n)throw Error("Euclidean mismatched star disagrees");local++;}
}
const caseIds=["010212","012012","012021","012102"];
function rays(k){return [...k].map(Number);}
let seen=new Set(),literalRows=[];
for(let i=0;i<3;i++)for(let n=0;n<3**5;n++){
 let L=[i];for(let j=0,k=n;j<5;j++,k=Math.floor(k/3))L.push(k%3);
 if(L.some((x,j)=>x===L[(j+1)%6]))continue;
 const G=L.map((x,j)=>3-x-L[(j+1)%6]);if(G.some(j=>G.filter(k=>j===k).length!==2))continue;
 const all=[L,[...L].reverse()].flatMap(L=>L.map((_,i)=>L.slice(i).concat(L.slice(0,i)).join("")));
 seen.add(all.sort()[0]);literalRows.push(L);
}
if(JSON.stringify([...seen].sort())!==JSON.stringify(caseIds)||literalRows.length!==starRows.length)throw Error('radial enumeration');
const summaries=caseIds.map(k=>{const L=rays(k),G=L.map((x,j)=>3-x-L[(j+1)%6]),C=G.map((x,i)=>+(L[i]===edges[x][0])*2-1),P=G.map((_,i)=>pkey(i,G,C));return {radial:k,groups:[...new Set(P)].map(p=>P.map((x,i)=>x===p?i+1:0).filter(Boolean)).filter(L=>L.length>1)};});
let charge=0,doubles=0,seam=0,seamFlats=0;
for(let label=0;label<3;label++)for(const bank of [-1,1])for(const s0 of [-1,1])for(const s1 of [-1,1]){
 // The CCW boundary oriented from tail to head has prototype interior on its left.
 // When handedness equals the physical bank, the ordered side east goes tail to head.
 const end=[(label+1)%3,(label+2)%3];
 const leftAtMiddle=end[+(s0===bank)],rightAtMiddle=end[+(s1!==bank)];
 if(leftAtMiddle!==rightAtMiddle){if(s0!==s1)throw Error("generic T geometry");doubles++;}charge++;
}
for(const sizes of [[2,3,4],[1,2,2.4],[2,2.3,3.8],[3,4,5],[2,3,5-1e-6]])for(let k=0;k<3;k++)for(let i=0;i<3;i++)for(let j=i;j<3;j++){
 if(sizes[k]===sizes[i]+sizes[j]){if(i!==j)throw Error("triangle inequality");seamFlats++;}seam++;
}

let lattice=0,diss1Fails=0,diss2Relations=0,seamPartitions=0;
for(let a=1;a<=45;a++)for(let b=a+1;b<=60;b++)for(let c=b+1;c<a+b&&c<=80;c++){
 const L=[a,b,c],M=new Map();
 for(let mask=0;mask<8;mask++){const v=L.reduce((x,y,i)=>x+(mask>>i&1)*y,0);if(M.has(v))diss1Fails++;M.set(v,mask);}
 if((c-a)===2*b||c===2*b||c===2*a||2*c===a+2*b||c+a===2*b)diss2Relations++;
 lattice++;
}
if(diss1Fails||!lattice)throw Error('direct triangle dissociation');
for(const L of [[2,3,4],[4,5,7],[6,9,13],[27,38,51],[1,3,8,22],[1,4,11,30,85]]){
 const masks=Array.from({length:1<<L.length},(_,s)=>s);
 function sum(s){return L.reduce((z,x,j)=>z+(s>>j&1)*x,0);}
 for(const a of masks)for(const b of masks){if((sum(a)===sum(b))!==(a===b))throw Error('bank matched multiplicities');seamPartitions++;}
}
return {h,unique,controls,local,summaries,charge,doubles,seam,seamFlats,lattice,diss1Fails,diss2Relations,seamPartitions};

})()));
