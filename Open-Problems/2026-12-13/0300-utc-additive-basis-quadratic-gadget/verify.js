const ck=x=>{if(!x)throw Error("check failed")};
function prime(p){
 let m=x=>((x%p)+p)%p,chi=Array(p).fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[m(x*x)]=1;
 function pow(x,n){let z=1;for(;n;n=Math.floor(n/2),x=m(x*x))if(n%2)z=m(z*x);return z}
 return {q:p,p,chi,add:(a,b)=>m(a+b),neg:a=>m(-a),mul:(a,b)=>m(a*b),inv:x=>pow(x,p-2),n:x=>m(x)};
}
function slopes(F){
 const {q,p,chi,add,neg,mul,inv,n}=F;let w;
 const ban=[neg(n(1)),neg(n(3))];if(p!==3)ban.push(neg(inv(n(3))));
 for(let x=1;x<q;x++)if(chi[x]===-1&&!ban.includes(x)){w=x;break;}
 if(w===undefined)throw Error("no Tang parameter");
 return [n(1),w,mul(mul(n(2),w),inv(add(n(1),w)))];
}
function homogeneous(F,a){
 const {q,chi,add,neg,mul}=F;const R=[];
 const pairs=a.flatMap(x=>a.map(y=>[add(x,y),mul(x,y)]));ck(pairs.every(([A])=>A!==0));
 for(const unit of [false,true]){
  let min=q,max=0,H=new Map;
  for(let y=0;y<q;y++){
   let c=pairs.reduce((s,[A,B])=>s+1+chi[add(mul(A,y),unit?neg(B):0)],0);
   if(!unit&&y===0)c-=a.length*a.length-1;
   if(unit&&a.includes(y))c-=2*(a.length-1);
   min=Math.min(min,c);max=Math.max(max,c);H.set(c,(H.get(c)||0)+1);
  }
  R.push({unit,min,max,hist:[...H].sort((a,b)=>a[0]-b[0])});
 }
 return {q,a,min:Math.min(...R.map(x=>x.min)),max:Math.max(...R.map(x=>x.max)),fibers:R};
}
function literal(F,graphs){
 const {q,add,mul}=F,points=[],S=new Set,R=new Uint32Array(q*q);
 for(let [a,b,c] of graphs)for(let x=0;x<q;x++){
  let y=add(add(mul(a,mul(x,x)),mul(b,x)),c),id=x*q+y;if(!S.has(id)){S.add(id);points.push([x,y]);}
 }
 for(let [a,b] of points)for(let [c,d] of points)R[add(a,c)*q+add(b,d)]++;
 let min=3*q,max=0;for(let x of R){min=Math.min(min,x);max=Math.max(max,x);}
 return {min,max,R,points:points.length};
}
function primeTests(){
 const R=[];for(let p=11;R.length<50;p+=2){
  let yes=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){yes=false;break;}if(!yes)continue;
  const F=prime(p),A=slopes(F),x=homogeneous(F,A),y=literal(F,A.map(a=>[a,0,0]));
  ck(x.min===y.min&&x.max===y.max&&x.min>0&&x.max<=16);
  const h=y.R.slice(p,2*p),J=new Map;for(let z of h)J.set(z,(J.get(z)||0)+1);
  ck(JSON.stringify([...J].sort((a,b)=>a[0]-b[0]))===JSON.stringify(x.fibers[1].hist));
  R.push({...x,points:y.points,pairChecks:y.points*y.points});
 }return R;
}

