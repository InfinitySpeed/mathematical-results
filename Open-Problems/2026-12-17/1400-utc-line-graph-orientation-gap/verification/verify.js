// node verify.js — no dependencies.
function ck(x,m="check"){if(!x)throw Error(m)}
function core(n,E){
 const W=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
  const v=E[i].find(x=>E[j].includes(x));if(v!==undefined)W.push([i,j,v]);
 }
 const all=(1n<<BigInt(W.length))-1n;
 function lit(O){return W.reduce((m,[i,j,v],b)=>O[i]===v&&O[j]===v?m|1n<<BigInt(b):m,0n)}
 function eq(L){const p=new Map;L.forEach((g,b)=>g.forEach(e=>{ck(!p.has(e));p.set(e,b)}));
  return W.reduce((m,[i,j],b)=>p.has(i)&&p.get(i)===p.get(j)?m|1n<<BigInt(b):m,0n)
 }
 function info(q){
  for(const e of q[0])if(q.every(z=>z.includes(e)))return [false,e];
  const T=[...new Set(q.flat())].sort((a,b)=>a-b);
  ck(q.length===3&&T.length===3&&T.every(v=>q.filter(a=>a.includes(v)).length===2));return [true,T];
 }
 function partial(L){
  const O=Array(E.length).fill(-1),T=[];
  for(const g of L){const [tri,v]=info(g.map(e=>E[e]));
   if(tri)T.push([g,v]);else for(const i of g)O[i]=v;
  }return {O,T}
 }
 function cover(L){return L.reduce((c,l)=>c|eq(l),0n)===all}
 function valid(O){return O.reduce((c,o)=>c|lit(o),0n)===all}
 function simple(L,order){
  const pos=Array(n);order.forEach((v,i)=>pos[v]=i);
  const forward=E.map(([u,v])=>pos[u]<pos[v]?u:v),back=E.map(([u,v],e)=>u+v-forward[e]);
  const O=L.map(l=>{const {O,T}=partial(l);
    for(const [g,t] of T){let v=t.slice().sort((a,b)=>pos[a]-pos[b])[1];for(const e of g)if(E[e].includes(v))O[e]=v;}
    return O.map((v,e)=>v<0?forward[e]:v);
  });
  return [...O,forward,back]
 }
 function solve(cand){
  if(!all)return 0;
  let C=[...new Set(cand)].filter(x=>x);C=C.filter((x,i)=>!C.some((y,j)=>j!==i&&(x&y)===x));
  const A=W.map((_,b)=>C.filter(x=>x>>BigInt(b)&1n)),mem=new Map(),S=new Set(C);
  function f(w,k){
   if(!w)return true;if(!k)return false;
   if(k===1){if(S.has(w))return true;return C.some(c=>(w&c)===w);}
   if((mem.get(w)??0)>=k)return false;
   let q=-1;
   for(let b=0;b<W.length;b++)if(w>>BigInt(b)&1n&&(q<0||A[b].length<A[q].length))q=b;
   for(const c of A[q])if(f(w&~c,k-1))return true;
   mem.set(w,k);return false;
  }
  for(let k=1;k<=n;k++)if(f(all,k))return k;
  throw Error("bounded cover absent");

 }
 function literalEq(){
  const out=[],A=[];
  function rec(e){if(e===E.length){out.push(eq(A));return}
   for(const g of A.slice())if(g.every(i=>E[i].some(v=>E[e].includes(v)))){g.push(e);rec(e+1);g.pop()}
   A.push([e]);rec(e+1);A.pop();
  }rec(0);return solve(out)
 }
 function literalSigma(){
  let out=[];for(let mask=0;mask<2**E.length;mask++)out.push(lit(E.map((a,i)=>a[mask>>i&1])));return solve(out)
 }
 function plusOneLinear3(L){
  ck(L.length===3&&cover(L));
  const S=L.map(partial),O=S.map(s=>s.O),td=new Map,ex=Array(E.length).fill(-1),fixed=S.map(s=>s.O.slice());
  function orient(o,i,v){ck(o[i]===-1||o[i]===v,"conflict");o[i]=v}
  function center(o,g,v){for(const i of g)if(E[i].includes(v))orient(o,i,v)}
  S.forEach(({T},j)=>{for(const [g,t] of T){const k=t.join();if(!td.has(k))td.set(k,{g,t,js:[]});td.get(k).js.push(j)}});
  let bad=0;
  for(const {g,t,js} of td.values()){
   const need=t.filter(v=>!fixed.some(o=>g.filter(e=>E[e].includes(v)).every(e=>o[e]===v)));
   if(need.length<=js.length+1){
    const R=need.slice();if(R.length>js.length)center(ex,g,R.pop());
    js.forEach(j=>{if(R.length)center(O[j],g,R.pop())});
   }else{
    ck(need.length===3&&js.length===1);bad++;
    const [j]=js,y=t.find(v=>E.some((a,i)=>a.includes(v)&&!g.includes(i)));ck(y!==undefined);
    const h=[0,1,2].find(i=>i!==j);ck(g.filter(e=>E[e].includes(y)&&O[h][e]===y).length===1);
    const edge=g.find(e=>E[e].includes(y)&&O[h][e]!==y),z=E[edge].find(v=>v!==y),x=t.find(v=>v!==z&&v!==y);
    center(O[j],g,x);O[h][edge]=y;
    E.forEach((a,i)=>{if(a.includes(z))orient(ex,i,z)});
   }
  }
  return {O:[...O,ex].map(o=>o.map((v,i)=>v<0?E[i][0]:v)),bad}
 }
 return {W,all,lit,eq,cover,valid,simple,literalEq,literalSigma,plusOneLinear3}
}
function run(){
 let small=0,g2=0,e2=0,large=0,forced=0,adds=0,randCount=0;
 function comb(n){return Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,d)=>[i,i+d+1])).flat()}
 for(let n=2;n<=5;n++){
   const F=comb(n);for(let m=0;m<2**F.length;m++){
     const E=F.filter((_,i)=>m>>i&1),g=core(n,E),a=g.literalEq(),b=g.literalSigma();small++;
     ck(a<=b&&b<=a+2);
     if(b===a+2){g2++;ck(E.some(([u,v])=>{const a=E.filter(e=>e.includes(u)),b=E.filter(e=>e.includes(v));return a.length===2&&b.length===2&&a.find(e=>!e.includes(v)).find(x=>x!==u)===b.find(e=>!e.includes(u)).find(x=>x!==v)&&E.filter(e=>e.includes(a.find(e=>!e.includes(v)).find(x=>x!==u))).length===2}))}
     if(a===2){e2++;ck(b<=3)}
   }
 }
 let state=1736011;
 function rnd(n){state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n}
 for(let r=0;r<240;r++){
   const k=2+rnd(12),E=[],T=[],M=[],O=[[],[],[]],L=[[],[],[]];let n=3*k;
   function add(a,b){E.push([a,b]);return E.length-1}
   for(let i=0;i<k;i++){let b=3*i;T.push([add(b,b+1),add(b+1,b+2),add(b+2,b)]);}
   for(let i=1;i<k;i++){let j=rnd(i),v=n++;M.push([add(3*i+rnd(3),v),add(3*j+rnd(3),v)]);}
   for(let i=0;i<k;i++){if(rnd(2))M.push([add(3*i+rnd(3),n++)]);}
   let p=Array.from({length:n},(_,i)=>i);
   for(let i=n-1;i>0;i--){let j=rnd(i+1);[p[i],p[j]]=[p[j],p[i]]}
   for(let i=0;i<E.length;i++)E[i]=E[i].map(v=>p[v]);
   for(const t of T)L[0].push(t);
   for(const m of M){if(m.length>1)L[0].push(m);}
   for(let j=1;j<=2;j++){
    for(let i=0;i<k;i++)for(let h=0;h<3;h++){
      const v=p[3*i+h], group=[T[i][(h+(j===1?0:2))%3]];
      for(let e=3*k;e<E.length;e++)if(E[e].includes(v))group.push(e);
      if(group.length>1)L[j].push(group);
    }
   }
   const g=core(n,E);ck(g.cover(L));const q=g.plusOneLinear3(L);ck(g.valid(q.O));ck(q.bad===k);
   ck(g.valid(g.simple(L,p)));large++;forced+=q.bad;
 }
 for(let r=0;r<600;r++){
   const n=6+rnd(8),E=comb(n).filter(()=>rnd(5)<3),g=core(n,E),L=[];
   for(let i=0;i<9;i++){
     let available=E.map((_,i)=>i),layer=[];
     for(let j=0;j<20&&available.length;j++){
      const seed=available[rnd(available.length)],[u,v]=E[seed],grow=available.filter(x=>x!==seed);
      let c=[seed];
      if(rnd(2)===0){
        const w=rnd(n); const a=grow.find(i=>E[i].includes(u)&&E[i].includes(w)),b=grow.find(i=>E[i].includes(v)&&E[i].includes(w));
        if(w!==u&&w!==v&&a!==undefined&&b!==undefined&&a!==b){c.push(a,b);adds++;}
      }else c.push(...grow.filter(i=>E[i].includes(u)&&rnd(2)===0));
      available=available.filter(i=>!c.includes(i));
      if(c.length>1)layer.push(c);
     }L.push(layer)
   }
   let have=L.reduce((x,l)=>x|g.eq(l),0n);
   g.W.forEach(([a,b],i)=>{if(!(have>>BigInt(i)&1n))L.push([[a,b]])});
   ck(g.cover(L));ck(g.valid(g.simple(L,[...Array(n).keys()])));ck(g.valid(g.simple(L,[...Array(n).keys()].reverse())));randCount++;
 }
 return {small,g2,e2,large,forced,randCount,triangleBlocks:adds}
}
console.log(run());
