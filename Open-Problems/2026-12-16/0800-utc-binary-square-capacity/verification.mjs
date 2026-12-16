const assert=(x,msg)=>{if(!x)throw Error(msg)};
const states=[0,1,2,3,7,11,15],ids=Array.from({length:8},(_,i)=>i);
const get=(S,i)=>!!(S&(1<<i));
function literal(q){
 let sq=new Set;for(let i=1;i<q;i++){const e=(i*i)%q;if(e)sq.add(e);}
 const M=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>sq.has((j-i+q)%q)));
 const hist={};
 function accept(xs){
   const adj=xs.map(a=>xs.filter(b=>M[a][b]));const indeg=Array(q).fill(0);
   adj.forEach(row=>row.forEach(x=>indeg[x]++));const Q=xs.filter(x=>!indeg[x]);
   for(let j=0;j<Q.length;j++)for(const y of adj[xs.indexOf(Q[j])])if(--indeg[y]===0)Q.push(y);
   if(Q.length!==xs.length)return;
   let state=0;for(let x of xs){state|=1<<(x%2);for(let y of xs)if(M[x][y]&&(x+y)%2)state|=1<<(2+x%2);}
   hist[state]=Math.max(hist[state]??0,xs.length);
 }
 for(let s=0;s<2**q;s++)accept(Array.from({length:q},(_,i)=>i).filter(i=>get(s,i)));
 return hist;
}
function transition(a){
 const R=Array.from({length:8},()=>Array(8).fill(false)),odd=[];
 let mask=0,s=0;
 for(let i=0;i<4;i++){const x=a[i];
  for(let f=0;f<2;f++)if(get(x,f)){mask|=1<<(i+4*f);s|=1<<(i%2);}
  if(get(x,2))R[i][i+4]=true;
  if(get(x,3))R[i+4][i]=true;
 }
 for(let u of ids){const v=(u+1)%8;if(get(mask,u)&&get(mask,v)){R[u][v]=true;odd.push([u,v]);s|=1<<(2+u%2);}}
 for(let z of ids)for(let u of ids)for(let v of ids)if(R[u][z]&&R[z][v])R[u][v]=true;
 if(odd.some(([u,v])=>R[v][u]))return -1;
 return s;
}
const edges=[];for(let i of states)for(let j of states)for(let k of states)for(let l of states){const t=[i,j,k,l],p=transition(t);if(p>=0)edges.push([t,p]);}
function next(v,save=null){
 const M={};for(const [a,s] of edges){if(a.some(i=>v[i]===undefined))continue;const c=a.reduce((s,i)=>s+v[i],0n);if(M[s]===undefined||M[s]<c){M[s]=c;if(save)save[s]=a;}}
 return M;
}
const str=x=>states.map(s=>x[s]?.toString()??'-').join(',');
function alt(a){
 let occ=0,cross=[];
 for(let i=0;i<4;i++){const x=a[i];if(x&1)occ|=1<<i;if(x&2)occ|=1<<(i+4);
 if(x&4)cross.push([i,i+4,false]);if(x&8)cross.push([i+4,i,false]);}
 for(let i=0;i<8;i++)if(get(occ,i)&&get(occ,(i+1)%8))cross.push([i,(i+1)%8,true]);
 const adj=ids.map(i=>cross.filter(e=>e[0]===i).map(e=>e[1]));
 function route(a,b,seen){return a===b||!(seen&(1<<a))&&adj[a].some(i=>route(i,b,seen|(1<<a)));}
 if(cross.some(([a,b,odd])=>odd&&route(b,a,0)))return -1;
 let state=0;for(let i of ids)if(get(occ,i))state|=1<<(i%2);
 for(let [a,,odd] of cross)if(odd)state|=1<<(2+a%2);
 return state;
}
let profiles=0;
for(let i of states)for(let j of states)for(let k of states)for(let l of states){const t=[i,j,k,l];assert(transition(t)===alt(t),'transition DFS');profiles++;}
function vector(x,y){return {0:0n,1:x,2:x,3:3n*y/2n,7:2n*y,11:2n*y,15:x+y};}
function winning(x,y){
 return {0:0n,1:2n*(x+y),2:2n*(x+y),3:3n*x,7:4n*x,11:4n*x,15:4n*x+2n*y};
}
const endpoints=[[6n,4n],[10n,6n]];
for(const [x,y] of endpoints)assert(str(next(vector(x,y)))===str(winning(x,y)),'affine endpoint');
const win={0:[0,0,0,0],1:[15,0,15,0],2:[0,15,0,15],3:[0,1,2,1],7:[1,1,2,1],11:[1,2,1,2],15:[1,2,15,15]};
for(const k of states){const c=win[k];assert(transition(c)===k,'winner admissible');for(const [x,y] of endpoints)assert(c.reduce((a,j)=>a+vector(x,y)[j],0n)===winning(x,y)[k],'same winner');}
function asBig(o){return Object.fromEntries(Object.entries(o).map(([s,x])=>[s,BigInt(x)]));}
let v=asBig(literal(4));
assert(str(v)==='0,2,2,-,2,2,3','literal base 4');
v=next(v);assert(str(v)===str(asBig(literal(16)))&&str(v)==='0,6,6,6,8,8,10','literal base16');
let fib=[0n,1n];for(let i=2;i<=124;i++)fib.push(fib[i-1]+fib[i-2]);
let ev=2n,N=0n;const pow6=j=>6n**BigInt(j);
for(let m=1;m<=120;m++){
 if(m>=2){assert(str(v)===str(vector(2n**BigInt(m-1)*fib[m+2],2n**BigInt(m-1)*fib[m+1])),'fib');
  assert(v[15]===2n**BigInt(m-1)*fib[m+3],'maximum');
  v=next(v);}
 assert((ev>N?ev:N)===2n**BigInt(m%2)*pow6(Math.floor(m/2)),'independence');
 [ev,N]=[2n*(ev>N?ev:N),3n*ev];
}
function seed(q,want){
 const sq=new Set;for(let x=1;x<q;x++)if(x*x%q)sq.add(x*x%q);
 let best=[];
 for(let s=0;s<1<<q;s++){
  const X=Array.from({length:q},(_,i)=>i).filter(i=>get(s,i));if(X.length<=best.length)continue;
  const st=X.reduce((u,x)=>u|(1<<(x%2)),0);
  if(st!==want||X.some(a=>X.some(b=>sq.has((b-a+q)%q))))continue;
  best=X;
 }
 return best;
}
let literalInd=[seed(16,1),seed(16,3)].map(x=>x.length);
assert(String(literalInd)==='4,6','literal independence16');
const ac0={0:[],1:[0,2],2:[1,3],7:[0,1],11:[1,2],15:[0,1,2]};
const acMemo=new Map, inMemo=new Map;
function ac(m,s){
 const key=m+','+s;
 if(!acMemo.has(key)){if(m===1)acMemo.set(key,ac0[s]);else{
  const c=m===2&&s===3?[0,1,2,1]:win[s];acMemo.set(key,c.flatMap((t,i)=>ac(m-1,t).map(x=>4*x+i)));}}
 return acMemo.get(key);
}
function independent(m,mode){
 const key='good'+m+','+mode;
 if(inMemo.has(key))return inMemo.get(key);
 let v;
 if(m===1)v=mode===0?[0,2]:mode===1?[1,3]:[];
 else if(mode===2)v=[0,2,5].flatMap(i=>independent(m-1,i>=4?1:0).map(x=>4*x+(i%4)));
 else{
  const a=independent(m-1,0),b=independent(m-1,2),z=a.length>=b.length?a:b;
  v=[mode,mode+2].flatMap(i=>z.map(x=>4*x+i));}
 inMemo.set(key,v);return v;
}
let literalPairs=0,witnesses=0;
for(let m=1;m<=6;m++){
 const q=4**m,S=new Set;for(let x=1;x<q;x++)if(x*x%q)S.add(x*x%q);
 for(const [w,isInd] of [[ac(m,15),false],[independent(m,m%2?0:2),true]]){
  assert(new Set(w).size===w.length&&w.every(x=>Number.isSafeInteger(x)&&x>=0&&x<q),'witness vertices');
  assert(BigInt(w.length)===(isInd?2n**BigInt(m%2)*pow6(Math.floor(m/2)):2n**BigInt(m-1)*fib[m+3]),'witness cardinality');
  const E=w.map(a=>w.flatMap((b,i)=>S.has((b-a+q)%q)?[i]:[]));
  literalPairs+=w.length*w.length;witnesses++;
  if(isInd)assert(E.every(x=>!x.length),'literal independence');
  else{const deg=Array(w.length).fill(0);for(let z of E)for(let b of z)deg[b]++;
   const Q=w.map((_,i)=>i).filter(i=>!deg[i]);for(let a=0;a<Q.length;a++)for(let b of E[Q[a]])if(--deg[b]===0)Q.push(b);
   assert(Q.length===w.length,'literal DAG');}
 }
}
console.log({profiles,accepted:edges.length,endpointRows:endpoints.map(([x,y])=>str(winning(x,y))),literalMasks:65552,literalInd,witnesses,literalPairs});