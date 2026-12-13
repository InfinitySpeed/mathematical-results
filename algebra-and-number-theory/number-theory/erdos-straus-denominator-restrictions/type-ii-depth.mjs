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


function gcd(a,b){return b?gcd(b,a%b):a;}
const tab=[];for(let P=1;P<=128;P++){
 const L=[]; const Q=4*P-1;
 for(const a of divs(P,1))for(const t of divs(P/a,1)){
  if(gcd(a,t)>1) continue;const h=P/(a*t);
  for(let r=0;r<Q;r++)if((r*t+a)%Q===0)L.push([a,t,h,r]);
 }
 tab[P]=L;
}
let count=0, hist={},maxMissing=[],cov3=0,neither=0;
for(let p=1009;p<=N;p+=24){
 if(mask[p]||!H.has(p%840))continue;
 count++;
 let found=0;
 for(let P=1;P<=128;P++){
  const m=4*P-1;
  for(const [a,t,h,r] of tab[P]){
   if(p%m!==r)continue;
   const b=(p*t+a)/m;
   if(b<a||gcd(a,b)>1)continue;
   const y=p*h*a*t,z=p*h*b*t,x=h*a*b, X=BigInt(x),Y=BigInt(y),Z=BigInt(z);
   if(4n*X*Y*Z!==BigInt(p)*(X*Y+X*Z+Y*Z))throw Error([p,P,a,b,h,t]);
   found=P;break;
  }
  if(found)break;
 }
 hist[found]=(hist[found]||0)+1;
 if(!found&&maxMissing.length<12)maxMissing.push(p);
}
return {count,hist,maxMissing,p3:tab[3],p4:tab[4],p5:tab[5]};


}
const result=census();
if(result.count!==20513||JSON.stringify(result.maxMissing)!=='[2031121,5214049,5309329,9822409]')throw Error('census');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const expected=[[2031121,624,4,12,13,10583,["507984","1267419504","1117758384236"]],[5214049,187,17,11,1,6980,["1305260","975027163","618699054340"]],[5309329,180,3,20,3,22153,["1329180","955679220","1058558088033"]],[9822409,129,1,43,3,57218,["2460374","1267090761","1686055794486"]]];
for(const [p,J,_h,_a,_t,_b,witness] of expected){
 let first=0;
 for(let P=1;P<=J&&!first;P++)for(let a=1;a<=P&&!first;a++)if(P%a===0)for(let t=1;t<=P/a;t++)if(P/a%t===0){
   const b=(p*t+a)/(4*P-1);
   if(Number.isInteger(b)&&b>=a&&gcd(a,b)===1){first=P;break;}
 }
 const [x,y,z]=witness.map(BigInt);
 if(first!==J||4n*x*y*z!==BigInt(p)*(x*y+y*z+z*x))throw Error(p);
}
console.log(JSON.stringify({result,expected}));
