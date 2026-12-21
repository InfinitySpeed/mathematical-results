const pop=x=>{let s=0;while(x){s++;x&=x-1;}return s;};
const cycle=n=>Array.from({length:n},(_,i)=>n<3?0:(1<<((i+1)%n))|(1<<((i+n-1)%n)));
const j=n=>((2**n)-(n%2?-1:1))/3;
function hist(G){const d=G.map(pop);return G.map((r,i)=>d[i]+':'+d.filter((_,k)=>r>>k&1).sort((a,b)=>a-b).join(".")).sort().join(';');}
function iso(G,H){
 const sig=R=>R.map((r,_,G)=>pop(r)+':'+G.flatMap((s,i)=>r>>i&1?[pop(s)]:[]).sort((a,b)=>a-b).join('.'));
 const a=sig(G), b=sig(H);let t=0;
 const opt=a.map(s=>b.flatMap((d,i)=>s===d?[i]:[]));if(opt.some(r=>!r.length))return false;
 const seq=opt.map((_,i)=>i).sort((i,j)=>opt[i].length-opt[j].length||pop(G[j])-pop(G[i]));
 const m=[];
 function f(i,used){if(i===seq.length)return true;const x=seq[i];for(const y of opt[x])if(!(used>>y&1)&&seq.slice(0,i).every(z=>((G[x]>>z)^(H[y]>>m[z]))%2===0)){m[x]=y;if(f(i+1,used|(1<<y)))return true;}return false;}
 return f(0,0);
}
function remove(G,list){return list.map(i=>list.reduce((s,j,k)=>s+((G[i]>>j&1)<<k),0));}
function lc(G,u){const g=G.map((m,i)=>G[u]>>i&1?m^(G[u]^(1<<i)):m);return remove(g,G.map((_,i)=>i).filter(i=>i!==u));}
function pair(G,u,v,t){return remove(G.map((m,i)=>{const a=G[u]&~(1<<v),b=G[v]&~(1<<u), ai=a>>i&1,bi=b>>i&1;return (m^(ai?b:0)^(bi?a:0)^(t&&ai?a:0))&~(1<<i);}),G.map((_,i)=>i).filter(i=>i!==u&&i!==v));}
function direct(R){
 const n=R.length;let S=0;
 for(let t=0;t<1<<n;t++){const A=R.map((r,i)=>r^((t>>i&1)<<i));let p=0;for(let i=0;i<n;i++){let b=p;while(b<n&&!(A[b]>>i&1))b++;if(b===n)break;const x=A[b];A[b]=A[p];A[p++]=x;for(let u=p;u<n;u++)if(A[u]>>i&1)A[u]^=x;}S+=p===n;}
 return S;
}
function build(T,max){
 const P=[], metrics=[];
 const index=L=>{const M=new Map();for(const o of L){const k=hist(o.g);if(!M.has(k))M.set(k,[]);M.get(k).push(o);}return M;};
 const get=(I,g)=>{const a=I.get(hist(g));if(!a)return Infinity;return a.find(o=>iso(g,o.g))?.d??Infinity;};
 P[1]=[{g:[0],d:0}];P[2]=[{g:[0,0],d:0}];
 let cutoff=0;
 for(let n=3;n<=max;n++){
 const I=index(P[n-1]),J=index(P[n-2]), seen=index([{g:cycle(n),d:0}]);
 const out=[{g:cycle(n),d:0}],m={n,extensions:0,passes:0,direct:0,profiles:{}};
 const zeros={g:Array(n).fill(0),d:j(n)-1};if(zeros.d<=T){out.push(zeros);seen.set(hist(zeros.g),[zeros]);}
 for(const h of P[n-1]){
  if(n>=4&&h.d===0)continue;
  for(let U=0;U<1<<(n-1);U++){
   if(pop(U)%2)continue;m.extensions++;
   const g=h.g.map((R,i)=>((U>>i&1)?R^(U^(1<<i))^(1<<(n-1)):R));g.push(U);
   const k=hist(g),old=seen.get(k)??[];
   if(old.some(o=>iso(o.g,g)))continue;
   if(g.every(e=>!e))continue;
   if(g.some(x=>x%1!==0))throw Error('integer');
   if(g.some((x,i)=>pop(x)&1))throw Error('odd');
   if(g.some((_,u)=>!Number.isFinite(get(I,lc(g,u)))))continue;
   m.passes++;
   let u=n-1;if(!g[u])u=g.findIndex(x=>x);let v=Math.log2(g[u]&-g[u]);if(v===-Infinity)continue;
   const val=get(I,lc(g,u))+get(J,pair(g,u,v,0))+get(J,pair(g,u,v,1));
   if(val>T)continue;
   for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(g[x]>>y&1){
    const D=get(I,lc(g,x))+get(J,pair(g,x,y,0))+get(J,pair(g,x,y,1));
    if(D!==val)throw Error('alternate pivot');
   }
   if(n<=17){m.direct++;if(j(n)-direct(g)!==val)throw Error('direct mismatch');}
   const o={g,d:val};out.push(o);seen.set(k,old.concat(o));
  }
 }
 for(const o of out)m.profiles[o.d]=(m.profiles[o.d]||0)+1;
 P[n]=out;metrics.push(m);
 if(n>=4&&out.length===1){cutoff=n;break;}
 }
 return {T,max,P,metrics,cutoff};
}
function cycleOK(g){if(g.some(x=>pop(x)!==2))return false;let s=1,now=1;while(now){let ns=0;for(let i=0;i<g.length;i++)if(now>>i&1)ns|=g[i];now=ns&~s;s|=now;}return s===(1<<g.length)-1;}
function toggles(n){
 let T={};const C=cycle(n);
 for(let U=0;U<1<<n;U++)if(pop(U)>1&&(pop(U)&1)){
  const H=C.map((r,i)=>((U>>i&1)?r^(U^(1<<i)):r));
  const d=j(n)-direct(H);if(!d)continue;
  const m=T[d]??{n:0,types:{},first:U};m.n++;m.types[pop(U)]=(m.types[pop(U)]||0)+1;T[d]=m;
 }
 return Object.entries(T).map(([d,o])=>[Number(d),o]).sort((a,b)=>a[0]-b[0]).slice(0,6);
}
function structure(max){const T={};for(let n=6;n<=max;n++){const h=cycle(n-1);let t=0,bad=0,pairs=0;
 for(let U=0;U<1<<(n-1);U++){if(pop(U)<4||pop(U)%2)continue;t++;
  const g=h.map((R,i)=>(U>>i&1)?R^(U^(1<<i))^(1<<(n-1)):R);g.push(U);
  const x=g.findIndex((m,i)=>pop(m)>=4&&!cycleOK(lc(g,i)));
  if(x<0){bad++;continue;}for(let v=0;v<n;v++)if(g[x]>>v&1){if(cycleOK(pair(g,x,v,0))&&cycleOK(pair(g,x,v,1))&&n>=8)throw Error('double cycle');pairs++;}
 }
 T[n]={t,bad,pairs};
 if(n>=8&&bad)throw Error('local lemma');
}
return T;}
function family(n,type){
 const R=Array(n).fill(0);let t=type===0?2:4;
 function add(u,v){if(u===v||R[u]>>v&1)throw Error('repeat');R[u]|=1<<v;R[v]|=1<<u;}
 function path(a,b,l){for(let j=1;j<l;j++){add(a,t);a=t++;}add(a,b);}
 if(type===0){for(const l of [1,3,3,n-5])path(0,1,l);}
 else {for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)add(a,b);for(const [v,l] of [[1,n-5],[2,2],[3,2]])path(0,v,l);}
 if(t!==n||R.some(z=>pop(z)%2))throw Error('bad family');return R;
}
function controlFamily(max){const T={};for(let n=7;n<=max;n++){const A=[];for(let t=0;t<2;t++){
  const g=family(n,t),d=j(n)-direct(g);
  if(d!==(2**(n-4)+(t===0?-4:2)*(-1)**n)/3)throw Error('defect mismatch '+n+' '+t+' '+d);
  if(n>=9){const u=t===0?n-2:n-4,v=u+1; if(!(g[u]>>v&1))throw Error('adjacent controls');
    const g0=pair(g,u,v,0), g1=pair(g,u,v,1),h=lc(g,u);
    if(!iso(g0,g1)||!iso(g0,family(n-2,t))||!iso(h,family(n-1,t)))throw Error('path reductions');
  }
  A.push(d);
 }T[n]=A;}return T;}
