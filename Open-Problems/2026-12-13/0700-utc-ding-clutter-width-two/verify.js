
function pop(x){let c=0;for(;x;x&=x-1)c++;return c}
function normalize(edges){
 const a=[...new Set(edges)].sort((x,y)=>pop(x)-pop(y)||x-y),r=[];
 for(const e of a)if(!r.some(f=>(e&f)===f))r.push(e);
 return r;
}
function minor(edges,v,cont){
 const b=1<<v,lo=b-1,r=[];
 for(const e of edges)if(cont||!(e&b))r.push((e&lo)|((e>>1)&~lo));
 return normalize(r);
}
function getCovers(edges,n){
 const C=[];
 for(let m=0;m<1<<n;m++)if(edges.every(x=>x&m)&&!C.some(c=>(m&c)===c))C.push(m);
 return C;
}
function exactPack(C,y,r,diagnostic=false) {
 const n=y.length,cols=C.length,N=cols+n+n+1,rows=n+1,rhs=N;
 const A=Array.from({length:rows},()=>new Int32Array(N+1));
 const basis=Array.from({length:rows},(_,i)=>cols+n+i), artificial=cols+n;
 for(let j=0;j<cols;j++){A[0][j]=1;for(let i=0;i<n;i++)if(C[j]>>i&1)A[i+1][j]=1;}
 for(let i=0;i<n;i++)A[i+1][cols+i]=1;
 for(let i=0;i<rows;i++){A[i][artificial+i]=1;A[i][rhs]=i===0?r:y[i-1];}
 let det=1,piv=0; 
 while(true){
  let e=-1;for(let j=0;j<N;j++){
   let red=(j>=artificial?det:0);for(let i=0;i<rows;i++)if(basis[i]>=artificial)red-=A[i][j];
   if(red<0){e=j;break;}
  }
  if(e<0)break;
  let p=-1;for(let i=0;i<rows;i++)if(A[i][e]>0&&(p<0||A[i][rhs]*A[p][e]<A[p][rhs]*A[i][e]||(A[i][rhs]*A[p][e]===A[p][rhs]*A[i][e]&&basis[i]<basis[p])))p=i;
  if(p<0)throw Error("phase one cannot be unbounded");
  const x=A[p][e];for(let i=0;i<rows;i++)if(i!==p){
   const b=A[i][e];for(let j=0;j<=N;j++){
    const v=x*A[i][j]-b*A[p][j];if(!Number.isSafeInteger(v)||v%det||Math.abs(v/det)>=2**31)throw Error("fraction free arithmetic failure");A[i][j]=v/det;
   }
  }
  det=x;basis[p]=e;if(++piv>5000)throw Error("Bland rule excessive pivot count");
 }
 let objective=0;for(let i=0;i<rows;i++)if(basis[i]>=artificial)objective+=A[i][rhs];
 if(!diagnostic)return objective===0;
 if(objective){
  const PI=Array.from({length:rows},(_,j)=>A.reduce((z,row,i)=>z+(basis[i]>=artificial?row[artificial+j]:0),0));
  const w=PI.slice(1).map(z=>-z), wt=m=>w.reduce((a,x,i)=>a+(m>>i&1?x:0),0);
  const t=Math.min(...C.map(wt)), sy=y.reduce((a,x,i)=>a+x*w[i],0);
  if(w.some(x=>x<0)||!(sy<r*t))throw Error("invalid separating integer weights");
  return {pass:false,piv,y,r,w,t,sy};
 }
 const mix=[];for(let i=0;i<rows;i++)if(basis[i]<cols&&A[i][rhs])mix.push([C[basis[i]],A[i][rhs]]);
 if(mix.reduce((a,[_,v])=>a+v,0)!==r*det||y.some((v,i)=>mix.reduce((a,[mask,b])=>a+(mask>>i&1?b:0),0)>v*det))throw Error("bad packing witness");
 return {pass:true,piv,y,r,den:det,mix};
}
function pairBip(edges,n){
 const A=Array.from({length:n},()=>[]),color=Array(n).fill(-1);
 for(const e of edges)if(pop(e)===2){const u=31-Math.clz32(e&-e),v=31-Math.clz32(e^(e&-e));A[u].push(v);A[v].push(u);}
 for(let v=0;v<n;v++)if(color[v]<0){const Q=[v];color[v]=0;for(const u of Q)for(const w of A[u])if(color[w]<0){color[w]=1-color[u];Q.push(w);}else if(color[w]===color[u])return false;}
 return true;
}
function solver(){
 const cache=Array.from({length:16},()=>new Map()),ctr={computed:0,pack:0,pairImmediate:0,global2:0,global3:0,mini2:0,mini3:0};
 function get(E,n,keep=false){
  if(!E.length||E[0]===0)return {a:1,b:1};
  const key=E.join(","),s=cache[n];if(!keep&&s.has(key))return s.get(key);
  let mi2=true,mi3=true;
  const min=pop(E[0]);
  if(!keep&&min>=2&&!pairBip(E,n)){ctr.pairImmediate++;return {a:0,b:0};}
  for(let i=0;i<n&&mi2;i++)for(const c of [false,true]){
   const r=get(minor(E,i,c),n-1);
   if(!r.a){mi2=mi3=false;break;}if(!r.b)mi3=false;
  }
  let a=mi2,b=mi2&&mi3,diag=null,C;
  if(a&&min>=2){C=getCovers(E,n);ctr.pack++;const half=Array(n).fill(1);a=exactPack(C,half,2);}
  b=b&&a;
  if(b&&min>=2){
   if(min===3){C??=getCovers(E,n);ctr.pack++;const y=Array(n).fill(1);b=exactPack(C,y,3);if(!b)diag=exactPack(C,y,3,true);}
   else if(min===2){
    C??=getCovers(E,n);const pairs=E.filter(e=>pop(e)===2),P=pairs.reduce((k,e)=>k|e,0);
    for(let Z=P;;Z=(Z-1)&P){
     if(pairs.every(e=>e&Z)){
      const minimal=pairs.reduce((acc,h)=>pop(h&Z)===1?acc|(h&Z):acc,0)===Z;
      if(minimal){const y=Array.from({length:n},(_,i)=>1+(Z>>i&1));ctr.pack++;if(!exactPack(C,y,3)){b=false;diag=exactPack(C,y,3,true);break;}}
     }
     if(!Z)break;
    }
   }
  }
  if(a)ctr.global2++;if(b)ctr.global3++;if(mi2&&!a)ctr.mini2++;if(a&&mi3&&!b)ctr.mini3++;
  const o={a:+a,b:+b,mi2,mi3,...(diag?{diag}:{})};if(!keep)s.set(key,o);ctr.computed++;return o;
 }
 return {get,ctr,cache};
}
function countClutters(n,prescribedPair,fn){
 const all=Array.from({length:1<<n},(_,i)=>i).filter(e=>pop(e)>=(prescribedPair?3:2) && (!prescribedPair||(e&prescribedPair)!==prescribedPair)).sort((a,b)=>pop(a)-pop(b)||a-b);
 const E=prescribedPair?[prescribedPair]:[];
 let seen=0;
 function rec(k){
  if(k===all.length){seen++;fn(E);return;}
  const e=all[k];rec(k+1);
  if(!E.some(f=>(e&f)===f)){E.push(e);rec(k+1);E.pop();}
 }
 rec(0);return seen;
}


