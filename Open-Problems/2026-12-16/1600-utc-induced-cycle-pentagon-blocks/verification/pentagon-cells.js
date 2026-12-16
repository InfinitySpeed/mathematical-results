// Node.js. Exact subset solver, independent cycle-space solver and gluing replay.
function mixed(ls){
const n=ls.reduce((a,b)=>a+b),ports=[0,ls[0],ls[0]+ls[1]];
const d=ls.map(x=>x-1),k=[(d[0]+d[1]-d[2])/2,(d[0]+d[2]-d[1])/2,(d[1]+d[2]-d[0])/2];
function opts(a,set=[]){if(!a.length)return [set];return a.flatMap((x,i)=>opts(a.filter((_,j)=>i!==j),[...set,x]));}
function choices(a,b){return opts(Array.from({length:a},(_,i)=>i+1)).slice().filter(x=>x.slice(0,b).every((v,i,q)=>i===0||q[i-1]<v)&&x.slice(b).every((v,i,q)=>i===0||q[i-1]<v));}
const menus=[choices(d[0],k[0]),choices(d[1],k[0]),choices(d[2],k[1])];
const pv=k.map(h=>opts(Array.from({length:h},(_,i)=>i)));
const PC=Array.from({length:1<<n},(_,i)=>{let n=0;for(;i;i&=i-1)n++;return n});
const data=[];
for(const A of menus[0])for(const B of menus[1])for(const C of menus[2])for(const a of pv[0])for(const b of pv[1])for(const c of pv[2]){
 const adj=new Int32Array(n),M=[];
 function edge(x,y){adj[x]|=1<<y;adj[y]|=1<<x;}
 for(let j=0;j<3;j++)for(let i=0;i<ls[j];i++)edge(ports[j]+i,ports[j]+(i+1)%ls[j]);
 function join(X,Y,v,p,q){for(let i=0;i<v.length;i++){let x=ports[p]+X[i],y=ports[q]+Y[v[i]];edge(x,y);M.push([x,y]);}}
 join(A.slice(0,k[0]),B.slice(0,k[0]),a,0,1);join(A.slice(k[0]),C.slice(0,k[1]),b,0,2);join(B.slice(k[0]),C.slice(k[1]),c,1,2);
 const best=new Int8Array(27).fill(-1);
 for(let m=0;m<1<<n;m++){
  let t=m,c=0,ok=true;
  while(t){const h=t&-t;t^=h;const i=31-Math.clz32(h);const d=PC[m&adj[i]],p=ports.indexOf(i);
   if(p<0){if(d!==2){ok=false;break;}}
   else{if(d!==1&&d!==2){ok=false;break;}c+=(d===2?1:2)*3**p;}
  }
  if(ok&&PC[m]>best[c])best[c]=PC[m];
 }
 const allow=Array.from({length:8},(_,m)=>Math.max(...Array.from({length:8},(_,j)=>j&~m?-1:best[(j&1)+((j>>1)&1)*3+((j>>2)&1)*9])));
 data.push({M,best:Array.from(best),allow});
}
return {ls,k,data};
}
function independentMixed(ls){
const n=ls.reduce((a,b)=>a+b),ports=[0,ls[0],ls[0]+ls[1]];
const d=ls.map(x=>x-1),k=[(d[0]+d[1]-d[2])/2,(d[0]+d[2]-d[1])/2,(d[1]+d[2]-d[0])/2];
function opts(a,set=[]){if(!a.length)return [set];return a.flatMap((x,i)=>opts(a.filter((_,j)=>i!==j),[...set,x]));}
const menus=d.map(h=>opts(Array.from({length:h},(_,i)=>i+1)));
const chart=new Map();
for(const x of menus[0])for(const y of menus[1])for(const z of menus[2]){
 const M=[];
 for(let i=0;i<k[0];i++)M.push([x[i],ports[1]+y[i]]);
 for(let i=0;i<k[1];i++)M.push([x[k[0]+i],ports[2]+z[i]]);
 for(let i=0;i<k[2];i++)M.push([ports[1]+y[k[0]+i],ports[2]+z[k[1]+i]]);
 chart.set(M.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e.join("-")).join("/"),M);
}
let cycles=0;
function replay(M,red){
 const E=[];for(let j=0;j<3;j++)for(let i=0;i<ls[j];i++)E.push([ports[j]+i,ports[j]+(i+1)%ls[j]]);E.push(...M);
 if(red.length)E.push(red.map(i=>ports[i]));
 const adj=Array.from({length:n},()=>[]),parent=Array.from({length:n},(_,i)=>i);
 function root(i){while(parent[i]!==i)i=parent[i];return i;}
 const rest=[];
 E.forEach(([a,b],i)=>{if(root(a)===root(b))rest.push(i);else{parent[root(a)]=root(b);adj[a].push([b,i]);adj[b].push([a,i]);}});
 function path(a,b,p=-1){
  if(a===b)return 0;for(let [x,j] of adj[a])if(x!==p){let w=path(x,b,a);if(w!==-1)return w|1<<j;}return -1;
 }
 let walks=[0];for(let j of rest){let [a,b]=E[j],w=path(a,b)|(1<<j);walks=walks.concat(walks.map(x=>x^w));}
 const best=new Map();
 for(let w of walks){
  cycles++;if(red.length&&!(w>>(E.length-1)&1))continue;
  const V=new Set();for(let j=0;j<E.length;j++)if(w>>j&1)for(let v of E[j])V.add(v);
  let good=true;for(let j=0;j<E.length;j++)if(!(w>>j&1)&&E[j].every(v=>V.has(v))){good=false;break;}
  if(!good)continue;
  const s=ports.reduce((c,v,i)=>c+(V.has(v)?(red.includes(i)?2:1)*3**i:0),0);
  best.set(s,Math.max(best.get(s)??-1,V.size));
 }
 return best;
}
const out=new Map();
for(const [k,M] of chart){
 const a=new Int8Array(27).fill(-1);
 for(const p of [[],[0,1],[0,2],[1,2]])for(const [i,n] of replay(M,p))a[i]=n;
 out.set(k,Array.from(a));
}
return {out,cycles};
}
function gluedAudit(data){
 let seed=1590921382; const coin=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&1;};
 const quotients=[
  [[0,1],[0,1],[0,1]],
  [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],
  [[0,1],[0,1],[0,2],[1,2],[2,3],[3,4],[3,5],[4,5],[4,5]],
  [[0,1],[0,2],[0,3],[1,1],[2,2],[3,3]],
  [[0,1],[0,2],[0,3],[1,4],[1,4],[1,5],[4,5],[2,6],[2,6],[2,7],[6,7],[3,8],[3,8],[3,9],[8,9]].map(([u,v],i)=>{
    // Three bridge arms of three vertices with one doubled edge.
    return [[0,1],[0,4],[0,7],[1,2],[1,3],[2,3],[2,3],[4,5],[4,6],[5,6],[5,6],[7,8],[7,9],[8,9],[8,9]][i];
  })
 ];
 let verified=0,logical=0;
 for(const E of quotients){
  const n=1+Math.max(...E.flat()), even=[];
  for(let m=0;m<1<<E.length;m++){
   let x=0;for(let j=0;j<E.length;j++)if(m>>j&1)x^=(1<<E[j][0])^(1<<E[j][1]);if(!x)even.push(m);
  }
  for(let sample=0;sample<160;sample++){
   let edgeId=Array.from({length:n},()=>[]);for(let j=0;j<E.length;j++)for(let v of E[j])edgeId[v].push(j);
   if(edgeId.some(l=>l.length!==3))throw Error('not cubic');
   const M=even[sample%even.length],B=[],per=Array.from({length:n},()=>0),red=Array.from({length:n},()=>0);
   for(let j=0;j<E.length;j++){
    const [u,v]=E[j], a=edgeId[u].indexOf(j), b=u===v?edgeId[v].lastIndexOf(j):edgeId[v].indexOf(j);
    B.push([u,a,v,b]);
    if(M>>j&1){red[u]|=1<<a;red[v]|=1<<b;}
    else if(coin())per[u]|=1<<a;else per[v]|=1<<b;
   }
   let adj=[],selected=[],offs=[],ends=[];
   for(let v=0;v<n;v++){
    const k=(v+7*sample)%4, t=data[k],p=t.data[(13*v+sample)%t.data.length],l=t.ls,port=[0,l[0],l[0]+l[1]],z=l.reduce((a,b)=>a+b),start=adj.length;
    offs.push(start);ends.push(port);const g=Array.from({length:z},()=>[]);
    for(let i=0;i<3;i++)for(let j=0;j<l[i];j++){const a=port[i]+j,b=port[i]+(j+1)%l[i];g[a].push(b);g[b].push(a);}
    for(const [a,b] of p.M){g[a].push(b);g[b].push(a);}
    let best=-1,wit=0;for(let m=0;m<(1<<z);m++){
     let ok=true;for(let i=0;i<z;i++){
      const s=port.indexOf(i),is=(m>>i)&1, live=s>=0 && (red[v]>>s&1);
      if(!is){if(live){ok=false;break;}continue;}
      if(g[i].reduce((x,j)=>x+(m>>j&1),0)!==(live?1:2)||(s>=0&&!live&&!(per[v]>>s&1))){ok=false;break;}
     }
     if(ok){let c=0;for(let x=m;x;x&=x-1)c++;if(c>best){best=c;wit=m;}}
    }
    const q=red[v]===0?p.allow[per[v]]:(()=>{const r=[3,5,6].indexOf(red[v]),b=[8,20,24][r],c=[17,23,25][r];return per[v]&(7^red[v])?Math.max(p.best[b],p.best[c]):p.best[b];})();
    if(q!==best)throw Error('profile mismatch');logical++;
    adj.push(...g.map(a=>a.map(x=>x+start)));for(let i=0;i<z;i++)selected.push(wit>>i&1);
   }
   for(const [u,a,v,b] of B){const x=offs[u]+ends[u][a],y=offs[v]+ends[v][b];adj[x].push(y);adj[y].push(x);}
   for(let i=0;i<adj.length;i++)if(adj[i].length!==3||(selected[i]&&adj[i].reduce((a,v)=>a+selected[v],0)!==2))throw Error('literal gluing');
   verified++;
  }
 }
 return {verified,logical};
}

