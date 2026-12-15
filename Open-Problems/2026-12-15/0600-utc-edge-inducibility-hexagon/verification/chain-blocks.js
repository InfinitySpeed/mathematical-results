
const idx=(n,cb)=>{for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)cb(a,b,c);};
let seed=75010577;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>9)%n;}
let n0=0,eq=0;
for(let k=0;k<200;k++){
 const comps=3+(k===0?0:rnd(4)),x=[],y=[],r=[],s=[],thr=[],C=Array(comps).fill(0);
 for(let i=0;i<comps;i++){
  const a=1+rnd(3),b=1+rnd(3);
  for(let j=0;j<a;j++){x.push(k===0?1:1+rnd(4));r.push(i);thr.push(k===0?b:1+rnd(b));}
  for(let j=0;j<b;j++){y.push(k===0?1:1+rnd(4));s.push(i);}
 }
 if(k===0){x.length=y.length=r.length=s.length=thr.length=0;for(let i=0;i<3;i++){x.push(2);y.push(3);r.push(i);s.push(i);thr.push(1);}}
 const pos=[];let prior=-1,cur=0;
 for(const j of s){if(j!==prior)cur=0;pos.push(cur++);prior=j;}
 const M=(i,j)=>r[i]!==s[j]||pos[j]>=thr[i];
 let m=0,c=0;
 for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++){
  const w=x[i]*y[j]; if(M(i,j))m+=w;else C[r[i]]+=w;
 }
 idx(x.length,(a,b,c0)=>idx(y.length,(u,v,w)=>{
   const A=[a,b,c0],B=[u,v,w];
   if(A.some(i=>B.reduce((z,j)=>z+M(i,j),0)!==2)||B.some(j=>A.reduce((z,i)=>z+M(i,j),0)!==2))return;
   c+=x[a]*x[b]*x[c0]*y[u]*y[v]*y[w];
 }));
 let p=0;idx(comps,(i,j,k)=>p+=C[i]*C[j]*C[k]);
 if(c!==p||216n*BigInt(c)>BigInt(m)**3n)throw Error('chain blocks');
 if(c&&216n*BigInt(c)===BigInt(m)**3n)eq++;
 n0++;
}
console.log(JSON.stringify({n0,eq}));