function hasSingleton(E){return E.length&&pop(E[0])===1;}
function code(E,n){let z=0n;for(const e of E)z|=1n<<BigInt(e);return z;}
function upCode(E,n){let z=0n;const m=(1<<n)-1;for(const e of E){const rest=m^e;for(let s=rest;;s=(s-1)&rest){z|=1n<<BigInt(s|e);if(!s)break;}}return z;}
function embed(e,W){let mask=0,i=0;for(;W;W&=W-1)if(e>>i++&1)mask|=W&-W;return mask;}
function candidateLists(k,pruneBip=true,prebuilt=null){
 const S=solver(), out=[[[0],[]]], seen=[];
 for(let n=1;n<=k;n++){
   const list=[[0]];
   for(let U=0;U<1<<n;U++){
    if(!U){
      if(n===k&&prebuilt) {for(const E of prebuilt)list.push(E);continue;}
      let r=0,a=0;
      countClutters(n,0,E=>{
       if(pruneBip&&!pairBip(E,n))return;
       r++;if(S.get(E,n,true).b){list.push([...E]);a++;}
      });seen.push({n,screened:r,threeIdealNoSingles:a});
     } else {
      const W=(1<<n)-1-U;
      for(const E of out[pop(W)])if(E[0]!==0&&!hasSingleton(E)){
       const singles=[];for(let x=U;x;x&=x-1)singles.push(x&-x);
       list.push(singles.concat(E.map(e=>embed(e,W))));
      }
     }
   }
   out.push(list);
 }
 return {out,seen};
}
function liftSearch(list, n, opts={}){
 const L=list[n-1],K=list[n-2],is3=new Set(L.map(e=>e.join(","))),plus=(u,v)=>u|v,
 packProxy=opts.pack??exactPack, shrink=opts.minor??minor;
 const st={n,D:L.length,M:K.length,candidates:0,passesMinors:0,passes2:0,witnesses:[],byPairCount:{},passes2non3:0,limits:0};
 const works=K.filter(M=>M[0]!==0).map(M=>[M,upCode(M,n-2)]),groups=new Map();
 for(const D of L){
   if(D[0]===0||hasSingleton(D))continue;
   const d=shrink(D,0,false),up=upCode(d,n-2),asSet=new Set(d);
   const key=d.join(',');if(!groups.has(key))groups.set(key,works.filter(([M,v])=>{if((v&up)!==up)return false;const split=[...d.map(e=>e<<1),...M.filter(e=>!asSet.has(e)).map(e=>(e<<1)|1)].sort((a,b)=>pop(a)-pop(b)||a-b);return is3.has(split.join(','));}));
   for(const [M,v] of groups.get(key)){
     // Original vertex 0 has the selected pair with original vertex 1.
     const E=[3,...D.map(e=>e<<1),...M.filter(e=>!asSet.has(e)).map(e=>(e<<2)|1)].sort((a,b)=>pop(a)-pop(b)||a-b);
     if(E.some(e=>pop(e)<2))continue; // Singleton impossible in a minimal obstruction.
     st.candidates++;
     if(!pairBip(E,n))continue; // A positive unit 2-cover cannot be packed along an odd pair cycle.
     let valid=true;
     outer:for(let u=1;u<n;u++)for(const c of [false,true])if(!is3.has(shrink(E,u,c).join(","))){valid=false;break outer;}
     if(!valid)continue;
     st.passesMinors++;
     const pairs=E.filter(e=>pop(e)===2), P=pairs.reduce(plus,0), C=getCovers(E,n);
     if(!packProxy(C,Array(n).fill(1),2))continue;
     st.passes2++;
     const cyc=st.byPairCount[pairs.length]??=[0,0];cyc[0]++;
     for(let Z=P;;Z=(Z-1)&P){
      if((Z&3)===2 &&pairs.every(e=>e&Z)&&pairs.reduce((acc,h)=>pop(h&Z)===1?acc|(h&Z):acc,0)===Z){
       const y=Array.from({length:n},(_,i)=>1+(Z>>i&1));if(!packProxy(C,y,3)){st.passes2non3++;cyc[1]++;st.witnesses.push({E,Z,diagnostic:exactPack(C,y,3,true)});break;}
      }
      if(!Z)break;
     }
   }
 }
 return st;
}


