// Node.js. Runs a separate low-memory branching check through n=6.
// A saturated extension must contain an uncovered vertex or one full covering triple.
function solve(n,maxK,cap=1e7){
const N=1<<n, M=N-1, T=Array.from({length:N},()=>[]), r=Array.from({length:N},()=>new Uint8Array(N));
for(let a=1;a<M;a++)for(let b=1;b<M;b++)r[a][b]=a===b?0:(a&b)===a?1:(a&b)===b?2:3;
for(let a=1;a<M;a++)for(let b=1;b<M;b++)if(r[a][b]===1)for(let c=b+1;c<M;c++)if(r[a][c]===1&&r[b][c]===3)for(let d=1;d<M;d++)if(r[a][d]===3&&r[b][d]===3&&r[c][d]===3){
T[a].push(b,c,d); T[b].push(a,c,d); T[c].push(a,b,d); T[d].push(a,b,c);
}
const S=[],on=new Uint8Array(N), seen=new Set(), bin=Array.from({length:N},(_,i)=>1n<<BigInt(i)); let nodes=0, screened=0,capHit=false;const order=Array.from({length:M-1},(_,i)=>i+1).sort((a,b)=>T[a].length-T[b].length);
function rec(mask,used){
if(seen.has(mask))return; seen.add(mask); if(++nodes>cap){capHit=true;return;}
const rem=maxK-S.length, banned=new Uint8Array(N);
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++){
const a=S[i],b=S[j],c=S[k];
for(let x=1;x<M;x++){if(banned[x]||on[x])continue; if(fork([a,b,c,x],r))banned[x]=1;}
}
let pick; for(const x of order)if(!on[x]&&!banned[x]){
if(!rem)return;
let opts=[[x]],t=T[x]; let possible=0;
for(let i=0;i<t.length;i+=3){let a=t[i],b=t[i+1],c=t[i+2]; if(banned[a]||banned[b]||banned[c])continue;
let cost=3-on[a]-on[b]-on[c];if(cost>rem)continue;
possible++;
if(pick&&possible>=pick.length)break;
opts.push([a,b,c].filter(y=>!on[y]));
}
if(!pick||opts.length<pick.length)pick=opts;
if(pick.length===1)break;
}
if(!pick)return S.slice();

for(const op of pick){if(capHit)break; let ok=true; for(const x of op){for(let i=0;i<S.length&&ok;i++)for(let j=i+1;j<S.length&&ok;j++)for(let k=j+1;k<S.length&&ok;k++)if(fork([S[i],S[j],S[k],x],r))ok=false; if(!ok)break; S.push(x);on[x]=1;}
const orig=used; if(ok){let q=mask;for(const x of op)q|=bin[x]; let w=rec(q,S.length);if(w)return w;}
while(S.length>orig)on[S.pop()]=0;
}
}
function fork(v,R){let iso=0,low=0,up=0;for(let i=0;i<4;i++){let d=0,u=0;for(let j=0;j<4;j++)if(j!==i){let z=R[v[i]][v[j]];d+=z===2;u+=z===1;}if(d+u===0)iso++;if(u===2&&d===0)low++;if(d===1&&u===0)up++;}return iso===1&&low===1&&up===2;}
const witness=rec(0n,0);return {n,maxK,nodes,capHit,witness:witness||null,edges:T.reduce((s,x)=>s+x.length,0)/12};
}
for(let n=3;n<=6;n++){
 const o=solve(n,n-1);if(o.capHit||o.witness)throw new Error(JSON.stringify(o));
 console.log(JSON.stringify(o));
}
