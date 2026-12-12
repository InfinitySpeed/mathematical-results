"use strict";
// Node.js, no dependencies. All test arithmetic is integer and within exact Number range.
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const dist=(u,a,q)=>{let b=u*a%q;return Math.min(b,q-b)};
function exact(N,r,s){
 let best=[0,1,1];
 for(let q=2;q<=2*N-1;q++)for(let a=1;2*a<=q;a++){
  if(gcd(a,q)!==1)continue;
  let m=q;
  for(let v=1;v<=N;v++)if(v!==r&&v!==s){m=Math.min(m,dist(v,a,q));if(m*best[1]<=best[0]*q)break;}
  if(cmp([m,q],best)>0)best=[m,q,a];
 }return best;
}
function fast(N,r,s){
 let best=[1,N+1,1,"base"];
 let offer=(k,q,x,label)=>{
  if(q>2*N-1 || gcd(x,q)!==1 || cmp([k,q],best)<=0)return;
  let a=1;while(a*x%q!==1)a++;
  best=[k,q,a,label];
 };
 const first=(x,low)=>{while(low<=2*N-1&&gcd(x,low)!==1)low++;return low;};
 for(let [x,y] of [[r,s],[s,r]]){
  if(x>=2){let ok=true;for(let j=2*x;j<=N;j+=x)if(j!==y){ok=false;break;}if(ok)offer(1,x,1,"deleted-q");}
  offer(2,first(x,N+x+1),x,"one-first");
  if(y===2*x)offer(3,first(x,N+y+1),x,"two-direct");

 }
 if(r+s>N)offer(2,r+s,r,"double-first");
 return best;
}
function intervalMass(n,k,w){
 const D=n-k-1,H=n-1;
 const top=Math.ceil((H*w+D)/(n*D));
 let m=0;
 for(let j=Math.max(0,Math.floor(w/n)-1);j<=top;j++){
  const l=Math.max(D*w,(n*j-1)*D),u=Math.min(H*w,(n*j+1)*D);
  if(u>l)m+=u-l;
 }return m;
}
function cutoff(n,k){return Math.floor(2*(n-2)*(n-k-1)/(n-2*k));}
function maxRatio(n,k){
 let best=[0,1,0];
 for(let w=n;w<=cutoff(n,k);w++){
 const numerator=intervalMass(n,k,w);
 if(numerator*best[1]>best[0]*w)best=[numerator,w,w];
 }
 return best;
}

const assert=(x,msg)=>{if(!x)throw Error(msg)};
let nFormula=0, endpoint=0, branch={};
for(let N=4;N<=32;N++)for(let r=1;r<N;r++)for(let s=r+1;s<=N;s++){
 const a=fast(N,r,s), b=exact(N,r,s);
 assert(!cmp(a,b),"formula:"+[N,r,s,a,b]);nFormula++;
}
for(let N=4;N<=120;N++)for(let r=1;r<N;r++)for(let s=r+1;s<=N;s++){
 const [k,q,a,label]=fast(N,r,s);
 for(let v=1;v<=N;v++)if(v!==r&&v!==s)assert(dist(v,a,q)>=k,"witness:"+[N,r,s,v,k,q,a]);
 branch[label]=(branch[label]??0)+1;
}
let massCount=0,boundary=0;
// Independently compute the interval length using endpoint sweep and center membership.
function sweep(n,k,w){
 const D=n-k-1,H=n-1,L=D*w,R=H*w;
 let cuts=[L,R];
 for(let j=1;j<=6;j++)for(let sign of [-1,1]){
  const p=D*(n*j+sign);if(L<p&&p<R)cuts.push(p);
 }
 cuts.sort((a,b)=>a-b);
 let cnt=0;
 for(let j=1;j<cuts.length;j++){
  const t=cuts[j]+cuts[j-1],s=2*D*n,b=t%s;
  if(Math.min(b,s-b)<2*D)cnt+=cuts[j]-cuts[j-1];
 }
 return cnt;
}
for(let n=3;n<=500;n++)for(let k=1;3*k<=n;k++){
 for(let w=n;w<=cutoff(n,k);w++){
   const m=intervalMass(n,k,w);
   assert(m===sweep(n,k,w),"sweep:"+[n,k,w]); 
   assert(m<w,"terminal:"+[n,k,w,m]);massCount++;
 }
}
for(let k=2;k<=500;k++){
 const n=3*k-1,w=2*n-1,m=intervalMass(n,k,w);
 assert(m===8*(k-1),"sharp:"+[n,k,w,m]);boundary++;
}
console.log(JSON.stringify({nFormula,branch,massCount,boundary}));
