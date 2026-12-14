// Node >=18, no dependencies.
const assert=require("node:assert/strict");
const choose=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
function parts(s,start=1){if(!s)return [[]];return Array.from({length:Math.max(0,s-start+1)},(_,i)=>i+start).flatMap(x=>parts(s-x,x).map(t=>[x,...t]));}
function concrete(s){let out=[];for(let v=1;v<=s+1;v++){let l=s+1-v;if(l<=v&&choose(v,2)+l>=1)out.push([v,l,choose(v,2)+l]);}return out;}
let shapeChecks=0, caps={};
for(let s=1;s<=10;s++){const xs=concrete(s);shapeChecks+=xs.length;caps[s]=Math.max(...xs.map(a=>a[2]));assert.equal(caps[s],s*(s+1)/2);}
let partChecks=0;
for(let m of [8,9,10])for(let s=0;s<=(m===8?4:5);s++)for(const p of parts(s)){partChecks++;const t=p.reduce((a,b)=>a+caps[b],0);if(t>=m)assert.ok(m===8?p.join('')==='4':['4','5','14','23'].includes(p.join('')));}
const edges=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
let five=0,six=0,extraEdges=0;
for(let n of [5,6]){
 const e=edges(n);
 for(let mask=0;mask<1<<e.length;mask++){
  const a=e.filter((_,i)=>mask>>i&1);
  if(a.length<(n===5?8:9))continue;
  const d=Array(n).fill(0);for(const [i,j] of a){d[i]++;d[j]++;}
  if(n===6){six++;const p=d.findIndex(x=>x>=3);assert.ok(p>=0&&a.some(([i,j])=>i>=p&&j>=p&&d[i]>=3&&d[j]>=3));continue;}
  five++;assert.ok(Math.min(...d)>=2);assert.ok(a.some(([i])=>i>=1));
  const elig=d.map((x,i)=>[x,i]).filter(([x,i])=>x>=3&&a.some(([u,v])=>u>=i)).map(([x,i])=>i);
  assert.ok(elig.length>=2);
  for(let loop=0;loop<5;loop++){assert.ok(elig.some(i=>i!==loop));extraEdges++;}
  for(let x=0;x<7;x++)for(let y=x;y<7;y++){
   let p=elig.find(p=>x!==y||x!==p);  // degree >=3 and p²<=M
   const other=(p===x?1:0)+(p===y?1:0);
   assert.ok(other<=1&&d[p]+other>=3+other);extraEdges++;
  }
 }
}
let singletonChecks=0,safe={0:0,1:1,2:2,3:2,4:3,5:3,6:3,7:4,8:5,9:6,10:6};
for(const [n,target] of [[8,11],[9,12],[10,14]])for(let m=0;m<=n;m++){
  assert.ok(n+m-safe[m]<=target);singletonChecks++;
}
const eg=(a,b)=>b===0n?[a,1n,0n]:(()=>{const[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]})();
function crt(data){let r=0n,m=1n;for(const [z,d] of data){const[g,u]=eg(m,d);assert.equal(g,1n);r+=m*((z-r)*u%d);m*=d;r=(r%m+m)%m;}return r+m;}
function centralResidue(q,h){return Array.from({length:Number(q)-1},(_,i)=>BigInt(i+1)*q).find(x=>x>h&&q*q-x>h);}
function make(n){
 if(n===9)return {a:[841,899,961,1073,1147,1189,1247,1271,1333],c:155833862424258021n,p:[29,31,37,41,43]}; // prior Paliy witness
 const w=[101,103,107,109,113].slice(0,n/2),q=[131,137],a=w.flatMap(v=>q.map(p=>v*p));
 const h=BigInt(Math.floor(Math.max(...a)/2));
 const data=w.map(BigInt).map(z=>[z,z*z]).concat(q.map(BigInt).map(z=>[centralResidue(z,h),z*z]));
 return {a,c:crt(data),p:w.concat(q)};
}
function main(n){
 const {a,c,p}=make(n),len=Math.max(...a),h=Math.floor(len/2),P=p.map(BigInt);
 const factors=x=>P.map(q=>{let k=0;while(x%q===0n)x/=q,k++;return k});
 const d=P.map((_,j)=>a.reduce((s,v)=>s+factors(BigInt(v))[j],0));
 const z=factors(c);let useHub=1,noHub=0,types=new Map();
 let primes=p.every(q=>Array.from({length:Math.floor(Math.sqrt(q))-1},(_,i)=>i+2).every(t=>q%t));
 assert.ok(primes&&new Set(a).size===n&&a.every(x=>factors(BigInt(x)).reduce((a,b)=>a+b,0)===2));
 let maxima=Array(p.length).fill(0),runs=Array(p.length).fill(null).map(()=>[]);
 for(let k=-h;k<len-h;k++){
  const v=factors(c+BigInt(k)),id=v.join(',');
  if(v.some(Boolean))types.set(id,(types.get(id)||0)+1);
  if(!k)continue;
  assert.ok(v.filter(Boolean).length<=1);
  for(let j=0;j<p.length;j++)if(v[j]){maxima[j]=Math.max(maxima[j],v[j]);runs[j].push(v[j]);}
 }
 for(let j=0;j<p.length;j++){
  const r=runs[j].sort((a,b)=>b-a); const greedy=t=>{let k=0;while(t>0){assert.ok(k<r.length);t-=r[k++];}return k;};
  useHub+=greedy(d[j]-z[j]);noHub+=greedy(d[j]);
 }
 // Independent capped-state minimum cover: keep only as many copies per type as total demand.
 let dp=new Map([[d.map(()=>0).join(','),0]]);
 for(const [t,count] of types){const a=t.split(',').map(Number);for(let i=0;i<Math.min(count,d.reduce((a,b)=>a+b,0));i++){
   const prev=[...dp];for(const [s,k] of prev){const q=s.split(',').map((x,j)=>Math.min(d[j],+x+a[j])).join(',');dp.set(q,Math.min(dp.get(q)??Infinity,k+1));}
 }}
 const target={8:11,9:12,10:14}[n];assert.equal(Math.min(useHub,noHub),target);assert.equal(dp.get(d.join(',')),target);
 return {n,a,center:c.toString(),len,withHub:useHub,withoutHub:noHub,states:dp.size};
}
console.log(JSON.stringify({shapeChecks,partChecks,five,six,extraEdges,singletonChecks,witnesses:[8,9,10].map(main)},null,2));