function field3(d){
 const q=3**d;
 const mod=x=>((x%3)+3)%3;
 function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
 const digits=(u,k)=>Array.from({length:k},(_,i)=>Math.floor(u/3**i)%3);
 function sub(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)-(b[i]||0))));}
 function rem(a,b){a=a.slice();for(let t=a.length-1;t>=b.length-1;t--){let c=mod(a[t]*b.at(-1));for(let j=0;j<b.length;j++)a[t-b.length+1+j]=mod(a[t-b.length+1+j]-c*b[j]);}return trim(a);}
 function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a;}
 function mulpoly(a,b,f){const v=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]=mod(v[i+j]+a[i]*b[j]);return rem(v,f);}
 function irred(f){const X=[0,1];let z=X;
  for(let k=1;k<=d;k++){
   z=mulpoly(mulpoly(z,z,f),z,f);
   if(k<=Math.floor(d/2)&&gcd(sub(z,X),f).length>1)return false;
  }
  return sub(z,X).length===0;
 }
 let f;for(let x=1;x<q;x++)if(x%3){const z=[...digits(x,d),1];if(irred(z)){f=z;break;}}
 if(!f)throw Error("no field polynomial");
 const int=a=>a.reduce((x,b,i)=>x+b*3**i,0),P=Array.from({length:q},(_,i)=>digits(i,d));
 const mulSlow=(x,y)=>int(mulpoly(P[x],P[y],f));
 let log,exp,g;
 for(let a=2;a<q;a++){
  let M=new Int32Array(q).fill(-1),L=new Int32Array(q-1),x=1,i=0;
  for(;i<q-1&&M[x]<0;i++){if(!x)break;M[x]=i;L[i]=x;x=mulSlow(x,a);}
  if(i===q-1&&x===1){log=M;exp=L;g=a;break;}
 }
 if(!log)throw Error("no primitive element");
 const chi=Array.from({length:q},(_,a)=>a===0?0:log[a]%2?-1:1);
 function add(a,b){let x=0;for(let i=0;i<d;i++)x+=mod(P[a][i]+P[b][i])*3**i;return x;}
 const neg=Array.from({length:q},(_,a)=>int(P[a].map(i=>mod(-i))));
 return {q,p:3,f,g,chi,add,neg:a=>neg[a],mul:(a,b)=>a&&b?exp[(log[a]+log[b])%(q-1)]:0,inv:a=>exp[(q-1-log[a])%(q-1)],n:mod};
}
function powers(){
 const R=[];for(let d=2;d<=9;d++){
  const F=field3(d),A=slopes(F),r=homogeneous(F,A);ck(r.min>0&&r.max<=14);
  if(d<=4){const l=literal(F,A.map(a=>[a,0,0]));ck(l.min===r.min&&l.max===r.max);}
  R.push({...r,d,poly:F.f,g:F.g,literal:d<=4});
 }return R;
}
function homogeneousFast(F,A,early=Infinity){
 const {q,chi,add,neg,mul}=F;
 const pairs=A.flatMap(x=>A.map(y=>[add(x,y),mul(x,y),x]));
 let min=q,max=0;
 for(const h1 of [false,true])for(let y=0;y<q;y++){
  let c=0;
  for(const [a,b,x] of pairs){
   if(a===0)c+=h1&&x!==0?1:y===0?q:0;
   else c+=1+chi[add(mul(a,y),h1?neg(b):0)];
  }
  if(!h1&&y===0)c-=A.length*A.length-1;
  if(h1&&A.includes(y))c-=2*(A.length-1);
  if(c===0||c>early)return {cover:false,cut:true};
  min=Math.min(min,c);max=Math.max(max,c);
 }
 return {cover:true,min,max};
}
function exhaustivePrimes(L=113){
 const R=[];
 for(let p=3;p<=L;p+=2){
  let yes=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){yes=false;break;}if(!yes)continue;
  const F=prime(p);let best=Infinity,witness=null,tried=0;
  const take=A=>{tried++;const r=homogeneousFast(F,A,best);if(r.cover&&r.max<best){best=r.max;witness=A;}};
  take([1]);
  for(let a=0;a<p;a++)if(a!==1){take([1,a]);for(let b=a+1;b<p;b++)if(b!==1)take([1,a,b]);}
  const z=literal(F,witness.map(a=>[a,0,0]));ck(z.min>0&&z.max===best);
  R.push({p,best,witness,tried,pairs:z.points*z.points});
 }
 return R;
}
function twists(){
 const R=[];
 for(const F of [...[11,13,17,19,23,29,31,37,43,101].map(prime),...[2,3,4,5].map(field3)]){
  const A=slopes(F),w=A[1];
  for(const lam of [1,w]){
   const L=A.map(a=>[a,0,F.mul(lam,F.inv(a))]),r=literal(F,L);
   ck(r.min>=2&&r.max<=(F.p===3?14:16));if(F.p===3&&F.chi[lam]===1)ck(r.min===4&&r.max===14);
   const n=A.map(a=>F.mul(lam,F.inv(a))),how=[0,0,0,0];
   for(let x=0;x<F.q;x++){const B=L.map(([a,b,c])=>F.add(F.mul(a,F.mul(x,x)),c));
    ck(new Set(B).size>=2);how[new Set(B).size]++;
   }
   R.push({q:F.q,lam,sign:F.chi[lam],a:A,offset:n,min:r.min,max:r.max,overlaps:how[2],points:r.points,pairChecks:r.points*r.points});
  }
 }return R;
}
function certifyPowers(){
 const d=6, arr=[];
 for(let [i,r,target,after] of [[2,4,10,3],[3,3,5,4]]){
  const expect=r*d-(2*i)*(r-1)-(r-2);
  ck(expect===target);ck(r*(d-after)>Math.max(target,r*(r-2)));
  arr.push({i,r,expect,bExponent:[expect,r],after,survivorExponent:d-after,positiveGap:[r*(d-after)-expect,r]});
 }
 ck(3*d-2*4*(3-1)===2&&4*d-2*4*(4-1)===0);
 ck(10100n-223n>0n&&(10100n-223n)**2n>98n**2n*10100n);
 ck(10100n-671n>0n&&(10100n-671n)**2n>34n**2n*10100n);
 const oldSelf=18n**16n,newSelf=16n**6n,oldCarry=2n**32n,newCarry=2n**12n;
 return {arr,terminalMoments:[2,0],ambient:[32,12],oldSelf:String(oldSelf),newSelf:String(newSelf),oldCarry:String(oldCarry),newCarry:String(newCarry)};
}
function exactGeometry(){
 const R=[];
 for(const p of [11,13,17,19,23,31,43]){
  const F=prime(p),S=slopes(F),ratio=new Set(S.flatMap(a=>S.map(b=>F.mul(b,F.inv(a))))).size;
  const P=BigInt(p),inj=(P**4n-1n)*(P**4n-P),rank2=(P*P-1n)*(P*P-P);
  const bad=rank2*(1n+P*(1n+(P-1n)*BigInt(ratio)));
  ck(bad*P**4n<inj*2n*(1n+9n*P*P));
  let rank1=0,rankTwo=0,max=0,worst=[];
  function calc(vectors,ss,tt){
   let n=0;const [X,Y,Z,W]=vectors;
   const app=([a,b,c],u,v)=>(a*u+b*v+c)%p;
   const accept=(x,y,s)=>S.some(a=>(a*x*x+s)%p===y);
   for(let u=0;u<p;u++)for(let v=0;v<p;v++)if(accept(app(X,u,v),app(Y,u,v),ss)&&accept(app(Z,u,v),app(W,u,v),tt))n++;
   ck(n<=36);if(n>max){max=n;worst=[vectors,ss,tt];}
  }
  for(let j=0;j<80;j++){
   let a=j%p,b=(j*11+2)%p,c=(j*13+1)%p,d=(j*17+3)%p;
   if(b||S.every(x=>S.every(y=>(d*x-y*a*a)%p!==0))){
    calc([[1,0,0],[0,1,0],[a,b,j%p],[c,d,(j*7)%p]],(j*5)%p,(j*9)%p);rankTwo++;
   }
   const first=j%2?[[1,0,j%p],[c,0,b]]:[[0,0,j%p],[1,0,c]];
   const second=j%2?[[d,1,c],[1,0,a]]:[[1,0,b],[d,1,c]];
   calc([...first,...second],(j*5)%p,(j*9)%p);rank1++;
  }
  R.push({p,ratio,bad:String(bad),inj:String(inj),rank1,rankTwo,max,worst});
 }
 return R;
}
function tiltControls(){
 const out=[];
 for(let p of [11,13,17]){
  const F=prime(p),A=slopes(F).map(x=>F.neg(x));
  for(let r of [3,4]){
   let cases=0,poss=0;
   for(let j=0;j<40;j++){
    let x=Array.from({length:r},(_,i)=>(j*i*i+3*i+j)%p),M=new Set;
    for(let a of A)for(let b=0;b<p;b++){
     let V=x.map(t=>(a*t*t+b*t)%p),y=V.slice(1).map(k=>(k-V[0]+p)%p);
     M.add(y.join());
    }
    for(let n=0;n<p**(r-1);n++){
     const y=Array.from({length:r-1},(_,i)=>Math.floor(n/p**i)%p);
     let hit=A.some(a=>Array.from({length:p},(_,b)=>b).some(b=>y.every((z,i)=>(((a*(x[i+1]**2-x[0]**2)+b*(x[i+1]-x[0]))%p+p)%p)===z)));
     ck(hit===M.has(y.join()));
    }
    ck(M.size<=3*p);cases++;poss+=M.size;
   }
   out.push({p,r,cases,checkedVerticalTuples:cases*p**(r-1),possible:poss});
  }
 }
 return out;
}

function largeControls(){
 const v=[];for(let p=10101;v.length<12;p+=2){let is=true;for(let i=3;i*i<=p;i+=2)if(p%i===0){is=false;break;}if(!is)continue;
 const F=prime(p),r=homogeneous(F,slopes(F));ck(r.max===16&&r.min>0);v.push(r);}
 return v;
}
function run(){
 return {primes:primeTests(),powers:powers(),exhaustive:exhaustivePrimes(),twists:twists(),powersAudit:certifyPowers(),terminal:exactGeometry(),tilts:tiltControls(),large:largeControls()};
}
if(typeof process!=="undefined"&&process.argv[1]?.endsWith("verify.js"))console.log(JSON.stringify(run(),null,2));
