
function treePackCover(H,P,m,Ledge=null){
 const n=P.length, A=P.map(()=>[]),seen=P.map(()=>false);
 H.forEach(([u,v],i)=>{A[u].push([v,i]);A[v].push([u,i])});
 let pack=[],coverH=[],coverS=[];
 const bit=(P,c)=>(P>>c)&1;
 function rec(v,parent){
  if(seen[v])throw Error("not forest");seen[v]=true;
  const kids=A[v].filter(([u])=>u!==parent).map(([u,id])=>({u,id,...rec(u,v)}));
  const R=Array.from({length:m},(_,c)=>c).filter(c=>bit(P[v],c));
  const O=kids.map(k=>R.filter(c=>bit(P[k.u],c)&&(!Ledge||bit(Ledge[k.id],c))&&!k.critical.has(c)));
  let M=Array(m).fill(-1), L=kids.map(()=>-1);
  function aug(j,seen){
   for(const c of O[j])if(!seen.has(c)){
    seen.add(c);
    if(M[c]<0||aug(M[c],seen)){L[j]=c;M[c]=j;return true;}
   }return false;
  }
  for(let j=0;j<L.length;j++)aug(j,new Set());
  const reachable=new Set(R.filter(c=>M[c]<0)), queue=[...reachable],touch=new Set;
  for(let a=0;a<queue.length;a++){
   const c=queue[a];
   for(let j=0;j<L.length;j++)if(L[j]!==c&&O[j].includes(c)&&!touch.has(j)){
    touch.add(j);
    if(L[j]<0)throw Error("augmenting path");
    if(!reachable.has(L[j])){reachable.add(L[j]);queue.push(L[j]);}
   }
  }
  const critical=new Set(R.filter(c=>!reachable.has(c)));
  function select(block=-1){
   if(block>=0&&L.includes(block)){
    const N=L.slice(), pair=M.slice();const j=pair[block];N[j]=-1;pair[block]=-1;
    function alt(i,seen){
      for(const c of O[i])if(c!==block&&!seen.has(c)){seen.add(c);if(pair[c]<0||alt(pair[c],seen)){N[i]=c;pair[c]=i;return true;}}
      return false;
    }
    const before=N.filter(x=>x>=0).length;
    // The disabled color frees one child, but another previously unmatched child can take the free opportunity.
    outer: for(let i=0;i<N.length;i++) if(N[i]<0&&alt(i,new Set()))break outer;
    if(N.filter(x=>x>=0).length-before!==+( !critical.has(block)))throw Error("critical mismatch");
    return N;
   }return L;
  }
  function witness(block=-1){
   const f=select(block);
   for(let i=0;i<f.length;i++){
    const c=f[i];if(c>=0)pack.push([kids[i].id,c]);
    kids[i].witness(c);
   }
  }
  function cover(){
   for(const c of critical)coverS.push([v,c]);
   for(const i of touch)coverH.push(kids[i].id);
   for(const k of kids)k.cover();
  }
  return {critical,witness,cover};
 }
 for(let v=0;v<n;v++)if(!seen[v]){const k=rec(v,-1);k.cover();k.witness();}
 return {pack,coverH,coverS};
}
function brute(H,P,m,Ledge=null){
 let triples=[];
 for(let i=0;i<H.length;i++){
  const [u,v]=H[i];for(let c=0;c<m;c++)if((P[u]&P[v]&(Ledge?Ledge[i]:-1))>>c&1){
   const a=H.length+u*m+c,b=H.length+v*m+c;
   triples.push([i,c,[i,a,b].reduce((s,x)=>s|(1n<<BigInt(x)),0n)]);
  }
 }
 let memo1=new Map(),memo2=new Map();
 function independent(S){
  if(!S.length)return 0;
  let key=S.map(x=>x.join()).join(';');if(memo1.has(key))return memo1.get(key);
  let [t,...a]=S,z=Math.max(independent(a),1+independent(a.filter(x=>!(x[2]&t[2]))));memo1.set(key,z);return z;
 }
 function transversal(S){
  if(!S.length)return 0;
  let key=S.map(x=>x.join()).join(';');if(memo2.has(key))return memo2.get(key);
  let bits=S[0][2],best=10000;
  while(bits){let x=bits&-bits;bits-=x;best=Math.min(best,1+transversal(S.filter(t=>!(t[2]&x))));}
  memo2.set(key,best);return best;
 }
 return [independent(triples),transversal(triples)];
}
function validate(H,P,m,ans,Ledge=null){
 const E=new Set(),C=new Set(),K=new Set(ans.coverH),S=new Set(ans.coverS.map(a=>a.join()));
 for(const [j,c] of ans.pack){
  const [u,v]=H[j];if(E.has(j)||C.has([u,c].join())||C.has([v,c].join())||!((P[u]&P[v]&(Ledge?Ledge[j]:-1))>>c&1))throw Error("bad packing");
  E.add(j);C.add([u,c].join());C.add([v,c].join());
 }
 for(let j=0;j<H.length;j++){const [u,v]=H[j];for(let c=0;c<m;c++)if(((P[u]&P[v]&(Ledge?Ledge[j]:-1))>>c&1)&&!K.has(j)&&!S.has([u,c].join())&&!S.has([v,c].join()))throw Error("not a cover");}
 if(E.size!==K.size+S.size)throw Error("not tight");
}
function rand(){
 let a=123951;
 return n=>((a=(Math.imul(a,1664525)+1013904223)|0)>>>8)%n;
}
function sample(){
 let r=rand(),counts=0,enumerated=0,memos=[];
 for(let j=0;j<1800;j++){
  let n=1+j%10,m=1+(j%4),H=[];
  for(let i=1;i<n;i++)if(r(6))H.push([r(i),i]);
  let P=Array.from({length:n},()=>r(1<<m));
  let a=treePackCover(H,P,m);validate(H,P,m,a);counts++;
  if(n<=7&&m<=3){const q=brute(H,P,m);if(q[0]!==a.pack.length||q[0]!==q[1])throw Error("brute disagrees");enumerated++;}
 }
 return {counts,enumerated};
}
function cycles(){
 let R=[];
 for(let n=4;n<=7;n++){
  let H=Array.from({length:n},(_,i)=>[i,(i+1)%n]),m=2,w=null, counter=0, tried=0;
  for(let b=0;b<1<<(2*n);b++){
   let P=Array.from({length:n},(_,i)=>(b>>(2*i))&3);
   let [v,t]=brute(H,P,m);tried++;
   if(v<t){counter++;w??={P,v,t};}
  }
  R.push({n,m,tried,counter,w});
 }
 return R;
}
function arbitrary(){
 let r=rand(),counts=0,enumerated=0,totalWidth=0;
 for(let j=0;j<1800;j++){
  let n=1+j%10,m=1+(j%4),H=[];
  for(let i=1;i<n;i++)if(r(8))H.push([r(i),i]);
  let P=Array.from({length:n},()=>r(1<<m)),L=H.map(([u,v])=>P[u]&P[v]&r(1<<m));
  let a=treePackCover(H,P,m,L);validate(H,P,m,a,L);counts++;
  if(n<=7&&m<=3){const q=brute(H,P,m,L);if(q[0]!==a.pack.length||q[0]!==q[1])throw Error("brute disagrees");enumerated++;}
 }
 const C4=[[0,1],[1,2],[2,3],[3,0]],b=brute(C4,[7,7,7,7],3,[5,3,6,4]);
 if(b.join()!=='3,4')throw Error('wrong C4 arbitrary list obstruction');
 return {counts,enumerated,C4AbstractObstruction:b};
}
function varied(){
 let r=rand(),data=[];
 for(const [n,m,full] of [[4,3,true],[4,4,true],[6,3,false],[6,4,false],[8,3,false],[8,4,false]]){
  const H=Array.from({length:n},(_,i)=>[i,(i+1)%n]);let N=full?1<<(m*n):450,w=null,cnt=0;
  let cache=new Map();
  for(let i=0;i<N;i++){
   let P=Array.from({length:n},(_,j)=>full?(i>>(m*j))&((1<<m)-1):r(1<<m));
   let E=H.map(([u,v])=>P[u]&P[v]).join(),v=cache.get(E);
   if(!v){v=brute(H,P,m);cache.set(E,v);}
   if(v[0]<v[1]){cnt++;w??={P,v};}
  }
  data.push({n,m,checks:N,distinct:cache.size,cnt,w});
 }
 return data;
}

