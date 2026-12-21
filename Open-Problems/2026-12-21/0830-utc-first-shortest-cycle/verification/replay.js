// Run with Node.js. The finite experiments do not substitute for the proof.
const A=require("node:assert/strict");
const factorial=n=>n<=1?1n:BigInt(n)*factorial(n-1);
const cnt=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
function allCycles(n,E){
 const G=Array.from({length:n},()=>[]);E.forEach(([u,v],i)=>{G[u].push([v,i]);G[v].push([u,i])});
 let C=new Set();
 function dfs(s,v,B,M,d){for(let [z,e] of G[v]){if(z===s&&d>=2)C.add(M|(1<<e));else if(z>s&&!(B&(1<<z)))dfs(s,z,B|(1<<z),M|(1<<e),d+1);}}
 for(let v=0;v<n;v++)dfs(v,v,1<<v,0,0);
 return [...C].sort((a,b)=>cnt(a)-cnt(b));
}
function forest(n,E,M){
 const P=Array.from({length:n},(_,i)=>i);
 const rep=u=>P[u]===u?u:rep(P[u]);
 for(let i=0;i<E.length;i++)if(M>>i&1){
  let [u,v]=E[i],x=rep(u),y=rep(v);if(x===y)return false;P[x]=y;
 }
 return true;
}
let graphs=0,short=0,other=0,leaves=0,partition=0;
for(let n=3;n<=5;n++){
 let KE=[];for(let u=0;u<n;u++)for(let v=0;v<u;v++)KE.push([v,u]);
 for(let m=0;m<1<<KE.length;m++){
  const E=KE.filter((_,i)=>m>>i&1),C=allCycles(n,E),M=E.length;
  if(!C.length)continue;
  graphs++;const g=cnt(C[0]),sum=new Map(C.map(c=>[c,0n]));
  for(let f=0;f<1<<M;f++){
   if(!forest(n,E,f))continue;leaves++;
   const w=factorial(cnt(f))*factorial(M-cnt(f)-1);
   for(let c of C)if(cnt(c&~f)===1)sum.set(c,sum.get(c)+w);
  }
  A.equal([...sum.values()].reduce((a,b)=>a+b,0n),factorial(M));partition++;
  for(let c of C)if(cnt(c)===g){
   A(sum.get(c)*32n*BigInt(n)**4n>=factorial(M));short++;
  }else other++;
 }
}
function theta(lengths){
 let n=2;const E=[],P=[];
 for(let l of lengths){
  let p=[0];for(let j=1;j<l;j++)p.push(n++);p.push(1);P.push(p);
  for(let j=1;j<p.length;j++)E.push([p[j-1],p[j]]);
 }
 return {n,E,P};
}
function enumStructural(n,E,C,gg=C.length){
 let h=gg-Math.floor(C.length/2),t=Math.floor((h-1)/2),r=h-1;
 const G=Array.from({length:n},()=>[]),marks=new Set(C),cedge=new Set();
 for(let i=0;i<C.length;i++)cedge.add([C[i],C[(i+1)%C.length]].sort((a,b)=>a-b).join(","));
 for(let [u,v] of E)if(!cedge.has([Math.min(u,v),Math.max(u,v)].join(","))){G[u].push(v);G[v].push(u);}
 const ears=[], attach=new Map();
 function go(path,seen){
  const u=path.at(-1), l=path.length-1;
  if(l>0&&marks.has(u)){if(u>path[0])ears.push(path);return;}
  if(l>0&&l<=t){let k=u;if(attach.has(k))A.equal(attach.get(k),path.join(","));else attach.set(k,path.join(","));}
  for(let v of G[u])if(!seen.has(v)){let next=new Set(seen);next.add(v);go([...path,v],next);}
 }
 for(let s of C)go([s],new Set([s]));
 const tuples=new Set();for(let ear of ears){
   let l=ear.length-1;A(l>=h);
   if(t===0)continue;
   for(let q of [ear,[...ear].reverse()]){
     let traj=[];for(let i=t;i<l-t;i+=r)traj.push(q[i]);traj.push(q[l-t]);
     let k=traj.join(",");A(!tuples.has(k));tuples.add(k);
   }
 }return ears.length;
}
let thetaCount=0,ears=0;
for(let a=2;a<=12;a++)for(let b=a;b<=14;b++)for(let c=b;c<=15;c++){
 let {n,E,P}=theta([a,b,c]);
 let C=P[0].concat(P[1].slice(1,-1).reverse());ears+=enumStructural(n,E,C);thetaCount++;
}
let analytic=0;
for(let h=3;h<=600;h++)for(let n of [2*h-1,2*h,16*h,50000]){
 let p=Math.pow(1/(4*n*n),1/h),r=h-1,t=Math.floor((h-1)/2),g=2*h-1;
 A(4*t>=h&&r>=2*h/3);
 const q=n*p**r;A(q<.6);
 const B=(n*n*p**h+n**3*p**(h+2*t)/(1-q))/2
    +(n**3*p**g+n**4*p**(3*r+1)/(1-q))/(2*g);
 A(B<.5);analytic++;
}
let literal=0;
for(let n=3;n<=5;n++){
 let KE=[];for(let u=0;u<n;u++)for(let v=0;v<u;v++)KE.push([v,u]);
 const examples= n===5?[KE.filter(([a,b])=>(a<2)!==(b<2)),KE]:[KE];
 for(let E of examples){
  const C=allCycles(n,E),P=E.map((_,i)=>i);
  if(E.length>7)continue;const acc=new Map(C.map(c=>[c,0]));
  const gen=(i,m)=>{
   if(!forest(n,E,m)){let x=C.filter(c=>(m&c)===c);A.equal(x.length,1);acc.set(x[0],acc.get(x[0])+Number(factorial(E.length-i)));return;}
   if(i===E.length)return;
   for(let k=i;k<E.length;k++){[P[i],P[k]]=[P[k],P[i]];gen(i+1,m|1<<P[i]);[P[i],P[k]]=[P[k],P[i]];}
  };gen(0,0);
  A.equal([...acc.values()].reduce((a,b)=>a+b,0),Number(factorial(E.length)));literal++;
 }
}
let longer=0, extraEars=0; for(let a=2;a<=9;a++)for(let b=a;b<=11;b++)for(let c=b+1;c<=16;c++){
 const {n,E,P}=theta([a,b,c]);if(a+b-Math.floor((a+c)/2)<3)continue;
 const C=P[0].concat(P[2].slice(1,-1).reverse());extraEars+=enumStructural(n,E,C,a+b);longer++;
}
const den=(a,b)=>a%b===0n?b:den(b,a%b);let num=0n,dd=1n;
// Exact integral of 1+u+u^2/2; coefficients with denominator 72.
const cf=[72n,72n,72n,60n,33n,12n,4n];
for(let i=0;i<cf.length;i++){const j=BigInt(i), d=72n*(j+4n)*(j+5n);num=num*d+64n*cf[i]*dd;dd*=d;let g=den(num,dd);num/=g;dd/=g;}
A(num>8n*dd);
console.log({longer,extraEars,integral:String(num)+'/'+String(dd),graphs,short,other,leaves,partition,thetaCount,ears,analytic,literal});
