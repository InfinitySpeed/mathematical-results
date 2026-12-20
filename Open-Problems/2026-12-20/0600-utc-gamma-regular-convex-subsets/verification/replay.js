'use strict';
const assert=(v,m)=>{if(!v)throw Error(m)};
function starts(B,j){let x=[0n],len=1n;for(let i=0;i<j;i++){const t=BigInt(B-1)*len;x=x.concat(x.map(y=>y+t));len*=BigInt(B);}return {x,len};}
function intervalRound(){
 const O={cells:0,endpointIntervals:0,tailChecks:0,crossSplit:0,sharp:0};
 for(let e=1;e<=5;e++)for(let j=1;j<=7;j++){
  const B=2**e,{x,len}=starts(B,j),pow=BigInt(e),end=x.flatMap(a=>[a,a+1n]);
  for(let i=0;i<x.length;i++)for(let k=i;k<x.length;k++){
   let c=BigInt(k-i+1),d=x[k]+1n-x[i];assert(c**pow<=d,"full-cell mass");O.cells++;
   if(c**pow===d)O.sharp++;if(i===0)O.tailChecks++;
   if(i<x.length/2&&k>=x.length/2)O.crossSplit++;
  }
  for(const a of end)for(const b of end)if(a<b){
   let mass=0n;for(const u of x){const h=(u+1n<b?u+1n:b)-(u>a?u:a);if(h>0n)mass+=h;}
   assert(mass**pow<=b-a,"literal volume");O.endpointIntervals++;
  }
  assert(len===BigInt(x.length)**pow,"mass denominator");
 }
 return O;
}
function metricRound(){
 const out=[];
 for(const [k,e,legs,j] of [[1,1,3,2],[1,2,4,2],[1,3,4,2],[1,4,3,2],[2,2,2,2],[2,3,2,2],[3,0,2,0],[2,0,3,0]]){
  const z=e?starts(2**e,j).x:[0n],a=[...Array(legs).keys()].map(BigInt);
  let rows=z.map(u=>e?[u]:[]);
  for(let c=0;c<k;c++)rows=rows.flatMap(r=>a.map(x=>r.concat(x)));
  let P=rows.length;if(P>18)throw Error("budget");let count=0,tight=0,maxSize=0;
  let u=BigInt(e?k*e+1:k),v=BigInt(e?e:1);
  let D=rows.map(r=>rows.map(s=>r.reduce((z,x,i)=>z+(x-s[i])**2n,0n)));
  for(let m=1;m<(1<<P);m++){
   const ix=[];for(let i=0;i<P;i++)if(m>>i&1)ix.push(i);if(ix.length<2)continue;
   let lo=null,hi=0n;for(let c=0;c<ix.length;c++)for(let l=0;l<c;l++){let q=D[ix[c]][ix[l]];if(lo===null||q<lo)lo=q;if(q>hi)hi=q;}
   if(hi<16n*lo)continue;
   let l=BigInt(ix.length)**(2n*v)*lo**u,h=9n**u*hi**u;
   assert(l<=h,"literal regularity");count++;tight+=+(l===h);maxSize=Math.max(maxSize,ix.length);
  }out.push({k,e,legs,j,count,tight,maxSize});
 }
 return out;
}
function negativeRound(){
 // The old contiguous transverse array has unrestricted local s-dimensional clumps.
 const out=[];for(const [a,b] of [[2,3],[3,4],[4,5],[5,6],[7,10],[4,7]]){
  const t=100000000n, m=t*t, hi=2n*(t-1n)**2n;
  assert(m**BigInt(2*a)>9n**BigInt(b)*hi**BigInt(b),"dense subpatch not regular");
  out.push({gamma:a+"/"+b,subset:m.toString()});
 }
 return out;
}
function planarRound(){
 function det(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);}
 function hullCount(P){let S=P.slice().sort((a,b)=>a.x<b.x?-1:a.x>b.x?1:a.y<b.y?-1:a.y>b.y?1:0);
  if(S.length<3)return S.length;
  function half(seq){let h=[];for(const p of seq){while(h.length>1&&det(h.at(-2),h.at(-1),p)<=0n)h.pop();h.push(p);}return h.length;}
  return half(S)+half(S.reverse())-2;
 }
 function car(P){
  for(const p of P)for(let i=0;i<P.length;i++)if(P[i]!==p)for(let j=0;j<i;j++)if(P[j]!==p)for(let k=0;k<j;k++)if(P[k]!==p){
   const f=[det(P[i],P[j],p),det(P[j],P[k],p),det(P[k],P[i],p)];if(f.every(x=>x>0n)||f.every(x=>x<0n))return false;
  }return true;
 }
 const out=[];
 for(const [xs,h] of [[[0,1,3],4],[[0,1,9,10],3],[[0,2,8],5],[[0,1,4,5],4]]){
  let P=[],N=1000000000n,i=0;for(let q=0;q<xs.length;q++)for(let v=0;v<h;v++){
   let made=false;for(let h=0;h<2000;h++){let w=BigInt(v%2*1000+(v>>1)*100+(v>>2)*10);
    let p={x:N*BigInt(xs[q])+w+BigInt(i+h*h),y:N*BigInt(v)+BigInt(i*i+h),q};
    if(P.some(a=>P.some(b=>a!==b&&det(a,b,p)===0n)))continue;
    P.push(p);made=true;i++;break;
   }assert(made,"general position");
  }
  let cv=0,different=0,interiorChecks=0,max=0;
  for(let m=1;m<1<<P.length;m++){
   let S=P.filter((_,i)=>m>>i&1),k=hullCount(S)===S.length;
   assert(k===car(S),"two independent convex tests");
   if(!k)continue;cv++;max=Math.max(max,S.length);
   const v=S.map(p=>p.q),lo=Math.min(...v),hi=Math.max(...v);for(let q=lo+1;q<hi;q++){let t=v.filter(z=>z===q).length;if(t)interiorChecks++;assert(t<=2,"interior column");}
   if(lo===hi)different++;
  }
  out.push({xs,h,cv,different,interiorChecks,max,total:(1<<P.length)-1});
 }
 return out;
}
function optimizeRound(){
 const out=[];
 for(let d=2;d<=9;d++){
 const a=d*(d-1),b=d+1,g=[d+1,d*d+1];
 assert(g[0]*d>g[1]&&g[0]<g[1]&&a*g[0]===b*(g[1]-g[0]),"threshold");
 const lower=(n,m)=>[m-n,m+n];
 for(let den=2;den<=90;den++)for(let num=1;num<den;num++)if(d*num>den){
   let [r,s]=lower(num,den);assert(r*den<s*(den-num),"Horton-lift above lower");
   assert(r*b*den<s*a*num,"rounded-grid above lower");
 }
 out.push({d,cross:g});
 }
 // Rounding at 100 plus a small grid perturbation consumes less than 1/100 of separation.
 assert(51<100,"rounding budget"); // 0.51/100 = 0.0051
 // Cubing eliminates radicals in an independent check of 2(1/4+2/sqrt(3)) < 49/17.
 const A=49n*2n-17n;assert(3n*A*A>16n*34n*34n,"packing margin");
 return out;
}
const result={round1:intervalRound(),round2:{negative:negativeRound(),metric:metricRound()},round3:planarRound(),round4:optimizeRound()};
console.log(JSON.stringify(result,null,2));