function supports(E,n,r,pack=exactPack){
 if(!E.length||E[0]===0)return true;
 const min=pop(E[0]);
 if(min<2)return true;
 if(r===2){return pack(getCovers(E,n),Array(n).fill(1),2);}
 if(min>r)return true; // All-positive vector dominance plus averaging of contractions (Goel Thm 2.2).
 const C=getCovers(E,n);
 if(min===3)return pack(C,Array(n).fill(1),3);
 const pairs=E.filter(e=>pop(e)===2), P=pairs.reduce((k,e)=>k|e,0);
 for(let Z=P;;Z=(Z-1)&P){
  if(pairs.every(e=>e&Z)&&pairs.reduce((acc,h)=>pop(h&Z)===1?acc|(h&Z):acc,0)===Z){
   const y=Array.from({length:n},(_,i)=>1+(Z>>i&1));if(!pack(C,y,3))return false;
  }
  if(!Z)break;
 }
 return true;
}
function allThreeLifts(list,n){
 const V=list[n-1],raw=V.map(E=>[E,upCode(E,n-1),new Set(E)]),is3=new Set(V.map(e=>e.join(",")));
 const output=[],MSet=new Set(),c={n,pairs:0,candidates:0,passesMinors:0,certified:0,fail2:0,fail3:0,newWidths:{}};
 for(const [D,U,dset] of raw){
  for(const [M,W] of raw){
   c.pairs++;if((U&W)!==U)continue;
   const E=[...D,...M.filter(e=>!dset.has(e)).map(e=>e|1<<(n-1))].sort((a,b)=>pop(a)-pop(b)||a-b);
   c.candidates++;
   let valid=true;
   outer:for(let u=0;u<n-1;u++)for(const cont of [false,true])if(!is3.has(minor(E,u,cont).join(","))){valid=false;break outer;}
   if(!valid)continue;
   c.passesMinors++;
   if(!supports(E,n,2)){c.fail2++;continue;}
   if(!supports(E,n,3)){c.fail3++;const w=pop(E[0]);c.newWidths[w]=(c.newWidths[w]??0)+1;continue;}
   output.push(E);c.certified++;
  }
 }
 if(new Set(output.map(e=>e.join(","))).size!==output.length)throw Error("duplicate lift");
 return {output,c};
}


