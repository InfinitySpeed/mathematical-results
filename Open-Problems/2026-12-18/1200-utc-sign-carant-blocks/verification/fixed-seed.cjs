const fs=require('node:fs'), assert=require('node:assert/strict');
const [U,P,C,F]=JSON.parse(fs.readFileSync('table.json')),g=(A,sgn,n,P=65521)=>{
const N=n*n, k=P-2, R=[], tr=x=>x.map((l,i)=>l.map((_,j)=>x[j][i]));
const mod=x=>((x%P)+P)%P;
function inv(x){let t=1,j=P-2;for(;j;j>>=1,x=x*x%P)if(j&1)t=t*x%P;return t;}
for(let q=0;q<A.length;q++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 const a=A[q],r=new Int32Array(N);
 for(let h=0;h<n;h++){r[i*n+h]+=a[h][j];r[h*n+j]+=sgn[q]*a[i][h];}
 for(const [p,s] of R){let f=mod(r[p]);if(f)for(let h=p;h<N;h++)r[h]=mod(r[h]-f*s[h]);}
 let p=r.findIndex(x=>mod(x)!==0);
 if(p>=0){let c=inv(mod(r[p]));for(let h=p;h<N;h++)r[h]=mod(r[h]*c);R.push([p,r]);R.sort((a,b)=>a[0]-b[0]);}
}
for(let j=R.length-1;j>=0;j--){const [p,r]=R[j];for(let i=0;i<j;i++){let a=R[i][1][p];if(a)for(let t=p;t<N;t++)R[i][1][t]=mod(R[i][1][t]-a*r[t]);}}
const free=[...Array(N).keys()].filter(i=>!R.some(z=>z[0]===i));return {R,free,P};
}; 
const T=x=>x[0].map((_,i)=>x.map(r=>r[i])), M=(x,y)=>x.map(r=>T(y).map(c=>r.reduce((s,v,i)=>s+v*c[i],0)));
const check=(x,y,k)=>{const a=M(x,y),b=M(y,x);return a.every((r,i)=>r.every((v,j)=>v+k*b[i][j]===0));};
const diag=(X,k)=>X.every((r,i)=>r.every((v,j)=>v===k*(i===j)));
assert(diag(M(U,U),-15));assert(diag(M(C,C),16));assert(diag(M(F,F),0));assert(check(U,C,1)&&check(U,F,1)&&check(C,F,1));
const main=(g,U,F,P,flip)=>{
const T=x=>x.map((r,i)=>r.map((_,j)=>x[j][i])),mm=(x,y)=>x.map(r=>T(y).map(c=>r.reduce((s,v,i)=>s+v*c[i],0))), Z=g([U,F,T(F)],[1,1,1],16,P);
const mod=x=>(x%P+P)%P, {free,R}=Z;if(free.length!==32)throw Error('dimension');
const rk=R.map(([p,a])=>[p,free.map(i=>mod(-a[i]))]).sort((a,b)=>b[1].filter(Boolean).length-a[1].filter(Boolean).length);
const K=5,Q=rk.slice(flip?4:0,flip?9:5), M=new Map, d=(s,i)=>s>>i&1?1:-1;
const dig=(s,i,a)=>{let c=0;for(let j=0;j<16;j++)c+=d(s,j)*a[j+i];return mod(c);};
for(let s=0;s<(1<<16);s++){const key=Q.reduce((z,[_,a])=>z*P+dig(s,16,a),0);let A=M.get(key);if(!A)M.set(key,A=[]);A.push(s);}
let joins=0,modSigns=0,actualSigns=0,diagonal=0,all=0;const orders={};
for(let l=0;l<(1<<16);l++){
 const v=Q.map(([_,a])=>dig(l,0,a)), choices=[0];
 for(let k=0;k<K;k++){const L=choices.map(x=>x*P+mod(-1-v[k]));for(let j=0;j<choices.length;j++)choices[j]=choices[j]*P+mod(1-v[k]);choices.push(...L);}
 for(const key of choices)for(const r of M.get(key)??[]){
  joins++;let p=Array(256),ok=true;const D=Array.from({length:32},(_,i)=>i<16?d(l,i):d(r,i-16));
  for(const [j,a] of rk){let x=0;for(let i=0;i<32;i++)x+=a[i]*D[i];x=mod(x);if(x!==1&&x!==P-1){ok=false;break;}p[j]=x===1?1:-1;}
  if(!ok)continue;modSigns++;for(let i=0;i<32;i++)p[free[i]]=D[i];
  const A=Array.from({length:16},(_,i)=>p.slice(16*i,16*i+16));
  if(![U,F,T(F)].every(x=>{const a=mm(A,x),b=mm(x,A);return a.every((r,i)=>r.every((v,j)=>v+b[i][j]===0));}))continue;
  actualSigns++;const err=A.reduce((s,r,i)=>s+(r.filter((v,j)=>v!==A[j][i]).length!==8),0);
  orders[err]=(orders[err]??0)+1;if(err)continue;diagonal++;
  if(mm(A,A).some(r=>r.some(Boolean)))continue;all++;
 }
}
return {P,flip,indices:Q.map(x=>x[0]),buckets:M.size,joins,modSigns,actualSigns,diagonal,all,orders};
}; const a=main(g,U,F,257,false), b=main(g,U,F,263,true);
assert.strictEqual(a.actualSigns,18);assert.strictEqual(b.actualSigns,18);assert.deepEqual(a.orders,b.orders);assert.deepEqual(a.orders,{'16':18});
console.log(a,b);
