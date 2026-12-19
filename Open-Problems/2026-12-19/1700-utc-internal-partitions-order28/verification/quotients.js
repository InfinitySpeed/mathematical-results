const n=28,F=(1<<28)-1,pc=x=>{x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
function cert(A,cap=100){let nodes=0,count=0,w=null,W=[];
function rec(R,B){nodes++;while(true){let r=R,b=B;for(let i=0;i<28;i++){let s=1<<i,a=A[i],x=pc(a&R),y=pc(a&B);
if(x>6){if(b&s)return;r|=s}if(y>6){if(r&s)return;b|=s}
if((r&s)&&y===6)r|=a&~B;if((b&s)&&x===6)b|=a&~R;
if(r&b)return;
}if(r===R&&b===B)break;R=r;B=b}if(!B&&R===F)return;
let u=F&~(R|B);if(!u){count++;w=R;W.push(R);return}let s=0,best=-1;while(u){let t=u&-u;u^=t;let i=31-Math.clz32(t);let k=pc(A[i]&(R|B));if(k>best){s=t;best=k}}
rec(R|s,B);if(count<cap)rec(R,B|s);}
rec(1,0);return {count,nodes,w,W};}


function menus(K){let output=[],edges=[];for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)edges.push([i,j]);let P=[];function perms(p,s){if(!s){P.push(p);return;}for(let i=0;i<K;i++)if(s>>i&1)perms([...p,i],s^(1<<i));}perms([],(1<<K)-1);
for(let m=0;m<1<<edges.length;m++){let h=Array(K).fill(0);edges.forEach(([i,j],t)=>{if(m>>t&1){h[i]|=1<<j;h[j]|=1<<i}});
let s=1;while(true){let a=s;for(let i=0;i<K;i++)if(a>>i&1)s|=h[i];if(a===s)break;}if(s!==(1<<K)-1)continue;
if(P.some(p=>edges.reduce((w,[i,j],t)=>w+((h[p[i]]>>p[j]&1)<<t),0)<m))continue;
let auto=P.filter(p=>edges.reduce((w,[i,j],t)=>w+((h[p[i]]>>p[j]&1)<<t),0)===m),stats={K,m,menus:0,union:0,failed:0,sol:0,capped:0,min:1000,examples:[]};
function walk(q,n){if(q.length+1<K){for(let z=1;z<=n-(K-q.length-1);z++)walk([...q,z],n-z);return;}
q=[...q,n];if(auto.some(p=>{for(let i=0;i<K;i++)if(q[i]!==q[p[i]])return q[p[i]]<q[i];return false;}))return;
let r=q.map((v,i)=>12-q.reduce((s,z,j)=>s+((h[i]>>j&1)?z:0),0));if(r.some((v,i)=>v<0||v>=q[i]||v*q[i]%2))return;
stats.menus++;let W=[];for(let t=1;t<(1<<(K-1));t++){let ok=q.every((v,i)=>r[i]+q.reduce((s,z,j)=>s+((h[i]>>j&1)&&((t>>i^t>>j)&1)===0?z:0),0)>=6);if(ok)W.push(t);}if(W.length){stats.union++;return}
let j=0,A=Array(28).fill(0),b=q.map(s=>Array.from({length:s},()=>j++));let edge=(i,j)=>{A[i]|=1<<j;A[j]|=1<<i};
for(let i=0;i<K;i++){for(let j=i+1;j<K;j++)if(h[i]>>j&1)for(let x of b[i])for(let y of b[j])edge(x,y);for(let x=0;x<q[i];x++){for(let t=1;t<=Math.floor(r[i]/2);t++)edge(b[i][x],b[i][(x+t)%q[i]]);if(r[i]%2)edge(b[i][x],b[i][(x+q[i]/2)%q[i]]);}}
let z=cert(A,1);if(z.count===0){stats.sol++;throw new Error('unexpected counterexample');}else stats.failed++;
stats.examples.push({q,r,count:z.count,w:z.w});}
walk([],28);output.push(stats);}return output;}

