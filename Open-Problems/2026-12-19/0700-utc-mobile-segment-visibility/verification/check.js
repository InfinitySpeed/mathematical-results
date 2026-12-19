
const assert=(x,s)=>{if(!x)throw Error(s)};
const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function good(P,x){
 for(let a=0;a<P.length;a++)for(let b=0;b<a;b++)if(!cr(P[a],P[b],x))return false;
 return !P.some(y=>y.join()==x.join());
}
const sh=(a,n)=>((a%n)+n)%n;
const enc=(i,j)=>i<j?i*512+j:j*512+i;
function cross(P,u,v){
 const [a,b]=u.map(i=>P[i]),[c,d]=v.map(i=>P[i]);
 return cr(a,b,c)*cr(a,b,d)<0&&cr(c,d,a)*cr(c,d,b)<0;
}
function meet(P,u,v){return u.some(x=>v.includes(x))||cross(P,u,v);}
function cross2(P,[i,j],[k,l]){const a=P[i],b=P[j],c=P[k],d=P[l];
 const e=[b[0]-a[0],b[1]-a[1]],f=[d[0]-c[0],d[1]-c[1]],g=[c[0]-a[0],c[1]-a[1]],det=(x,z)=>x[0]*z[1]-x[1]*z[0];
 let z=det(e,f),p=det(g,f),q=det(g,e);if(z<0){z=-z;p=-p;q=-q;}return p>0&&q>0&&p<z&&q<z;
}
function shorter(i,j){const d=Math.abs(i-j);return Math.min(d,7-d);}
const qs=Array.from({length:7},(_,i)=>[Math.round(2500*Math.cos(2*Math.PI*i/7)),Math.round(2500*Math.sin(2*Math.PI*i/7))]);
const H=[[],[],[],[[-14000,-10000],[14000,-10400],[0,17500]],[[-14000,-10000],[14000,-10400],[12800,14600],[-16200,13900]],[[-14000,-10000],[14000,-10400],[18000,6700],[500,19000],[-15700,6600]]];
let seed=331378;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}
function edges(n){let out=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)out.push([i,j]);return out;}
function inside(P,i,C){const p=P[i];return C.every((x,j)=>cr(P[x],P[C[(j+1)%C.length]],p)>0);}
function choose(m){
 const P=H[m].map(x=>x.slice());if(m===3){let x=[Math.round((rand()-.5)*800),5500+Math.round(rand()*900)];assert(good(P,x),'u');P.push(x);}
 const Q=[];for(let a of qs){let x;for(let r=0;;r++){x=[a[0]+Math.round((rand()-.5)*51),a[1]+Math.round((rand()-.5)*51)];if(good(P,x))break;if(r>500)throw Error('q');}Q.push(P.length);P.push(x);}
 const T=m===5?[0,1,2,3]:m===4?[0,1,2,3]:[0,1,2];
 assert(Q.every(i=>inside(P,i,T)),'q interior');
 const A=m===3?[[0,1],[2,3]]:[[0,1],[2,3]];
 const R=[...new Set(A.flat().concat(Q))],RS=new Set(R);
 const qside=Q.map((x,j)=>[x,Q[(j+1)%7]]);
 let omitted=new Set;for(let i=1;i<=6;i++)for(let j=i+1;j<=6;j++)if(shorter(i,j)===2)omitted.add(enc(Q[i],Q[j]));
 assert(omitted.size===5,'omitted');
 const F=edges(P.length).filter(([a,b])=>RS.has(a)&&RS.has(b)&&!omitted.has(enc(a,b)));
 let nExtra=0;
 for(let r=0;nExtra<12&&r<10000;r++){
  let x=[Math.floor(rand()*17501-8750),Math.floor(rand()*13901-6900)];
  if(m===3&&x[1]>=P[3][1]||!good(P,x))continue;
  P.push(x);if(!inside(P,P.length-1,Array.from({length:m},(_,i)=>i))){P.pop();continue;}
  nExtra++;
 }
 assert(nExtra===12,'extra');
 let e;
 for(let i=0;i<2000&&!e;i++){
 const a=[Math.floor(rand()*17501-8750),Math.floor(rand()*13901-6900)];
 if(m===3&&a[1]>=P[3][1]||!good(P,a))continue;
 const b=[a[0]+2+Math.floor(rand()*50),a[1]+2+Math.floor(rand()*50)];
 const c0=P.length;P.push(a);
 if(m===3&&b[1]>=P[3][1]||!good(P,b)){P.pop();continue;}P.push(b);
 if(![c0,c0+1].every(i=>inside(P,i,Array.from({length:m},(_,j)=>j)))||F.some(s=>meet(P,s,[c0,c0+1]))){P.pop();P.pop();continue;}
 e=[c0,c0+1];
 }
 assert(e,'buffer');
 return {P,Q,A,R,F,e,qside,T,m};
}
function run(G){
 const {P,Q,A,R,F,e,qside,T,m}=G,all=edges(P.length),N=all.length;
 assert(A.every(s=>all.every(t=>!cross(P,s,t))),'clean outside');
 let abs=0,miss=0,full=0;
 const Qset=new Set(Q), RS=new Set(R), fKeys=new Set(F.map(s=>enc(...s)));
 let rAll=all.filter(s=>s.every(a=>RS.has(a)));
 for(let a=0;a<rAll.length;a++)for(let b=0;b<a;b++)if(cross(P,rAll[a],rAll[b])){
   full++;if(![rAll[a],rAll[b]].every(s=>fKeys.has(enc(...s))))miss++;
 }
 for(let a=0;a<F.length;a++)for(let b=0;b<a;b++)if(cross2(P,F[a],F[b]))abs++;
 assert(full<= (m===3?294:295)&&miss>=17&&abs===full-miss,'arrangement');
 const keys=new Map(all.map((v,i)=>[enc(...v),i])),reservoir=[...A,...qside,e].map(s=>keys.get(enc(...s)));
 const graph=all.map((a,i)=>all.map((b,j)=>+(i!==j&&!a.some(x=>b.includes(x))&&!cross2(P,a,b))));
 let states=0,pairs=0,reserveCases=0,badCore=0;
 for(const x of reservoir){
  const HS=reservoir.filter(y=>y!==x),holes=new Set(HS);
  for(let i=0;i<N;i++)for(let j=0;j<i;j++){
   if(holes.has(i)||holes.has(j)||graph[i][j])continue;pairs++;
   const has=HS.some(z=>graph[i][z]&&graph[j][z]);
   assert(has,'visibility');
   if(x!==reservoir.at(-1)&&!HS.slice(0,-1).some(z=>graph[i][z]&&graph[j][z])){
    reserveCases++;
    for(let s of [all[i],all[j]]){assert(s.every(t=>RS.has(t)),'endpoint accounting');assert(fKeys.has(enc(...s)),'omitted diagonal needed');}
   }
   if(!HS.some(z=>!meet(P,all[i],all[z])&&!meet(P,all[j],all[z])))badCore++;
  }
  states++;
 }
 assert(!badCore,'independent state');
 for(const y of reservoir.slice(0,-1))assert(graph[y][reservoir.at(-1)],'star move');
 return {states,pairs,reserveCases,full,miss,current:abs};
}

