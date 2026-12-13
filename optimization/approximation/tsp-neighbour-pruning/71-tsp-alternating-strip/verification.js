
const assert=(x,s)=>{if(!x)throw Error(s);};
let graphs=0,edgeTests=0,witnessEdges=0,exactCuts=0,dpTests=0;
function tourPaths(r,L,m){
 const n=L*m,color=Array(n+1).fill(-1);
 const set=(i,c)=>{if(color[i]>=0&&color[i]!==c)throw Error('overlap');color[i]=c;};
 if(r>=3)for(let b=L;b<n;b+=L){
   set(b-r+1,0);set(b+r,1);
   for(let p=b-r+2;p<=b;p++)set(p,1);
   for(let p=b+1;p<=b+r-1;p++)set(p,0);
 }
 const paths=[[1],[1]];
 for(let i=2;i<n;i++)paths[color[i]===-1?i%2:color[i]].push(i);
 for(const p of paths)p.push(n);
 return paths;
}
for(let r=2;r<=9;r++)for(let m=2;m<=6;m++)for(let L of [3*r,3*r+1,5*r+1])for(let [wn,wd] of [[1,5],[2,1],[9,4]]){
 if(wn*wn>=(2*r+1)*wd*wd)continue;
 const n=L*m,y=i=>Math.floor((i-1)/L)%2;
 const ds=(i,j)=>(i-j)**2*wd*wd+(y(i)-y(j))**2*wn*wn;
 const E=Array.from({length:n+1},(_,i)=>new Set(i===0?[]:Array.from({length:n},(_,j)=>j+1).filter(j=>j!==i).sort((a,b)=>ds(i,a)-ds(i,b)||a-b).slice(0,2*r)));
 const keep=(a,b)=>E[a].has(b)||E[b].has(a);
 for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){
   edgeTests++;
   if(keep(a,b)){assert(b-a<=2*r,'global radius');if(y(a)!==y(b))assert(b-a<=r,'cross-run radius');}
   if(b-a<=r)assert(keep(a,b),'band retained');
 }
 const p=tourPaths(r,L,m); const seen=new Set(),cross=Array(m-1).fill(0);
 let width=0;
 for(const q of p){
  assert(q[0]===1&&q.at(-1)===n,'ends');
  for(let j=1;j<q.length;j++){
    const a=q[j-1],b=q[j];assert(a<b&&b-a<=r&&keep(a,b),'witness edge');witnessEdges++;
    if(j<q.length-1){assert(!seen.has(b),'vertex repeat');seen.add(b);}
    if(y(a)!==y(b)){assert(b-a===r,'crossing length');cross[Math.floor((a-1)/L)]++;}
    width+=Math.sqrt(ds(a,b))/wd;
  }
 }
 assert(seen.size===n-2&&cross.every(v=>v===2),'tour or cuts');exactCuts+=m-1;
 const delta=d=>Math.sqrt(d*d+(wn/wd)**2)-d;
 const T=2*(n-1)+2*(m-1)*delta(r);
 assert(Math.abs(T-width)<1e-8,'formula');
 // Independent bitonic recurrence in two path endpoints.
 let DP=new Map([[1,0]]);
 for(let j=2;j<n;j++){
   let next=new Map();
   for(const [i,t] of DP){
    const relax=(k,v)=>{if(v<(next.get(k)??Infinity))next.set(k,v);};
    if(keep(j-1,j))relax(i,t+Math.sqrt(ds(j-1,j))/wd);
    if(keep(i,j))relax(j-1,t+Math.sqrt(ds(i,j))/wd);
   }
   DP=next;
 }
 let M=Infinity;for(const [i,t] of DP)if(keep(i,n)&&keep(n-1,n))M=Math.min(M,t+Math.sqrt(ds(i,n))/wd+Math.sqrt(ds(n-1,n))/wd);
 assert(Math.abs(M-T)<1e-8,'independent recurrence');
 dpTests++;graphs++;
}
console.log(JSON.stringify({graphs,edgeTests,witnessEdges,exactCuts,dpTests}));
