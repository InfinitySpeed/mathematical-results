
function make(k,w=5,h=k){
 const N=1<<w,pc=x=>{let u=0;for(;x;x&=x-1)u++;return u},rot=x=>((x<<1)|(x>>(w-1)))&(N-1);
 let G=Array.from({length:N*N},()=>[]),L=G.length;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){
  let ok=true;for(let i=0;i<w;i++){let s=(a>>i&1)+(b>>i&1)+(b>>((i+1)%w)&1)+(b>>((i+w-1)%w)&1)+(c>>i&1);if(s<k||s>h){ok=false;break;}}
  if(ok)G[a*N+b].push({u:a*N+b,v:b*N+c,b,e:pc(a)+3*pc(b)+pc(c)-w*k,cost:pc(b)});
 }
 let roots=[];for(let i=0;i<L;i++){let a=i>>w,b=i&(N-1),m=i;for(let j=0;j<w;j++){a=rot(a);b=rot(b);m=Math.min(m,a*N+b);}if(m===i)roots.push(i);}
 return {N,L,G,roots};
}
function run(M,nm){let A=Array(nm+1).fill(Infinity),best=Array(nm+1).fill(-1);
for(let s of M.roots){let z=new Int16Array(M.L).fill(1000),y=z.slice();z[s]=0;
 for(let n=1;n<=nm;n++){y.fill(1000);for(let u=0;u<M.L;u++)if(z[u]<1000)for(let {v,cost} of M.G[u])if(z[u]+cost<y[v])y[v]=z[u]+cost;
  if(y[s]<A[n]){A[n]=y[s];best[n]=s;}[y,z]=[z,y];
 }}
return {A,best};}

function cert(M){
 const {G,L,N}=M,Z=G.map(r=>r.filter(x=>x.e===0)),F=G.map(r=>r.filter(x=>x.e<=5)), rev=Array.from({length:L},()=>[]);
 for(let u=0;u<L;u++)for(let {v,e} of F[u])rev[v].push({v:u,e});
 let rot=x=>((x<<1)|(x>>4))&31,canon=(u,v)=>{let a=u>>5,b=u&31,c=v&31,z=u*L+v;for(let i=0;i<5;i++){a=rot(a);b=rot(b);c=rot(c);z=Math.min(z,(a*32+b)*L+b*32+c);}return z;};
 let patterns=new Map,ans=new Set,NM=80,pre=0,per=0,count=0,checks=0;
 for(let row of F)for(let {u,v,e} of row){
 if(!e||canon(u,v)!==u*L+v)continue;
 let t=5-e;const target=u*(t+1)+t,src=v*(t+1);
 let back=new Set([target]),Q=[target];for(let j=0;j<Q.length;j++){let a=Q[j],p=Math.floor(a/(t+1)),b=a%(t+1);for(let {v,e} of rev[p])if(e<=b){let v2=v*(t+1)+b-e;if(!back.has(v2)){back.add(v2);Q.push(v2);}}}
 if(!back.has(src))continue;count++;
 let R=[src], seen=new Map,ok=[];
 for(let n=0;;n++){let key=R.join();if(seen.has(key)){let p=seen.get(key),q=n-p;pre=Math.max(pre,p);per=Math.max(per,q);if(5%q)throw Error('unexpected period '+q);
 for(let j=0;j<=NM;j++)if(ok[j<n?j:p+(j-p)%q])ans.add(j+1);
 checks+=n;patterns.set([p,q].join(),(patterns.get([p,q].join())||0)+1);break;}
 seen.set(key,n);ok.push(R.includes(target));if(n>100)throw Error('cycle cap');let U=new Set;
 for(let a of R){let p=Math.floor(a/(t+1)),b=a%(t+1);for(let {v,e} of F[p])if(b+e<=t){let v2=v*(t+1)+b+e;if(back.has(v2))U.add(v2);}}R=[...U].sort((a,b)=>a-b);
 }
 }
 return {ans:[...ans].sort((a,b)=>a-b),pre,per,count,checks,patterns:[...patterns]};
}
function path(M,s,n,dst,onlyZero=false){let L=M.L,f=new Int16Array(L).fill(997),B=[];f[s]=0;
for(let i=0;i<n;i++){let g=new Int16Array(L).fill(997),b=Array(L);
for(let u=0;u<L;u++)if(f[u]<997)for(let t of M.G[u]){let {v,cost,e}=t;if(onlyZero&&e)continue;if(f[u]+cost<g[v]){g[v]=f[u]+cost;b[v]=t;}}
f=g;B.push(b);}
if(f[dst]===997)return null;let W=[];for(let i=n-1;i>=0;i--){let t=B[i][dst];W.unshift(t.b);dst=t.u;}return {W,cost:f[s]};}

const WIT=[
 [[[4,16,2,8,1],[4,18,8,1],[4,20,16,2,8,1],[4,17,4,16,2,8,1],[4,25,1,4,16,2,8,1]],[1,12,1]],
 [[[12,17,6,24,3],[12,17,6,24,3],[12,25,3],[12,19,12,17,6,24,3],[12,23,24,3,12,17,6,24,3]], [13,1,30,1]],
 [[[25,14,19,28,7],[25,14,19,28,7],[25,31,14,19,28,7],[25,15,25,14,19,28,7],[25,30,7]],null],
 [[[27,30,23,29,15],[27,30,23,29,15],[27,31,30,23,29,15],[27,31,31,30,23,29,15],[27,31,15]],null]
];
function opt(k,n){return k*n+(n%5!==0?1:0)+(k*n%5===3&&!(k===1&&n===3)&&!(k===2&&n===4)?1:0);}
function lit(k,W){let n=W.length,T=0;for(let i=0;i<n;++i)for(let j=0;j<5;++j){let o=W[i]>>j&1;T+=o;
 let a=o;for(let [z,t] of [[i,j+1],[i,j+4],[i+1,j],[i+n-1,j]])a+=W[z%n]>>(t%5)&1;if(a<k)throw Error('literal witness');
 }if(T!==opt(k,n))throw Error('witness cost '+[k,n,T,opt(k,n)]);}
