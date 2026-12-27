const choose=(n,k)=>{if(k<0||k>n)return 0n;let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n+1-i)/BigInt(i);return c};
const pow=(x,n)=>BigInt(x)**BigInt(n);
const delta=(r,a)=>r===0?1n:pow(r+1,a)-2n*pow(r,a)+pow(r-1,a);
const asH=(L,d)=>L.map((_,j)=>L.slice(0,j+1).reduce((s,x,k)=>s+((j-k)%2?-1n:1n)*choose(d+1,j-k)*x,0n));
function asGamma(h,d){const a=h.slice(),g=[];for(let j=0;j<=d/2;j++){g.push(a[j]);for(let k=j;k<=d-j;k++)a[k]-=g[j]*choose(d-2*j,k-j)}if(a.some(x=>x))throw Error('not palindromic');return g}
function multiL(p,k){const n=p.reduce((a,b)=>a+b,0);let ret=pow(k+1,n)-pow(k,n);
 for(const a of p)for(let r=k+1;r<=2*k;r++)ret+=delta(r,a)*pow(2*k-r+1,n-a);return ret}
function bipL(a,b,k){let ret=0n;for(let r=0;r<=2*k;r++)ret+=delta(r,a)*pow(2*k-r+1,b);return ret}
function deltaL(a,n,k){let ret=0n;for(let r=k+1;r<=2*k;r++)ret+=delta(r,a)*pow(2*k-r+1,n-a);return ret}
function row(L,d){return asGamma(asH(Array.from({length:d+1},(_,k)=>L(k)),d),d)}

const assert=(x,msg)=>{if(!x)throw Error(msg)};
const eq=(a,b)=>a.length===b.length&&a.every((x,j)=>x===b[j]);
const R=n=>Array.from({length:n},(_,i)=>i);
function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function euler(n) {let a=[1n];for(let j=1;j<n;j++){const b=Array(a.length+1).fill(0n);for(let i=0;i<a.length;i++){b[i]+=BigInt(i+1)*a[i];b[i+1]+=BigInt(j-i)*a[i]}a=b;}return a;}
const bin=n=>R(n+1).map(k=>choose(n,k));
const B=q=>mul(euler(q),bin(q-1)).filter((_,i)=>i%2===1);
function factorDelta(a,n){const ans=Array(n).fill(0n);for(let q=2;q<=a;q++){const m=mul(B(q),euler(n-q));for(let i=0;i<m.length;i++)ans[i+1]+=choose(a,q)*m[i];}return ans;}
function formulaH(p){const n=p.reduce((a,b)=>a+b,0), a=euler(n);for(const j of p){const b=factorDelta(j,n);for(let i=0;i<n;i++)a[i]+=b[i]}return a;}
const bipH=(a,b)=>mul(mul(euler(a),euler(b)),bin(a+b)).filter((_,i)=>i%2===0);
function shares(n){const out=[],p=[];function rec(r,low) {if(!r){if(p.length>=2)out.push(p.slice());return;}for(let j=low;j<=r;j++){p.push(j);rec(r-j,j);p.pop();}}rec(n,1);return out;}
function pinned(E,k){const n=E.length,x=Array(n).fill(null);x[0]=0;let count=0n;function walk(q){if(q===n){count++;return}
 let p=-1,lo=0,hi=Infinity;for(let v=1;v<n;v++)if(x[v]===null){const prior=E[v].filter(u=>x[u]!==null).map(u=>x[u]);if(!prior.length)continue;
 const l=Math.max(...prior)-k,h=Math.min(...prior)+k;if(h-l<hi-lo){p=v;lo=l;hi=h}}
 assert(p>=0,'disconnected');for(let a=lo;a<=hi;a++){x[p]=a;walk(q+1)}x[p]=null;}walk(1);return count}
function edges(p){const group=p.flatMap((v,i)=>Array(v).fill(i));return group.map(g=>group.flatMap((h,j)=>g===h?[]:[j]));}
function minimum(E,k){const n=E.length,x=Array(n).fill(0);let count=0n;function walk(q,zero){if(q===n){if(zero)count++;return;}
 for(let a=0;a<=2*k;a++)if(E[q].every(v=>v>=q||Math.abs(x[v]-a)<=k)){x[q]=a;walk(q+1,zero||a===0);}}walk(0,false);return count;}
function join(A,B){const n=A.length,m=B.length;return A.map(row=>[...row,...R(m).map(x=>n+x)]).concat(B.map(row=>[...row.map(x=>n+x),...R(n)]));}
const clique=n=>R(n).map(i=>R(n).filter(j=>i!==j));
function graphs(n){const e=R(n).flatMap(i=>R(n-i-1).map(j=>[i,j+i+1]));return R(1<<e.length).map(mask=>{const out=R(n).map(()=>[]);e.forEach(([i,j],k)=>{if(mask>>k&1){out[i].push(j);out[j].push(i)}});return out;});}
let shapes=0, extra=0,bip=0,dilations=0,literalSmall=0,merges=0,generalJoin=0;
for(let n=2;n<=23;n++) {
 const d=n-1;
 for(const p of shares(n)){
    shapes++;
    const H=asH(R(n).map(k=>multiL(p,k)),d);
    assert(eq(H,formulaH(p)),'coefficient identity '+p);
    const gm=asGamma(H,d);assert(gm.every(x=>x>=0n),'gamma');
    if(n<=12&&p.length>=3)for(let i=0;i<p.length-1;i++){
      const merged=p.filter((_,k)=>k!==i&&k!==i+1).concat(p[i]+p[i+1]);
      const G=asGamma(formulaH(merged),d);assert(G.every((x,j)=>x>=gm[j]),'merge gamma');merges++;
    }
    if(n<=7)for(let k=0;k<=d;k++){
      const E=edges(p),x=pinned(E,k);assert(x===multiL(p,k),'root-pinned literal');dilations++;
      if(n<=5){assert(x===minimum(E,k),'global min literal');literalSmall++;}
    }
 }
 for(let a=1;a<n;a++){
    assert(eq(asH(R(n).map(k=>deltaL(a,n,k)),d),factorDelta(a,n)),'delta factor');extra++;
    assert(eq(asH(R(n).map(k=>bipL(a,n-a,k)),d),bipH(a,n-a)),'bipartite even');bip++;
 }
}
for(let n=1;n<=4;n++)for(const A of graphs(n))for(let m=1;m<=3;m++)for(const B of graphs(m))for(let k=0;k<=2;k++){
   let l=pinned(join(A,B),k),
       r=pinned(join(A,clique(m)),k)+pinned(join(clique(n),B),k)-pinned(clique(n+m),k);
   assert(l===r,'general join additivity');generalJoin++;
}
const counts={shapes,extra,bip,dilations,literalSmall,merges,generalJoin};
if(typeof console!=='undefined') console.log(JSON.stringify(counts));
