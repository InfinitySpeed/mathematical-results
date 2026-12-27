
"use strict";
function assert(x,s){if(!x)throw Error(s)}
function mod(x,q){return ((x%q)+q)%q}
function rank(rows,q,n){const a=rows.map(r=>r.slice());let p=0;
 for(let j=0;j<n&&p<a.length;j++){let i=p;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[p],a[i]]=[a[i],a[p]];
 let u=1;while(mod(u*a[p][j],q)!==1)u++;for(let z=j;z<n;z++)a[p][z]=mod(u*a[p][z],q);
 for(i=p+1;i<a.length;i++){let c=a[i][j];if(c)for(let z=j;z<n;z++)a[i][z]=mod(a[i][z]-c*a[p][z],q)}
 p++}return p}
function* tuples(q,n){let v=Array(n).fill(0);for(let t=0;t<q**n;t++){yield v.slice();let j=0;while(j<n&&++v[j]===q){v[j]=0;j++}}}
function* rrefs(q,n,d){let piv=[];
 function* recur(j){if(piv.length===d){
  const A=Array.from({length:d},()=>Array(n).fill(0));let cells=[];
  for(let i=0;i<d;i++){A[i][piv[i]]=1;for(let k=piv[i]+1;k<n;k++)if(!piv.includes(k))cells.push([i,k])}
  for(let vals of tuples(q,cells.length)){for(let i=0;i<cells.length;i++)A[cells[i][0]][cells[i][1]]=vals[i];yield A.map(x=>x.slice())}
  return}
  for(let k=j;k<=n-(d-piv.length);k++){piv.push(k);yield*recur(k+1);piv.pop()}
 }yield*recur(0)}
function rows(v,u,w){return Array.from({length:w},(_,i)=>v.slice(i*u,(i+1)*u))}
function vecLine(v,q){let j=v.findIndex(x=>x!==0);if(j<0)return null;let i=1;while(mod(i*v[j],q)!==1)i++;return v.map(x=>mod(x*i,q)).join(",")}
function examine(T,u,w,q,full=true){
 let K=T.flatMap(t=>rows(t,u,w));if(rank(K,q,u)!==u)return {valid:false};
 let lines=new Set(),one=[];
 for(let cs of tuples(q,T.length)){
  if(!cs.some(Boolean))continue;
  let h=Array(u*w).fill(0);for(let i=0;i<T.length;i++)for(let j=0;j<h.length;j++)h[j]=mod(h[j]+cs[i]*T[i][j],q);
  let a=rows(h,u,w);if(rank(a,q,u)!==1)continue;
  let c=Array.from({length:w},(_,i)=>a[i][a.find(r=>r.some(Boolean)).findIndex(Boolean)]);
  lines.add(vecLine(c,q));one.push(cs);
 }
 let valid=lines.size===(q**w-1)/(q-1);return {valid,rankOneSpan:rank(one,q,T.length),lines:lines.size}
}
function gl(q,n){let t=1n;for(let i=0;i<n;i++)t*=BigInt(q**n-q**i);return t}
function choose(q,n,d){let a=1n,b=1n;for(let i=0;i<d;i++){a*=BigInt(q**n-q**i);b*=BigInt(q**d-q**i)}return Number(a/b)}
let census=[],total=0,valid=0;
for(let q of [2,3])for(let u of [1,2,3])for(let w of [1,2,3]){
 if(u*w>6)continue;
 for(let d=1;d<=u*w;d++){
 if(q===3&&u*w===6&&d!==3)continue;
 let n=0,good=0,types={};
 for(let T of rrefs(q,u*w,d)){
 n++;let r=examine(T,u,w,q);if(r.valid){good++;types[r.rankOneSpan]=(types[r.rankOneSpan]||0)+1}
 }
 assert(n===choose(q,u*w,d),"bad RREF count");
 let feasible=w<=d&&d<=u*w&&u<=1+w*(d-w);
 assert(!!good===feasible,JSON.stringify({q,u,w,d,n,good,feasible}));
 let num=BigInt(good)*gl(q,d)*BigInt(q-1),den=gl(q,u)*gl(q,w);
 assert(num%den===0n,"noninteger orbit count");
 let c=Number(num/den);
 if(d===3&&u===2&&w===2)assert(c===(q*q+q+1)*(q*q+q)+q*q*(q**3-1),"d3 u2 count");
 if(d===3&&u===3&&w===2)assert(c===(q*q+q+1)+(q===2?28:0),"d3 u3 count");
 census.push({q,u,w,d,n,good,classes:c,types});total+=n;valid+=good;
 }}
globalThis.result={census,total,valid,rows:census.length};