function roots7(R){const E=(k)=>Array.from({length:k},(_,i)=>Array.from({length:k-i-1},(_,j)=>[i,i+j+1])).flat();let seen=new Set(),E6=E(6),E7=E(7);
 for(let {m} of R)for(let s=1;s<64;s++){let H=Array(7).fill(0);function e(i,j){H[i]|=1<<j;H[j]|=1<<i;}
 E6.forEach(([i,j],b)=>{if(m>>b&1)e(i,j);});for(let i=0;i<6;i++)if(s>>i&1)e(i,6);
 let d=H.map(pc),p=d.slice().sort((x,y)=>x-y),best=1<<21;
 function rec(L,M){if(!M){let w=0;for(let i=0;i<E7.length;i++){let [a,b]=E7[i];if(H[L[a]]>>L[b]&1)w|=1<<i;}if(w<best)best=w;return;}
 let x=p[L.length];for(let j=0;j<7;j++)if((M>>j&1)&&d[j]===x){L.push(j);rec(L,M^(1<<j));L.pop();}}
 rec([],127);seen.add(best);}
 return Array.from(seen).sort((a,b)=>a-b);}

function fast(K,roots,log){
 const all=[];let total=0,whole=0,exceptions=0,forced=0,valid=0,visits=0;
 for(const m of roots){let H=Array.from({length:K},()=>[]),e=0;for(let i=0;i<K;i++)for(let j=i+1;j<K;j++,e++)if(m>>e&1){H[i].push(j);H[j].push(i);}
 let p=H.map((a,i)=>i).sort((a,b)=>H[b].length-H[a].length),F=H.map(a=>a.length),q=Array(K).fill(1),v=0;let X=[];
 let cuts=[];for(let s=1;s<(1<<(K-1));s++)cuts.push(H.map((a,i)=>a.filter(j=>(s>>i^s>>j)&1)));
 function emit(){let k=F.map(v=>12-v);if(k.some((v,i)=>v<0||v>=q[i]||v*q[i]%2))return;v++;total++;
 if(cuts.some(c=>c.every(a=>a.reduce((s,j)=>s+q[j],0)<=6))){whole++;return;}
 exceptions++;if(q.every((s,i)=>[0,1,s-1,s-2].includes(k[i])))forced++;
 X.push({q:q.slice(),k});}
 function dfs(t,z){visits++;let i=p[t],js=H[i],b=z;for(let j of js)b=Math.min(b,12-F[j]);let end=t===K-1;
 if(end&&b<z)return;let a=end?z:0;
 for(let j of js)F[j]+=a;
 for(let x=a;x<=b;x++){q[i]=1+x;if(end)emit();else dfs(t+1,z-x);for(let j of js)F[j]++;}
 for(let j of js)F[j]-=b+1-a+a;q[i]=1;}
 dfs(0,28-K);if(v)valid++;if(X.length)all.push({m,X});
 }
 return {K,roots:roots.length,total,whole,exceptions,forced,valid,visits,all};
}

