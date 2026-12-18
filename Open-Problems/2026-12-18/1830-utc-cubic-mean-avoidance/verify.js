function run(n,reverse=false) {
 const cube=Array.from({length:n+1},(_,x)=>x*x*x);
 const E=new Map();
 function put(w,x,y,z){if(x===w&&y===w&&z===w)return;const a=[...new Set([w,x,y,z])].sort((a,b)=>a-b);E.set(a.join(),a);}
 if(!reverse){
 const pairs=new Map();
 for(let x=1;x<=n;x++)for(let y=x;y<=n;y++){const k=cube[x]+cube[y],a=pairs.get(k);if(a)a.push([x,y]);else pairs.set(k,[[x,y]]);}
 for(let w=1;w<=n;w++)for(let z=1;z<=n;z++)for(const [x,y] of pairs.get(3*cube[w]-cube[z])||[])if(y<=z)put(w,x,y,z);
 }else{
 const roots=new Map(cube.slice(1).map((c,i)=>[c,i+1]));
 for(let w=1;w<=n;w++)for(let x=1;x<=n;x++)for(let y=x;y<=n&&cube[x]+cube[y]+cube[y]<=3*cube[w];y++){
  const z=roots.get(3*cube[w]-cube[x]-cube[y]);if(z>=y)put(w,x,y,z);
 }
 }
 return [...E.values()].sort((a,b)=>a.at(-1)-b.at(-1)||a.join().localeCompare(b.join()));
}
function solve(edges,n,rev) {
 let xs=edges.filter(e=>e.at(-1)<=n);
 let index=new Map(xs.map((e,i)=>[e.join(),i]));
 xs=xs.filter(e=>!(e.length>2&&e.some((_,j)=>index.has(e.filter((_,i)=>i!==j).join()))));
 const Q=new Map(); for(let i=0;i<xs.length;i++)for(const v of xs[i]) (Q.get(v)||Q.set(v,[]).get(v)).push(i);
 const seen=new Set(), parts=[];
 for(let i=0;i<xs.length;i++)if(!seen.has(i)){const p=[i];seen.add(i);for(let j=0;j<p.length;j++)for(const v of xs[p[j]])for(const u of Q.get(v))if(!seen.has(u)){seen.add(u);p.push(u);}parts.push(p.map(i=>xs[i]));}
 let total=0, nodes=0,cover=[],matchLB=0;
 for(const E of parts){
 const V=[...new Set(E.flat())].sort((a,b)=>a-b);
 const ids=new Map(V.map((v,i)=>[v,i]));
 const M=E.map(a=>a.map(v=>1n<<BigInt(ids.get(v))).reduce((a,b)=>a|b,0n));if(rev)M.reverse();
 function split(edges){let groups=[],unused=edges.slice();while(unused.length){let u=unused.pop(),G=[u],changed=true;while(changed){changed=false;const L=[];for(const e of unused){if(e&u){u|=e;G.push(e);changed=true;}else L.push(e);}unused=L;}groups.push(G);}return groups;}
 function greedy(es){let v=0n;while(es.length){const D=new Map();for(const a of es)for(let t=a;t;t&=t-1n){const b=t&-t;D.set(b,(D.get(b)||0)+1);}const b=[...D].sort((a,b)=>b[1]-a[1])[0][0];v|=b;es=es.filter(a=>!(a&b));}return v;}
 const count=(x)=>{let z=0;while(x){x&=x-1n;z++;}return z};
 function lb(es){let u=0n,a=0;for(const e of es)if(!(u&e)){u|=e;a++;}return a;}
 matchLB+=lb(M);
 const cache=new Map();
 function opt(es){nodes++;if(!es.length)return 0n;let g=greedy(es),l=lb(es);if(l===count(g))return g;
 const parts=split(es);if(parts.length>1)return parts.reduce((a,p)=>a|opt(p),0n);
 const key=es.join();if(cache.has(key))return cache.get(key);
 const deg=new Map();for(const a of es)for(let t=a;t;t&=t-1n){const b=t&-t;deg.set(b,(deg.get(b)||0)+1);}
 const cand=e=>[...deg].filter(([b])=>Boolean(b&e)).sort((a,b)=>b[1]-a[1]);
 let e=es[0];for(const u of es)if(count(u)<count(e)||count(u)===count(e)&&cand(u).reduce((a,x)=>a+x[1],0)>cand(e).reduce((a,x)=>a+x[1],0))e=u;
 for(const [b] of cand(e)){const f=es.filter(x=>!(x&b));if(lb(f)+1>=count(g))continue;const h=b|opt(f);if(count(h)<count(g))g=h;if(count(g)===l)break;}
 cache.set(key,g);return g;}
 const v=opt(M);if(M.some(e=>!(e&v)))throw Error("not cover");
 total+=count(v);cover.push(...V.filter((_,i)=>v>>BigInt(i)&1n));
 }
 return {edges:xs.length,components:parts.length,maxPart:Math.max(0,...parts.map(x=>x.length)),matching:matchLB,total,nodes,cover:cover.sort((a,b)=>a-b)};
}
const a=run(850), b=run(850,true); if(JSON.stringify(a)!==JSON.stringify(b))throw Error('generation mismatch');
const checkpoints=[0,25,50,75,100,150,200,300,400,500,600,700,800,850];
const results=[];
for(const n of checkpoints){const z=solve(a,n,false),y=solve(b,n,true); if(z.total!==y.total)throw Error('solver mismatch');results.push({n,...z,nodesReverse:y.nodes});}
const critical=[];for(const n of [...new Set(a.map(e=>e.at(-1)))]){const z=solve(a,n,false);if(!critical.length||critical.at(-1)[1]!==z.total){const y=solve(b,n,true);if(z.total!==y.total)throw Error('threshold mismatch');critical.push([n,z.total]);}}
console.log(JSON.stringify({checks:results,critical,edgeCount:a.length,firstEdges:a.slice(0,12)}));