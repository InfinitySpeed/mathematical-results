"use strict";
function verify(data,{allowPartial=false}={}){const byChamber=new Map();
 const ar=n=>Array.from({length:n},(_,i)=>i),nz=a=>a.some(v=>v!==0n),abs=x=>x<0n?-x:x;
 function gcd(x,y){x=abs(x);y=abs(y);while(y){[x,y]=[y,x%y]}return x;}
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),check=(x,m)=>{if(!x)throw Error(m)};
 const E=n=>ar(n).map(i=>ar(n).map(j=>BigInt(i===j))), slim=x=>{const g=x.reduce(gcd,0n);return g?x.map(v=>v/g):x};
 function determinant(A){
   if(!A.length)return 1n;
   const k=A.length-1,C=A.at(-1),B=A.slice(0,-1);
   return C.reduce((z,x,i)=>z+(x?x*((k+i)%2?-1n:1n)*determinant(B.map(v=>v.filter((_,j)=>j!==i))):0n),0n);
 }
 function rank(A,n){
   let s=0;A=A.map(v=>v.slice());
   for(let j=n-1;j>=0&&s<A.length;j--){
    const t=A.findIndex((v,k)=>k>=s&&v[j]!==0n);if(t<0)continue;
    [A[s],A[t]]=[A[t],A[s]];
    for(let i=s+1;i<A.length;i++)if(A[i][j]){const x=A[i][j],y=A[s][j];A[i]=slim(A[i].map((c,k)=>c*y-x*A[s][k]));}
    s++;
   }
   return s;
 }
 let stats={cores:0,cones:0,states:0,splits:0,leaves:0,maxRays:0,members:0};
 const list=[];
 for(const obj of data){
   const {p,a,chamber=false,box=false,order=null,rows=null,generators,seq:encoded}=obj,d=a.length,scale=BigInt(p), index=BigInt(order??p), axes=E(d);
   const finite=rows?rows.map(r=>r.map(BigInt)):ar(p).map(k=>a.map(x=>BigInt(k*x%p)));
   check(new Set(finite.map(x=>x.join())).size===Number(index),"index");
   if(rows){
     const W=new Set(finite.map(x=>x.join()));
     for(const r of finite)for(const s of finite)check(W.has(r.map((v,i)=>(v+s[i])%scale).join()),"closure of quotient");
   }
   const seq=typeof encoded==="string"?[...encoded].map(x=>parseInt(x,36)):encoded;
   const ray=generators.map(v=>v.map(BigInt)), detWanted=scale**BigInt(d)/index;
   for(const v of ray){
    check(nz(v)&&v.every(x=>x>=0n&&x<=scale),"box");
    check(finite.some(r=>r.every((x,i)=>x===v[i]%scale)),"lattice member");
    if(!box)check(!finite.some(r=>nz(r)&&r.join()!==v.join()&&r.every((x,i)=>x<=v[i])),"decomposable by residue");
    if(!box)check(!axes.some(e=>{const z=e.map(x=>x*scale);return z.join()!==v.join()&&z.every((x,i)=>x<=v[i])}),"decomposable by axis");
    stats.members++;
   }
   const Bs=new Map();let i=0,t0=stats.states;
   function basis(I){
     const key=I.join();if(Bs.has(key))return Bs.get(key);
     check(new Set(I).size===d&&I.every(k=>k>=0&&k<ray.length),"basis indices");
     const A=I.map(k=>ray[k]), det=determinant(A);check(abs(det)===detWanted,"non-unimodular leaf");
     const X=A.map((_,j)=>slim(axes.map(e=>(det>0n?1n:-1n)*determinant(A.map((v,k)=>k===j?e:v)))));
     Bs.set(key,X);stats.cones++;return X;
   }
   function cut(P,h){
     stats.splits++;
     const value=new Map(P.R.map(v=>[v,dot(v,h)])), pos=P.R.filter(v=>value.get(v)>0n),neg=P.R.filter(v=>value.get(v)<0n);
     if(!pos.length)return null;if(!neg.length)return P;
     const M=new Map(P.R.filter(v=>value.get(v)>=0n).map(v=>[v.join(),v]));
     for(const u of pos)for(const v of neg){
       const shared=P.H.filter(x=>dot(x,u)===0n&&dot(x,v)===0n);
       if(rank(shared,d)!==d-2)continue;
       const z=slim(u.map((x,j)=>x*(-value.get(v))+v[j]*value.get(u)));
       M.set(z.join(),z)
     }
     const Q={R:[...M.values()],H:P.H.concat([h])};
     check(Q.R.every(x=>Q.H.every(c=>dot(c,x)>=0n)),"clipping");
     check(rank(Q.R,d)===d,"dimension lost");
     return Q;
   }
   function visit(P){
     stats.states++;stats.maxRays=Math.max(stats.maxRays,P.R.length);
     check(i+d<=seq.length,"truncated certificate");
     const cuts=basis(seq.slice(i,i+d));i+=d;
     let Q=P,k=0;
     for(const h of cuts){
        if(Q.R.every(v=>dot(v,h)>=0n))continue;
        const negative=cut(Q,h.map(x=>-x));Q=cut(Q,h);
        check(negative&&Q,"basis has no full-dimensional overlap");
        visit(negative);k++;
     }
     if(!k)stats.leaves++;
   }
   let P={R:axes,H:axes};
   if(chamber!==false){
     const c=chamber===true?0:chamber;
     check(Number.isInteger(c)&&c>=0&&c<d,"bad chamber");
     const key=JSON.stringify({p,a,rows});if(!byChamber.has(key))byChamber.set(key,{fixed:[],finite,d});
     byChamber.get(key).fixed.push(c);
     for(let j=0;j<d;j++)if(j!==c)P=cut(P,ar(d).map(i=>i===c?-1n:i===j?1n:0n));
   }
   visit(P);check(i===seq.length,"extra certificate entries");
   stats.cores++;list.push({p,a,states:stats.states-t0});
 }
 
 function orbital(D){
    const {fixed,finite,d}=D, targets=new Set(), group=new Set(finite.map(x=>x.join()));
    function go(S){
      if(S.length===d){
       if(finite.every(r=>group.has(S.map(k=>r[k]).join())))for(const c of fixed)targets.add(S[c]);
       return
      }
      for(let k=0;k<d;k++)if(!S.includes(k))go(S.concat(k));
    }
    go([]);return targets.size===d;
 }
 const openChambers=[...byChamber].filter(([,x])=>!orbital(x)).map(([x])=>x);
 if(!allowPartial)check(!openChambers.length,"chamber orbits not complete");
 return {...stats,openChambers,list};

}

