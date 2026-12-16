
"use strict";
const bit = n => 1 << n;
const low = j => j & -j;
function alphabet(K) {
  const H = K + (4 << Math.floor(Math.log2(K+1)));
  const U = [{h:-2,m:1,d:0,phase:0}, {h:-1,m:0,d:1,phase:-1}];
  for(let h=0;h<H;h++){
    let m=0,d=0;
    for(let i=1;i<=Math.min(K,h+1);i++){
      const j=h-i+1;
      if(j%2===0)m|=bit(i);
      if(j===0 || j/low(j)%4===1 && low(j)<=i)d|=bit(i);
    }
    U.push({h,m,d,phase:(h+1)%2});
  }
  return U.filter((a,i)=>!U.some((b,j)=>i!==j && (a.m&b.m)===b.m &&
    (a.d&b.d)===b.d && (a.m!==b.m || a.d!==b.d || j<i)));
}
function compatible(K,a,b,l){
  for(let p=2;p-1<=K;p*=2){
    for(let i=0;i+l<=p-1;i++)
      if(a.m&bit(i) && b.m&bit(p-1-i-l))return false;
    if(p>=4)for(let i=0;i+l<=p-2;i++)
      if(a.d&bit(i) && b.d&bit(p-2-i-l))return false;
  }
  return true;
}
function phaseAudit(){
  const K=7,w=6,A=alphabet(K),m=A.length;
  const C=Array.from({length:w+1},(_,l)=>A.map(a=>A.map(b=>compatible(K,a,b,l))));
  const adj=[],vals=[[]],index=new Map([["",0]]);
  for(let u=0;u<vals.length;u++){
    const a=vals[u];adj[u]=[];
    for(let b=0;b<m;b++)if(a.every((x,j)=>C[a.length-j][x][b])){
      const t=a.concat(b).slice(-w),key=t.join(",");
      if(!index.has(key)){index.set(key,vals.length);vals.push(t);}
      adj[u].push(index.get(key));
    }
  }
  let alive=vals.map((_,i)=>i);
  for(;;){
    const keep=new Set(alive),have=new Set(alive.flatMap(x=>adj[x]));
    const next=alive.filter(x=>have.has(x)&&adj[x].some(y=>keep.has(y)));
    if(next.length===alive.length)break;
    alive=next;
  }
  let bad=0;
  for(let u of alive){
    const p=new Set(vals[u].flatMap((a,i)=>A[a].phase<0?[]:[(A[a].phase+i)%2]));
    if(p.size!==1)bad++;
  }
  if(bad)throw Error("phase audit failed");
  return {alphabet:m,states:vals.length,edges:adj.reduce((z,a)=>z+a.length,0),core:alive.length,bad};
}
function shortCycles(){
  const K=15,A=alphabet(K);
  const out=[];
  for(let n of [3,5,6,7]){
    const C=Array.from({length:n},(_,l)=>A.map(a=>A.map(b=>
      compatible(K,a,b,l)&&compatible(K,a,b,n-l))));
    let nodes=0;
    const go=(W)=>{nodes++;if(W.length===n)return true;
      return A.some((_,k)=>W.every((x,i)=>C[W.length-i][x][k])&&go(W.concat(k)));
    };
    if(go([]))throw Error("short-cycle survives "+n);
    out.push([n,A.length,nodes]);
  }
  return out;
}