function certPack(C,y,r,counts,forceCertificate=true){
 const n=y.length, mask= y.reduce((z,x,i)=>z|(x?1<<i:0),0);
 const can=res=>C.find(c=>(c&res)===c);
 const m2=y.reduce((z,x,i)=>z|(x>=2?1<<i:0),0);
 for(const a of C)if((a&mask)===a){
  const res=m2|(mask&~a);
  if(r===2){if(can(res)!==undefined){counts.integral2++;return true;}}
  else {
   const twice=y.reduce((p,x,i)=>p|(x-(a>>i&1)>=2?1<<i:0),0);
   for(const b of C)if((b&res)===b&&can(twice|(res&~b))!==undefined){counts.integral3++;return true;}
  }
 }
 const z=exactPack(C,y,r,true);
 if(z.pass)counts.fractionalPass++;
 else counts.certifiedDual++;
 return z.pass;
}
function variantSearch(list,n){
 const C=list[n-1],is3=new Set(C.map(e=>e.join(","))),g=new Map(),mc={n,groups:0,groupPairs:0,candidates:0,proper:0,pass2:0,pass3:0,integral2:0,integral3:0,fractionalPass:0,certifiedDual:0,failures:[],tightComponentTests:0};
 for(const D of C)if(D[0]!==0&&!hasSingleton(D)){
  const a=minor(D,0,false).join(","); (g.has(a)?g.get(a):(g.set(a,[]),g.get(a))).push(D);
 }
 mc.groups=g.size;
 for(const [,grp] of g)for(const d of grp)for(const f of grp){
  mc.groupPairs++;
  const E=[3,...d.map(e=>e<<1),...f.filter(e=>e&1).map(e=>((e&~1)<<1)|1)].sort((a,b)=>pop(a)-pop(b)||a-b);
  mc.candidates++;
  if(!pairBip(E,n))continue;
  let ok=true;outer:for(let u=0;u<n;u++)for(const c of [false,true])if(!is3.has(minor(E,u,c).join(","))){ok=false;break outer;}
  if(!ok)continue;
  mc.proper++;const covers=getCovers(E,n);
  if(!certPack(covers,Array(n).fill(1),2,mc))continue;
  mc.pass2++;
  const pairs=E.filter(e=>pop(e)===2), P=pairs.reduce((k,e)=>k|e,0);
  let fail=false;
  for(let Z=P;;Z=(Z-1)&P){
   if((Z&3)===2&&pairs.every(e=>e&Z)&&pairs.reduce((acc,h)=>pop(h&Z)===1?acc|(h&Z):acc,0)===Z){
    const y=Array.from({length:n},(_,i)=>1+(Z>>i&1));
    verifyComponents(E,y);mc.tightComponentTests++;
    if(!certPack(covers,y,3,mc)){
      fail=true;mc.failures.push({E,Z,diagnostic:exactPack(covers,y,3,true)});break;
    }
   }
   if(!Z)break;
  }
  if(!fail)mc.pass3++;
 }
 return mc;
}
function verifyComponents(E,y){
 const n=y.length,P=E.filter(e=>pop(e)===2&&y.reduce((a,x,i)=>a+(e>>i&1?x:0),0)===3),c=Array.from({length:n},(_,i)=>i);
 function root(i){return c[i]===i?i:(c[i]=root(c[i]));}
 for(const e of P){const u=31-Math.clz32(e&-e),v=31-Math.clz32(e^(e&-e));c[root(u)]=root(v);}
 for(const e of E){const a=new Set();let all=true;for(let u=0;u<n;u++)if(e>>u&1){if(y[u]>1)all=false;a.add(root(u));}if(all&&a.size<3)throw Error(JSON.stringify({E,y,e}));}
}


function n8OnePairRank3(list){
 const baseN=6,AList=list[6].filter(E=>E.every(e=>pop(e)===3)),UList=list[6].filter(E=>E.every(e=>2<=pop(e)&&pop(e)<=3));
 const lowSet=new Set(list[6].map(E=>E.join(","))),G=new Map();
 const cnt={base:AList.length,candidateU:UList.length,comparedAU:0,compatibleAU:0,validOneSelector:0,combinedOrdered:0,passesMinors:0,passes2:0,witnesses:[],counts:{integral2:0,integral3:0,fractionalPass:0,certifiedDual:0}};
 const trueCache=new Set(),falseCache=new Set();
 function three7(E){
  const k=E.join(",");if(trueCache.has(k))return true;if(falseCache.has(k))return false;
  let ok=true;outer:for(let u=0;u<7;u++)for(const c of [false,true])if(!lowSet.has(minor(E,u,c).join(","))){ok=false;break outer;}
  if(ok)ok=supports(E,7,3); // if all proper minors 3-ideal, this is sufficient.
  if(ok)trueCache.add(k);else if(falseCache.size<2000000)falseCache.add(k);
  return ok;
 }
 const M=UList.map(E=>{
  let pairs=0, triples=0;
  for(const e of E)if(pop(e)===2)pairs|=1<<pairIndex[e];
  else triples|=1<<tripleIndex[e];
  const remaining=allTriples.map((e,i)=>({e,i})).reduce((acc,{e,i})=>acc|(allPairs.some((f,j)=>(pairs>>j&1)&&(e&f)===f)?1<<i:0),0);
  return {E,pairs,triples,remaining};
 });
 for(const A of AList){
  const bits=A.reduce((acc,e)=>acc|(1<<tripleIndex[e]),0), group=[];
  for(const u of M){
    cnt.comparedAU++;
    // Exactly the projected triples not dominated by a new pair must be retained from A.
    if((bits&~u.remaining)!==u.triples)continue;
    cnt.compatibleAU++;
    const D=[...A,...allPairs.filter((f,j)=>u.pairs>>j&1).map(f=>f|64)].sort((a,b)=>a-b);
    if(!three7(D))continue;cnt.validOneSelector++;
    group.push(u.pairs);
  }
  G.set(bits,{A,group});
 }
 for(const {A,group} of G.values())for(const p of group)for(const q of group){
  cnt.combinedOrdered++;
  const P=allPairs.filter((f,j)=>p>>j&1),Q=allPairs.filter((f,j)=>q>>j&1);
  // Tested all-low witness requires a nonempty A or a low-attached triple.
  if(!A.length&&!P.length)continue;
  const erase=[...A,...P,...Q].reduce((x,y)=>x|y,0);if(erase!==63)continue; // isolated vertex cannot occur in a minimal obstruction.
  const E=[192,...A,...P.map(u=>u|64),...Q.map(u=>u|128)];
  let ok=true;outer:for(let v=0;v<6;v++)for(const c of [false,true])if(!three7(minor(E,v,c))){ok=false;break outer;}
  if(!ok)continue;cnt.passesMinors++;
  const C=getCovers(E,8);
  if(!certPack(C,Array(8).fill(1),2,cnt.counts))continue;cnt.passes2++;
  const y=[1,1,1,1,1,1,1,2];
  verifyComponents(E,y);
  if(!certPack(C,y,3,cnt.counts))cnt.witnesses.push({E,y,diagnostic:exactPack(C,y,3,true)});
 }
 return {...cnt,cache:[trueCache.size,falseCache.size]};
}
const allPairs=Array.from({length:64},(_,i)=>i).filter(e=>pop(e)===2),allTriples=Array.from({length:64},(_,i)=>i).filter(e=>pop(e)===3),pairIndex=Object.fromEntries(allPairs.map((e,i)=>[e,i])),tripleIndex=Object.fromEntries(allTriples.map((e,i)=>[e,i]));


