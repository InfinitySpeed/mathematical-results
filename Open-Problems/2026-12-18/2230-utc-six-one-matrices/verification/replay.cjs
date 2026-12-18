const forward=(m,pat,lim)=>{
const T=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)T.push([i,j,k]);
const A=1<<m,pc=x=>x.toString(2).replaceAll('0','').length;
const G=Array.from({length:A},(_,a)=>T.map(v=>v.reduce((s,y,j)=>s|((a>>y&1)<<j),0)));
const adj=new Map;
function out(s){if(adj.has(s))return adj.get(s);const E=new Map();for(let c=0;c<A;c++){let a=s,r=0,z=1,ok=true;for(const x of G[c]){let u=a%4;a=Math.floor(a/4);u+=Number((x&pat[u])===pat[u]);if(u===4){ok=false;break;}r+=u*z;z*=4;}
 if(ok){let w=pc(c)-2;if(w>(E.get(r)??-99))E.set(r,w);}}
 adj.set(s,E);return E;}
let D=new Map([[0,0]]),stats=[];for(let b=1;b<=lim;b++){
 const E=new Map;let mx=-99;
 for(const [s,w] of D)for(const [r,v] of out(s)){const x=w+v;if(x>(E.get(r)??-99))E.set(r,x);mx=Math.max(mx,x);}
 const fixed=D.size===E.size&&[...E].every(([r,x])=>D.get(r)===x);
 D=E;stats.push([b,mx,E.size,fixed]);if(fixed)break;
}
const L=new Map([[0,0]]), U=new Map([[0,-Infinity]]);
for(const s of [...adj.keys()].sort((a,b)=>a-b)){
 const E=adj.get(s);const l=L.get(s);if(l===undefined)continue;
 if(E.get(s)===0)U.set(s,Math.max(U.get(s)??-Infinity,l));
 for(const [r,v] of E)if(r!==s){L.set(r,Math.max(L.get(r)??-Infinity,l+v));U.set(r,Math.max(U.get(r)??-Infinity,(U.get(s)??-Infinity)+v));}
}
const complete=[...L].every(([s])=>adj.has(s)); return {stats,complete,cap:Math.max(...L.values()),repeatCap:Math.max(...U.values()),transitions:[...adj.values()].reduce((s,x)=>s+x.size,0)};
};
const reverse=(m,pat,lim)=>{
const tr=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)tr.push([i,j,k]);
const T=tr.length,ones=(1<<m), pc=Array.from({length:ones},(_,a)=>a.toString(2).replaceAll('0','').length);
const J=Array.from({length:ones},(_,c)=>Array.from({length:4},(_,j)=>tr.reduce((z,[a,b,d],i)=>{let r=(c>>a&1)|((c>>b&1)<<1)|((c>>d&1)<<2);return z|(((r&pat[3-j])===pat[3-j])<<i);},0)));
const off=(1<<T), all=off-1;
let D=new Map([[0,0]]),Ans=[],edges=new Map;
function from(s){
 if(edges.has(s))return edges.get(s);
 const q0=s%off,q1=Math.floor(s/off)%off,q2=Math.floor(s/off**2), E=new Map();
 for(let c=0;c<ones;c++){
  const [j0,j1,j2,j3]=J[c];if(j3&q2)continue;
  const z0=q0|j0,z1=q1|(q0&j1),z2=q2|(q1&j2);
  const k=z0+off*z1+off**2*z2;
  if(pc[c]>(E.get(k)??-1))E.set(k,pc[c]);
 }edges.set(s,E);return E;
}
for(let i=0;i<lim;i++){
 const E=new Map; let b=0;
 for(const [s,v] of D)for(const [x,w] of from(s)){let a=v+w;if(a>(E.get(x)??-1))E.set(x,a);if(a>b)b=a;}
 Ans.push(b);D=E;
}
let potential=new Map([[0,0]]);
for(const s of [...edges.keys()].sort((a,b)=>a-b))for(const [x,w] of edges.get(s))if(x!==s)potential.set(x,Math.max(potential.get(x)??-Infinity,potential.get(s)+w-2));
return {Ans,states:edges.size,cap:Math.max(...potential.values()),closed:[...potential.keys()].every(s=>edges.has(s))};
};
for(const [r,c] of [[3,0],[3,1],[4,0],[4,1],[5,0],[5,1]]){const p=c===0?[3,4,1,6]:[3,4,2,5];const a=forward(r,p,30),b=reverse(r,p,25);if(!a.complete||!b.closed||a.cap!==b.cap||!a.stats.at(-1)[3]||a.stats.some(([n,x])=>b.Ans[n-1]!==2*n+x))throw new Error('replay failed');console.log(JSON.stringify({r,c,a,b}));}
