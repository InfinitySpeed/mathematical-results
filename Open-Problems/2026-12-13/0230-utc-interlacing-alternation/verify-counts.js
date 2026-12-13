function middle(h,n,s,cap=1e7){
 const W=Array.from({length:h},(_,i)=>n-i),Q=W.map(k=>(1<<k)-1),K=[1];for(let i=1;i<=h;i++)K.push(K[i-1]*(1<<W[i-1]));if(K[h]>2**53)throw Error("mask too large");
 const N=W.reduce((a,b)=>a+b,0),half=N>>1,FULL=K[h]-1;
 let U=0,D=0;for(let i=0;i<n-1;i++)if(s[i]==='U')U|=1<<i;else D|=1<<i;
 function prop(U,D,L){
 let F=new Map([[0,1]]),total=1,peak=1;const V=new Int32Array(h);let useBig=false;
 for(let t=0;t<L;t++){
  const G=new Map;
  for(let [p,c] of F){
   for(let j=0;j<h;j++)V[j]=Math.floor(p/K[j])&Q[j];
   for(let j=0;j<h;j++){
    const x=V[j];let A=(~x)&Q[j];
    if(j)A&=V[j-1]|(V[j-1]>>1);
    else A&=~(((U&~x)<<1)|(D&~(x>>1)));
    if(j+1<h)A&=~((((x>>1)&~V[j+1])&Q[j+1])|(((x&~V[j+1])&Q[j+1])<<1));
    while(A){const d=A&-A,q=p+d*K[j],b=G.get(q);let sum;
     if(b===undefined)sum=c;
     else if(typeof b==="number"&&typeof c==="number"&&Number.isSafeInteger(b+c))sum=b+c;
     else{sum=BigInt(b)+BigInt(c);useBig=true;}
     G.set(q,sum);A^=d;}
   }
  }
  total+=G.size;peak=Math.max(peak,G.size);if(total>cap)return {cap,total,peak};F=G;
 }
 return {F,total,peak,useBig};}
 let a=prop(U,D,half);if(!a.F)return a;
 let b=prop(D,U,N-half);if(!b.F){return {...b,first:a.total}}
 let v=0n;for(let [m,z] of a.F){const q=b.F.get(FULL-m);if(q!==undefined)v+=BigInt(z)*BigInt(q);}
 return {ways:v.toString(),a:a.total,b:b.total,peak:Math.max(a.peak,b.peak),big:a.useBig||b.useBig,inter:a.F.size};
}
const flip=s=>[...s].map(x=>x==='U'?'D':'U').join('');
const canon=s=>[s,flip(s),[...s].reverse().join(''),flip([...s].reverse().join(''))].sort()[0];
function survive(n){const s0=new Set;for(let j=0;j<(1<<(n-2));j++){const s='U'+j.toString(2).padStart(n-2,'0').replaceAll('0','U').replaceAll('1','D');if(s[1]==='U'||s.at(-2)===s.at(-1)||/(UUU|DDD)/.test(s))continue;s0.add(canon(s));}return [...s0].sort();}
const dual=s=>[...s].map(x=>x==='U'?'D':'U').join('');
const sym=s=>[s,dual(s),[...s].reverse().join(''),dual([...s].reverse().join(''))].sort()[0];
const surviveWord=s=>s[1]!==s[0]&&s.at(-2)!==s.at(-1)&&!/(UUU|DDD)/.test(s);
function kws(n,t){
 const R=new Set;for(let j=0;j<1<<(n-2);j++){let s='U'+j.toString(2).padStart(n-2,'0').replaceAll('0','U').replaceAll('1','D');
 if(!t||surviveWord(s))R.add(sym(s));}return [...R].sort();
}
function backward(h,n,s,cap=3500000){
 const A=[],low=[],up=[],P=[];let N=0;
 for(let j=0;j<h;j++){
  A.push([]);for(let i=0;i<n-j;i++){let t=N++;A[j].push(t);P.push(2**t);up.push([]);low.push(null);}
 }
 for(let j=1;j<h;j++)for(let i=0;i<n-j;i++){
  let t=A[j][i],a=A[j-1][i],b=A[j-1][i+1];low[t]=[a,b];up[a].push([t,b]);up[b].push([t,a]);
 }
 let F=new Map([[2**N-1,1n]]),total=1;
 const v=new Int8Array(N);
 for(let r=N;r>0;r--){
  let Q=new Map;
  for(let [x,c] of F){
   for(let i=0;i<N;i++)v[i]=i<30?(x>>>i)&1:Math.floor(x/P[i])%2;
   for(let i=0;i<N;i++)if(v[i]){
    if(i<n){if(i>0&&s[i-1]==='D'&&v[i-1])continue;if(i+1<n&&s[i]==='U'&&v[i+1])continue;}
    else{const [a,b]=low[i];if(v[a]&&v[b])continue;}
    if(up[i].some(([a,b])=>v[a]&&!v[b]))continue;
    const p=x-P[i];Q.set(p,(Q.get(p)||0n)+c);
   }
  }
  total+=Q.size;if(total>cap)return {cap,total};F=Q;
 }
 return {count:(F.get(0)||0n).toString(),total};
}
function compare(R){
 const M=new Map(R.map(([s,r])=>[sym(s),r.ways||r.count]));let all=0,no=null,first=0,survivors=0,bad=[];
 for(let s of M.keys()){const val=M.get(s);if(!val)continue;let j0=-1;
  for(let j=0;j<s.length-1;j++)if(s[j]===s[j+1]){
   if(j0<0)j0=j;const t=s.slice(0,j+1)+dual(s.slice(j+1)),v=M.get(sym(t));if(!v)continue;
   all++;first+=j===j0;survivors+=surviveWord(s);
   if(BigInt(val)>=BigInt(v))bad.push({s,t,j,first:j===j0,before:val,after:v});
  }
 }
 return {all,first,survivors,bad};
}
function audit10(R){const M=new Map(R.map(([w,x])=>[w,BigInt(x.ways)]));let min=null,max=[],best=0n,tests=0;for(let [s,v] of M){if(v>best){best=v;max=[s]}else if(v===best)max.push(s);
for(let j=0;j+1<s.length;j++)if(s[j]===s[j+1]){let w=s.slice(0,j+1)+flip(s.slice(j+1)),a=M.get(canon(w));if(!a)throw Error(w);tests++;if(a<=v)throw Error("failure "+s+" "+w);if(min===null||a*min.v<min.a*v)min={s,w,j,v,a}}}
return {tests,max,best:best.toString(),min:{...min,v:min.v.toString(),a:min.a.toString()}} }

