function census(){

const N=1e7,mask=new Uint8Array(N+1),H=new Set([1,121,169,289,361,529]),pr=[];
for(let n=2;n<=N;n++)if(!mask[n]){if(n<=32000)pr.push(n); if(n*n<=N) for(let j=n*n;j<=N;j+=n)mask[j]=1;}
function divs(x,k){
 let D=[1];
 for(const p of pr){
  if(p*p>x) break;
  if(x%p)continue;
  const B=[...D];let e=0,t=1;
  do{x/=p;e++;}while(x%p===0);
  for(let j=1;j<=e*k;j++){t*=p;for(const z of B)D.push(z*t);}
 }
 if(x>1){
  const B=[...D];let t=1;for(let j=1;j<=k;j++){t*=x;for(const z of B)D.push(z*t);}
 }
 return D;
}
function fixed(p,c){
 const x=(p+c)/4,L=divs(x,2);
 for(const a of L){
  if((4*a+1)%c===0)return [1,a];
  if((a+x)%c===0)return [2,a]
 }
}

function F(p,c){
 const x=(p+c)/4, L=divs(x,2), P=BigInt(p), C=BigInt(c), X=BigInt(x);
 for(const a of L){
  // Test actual candidates from the two-factor identity via the complementary divisor.
  if((a+p*x)%c===0){
   const b=x*x/a, y=(BigInt(a)+P*X)/C,z=(P*P*BigInt(b)+P*X)/C;
   if(4n*X*y*z!==P*(y*z+X*z+X*y))throw Error('I');
   return true;
  }
  if((a+x)%c===0){
   const b=x*x/a,y=P*(BigInt(a)+X)/C,z=P*(BigInt(b)+X)/C;
   if(4n*X*y*z!==P*(y*z+X*z+X*y))throw Error('II');
   return true;
  }
 }
 return false;
}
let baseline=0, unc=0, hist={},maxShift=[0,0], comparisons=[0,0,0,0],cap=[7,31,63,127];
for(let p=1009;p<=N;p+=24){
 if(mask[p]||!H.has(p%840))continue;
 let success=false;
 for(let c=3;(p-1)%(c+1)===0;c=2*c+1)if(F(p,c)){success=true;break;}
 if(success){baseline++;continue;}
 let c0=3;while(!F(p,c0))c0+=4;
 for(let i=0;i<cap.length;i++) if(c0<=cap[i])comparisons[i]++;
 if(c0>maxShift[1])maxShift=[p,c0];
 let found=false;
 for(let A=1;A<=32;A++){
  for(const ep of [1,-1]){
   const n=A*p+ep;
   for(const u of divs(n,1)){
    const c=(n/u+ep)/A;
    if(c>=3&&c<p&&c%4===3&&F(p,c)){found=true;break;}
   }
   if(found)break;
  }
  if(found){hist[A]=(hist[A]||0)+1;break;}
 }
 if(!found)unc++;
}
return {baseline,unc,hist,maxShift,comparisons};
}
const result=census();
if(result.baseline!==15484||result.unc!==0||JSON.stringify(result.hist)!=='{"1":4986,"2":19,"3":11,"4":8,"5":3,"6":1,"7":1}')throw Error(JSON.stringify(result));
console.log(JSON.stringify(result));
