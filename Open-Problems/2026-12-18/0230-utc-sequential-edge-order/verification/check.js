
const assert=(x)=>{if(!x)throw Error('check')};let seed=2914;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
const perm=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const listEq=(a,b)=>a.join()===b.join();
function order(a,b,E){
 const V=a+b,A=Array.from({length:V},()=>[]),M=Array.from({length:V},()=>[]);
 for(let i=0;i<E.length;i++){const [x,y,c]=E[i];A[x].push(i);A[y].push(i);if(x>=a){M[x].push(i);M[y].push(i)}}
 assert(A.every(S=>new Set(S.map(i=>E[i][2])).size===S.length&&S.length>=3));
 const color=i=>E[i][2],other=(i,x)=>E[i][0]+E[i][1]-x;
 const pre=Array.from({length:V},(_,x)=>A[x].filter(i=>E[i][0]<a).sort((i,j)=>E[i][0]-E[j][0]));
 const slots=Array.from({length:a+1},()=>[]), vis=new Set;
 const left=[],right=[];
 for(let x=a;x<V;x++){
  if(vis.has(x)||!M[x].length)continue;
  const u=M[x].length>=2?x:other(M[x][0],x);
  const K=M[u];
  if(K.length===1){
   const v=other(K[0],u);vis.add(u);vis.add(v);
   const p=Array(a).fill(0);for(let z of pre[u])p[E[z][0]]++;for(let z of pre[v])p[E[z][0]]--;
   let c=0,gap=-1;for(let i=0;i<a;i++){c+=p[i];if(c){gap=i+1;break}}
   if(gap<0&&pre[u].length===pre[v].length)assert(!listEq(pre[u].map(color),pre[v].map(color)));
   slots[gap<0?a:gap].push(K[0]);continue;
  }
  vis.add(u);for(let i of K){const v=other(i,u);vis.add(v);assert(M[v].length===1);}
  let found=false;
  for(let i of K){const v=other(i,u);for(let j of K)if(j!==i){
   const end=[...K.filter(h=>h!==i&&h!==j),j,i];const start=[i,j,...K.filter(h=>h!==i&&h!==j)];
   if(A[v].length!==A[u].length||color(j)!==color(pre[v].at(-1))){right.push(...end);found=true;break;}
   if(color(j)!==color(pre[v][0])){left.push(...start);found=true;break;}
  }if(found)break}
  assert(found);
 }
 let T=[...left];for(let i=0;i<=a;i++){T.push(...slots[i]);if(i<a)T.push(...A[i]);}T.push(...right);
 function signatures(T){let S=Array.from({length:V},()=>[]);for(let i of T){let [u,v,c]=E[i];S[u].push(c);S[v].push(c);}return S}
 let S=signatures(T);
 function* variants(S){if(!S.length){yield [];return;}for(let i=0;i<S.length;i++)for(let q of variants(S.filter((_,j)=>i!==j)))yield [S[i],...q]}
 let V2=[...left];for(let x=0;x<=a;x++){V2.push(...slots[x]);if(x===a)break;const ban=new Set(A[x].map(i=>S[other(i,x)].join()));let found;
 for(let p of variants(A[x]))if(!ban.has(p.map(color).join())){found=p;break;} assert(found);V2.push(...found)}
 V2.push(...right);
 assert(V2.length===E.length&&new Set(V2).size===E.length);let Q=signatures(V2);assert(E.every(([x,y])=>!listEq(Q[x],Q[y])));
}
let bip=0, stars=0;
for(let n=3;n<=55;n++)for(let d=3;d<=Math.min(n,6);d++)for(let k=0;k<8;k++){
 const P=perm(Array.from({length:n},(_,i)=>i)), Q=perm(P), shifts=perm(P).slice(0,d), E=[];
 for(let j=0;j<d;j++)for(let i=0;i<n;i++)E.push([P[i],n+Q[(i+shifts[j])%n],j]);
 order(n,n,E);bip++;
}
for(let t=0;t<1200;t++){
 const a=4+rand(7),b=4+rand(9),E=[],S=Array.from({length:a+b},()=>new Set());
 function add(x,y){let v=rand(4);while(S[x].has(v)||S[y].has(v))v++;S[x].add(v);S[y].add(v);E.push([x,y,v]);}
 for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(i<3||j<3||rand(4)===0)add(i,a+j);
 for(let j=0;j+1<b;){let s=Math.min(1+rand(4),b-j-1);for(let k=1;k<=s;k++)add(a+j,a+j+k);j+=s+1;}
 order(a,b,E);stars++;
}


let controls=0, matched=0, leafstars=0;for(let n of [6,8,10,12])for(let t=0;t<400;t++){const N=Array.from({length:n},(_,i)=>i),E=[],e=new Set;
let ok=true;for(let c=0;c<3;c++){let T=perm(N);for(let i=0;i<n;i+=2){let u=T[i],v=T[i+1];let k=Math.min(u,v)*n+Math.max(u,v);if(e.has(k))ok=false;e.add(k);E.push([u,v,c]);}}if(!ok)continue;
const bip=(()=>{let c=Array(n).fill(-1);for(let i=0;i<n;i++)if(c[i]<0){let s=[i];c[i]=0;for(let a of s)for(let [u,v] of E)if(a===u||a===v){let b=u+v-a;if(c[b]===c[a])return false;if(c[b]<0){c[b]=1-c[a];s.push(b)}}}return true})();if(bip)continue;
for(let m=1;m<(1<<n);m++){if(E.some(([u,v])=>(m>>u&1)&&(m>>v&1)))continue;let B=E.filter(([u,v])=>!(m>>u&1)&&!(m>>v&1)),D=Array(n).fill(0);for(let [u,v] of B){D[u]++;D[v]++;}if(B.some(([u,v])=>D[u]>1&&D[v]>1))continue;
const X=[...N.filter(i=>m>>i&1),...N.filter(i=>!(m>>i&1))], a=N.filter(i=>m>>i&1).length;
order(a,n-a,E.map(([u,v,c])=>[Math.min(X.indexOf(u),X.indexOf(v)),Math.max(X.indexOf(u),X.indexOf(v)),c]));
controls++;if(D.every(x=>x<=1))matched++;else leafstars++;break;}
}
console.log(JSON.stringify({bip,stars,controls,matched,leafstars}));