function pairCentredControls(k){
 const S=solver(),P=Array.from({length:1<<k},(_,i)=>i).filter(e=>pop(e)===2),counts={k,examples:0,redBlueOverlap:0,mixedSupport:0,monoOdd:0,pass:0};
 for(let a=0;a<4**P.length;a++){
  let b=a,R=[],B=[];for(const e of P){if(b&1)R.push(e);if(b&2)B.push(e);b>>=2;}
  const st=R.reduce((a,b)=>a|b,0),su=B.reduce((a,b)=>a|b,0),over=R.some(e=>B.includes(e));
  const split=!(st&su),bip=pairBip(R,k)&&pairBip(B,k),pred=split&&bip;
  const E=[3,...R.map(e=>e<<2|1),...B.map(e=>e<<2|2)].sort((a,b)=>pop(a)-pop(b)||a-b);
  const x=S.get(E,k+2,true);counts.examples++;
  if(!!x.a!==pred ||pred&&!x.b)throw Error(JSON.stringify({k,a,E,pred,x}));
  if(pred)counts.pass++;else if(over)counts.redBlueOverlap++;else if(!split)counts.mixedSupport++;else counts.monoOdd++;
 }
 return counts;
}


function shortQuotientCheck(E,L,n){
 const pairs=E.filter(e=>pop(e)===2),full=(1<<n)-1;
 if(pairs.some(e=>(e&L)===e))return null;
 const H=full^L,P=pairs.filter(e=>e&L&&e&H),c=Array.from({length:n},(_,i)=>i);
 function root(i){return c[i]===i?i:(c[i]=root(c[i]));}
 for(const e of P){const u=31-Math.clz32(e&-e),v=31-Math.clz32(e^(e&-e));c[root(u)]=root(v);}
 function phase(e){let low=0,high=0;for(let u=0;u<n;u++)if(e>>u&1){if(L>>u&1)low|=1<<root(u);else high|=1<<root(u);}return [low,high]}
 const bins=new Set(pairs.filter(e=>(e&H)===e).map(e=>phase(e)[1]));
 let triple=0, binary=0;
 for(const e of E){const [lo,hi]=phase(e);if(lo&hi)continue;const d=pop(lo|hi);if(d===1||d===2&&(lo||!bins.has(hi)))throw Error(JSON.stringify({E,L,e,lo,hi}));if(d===2)binary++;else triple++;}
 return [triple,binary];
}
function quotientControls(n){
 const S=solver(),cnt={n,pass2:0,partitions:0,threeOrMore:0,twoBacked:0};
 countClutters(n,3,E=>{if(!S.get([...E],n,true).a)return;cnt.pass2++;for(let L=0;L<1<<n;L++){
  const d=shortQuotientCheck(E,L,n);if(!d)continue;cnt.partitions++;cnt.threeOrMore+=d[0];cnt.twoBacked+=d[1];
 }});
 return cnt;
}



function witness6(){
 const S=solver(),R=[],n=6;
 const perms0=A=>!A.length?[[]]:A.flatMap((x,i)=>perms0(A.filter((_,k)=>i!==k)).map(Q=>[x,...Q]));
 const perms=perms0([2,3,4,5]).flatMap(q=>[[0,1,...q],[1,0,...q]]);
 const p=(E,perm)=>E.map(e=>perm.reduce((u,v,i)=>u|(e>>i&1?1<<v:0),0)).sort((a,b)=>a-b).join(",");
 countClutters(n,3,E=>{const z=S.get([...E],n,true);if(z.a&&!z.b)R.push([...E]);});
 const groups=new Map();
 for(const E of R){const k=perms.map(a=>p(E,a)).sort()[0];if(!groups.has(k))groups.set(k,[]);groups.get(k).push(E);}
 const witness=Array.from(groups.values(),g=>{
  const E=g[0],M=[];
  for(let i=0;i<n;i++)for(const c of [false,true]){const F=minor(E,i,c),s=S.get(F,n-1);if(s.a&&!s.b)M.push({i,c,F,diag:s.diag});}
  return {E,size:g.length,M};
 });
 return {n,count:R.length,witness};
}

