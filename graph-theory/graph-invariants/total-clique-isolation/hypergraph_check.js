// Exact literal graph verifier across fifty vertex/edge-connected hypergraph constructions.
let seed=1830;const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
function pop(x){x>>>=0;let n=0;while(x){x&=x-1;n++}return n}
function choose(n,t,cb){function go(i,l,mask){if(!l){cb(mask>>>0);return}for(let j=i;j<=n-l;j++)go(j+1,l-1,mask|(1<<j))}go(0,t,0)}
function graph(c,E,k,ell,edgeOnly){let q=E.length,a=edgeOnly?Math.max(1,ell-k+1):ell,n=c+q*(k+a),adj=Array(n).fill(0);if(n>29)throw Error("too large");
function add(i,j){adj[i]|=1<<j;adj[j]|=1<<i}
for(let i=0;i<c;i++)for(let j=i+1;j<c;j++)add(i,j);
for(let i=0;i<q;i++){let start=c+i*(k+a);for(let x=start;x<start+k+a;x++)for(let y=x+1;y<start+k+a;y++)add(x,y);
let X=[];for(let j=0;j<c;j++)if(E[i]&(1<<j))X.push(j);
for(let j=0;j<ell;j++)add(start+k+(edgeOnly?0:j),X[j])}
return adj}
function hitmin(c,E){for(let t=1;t<=c;t++){let yes=false;choose(c,t,s=>{if(E.every(e=>e&s))yes=true});if(yes)return t}throw Error("no hit")}
function miniso(adj,k,cap){let n=adj.length,all=(1<<n)-1,cl=[];choose(n,k,S=>{let ok=true;for(let i=0;i<n;i++)if(S&(1<<i)){if((S&~(1<<i)&adj[i])!==(S&~(1<<i)))ok=false}if(ok)cl.push(S)});
let trials=0;
for(let t=0;t<=cap;t++){let found=false;choose(n,t,D=>{if(found)return;trials++;let NS=D;for(let i=0;i<n;i++)if(D&(1<<i)){if(!(adj[i]&D))return;NS|=adj[i]}if(cl.some(C=>!(C&NS)))return;found=true});if(found)return [t,trials,cl.length]}
return [-1,trials,cl.length]}
function connected(adj,del){let n=adj.length,left=((1<<n)-1)&~del,reach=left&-left,last;do{last=reach;for(let i=0;i<n;i++)if(reach&(1<<i))reach|=adj[i]&left}while(last!==reach);return reach===left}
function edgeMinCut(adj){const n=adj.length,W=adj.map((a,i)=>Array.from({length:n},(_,j)=>(a>>>j)&1)),V=Array.from({length:n},(_,i)=>i);let best=Infinity;
while(V.length>1){let used=new Set(),w=Array(n).fill(0),last=-1;for(let i=0;i<V.length;i++){let u=-1;for(let x of V)if(!used.has(x)&&(u<0||w[x]>w[u]))u=x;if(i===V.length-1){best=Math.min(best,w[u]);for(let x of V)if(x!==u&&x!==last){W[last][x]+=W[u][x];W[x][last]=W[last][x]}V.splice(V.indexOf(u),1);break}used.add(u);for(let x of V)if(!used.has(x))w[x]+=W[u][x];last=u}}return best}
function canon(c,E){let best=null;function go(P,mask){if(P.length===c){let a=E.map(e=>P.reduce((s,v,i)=>s|(((e>>>v)&1)<<i),0)).sort((a,b)=>a-b).join(',');if(best===null||a<best)best=a;return}for(let i=0;i<c;i++)if(!(mask&(1<<i)))go([...P,i],mask|(1<<i))}go([],0);return best}let trials=0,cliques=0,cuts=0,cases=0,edgeCases=0;let uniq=new Set();
for(let t=0;cases<50&&t<1000;t++){
const ell=2+(t%3),edgeOnly=t%2===1,k=2+(t%4),c=ell+1+(rng()%3),a=edgeOnly?Math.max(1,ell-k+1):ell, q=Math.min(1+(rng()%4),Math.floor((25-c)/(k+a)));
let candidates=[];choose(c,ell,m=>candidates.push(m));let E=[];while(E.length<Math.min(q,candidates.length)){let v=candidates[rng()%candidates.length];if(!E.includes(v))E.push(v)}
let key=JSON.stringify([c,canon(c,E),k,ell,edgeOnly]);if(uniq.has(key))continue;uniq.add(key);let adj=graph(c,E,k,ell,edgeOnly),tau=hitmin(c,E),p=E.length+tau;
let [value,num,cl]=miniso(adj,k,p);if(value!==p)throw Error("isolation "+JSON.stringify({c,E,k,ell,edgeOnly,tau,p,value}));trials+=num;cliques+=cl;
if(!edgeOnly){choose(adj.length,ell-1,D=>{cuts++;if(!connected(adj,D))throw Error("connectivity")});let S=((1<<ell)-1)<<(c+k);if(connected(adj,S))throw Error("cut witness")}
else{let m=edgeMinCut(adj);if(m!==ell)throw Error("edge cut "+m+" "+ell);edgeCases++}
cases++;
}
const out={cases,edgeCases,trials,cliques,cuts,unique:uniq.size};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