function minForestCover(H,P,forced){
 const n=P.length,A=P.map(()=>[]),seen=P.map(()=>false);H.forEach(([u,v])=>{A[u].push(v);A[v].push(u);});
 const pop=x=>{let a=0;for(;x;x&=x-1)a++;return a;};
 function rec(v,parent){
  if(seen[v])throw Error("not forest");seen[v]=true;
  const K=A[v].filter(u=>u!==parent).map(u=>rec(u,v));
  const ret=[];
  for(let U=P[v];;U=(U-1)&P[v]){
    if(!(U&forced[v]))ret.push([U,pop(P[v]^U)+K.reduce((x,k)=>x+Math.min(...k.map(([V,q])=>q+ +(!!(V&U)))),0)]);
    if(!U)break;
  }
  return ret;
 }
 let ans=0;for(let i=0;i<n;i++)if(!seen[i])ans+=Math.min(...rec(i,-1).map(z=>z[1]));return ans;
}
function close(H,P,m,e){
 let H0=H.filter((_,i)=>i!==e),[u,v]=H[e],L=P[u]&P[v],q=treePackCover(H0,P,m).pack.length;
 let up=false,cover=false,tests=0;
 for(let c=0;c<m;c++)if((L>>c)&1){
  const Q=P.slice();Q[u]^=1<<c;Q[v]^=1<<c;
  if(treePackCover(H0,Q,m).pack.length===q)up=true;
 }
 for(let s=L;;s=(s-1)&L){
  let forced=P.map(()=>0);forced[u]=s;forced[v]=L^s;
  tests++;if(minForestCover(H0,P,forced)===q)cover=true;if(!s)break;
 }
 return [q+ +up,q+ +!cover,tests];
}
function late(){
 let r=rand(),data=[];
 for(const H of [
  [[0,1],[1,2],[2,3],[3,0],[3,4]],
  [[0,1],[1,2],[2,3],[3,0],[0,4],[2,5]],
  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]],
  [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,6],[6,0]],
  [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[6,7],[7,4]]
 ]){
  const n=1+Math.max(...H.flat()),m=3,N=1500;let lessons=0,w=null,cnt=0,all24=0;
  let cache=new Map;
  for(let j=0;j<N;j++){
   let P=Array.from({length:n},()=>r(8));
   let E=H.map(([u,v])=>P[u]&P[v]).join(),v=cache.get(E);
   if(!v){v=brute(H,P,m);cache.set(E,v);}
   if(v[0]<v[1]){cnt++;w??={P,v};}
   if(H.length-n+1===1){
    const c=close(H,P,m,3);
    if(c[0]!==v[0]||c[1]!==v[1])throw Error("closure disagrees");
    lessons+=c[2];
   }
  }
  data.push({n,edges:H.length,checks:N,distinct:cache.size,cnt,w,constrained:lessons});
 }
 return data;
}
function threeSwitch(){
 let out=[];
 for(let n=6;n<=18;n+=2){
  let H=Array.from({length:n},(_,i)=>[i,(i+1)%n]),P=Array(n).fill(0);
  [0,2,4].forEach((a,c)=>{const e=[2,4,n+(0)][c];for(let j=a;j<=e+1;j++)P[j%n]|=1<<c;});
  let N=H.reduce((s,[u,v])=>s+[0,1,2].filter(c=>P[u]&P[v]&(1<<c)).length,0);
  if(N!==n+3)throw Error("wrong triangle count");
  let a=close(H,P,3,3);
  if(a[0]!==Math.floor(N/2)||a[1]!==Math.ceil(N/2))throw Error("wrong gap");
  let b=n<=12?brute(H,P,3):null;
  if(b&&(a[0]!==b[0]||a[1]!==b[1]))throw Error("direct mismatch");
  out.push({n,N,P,v:a[0],t:a[1]});
 }
 return out;
}
const R={forest:sample(),selected:arbitrary(),twoColorCycles:cycles(),largerCyclePalettes:varied(),closureControls:late(),evenCycleWitness:threeSwitch()};
if(R.largerCyclePalettes.slice(0,2).some(x=>x.cnt))throw Error("C4 palette theorem");
if(R.twoColorCycles.filter(x=>!(x.n&1)).some(x=>x.counter))throw Error("two-color even cycle");
console.log(JSON.stringify(R,null,2));
