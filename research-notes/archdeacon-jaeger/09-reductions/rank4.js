
const mod=x=>(x%5+5)%5;
const mk=(n,edges)=>{let A=Array.from({length:n},()=>[]);edges.forEach(([u,v],k)=>{A[u].push([v,k,1]);A[v].push([u,k,-1])});return A}

function enumerate(G){let {A,E}=G,n=A.length;
let C=[];
for(let b=0;b<1<<(n-1);b++){
 let X=Array(2*E.length).fill(-1),face=0;
 for(let i=0;i<X.length;i++)if(X[i]<0){let at=i;do {X[at]=face;let e=at>>1,v=E[e][1-(at&1)], order=A[v].findIndex(x=>x[1]===e),dir=v>0&&(b>>(v-1)&1)?1:-1;let [,j,s]=A[v][(order+3+dir)%3];at=2*j+(s<0?1:0);}while(at!==i);face++;}
 if(E.some((_,i)=>X[2*i]===X[2*i+1]))continue;
 let N=Array.from({length:face},()=>new Set());
 E.forEach((_,i)=>{let a=X[2*i],b=X[2*i+1];N[a].add(b);N[b].add(a);});
 const K=Array(face).fill(-1);
 const C0=[10,21,2];
 A[0].forEach(([v,e,s],j)=>{let a=X[2*e+(s>0?0:1)],z=X[2*e+(s>0?1:0)];let y=Math.floor(C0[j]/10),w=C0[j]%10;
 if(K[a]!==-1&&K[a]!==y||K[z]!==-1&&K[z]!==w)throw Error('cap');K[a]=y;K[z]=w;});
 let U=K.map((a,i)=>a<0?i:-1).filter(i=>i>=0).sort((a,b)=>N[b].size-N[a].size);
 function paths(i){if(i===U.length){C.push(E.map((_,j)=>10*K[X[2*j]]+K[X[2*j+1]]));return;}let p=U[i];for(let c=0;c<5;c++)if(![...N[p]].some(q=>K[q]===c)){K[p]=c;paths(i+1);K[p]=-1;}}
 paths(0);
}
return C;}
function supported(E,R,Q,n){let d=E.map(([u,v],i)=>R[i]!==Q[i]?[u,v]:null).filter(Boolean);let deg=new Uint8Array(n),a=Array.from({length:n},()=>[]);for(let [u,v] of d){deg[u]++;deg[v]++;a[u].push(v);a[v].push(u);}let j=deg.findIndex(x=>x);let seen=new Set([j]), Qq=[j],br=0;for(let x of Qq){br+=deg[x]===3;if(br>2)return false;for(let y of a[x])if(!seen.has(y)){seen.add(y);Qq.push(y)}}return deg.every((x,j)=>!x||seen.has(j));}
function component(G,C){let V=C.map((_,i)=>i),F=(i)=>{while(V[i]!==i)i=V[i];return i;},A=C.map(()=>0),edges=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(supported(G.E,C[i],C[j],G.A.length)){V[F(j)]=F(i);A[i]++;A[j]++;edges++;}let S={};for(let i=0;i<V.length;i++){let p=F(i);S[p]=(S[p]||0)+1;}return {S:Object.values(S),edges};}

function rootEnumerate(G){let {A,E}=G,n=A.length;
const states=[];let neg=x=>10*(x%10)+Math.floor(x/10);for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)for(let c=0;c<5;c++)if(a!==c&&b!==c){let L=[10*a+b,10*b+c,10*c+a];states.push(L,[L[0],L[2],L[1]]);}
let Ct=Array(n).fill(states);Ct[0]=[[10,21,2]];
let eq=E.map(([u,v],e)=>[A[u].findIndex(x=>x[1]===e),A[v].findIndex(x=>x[1]===e)]);
let out=[];
function go(Ct){
 let flag=true;while(flag){flag=false;for(let i=0;i<E.length;i++){let [u,v]=E[i],[a,b]=eq[i];let X=new Set(Ct[u].map(x=>neg(x[a])));let Y=new Set(Ct[v].map(y=>neg(y[b])));let L=Ct[u].filter(x=>Y.has(x[a])),R=Ct[v].filter(y=>X.has(y[b]));if(!L.length||!R.length)return;if(L.length<Ct[u].length||R.length<Ct[v].length){flag=true;Ct[u]=L;Ct[v]=R;}}}
 let best=-1;for(let u=0;u<n;u++)if(Ct[u].length>1&&(best<0||Ct[u].length<Ct[best].length))best=u;
 if(best<0){out.push(E.map(([u],e)=>Ct[u][0][eq[e][0]]));return;}
 for(let L of Ct[best]) {let rr=Ct.slice();rr[best]=[L];go(rr);}
}
go(Ct);
return out;}

const E=Array.from({length:7},(_,i)=>[0,1,3].map(d=>[i,7+(i+d)%7])).flat();
const G={E,A:mk(14,E)};
const C=enumerate(G),R=rootEnumerate(G);
const cv = C.map(x=>x.join(",")).sort().join("|"); const rv=R.map(x=>x.join(",")).sort().join("|");
if (cv!==rv || C.length!==120) throw Error("independent census disagreement");
const H=component(G,C);if(H.edges!==276||H.S.slice().sort((x,y)=>x-y).join(",")!=="8,112")throw Error("reconfiguration counts");
console.log({counts:C.length,graph:H});



const L=Array(7).fill([10,21,2]).flat(), W=[10,21,2,32,43,24,14,21,42,10,41,4,12,23,31,34,41,13,10,3,31];
function rankChange(x,y){
 let d=Array(14).fill(0),T=Array.from({length:14},()=>[]),m=0;
 for(let j=0;j<E.length;j++)if(x[j]!==y[j]){let [u,v]=E[j];d[u]++;d[v]++;T[u].push(v);T[v].push(u);m++;}
 let n=d.filter(Boolean).length,Q=new Set([d.findIndex(Boolean)]);for(let u of Q)for(let v of T[u]??[])Q.add(v);
 return Q.size===n?[m-n+1,m]:[Infinity,m];
}
if(!C.some(x=>x.join()==L.join())||!C.some(x=>x.join()==W.join())||rankChange(L,W).join()!=='4,15')throw Error('rank4 witness');
const small=C.filter(x=>x.every(y=>Math.floor(y/10)<3&&y%10<3)), large=C.filter(x=>!small.includes(x));if(small.length!==8||large.length!==112)throw Error('palette classes');
let min=Math.min(...small.flatMap(x=>large.map(y=>rankChange(x,y)[0])));if(min!==4)throw Error('separation rank');console.log('Minimum connected exchange rank across 8/112 cut: 4; explicit 15-edge witness checked.');

