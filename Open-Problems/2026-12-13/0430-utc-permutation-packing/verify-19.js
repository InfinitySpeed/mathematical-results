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
}
function grid(p){const n=p.length+1,w=n+2,D=new Int32Array((n+2)*w);
 const rect=(x0,x1,y0,y1)=>{D[x0*w+y0]++;D[(x1+1)*w+y0]--;D[x0*w+y1+1]--;D[(x1+1)*w+y1+1]++;};
 for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)for(let l=j+1;l<n-1;l++){
 const a=p[i],b=p[j],v=p[l];
 if(b<v&&v<a)rect(0,i,b+1,v);
 if(b<a&&a<v)rect(i+1,j,v+1,n);
 if(a<v&&v<b)rect(j+1,l,1,a);
 if(v<a&&a<b)rect(l+1,n-1,a+1,b);
 }
 for(let x=0;x<n;x++)for(let y=1;y<=n;y++){let h=x*w+y;D[h]+=D[h-1]+(x?D[h-w]-D[h-w-1]:0);}
 return D;
}

function compactCanonical(q){
 const n=q.length,a=new Uint8Array(n),b=new Uint8Array(n),c=new Uint8Array(n);
 for(let i=0;i<n;i++){a[n-q[i]]=i+1;b[n-1-i]=n+1-q[i];c[q[i]-1]=n-i;}
 return [q,a,b,c].map(z=>String.fromCharCode(...z)).sort()[0];
}
function packed(N,U,notify=()=>{}){
 const b=[0];b[N]=U;for(let n=N;n>=5;n--) b[n-1]=Math.ceil((n-4)*b[n]/n);
 let P=new Map([[String.fromCharCode(2,4,1,3),1]]),rows=[];
 for(let n=5;n<=N;n++){
  let next=new Map(),tries=0,top=0,max=[];
  for(const [key,C] of P){const p=Array.from(key,x=>x.charCodeAt(0)),D=grid(p),q=new Uint8Array(n);
    for(let y=1;y<=n;y++){
      q[n-1]=y;for(let j=0;j<n-1;j++)q[j]=p[j]+(p[j]>=y);
      for(let x=n-1;x>=0;x--){tries++;
        let f=C+D[x*(n+2)+y];if(f>=b[n]){let s=compactCanonical(q);next.set(s,f);if(f>top)top=f;}
        if(x){q[x]=q[x-1];q[x-1]=y;}
      }
    }
    if(tries>100000000)return {N,U,rows,incomplete:{n,tries,qualified:next.size,top}};
  }
  max=[...next].filter(([s,f])=>f===top).map(([s])=>Array.from(s,y=>y.charCodeAt(0)).join(",")).sort();
  const row={n,bound:b[n],qualified:next.size,top,tries,max};rows.push(row);P=next;notify([n,row.bound,top,row.qualified,tries,max.length]);
 }
 return {N,U,rows};
}function orbitTable(x){let o=[];for(let n of [16,17,18,19]){const row=x.rows.find(y=>y.n===n),all=new Set();for(const s of row.max){let p=s.split(",").map(Number);for(let k=0;k<4;k++){check(stats(p).m===row.top);all.add(p.join(","));p=rotated(p);}}o.push([n,row.top,row.max.length,all.size]);}return o;}
const census19=packed(19,558);
check(!census19.incomplete&&census19.rows.length===15);
const totals19=orbitTable(census19);
check(JSON.stringify(totals19)===JSON.stringify([[16,283,6,16],[17,355,40,160],[18,451,10,32],[19,558,48,192]]));
console.log(JSON.stringify({census:census19,totals:totals19}));
