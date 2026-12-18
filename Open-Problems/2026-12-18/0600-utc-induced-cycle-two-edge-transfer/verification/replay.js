"use strict";
// No dependencies. Exhaustive up to labeled order 8.
const run=()=>{
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n}, neg=-1000, key=A=>A.join();
function full(n,edges){const A=Array(n).fill(0);for(const [u,v] of edges){A[u]|=1<<v;A[v]|=1<<u;}let best=0;for(let S=1;S<1<<n;S++){let k=pc(S);if(k<=best)continue;let ok=true;for(let U=S;U;U&=U-1){const i=31-Math.clz32(U&-U);if(pc(A[i]&S)!==2){ok=false;break;}}if(ok)best=k;}return best;}
function graphs(n){const G=[],A=Array(n).fill(0),d=Array(n).fill(3);function rec(i){if(i===n){let R=1;for(;;){let B=R;for(let j=0;j<n;j++)if(R>>j&1)B|=A[j];if(B===R)break;R=B;}if(R===(1<<n)-1)G.push(A.slice());return;}const v=[];for(let j=i+1;j<n;j++)if(d[j])v.push(j);if(d[i]>v.length)return;const m=d[i];for(let j=0;j<1<<v.length;j++)if(pc(j)===m){for(let k=0;k<v.length;k++)if(j>>k&1){const u=v[k];d[u]--;A[u]|=1<<i;A[i]|=1<<u;}d[i]=0;rec(i+1);d[i]=m;for(let k=0;k<v.length;k++)if(j>>k&1){const u=v[k];d[u]++;A[u]^=1<<i;A[i]^=1<<u;}}}rec(0);return G;}
function signature(A,u,v,deleted=false){const n=A.length;let B=A.slice();if(!deleted){B[u]^=1<<v;B[v]^=1<<u;}let R=Array(5).fill(neg);for(let S=0;S<1<<n;S++){const z=(S>>u&1)+2*(S>>v&1);let want=-1,ok=true;for(let T=S;T;T&=T-1){const i=31-Math.clz32(T&-T),d=pc(B[i]&S);if(i===u||i===v){if((d!==1&&d!==2)||want!==-1&&d!==want){ok=false;break;}want=d;}else if(d!==2){ok=false;break;}}if(ok&&(want!==1||z===3)){const j=want===1?4:z;R[j]=Math.max(R[j],pc(S));}}return R;}
const reps=new Map, census={};let smallBad=null;
for(let n of [4,6,8]){const G=graphs(n), p=new Set;let safe=0, badRoute=0, badSide=0;
for(const A of G){for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(A[u]>>v&1){const R=signature(A,u,v);p.add(key(R));if(Math.min(R[4],Math.max(R[0],R[1]),Math.max(R[0],R[2]))>=n/2)safe++;if(R[4]<n/2){badRoute++;smallBad??={A,u,v,R};}if(Math.min(Math.max(R[0],R[1]),Math.max(R[0],R[2]))<n/2)badSide++;for(let rev of [0,1]){const S=rev?[R[0],R[2],R[1],R[3],R[4]]:R;const k=[n,key(S)].join(';');if(!reps.has(k))reps.set(k,{A,u:rev?v:u,v:rev?u:v,R:S,n});}}}census[n]={graphs:G.length,profiles:p.size,safe,badRoute,badSide};}
const V=[...reps.values()];let pairs=0,global=null,delta=0,weak=null,checks=0;
for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let X=V[i],Y=V[j], A=X.R,B=Y.R, sum=Math.max(A[4]+B[4],...A.slice(0,4).flatMap((a,k)=>B.slice(0,4).map((b,l)=>k&l?neg:a+b))), opt=Math.max(A[0],A[1],A[2],A[4])+Math.max(B[0],B[1],B[2],B[4]); pairs++;if(sum<(X.n+Y.n)/2)global??={X,Y,sum};if(sum-opt<delta){delta=sum-opt;weak={X,Y,sum,opt};}
if((i*127+j*773)%17===0||i===0||sum-opt<0&&weak.X===X&&weak.Y===Y){
 const ed=[];for(let [Z,off] of [[X,0],[Y,X.n]])for(let a=0;a<Z.n;a++)for(let b=a+1;b<Z.n;b++)if(Z.A[a]>>b&1&&!([Z.u,Z.v].includes(a)&&[Z.u,Z.v].includes(b)))ed.push([a+off,b+off]);ed.push([X.u,Y.u+X.n],[X.v,Y.v+X.n]);if(full(X.n+Y.n,ed)!==sum)throw Error("join mismatch");checks++;}
}let collarChecks=0; const collars={}; for(const {A:orig,u:a,v:b,R,n} of V){let A=orig.slice(),u=a,v=b,Q=R; A[u]^=1<<v;A[v]^=1<<u; for(let k=1;k<=12;k++){let x=A.length,y=x+1;A[u]|=1<<x;A[v]|=1<<y;A.push(1<<u|1<<y,1<<v|1<<x);u=x;v=y;const M=Math.max(...Q.slice(0,4));Q=[M,neg,neg,2+Q[4],2+Q[0]];if(k<=4){const lit=signature(A,u,v,true);if(Q.some((q,j)=>q<0?lit[j]>=0:lit[j]!==q))throw Error('collar');collarChecks++;}const gain=Math.min(Q[0],Q[4])-n/2-k; collars[k]=Math.min(collars[k]??99,gain);}} return {collarChecks,collars,census,orderedProfiles:V.length,profiles:V,smallBad,pairs,checks,delta,weak,global};
};
const {profiles,...r}=run();
if(r.orderedProfiles!==19||r.pairs!==190||r.checks!==30||r.collarChecks!==76||r.delta!==-2||r.global)throw Error("census changed");
console.log(JSON.stringify(r));