function labelled(nMax){
 let tables=[null,new Uint16Array([1]),new Uint16Array([1])], T={};
 function ix(G){let z=0,k=0;for(let i=0;i<G.length-1;i++)for(let j=i+1;j<G.length-1;j++,k++)z|=(G[i]>>j&1)<<k;return z;}
 for(let n=3;n<=nMax;n++){
  const B=[];for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)B.push([i,j]);
  const c=new Uint16Array(1<<B.length), G=Array(n).fill(0);
  let mx=j(n), hist={},checked=0;
  for(let t=0;t<c.length;t++){
   const k=t===0?-1:31-Math.clz32(t&-t);
   if(k>=0){const [a,b]=B[k],v=n-1;G[a]^=(1<<b)|(1<<v);G[b]^=(1<<a)|(1<<v);G[v]^=(1<<a)|(1<<b);}
   const x=G.findIndex(r=>r!==0);
   let val=1;
   if(x>=0){const y=Math.log2(G[x]&-G[x]);val=tables[n-1][ix(lc(G,x))]+tables[n-2][ix(pair(G,x,y,0))]+tables[n-2][ix(pair(G,x,y,1))];}
   c[ix(G)]=val;
   const d=mx-val;if(d<=24)hist[d]=(hist[d]??0)+1;
   if(n<=6||n===8&&t%1169===0){checked++;if(val!==direct(G))throw Error('direct mismatch n='+n);}
  }
  tables[n]=c;T[n]={n,num:c.length,checked,hist};
 }
 return T;
}

function verify(){
 const expected=[null,null,null,[2,2],[2,2],[2,2],[2,2],[2,4],[4,10],[10,20],[20,42],[42,84]];
 const b=build(48,12), spectral=[];
 for(let n=3;n<=11;n++){
  const m=Math.min(...b.P[n].filter(o=>o.d>0).map(o=>o.d)),c=toggles(n)[0][0];
  if(m!==expected[n][0]||c!==expected[n][1])throw Error("table n="+n);
  spectral.push([n,m,c,Math.min(m,c/2)]);
 }
 if(b.cutoff!==12)throw Error("cutoff");
 const B=labelled(8);
 if(B[7].hist[2]!==840||B[8].hist[2]!==undefined||B[8].hist[4]!==3360)throw Error("labelled table");
 return {spectral,reverse:b.metrics,labelled:B,structural:structure(15),families:controlFamily(16)};
}
if (typeof console!=='undefined')console.log(JSON.stringify(verify(),null,2));
