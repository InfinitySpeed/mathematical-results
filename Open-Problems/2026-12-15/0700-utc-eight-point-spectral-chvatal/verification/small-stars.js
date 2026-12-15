'use strict';
const assert=require("node:assert/strict");
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const bits=x=>{const a=[];for(;x;x&=x-1)a.push(31-Math.clz32(x&-x));return a};
const masks=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(x=>pc(x)===k);
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function anchors(q) {
  const ms=masks(q,2), db=new Map();
  for(const a of ms)for(const b of ms)if(a<=b)for(const c of ms)if(b<=c){
    const R=[a,b,c];
    const id=ps.map(p=>Array.from({length:q},(_,i)=>p.reduce((x,k,j)=>x|(((R[k]>>i)&1)<<j),0)).sort().join("")).sort()[0];
    if(!db.has(id))db.set(id,R);
  }
  return [...db.values()];
}
function feasible(edges,t, n, validate=true) {
  const memb=edges.map(bits), used=Array(n).fill(0), colors=Array(edges.length).fill(0);
  function go(p, top) {
    if(p===edges.length)return true;
    const allowed=(1<<Math.min(t,top+1))-1;
    let j=-1,best=Infinity,z=0;
    for(let i=0;i<edges.length;i++)if(!colors[i]){
      let u=allowed;for(const x of memb[i])u&=~used[x];
      if(!u)return false;
      const s=pc(u);
      if(s<best||(s===best&&memb[i].length>memb[j].length)){j=i;best=s;z=u;}
    }
    for(let a=z;a;a&=a-1) {
      const col=a&-a;
      for(const x of memb[j])used[x]|=col;
      colors[j]=col;
      if(go(p+1,Math.max(top,32-Math.clz32(col))))return true;
      colors[j]=0;for(const x of memb[j])used[x]^=col;
    }
    return false;
  }
  const ok=go(0,0);
  if(ok&&validate){
    // Independent literal pack readback and singleton extension.
    const lanes=Array(t).fill(0);
    for(let i=0;i<edges.length;i++){
      const c=31-Math.clz32(colors[i]);assert(c>=0&&c<t);assert(!(lanes[c]&edges[i]));lanes[c]|=edges[i];
    }
    for(let i=0;i<n;i++){
      const b=1<<i,j=lanes.findIndex(x=>!(x&b));assert(j>=0);lanes[j]|=b;
    }
  }
  return ok;
}
function shapeCatalog(q){
  const tris=masks(q,3), ds=masks(q,4).flatMap(D=>masks(q,2).filter(A=>(D&A)===A).map(A=>[D,bits(D^A).map(x=>A|1<<x)]));
  const O={none:[[]],triangle:tris.map(x=>[x]),diamond:ds.map(x=>x[1]), twoTriangles:[], triDiamond:[], twoDiamonds:[]};
  for(let i=0;i<tris.length;i++)for(let j=i+1;j<tris.length;j++)if(!(tris[i]&tris[j]))O.twoTriangles.push([tris[i],tris[j]]);
  for(const a of tris)for(const d of ds)if(!(a&d[0]))O.triDiamond.push([a,...d[1]]);
  for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++)if(!(ds[i][0]&ds[j][0]))O.twoDiamonds.push([...ds[i][1],...ds[j][1]]);
  return O;
}
function run(q){
  const cats=shapeCatalog(q), ar=anchors(q), pairs=masks(q,2), counts={};
  for(const [type,shapes] of Object.entries(cats)){
    let trials=0,left=0,pass=0, alternatives=0;let first;
    for(const R of ar)for(const shape of shapes) {
      const fs=[7,...shape.map(x=>x<<3)], pp=[3,5,6];
      for(let j=0;j<3;j++)for(const u of bits(R[j]))pp.push(1<<j|1<<(u+3));
      const required=pairs.filter(e=>shape.some(x=>(x&e)===e));
      for(const e of required)pp.push(e<<3);
      const deg=Array.from({length:q},(_,i)=>pp.concat(fs).filter(x=>x&(1<<(3+i))).length);
      if(deg.some(x=>x>5))continue;
      const avail=pairs.filter(e=>!required.includes(e)), bv=avail.map(bits);
      const remaining=Array.from({length:avail.length+1},()=>Array(q).fill(0));
      for(let j=avail.length-1;j>=0;j--){remaining[j]=remaining[j+1].slice();for(const i of bv[j])remaining[j][i]++;}
      const ext=[], skipped=[];
      function enumMax(j){
        if(skipped.some(([u,v])=>deg[u]+remaining[j][u]<5&&deg[v]+remaining[j][v]<5))return;
        if(j===avail.length){
          trials++;
          const edges=[...fs,...pp,...ext.map(e=>e<<3)];
          if(feasible(edges,6,q+3)){pass++;return;}
          if(!first)first={R,shape,ext:ext.slice(),edges};
          left++;return;
        }
        const [u,v]=bv[j];
        skipped.push(bv[j]);enumMax(j+1);skipped.pop();
        if(deg[u]<5&&deg[v]<5){
          deg[u]++;deg[v]++;ext.push(avail[j]);enumMax(j+1);ext.pop();deg[u]--;deg[v]--;
        }
      }
      enumMax(0);
    }
    counts[type]={trials,pass,left,first};
  }
  return {q,anchors:ar.length, counts};
}
function paletteExtend(F, used, t) {
  function go(p) {
    if(p===F.length)return true;
    let j=p,z=0;
    for(let i=p;i<F.length;i++){let b=(1<<t)-1;for(let u=0;u<used.length;u++)if(F[i]&(1<<u))b&=~used[u];
      if(!b)return false;if(!z||pc(b)<pc(z)){j=i;z=b}}
    [F[j],F[p]]=[F[p],F[j]];
    const a=F[p];
    for(let x=z;x;x&=x-1) {
      const b=x&-x;
      for(let u=0;u<used.length;u++)if(a&(1<<u))used[u]^=b;
      const ok=go(p+1);
      for(let u=0;u<used.length;u++)if(a&(1<<u))used[u]^=b;
      if(ok){[F[j],F[p]]=[F[p],F[j]];return true}
    }
    [F[j],F[p]]=[F[p],F[j]];return false;
  }
  return go(0);
}