function census(n,prescribedPair){
 const S=solver(),R={n,total:0,width2:0,ideal2:0,ideal23:0,minNon3Width2:[],byPairCount:{},width3MinNon3:0};
 R.total=countClutters(n,prescribedPair,E=>{
  if(!E.length)return;const z=S.get([...E],n,true),w=pop(E[0]);
  if(z.a&&!z.b&&z.mi3&&w===3)R.width3MinNon3++;
  if(w!==2)return;R.width2++;R.ideal2+=z.a;R.ideal23+=z.b;
  if(z.a&&!z.b&&z.mi3)R.minNon3Width2.push({E:[...E],z});
  const a=R.byPairCount[E.filter(e=>pop(e)===2).length]??=[0,0,0,0];a[0]++;a[1]+=z.a;a[2]+=z.b;a[3]+= +(z.a&&!z.b&&z.mi3);
 });
 return {...R,counts:S.ctr};
}
function through6(){const S=candidateLists(5),r=allThreeLifts(S.out,6);S.out.push(r.output);return {list:S.out,counts:r.c};}

function splitStar(E,n,v,blocks){
 const ids=new Map();let k=0;for(let u=0;u<n;u++)if(u!==v)ids.set(u,k++);
 const proj=e=>Array.from(ids,([u,j])=>e>>u&1?1<<j:0).reduce((a,b)=>a|b,0), t=n-1+blocks.length;
 const F=E.filter(e=>!(e>>v&1)).map(proj);
 for(let i=0;i<blocks.length;i++){F.push((1<<t)|(1<<(n-1+i)));for(const e of blocks[i])F.push(proj(e)|(1<<(n-1+i)));}
 return normalize(F);
}
function setPartitions(A){
 if(!A.length)return [[]];
 const [x,...W]=A;
 return setPartitions(W).flatMap(B=>[[[x],...B],...B.map((_,j)=>B.map((C,i)=>i===j?[x,...C]:C))]);
}
function baseStarTests(){
 const fano=normalize(Array.from({length:7},(_,i)=>(1<<i)|(1<<((i+1)%7))|(1<<((i+3)%7))));
 const cik=n=>normalize(Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))|(1<<((i+2)%n))));
 const SS=solver(),R=[];
 for(const [name,n,E] of [["C5^3",5,cik(5)],["Fano",7,fano],["C8^3",8,cik(8)]]){
  const q=SS.get(E,n,true);
  for(const v of [0]){
   for(const B of setPartitions(E.filter(e=>e>>v&1)).filter(x=>x.length>=2)){
    const F=splitStar(E,n,v,B),m=n+B.length;
    const r=SS.get(F,m,true);
    const ff=[];
    for(let i=0;i<m;i++)for(const c of [false,true]){const M=minor(F,i,c),s=SS.get(M,m-1);if(!s.a||!s.b)ff.push({i,c,a:s.a,b:s.b});}
    R.push({name,n,base:q,F,m,groups:B.map(a=>a.length),a:r.a,b:r.b,properBad:ff});
   }
  }
 }
 return R;
}
function closureTest(E,n,y,maxNodes=50000,maxSize=3){
 const S=solver(),seen=new Set(),memos=Array.from({length:16},()=>new Map()),cnt={n,nodes:0,cap:false,bad2:0,badProper3:0,constraints:0,noFix:0,success:null,distance:{},maxSeen:0};
 for(const e of E)if(y.reduce((a,x,i)=>a+(e>>i&1?x:0),0)<3)throw Error("bad initial witness");
 const cost=(a,e)=>a.reduce((z,x,i)=>z+(e>>i&1?x:0),0);
 const admissible=Array.from({length:1<<n},(_,i)=>i).filter(e=>2<=pop(e)&&pop(e)<=maxSize&&cost(y,e)>=3);
 function add(a,v,x){const b=[...a];b.splice(v,0,x);return b;}
 function bad(F,k,r){
  const key=r+":"+F.join(","),memo=memos[k];if(memo.has(key))return memo.get(key);
  if(!F.length||F[0]===0)return null;
  let out=null;const g=getCovers(F,k),m=pop(F[0]),plain=Array(k).fill(1);
  if(m>=r&&!exactPack(g,plain,r))out=plain;
  if(!out&&r===3&&m===2){
    const pairs=F.filter(e=>pop(e)===2), P=pairs.reduce((k,e)=>k|e,0);
    for(let Z=P;;Z=(Z-1)&P){
      if(pairs.every(e=>e&Z)&&pairs.reduce((acc,h)=>pop(h&Z)===1?acc|(h&Z):acc,0)===Z){
       const b=Array.from({length:k},(_,i)=>1+(Z>>i&1));if(!exactPack(g,b,3)){out=b;break;}
      }
      if(!Z)break;
    }
  }
  if(!out)outer:for(let v=0;v<k;v++)for(const c of [false,true]){
    const T=minor(F,v,c),z=S.get(T,k-1);if(r===2?z.a:z.b)continue;
    const b=bad(T,k-1,r);if(!b)throw Error("lost witness");
    out=add(b,v,c?0:r);break outer;
  }
  if(!out)throw Error("bad cover unexpectedly missing");
  if(F.some(e=>cost(out,e)<r)||exactPack(g,out,r))throw Error("bad certificate lift");
  memo.set(key,out);return out;
 }
 function rec(F,depth){
  if(cnt.success||cnt.cap)return;
  const key=F.join(",");if(seen.has(key))return;seen.add(key);
  if(++cnt.nodes>maxNodes){cnt.cap=true;return;}cnt.maxSeen=Math.max(cnt.maxSeen,depth);cnt.distance[depth]=(cnt.distance[depth]??0)+1;
  let e2=false,failures=[];
  const z=S.get(F,n);
  if(!z.a){e2=true;cnt.bad2++;const b=bad(F,n,2);failures.push([b,2,-1,false]);}
  else{
   for(let v=0;v<n;v++)for(const c of [false,true]){const M=minor(F,v,c);if(!S.get(M,n-1).b)failures.push([add(bad(M,n-1,3),v,c?0:3),3,v,c]);}
   if(!failures.length){
    const p=exactPack(getCovers(F,n),y,3,true);if(p.pass)throw Error("fixed witness was lost");cnt.success={F,y,p};return;
   }
   cnt.badProper3++;
  }
  let cand=null;
  for(const [b,r,v,c] of failures){
    const list=admissible.filter(e=>!(v>=0&&!c&&(e>>v&1))&&!F.some(f=>(f&e)===f)&&cost(b,e)<r);
    if(cand===null||list.length<cand.length)cand=list;
  }
  cnt.constraints+=failures.length;
  if(!cand?.length){cnt.noFix++;return;}
  for(const e of cand)rec(normalize([...F,e]),depth+1);
 }
 rec(E,0);return cnt;
}