function holeAudit(K=7,mode=0){
 const w=K-1,A=alphabet(K),m=A.length, C=Array.from({length:K},(_,l)=>A.map(a=>A.map(b=>compatible(K,a,b,l))));
 const vals=[],ids=new Map;
 function gen(a){if(a.length===w){ids.set(a.join(','),vals.length);vals.push(a);return;}for(let b=0;b<m;b++)if(a.every((i,j)=>C[a.length-j][i][b]))gen(a.concat(b));}
 gen([]);
 const out=vals.map(a=>Array.from({length:m},(_,b)=>b).filter(b=>a.every((i,j)=>C[w-j][i][b])).map(b=>ids.get(a.slice(1).concat(b).join(','))));
 const rev=vals.map(()=>[]);for(let i=0;i<vals.length;i++)for(let j of out[i])rev[j].push(i);
 let badInterior=0;let E=0,odd=0,even=0,checks=0,witness=null,phaseCoherent=0,phaseDif=0,markMid=0,minOdd=Infinity;
 const phases=vals.map(a=>new Set(a.flatMap((t,i)=>A[t].phase===-1?[]:[(A[t].phase+i)%2])));
 for(let u=0;u<vals.length;u++){
  let seen=new Int32Array(4*vals.length),q=[4*u+(phases[u].size===1?0:2)];seen[q[0]]=1;
  for(let i=0;i<q.length;i++){let b=q[i];for(let j of rev[b>>2]){let c=4*j+((b&1)^1)+((b&2)||(phases[j].size!==1)?2:0);if(!seen[c]){seen[c]=seen[b]+1;q.push(c);}}}
  const a=vals[u].slice(1).concat(-1), L=[];
  function append(){
   if(L.length===w){
    let v=ids.get(L.join(','));if(v===undefined)throw Error('unknown state');
    E++;
    if((seen[4*v]||seen[4*v+2])){odd++;let n=w+(seen[4*v]||seen[4*v+2]);if(n<minOdd){minOdd=n;witness={u:vals[u],v:L.slice(),n};}}
    if((seen[4*v+1]||seen[4*v+3])){
     even++;if(seen[4*v+3])badInterior++;
     if(phases[u].size===1&&phases[v].size===1){
      let X=[...phases[u]][0],Y=[...phases[v]][0];
      if(Y===(X^((w+1)&1)))phaseCoherent++;else phaseDif++;
     }else markMid++;
    }
    return;
   }
   for(let b=0;b<m;b++){
    if(L.some((t,k)=>!C[L.length-k][t][b]))continue;
    if(a.some((t,k)=>t>=0&&w+L.length-k<w+1&&!C[w+L.length-k][t][b]))continue;
    L.push(b);append();L.pop();
   }
  }
  append();
 }
 return {badInterior,K,m,states:vals.length,E,odd,even,witness,phaseCoherent,phaseDif,markMid,A};
}

function lift(W){
 let out=[];
 for(let h of W){out.push(h===-3?-3:h===-2?-1:h===-1?0:2*h+2);out.push(-2);}
 return out;
}
function exactSymbol(h){
 if(h===-3)return [[],[]];
 if(h===-2)return [[0],[]];
 if(h===-1)return [[],[0]];
 const m=[],d=[];
 for(let i=1;i<=h+1;i++){
  const j=h+1-i;
  if(j%2===0)m.push(i);
  if(!j || j/(j&-j)%4===1&&(j&-j)<=i)d.push(i);
 }
 return [m,d];
}
function witnessAudit(){
 let count=0,pairs=0;
 for(let h=0;h<=256;h++){
  let a=exactSymbol(2*h+2)[1],b=exactSymbol(h);
  for(let i=0;i<2;i++){
   let c=a.filter(v=>v%2===i).map(v=>(v-i)/2);
   if(c.join()!==b[i].join())throw Error('wrong inverse '+h);
  }
 }
 for(let W of [[-3,-2,-1],[-3,-1,-1,-2,0]])for(let k=0;k<=7;k++,W=lift(W)){
  const n=W.length,T=W.map(exactSymbol);count++;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   pairs++;
   for(let z=0;z<2;z++)for(let x of T[i][z])for(let y of T[j][z])for(let l of [j-i,n-j+i]){
    const p=x+y+l+z+1;
    if((p&(p-1))===0)throw Error('bad inverse witness '+JSON.stringify([n,i,j,z,x,y,l]));
   }
  }
 }
 return {checkedInverseProfiles:257,witnesses:count,pairs};
}

const r=holeAudit();const {A,...q}=r;
if (q.odd||q.badInterior||q.markMid||q.phaseDif||q.E!==2430637||q.even!==2296577)throw Error(JSON.stringify(q));
console.log(JSON.stringify({bridge:q,inverse:witnessAudit()}));