function localPalette() {
 const masks2=masks(6,0).concat(masks(6,1),masks(6,2)), bad={3:0,4:0,6:0};
 for(const a of masks2)for(const b of masks2)for(const c of masks2) {
   const sig=[a,b,c];
   const k=pc(a|b|c);
   const predicted=sig.every(x=>pc(x)===2)&&(
     (k===3&&new Set(sig).size===3)||(k===4&&new Set(sig).size===2)||k===6);
   const ok=paletteExtend([3,5,6,7],sig,6);
   assert.equal(ok,!predicted);
   if(!ok)bad[k]++;
 }
 assert.deepEqual(bad,{3:120,4:270,6:90});
 for(const a of masks2)for(const b of masks2) {
   assert(paletteExtend([3,5,6,7,9,10,11],[0,0,a,b],6));
   if(pc(a)<=1&&pc(b)<=1)assert(paletteExtend([3,5,6,7,9,10,11,12],[0,0,a,b],6));
 }
 return {triangleSignatures:10648, triangleBad:bad, diamondMasks:533};
}
function dualShapes(n){
  const out=[], psCache=new Map();
  function perms(k){
    if(psCache.has(k))return psCache.get(k);
    const a=[];
    function go(p,b){if(p.length===k){a.push(p.slice());return;}for(let i=0;i<k;i++)if(!(b>>i&1)){p.push(i);go(p,b|1<<i);p.pop();}}
    go([],0);psCache.set(k,a);return a;
  }
  for(let k=0;k<=Math.floor(2*n/3);k++){
    const pp=masks(k,2).map(bits), deg=Array(k).fill(0),mat=Array.from({length:k},()=>Array(k).fill(0)),P=perms(k);
    function go(j,e){
      if(j===pp.length){
        const used=3*k-e;if(used>n)return;
        const id=pp.map(([u,v])=>mat[u][v]).join("");
        for(const p of P)if(pp.map(([u,v])=>mat[p[u]][p[v]]).join("")<id)return;
        const F=Array(k).fill(0);let q=0;
        for(const [u,v] of pp)for(let z=0;z<mat[u][v];z++){F[u]|=1<<q;F[v]|=1<<q;q++;}
        for(let i=0;i<k;i++)for(let d=deg[i];d<3;d++)F[i]|=1<<q++;
        assert(used===q);out.push({F,q});return;
      }
      const [u,v]=pp[j];for(let z=0;z<=Math.min(2,3-deg[u],3-deg[v]);z++) {
        mat[u][v]=mat[v][u]=z;deg[u]+=z;deg[v]+=z;go(j+1,e+z);deg[u]-=z;deg[v]-=z;
      }
    }
    go(0,0);
  }
  return out;
}
function allTripleShapes(n){
  const out=dualShapes(n);
  for(let r=1;r<=Math.floor(n/4);r++)for(const d of dualShapes(n-4*r))for(let numFull=0;numFull<=r;numFull++){
    const F=d.F.map(x=>x<<(4*r));
    for(let i=0;i<r;i++){const faces=masks(4,3);if(i>=numFull)faces.pop();for(const f of faces)F.push(f<<(4*i));}
    out.push({F,q:d.q+4*r});
  }
  return out;
}
function run7(n, emit=()=>{}){
  const shapes=allTripleShapes(n), pairs=masks(n,2), count={};
  for(const [z,{F}] of shapes.entries()){
    if(!F.length)continue;
    const required=pairs.filter(e=>F.some(x=>(x&e)===e));
    const deg=Array.from({length:n},(_,i)=>required.concat(F).filter(x=>x>>i&1).length);
    if(deg.some(x=>x>6))continue;
    const pool=pairs.filter(e=>!required.includes(e)), bv=pool.map(bits);
    const remaining=Array.from({length:pool.length+1},()=>Array(n).fill(0));
    for(let j=pool.length-1;j>=0;j--){remaining[j]=remaining[j+1].slice();for(const i of bv[j])remaining[j][i]++;}
    const picked=[], skipped=[];
    let cases=0;
    function rec(j){
      if(skipped.some(([u,v])=>deg[u]+remaining[j][u]<6&&deg[v]+remaining[j][v]<6))return;
      if(j===pool.length){
        cases++;
        if(!feasible(F.concat(required,picked),7,n)) {
          emit({failure:{n,F,required,picked:picked.slice()}});throw Error("seven-pack extension failed");
        }
        return;
      }
      const [u,v]=bv[j];
      skipped.push(bv[j]);rec(j+1);skipped.pop();
      if(deg[u]<6&&deg[v]<6){picked.push(pool[j]);deg[u]++;deg[v]++;rec(j+1);deg[u]--;deg[v]--;picked.pop();}
    }
    rec(0);
    count[F.length]??={shapeCount:0,cases:0};count[F.length].shapeCount++;count[F.length].cases+=cases;
  }
  return {n,totalRawShapes:shapes.length,counts:count};
}
function shapeBFS(n,t,progress=()=>{}) {
 const tris=masks(n,3), contrib=Object.fromEntries(tris.map(z=>[z,bits(z)]));
 function normalize(F) {
  const links=Array.from({length:n},()=>[]), deg=Array(n).fill(0);
  for(const z of F){const p=contrib[z];for(const u of p){const w=p.filter(v=>v!==u);links[u].push(w);deg[u]++;}}
  let colors=deg;
  while(true){
    const sig=colors.map((c,i)=>c+":"+links[i].map(([x,y])=>[Math.min(colors[x],colors[y]),Math.max(colors[x],colors[y])].join(".")).sort().join("/"));
    const ordered=[...new Set(sig)].sort(), next=sig.map(x=>ordered.indexOf(x));
    if(new Set(colors).size===ordered.length){ colors=next;break; } colors=next;
  }
  const groups=[];for(let i=0;i<n;i++)if(deg[i]) (groups[colors[i]]??=[]).push(i);
  const opts=groups.filter(Boolean), map=Array(n), p=opts.map(g=>g.slice());
  let bestKey, best;
  function go(i,j,k){
    if(i===p.length){
      const f=F.map(u=>contrib[u].reduce((a,b)=>a|1<<map[b],0)).sort((a,b)=>a-b);
      const key=f.join(",");
      if(bestKey===undefined||key<bestKey){best=f;bestKey=key;}
      return;
    }
    const a=p[i];
    if(j===a.length){go(i+1,0,k);return;}
    for(let b=j;b<a.length;b++){
      [a[j],a[b]]=[a[b],a[j]];map[a[j]]=k;go(i,j+1,k+1);[a[j],a[b]]=[a[b],a[j]];
    }
  }
  go(0,0,0);return {bestKey,best};
 }
 let cur=[[]], out=[];
 while(cur.length) {
  out.push(...cur);
  const next=new Map();
  for(const F of cur){
   const H=new Set(F), d=Array(n).fill(0),N=Array(n).fill(0);
   for(const z of F)for(const u of contrib[z]){d[u]++;N[u]|=z^(1<<u);}
   for(const z of tris)if(!H.has(z)&&contrib[z].every(u=>d[u]+2+pc(N[u]|(z^(1<<u)))<=t)){
    const {bestKey,best}=normalize([...F,z]);
    if(!next.has(bestKey))next.set(bestKey,best);
   }
  }
  progress({n,t,k:cur[0].length,shapes:cur.length});cur=[...next.values()];
 }
 return out;
}
function runRank3(n,t, emit=()=>{}){
  const shapes=shapeBFS(n,t).map(F=>({F})), pairs=masks(n,2), count={};
  for(const [z,{F}] of shapes.entries()){
    if(!F.length)continue;
    const required=pairs.filter(e=>F.some(x=>(x&e)===e));
    const deg=Array.from({length:n},(_,i)=>required.concat(F).filter(x=>x>>i&1).length);
    if(deg.some(x=>x>t-1))continue;
    const pool=pairs.filter(e=>!required.includes(e)), bv=pool.map(bits);
    const remaining=Array.from({length:pool.length+1},()=>Array(n).fill(0));
    for(let j=pool.length-1;j>=0;j--){remaining[j]=remaining[j+1].slice();for(const i of bv[j])remaining[j][i]++;}
    const picked=[], skipped=[];
    let cases=0;
    function rec(j){
      if(skipped.some(([u,v])=>deg[u]+remaining[j][u]<t-1&&deg[v]+remaining[j][v]<t-1))return;
      if(j===pool.length){
        cases++;
        if(!feasible(F.concat(required,picked),t,n)) {
          emit({failure:{n,F,required,picked:picked.slice()}});throw Error("pack extension failed");
        }
        return;
      }
      const [u,v]=bv[j];
      skipped.push(bv[j]);rec(j+1);skipped.pop();
      if(deg[u]<t-1&&deg[v]<t-1){picked.push(pool[j]);deg[u]++;deg[v]++;rec(j+1);deg[u]--;deg[v]--;picked.pop();}
    }
    rec(0);
    count[F.length]??={shapeCount:0,cases:0};count[F.length].shapeCount++;count[F.length].cases+=cases;
  }
  return {n,t,totalRawShapes:shapes.length,counts:count};
}
function cubeCheck(n,t,k){
  const cubes=Array.from({length:k},(_,i)=>15<<(4*i)), F=[];
  for(const a of cubes) for(let u=a;u;u=(u-1)&a) if(pc(u)>=3)F.push(u);
  const deriv=(sm,F)=>sm.filter(x=>F.some(y=>(x&y)===x));
  const pairs=masks(n,2), tri=masks(n,3).filter(a=>!F.includes(a));
  let leaves=0,tripleFamilies=0;
  function tr(j) {
    if(j===tri.length) {
      tripleFamilies++;
      const need=deriv(pairs,F), deg=Array.from({length:n},(_,i)=>F.concat(need).filter(x=>x>>i&1).length);
      assert(deg.every(x=>x<t));
      const pool=pairs.filter(e=>!need.includes(e)), skipped=[], chosen=[], bo=pool.map(bits);
      const rem=Array.from({length:pool.length+1},()=>Array(n).fill(0));
      for(let j=pool.length-1;j>=0;j--){rem[j]=rem[j+1].slice();for(const i of bo[j])rem[j][i]++;}
      function go(j) {
        if(skipped.some(([u,v])=>deg[u]+rem[j][u]<t-1&&deg[v]+rem[j][v]<t-1))return;
        if(j===pool.length){
          leaves++;if(!feasible(F.concat(need,chosen),t,n))throw Error(JSON.stringify({F,need,chosen}));
          return;
        }
        const [u,v]=bo[j];skipped.push(bo[j]);go(j+1);skipped.pop();
        if(deg[u]<t-1&&deg[v]<t-1){deg[u]++;deg[v]++;chosen.push(pool[j]);go(j+1);chosen.pop();deg[u]--;deg[v]--;}
      }
      go(0);return;
    }
    tr(j+1);
    F.push(tri[j]);
    const pairsUsed=deriv(pairs,F), count=Array.from({length:n},(_,i)=>F.concat(pairsUsed).filter(x=>x>>i&1).length);
    if(count.every(x=>x<t))tr(j+1);
    F.pop();
  }
  tr(0);return {n,t,k,tripleFamilies,leaves};
}

