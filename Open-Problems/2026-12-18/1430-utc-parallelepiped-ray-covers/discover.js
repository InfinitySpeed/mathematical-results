"use strict";
const arr=n=>Array.from({length:n},(_,i)=>i);
function det(a){
 a=a.map(x=>x.slice());const n=a.length;let sign=1,prev=1;
 for(let i=0;i<n-1;i++){
   let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0;
   if(j!==i){[a[j],a[i]]=[a[i],a[j]];sign=-sign;}
   const p=a[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)a[r][c]=(a[r][c]*p-a[r][i]*a[i][c])/prev;
   for(let r=i+1;r<n;r++)a[r][i]=0;prev=p;
 }return sign*a.at(-1).at(-1)
}

const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const r=a%b;a=b;b=r;}return a;};
const normalize=z=>{const g=z.reduce(gcd,0);const out=z.map(x=>x/g);if(!out.every(Number.isSafeInteger))throw Error("unsafe");return out;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function model(p,a,box,rows=null){
 const d=a.length,V=p**d/(rows?rows.length:p);let R=arr(d).map(j=>arr(d).map(k=>j===k?p:0)).concat((rows?rows.slice(1):arr(p-1).map(i=>a.map(x=>x*(i+1)%p))));
 if(!box)R=R.filter((x,i)=>!R.some((y,j)=>i!==j&&y.every((v,k)=>v<=x[k])));
 if(box)R.push(...arr(1<<d).filter(m=>m&&(m&(m-1))).map(m=>arr(d).map(i=>(m>>i&1)*p)));
 const H=[], bases=[];
 function en(S,l){
   if(S.length===d){
      const A=S.map(i=>R[i]),q=det(A);if(Math.abs(q)!==V)return;
      const cuts=A.map((_,j)=>normalize(arr(d).map(i=>Math.sign(q)*det(A.map((x,k)=>k===j?arr(d).map(t=>+(i===t)):x)))));
      bases.push({S,cuts});
   }else for(let i=l;i<=R.length-d+S.length;i++)en(S.concat(i),i+1);
 }
 en([],0);return {p,d,a,box,R,bases,rows,order:rows?.length??p}
}

function rankH(H,d){
 const a=H.map(x=>x.slice());let r=0;
 for(let j=0;j<d&&r<a.length;j++){
    let k=r;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;[a[k],a[r]]=[a[r],a[k]];
    for(k=r+1;k<a.length;k++)if(a[k][j]){
      const x=a[r][j],y=a[k][j],z=a[k].map((v,i)=>x*v-y*a[r][i]),g=z.reduce(gcd,0);a[k]=g?z.map(t=>t/g):z;
    }r++;
 }return r
}
function splitE(P,h,side,d){
 const p=[],n=[],z=[];for(const x of P.R){const q=side*dot(x,h);if(q>0)p.push([x,q]);else if(q<0)n.push([x,-q]);else z.push(x);}
 if(!p.length)return null;if(!n.length)return P;
 const H=P.H.concat([h.map(x=>x*side)]),map=new Map();
 for(const x of p.concat(z.map(a=>[a,0])))map.set(x[0].join(),x[0]);
 const act=new Map(P.R.map(x=>[x,P.H.filter(k=>dot(x,k)===0)]));
 for(const [a,ap] of p)for(const [b,bp] of n){
   const rows=act.get(a).filter(k=>dot(b,k)===0);if(rows.length<d-2||rankH(rows,d)<d-2)continue;
   const x=normalize(a.map((v,i)=>v*bp+ap*b[i]));map.set(x.join(),x);
 }
 return {H,R:[...map.values()]};
}
function scoutE(M,cap=10000,style=0,chamber=false){
 let nodes=0,leaves=0,max=0,fail=null;
 const {d,R,bases}=M,H0=arr(d).map(i=>arr(d).map(j=>+(i===j)));
 function go(P,depth,prev){
   nodes++;max=Math.max(max,P.R.length);
   if(nodes>cap||depth>80||P.R.length>500){fail={reason:"cap",n:P.R.length,depth};return null}
   for(const B of bases)if(B.cuts.every(h=>P.R.every(r=>dot(r,h)>=0))){leaves++;return {S:B.S};}
   const cen=arr(d).map(i=>P.R.reduce((v,x)=>v+x[i],0));
   const good=[];
   for(let i=0;i<bases.length;i++){
      if(prev.has(i))continue;
      const B=bases[i];
      if(!B.cuts.every(h=>P.R.some(r=>dot(r,h)>0)))continue;
      const scores=P.R.map(r=>B.cuts.filter(h=>dot(r,h)>=0).length);
      let merit=16*scores.filter(x=>x===d).length+scores.reduce((x,y)=>x+y,0)+(B.cuts.every(h=>dot(h,cen)>=0)?6:0);
      good.push([merit,i]);
   }
   good.sort((a,b)=>b[0]-a[0]||(style?b[1]-a[1]:a[1]-b[1]));
   let chosen=-1,out=null;
   for(const [,i] of good){
     let part=P,pieces=[];
     for(const h of bases[i].cuts){const next=splitE(part,h,-1,d);if(next)pieces.push(next);part=splitE(part,h,1,d);if(!part)break;}
     if(!part)continue;chosen=i;out=pieces;break;
   }
   if(chosen<0){fail={reason:"no open basis intersection",ray:cen,depth};return null}
   const done=[],use=new Set(prev).add(chosen);
   for(const part of out){const x=go(part,depth+1,use);if(!x)return null;done.push(x);}
   return {S:bases[chosen].S,out:done};
 }
 let P={R:H0,H:H0};if(chamber!==false)for(let i=0;i<d;i++)if(i!==chamber)P=splitE(P,arr(d).map(j=>j===chamber?-1:j===i?1:0),1,d);
 const tree=go(P,0,new Set());return {chamber,order:M.order,rows:M.rows,p:M.p,a:M.a,box:M.box,uni:bases.length,nodes,leaves,max,fail,tree,rays:R};
}

function orbits(p){
 const q=new Map();
 for(let mask=1;mask<1<<(p-1);mask++){
   const a=arr(p-1).filter(j=>mask>>j&1).map(j=>j+1);
   if(a.reduce((g,x)=>gcd(g,x),p)!==1)continue;
   let k=a.join();
   for(let t=2;t<p;t++)if(gcd(t,p)===1){const v=a.map(x=>t*x%p).sort((a,b)=>a-b).join();if(v<k)k=v}
   q.set(k,k.split(",").map(Number));
 }return [...q.values()].sort((a,b)=>a.length-b.length||a.join().localeCompare(b.join()));
}

function noncyc(){
 const a=arr(8).map(i=>[i%4,i>>2]), mul=(u,v)=>[(u[0]*v)%4,(u[1]*v)%2], add=(x,y)=>[(x[0]+y[0])%4,(x[1]+y[1])%2];
 const autos=[];
 for(const u of a.filter(([r])=>r%2))for(const v of [[0,1],[2,1]])autos.push(a.map(([r,s])=>{const [x,y]=add(mul(u,r),mul(v,s));return x+4*y}));
 const map=new Map();
 for(let mask=1;mask<128;mask++){
   let S=arr(7).filter(i=>mask>>i&1).map(i=>i+1);
   const rows=S=>a.map(([x,y])=>S.map(i=>(a[i][0]*x+2*a[i][1]*y)%4));
   if(new Set(rows(S).map(x=>x.join())).size!==8)continue;
   const key=autos.map(M=>S.map(i=>M[i]).sort((a,b)=>a-b).join()).sort()[0];S=key.split(",").map(Number);
   map.set(key,{a:S,rows:rows(S)})
 }return [...map.values()].sort((a,b)=>a.a.length-b.a.length||a.a.join().localeCompare(b.a.join()));
}

if(require.main===module){
 const order=Number(process.argv[2]||7), a=(process.argv[3]||"1,2,3,4,5,6").split(",").map(Number);
 const non=process.argv[4]==="noncyclic"; const j=process.argv[5]===undefined?false:Number(process.argv[5]);
 const rows=non?noncyc().find(x=>x.a.join()===a.join()).rows:null;
 const p=non?4:order;const modelData=model(p,a,false,rows);
 console.log(JSON.stringify(scoutE(modelData,12000,0,j),null,2));
}
module.exports={model,scoutE,orbits,noncyc};