function checkScope(data){
 const ar=n=>Array.from({length:n},(_,i)=>i),gcd=(x,y)=>y?gcd(y,x%y):x;
 const g8=ar(8).map(i=>[i%4,i>>2]), label=(r,s)=>r%4+4*(s%2);
 const maps=[];for(const u of g8.filter(([r])=>r%2===1))for(const v of [[0,1],[2,1]])maps.push(g8.map(([r,s])=>label(u[0]*r+v[0]*s,u[1]*r+v[1]*s)));
 const expected=new Set();
 for(const q of [5,6,7,8,4]){
   const isN=q===4;const m=isN?8:q;
   for(let mask=1;mask<1<<(m-1);mask++){
    const a=ar(m-1).filter(i=>mask>>i&1).map(i=>i+1);if(a.length<4)continue;
    if(isN){const rows=g8.map(([x,y])=>a.map(i=>(g8[i][0]*x+2*g8[i][1]*y)%4));if(new Set(rows.map(x=>x.join())).size!==8)continue;
     expected.add("noncyc:"+maps.map(M=>a.map(i=>M[i]).sort((a,b)=>a-b).join()).sort()[0]);
    }else if(a.reduce(gcd,q)===1)expected.add(q+":"+ar(q).filter(t=>gcd(t,q)===1).map(t=>a.map(i=>t*i%q).sort((a,b)=>a-b).join()).sort()[0]);
   }
 }
 const got=new Set();
 for(const r of data)if(r.p!==9){
   if(r.rows){const want=g8.map(([x,y])=>r.a.map(i=>(g8[i][0]*x+2*g8[i][1]*y)%4));if(JSON.stringify(r.rows)!==JSON.stringify(want))throw Error("wrong noncyclic group");
     got.add("noncyc:"+r.a.join());
   }else got.add(r.p+":"+r.a.join());
 }
 if(got.size!==expected.size||[...expected].some(x=>!got.has(x)))throw Error("incomplete scope "+JSON.stringify([...expected].filter(x=>!got.has(x))));
 return expected.size;
}

if(require.main===module){
 const fs=require("node:fs"),path=require("node:path");
 const data=fs.readdirSync(__dirname).filter(f=>/^certificates-.+\.json$/.test(f)).flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),"utf8")));
 const s=checkScope(data),v=verify(data); console.log(JSON.stringify({...v,requiredDistinctCores:s,list:v.list.length},null,2));
}
module.exports={verify,checkScope};