const hist=F=>Array.from({length:10},(_,i)=>F.filter(x=>x.length===i).length);
function crossVerify() {
  for(const n of [6,7,8,9]){
    assert.deepEqual(hist(allTripleShapes(n).map(x=>x.F)),hist(shapeBFS(n,7)));
  }
}
function checkS6(q,want) {
  const d=run(q);
  const c=Object.values(d.counts);
  assert(c.every(x=>x.left===0&&x.trials===x.pass));
  assert.equal(c.reduce((a,b)=>a+b.pass,0),want);
  return d;
}
function total(d){return Object.values(d.counts).reduce((a,b)=>a+b.cases,0);}
module.exports={localPalette,checkS6,crossVerify,run7,runRank3,cubeCheck,total,shapeBFS};
function allDownsets(n) {
  const N=1<<n, out=[];
  function rec(A,x) {
    if(x===N){out.push(A.slice());return;}
    rec(A,x+1);
    let ok=true; for(let b=1;b<N;b<<=1)if((x&b)&&!A.includes(x^b)){ok=false;break;}
    if(ok){A.push(x);rec(A,x+1);A.pop();}
  }
  rec([0],1);return out;
}


function packThreshold(){
  const ds=allDownsets(5);assert.equal(ds.length,7580);
  for(const F of ds){
    const t=Math.max(...Array.from({length:5},(_,i)=>F.filter(x=>x>>i&1).length));
    if(t)assert(feasible(F.filter(x=>pc(x)>=2),t,5));
  }
  const trip=[11,13,19,22,28,37,38,42,49,56], Y=masks(6,1), P=masks(6,2);
  assert(P.every(x=>trip.filter(y=>(x&y)===x).length===2));
  assert(Y.every(x=>trip.filter(y=>(x&y)===x).length===5));
  assert(trip.every(x=>trip.every(y=>(x&y)!==0)));
  const witness=[[11,20,32],[13,48,2],[19,36,8],[22,33],[28,3],[37,10,16],[38,9],[42,17,4],[49,12],[56,6,1],[5,18,40],[24,34]],seen=new Set();
  for(const w of witness){let used=0;for(const x of w){assert(!(used&x));assert(!seen.has(x));seen.add(x);used|=x;}}
  assert.deepEqual([...seen].sort((a,b)=>a-b),Y.concat(P,trip).sort((a,b)=>a-b));
  const terms=[];
  function go(p, R){if(!R){terms.push(p);return;}const x=R&-R;for(const y of bits(R^x).map(z=>1<<z))go([...p,x|y],R^(x|y));}
  go([],63); assert.equal(terms.length,15);
  const W=Array(64).fill(0);
  for(const p of terms)for(const x of p)W[x]++;
  for(const x of trip)for(const p of P)if(!(x&p)){W[x]+=3;W[p]+=3;W[63^(x|p)]+=3;}
  for(const x of P.concat(trip))assert.equal(W[x],9);
  for(const x of Y)assert.equal(W[x],15);
  return {fiveLabelDownsets:ds.length,firstGroundSize:6,star:11,integral:witness.length,fractionalNumerator:35,fractionalDenominator:3};
}
module.exports.packThreshold=packThreshold;

