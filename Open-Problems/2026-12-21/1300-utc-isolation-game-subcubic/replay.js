
function signature(A) {
 const d=A.map(u=>u.length);let Q=d.flatMap((x,i)=>x<2?[i]:[]),rest=A.length;
 while(rest>2){rest-=Q.length;const P=[];for(const u of Q)for(const v of A[u])if(--d[v]===1)P.push(v);Q=P;}
 function root(u,p){return '('+A[u].filter(v=>v!==p).map(v=>root(v,u)).sort().join('')+')';}
 return Q.map(u=>root(u,-1)).sort()[0];
}
function games(A, edgeMode=false) {
 if(!edgeMode)return dense(A);
 edgeMode=false;
 const n=A.length, N=A.map((x,i)=>x.reduce((m,v)=>m|(1<<v),1<<i)), E=[];
 for(let i=0;i<n;i++)for(const j of A[i])if(i<j)E.push((1<<i)|(1<<j));
 const K=N.map(x=>E.reduce((s,e,i)=>s|((e&x)?1<<i:0),0)), M=[new Map(),new Map()];
 function f(S,t){if(!S)return 0;const R=M[t];if(R.has(S))return R.get(S);let best=t?0:n;
  let alive=0;
  if(!edgeMode){for(const e of E)if((S&e)===e)alive|=e;if(!alive)return 0;S=alive;if(R.has(S))return R.get(S);}
  const used=new Set();
  for(let i=0;i<n;i++){const T=S&~(edgeMode?K[i]:N[i]);if(T===S||used.has(T))continue;used.add(T);
   const v=1+f(T,t^1);best=t?Math.max(best,v):Math.min(best,v);if(!t&&best===1)break;
  }R.set(S,best);return best;
 }
 const I=(1<<(edgeMode?E.length:n))-1;return [f(I,0),f(I,1)];
}
function census(N, cross,degree=3){
 let L=[ [[]] ], summary=[], records=[], split=[];
 for(let n=1;n<=N;n++){
 const nx=new Map(),best=[0,0],fails=[0,0,0], hh=[0,0,0,0], w=[null,null,null];
 for(const A of L){
  if(n>=3){
   const ds=A.map(x=>x.length), leaves=ds.filter(x=>x===1).length;
   const nearBranch=A.some((x,i)=>ds[i]===3&&x.some(j=>ds[j]===3));
   const cherry=A.some((x,i)=>ds[i]===3&&x.filter(j=>ds[j]===1).length>=2);
   const g=games(A);if(n<=cross && g.join()!=games(A,true).join())throw Error('mismatch');
   for(let t=0;t<2;t++)if(g[t]>best[t]){best[t]=g[t];w[t]={A,g,leaves,nearBranch,cherry};}
   if(g[0]*7>3*n){fails[0]++;if(!w[2])w[2]={A,g,leaves,nearBranch,cherry};}
   for(let t=0;t<2;t++)if(g[t]>Math.ceil(3*n/7))fails[t+1]++;
   hh[Math.sign(g[1]-g[0])+1]++;if(Math.abs(g[0]-g[1])>1)hh[3]++;
   if(n>=10&&g[0]*7>3*n&&!cherry)split.push({n,g});
  }
  if(n<N)for(let u=0;u<n;u++)if(A[u].length<degree){const B=A.map(a=>[...a]);B[u].push(n);B.push([u]);nx.set(signature(B),B);}
 }
 summary.push({n,count:L.length,best,fails,starterSign:hh});records.push(w);L=[...nx.values()];
 }return {summary,records,split};
}
function decorate(A,spec) {
 let B=A.map(l=>[...l]);
 for(let u=0;u<A.length;u++)for(const len of spec(A[u].length,u)){
  let p=u;
  for(let k=0;k<len;k++){let j=B.length;B.push([p]);B[p].push(j);p=j;}
 }return B;
}
function fam(){
 const tests=[], add=(tag,A)=>{if(A.length>27)return;for(const x of A)if(x.length>3)throw Error('degree');tests.push({tag,n:A.length,g:games(A,true),A});};
 const path=n=>Array.from({length:n},(_,i)=>[i-1,i+1].filter(j=>j>=0&&j<n));
 for(let k=1;k<=6;k++)for(let a=1;a<=7;a++)
  add('comb:'+k+','+a,decorate(path(k),()=>[a]));
 for(let a=1;a<=9;a++)for(let b=a;b<=9;b++)for(let c=b;c<=9;c++)
  add('spider:'+a+','+b+','+c,decorate([[]],()=>[a,b,c]));
 for(let m=2;m<=9;m++)for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
  if(m*(1+Math.max(a,b))>25)continue;
  add('alternating-comb:'+m+','+a+','+b,decorate(path(m),(_,i)=>[i%2?a:b]));
 }
 for(let a=1;a<=5;a++)for(let b=a;b<=5;b++)for(let c=1;c<=5;c++)for(let t=1;t<=5;t++)if(a+b+2*c+t<=23)
  add('double-spider:'+a+','+b+','+c+','+t,decorate(path(t+1),(d,i)=>d===2?[]:i===0?[a,b]:[c,c]));
 return tests;
}
function extensions(N,cap){
 let L=[[[]]],overall={};
 for(let n=1;n<=N;n++){
 const nx=new Map();
 for(const A of L){
  if(n>=3){
   const b=games(A,true), orbit=new Set();
   function root(u,p){return '('+A[u].filter(v=>v!==p).map(v=>root(v,u)).sort().join('')+')';}
   for(let v=0;v<n;v++)if(A[v].length<3){
    const R=root(v,-1); if(orbit.has(R))continue;orbit.add(R);
    const B=A.map(a=>[...a]);let p=v;
    for(let k=1;k<=cap;k++){
     const y=B.length;B.push([p]);B[p].push(y);p=y;
     if(!overall[k])overall[k]={n:0,max:[-99,-99],min:[99,99],byDegree:{},upEx:[null,null],downEx:[null,null]};
     const o=overall[k],z=games(B,true);o.n++;
     const de=A[v].length;
     if(!o.byDegree[de])o.byDegree[de]={n:0,max:[-99,-99],min:[99,99]};
     const h=o.byDegree[de];h.n++;
     for(let t=0;t<2;t++){
      const delta=z[t]-b[t];
      h.max[t]=Math.max(h.max[t],delta);h.min[t]=Math.min(h.min[t],delta);
      if(delta>o.max[t]){o.max[t]=delta;o.upEx[t]={A,v,b,z};}
      if(delta<o.min[t]){o.min[t]=delta;o.downEx[t]={A,v,b,z};}
     }
    }
   }
  }
  if(n<N)for(let u=0;u<n;u++)if(A[u].length<3){const B=A.map(a=>[...a]);B[u].push(n);B.push([u]);nx.set(signature(B),B);}
 }L=[...nx.values()];
 }return overall;
}
const big=new Uint8Array(1<<20), marker=new Uint32Array(1<<20);
let epoch=0;
function dense(A) {
 const E=[],n=A.length,N=A.map((a,i)=>a.reduce((s,j)=>s|1<<j,1<<i));
 for(let i=0;i<n;i++)for(const j of A[i])if(i<j)E.push((1<<i)|(1<<j));
 const K=[...new Set(N.map(x=>E.reduce((s,e,i)=>s|((e&x)?1<<i:0),0)))];
 K.sort((x,y)=>x.toString(2).replaceAll('0','').length-y.toString(2).replaceAll('0','').length);
 const m=++epoch;
 function f(S,t){if(!S)return 0; const j=S*2+t;if(marker[j]===m)return big[j];
  let b=t?0:n;
  if(t){for(let i=0;i<K.length;i++){const T=S&~K[i];if(T===S)continue;const q=1+f(T,0);if(q>b)b=q;}}
  else {for(let i=K.length-1;i>=0;i--){const T=S&~K[i];if(T===S)continue;const q=1+f(T,1);if(q<b){b=q;if(b===1)break;}}}
  marker[j]=m;big[j]=b;return b;
 }
 const I=(1<<E.length)-1;return [f(I,0),f(I,1)];
}
const r=census(19,14), h=fam().filter(a=>a.n>=3), e=extensions(11,7);
const expect=[[1,[0,0],[0,0,0],[0,0,0,0]],[1,[0,0],[0,0,0],[0,0,0,0]],[1,[1,1],[0,0,0],[0,1,0,0]],[2,[1,2],[0,0,0],[0,1,1,0]],[2,[1,2],[0,0,0],[0,0,2,0]],[4,[2,2],[0,0,0],[0,1,3,0]],[6,[3,3],[0,0,0],[0,2,4,0]],[11,[3,4],[0,0,0],[0,4,7,0]],[18,[3,4],[0,0,0],[0,5,13,0]],[37,[4,4],[0,0,0],[0,6,31,0]],[66,[4,5],[0,0,0],[0,11,55,0]],[135,[5,5],[0,0,0],[0,32,103,0]],[265,[5,6],[0,0,0],[0,64,201,0]],[552,[6,6],[0,0,0],[0,141,411,0]],[1132,[6,7],[0,0,0],[0,262,870,0]],[2410,[6,7],[0,0,0],[0,472,1938,0]],[5098,[7,7],[0,0,0],[0,1012,4086,0]],[11020,[7,8],[0,0,0],[0,2268,8752,0]],[23846,[8,8],[0,0,0],[0,4968,18878,0]]];
if(JSON.stringify(r.summary.map(x=>[x.count,x.best,x.fails,x.starterSign]))!==JSON.stringify(expect)) throw Error('census differs');
for(const [k,v] of Object.entries({"1":[847,[1,1],[0,0]],"2":[847,[2,2],[0,0]],"3":[847,[2,2],[0,0]],"4":[847,[2,2],[1,1]],"5":[847,[2,2],[1,1]],"6":[847,[3,3],[2,2]],"7":[847,[4,4],[2,2]]})){
 if(JSON.stringify([e[k].n,e[k].max,e[k].min])!==JSON.stringify(v))throw Error('extensions differ');
}
if(h.length!==650 || h.some(a=>7*a.g[0]>3*a.n||a.g[1]>Math.ceil(3*a.n/7)))throw Error('family differs');
console.log(JSON.stringify({orders:r.summary,family:h.length,extensions:Object.fromEntries(Object.entries(e).map(([k,v])=>[k,[v.n,v.min,v.max]]))}));