const types=[[3,3,3],[3,3,5],[3,5,5],[5,5,5]], expected=[[192,200,200,200,204,200,200,200],[180,218,194,194,207,216,196,196],[256,258,258,246,260,256,256,248],[256,270,270,270,283,268,268,268]];
const data=types.map(mixed);
let entries=0,cycles=0;
for(const [i,{ls,data:charts}] of data.entries()){
 const {out,cycles:ct}=independentMixed(ls);cycles+=ct;
 if(out.size!==charts.length)throw Error('chart count');
 const minima=Array(8).fill(Infinity);
 for(const x of charts){
  const k=x.M.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e.join('-')).join('/');
  let z=out.get(k);if(!z||x.best.some((a,i)=>a!==z[i]))throw Error('mismatch '+ls+' '+k);
  entries+=27;
  const V=x.allow.reduce((a,b)=>a+b), rel=[[3,8,17],[5,20,23],[6,24,25]];
  const D=rel.map(([_,b,c])=>x.best[b]+Math.max(x.best[b],x.best[c]));
  const W=rel.map(([r])=>[1,2,4].filter(p=>p&r).flatMap(p=>[p,p|(7^r)]).reduce((a,p)=>a+x.allow[p],0));
  const all=[4*V,...D.map(d=>2*V+8*d),V+4*D.reduce((x,y)=>x+y),...D.map((d,i)=>4*W[i]+8*d)];
  if([8,20,24].some(i=>x.best[i]<0))throw Error('infeasible red pair');
  for(let i=0;i<8;i++)minima[i]=Math.min(minima[i],all[i]);
 }
 if(minima.join()!=expected[i].join())throw Error('wrong minima');
 console.log(JSON.stringify({ls,charts:charts.length,minima,cycles:ct}));
}
if(entries!==52704||cycles!==1640576)throw Error('verification totals');
console.log(JSON.stringify({entries,cycles,...gluedAudit(data)}));