const expected=[[35,205,4],[58,318,4],[34,203,5],[9,52,2]], stats=[];
for(let k=1;k<=4;k++){
 let M=make(k,5,5),r=cert(M);
 if([r.count,r.checks,r.pre].join()!==expected[k-1].join()||r.per!==5)throw Error('slack language');
 for(let n=3;n<=81;n++)if(r.ans.includes(n)!==(opt(k,n)<=k*n+1))throw Error('language '+[k,n]);
 let [R,small]=WIT[k-1];if(small)lit(k,small);
 let Bases=[];
 if(k===1||k===2){let [P,...list]=R;Bases=list.map(B=>[B,P]);Bases.push([P,P]);if(k===2){Bases.splice(0,1);Bases.push([[9,11,10,18,20,5],[9,10,18,20,5]]);}}
 if(k===3){let [P,,a,b,c]=R;Bases=[[P,P],[a,P],[b,P],[c,P],[[13,23,26,11],[13,21,22,26,11]]];}
 if(k===4){let [P,,a,b,c]=R;Bases=[[P,P],[a,P],[b,P],[c,P],[[27,31,29,15],P]];}
 for(let [B,P] of Bases){
  if(B.at(-1)!==P.at(-1)||B[0]!==P[0])throw Error('anchor '+[k,B,P]);
  for(let j=0;j<=30;j++)lit(k,B.concat(...Array.from({length:j},()=>P)));
 }
 // Check transfer legality independently for each possible triple via set intersections.
 let direct=0,keys=new Set(M.G.flat().map(x=>x.u*32+x.v%32));
 for(let q=0;q<32768;q++){let a=q>>10,b=q>>5&31,c=q&31,ok=true;
 for(let i=0;i<5;i++){let N=[[0,i],[1,i],[2,i],[1,(i+1)%5],[1,(i+4)%5]],C=[a,b,c];if(N.filter(([j,t])=>(C[j]&(1<<t))!==0).length<k){ok=false;break;}}
 if(ok!==keys.has(q))throw Error('literal edge');direct+=+ok;
 }
 stats.push([k,direct,r.count,r.checks]);
}
for(let p of [5,7,11,13,17,19]){
 let d=(p-1)/2,c=new Uint32Array(p);c[0]=1;
 for(let j=1;j<=d;j++)c[j]=c[p-j]=1;
 if(c.some(x=>x!==1))throw Error('labels');
 // Quotient residue multinomial collapse: all intermediate coefficients are multiples of p.
 let a=1n;for(let j=1;j<p;j++){a=a*BigInt(p+1-j)/BigInt(j);if(a%BigInt(p))throw Error('binomial collapse');}
}
text({stats,literalTriples:131072,pumped:622,primeControls:6});

function brute15(){
 const R=Array.from({length:15},(_,q)=>{let i=Math.floor(q/5),j=q%5;return [[i,j],[i,(j+1)%5],[i,(j+4)%5],[(i+1)%3,j],[(i+2)%3,j]].reduce((a,[x,y])=>a|(1<<(5*x+y)),0);});
 const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
 let best=[0,15,15,15,15,15];
 for(let m=0;m<32768;m++){let k=Math.min(...R.map(r=>pc(r&m))),c=pc(m);for(let t=1;t<=k;t++)best[t]=Math.min(best[t],c);}
 for(let k=1;k<=4;k++)if(best[k]!==opt(k,3))throw Error('brute torus');
 return best;
}
for(let k=1;k<5;k++){
  const M=make(k,5,5),F=M.G.map(r=>r.filter(x=>x.e<=5)),ok=Array(14).fill(false);
  for(let s of M.roots){let A=new Set([s*6]);for(let n=1;n<14;n++){let B=new Set;
    for(let i of A){let u=Math.floor(i/6),d=i%6;for(let {v,e} of F[u])if(e+d<=5)B.add(v*6+e+d);}
    if(B.has(s*6+5))ok[n]=true;A=B;
  }}
  for(let n=3;n<14;n++)if(ok[n]!== (opt(k,n)<=k*n+1))throw Error('independent slack scan');
}
text({brute:brute15(),slackControls:44});

function perfect(k){
 let M=make(k,5,k),expect=({1:10,2:20,3:20,4:10})[k],found=new Set;
 for(let s=0;s<M.L;s++){function rec(u,W){if(W.length===5){if(u===s)found.add(W.join());return;}for(let t of M.G[u])rec(t.v,[...W,t.b]);}rec(s,[]);}
 let direct=new Set;
 for(let S=1;S<31;S++)if(S.toString(2).replace(/0/g,'').length===k)for(let a of [2,3]){
 let W=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>j).reduce((m,j)=>m|(((S>>((j+a*i)%5))&1)<<j),0));direct.add(W.join());
 }
 if(found.size!==expect||direct.size!==expect||[...direct].some(v=>!found.has(v)))throw Error('perfect classification');
 return expect;
}
text({perfect:[1,2,3,4].map(perfect)});
