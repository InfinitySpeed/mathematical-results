// Node 20+, no dependencies. Tests all construction regimes.
const assert=(x,msg)=>{if(!x)throw Error(msg);};
function instance(p,b){
 const m=p*b,d=m-b;
 const compatible=(i,j)=>i%p!==j%p;
 const extras=new Map();
 const tap=(i,j,s)=>{assert(i>=0&&i<m&&j>=0&&j<m&&compatible(i,j)&&(i>j)!==s,'illegal toggle');assert(!extras.has(i*m+j),'duplicate edge');extras.set(i*m+j,s);};
 let improved=p>=3||b===1;
 if(p>=3){
   for(let a=1;2*a<b;a++)tap(p*a-1,p*a,true);
   if(b%2===0){
     const u=p*b/2;
     tap(u-1,u,true);tap(u+1,u-1,false);
     if(p>=4)tap(u-1,u+1,true);
     else for(let s=1;s<b/2;s++){tap(3*s-1,3*s+1,true);tap(3*s,3*s-1,false);}
   }
 }
 const degree=new Int16Array(2*m),hyp=new Int16Array(2*m),hist=new Int16Array(d+1);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
   const h=(extras.get(i*m+j)??i>j)&&compatible(i,j);
   if(h){assert(compatible(i,j),'host violation');degree[i]++;degree[m+j]++;}
 }
 for(let i=0;i<m;i++){hyp[i]=i-Math.floor(i/p);const j=m-1-i;hyp[m+i]=j-Math.floor(j/p);}
 {
   for(const [key,a] of extras){const s=a?1:-1;hyp[Math.floor(key/m)]+=s;hyp[m+key%m]+=s;}
   assert(hyp.every((q,i)=>q===degree[i]),'degree accounting');
 }
 for(const i of degree)hist[i]++;
 assert(hist.reduce((a,b)=>a+b,0)===2*m,'hist');
 assert(hist.every(n=>Math.abs(n*(d+1)-2*m)<=2*(d+1)),'Alon-Wei');
 if(improved)assert(hist.every(x=>x===Math.floor(2*m/(d+1))||x===Math.ceil(2*m/(d+1))),'not nearest integer');
 return {hist,improved,cells:m*m};
}
let blocks=0,optimal=0,cells=0;
for(let p=2;p<=32;p++)for(let b=1;b<=26;b++){
 const z=instance(p,b);blocks++;optimal+=z.improved;cells+=z.cells;
}
let literalCubeVertices=0,quotientCells=0;
for(let k=2;k<=9;k++){
 const M=1<<k,d=M-1;
 const row=new Uint16Array(M),col=new Uint16Array(M);
 for(let i=0;i<M;i++)for(let j=0;j<M;j++)if(i<j){row[i]++;col[j]++;}
 for(let x=0;x<M;x++){
   let cnt=0;for(let a=1;a<M;a++)if((x^a)<x)cnt++;
   assert(cnt===x&&row[x]===d-x&&col[x]===x,'literal crown and xor discrepancy');
 }
 quotientCells+=M*M;
 if(k>4)continue;
 const len=1<<d,all=new Uint32Array(M),fiber=Array.from({length:2},()=>new Uint32Array(M));
 for(let x=0;x<len;x++){
   let s=0,p=0;for(let i=0;i<d;i++)if((x>>i)&1){s^=i+1;p^=1;}
   fiber[p][s]++;all[p?s:d-s]++;
 }
 assert(all.every(x=>x===len/M)&&fiber.every(a=>a.every(x=>x===len/(2*M))),'parity-syndrome cube profile');
 for(let x=0;x<len;x++){
   let s=0,p=0;for(let i=0;i<d;i++)if((x>>i)&1){s^=i+1;p^=1;}
   let deg=0;for(let q=1;q<=d;q++)if(p?s>(s^q):s<(s^q))deg++;
   assert(deg===(p?s:d-s),'explicit incident-edge enumeration');
 }
 literalCubeVertices+=len;
}
console.log(JSON.stringify({blocks,optimal,cells,literalCubeVertices,quotientCells}));

if(typeof process!=='undefined'&&process.argv.includes('--exhaustive')){
for(let b=1;b<=4;b++){
 const m=b*b,counts=new Map,deg=new Uint8Array(2*b),q=new Int8Array(b+1);q[0]=2*b;let prev=0;
 for(let k=0;k<2**m;k++){
  const g=k^(k>>1);if(k){const x=31-Math.clz32(g^prev),a=Math.floor(x/b),c=b+x%b,delta=g&(1<<x)?1:-1;for(const z of [a,c]){q[deg[z]]--;deg[z]+=delta;q[deg[z]]++;}}prev=g;
  const key=q.join(',');if(!counts.has(key))counts.set(key,{g,q:[...q]});
 }
 const vs=[...counts.values()];let best=Infinity,w;
 for(const A of vs)for(const B of vs){const Q=A.q.map((x,i)=>x+B.q[i]);const cost=Math.max(...Q.map(x=>Math.abs((b+1)*x-4*b)));if(cost<best){best=cost;w={A,B,Q};}}
 console.log({b,types:vs.length,best,w});
}
}
