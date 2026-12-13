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
function affine(p,A,sign,checked){
 const n=A*p+sign,M=4*A;
 for(const s of divs(n,1)){
  if(s<2||s>=n||s%M!==(3*A-sign))continue;
  const c=(s+sign)/A;
  if(c<3||c>=p||checked.has(c))continue;
  checked.add(c);
  if(sign===1&&((p+c)/4)%s===0)return [c,2,s*((p+c)/4)]; 
  const f=fixed(p,c);
  if(f)return [c,...f];
 }
}
function exact(p,c,typ,a){
 let P=BigInt(p),C=BigInt(c),X=(P+C)/4n,A=BigInt(a),Y,Z;
 if(typ==1){let K=X*X/A;Y=(K+P*X)/C;Z=(P*P*A+P*X)/C;}
 else {Y=P*(A+X)/C;Z=P*(X*X/A+X)/C;}
 if(4n*X*Y*Z!==P*(Y*Z+X*Z+X*Y))throw Error("bad "+[p,c,typ,a]);
 return [X,Y,Z].map(String);
}
let binary=0,count=0,plusOnly=0,solved=0,levels={},ex={},histA={},remaining=[];
for(let p=1009;p<=N;p+=24){
 if(mask[p]||!H.has(p%840))continue;
 count++;
 let done=false;
 const checked=new Set;
 for(let b=4;(p-1)%b===0;b*=2){checked.add(b-1);if(fixed(p,b-1)){done=true;break;}}
 if(done){binary++;continue;}
 for(let A=1;A<=64;A++){
  for(const s of [1,-1]){
   const ans=affine(p,A,s,checked);
   if(ans){let [c,t,a]=ans;let triple=exact(p,c,t,a);solved++;if(s===1)plusOnly++;
   histA[A]=(histA[A]||0)+1;
   ex[A+":"+s]??=[p,c,t,a,triple];done=true;break;}
  }
  if(done)break;
 }
 if(!done)remaining.push(p);
}
return {count,binary,solved,plusOnly,histA,remaining:remaining.slice(0,20),remainingCount:remaining.length,ex:Object.fromEntries(Object.entries(ex).slice(0,20))};

}
const result=census();
if(result.count!==20513||result.binary!==15484||result.solved!==5029||result.remainingCount!==0)throw Error(JSON.stringify(result));
console.log(JSON.stringify(result));
