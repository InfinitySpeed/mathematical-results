// Exhaustive dense threshold at small orders; literal Clebsch equality and projective q cases.
function pop(x){x>>>=0;let n=0;while(x){x&=x-1;n++}return n}
function cliqueMax(adj,R){let n=adj.length,best=0;for(let T=R;;T=(T-1)&R){let t=pop(T);if(t>best){let ok=true;for(let i=0;i<n;i++)if(T&(1<<i)){if((adj[i]&T)!==(T&~(1<<i))){ok=false;break}}if(ok)best=t}if(!T)break}return best}
function connected(adj,D=0){let R=((1<<adj.length)-1)&~D,F=R&-R,last;do{last=F;for(let i=0;i<adj.length;i++)if(F&(1<<i))F|=adj[i]&R}while(last!==F);return R===F}
function choose(n,t,cb){function go(i,l,mask){if(!l){cb(mask);return}for(let j=i;j<=n-l;j++)go(j+1,l-1,mask|(1<<j))}go(0,t,0)}
let graphs=0,thresholds=0,equality=0,obstructions=0,bounded=0;
for(let n=2;n<=6;n++){let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);let all=(1<<n)-1;
for(let v=0;v<1<<P.length;v++){let G=Array(n).fill(0);for(let i=0;i<P.length;i++)if(v&(1<<i)){let [a,b]=P[i];G[a]|=1<<b;G[b]|=1<<a}if(!connected(G))continue;graphs++;
let delta=Math.min(...G.map(pop)),d=n-1-delta,H=G.map((a,i)=>all&~a&~(1<<i)),min=Infinity;
for(let [a,b] of P)if(G[a]&(1<<b))min=Math.min(min,cliqueMax(G,all&~(G[a]|G[b]|(1<<a)|(1<<b))));
for(let k=2;k<=n;k++){if(k*delta>d*(d-1)){thresholds++;if(min>=k)throw Error("threshold")}
if(k*delta===d*(d-1)){equality++;let SR=H.every(x=>pop(x)===d)&&P.every(([a,b])=>pop(H[a]&H[b])===((H[a]&(1<<b))?0:k));if((min>=k)!==SR)throw Error("equality");if(SR)obstructions++}
let limit=2+2*Math.floor(d*(d-1)/(k*delta));let resolved=false;for(let t=0;t<=Math.min(n,limit);t++){choose(n,t,D=>{if(resolved)return;let NS=D;for(let i=0;i<n;i++)if(D&(1<<i)){if(!(G[i]&D))return;NS|=G[i]}if(cliqueMax(G,all&~NS)<k)resolved=true});if(resolved)break}if(!resolved)throw Error("general bound");bounded++}
}}
const V=Array.from({length:32},(_,i)=>i).filter(x=>pop(x)%2===0),N=16,H=V.map(a=>V.reduce((s,b,j)=>s|((pop(a^b)===4?1:0)<<j),0)),G=H.map((a,i)=>65535&~a&~(1<<i));
let pairs=0,cut=0,triples=0,witness=null;
for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){if(pop(H[a]&H[b])!==((H[a]&(1<<b))?0:2))throw Error("Clebsch");if(G[a]&(1<<b)){pairs++;if(cliqueMax(G,H[a]&H[b])!==2)throw Error("Clebsch pair")}}
choose(N,3,D=>{let NS=D;for(let i=0;i<N;i++)if(D&(1<<i)){if(!(G[i]&D))return;NS|=G[i]}triples++;if(cliqueMax(G,65535&~NS)<2)witness=D});
if(!witness)throw Error("Clebsch triple");
choose(N,9,D=>{cut++;if(!connected(G,D))throw Error("Clebsch cut")});
let fieldCases=0,fieldPairs=0;
for(let p of [2,3,5,7,11]){
let X=[];for(let i=0;i<4;i++){let count=p**(3-i);for(let a=0;a<count;a++){let x=Array(4).fill(0);x[i]=1;let z=a;for(let j=i+1;j<4;j++){x[j]=z%p;z=Math.floor(z/p)}X.push(x)}}
const B=(x,y)=>(x[0]*y[2]+x[1]*y[3]-x[2]*y[0]-x[3]*y[1])%p!==0;
let size=X.length;
for(let i=0;i<size;i++){let deg=0;for(let j=0;j<size;j++)if(B(X[i],X[j]))deg++;if(deg!==p**3)throw Error("field deg")}
let seed=42;
for(let i=0;i<size;i++)for(let j=i+1;j<size;j++)if(B(X[i],X[j])){seed=(Math.imul(seed,1664525)+1013904223)>>>0;if(p>5&&seed%100!==0)continue;let R=X.filter(z=>!B(X[i],z)&&!B(X[j],z));if(R.length!==p+1||R.some((u,i)=>R.some((v,j)=>i!==j&&!B(u,v))))throw Error("field residual");fieldPairs++}
let D=[[1,0,0,0],[0,0,1,0],[1,1,0,0]],R=X.filter(z=>D.every(y=>!B(y,z)));if(R.length!==1)throw Error("triple rem");fieldCases++
}
let out={graphs,thresholds,equality,obstructions,bounded,Clebsch:{pairs,cut,triples,witness},fieldCases,fieldPairs};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