function independent(templates){
 let whole=0,split=0,menus=0,checked=new Set();for(let {K,m} of templates){
  let h=Array.from({length:K},()=>Array(K).fill(0)),i0=0;
  for(let i=0;i<K;i++)for(let j=i+1;j<K;j++,i0++)h[i][j]=h[j][i]=(m>>i0)&1;
  let q=Array(K).fill(0);
  function rsz(i,left){if(i<K-1){for(let k=1;k<=left-K+i+1;k++){q[i]=k;rsz(i+1,left-k)}return;}
    q[i]=left;let d=h.map((a,i)=>12-a.reduce((s,v,j)=>s+v*q[j],0));
    if(d.some((v,i)=>v<0||v>=q[i]||(v*q[i])%2))return;menus++;
    for(let s=1;s<(1<<K)-1;s++){let good=true;
      for(let i=0;i<K&&good;i++){let x=d[i];for(let j=0;j<K;j++)if(h[i][j]&&((s>>i)&1)===((s>>j)&1))x+=q[j];
      if(x<6)good=false;}
      if(good){whole++;return;}
    }
    const pack=q.map((v,i)=>[v,d[i]]);
    if(pack.some(([v,k])=>!(k===0||k===1||k===v-1||k===v-2)))throw new Error('Non-forced block: '+JSON.stringify(pack));
    let adj=Array.from({length:28},()=>[]),B=[],next=0;
    for(let i=0;i<K;i++){B[i]=Array.from({length:q[i]},()=>next++);}
    function add(a,b){adj[a].push(b);adj[b].push(a);}
    for(let i=0;i<K;i++){for(let j=0;j<i;j++)if(h[i][j])for(const x of B[i])for(const y of B[j])add(x,y);
      if(d[i]===1){for(let j=0;j<q[i];j+=2)add(B[i][j],B[i][j+1]);}
      else if(d[i])for(let x=0;x<q[i];x++)for(let y=x+1;y<q[i];y++)if(d[i]!==q[i]-2||(x>>1)!==(y>>1))add(B[i][x],B[i][y]);
    }
    if(adj.some(a=>a.length!==12))throw new Error('degree');
    // Count vectors independent of the bit DFS. Matching components are tracked individually via the edge counts of colour types.
    let g=[];for(let i=0;i<K;i++)if(d[i]===1||(d[i]&&d[i]===q[i]-2)){for(let t=0;t<B[i].length;t+=2)g.push(B[i].slice(t,t+2));}else g.push(B[i]);
    let col=Array(28).fill(0),win=false;
    function cc(z,nred){if(win)return;if(z===g.length){if(nred===0||nred===28)return;for(let i=0;i<28;i++)if(adj[i].filter(j=>col[j]===col[i]).length<6)return;win=true;return;}
      let a=g[z];for(let k=0;k<=a.length;k++){for(let t=0;t<a.length;t++)col[a[t]]=+(t<k);cc(z+1,nred+k);if(win)break;}}
    cc(0,0);if(!win)throw new Error('No partition');split++;checked.add(K+':'+m);
  }rsz(0,28);
 }return {menus,whole,split,exceptionTemplates:checked.size};
}

function roots8(R){const E=(k)=>Array.from({length:k},(_,i)=>Array.from({length:k-i-1},(_,j)=>[i,i+j+1])).flat();let seen=new Set(),E6=E(7),E7=E(8);
 for(let {m} of R)for(let s=1;s<128;s++){let H=Array(8).fill(0);function e(i,j){H[i]|=1<<j;H[j]|=1<<i;}
 E6.forEach(([i,j],b)=>{if(m>>b&1)e(i,j);});for(let i=0;i<7;i++)if(s>>i&1)e(i,7);
 let d=H.map(pc),p=d.slice().sort((x,y)=>x-y),best=1<<28;
 function rec(L,M){if(!M){let w=0;for(let i=0;i<E7.length;i++){let [a,b]=E7[i];if(H[L[a]]>>L[b]&1)w|=1<<i;}if(w<best)best=w;return;}
 let x=p[L.length];for(let j=0;j<8;j++)if((M>>j&1)&&d[j]===x){L.push(j);rec(L,M^(1<<j));L.pop();}}
 rec([],255);seen.add(best);}
 return Array.from(seen).sort((a,b)=>a-b);}

const assert=(x,m)=>{if(!x)throw new Error(m);};
const expected=[[2,1,0,0,0,0],[3,2,0,0,0,0],[4,6,0,0,0,0],[5,21,56,46,10,2],[6,112,672,630,42,11],[7,853,3854,3479,375,68],[8,11117,23926,22062,1864,470]];
const roots=[];for(let i=2;i<=6;i++) roots.push(menus(i));
const roots7all=roots7(roots[4]);
const roots8all=roots8(roots7all.map(m=>({m})));
const xs=roots.map(r=>fast(r[0].K,r.map(x=>x.m))).concat(fast(7,roots7all),fast(8,roots8all));
const rows=xs.map(a=>[a.K,a.roots,a.total,a.whole,a.exceptions,a.valid]);
assert(JSON.stringify(expected)===JSON.stringify(rows), 'wrong ledger');
for(let a of xs)for(let {m,X} of a.all)for(let {q,k} of X)assert(q.every((s,i)=>[0,1,s-1,s-2].includes(k[i])), 'nonunique internal graph');
const x=independent(roots.flat()), y=independent(xs[5].all.map(({m})=>({K:7,m})));
assert(x.menus===728&&x.whole===676&&x.split===52, 'short-order replay');
assert(y.menus===964&&y.whole===589&&y.split===375, 'exception replay');
const z=independent(xs[6].all.map(({m})=>({K:8,m})));
assert(z.split===1864&&z.exceptionTemplates===61,'order-eight exception replay');
console.log(JSON.stringify({rows,x,y,z}));