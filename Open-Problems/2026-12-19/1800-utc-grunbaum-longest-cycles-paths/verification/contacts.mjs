function checkContacts(k,W){
const D=W.map(s=>Array.from({length:k},(_,i)=>i+1).filter(i=>s>>(i-1)&1));
const m=D.map(s=>s[0]),M=D.map(s=>s.at(-1)), z=m.map((a,i)=>a+M[i]);
let incid=0,runs=0,holes=0,adj=0;
for(let i=0;i<W.length;i++){incid+=D[i].length;holes+=M[i]-m[i]+1-D[i].length;runs+=D[i].filter((x,j)=>j===0||x>D[i][j-1]+1).length;adj+=D[i].filter((x,j)=>j>0&&x===D[i][j-1]+1).length;}
if(runs!==incid-adj||runs>W.length+holes)throw Error('run identity');
let TV=0,raw=0;for(let i=0;i<W.length;i++){
let j=(i+1)%W.length,sep=0;for(let a of D[i])for(let b of D[j])sep=Math.max(sep,Math.abs(a-b));TV+=Math.abs(z[i]-z[j]);raw+=2+sep;}
let extra=0;for(let a of D.at(-1))for(let b of D[0])extra=Math.max(extra,Math.abs(a-b));
let path=raw-(2+extra)+1+Math.max(M[0], k+1-m[0])+Math.max(M.at(-1),k+1-m.at(-1));
let pathTV=TV-Math.abs(z.at(-1)-z[0])+Math.abs(z.at(-1)-(k+1))+Math.abs(z[0]-(k+1));
if(raw!==W.length+incid+holes+TV/2||path!==W.length+incid+holes+k+pathTV/2)throw Error('gap identities');
if(raw<2*incid-adj+TV/2||path<2*incid-adj+k+pathTV/2)throw Error('incidence bound');
if(W.includes(1)&&W.includes(1<<(k-1))&&(TV<4*k-4||pathTV<4*k-4))throw Error('endpoint singleton');
if(W.includes(1<<(k-1))&&D.some(x=>x[0]===1)&&(TV<2*k-2||pathTV<2*k-2))throw Error('one exterior terminal');
}
function contacts(){
 const counts=[];for(let [k,d] of [[2,8],[3,6],[4,4],[5,3],[6,3],[7,2],[8,2]]){let num=0,W=[],N=(1<<k)-1;
 function r(i){if(i===d){checkContacts(k,W);num++;return;}for(let v=1;v<=N;v++){W.push(v);r(i+1);W.pop();}}
 r(0);counts.push([k,d,num]);}return counts;
}
function literalDetours(){
let rng=6191800,C=0,P=0,E=0;function ri(k){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%k;}
for(let k=2;k<=15;k++)for(let q=0;q<80;q++){
let n=6+ri(9),a=Array.from({length:n+k},()=>new Set());function edge(u,v){a[u].add(v);a[v].add(u);}
for(let i=0;i<n;i++)edge(i,(i+1)%n);for(let z=0;z<k-1;z++)edge(n+z,n+z+1);
const S=Array.from({length:n},()=>[]);for(let v=0;v<n;v++)for(let j=0;j<k;j++)if(ri(9)===0){S[v].push(j);edge(v,n+j);}
const W=S.map((s,i)=>s.length?i:-1).filter(i=>i>=0);if(W.length<2)continue;
function out(u,v){let x=[];for(let i=u;;i+=(v>=u?1:-1)){x.push(n+i);if(i===v)return x;}}
function valid(nodes,closed,edges=a){return new Set(nodes).size===nodes.length&&nodes.length>n&&nodes.every((x,j)=>j===0||edges[nodes[j-1]].has(x))&&(!closed||edges[nodes.at(-1)].has(nodes[0]));}
for(let j=0;j<W.length;j++){let i=W[j],b=W[(j+1)%W.length],gap=(n+b-i)%n;for(let u of S[i])for(let v of S[b])if(gap<=Math.abs(u-v)+1){
let R=[];for(let t=b;t!==i;t=(t+1)%n)R.push(t);let B=[i,...out(u,v),...R];if(!valid(B,true))throw Error('literal cycle');C++;
if(j+1<W.length){let L=[...Array.from({length:i+1},(_,x)=>x),...out(u,v),...Array.from({length:n-b},(_,x)=>b+x)];if(!valid(L,false))throw Error('literal path');P++;}
}}
for(let t of [0,1]){let v=t?W.at(-1):W[0],lim=t?n-1-v:v;for(let j of S[v])for(let e of [0,k-1])if(Math.abs(j-e)+1>lim){let Z=t?[...Array.from({length:v+1},(_,x)=>x),...out(j,e)]:[...out(e,j),...Array.from({length:n-v},(_,x)=>v+x)];if(!valid(Z,false))throw Error('literal arm');E++;}}
}
return {C,P,E};}
const a=contacts(),b=literalDetours();
if(a.reduce((s,x)=>s+x[2],0)!==535827||b.C!==16234||b.P!==14107||b.E!==5856)throw Error('wrong control counts');
console.log(JSON.stringify({contactWords:a,literalDetours:b}));