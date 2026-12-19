import {readFileSync} from "node:fs";
import {enumerate} from "./graphs.mjs";
const G=enumerate();
const R=JSON.parse(readFileSync(new URL("./coefficients.json",import.meta.url),"utf8"));
function independentCatalogue(arg){
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};const low=x=>31-Math.clz32(x&-x);
let nCases=0,nPart=0,comparisons=0;
for(const n of [10,12])for(let a=0;a<arg.levels[n].length;a++){
 const G=arg.levels[n][a],E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(G[i]>>j&1)E.push([i,j]);const q=E.length;
 const meet=(a,b)=>a.some(t=>b.includes(t));const B=E.map((e,i)=>E.reduce((v,f,j)=>v|(Number(i!==j&&(meet(e,f)||E.some(h=>meet(h,e)&&meet(h,f))))<<j),0));
 const T=Array.from({length:q},(_,i)=>[1<<i]);for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)if(!(B[i]>>j&1)){
 T[i].push((1<<i)|(1<<j));
 for(let k=j+1;k<q;k++)if(!(B[i]>>k&1)&&!(B[j]>>k&1))T[i].push((1<<i)|(1<<j)|(1<<k));}
 let covers=[];
 function rec(t,k,S){if(!t){covers.push(S);return;}if(pop(t)>3*k||!k)return;
 for(const z of T[low(t)])if((z&t)===z)rec(t^z,k-1,[...S,z]);}
 rec((1<<q)-1,6,[]);const x=arg.cand[n].find(x=>x.id===a);
 const exact=covers.length&&covers.every(y=>y.length===6);
 if(!!x!==!!exact||x&&(covers.length!==x.p.length||x.B.join()!==B.join()))throw Error('partition counts');
 if(x){const shape=pp=>pp.slice().sort((a,b)=>a-b).join(), C=new Set(covers.map(shape));if(x.p.some(p=>!C.has(shape(p))))throw Error('partition data');}
 nCases++;nPart+=covers.length;
}
for(const n of [10,12]){
 const DB=arg.levels[n];
 // A distinct mapping order (fixed connected BFS scaffold), with distance-only invariant.
 const dist=G=>G.map((_,i)=>{let r=Array(n).fill(99);r[i]=0;let S=[i];for(let z=0;z<S.length;z++){let k=S[z];for(let j=0;j<n;j++)if(G[k]>>j&1&&r[j]===99){r[j]=r[k]+1;S.push(j);}}return r;});
 const dd=DB.map(dist), keys=dd.map(D=>D.map(r=>r.slice().sort((a,b)=>a-b).join()).sort().join(';'));
 for(let i=0;i<DB.length;i++)for(let j=i+1;j<DB.length;j++)if(keys[i]===keys[j]){
 let ord=Array.from({length:n},(_,k)=>k).sort((a,b)=>dd[i][0][a]-dd[i][0][b]);
 let used=0,seq=[];
 function now(t){if(t===n)return true;const k=ord[t];for(let v=0;v<n;v++)if(!(used>>v&1)&&seq.every((u,z)=>dd[i][k][ord[z]]===dd[j][v][u])){seq.push(v);used^=1<<v;if(now(t+1))return true;used^=1<<v;seq.pop();}return false;}
 if(now(0))throw Error('isomorph');comparisons++;}
}
return {nCases,nPart,comparisons};
}
function palettes(arg){
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};const low=x=>31-Math.clz32(x&-x);
const BIs=x=>Array.from({length:18},(_,i)=>i).filter(i=>x>>i&1);
let tot=0,connected=0,failShape=[],maxComponents=0;
for(const c of arg.cand[12])for(const P of c.p){
 let F=[...c.B],T=(1<<18)-1,unused=T,components=0,anyCollision=false;
 for(const z of P)for(const i of BIs(z))F[i]=T&~(F[i]|z);
 while(unused){
   let q=unused&-unused, reached=0;
   while(q){const v=q&-q;q^=v;if(reached&v)continue;reached|=v;q|=F[low(v)]&~reached;}
   unused&=~reached;components++;if(P.some(z=>pop(z&reached)>=2))anyCollision=true;
 }
 if(!anyCollision)failShape.push([c.id,P]);
 connected+=components===1;maxComponents=Math.max(maxComponents,components);tot++;
}
return {tot,connected,maxComponents,failShape};
}
function coefs(arg,ar){
const p=1009, mod=x=>(x%p+p)%p;
const inv=x=>{let y=1;while(mod(x*y)!==1)y++;return y;}, fac=[1,1,2,6,24,120];
const w=fac.map((_,d)=>fac.slice(0,d+1).map((_,a)=>mod((d-a)%2?-inv(fac[a]*fac[d-a]):inv(fac[a]*fac[d-a]))));
let leaves=0,calls=0,ncert=0;
for(const {id,hit} of ar.results)if(hit){
 const x=arg.cand[12].find(z=>z.id===id), n=x.B.length, D=hit.d.map(d=>(1<<(d+1))-1), c=Array(n).fill(-1);
 const ed=x.B.reduce((z,a)=>z+a.toString(2).replaceAll("0","").length,0)/2;
 if(hit.d.reduce((a,b)=>a+b,0)!==ed)throw Error('wrong exponent sum');
 let total=0;
 function dfs(t,z){
  calls++;if(t===n){leaves++;total=mod(total+z);return;}
  let i=-1,M=0,bs=7;
  for(let j=0;j<n;j++)if(c[j]<0){
   let a=D[j];for(let k=0;k<n;k++)if((x.B[j]>>k&1)&&c[k]>=0)a&=~(1<<c[k]);
   if(!a)return;let s=a.toString(2).replaceAll("0","").length;
   if(s<bs){bs=s;i=j;M=a;}if(s===1)break;
  }
  for(let a=0;a<6;a++)if(M>>a&1){
   let v=mod(z*w[hit.d[i]][a]);for(let k=0;k<n;k++)if((x.B[i]>>k&1)&&c[k]>=0)v=mod(v*(k<i?c[k]-a:a-c[k]));
   c[i]=a;dfs(t+1,v);c[i]=-1;
  }
 }
 dfs(0,1);if(total!==hit.c||!total)throw Error('coefficient mismatch '+id);ncert++;
}
return {ncert,calls,leaves};
}
function zeros(arg){
const facts=[1n,1n,2n,6n,24n,120n];
const G=Array.from({length:6},(_,i)=>Array.from({length:i+1},(_,j)=>(i-j)%2?-facts[i]/facts[j]/facts[i-j]:facts[i]/facts[j]/facts[i-j]));
const perm=[];function go(S){if(S.length===6){perm.push(S);return;}for(let i=0;i<6;i++)if(!S.includes(i))go([...S,i]);}go([]);
let results=[];
for(const id of [43,44,66,71]){
 const x=arg.cand[12].find(y=>y.id===id), n=x.B.length,d=Array(n).fill(5);
 const T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((x.B[i]>>j&1)&&(x.B[i]^(1<<j))===(x.B[j]^(1<<i)))T.push([i,j]);
 if((id===66||id===71)?T.length!==2:T.length!==0)throw Error('twin control');
 T.forEach(([i,j])=>d[j]--);
 if(d.reduce((a,b)=>a+b,0)!==x.pc)throw Error('exp');
 let z=0n,k=0;for(const col of x.p){const q=Array.from({length:n},(_,i)=>col.findIndex(u=>u>>i&1));for(const t of perm){
  const c=q.map(j=>t[j]);if(c.some((a,i)=>a>d[i]))continue;
  let m=1n;for(let i=0;i<n;i++)m*=G[d[i]][c[i]];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(x.B[i]>>j&1)m*=BigInt(c[i]-c[j]);z+=m;k++;
 }}
 if(z!==0n)throw Error('unexpected nonvanishing');
 results.push({id,k,T,z:z.toString()});
}
return results;
}
function control(){
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
const bits=x=>{let v=[];while(x){v.push(31-Math.clz32(x&-x));x&=x-1;}return v;};
const sets=[63,455,504]; // pools 0..2,3..5,6..8; unions 0+1, 0+2,1+2
if(sets.some(m=>pop(m)!==6))throw Error('pools');

function solver(B,L){let domains=L.slice(),choice=Array(B.length).fill(-1),nodes=0;
 function dfs(todo){nodes++;if(!todo)return true;let k=-1,sz=10,maxd=-1;
 for(const i of bits(todo)){const z=pop(domains[i]), d=pop(B[i]&todo);if(!z)return false;if(z<sz||z===sz&&d>maxd){k=i;sz=z;maxd=d;}}
 for(const c of bits(domains[k])){let rr=B[k]&todo, changed=[];for(const j of bits(rr))if(domains[j]>>c&1){domains[j]^=1<<c;changed.push(j);}choice[k]=c;if(dfs(todo^(1<<k)))return true;choice[k]=-1;for(const j of changed)domains[j]|=1<<c;}
 return false;
 }return {yes:dfs((1<<B.length)-1),choice,nodes};
}

const P=[[[0,3]],[[1,5],[2,4],[10,12],[11,13]],[[0,4],[1,6],[7,11],[9,12]],[[0,5],[2,7],[6,13],[8,12]],[[1,3],[4,8],[7,10],[9,13]],[[2,3],[5,9],[6,10],[8,11]]];
const E=P.flat(), G=Array(14).fill(0);
for(const [i,j] of E){G[i]|=1<<j;G[j]|=1<<i;}
if(G.some(a=>pop(a)!==3))throw Error('not cubic');
const meet=(a,b)=>a.some(t=>b.includes(t));const B=E.map((e,i)=>E.reduce((v,f,j)=>v|(Number(i!==j&&(meet(e,f)||E.some(h=>meet(h,e)&&meet(h,f))))<<j),0));
for(const C of P)for(const e of C)for(const f of C)if(B[E.indexOf(e)]>>E.indexOf(f)&1)throw Error('nominal coloring');
const L=E.map(e=>{let k=e.join(',');if(["6,10","6,13","7,10","7,11","10,12"].includes(k))return 63;if(["8,11","8,12","9,12","9,13","11,13"].includes(k))return 455;return 504;});
const t=solver(B,L);if(t.yes)throw Error('source control found solution');
return {G14nodes:t.nodes};}
console.log(G.hist,independentCatalogue(G),palettes(G),coefs(G,R),zeros(G),control());