const localPre=Array.from({length:64},(_,i)=>i).filter(e=>pop(e)===3).map((e,i)=>({i,b:allPairs.reduce((q,p,j)=>q|((e&p)===p?1<<j:0),0)}));
const localPaths=[];
for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=a+1;d<6;d++){
 if(new Set([a,b,c,d]).size!==4)continue;
 const f=(x,y)=>1<<pairIndex[(1<<x)|(1<<y)];
 localPaths.push([f(a,b)|f(c,d),f(b,c),f(a,d)]);
}
function localRules(P,Q,A,k=6){
 if(P&Q)return 1;
 for(const {i,b} of localPre){
  const rr=pop(P&b),bb=pop(Q&b),a=A>>i&1;
  if(rr&&bb&&(rr+bb!==2||!a))return 2;
  if(a&&(rr>=2||bb>=2))return 3;
 }
 for(const [p,q,t] of localPaths)if(((P&p)===p&&(Q&q)&&!(P&t))||((Q&p)===p&&(P&q)&&!(Q&t)))return 4;
 return 0;
}
function localControls(){
 const S=solver(),cnt={all:0,passes2:0,passesRules:0,passRulesButFail2:0,failBy:[0,0,0,0,0]};
 const pids=allPairs.filter(e=>e<16),Ts=allTriples.filter(e=>e<16);
 for(let p=0;p<4**pids.length;p++){
  let b=p,R=[],B=[];for(const e of pids){if(b&1)R.push(e);if(b&2)B.push(e);b>>=2;}
  const P=R.reduce((a,e)=>a|1<<pairIndex[e],0),Q=B.reduce((a,e)=>a|1<<pairIndex[e],0);
  for(let t=0;t<1<<Ts.length;t++){
    const A=Ts.filter((e,i)=>t>>i&1),T=A.reduce((a,e)=>a|1<<tripleIndex[e],0),v=localRules(P,Q,T,4);
    const F=[3,...A.map(e=>e<<2),...R.map(e=>e<<2|1),...B.map(e=>e<<2|2)].sort((a,b)=>pop(a)-pop(b)||a-b);
    const z=S.get(F,6,true);cnt.all++;cnt.failBy[v]++;if(!v)cnt.passesRules++;
    if(z.a){cnt.passes2++;if(v)throw Error(JSON.stringify({F,v}));}
    else if(!v)cnt.passRulesButFail2++;
  }
 }
 return cnt;
}

