console.log((()=>{
const stats={raw:0,states:0,composed:0,subsets:0,theorem:0,classes:0};let seed=19742;
const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
const V=n=>Array.from({length:n},(_,i)=>i);
function raw(A,s){let all=(1<<A.length)-1,L=[new Set,new Set],m=0,z=0,f=0;
for(let i=0;i<A.length;i++){let c=s>>i&1,t=c?all^s:s,x=A[i]&t;if(L[c].has(x))return null;L[c].add(x);m|=1<<c;if(!x)z|=1<<c;if(x===t)f|=1<<c;}
return [m,z,f];}
function cat(A){let R=new Map;for(let s=0;s<1<<A.length;s++){stats.subsets++;let v=raw(A,s);if(!v)continue;let k=v.join(),p=s.toString(2).replace(/0/g,"").length,t=R.get(k);if(!t||p<t.p)R.set(k,{v,p,s});}return R;}
function graph(n){let A=V(n).map(()=>0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rng(2)){A[i]|=1<<j;A[j]|=1<<i;}return A;}
function twin(Q,i,j){let e=Q[i]>>j&1;return ((Q[i]^Q[j])&~((1<<i)|(1<<j)))===0?e:-1;}
function noTwin(A){return V(A.length).every(i=>V(i).every(j=>twin(A,i,j)<0));}
function host(Q,M){let start=0,parts=M.map(A=>{let r={start,len:A.length,mask:((1<<A.length)-1)<<start};start+=A.length;return r;});return M.flatMap((A,i)=>A.map(a=>(a<<parts[i].start)|parts.reduce((z,b,j)=>z+((Q[i]>>j&1)?b.mask:0),0)));}
function merge(Q,K){let d=Q.length,M=0,Z=0,F=0;
 for(let c of [0,1]){let b=1<<c,o=3^b,O=0;for(let j=0;j<d;j++)if(K[j][0]&o)O|=1<<j;
 for(let i=0;i<d;i++)if(K[i][0]&b){M|=b;let U=O&~(1<<i);
 if((K[i][1]&b)&&!(Q[i]&U))Z|=b;
 if((K[i][2]&b)&&!(U&~Q[i]))F|=b;
 for(let j=i+1;j<d;j++)if(K[j][0]&b){
 if((Q[i]^Q[j])&(U&~(1<<j)))continue;
 let flag=(Q[i]>>j&1)?2:1;if((K[i][flag]&K[j][flag]&b)!==0)return null;}}}
return [M,Z,F];}
for(let k=0;k<850;k++){let d=2+rng(4),Q=graph(d),M=V(d).map(i=>graph(1+rng(d>3?2:4))),A=host(Q,M), R=cat(A), D=new Map, K=M.map(cat);
function rec(i,S,p){if(i===d){stats.states++;let a=merge(Q,S);if(a){let k=a.join();D.set(k,Math.min(p,D.get(k)??Infinity));}return;}
for(let t of K[i].values())rec(i+1,S.concat([t.v]),p+t.p);}
rec(0,[],0);if(R.size!==D.size||[...R].some(([k,t])=>D.get(k)!==t.p))throw Error("state mismatch");stats.raw++;}
const p4=[2,5,10,4],A5=[[30,21,11,5,3],[10,5,2,1,0],[20,12,3,2,1]];
const lib=[p4,...A5];for(let i=0;i<900;i++){let Q=graph(1+rng(5)),M=Q.map(()=>lib[rng(lib.length)]),K=M.map(cat);
if(M.some(A=>!noTwin(A)))throw Error("module twins");
let S=[];for(let j=0;j<Q.length;j++){let modes=V(Q.length).filter(k=>k!==j&&twin(Q,j,k)>=0).map(k=>twin(Q,j,k));if(new Set(modes).size>1)throw Error("twin signs");
let mode=modes[0]??0,A=M[j],candidate=null;let all=(1<<A.length)-1;for(let s=1;s<all;s++){let v=raw(A,s);if(!v)continue;if(V(A.length).every(x=>mode===0?((A[x]&(s>>x&1?all^s:s))!==0||A[x]===0):((A[x]&(s>>x&1?all^s:s))!==(s>>x&1?all^s:s)||(A[x]|1<<x)===all))){candidate={s,v};break;}}
if(!candidate)throw Error("no decorated local witness");S.push(candidate);stats.classes++;}
let s=0,o=0;for(let j=0;j<M.length;j++){s|=S[j].s<<o;o+=M[j].length;}const H=host(Q,M);if(!noTwin(H))continue;let v=raw(H,s);if(!v||v[1]){ // An isolated quotient module with a local isolate was not eligible.
 if(H.some(x=>!x))continue;throw Error("transfer failed");
}stats.theorem++;}
for(let k=0;k<300;k++){const Q=graph(4+rng(4));for(let i=0;i<4;i++)Q[i]=(Q[i]&~15)|p4[i];const M=Q.map((_,i)=>i<4?[0]:p4);const A=host(Q,M);let s=6;for(let i=4;i<Q.length;i++)s|=6<<(4+4*(i-4));let z=raw(A,s);if(!z||z[1])throw Error("clean transfer");stats.composed++;}return stats;})());
console.log((()=>{let R=[];for(let n=4;n<=6;n++){let N=(1<<n)-1,V=[...Array(n).keys()],E=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j]));let n0=0,H={},W={};for(let a=0;a<1<<E.length;a++){let A=Array(n).fill(0);E.forEach(([i,j],k)=>{if(a>>k&1){A[i]|=1<<j;A[j]|=1<<i;}});if(new Set(A).size<n||new Set(A.map((x,i)=>x|1<<i)).size<n)continue;n0++;let good=0;for(let s=1;s<N;s++){let K=[new Set,new Set],ok=true;for(let v of V){let c=s>>v&1,op=c?N^s:s,x=A[v]&op;if(K[c].has(x)){ok=false;break;} K[c].add(x);}if(!ok)continue;
let flags=[+K[0].has(0),+K[0].has(s),+K[1].has(0),+K[1].has(N^s)];if(!flags[0]&&!flags[2])good|=1;if(!flags[1]&&!flags[3])good|=2;if(!flags[0]&&!flags[3])good|=4;if(!flags.some(Boolean))good|=8;}
H[good]=(H[good]||0)+1;W[good]??=A;}R.push({n,n0,H,W});}return R})());
