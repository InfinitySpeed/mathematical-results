
var graphs=new Map(), transitions=new Map(), stats=new Map([["",[0,0]]]);
function canonical(A,W){
 const valid=new Set(A.flatMap((N,i)=>W[i]&&N.some(j=>W[j])?[i]:[]));
 const blue=new Set(A.flatMap((N,i)=>!valid.has(i)&&N.some(j=>valid.has(j))?[i]:[]));
 const all=new Set([...valid,...blue]), seen=new Set(), keys=[];
 const N=A.map((L,i)=>L.filter(j=>all.has(j)&&(valid.has(i)||valid.has(j))));
 function rec(i,p){
  return (valid.has(i)?"w":"b")+"("+N[i].filter(j=>j!==p).map(j=>rec(j,i)).sort().join("")+")";
 }
 for(let i of all)if(!seen.has(i)){
  let q=[i];seen.add(i);for(let x of q)for(let y of N[x])if(!seen.has(y)){seen.add(y);q.push(y)}
  let key=q.map(i=>rec(i,-1)).sort()[0];keys.push(key);
  if(!graphs.has(key)){let map=new Map(q.map((x,j)=>[x,j]));graphs.set(key,[q.map(i=>N[i].map(j=>map.get(j))),q.map(i=>valid.has(i))]);}
 }
 return keys.sort();
}
function opts(k){
 if(transitions.has(k))return transitions.get(k);
 const [A,W]=graphs.get(k), out=new Set();
 for(let i=0;i<A.length;i++) {
   let N=A[i];if(!N.some(j=>W[j]))continue;
   const C=W.slice();C[i]=false;for(let j of N)C[j]=false;
   out.add(canonical(A,C).join("|"));
 }
 const r=[...out].map(x=>x?x.split("|"):[]); transitions.set(k,r); return r;
}
function game(L){
 let key=L.join("|");if(stats.has(key))return stats.get(key);
 let d=1e9,s=0;
 for(let i=0;i<L.length;i++)if(i===0||L[i]!==L[i-1])for(let q of opts(L[i])){
   let [a,b]=game(L.slice(0,i).concat(L.slice(i+1),q).sort());d=Math.min(d,b+1);s=Math.max(s,a+1);
 }
 const r=[d,s];stats.set(key,r);return r;
}
function make(k,tail,mark,cut=0){
 const A=[[]];let add=(i)=>{let j=A.length;A.push([i]);A[i].push(j);return j;};
 let v=0;for(let i=0;i<tail;i++)v=add(v);
 let blue=[];for(let i=0;i<k+cut;i++){let c=add(0);if(i>=k)blue.push(c); for(let j=0;j<(i>=k?1:2);j++)add(add(add(c)));}
 let W=A.map((_,i)=>i!==mark&&!blue.includes(i));return canonical(A,W);
}

var upmemo=new Map();
function dOpts(k,t){
 const [A,W]=graphs.get(k);const masks=[]; for(let i=0;i<A.length;i++) if(A[i].some(j=>W[j])){
 let C=W.slice();C[i]=false;for(let j of A[i])C[j]=false;C=C.map((b,j)=>b&&A[j].some(z=>C[z]));masks.push(C.reduce((s,b,j)=>s|(b?1<<j:0),0));}
 return [...new Set(masks)].filter(x=>!masks.some(y=>y!==x&&((x&y)===(t===0?y:x)))).map(x=>canonical(A,W.map((_,j)=>Boolean(x>>j&1))));
}
function up(L){let n=0;for(let k of L){
 if(!upmemo.has(k)){
 const d=Math.min(...dOpts(k,0).map(up)),s=Math.max(...dOpts(k,1).map(up));
 let u=Math.max(d+2,s+1);
 if(u%2&&u-d<3)u++;upmemo.set(k,u);
 }
 n+=upmemo.get(k);
 }return n;
}

var lomemo=new Map();
function low(L){return L.reduce((v,k)=>{
 if(!lomemo.has(k)){
 const d=dOpts(k,0).map(q=>Math.max(3+low(q),...q.flatMap((t,j)=>dOpts(t,1).map(r=>4+low(q.slice(0,j).concat(q.slice(j+1),r))))));
 const s=Math.max(...dOpts(k,1).map(low));
 let w=Math.min(...d,s+2);
 if((w&1)&&w>s+1)w--;
 lomemo.set(k,w);
 }
 return v+lomemo.get(k);
},0)}

const target=[[2,0,13],[3,0,19],[4,0,25],[3,1,20],[4,1,26],[4,2,27]];
let report=[];
for(let [k,h,w] of target){const key=make(k,h,-1); if(up(key)!==w||low(key)!==w)throw Error("gap");report.push({k,h,w,solo:game(key)});}
const checks=[];
const q=make(2,0,-1),p=make(1,0,0),x=make(3,1,-1),z=make(4,2,-1);
for(let L of [q.concat(q),q.concat(p),x.concat(p),q.concat(q,q),z]){
 let G=game(L.sort());checks.push({weights:[low(L),up(L)],exact:G});
}
console.log({report,checks,gameStates:stats.size,upStates:upmemo.size,lowStates:lomemo.size});