function sixStarEleven(){
 let failure=[];
 const run=runRank3CountFailures(6,11,x=>failure.push(x.failure));
 assert.equal(total(run),498);
 assert.equal(failure.length,1);
 assert.deepEqual(failure[0].F,[11,13,19,22,28,37,38,42,49,56]);
 assert.equal(failure[0].required.length,15);
 assert.equal(failure[0].picked.length,0);
 return {tripleShapes:run.totalRawShapes,maximalFills:498,nonPackable:failure};
}
module.exports.sixStarEleven=sixStarEleven;
function runRank3CountFailures(n,t, emit=()=>{}){
  const shapes=shapeBFS(n,t).map(F=>({F})), pairs=masks(n,2), count={};
  for(const [z,{F}] of shapes.entries()){
    if(!F.length)continue;
    const required=pairs.filter(e=>F.some(x=>(x&e)===e));
    const deg=Array.from({length:n},(_,i)=>required.concat(F).filter(x=>x>>i&1).length);
    if(deg.some(x=>x>t-1))continue;
    const pool=pairs.filter(e=>!required.includes(e)), bv=pool.map(bits);
    const remaining=Array.from({length:pool.length+1},()=>Array(n).fill(0));
    for(let j=pool.length-1;j>=0;j--){remaining[j]=remaining[j+1].slice();for(const i of bv[j])remaining[j][i]++;}
    const picked=[], skipped=[];
    let cases=0;
    function rec(j){
      if(skipped.some(([u,v])=>deg[u]+remaining[j][u]<t-1&&deg[v]+remaining[j][v]<t-1))return;
      if(j===pool.length){
        cases++;
        if(!feasible(F.concat(required,picked),t,n)) {
          emit({failure:{n,F,required,picked:picked.slice()}});
        }
        return;
      }
      const [u,v]=bv[j];
      skipped.push(bv[j]);rec(j+1);skipped.pop();
      if(deg[u]<t-1&&deg[v]<t-1){picked.push(pool[j]);deg[u]++;deg[v]++;rec(j+1);deg[u]--;deg[v]--;picked.pop();}
    }
    rec(0);
    count[F.length]??={shapeCount:0,cases:0};count[F.length].shapeCount++;count[F.length].cases+=cases;
  }
  return {n,t,totalRawShapes:shapes.length,counts:count};
}
function stabilizer(R,q) {
  const canon=R.slice().sort((x,y)=>x-y).join(","), all=[];
  function go(p,used){
    if(p.length===q){const map=x=>bits(x).reduce((a,b)=>a|1<<p[b],0);if(R.map(map).sort((x,y)=>x-y).join(",")===canon)all.push(p);return;}
    for(let i=0;i<q;i++)if(!(used&(1<<i))){p.push(i);go(p,used|(1<<i));p.pop();}
  }
  go([],0);return all;
}
function orbits(shapes,P){
  const unseen=new Map(shapes.map(x=>[x.slice().sort((a,b)=>a-b).join(","),x])), out=[];
  for(const [k,s] of unseen){
    out.push(s);
    for(const p of P) {
      const t=s.map(x=>bits(x).reduce((a,b)=>a|1<<p[b],0)).sort((a,b)=>a-b).join(",");
      unseen.delete(t);
    }
  }
  return out;
}
function runOrbit(q, quotient=true, progress=()=>{}){
  const cats=shapeCatalog(q), ar=anchors(q), pairs=masks(q,2), counts={};
  const gs=ar.map(R=>quotient?stabilizer(R,q):null);
  for(const [type,shapes] of Object.entries(cats)){
    let trials=0,left=0,pass=0, alternatives=0;let first;
    for(let ri=0;ri<ar.length;ri++)for(const shape of (quotient?orbits(shapes,gs[ri]):shapes)) {
      const R=ar[ri];
      const fs=[7,...shape.map(x=>x<<3)], pp=[3,5,6];
      for(let j=0;j<3;j++)for(const u of bits(R[j]))pp.push(1<<j|1<<(u+3));
      const required=pairs.filter(e=>shape.some(x=>(x&e)===e));
      for(const e of required)pp.push(e<<3);
      const deg=Array.from({length:q},(_,i)=>pp.concat(fs).filter(x=>x&(1<<(3+i))).length);
      if(deg.some(x=>x>5))continue;
      const avail=pairs.filter(e=>!required.includes(e)), bv=avail.map(bits);
      const remaining=Array.from({length:avail.length+1},()=>Array(q).fill(0));
      for(let j=avail.length-1;j>=0;j--){remaining[j]=remaining[j+1].slice();for(const i of bv[j])remaining[j][i]++;}
      const ext=[], skipped=[];
      function enumMax(j){
        if(skipped.some(([u,v])=>deg[u]+remaining[j][u]<5&&deg[v]+remaining[j][v]<5))return;
        if(j===avail.length){
          trials++;
          const edges=[...fs,...pp,...ext.map(e=>e<<3)];
          if(feasible(edges,6,q+3)){pass++;return;}
          if(!first)first={R,shape,ext:ext.slice(),edges};
          left++;return;
        }
        const [u,v]=bv[j];
        skipped.push(bv[j]);enumMax(j+1);skipped.pop();
        if(deg[u]<5&&deg[v]<5){
          deg[u]++;deg[v]++;ext.push(avail[j]);enumMax(j+1);ext.pop();deg[u]--;deg[v]--;
        }
      }
      enumMax(0);
    }
    counts[type]={trials,pass,left,first};progress({q,type,trials,pass,left});
  }
  return {q,anchors:ar.length, counts};
}

