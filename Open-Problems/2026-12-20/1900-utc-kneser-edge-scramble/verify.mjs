import assert from 'node:assert/strict';
function C(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v;}
function graph(n,k){const v=[];for(let x=1;x<(1<<n);x++){let c=0;for(let y=x;y;y&=y-1)c++;if(c===k)v.push(x);}return v.map(x=>v.flatMap((y,j)=>x&y?[]:[j]));}
let cuts=0, param=0, random=0;
for(let k=2;k<=40;k++)for(let n=2*k+1;n<=2*k+50;n++){
 const N=C(n,k),d=C(n-k,k),l=C(n-k-2,k-2);
 const points=n===2*k+1?[3,2*k-1,2*k]:[3,2*k,2*k+1];
 for(const t of points){const s=BigInt(t);
 let ok;
 if(t===points[2])ok=(d-l)*s*(N-s)>2n*(d-1n)*N;
 else if(n===2*k+1)ok=s*d-2n*(s*s/4n)>2n*(d-1n);
 else ok=s*(d-s+1n)>2n*(d-1n);
 assert(ok,[n,k,t].join());param++;
 }
}
for(const [n,k] of [[5,2],[6,2],[7,2],[7,3],[8,3],[8,2],[9,4],[10,4]]){
 const adj=graph(n,k),N=adj.length,d=adj[0].length;
 assert(adj.every(x=>x.length===d));
 if(N<=21){
  const side=new Uint8Array(N);let size=0,cut=0;
  for(let i=1;i<(1<<(N-1));i++){
   const j=31-Math.clz32(i&-i),w=side[j]? -1:1;
   let internal=0;for(const u of adj[j])internal+=side[u];
   cut+=w*(d-2*internal);size+=w;side[j]^=1;
   const t=Math.min(size,N-size);
   if(t>=2){assert(t===2?cut>=2*(d-1):cut>2*(d-1));cuts++;}
  }
 }
 let seed=(n<<8)+k;
 for(let h=0;h<2000;h++){
  let t=2+h%(Math.floor(N/2)-1);
  let sel=new Set();
  while(sel.size<t){seed=(Math.imul(seed,1664525)+1013904223)>>>0;sel.add(seed%N);}
  const cut=[...sel].reduce((z,j)=>z+adj[j].filter(i=>!sel.has(i)).length,0);
  assert(t===2?cut>=2*(d-1):cut>2*(d-1));random++;
 }
 const side=new Set([0,adj[0][0]]);
 assert.equal([...side].reduce((z,j)=>z+adj[j].filter(i=>!side.has(i)).length,0),2*(d-1));
}
function threshold(k){let n=2*k+1;while(2n*(C(n-k,k)-1n)<C(n-1,k))n++;return n;}
const sample=[2,3,4,5,10,20,50,100].map(k=>[k,threshold(k),(3*k*k+k+2)/2]);
assert.deepEqual(sample[0],[2,6,8]);
console.log({param,cuts,random,sample});
