"use strict";
function verify(DATA){
 const ls=n=>Array.from({length:n},(_,k)=>k), test=(p,s)=>{if(!p)throw Error(s)};
 const pair=(a,b)=>a<b?a+":"+b:b+":"+a, mod=(a,m)=>(a%m+m)%m;
 const totals={modes:0,states:0,slides:0,literalPairs:0,outerTriples:0,angular:0,arc:0,radialRepresentatives:0,radialPatterns:0,reembedded:0,geometricPairs:0};
 function canon(S,d){
   const m=S.length;let best=null;
   for(let z=0;z<m;z++)for(const step of [-1,1]){
     let s="";
     for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)s+=d*step*S[mod(z+i*step,m)][mod(z+j*step,m)]>0?"1":"0";
     if(best===null||s<best)best=s;
   }return best;
 }
 function radials(m){
   const table=new Map();let count=0;
   for(let left=1;left<m;left++){
     const a=ls(left-1).map(v=>v+1), b=ls(m-left).map(v=>v+left+m);
     function go(x,y,s){
       if(x===a.length&&y===b.length){
         const T=[0,...s,m,...s.map(v=>mod(v+m,2*m))], p=ls(m).map(i=>T.indexOf(i));
         const gaps=p.map((t,i)=>mod(p[(i+1)%m]-t,2*m));
         if(gaps.some(t=>t>=m))return;
         count++;
         const S=p.map(t=>p.map(u=>t===u?0:mod(u-t,2*m)<m?1:-1));
         table.set(canon(S,1),S);return
       }
       if(x<a.length)go(x+1,y,s.concat(a[x]));
       if(y<b.length)go(x,y+1,s.concat(b[y]));
     }
     go(0,0,[]);
   }
   return {table,count};
 }
 const embedding=(m,b,rep)=>{
   const rays=ls(m);let j=1,k=1+ls(m-1).filter(i=>b>>i&1).length;
   for(let i=1;i<m;i++)if(b>>(i-1)&1)rays[j++]=i;else rays[k++]=i+m;
   const p=rays.map(t=>{const a=(t+rep/7)*Math.PI/m;return [Math.round(50000*Math.cos(a)),Math.round(50000*Math.sin(a))]});
   if(!ls(m).every(i=>ls(m).every(j=>j===i||!((p[i][0]*p[j][1]-p[i][1]*p[j][0])===0))))throw Error("antipode");
   return p;
 };
 function geomCheck(D,rep){
   const {m,b,proof,sign}=D;
   // No anchor certificate: a regular hull plus extra interior points.
   const p=b===null?ls(m).map(i=>{const a=(i+rep/7)*2*Math.PI/m;return [Math.round(50000*Math.cos(a)),Math.round(50000*Math.sin(a))]}):embedding(m,b,rep);
   if(b!==null)p.push([0,0]);
   function det(a,b,c){const [x,y]=p[a],[u,v]=p[b],[w,z]=p[c];return (u-x)*(z-y)-(v-y)*(w-x)}
   if(sign)for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)test(Math.sign(det(a,b,m))===sign[a][b],"coordinate radial");
   for(let k=0;k<3;k++){
     let good=false;
     for(let t=0;!good;t++){
       test(t<10000,"construction");
       const pt=[(391*t+1193*rep+6179*k)%12013-6013,(173*t+6217*rep+8657*k)%11987-6011];
       p.push(pt);const v=p.length-1;
       good=ls(v).every(a=>ls(a).every(b=>det(a,b,v)!==0));
       if(!good)p.pop();
     }
   }
   for(let a=0;a<p.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)test(det(a,b,c)!==0,"general position");
   for(let v=m;v<p.length;v++)for(let a=0;a<m;a++)test(det(a,(a+1)%m,v)>0,"hull");
   const ed=[];for(let a=0;a<p.length;a++)for(let b=a+1;b<p.length;b++)ed.push([a,b]);
   function dis([a,b],[c,d]){if(a===c||a===d||b===c||b===d)return false;return det(a,b,c)*det(a,b,d)>0||det(c,d,a)*det(c,d,b)>0}
   for(const st of proof){
     const hs=new Set(st.holes.map(([a,b])=>pair(a,b)));
     const occ=ed.filter(([a,b])=>!hs.has(pair(a,b)));
     for(let i=0;i<occ.length;i++)for(let j=0;j<i;j++)if(!dis(occ[i],occ[j])){
       totals.geometricPairs++;test(st.holes.some(f=>dis(occ[i],f)&&dis(occ[j],f)),"literal geometry");
     }
   }
   totals.reembedded++;
 }
 for(const C of DATA){
   const {m,k,b,sign,proof,mincover}=C, S=b===null?ls(m):ls(m+1), hull=ls(m);
   if(sign)test(sign.length===m&&sign.every(row=>row.length===m),"sign dimensions");
   function O(a,b,c){
    if(a===m)return sign[b][c];if(b===m)return sign[c][a];if(c===m)return sign[a][b];
    return mod(b-a,m)<mod(c-a,m)?1:-1;
   }
   const ed=[];for(let a of S)for(let b of S)if(a<b)ed.push([a,b]);
   function dis([a,b],[c,d]){if(new Set([a,b,c,d]).size<4)return false;return O(a,b,c)===O(a,b,d)||O(c,d,a)===O(c,d,b)}
   const key=hs=>hs.map(([a,b])=>pair(a,b)).sort().join("|"), states=new Map();
   let common=null;
   for(const st of proof){
    const hs=st.holes,H=new Set(hs.map(([a,b])=>pair(a,b)));test(hs.length===k&&H.size===k&&hs.every(([a,b])=>a<b&&S.includes(a)&&S.includes(b)),"holes");
    test(!states.has(key(hs)),"duplicate state");states.set(key(hs),st);
    const boundary=hs.filter(([a,b])=>b<m&&[1,m-1].includes(b-a));
    const out=ed.filter(([a,b])=>!H.has(pair(a,b)));
    for(let mask=0;mask<1<<m;mask++){
      const hit=hull.filter(x=>mask>>x&1);
      if(hit.length<mincover)test(!boundary.every(([a,b])=>hit.includes(a)||hit.includes(b)),"boundary cover too small");
    }
    for(let x=0;x<out.length;x++)for(let y=0;y<x;y++)if(!dis(out[x],out[y])){
      test(hs.some(f=>dis(f,out[x])&&dis(f,out[y])),"support-pair obstruction");totals.literalPairs++;
    }
    if(mincover===3)for(const e of out.filter(([a,b])=>b<m))for(const c of hull.filter(x=>!e.includes(x))){
      if(boundary.some(f=>f.every(v=>!e.includes(v)&&v!==c)))continue;
      totals.outerTriples++;
      const possible=hs.filter(f=>!f.includes(c)&&dis(f,e));
      // Independent angular test: label all angular cells at hull point c.
      // A ray entering the interior is strictly in this order, and cannot
      // aim exactly at a support point when the endpoint is not in support.
      const order=S.filter(x=>x!==c).sort((x,y)=>O(c,x,y)>0?-1:1);
      const between=([a,b],i)=>{const z=order.indexOf(a),w=order.indexOf(b);return Math.min(z,w)<=i&&i<Math.max(z,w)};
      const rayFits=ls(order.length-1).some(i=>between(e,i)&&possible.every(f=>between(f,i)));
      if(!rayFits){totals.angular++;continue}
      const cuts=[e,...possible.filter(f=>f[1]<m)];
      function open(f){return hull.filter(x=>!f.includes(x)&&O(f[0],f[1],x)!==O(f[0],f[1],c))}
      let arc=false;
      for(const f of cuts){
       const a=open(f);
       for(const g of cuts)if(a.every(x=>!g.includes(x)&&!open(g).includes(x)))arc=true;
      }
      test(arc,"outside endpoint may obstruct");totals.arc++;
    }
    common=common===null?new Set(H):new Set([...common].filter(x=>H.has(x)));totals.states++;
   }
   test(common.size===0,"persistent hole");
   const root=proof.filter(x=>x.parent===null);test(root.length===1,"root count");
   for(const st of proof)if(st.parent!==null){
     const h=key(st.holes),p=key(st.parent), P=new Set(p.split("|")),H=new Set(h.split("|"));
     test(states.has(p),"unlisted parent");
     const removed=[...P].filter(x=>!H.has(x)), inserted=[...H].filter(x=>!P.has(x));
     test(removed.length===1&&inserted.length===1,"move differs in more than one vertex");
     test(dis(removed[0].split(":").map(Number),inserted[0].split(":").map(Number)),"illegal move");
     let z=st;for(let i=0;z.parent!==null;i++){test(i<proof.length,"cycle");z=states.get(key(z.parent))}
     totals.slides++;
   }
   for(let rep=0;rep<3;rep++)geomCheck(C,rep);
   totals.modes++;
 }
 const r=radials(8), cover=new Set(DATA.filter(x=>x.m===8).map(x=>canon(x.sign,1)));
 test(r.table.size===11&&cover.size===11,"radial quotient size");
 for(const t of r.table.keys())test(cover.has(t),"uncovered radial pattern");
 totals.radialRepresentatives=r.table.size;totals.radialPatterns=r.count;
 return totals
}

if(require.main===module) console.log(JSON.stringify(verify(require("./certificates.json")),null,2));
module.exports=verify;