function elevenStarSix() {
 const d=runOrbit(8,true);
 const c=Object.values(d.counts);
 assert(c.every(x=>x.left===0&&x.trials===x.pass));
 assert.equal(c.reduce((a,b)=>a+b.pass,0),3030766);
 return d;
}
function eightStarEleven() {
 const failures=[];
 const d=runRank3RecognizeDesign(8,11,x=>failures.push(x));
 assert.equal(total(d),148805);
 assert.equal(d.totalRawShapes,44680);
 assert.deepEqual(failures,[{recognized:true,F:[11,13,19,22,28,37,38,42,49,56],picked:[192]}]);
 return {d,failures};
}
function runRank3RecognizeDesign(n,t, emit=()=>{}){
  const shapes=shapeBFS(n,t).map(F=>({F})), pairs=masks(n,2), count={};
  for(const [z,{F}] of shapes.entries()){
    if(!F.length)continue;
    const required=pairs.filter(e=>F.some(x=>(x&e)===e));
    const deg=Array.from({length:n},(_,i)=>required.concat(F).filter(x=>x>>i&1).length);
    if(deg.some(x=>x>t-1))continue;
    const pool=pairs.filter(e=>!required.includes(e)), bv=pool.map(bits);
    const remaining=Array.from({length:pool.length+1},()=>Array(n).fill(0));
    for(let j=pool.length-1;j>=0;j--){remaining[j]=remaining[j+1].slice();for(const i of bv[j])remaining[j][i]++;}
    const picked=[], skipped=[];
    let cases=0;
    function rec(j){
      if(skipped.some(([u,v])=>deg[u]+remaining[j][u]<t-1&&deg[v]+remaining[j][v]<t-1))return;
      if(j===pool.length){
        cases++;
        // All other cases require a positive literal pack partition.
        if(F.join(",")==="11,13,19,22,28,37,38,42,49,56"&&picked.length===1&&picked[0]===192) {
          assert.deepEqual(required,masks(6,2));emit({recognized:true,F,picked:picked.slice()});return;
        }
        if(!feasible(F.concat(required,picked),t,n)) {
          emit({failure:{n,F,required,picked:picked.slice()}});throw Error("pack extension failed");
        }
        return;
      }
      const [u,v]=bv[j];
      skipped.push(bv[j]);rec(j+1);skipped.pop();
      if(deg[u]<t-1&&deg[v]<t-1){picked.push(pool[j]);deg[u]++;deg[v]++;rec(j+1);deg[u]--;deg[v]--;picked.pop();}
    }
    rec(0);
    count[F.length]??={shapeCount:0,cases:0};count[F.length].shapeCount++;count[F.length].cases+=cases;
  }
  return {n,t,totalRawShapes:shapes.length,counts:count};
}

module.exports.eightStarEleven=eightStarEleven;
module.exports.elevenStarSix=elevenStarSix;
if(require.main===module){
  const show=x=>console.log(JSON.stringify(x));
  show(localPalette());crossVerify();show(packThreshold());show(sixStarEleven());
  show(checkS6(5,263));show(checkS6(6,4173));show(checkS6(7,88218));
  const r7=run7(8);assert.equal(total(r7),13370);show(r7);
  for(const [t,count] of [[8,11482],[9,19088],[10,38440]]){
    const d=runRank3(8,t);assert.equal(total(d),count);show(d);
  }
  for(const [t,k,count] of [[8,1,16],[8,2,1],[9,1,3968],[9,2,24],[10,1,31998],[10,2,186],[11,1,475536],[11,2,2776]]){
    const r=cubeCheck(8,t,k);assert.equal(r.leaves,count);show(r);
  }
  show(eightStarEleven());
  if(process.argv.includes("--nine")){
    const r=run7(9);assert.equal(total(r),828788);show(r);
  }
  if(process.argv.includes("--eleven"))show(elevenStarSix());
}
