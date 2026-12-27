function run(n){
const I=Array.from({length:n},(_,i)=>i+1), permutations=new Map([[I.join(),{p:I,w:[0]}]]), pw=[1];for(let i=1;i<=n*n;i++)pw[i]=pw[i-1]*n;
const len=a=>{let l=0;for(let i=0;i<n;i++){if(a[i]<0)l++;for(let j=i+1;j<n;j++){if(a[i]>a[j])l++;if(a[i]+a[j]<0)l++;}}return l;};
for(const [k,{p,w}] of permutations)for(let s=0;s<n;s++){
  const q=p.slice();if(s===0)q[0]*=-1;else [q[s-1],q[s]]=[q[s],q[s-1]];
  if(len(q)!==len(p)+1)continue;const z=q.join();if(!permutations.has(z))permutations.set(z,{p:q,w:[]});const next=permutations.get(z);for(const t of w)next.w.push(t*n+s);
}
const roots=[];
for(let i=0;i<n;i++){
 let x=Array(n).fill(0);x[i]=1;roots.push(x);
 for(let j=i+1;j<n;j++)for(const s of [-1,1]){x=Array(n).fill(0);x[i]=s;x[j]=1;roots.push(x);}
}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), flats=new Map();
for(let i=0;i<roots.length;i++)for(let j=i+1;j<roots.length;j++){
 const a=roots[i],b=roots[j],ab=dot(a,b),aa=dot(a,a),bb=dot(b,b),d=aa*bb-ab*ab;
 let mask=0;for(let k=0;k<roots.length;k++){const c=roots[k],ac=dot(a,c),bc=dot(b,c);if(d*dot(c,c)===bb*ac*ac-2*ab*ac*bc+aa*bc*bc)mask|=1<<k;}flats.set(mask,true);
}
const bounds=p=>{
 let ep=[];for(let i=0;i<n;i++)ep[Math.abs(p[i])-1]=Math.sign(p[i])*(i+1);
 let mask=0;for(let j=0;j<roots.length;j++)if(dot(ep,roots[j])<0)mask|=1<<j;
 if(pop(mask)!==len(p))throw Error('wrong convention');
 let L=0;for(const f of flats.keys())if((f&mask)===f)L++;return L;
};
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
const ways=[0,0,0,0], results=[];let total=0,bfg=0,bfs=0,biggest=0,gap=0,eq=0;
for(const {p,w} of permutations.values()){
  const l=len(p), N=w.length,L=bounds(p), ws=new Map(w.map((x,i)=>[x,i])),adj=Array.from({length:N},()=>[]);
  if(ws.size!==N)throw Error('duplicate enumerated word');
  for(let i=0;i<N;i++){
   let x=w[i], v=Array(l);for(let j=0;j<l;j++){v[j]=x%n;x=Math.floor(x/n);}
   for(let j=0;j+1<l;j++){
    const a=v[j],b=v[j+1],d=Math.abs(a-b),m=d>1?2:d===1?(Math.min(a,b)===0?4:3):0;
    if(!m||j+m>l)continue;
    let valid=true;for(let k=2;k<m;k++)if(v[j+k]!==((k%2)?b:a))valid=false;
    if(!valid)continue;
    let y=w[i];for(let k=0;k<m;k++)y+=((k%2)?a-b:b-a)*pw[j+k];
    const q=ws.get(y);if(q===undefined)throw Error('missing neighbor');adj[i].push(q);
   }
  }
  let D=0; const u=new Int32Array(N),pass=new Int32Array(N),ds=new Int16Array(N),ub=new Int32Array(N).fill(10000000);
  // A pivot's exact eccentricity plus its distance to x is an upper bound on ecc(x).
  for(let pivot=0;pivot!==-1;){
   bfs++; let k=1;pass[pivot]=bfs;u[0]=pivot;ds[pivot]=0;
   for(let t=0;t<k;t++){
    const x=u[t];for(const y of adj[x])if(pass[y]!==bfs){pass[y]=bfs;ds[y]=ds[x]+1;u[k++]=y;}
   }
   if(k!==N)throw Error('disconnected');
   const e=ds[u[k-1]];D=Math.max(D,e);
   let best=D; pivot=-1;for(let j=0;j<N;j++){ub[j]=Math.min(ub[j],ds[j]+e);if(ub[j]>best){best=ub[j];pivot=j;}}
  }
  if(D>L||3*D<L)throw Error('known interval fails '+p+' '+[L,D]);
  if(D===L)eq++;gap=Math.max(gap,L-D);biggest=Math.max(biggest,w.length);total+=w.length;bfg++;
  results.push([p,D,L,N]);
}
return {n,total,bfg,bfs,biggest,gap,eq,results,flats:flats.size};}

const say=x=>typeof text==='function'?text(x):console.log(JSON.stringify(x));
for(const [n,expected] of [[2,[8,9,8,0]],[3,[48,209,40,3]],[4,[384,103484,218,14]]]){
 const {results,...compact}=run(n);
 if(JSON.stringify([compact.bfg,compact.total,compact.eq,compact.gap])!==JSON.stringify(expected))throw Error('summary counters mismatch');
 say(compact);
 if(n===4&&typeof process!=='undefined'&&process.argv.includes('--table'))for(const row of results)say(row);
}