function runCounts(full=false){
 const ref=[];
 for(let n=5;n<=9;n++){
  const rows=[...kws(n,n===9)].map(s=>[s,backward(5,n,s,3500000)]);
  if(rows.some(([,r])=>!r.count))throw Error("unfinished h=5 row");
  const a=compare(rows);if(a.bad.length)throw Error("height-five repair failure");
  ref.push({n,onlySurvivors:n===9,rows,a});
 }
 const r10=survive(10).map(s=>[s,middle(5,10,s,10000000)]),a10=audit10(r10);
 if(a10.best!=="21791905020540810405984773376"||a10.tests!==21)throw Error("width 10 mismatch");
 const pairs=[["DDDUDDUU","DDDUDUDD"],["DDUDDUUD","DDUDUDDU"]],neg=[];
 for(const S of pairs)for(let h=5;h<=8;h++){
  const p=S.map(s=>middle(h,9,s,12000000)),x=p.map(t=>BigInt(t.ways)),z=x[0]<x[1];
  if(z!==(h<8))throw Error("first pair sign");
  if(full&&S===pairs[0])for(let i=0;i<2;i++)if(backward(h,9,S[i],22000000).count!==p[i].ways)throw Error("reverse cross-check");
  neg.push({S,h,p});
 }
 return {ref,r10,a10,neg};
}
if(typeof process!=="undefined"&&process.argv[1]?.endsWith("verify-counts.js"))console.log(JSON.stringify(runCounts(process.argv.includes("--full")),null,2));
