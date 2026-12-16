
function comb(n,k,fn){let a=[];function go(i){if(a.length===k){fn(a);return;}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1);a.pop();}}go(0);}
function det(M){if(!M.length)return 1;if(M.length===1)return M[0][0];return M[0].reduce((r,x,i)=>r+(i%2?-1:1)*x*det(M.slice(1).map(a=>a.filter((_,k)=>k!==i))),0);}
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const chk=(q,s)=>{if(!q)throw Error(s);};
const norm=x=>Math.max(...x.map(Math.abs));
function schedule(V,x,L){
 let cur=x.map(()=>0), seen=new Set(), path=[],sum=V[0].map(()=>0);
 function walk(k){
  if(k===x.reduce((a,b)=>a+b,0))return true;
  let key=cur.join(',');if(seen.has(key))return false;
  seen.add(key);
  for(let i=0;i<x.length;i++)if(cur[i]<x[i]){
   for(let j=0;j<sum.length;j++)sum[j]+=V[i][j];
   if(norm(sum)<=L){cur[i]++;path.push(i);if(walk(k+1))return true;path.pop();cur[i]--;}
   for(let j=0;j<sum.length;j++)sum[j]-=V[i][j];
  }return false;
 }
 return walk(0)?[...path]:null;
}
function atoms(V,st){
 const n=V.length,d=V[0].length, A=Array.from({length:d},(_,j)=>V.map(v=>v[j])), rays=[];
 for(let k=2;k<=d+1;k++)comb(n,k,J=>{
  let found=null;
  comb(d,k-1,I=>{
   if(found)return;
   let r=J.map((j,i)=>(i%2?-1:1)*det(I.map(t=>J.filter((_,l)=>l!==i).map(z=>A[t][z]))));
   if(r.every(t=>!t))return;
   found=r;
  });
  if(!found||found.some(x=>x===0)||found.some(x=>Math.sign(x)!==Math.sign(found[0])))return;
  if(A.some(a=>J.reduce((z,j,i)=>z+a[j]*found[i],0)!==0))return;
  let p=found.reduce((z,x)=>gcd(z,Math.abs(x)),0),r=Array(n).fill(0);
  J.forEach((j,i)=>r[j]=Math.abs(found[i])/p);rays.push(r);
 });
 const T=new Map(rays.map(r=>[r.join(','),r]));
 for(let k=1;k<=n-d&&k<=rays.length;k++)comb(rays.length,k,H=>{
  const R=Array.from({length:n},(_,i)=>H.map(j=>rays[j][i]));
  let piv=null;
  comb(n,k,I=>{if(piv)return;let M=I.map(i=>R[i]),z=det(M);if(z)piv={I:[...I],M,z};});
  if(!piv)return;
  st.frames++;
  const {I,M,z}=piv,U=I.map(i=>R[i].reduce((a,b)=>a+b,0)),p=[];
  const cof=M.map((r,i)=>r.map((_,j)=>((i+j)%2?-1:1)*det(M.filter((_,t)=>t!==i).map(a=>a.filter((_,t)=>t!==j)))));
  function tree(j){
   if(j===k){st.integerPivots++;
    let t=Array.from({length:k},(_,i)=>p.reduce((a,x,j)=>a+x*cof[j][i],0));
    if(z<0)t=t.map(x=>-x);
    if(t.some(x=>x<0||x>=Math.abs(z)))return;
    const o=R.map(r=>r.reduce((a,b,i)=>a+b*t[i],0));
    if(o.every(x=>x===0)||o.some(x=>x%z))return;
    const x=o.map(a=>a/Math.abs(z));T.set(x.join(','),x);return;
   }
   for(let a=0;a<=U[j];a++){p.push(a);tree(j+1);p.pop();}
  }tree(0);
 });
 const L=[...T.values()].sort((a,b)=>a.reduce((z,v)=>z+v,0)-b.reduce((z,v)=>z+v,0)),H=[];
 for(const a of L){
  chk(a.some(Boolean)&&a.every(x=>Number.isSafeInteger(x)&&x>=0)&&A.every(r=>r.reduce((s,t,i)=>s+t*a[i],0)===0),"invalid lattice point");
  if(!H.some(b=>b.every((v,i)=>v<=a[i])))H.push(a);
 }
 st.candidates+=L.length;return H;
}
function cube(d){
 const n=1<<(d-1), total=1<<d,mask=total-1, st={d,orientations:1<<n,frames:0,integerPivots:0,candidates:0,atoms:0,allUnique:0,fail2:0,hist:{},lower:null};
 const U=new Map();
 for(let m=0;m<1<<n;m++){
  const id=Array.from({length:n},(_,i)=>(m>>i&1)?i^mask:i);
  const V=id.map(x=>Array.from({length:d},(_,j)=>(x>>j&1)?1:-1));
  for(let a of atoms(V,st)){
   st.atoms++; const x=Array(total).fill(0);id.forEach((i,j)=>x[i]=a[j]);U.set(x.join(','),{a,V});
  }
 }
 for(const {a,V} of U.values()){
  const l=a.reduce((s,x)=>s+x,0);st.hist[l]=(st.hist[l]||0)+1;
  if(!schedule(V,a,2))st.fail2++;
  if(!st.lower&&!schedule(V,a,1))st.lower={V,a};
 }
 st.allUnique=U.size;
 return st;
}
console.log(JSON.stringify([cube(3),cube(4)]));