function n8OnePairRank3Fast(list){
 const baseN=6,AList=list[6].filter(E=>E.every(e=>pop(e)===3)),UList=list[6].filter(E=>E.every(e=>2<=pop(e)&&pop(e)<=3));
 const lowSet=new Set(list[6].map(E=>E.join(","))),G=new Map();
 const cnt={base:AList.length,candidateU:UList.length,comparedAU:0,compatibleAU:0,validOneSelector:0,combinedOrdered:0,passesMinors:0,passes2:0,witnesses:[],counts:{integral2:0,integral3:0,fractionalPass:0,certifiedDual:0}};
 const trueCache=new Set(),falseCache=new Set();
 function three7(E){
  const k=E.join(",");if(trueCache.has(k))return true;if(falseCache.has(k))return false;
  let ok=true;outer:for(let u=0;u<7;u++)for(const c of [false,true])if(!lowSet.has(minor(E,u,c).join(","))){ok=false;break outer;}
  if(ok)ok=supports(E,7,3); // if all proper minors 3-ideal, this is sufficient.
  if(ok)trueCache.add(k);else if(falseCache.size<2000000)falseCache.add(k);
  return ok;
 }
 const M=UList.map(E=>{
  let pairs=0, triples=0;
  for(const e of E)if(pop(e)===2)pairs|=1<<pairIndex[e];
  else triples|=1<<tripleIndex[e];
  const remaining=localPre.reduce((a,{i,b})=>a|((pairs&b)?1<<i:0),0),mono=localPre.reduce((a,{i,b})=>a|(pop(pairs&b)>=2?1<<i:0),0);
  return {E,pairs,triples,remaining,mono};
 });
 for(const A of AList){
  const bits=A.reduce((acc,e)=>acc|(1<<tripleIndex[e]),0), group=[];
  for(const u of M){
    cnt.comparedAU++;
    // Exactly the projected triples not dominated by a new pair must be retained from A.
    if((bits&~u.remaining)!==u.triples||(bits&u.mono))continue;
    cnt.compatibleAU++;
    const D=[...A,...allPairs.filter((f,j)=>u.pairs>>j&1).map(f=>f|64)].sort((a,b)=>a-b);
    if(!three7(D))continue;cnt.validOneSelector++;
    group.push(u.pairs);
  }
  G.set(bits,{A,group});
 }
 cnt.localPruned=0;cnt.alternatingPruned=0;
 for(const [key,{A,group}] of G){for(const p of group)for(const q of group){
  cnt.combinedOrdered++;if(localRules(p,q,key)){cnt.localPruned++;continue;}
  if(localPaths.some(([e,f])=>((p&e)===e&&(q&f))||((q&e)===e&&(p&f)))){cnt.alternatingPruned++;continue;}
  const P=allPairs.filter((f,j)=>p>>j&1),Q=allPairs.filter((f,j)=>q>>j&1);
  // Tested all-low witness requires a nonempty A or a low-attached triple.
  if(!A.length&&!P.length)continue;
  const erase=[...A,...P,...Q].reduce((x,y)=>x|y,0);if(erase!==63)continue; // isolated vertex cannot occur in a minimal obstruction.
  const E=[192,...A,...P.map(u=>u|64),...Q.map(u=>u|128)];
  let ok=true;outer:for(let v=0;v<6;v++)for(const c of [false,true])if(!three7(minor(E,v,c))){ok=false;break outer;}
  if(!ok)continue;cnt.passesMinors++;
  const C=getCovers(E,8);
  if(!certPack(C,Array(8).fill(1),2,cnt.counts))continue;cnt.passes2++;
  const y=[1,1,1,1,1,1,1,2];
  verifyComponents(E,y);
  if(!certPack(C,y,3,cnt.counts))cnt.witnesses.push({E,y,diagnostic:exactPack(C,y,3,true)});
 }
 }
 return {...cnt,cache:[trueCache.size,falseCache.size]};
}

const mode=process.argv[2], as=process.argv.slice(3).map(Number);
function send(x){console.log(JSON.stringify(x));}
if(mode==="literal" && Number.isInteger(as[0])&&as[0]>=3&&as[0]<=6)send(census(as[0],0));
else if(mode==="single" && Number.isInteger(as[0])&&as[0]>=3&&as[0]<=6)send(census(as[0],3));
else if(mode==="lift7"){const {list,counts}=through6();send({counts,result:liftSearch(list,7)});}
else if(mode==="split7"){const {list,counts}=through6();send({counts,result:variantSearch(list,7)});}
else if(mode==="local")send(localControls());
else if(mode==="single8fast"){const {list,counts}=through6();send({counts,result:n8OnePairRank3Fast(list)});}
else if(mode==="single8"){const {list,counts}=through6();send({counts,result:n8OnePairRank3(list)});}
else if(mode==="witness6")send(witness6());
else if(mode==="star")send(baseStarTests());
else if(mode==="closure"){const seeds=baseStarTests().filter((_,i)=>[1,2,3,5,9].includes(i));for(const s of seeds){const y=Array(s.m).fill(1);y[s.m-1]=2;send({seed:s.F,name:s.name,...closureTest(s.F,s.m,y,12000,3)});}}
else if(mode==="centred"){for(let n=0;n<=4;n++)send(pairCentredControls(n));}
else if(mode==="quotient"){for(let n=3;n<=6;n++)send(quotientControls(n));}
else throw Error("usage: node verify.js literal <3-6> | single <3-6> | lift7 | split7 | single8 | single8fast | local | witness6 | star | closure | centred | quotient");
