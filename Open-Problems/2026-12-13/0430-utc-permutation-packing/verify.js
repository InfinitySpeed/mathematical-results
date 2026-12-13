function count(p){let s=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]<p[j])for(let k=j+1;k<p.length;k++)if(p[k]<p[i])for(let l=k+1;l<p.length;l++)if(p[i]<p[l]&&p[l]<p[j])s++;return s;}function seedR(s){return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296;};}
function hunt(n,rounds,steps){let rnd=seedR(15*n+417),best=0,pbest=null;for(let J=0;J<rounds;J++){let p=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){let j=(rnd()*(i+1))|0;[p[i],p[j]]=[p[j],p[i]];} let s=count(p);
for(let i=0;i<steps;i++){let a=rnd()*n|0,b=rnd()*n|0;if(a===b)continue;[p[a],p[b]]=[p[b],p[a]];let t=count(p);if(t>=s||rnd()<Math.exp((t-s)/(1.25+n*n*(1-i/steps)**2/180))){s=t;if(t>best){best=t;pbest=p.slice();}}else[p[a],p[b]]=[p[b],p[a]];}}
return {n,best,pbest};}
function canon(p){const n=p.length;let s=p.join(","),q=p;for(let t=1;t<4;t++){let z=Array(n);for(let i=0;i<n;i++)z[n-q[i]]=i+1;const r=z.join(",");if(r<s)s=r;q=z;}return s;}
function delta(q,x){const n=q.length;let v=0;for(let a=0;a<n;a++)if(a!==x)for(let b=a+1;b<n;b++)if(b!==x)for(let c=b+1;c<n;c++)if(c!==x){let i=x<a?x:a,j=x<a?a:x<b?x:b,k=x<b?b:x<c?x:c,l=x<c?c:x;if(q[k]<q[i]&&q[i]<q[l]&&q[l]<q[j])v++;}return v;}
function census(n,U,cap=5e6){
 const bounds=[0];bounds[n]=U;
 for(let t=n;t>4;t--)bounds[t-1]=Math.ceil((t-4)*bounds[t]/t);
 let P=new Map([["2,4,1,3",1]]),stats=[];
 for(let t=5;t<=n;t++){
  let Q=new Map(),tries=0,mx=0;
  for(const [str,s] of P){
   const p=str.split(",").map(Number),q=Array(t);
   for(let y=1;y<=t;y++){
    const pv=p.map(x=>x+(x>=y));q[t-1]=y;
    for(let u=0;u<t-1;u++)q[u]=pv[u];
    for(let x=t-1;x>=0;x--){
     const f=s+delta(q,x);tries++;if(f>=bounds[t]){Q.set(canon(q),f);if(f>mx)mx=f;}
     if(x)[q[x],q[x-1]]=[q[x-1],q[x]];
    }
   }
   if(tries>cap)return {n,U,partial:t,stats,last:[Q.size,mx,tries]};
  }
  stats.push([t,bounds[t],Q.size,mx,tries]);P=Q;
 }
 return {n,U,stats,results:[...P].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))};
}function sortedRank(v){return v.map(x=>1+v.filter(y=>y<x).length).join("");}
function stats(p){
 const n=p.length,d=Array(n).fill(0),C=Array.from({length:n},()=>Array(n).fill(0));let m=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
 let a=[i,j,k,l];if(sortedRank(a.map(x=>p[x]))!=="2413")continue;
 m++;for(const u of a){d[u]++;for(const v of a)if(v!==u)C[u][v]++;}
 }
 return {m,d,C};
}
function deldup(p,u,v){let a=p.flatMap((x,i)=>i===v?[]:i===u?[2*x,2*x+1]:[2*x]);return a.map(x=>1+a.filter(y=>y<x).length);}
function rotated(p){let a=Array(p.length);p.forEach((x,i)=>a[p.length-x]=i+1);return a;}
function permutations(p,k,f){if(k===p.length){f(p);return;}for(let i=k;i<p.length;i++){[p[i],p[k]]=[p[k],p[i]];permutations(p,k+1,f);[p[i],p[k]]=[p[k],p[i]];}}
function check(x,msg){if(!x)throw Error(msg||"check failed");}
function verifySmall(){
 const rows=[];
 for(let n=4;n<=7;n++){
 let max=0,moves=0,perm=0,diffs=0,opts=[];
 permutations(Array.from({length:n},(_,i)=>i+1),0,p=>{
  const T=stats(p); check(T.m===count(p)&&T.m===count(rotated(p)));perm++;
  if(T.m>max){max=T.m;opts=[];} if(T.m===max)opts.push(T);
  for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v){
   let d=T.d[u]-T.d[v]-T.C[u][v];check(count(deldup(p,u,v))===T.m+d);moves++;
   if(d)diffs++;
  }
 });
 for(let T of opts){for(let u=0;u<n;u++){check((n-3)*T.d[u]<=4*T.m&&4*T.m<=(n+3)*T.d[u]);for(let v=0;v<n;v++)check(Math.abs(T.d[u]-T.d[v])<=T.C[u][v]);}}
 rows.push({n,max,perm,moves,diffs,opts:opts.length});
 }
 return rows;
}function rankWord(p){return p.join(",");}
function independent(n,target){
 const bounds=[0];bounds[n]=target;
 for(let t=n;t>4;t--)bounds[t-1]=Math.ceil((t-4)*bounds[t]/t);
 let frontier=new Map([["2,4,1,3",1]]),out=[];
 for(let k=5;k<=n;k++){
  let next=new Map(),tries=0,mx=0;
  for(const [key,m] of frontier){
   const p=key.split(",").map(Number);
   for(let x=0;x<k;x++)for(let y=1;y<=k;y++){
    // Count new occurrences directly on triples of the parent.
    let c=m;
    for(let i=0;i<k-1;i++)for(let j=i+1;j<k-1;j++)for(let l=j+1;l<k-1;l++){
     const a=p[i],b=p[j],v=p[l];
     if(x<=i){if(v>=y&&b<y&&a>v)c++;}
     else if(x<=j){if(b<a&&a<v&&v<y)c++;}
     else if(x<=l){if(a>=y&&a<v&&v<b)c++;}
     else if(b>=y&&a<y&&v<a)c++;
    }
    tries++;
    if(c>=bounds[k]){let q=p.map(s=>s+(s>=y));q.splice(x,0,y);next.set(rankWord(q),c);mx=Math.max(mx,c);}
   }
  }
  out.push([k,bounds[k],next.size,mx,tries,[...next].filter(z=>z[1]===mx).map(z=>z[0]).sort()]);frontier=next;
 }
 return out;
}function core(p){
 let q=p.slice(),changed=true;
 while(changed){changed=false;
  for(let i=0;i<q.length-1;i++)if(Math.abs(q[i]-q[i+1])===1){let x=q[i+1];q.splice(i+1,1);q=q.map(z=>z-(z>x));changed=true;break;}
 }
 return q;
}function saddles(){
let O=[];
for(let n=4;n<=9;n++){let vals={},example={};
 permutations(Array.from({length:n},(_,i)=>i+1),0,p=>{
 const T=stats(p);
 if(T.m&&T.d.every((x,u)=>T.d.every((y,v)=>x-y<=T.C[u][v]))){vals[T.m]=(vals[T.m]||0)+1;if(!example[T.m])example[T.m]=[...p];}
 });
 O.push({n,vals,example});
}return O;}function inflate(p,q){
 const r=[];
 for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r.push((p[i]-1)*q.length+q[j]);
 return r;
}
function dataExamples(){
 let checks=0;
 for(let n=4;n<=6;n++)permutations(Array.from({length:n},(_,i)=>i+1),0,p=>{
   for(let q of [[2,4,1,3],[1,2],[2,1],[1,2,3],[3,1,2]]){
    check(count(inflate(p,q))===count(p)*q.length**4+p.length*count(q));checks++;
   }
 });
 const traps=[];
 for(let a=1;a<=3;a++)for(let r=1;r<=5;r++){
 const p=inflate([2,4,1,3],Array.from({length:a},(_,i)=>i+1));
 const q=Array.from({length:r},(_,j)=>p.map(k=>k+j*p.length)).flat();
 const T=stats(q);
 check(T.m===r*a**4&&T.d.every(x=>x===a**3));
 traps.push([a,r,q.length,T.m]);
 }
 const better=n=>{n=BigInt(n);return 13097n*100000000n*(n*n+n+1n)<125000n*10478046n*(n-2n)*(n-3n);};
 let lo=4,hi=300000;while(lo<hi){let m=(lo+hi)>>1;if(better(m))hi=m;else lo=m+1;}
 check(lo===140959&&!better(lo-1)&&better(lo));
 return {checks,traps,strictCrossover:lo};
}function verifyRooted(){let cases=0;for(let n=4;n<=7;n++)permutations(Array.from({length:n},(_,i)=>i+1),0,p=>{const T=stats(p);for(let i=0;i<n;i++){check(delta(p,i)===T.d[i]);cases++;}});return cases;}function run16(){
 const c=census(16,283),p=independent(16,283);
 const M=[1,2,5,9,17,26,41,60,88,120,163,213,283];
 check(c.stats.every((x,i)=>x[3]===M[i+1]));
 check(c.stats.every((x,i)=>x[3]===p[i][3]));
 const plain=p[p.length-1][5], canonical=[...new Set(plain.map(s=>canon(s.split(",").map(Number))))].sort();
 check(c.results.length===6&&plain.length===16&&canonical.join("|")===c.results.map(x=>x[0]).sort().join("|"));
 for(const [s,z] of c.results){const v=s.split(",").map(Number);check(stats(v).m===z);check(core(v).join(",")==="4,6,8,12,3,11,2,10,1,5,7,9");}
 return {reduced:c,plain:p};
}
function verifyFixed(witnesses){for(const row of witnesses)check(count(row.pbest)===row.best&&stats(row.pbest).m===row.best);return witnesses;}
const witnesses=[{"n":12,"best":88,"pbest":[5,4,7,12,11,3,10,1,2,6,9,8]},{"n":13,"best":120,"pbest":[4,6,8,12,13,3,11,2,1,5,7,10,9]},{"n":14,"best":163,"pbest":[5,4,7,9,13,14,3,12,1,2,6,8,10,11]},{"n":15,"best":213,"pbest":[5,7,9,15,4,14,13,3,12,2,1,6,8,11,10]},{"n":16,"best":283,"pbest":[6,5,8,10,15,16,4,14,3,13,1,2,7,9,12,11]},{"n":17,"best":355,"pbest":[7,6,9,11,17,5,15,16,3,4,14,1,2,8,10,12,13]},{"n":18,"best":451,"pbest":[5,6,8,10,12,18,17,4,16,3,15,1,2,7,9,11,13,14]},{"n":19,"best":558,"pbest":[7,6,9,11,13,19,18,5,17,4,16,2,3,1,8,10,12,15,14]},{"n":20,"best":689,"pbest":[7,6,9,10,13,20,19,5,18,4,17,3,16,2,1,8,12,11,14,15]},{"n":21,"best":835,"pbest":[8,6,7,10,12,14,19,21,20,5,18,4,3,17,1,2,9,11,13,16,15]},{"n":22,"best":1009,"pbest":[7,6,9,10,12,15,20,21,22,5,19,4,18,2,3,1,8,11,13,14,16,17]},{"n":23,"best":1204,"pbest":[8,7,9,11,13,16,22,23,6,21,5,20,4,19,2,1,3,10,12,15,14,18,17]}];
const mode=process.argv[2]||"all";const result={};if(mode==="all"||mode==="16")result.census=run16();if(mode==="all"||mode==="checks"){result.small=verifySmall();result.rooted=verifyRooted();result.examples=dataExamples();result.saddles=saddles();result.witnesses=verifyFixed(witnesses);} console.log(JSON.stringify(result));
