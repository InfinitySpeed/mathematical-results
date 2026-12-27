// Run with Node.js. The bit-mask verifier is only for the finite fixtures.
function fixtures(){
const pc=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
function merge(Hs){
 let n=2+Hs.length+1+Hs.reduce((s,H)=>s+H.g.length,0), g=Array(n).fill(0);
 function add(i,j){g[i]|=1<<j;g[j]|=1<<i;}
 const a=Hs.length+3;
 for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)add(i,j);
 let p=a;
 Hs.forEach((H,i)=>{for(let x=0;x<H.g.length;x++)for(let y=x+1;y<H.g.length;y++)if(H.g[x]>>y&1)add(p+x,p+y);add(2+i,p+H.s);add(3+i,p+H.t);p+=H.g.length;});
 return {g,s:0,t:1};
}
function stats(H){
 const {g,s,t}=H,n=g.length,N=1<<n, sb=1<<s;
 const e=new Int32Array(N),ind=new Uint8Array(N);
 e[sb]=sb;ind[0]=1;let al=0;
 for(let S=1;S<N;S++){
  let b=S&-S,i=31-Math.clz32(b);if(ind[S^b]&&!(g[i]&S)){ind[S]=1;al=Math.max(al,pc(S));}
  if((S&sb)&&S!==sb)for(let bb=S^sb;bb;){const b=bb&-bb,j=31-Math.clz32(b);bb^=b;if(g[j]&e[S^b])e[S]|=b;}
 }
 let bad=[];for(let i=0;i<n;i++)if(i!==s&&i!==t&&!(e[(N-1)^(1<<i)]>>t&1))bad.push(i);
 return {alpha:al,has:!!(e[N-1]>>t&1),bad};
}
function route(H,omit=-1,cycle=false){
 const {g,s,t}=H;let a=s;if(a===omit)a=Array.from({length:g.length},(_,i)=>i).find(i=>i!==omit);
 const mask=((1<<g.length)-1) ^ (omit<0?0:1<<omit), stop=1<<t;let memo=new Set;
 function rec(x,M){if(!M)return cycle?!!(g[x]>>a&1):x===t;if(!cycle&&x===t)return false;const key=M*g.length+x;if(memo.has(key))return false;
  for(let B=g[x]&M;B;){let b=B&-B;B^=b;if(rec(31-Math.clz32(b),M^b))return true;}memo.add(key);return false;
 }return rec(a,mask^(1<<a));
}
function sub(H){
 let g=H.g.slice(),n=g.length;
 g.push(0,0);function f(i,j){g[i]^=1<<j;g[j]^=1<<i;}
 f(H.s,H.t);f(H.s,n);f(n,n+1);f(n+1,H.t);
 return {...H,g};
}
return {merge,stats,route,sub};
}
const {merge,stats,route,sub}=fixtures();
const E={g:[2,1],s:0,t:1}, F=[null,E]; for(let i=2;i<=5;i++)F.push(merge([F[i-1]]));
let cases=0, cycles=0;
for(let i=1;i<=5;i++){
 const h=F[i],x=stats(h);if(x.alpha!==i||x.bad.length!==4*i-4||!x.has)throw Error("nest");
 for(let j=2;j<h.g.length;j++){if(route(h,j))throw Error("omission");cases++;}
 if(i>=2){const g=sub(h);if(!route(g,-1,true)||stats(g).alpha!==i+1)throw Error("sub");
 for(let j=0;j<g.g.length;j++){if(route(g,j,true))throw Error("bad cycle");cycles++;}}
}
const orders=[[1,1],[1,2],[2,1],[2,2],[1,1,1],[1,1,2],[1,2,1],[2,1,1],[2,1,2],[1,1,1,1],[2,3],[3,2],[1,1,1,1,1]];
for(const ids of orders){
 const H=merge(ids.map(i=>F[i])),x=stats(H);
 if(!x.has||x.alpha!==ids.reduce((s,j)=>s+j,1)||x.bad.length!==ids.reduce((s,j)=>s+4*j-1,1))throw Error("multiple pieces");
 for(let j=2;j<H.g.length;j++)if(route(H,j))throw Error("multiple omission");
}
const ex=(function ex(n){
const ch=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)ch.push([i,j]);const E=1<<n,l=1<<(n-1),base=Array.from({length:n},(_,i)=>(i>0?1<<(i-1):0)|(i+1<n?1<<(i+1):0));
const adj=base.slice(), end=new Uint32Array(E),e=Array(n+1).fill(-1),w=Array(n+1).fill(null),ct=Array(n+1).fill(0);
let p=0;for(let m=0;m<1<<ch.length;m++){
 if(m){let z=31-Math.clz32(m&-m);let [a,b]=ch[z];adj[a]^=1<<b;adj[b]^=1<<a;}
 let k=1;
 for(let a=1;a<E;a++){let b=a;let cnt=0;for(;b;){let i=31-Math.clz32(b&-b);b^=1<<i;if(adj[i]&b)break;cnt++;}if(!b)k=Math.max(k,cnt);}
 end.fill(0);end[1]=1;for(let A=3;A<E;A+=2){let b=A&~1;while(b){let i=31-Math.clz32(b&-b);b^=1<<i;if((end[A^(1<<i)]&adj[i]))end[A]|=1<<i;}}
 let bad=0;for(let i=1;i<n-1;i++)if(!(end[(E-1)^(1<<i)]&l))bad++;
 if(bad>e[k]){e[k]=bad;w[k]=adj.slice();}ct[k]++;p++;
}
return {n,p,e,w,ct};
});
const exWithout=(function ex(n){
const ch=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!(i===0&&j===n-1))ch.push([i,j]);const E=1<<n,l=1<<(n-1),base=Array.from({length:n},(_,i)=>(i>0?1<<(i-1):0)|(i+1<n?1<<(i+1):0));
const adj=base.slice(), end=new Uint32Array(E),e=Array(n+1).fill(-1),w=Array(n+1).fill(null),ct=Array(n+1).fill(0);
let p=0;for(let m=0;m<1<<ch.length;m++){
 if(m){let z=31-Math.clz32(m&-m);let [a,b]=ch[z];adj[a]^=1<<b;adj[b]^=1<<a;}
 let k=1;
 for(let a=1;a<E;a++){let b=a;let cnt=0;for(;b;){let i=31-Math.clz32(b&-b);b^=1<<i;if(adj[i]&b)break;cnt++;}if(!b)k=Math.max(k,cnt);}
 end.fill(0);end[1]=1;for(let A=3;A<E;A+=2){let b=A&~1;while(b){let i=31-Math.clz32(b&-b);b^=1<<i;if((end[A^(1<<i)]&adj[i]))end[A]|=1<<i;}}
 let bad=0;for(let i=1;i<n-1;i++)if(!(end[(E-1)^(1<<i)]&l))bad++;
 if(bad>e[k]){e[k]=bad;w[k]=adj.slice();}ct[k]++;p++;
}
return {n,p,e,w,ct};
});
for(let n=3;n<=7;n++){const a=ex(n).e[2],b=exWithout(n).e[2];if(a!==[1,2,3,4,4][n-3]||b!==[1,2,2,2,2][n-3])throw Error("exact enumeration");}
globalThis.controlResult={cases,cycles,orders:orders.length}; console.log(globalThis.controlResult);