const a=(()=>{const totals={sets:0,states:0,pairs:0,reserveCases:0,minMiss:1e9,maxXs:0};
for(let m=3;m<=5;m++)for(let k=0;k<12;k++){let g=choose(m), c=run(g);totals.sets++;for(let v of ["states","pairs","reserveCases"])totals[v]+=c[v];totals.minMiss=Math.min(totals.minMiss,c.miss);totals.maxXs=Math.max(totals.maxXs,c.current);}
return totals;
})();
const b=(()=>{
let countA=0,countB=0;
const short=(u,v)=>{const a=Math.abs(u-v);return Math.min(a,7-a)===2};
const gone=(u,v)=>u!==0&&v!==0&&short(u,v);
const missing=[],all=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++)for(let h=k+1;h<7;h++){
 all.push([i,j,k,h]);if(gone(i,k)||gone(j,h)){countA++;missing.push([i,j,k,h]);}
}
const old=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(gone(i,j))old.push([i,j]);
let repeated=0;for(let i=0;i<old.length;i++)for(let j=0;j<i;j++){
 const [a,b]=old[i],[c,d]=old[j];if(a<c&&c<b&&b<d||c<a&&a<d&&d<b)repeated++;
}
countB=4*old.length-repeated;
if(countA!==17||countB!==17||repeated!==3)throw Error('missing');
function interiorCounts(G){
 const {P,R,T,m}=G;const countBy=Object.fromEntries(R.map(q=>[q,0]));
 let quad=0;for(let i=0;i<R.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(let h=0;h<k;h++){
 const S=[R[i],R[j],R[k],R[h]];
 const in0=(p,[a,b,c])=>{const z=[cr(P[a],P[b],P[p]),cr(P[b],P[c],P[p]),cr(P[c],P[a],P[p])];return z.every(x=>x>0)||z.every(x=>x<0)};
 const inside=S.filter(q=>in0(q,S.filter(x=>x!==q)));if(inside.length>1)throw Error('two internal');
 if(inside.length)countBy[inside[0]]++;else quad++;
 }
 const minimum=330-8*(11-T.length);
 if(quad>minimum)throw Error('containing triangle bound');
 if(!R.every(q=>T.includes(q)?countBy[q]===0:countBy[q]>=8))throw Error('pointwise bound');
 return {quad};
}
let geos=0,maxQuad=0,ears=0;
for(let m=3;m<=5;m++)for(let k=0;k<45;k++){
 let G=choose(m);
 const J=interiorCounts(G);geos++;maxQuad=Math.max(maxQuad,J.quad);
 if(m===5){
  const n=G.P.length;
  for(let i=5;i<n;i++){
   let c=0;
   for(let j=0;j<5;j++)if(inside(G.P,i,Array.from({length:5},(_,k)=>k).filter(x=>x!==j)))c++;
   if(c<3)throw Error('ears');ears++;
  }
 }
}
return {countA,countB,quadruples:all.length,geos,maxQuad,ears};
})();
console.log(JSON.stringify({literal:a,structural:b}));
