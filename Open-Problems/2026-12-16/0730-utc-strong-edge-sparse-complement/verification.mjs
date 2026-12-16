const assert=(x,m)=>{if(!x)throw Error(m)};
const range=n=>Array.from({length:n},(_,i)=>i);
const path=(a,b)=>{if(a<b){const t=path(b,a);return {a,b,z:t.z.map(([i,j])=>[j,i]),type:'P'};}
 const z=[];for(let i=0;i<a;i++){if(a===b){if(i<b)z.push([i,i]);if(i+1<b)z.push([i,i+1]);}
 else {if(i<b)z.push([i,i]);if(i>0&&i-1<b)z.push([i,i-1]);}}return {a,b,z,type:'P'};
};
const cycle=m=>({a:m,b:m,z:range(m).flatMap(i=>[[i,i],[i,(i+1)%m]]),type:'C'});
function setup(types){
 let a=0,b=0;const ca=[],cb=[],offs=[];
 for(const [i,t] of types.entries()){offs.push([a,b]);for(let z=0;z<t.a;z++)ca[a++]=i;for(let z=0;z<t.b;z++)cb[b++]=i;}
 const H=range(a).map(()=>new Uint8Array(b));
 for(const [i,t] of types.entries())for(const [x,y] of t.z)H[offs[i][0]+x][offs[i][1]+y]=1;
 return {a,b,ca,cb,offs,H};
}
function inner(t){
 const {a,b,type}=t;
 if(type==='C'){
  if(a===2)return 0;if(a===3)return 1;
  return Math.ceil(a*(a-2)/2);
 }
 if(a===b)return a*(a-1)/2;
 const m=Math.min(a,b);return m*(m-1)/2;
}
function formula(ts){return ts.reduce((s,t,i)=>s+inner(t)+ts.slice(i+1).reduce((s,u)=>s+Math.max(t.a*u.b,u.a*t.b),0),0);}
function matching(adj,n){
 const R=Array(n).fill(-1);let k=0;
 for(let a=0;a<adj.length;a++){const seen=new Uint8Array(n);
  function dfs(v){for(const j of adj[v])if(!seen[j]){
    seen[j]=1;if(R[j]<0||dfs(R[j])){R[j]=v;return true;}
  }return false;}
  if(dfs(a))k++;
 }
 return {k,pairs:R.flatMap((v,j)=>v<0?[]:[[v,j]])};
}
function witness(ts,full=false){
 const S=setup(ts),{H,a,b,offs}=S;
 const used=new Set, groups=[];
 function take(e){const [i,j]=e,key=i*b+j;assert(i>=0&&i<a&&j>=0&&j<b&&!H[i][j]&&!used.has(key),'ownership');used.add(key);}
 function add(es){for(const e of es)take(e);
  for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++){
    const [x,y]=es[i],[u,v]=es[j];assert(x!==u&&y!==v&&H[x][v]&&H[u][y],'induced matching');
  }groups.push(es);
 }
 for(let i=0;i<ts.length;i++){
  const t=ts[i],[sa,sb]=offs[i];
  const emit=es=>add(es.map(([u,v])=>[sa+u,sb+v]));
  if(t.type==='C'){
   const n=t.a;
   if(n===3)emit([[0,2],[1,0],[2,1]]);
   if(n>=4)for(let d=2;d<n;d++){
    const c=(n+1-d)%n;
    if(d<c)for(let x=0;x<n;x++){const y=(x+d)%n;emit([[x,y],[y,(x+1)%n]]);}
    if(d===c)for(let j=0,x=0;j<n;j++,x=(x+d)%n){
     if(j%2===0)emit(j+1<n?[[x,(x+d)%n],[(x+d)%n,(x+1)%n]]:[[x,(x+d)%n]]);
    }
   }
  }else if(t.a===t.b){
   for(let x=0;x<t.a;x++)for(let y=x+2;y<t.b;y++)emit([[x,y],[y,x]]);
   for(let x=1;x<t.a;x++)emit([[x,x-1]]);
  }else{
   const swap=t.a<t.b;
   const m=Math.min(t.a,t.b);
   for(let x=0;x<m;x++)for(let y=x+1;y<m;y++){const e=[[x,y],[y+1,x]];emit(swap?e.map(([i,j])=>[j,i]):e);}
  }
  for(let j=i+1;j<ts.length;j++){
   const u=ts[j],[ta,tb]=offs[j];
   const p=range(t.a).flatMap(x=>range(u.b).map(y=>[sa+x,tb+y]));
   const q=range(u.a).flatMap(x=>range(t.b).map(y=>[ta+x,sb+y]));
   const m=matching(p.map(([a,b])=>q.flatMap(([x,y],j)=>H[a][y]&&H[x][b]?[j]:[])),q.length);
   assert(m.k===Math.min(p.length,q.length),'product Hall');
   const P=new Set,Q=new Set;
   for(const [x,y] of m.pairs){add([p[x],q[y]]);P.add(x);Q.add(y);}
   p.forEach((v,i)=>{if(!P.has(i))add([v]);});q.forEach((v,i)=>{if(!Q.has(i))add([v]);});
  }
 }
 const count=H.reduce((s,r)=>s+r.filter(x=>!x).length,0);
 assert(used.size===count&&groups.length===formula(ts),'exact cover count');
 return {S,groups,count};
}
function exact(H){
 const E=[];for(let i=0;i<H.length;i++)for(let j=0;j<(H[0]||[]).length;j++)if(!H[i][j])E.push([i,j]);
 const masks=range(E.length).map(i=>[1n<<BigInt(i)]);
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(H[E[i][0]][E[j][1]]&&H[E[j][0]][E[i][1]]){
  masks[i].push((1n<<BigInt(i))|(1n<<BigInt(j)));
  for(let k=j+1;k<E.length;k++)if(H[E[i][0]][E[k][1]]&&H[E[k][0]][E[i][1]]&&H[E[j][0]][E[k][1]]&&H[E[k][0]][E[j][1]])
   masks[i].push((1n<<BigInt(i))|(1n<<BigInt(j))|(1n<<BigInt(k)));
 }
 const memo=new Map([[0n,0]]);
 function p(z){if(memo.has(z))return memo.get(z);let i=0;while(!(z&(1n<<BigInt(i))))i++;const v=1+Math.min(...masks[i].filter(w=>(w&z)===w).map(w=>p(z^w)));memo.set(z,v);return v;}
 return p((1n<<BigInt(E.length))-1n);
}
let inv=0,large=0,smallAnalytic=0,bqmCases=0,bqmSlack=Infinity,certificateEdges=0,smallMasks=0;
for(let a=1;a<=3;a++)for(let b=1;b<=4;b++)for(let mask=0;mask<2**(a*b);mask++){
 smallMasks++;
 const H=range(a).map(i=>range(b).map(j=>(mask>>(i*b+j))&1));
 const all=H.map(l=>l.reduce((s,z)=>s+z,0));
 const cc=range(b).map(j=>H.reduce((s,l)=>s+l[j],0));
 if(Math.max(...all,...cc)>2)continue;
 const G=Array.from({length:a+b},()=>[]);for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(H[i][j]){G[i].push(a+j);G[a+j].push(i);}
 const visited=new Set,ts=[];
 for(let i=0;i<a+b;i++)if(!visited.has(i)){let q=[i];visited.add(i);
  for(let x of q)for(let y of G[x])if(!visited.has(y)){visited.add(y);q.push(y);}
  const c=q.filter(x=>x<a).length,d=q.length-c;
  ts.push(q.every(x=>G[x].length===2)?cycle(c):path(c,d));
 }
 assert(formula(ts)===exact(H),'literal optimum');inv++;
}
const menu=[];for(let i=1;i<=6;i++)menu.push(path(i,i),path(i+1,i),path(i,i+1));for(let i=2;i<=6;i++)menu.push(cycle(i));
function verifyBQM(T,cap=0){
 const {H,a,b}=setup(T);const dA=Math.max(0,...H.map(r=>r.filter(x=>!x).length)),dB=Math.max(0,...range(b).map(j=>H.filter(r=>!r[j]).length));
 const delta=dA*dB-formula(T);
 assert(delta>=0,'BQM formula violates conjecture');
 bqmSlack=Math.min(delta,bqmSlack);
}
function multisets(start,remaining,T){
 if(T.length){verifyBQM(T);++bqmCases;}
 for(let i=start;i<menu.length;i++){
  const t=menu[i],m=Math.min(t.a,t.b);
  if(m<=remaining)multisets(i,remaining-m,[...T,t]);
 }
}multisets(0,6,[]);
let r=183992450;const rnd=n=>{r^=r<<13;r^=r>>>17;r^=r<<5;return (r>>>0)%n;};
const wm=[path(0,1),path(1,0),...menu,cycle(7),cycle(8),path(7,6),path(6,7)];
for(let i=0;i<1250;i++){
 const ts=range(1+rnd(5)).map(()=>wm[rnd(wm.length)]);
 const q=witness(ts);certificateEdges+=q.count;verifyBQM(ts);large++;
}
for(const t of wm){witness([t]);smallAnalytic++;}
const bad=[[1,0,0],[1,0,0],[1,1,1]], complete=bad.map(v=>v.map(()=>1));
const XX=range(3).flatMap(i=>range(3).map(j=>[i,j]));
const match=matching(XX.map(([i,j])=>XX.flatMap(([k,l],q)=>bad[i][l]&&complete[k][j]?[q]:[])),9);
assert(match.k===6,'connected unnormalized obstruction');
let flux=0;
for(let m=1;m<=1000;m++){
 const a=range(m+1).map(i=>(i>0?i:0)+(i<m?m-i:0));
 const b=range(m).map(i=>m-i+i+1);
 assert(a.every(x=>x===m)&&b.every(x=>x===m+1),'uniform path coupling');
 flux+=a.length+b.length;
}
console.log({badPairMatching:match.k,flux,smallMasks,inv,large,smallAnalytic,bqmCases,bqmSlack,certificateEdges});