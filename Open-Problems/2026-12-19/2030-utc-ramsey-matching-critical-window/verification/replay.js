const result=(()=>{
const assert=(ok,m)=>{if(!ok)throw Error(m)};
const pc=x=>{let s=0;while(x){x&=x-1;s++}return s;};
const n=6,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let roots=0,valid=0,shift=0,marker=Array.from({length:3},()=>Array(6).fill(0));
for(let m=0;m<1<<E.length;m++){
 const a=Array(n).fill(0);E.forEach(([i,j],k)=>{if(m>>k&1){a[i]|=1<<j;a[j]|=1<<i}});
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const t=pc(a[i]&a[j]), mark=(a[i]>>j)&1;roots++;marker[0][t]++;marker[1][t]+=mark;
  if(mark&&t>=3){valid++;const C=[];for(let k=0;k<n&&C.length<3;k++)if((a[i]&a[j])>>k&1)C.push(k);
   const other=[0,1,2,3,4,5].find(k=>k!==i&&k!==j&&!C.includes(k));let cols=[[],[]];
   E.forEach(([u,v],k)=>{if(!(m>>k&1)){if(u===other||v===other)cols[0].push([u,v]);else{assert(C.includes(u)&&C.includes(v),'colour');cols[1].push([u,v]);}}});
   for(const c of cols)for(const e of c)for(const f of c)assert(e.some(x=>f.includes(x)),'matching');
  }
  for(let k=0;k<n;k++)if(k!==i&&k!==j){const t2=pc(a[i]&a[j]&~(1<<k));assert(t-t2===0||t-t2===1,'delete');assert(mark===((a[i]&~(1<<k))>>j&1),'marker');shift++;}
 }
}
for(let t=0;t<=4;t++)assert(marker[0][t]===2*marker[1][t],'independence');
let splits=0,naive=0,minGap=Infinity;
for(let s=2;s<=40;s++)for(let l=1;l<s;l++)for(let a=1;a<40;a++){
 const x=BigInt(a),y=40n,M=x**BigInt(s-l)*(y**BigInt(l)-x**BigInt(l)),N=y**BigInt(s)-x**BigInt(s);
 assert(BigInt(s)*M<BigInt(l)*N,'rho');
 const rho=Number(M)/Number(N),u=Math.sqrt(2*s),v=Math.sqrt(2*l),k=Math.sqrt(rho);
 const opt=Math.min(v,2*u*k/(1+rho)),g=opt*opt/2+(u-k*opt)**2/(1-rho)-(2*s-l);
 assert(g>0,'truncated gap');minGap=Math.min(minGap,g);naive+=2*s/(1+rho)<=2*s-l;splits++;
}
function tail(N,q,k){
 let z=0;const j=Math.min(k,N-k);for(let i=1;i<=j;i++)z+=Math.log((N-j+i)/i);
 let p=Math.exp(z+k*Math.log(q)+(N-k)*Math.log1p(-q)),sum=p;
 for(let i=k;i<N;i++){p*=((N-i)/(i+1))*q/(1-q);sum+=p;if(p<sum*1e-14)break;}
 return sum;
}
let tests=0,report=[],improve=0;
for(let r of [2,3,5,9,16])for(let s of [1,2,r,r+1].filter((v,i,a)=>a.indexOf(v)===i))for(let x of [-2,0,2]){
 let errors=[];const a=2/(r+1),q0=a**(1/s),p0=1-q0,sd=Math.sqrt(a*(1-a)),d=s*q0**(s-1),logFac=Array.from({length:s},(_,j)=>Math.log(j+1)).reduce((x,y)=>x+y,0),lg=s*(s-1)/2*Math.log(q0);
 for(let m of [100,1000,10000]){
  const n=(r+1)*m-r+s,A=Math.sqrt(2*s*Math.log(n)),z=A+(x+lg-logFac-Math.log(A*Math.sqrt(2*Math.PI)))/A,p=p0+sd*z/(d*Math.sqrt(n)),q=1-p;
  const B=Array.from({length:s},(_,j)=>Math.log((n-j)/(j+1))).reduce((x,y)=>x+y,0),lambda=Math.exp(B+s*(s-1)/2*Math.log(q))*tail(n-s,q**s,2*m-1);
  assert(lambda>0&&Number.isFinite(lambda),'tail');
  errors.push(Math.log(lambda)+x);tests++;
 }
 improve+=Math.abs(errors[2])<Math.abs(errors[0]);if(r===2)report.push([s,x,errors]);
}
let calibrated=0, monotone=0, examples=[];
for(let r of [2,3,5,9])for(let s of [1,2,r,r+1].filter((v,i,a)=>a.indexOf(v)===i))for(let m of [100,1000,10000]){
 const n=(r+1)*m-r+s,a=2/(r+1),q0=a**(1/s),p0=1-q0,B=Array.from({length:s},(_,j)=>Math.log((n-j)/(j+1))).reduce((x,y)=>x+y,0);
 const C=p=>{const q=1-p;return Math.exp(B+s*(s-1)/2*Math.log(q))*tail(n-s,q**s,2*m-1)};
 const out=[];
 for(let x of [-2,0,2]){let lo=p0,hi=Math.min(.99,p0+.25);for(let z=0;z<48;z++){let mid=(lo+hi)/2;if(C(mid)>Math.exp(-x))lo=mid;else hi=mid;} const p=(lo+hi)/2;assert(Math.abs(Math.log(C(p))+x)<1e-8,'calibration');out.push(p);calibrated++;}
 assert(out[0]<out[1]&&out[1]<out[2],'window orientation');monotone++;if(r===2&&s===2&&m===10000)examples.push({n,p0,centres:out});
}
return {calibrated,monotone,examples,graphs:1<<E.length,roots,valid,shift,marker,splits,naive,minGap,tests,improve,report};

})();
console.log(JSON.stringify(result,null,2));
