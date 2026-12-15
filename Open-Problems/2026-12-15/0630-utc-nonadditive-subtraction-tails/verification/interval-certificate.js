
"use strict";
// Exact half-plane arrangement in k=delta-residue-adjusted/m and a=alpha/m.
// Affine forms are [constant, k coefficient, a coefficient]; points are [K,A,D].
const g=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const F=(c=0,k=0,a=0)=>[c,k,a],Z=F(),U=F(1),K=F(0,1),A=F(0,0,1);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const neg=a=>a.map(v=>-v);
const sub=(a,b)=>add(a,neg(b));
const value=(l,p)=>l[0]*p[2]+l[1]*p[0]+l[2]*p[1];
function point(x,y,d){
 if(d<0){x=-x;y=-y;d=-d;}
 const h=g(g(x,y),d);
 if(!h||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||!Number.isSafeInteger(d))throw Error("integer geometry overflow");
 return [x/h,y/h,d/h];
}
const eq=(a,b)=>a.every((v,i)=>v===b[i]);
function uniq(P){const out=[];for(const p of P)if(!out.some(q=>eq(p,q)))out.push(p);return out;}
function clip(P,l){
 if(!P.length)return P;
 const Q=[];
 for(let i=0;i<P.length;i++){
  const p=P[i],q=P[(i+1)%P.length],u=value(l,p),v=value(l,q);
  if(u>=0)Q.push(p);
  if(u*v<0){
   const eigen=point(u*q[0]-v*p[0],u*q[1]-v*p[1],u*q[2]-v*p[2]);
   if(value(l,eigen)!==0)throw Error("bad intersection");
   Q.push(eigen);
  }
 }
 return uniq(Q);
}
function avg(P){
 let [x,y,d]=[0,0,1];
 for(const [a,b,c] of P){const h=g(d,c);[x,y,d]=point(x*(c/h)+a*(d/h),y*(c/h)+b*(d/h),d*(c/h));}
 return point(x,y,d*P.length);
}
function line(l){
 let h=g(g(l[0],l[1]),l[2]);
 if(!h||(!l[1]&&!l[2]))return null;
 if(l.find(Boolean)<0)h=-h;
 return l.map(x=>x/h);
}
const box=[[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
const proper=(test,p)=>test.every(t=>value(t.l,p)>0||(!t.strict&&value(t.l,p)===0));
function splitAt(poly,ls){
 let cells=[poly];
 for(const v of ls){
  const next=[];
  for(const p of cells){
   let u=p.map(x=>value(v,x));
   if(u.some(x=>x>0)&&u.some(x=>x<0))next.push(clip(p,v),clip(p,neg(v)));else next.push(p);
  }
  cells=next;
 }
 const pts=new Map();
 function addp(p){pts.set(p.join(","),p);}
 for(const c of cells){
  for(let i=0;i<c.length;i++){
   addp(c[i]);
   addp(avg([c[i],c[(i+1)%c.length]]));
  }
  addp(avg(c));
 }
 return [cells.length,[...pts.values()]];
}

const RHO=K,TAU=A,TRI=[[0,0,1],[1,0,2],[0,1,1]];
const MUS=[{l:RHO,strict:true},{l:TAU,strict:false},{l:sub(sub(U,add(RHO,RHO)),TAU),strict:false}];
const scale=(v,n)=>v.map(x=>n*x);
const A0=add(RHO,TAU),H=sub(U,A0),J=sub(H,RHO);
function make(k){
 const r=[],s=[];
 for(let i=0;i<k+1;i++)r.push([0,U],[1,U]);
 r.push([2,sub(U,TAU)],[0,A0],[3,H]);
 for(let i=0;i<k-1;i++)s.push([1,A0],[2,H],[0,A0],[3,H]);
 s.push([1,A0],[2,H],[0,U],[1,U],[2,RHO]);
 for(let i=0;i<k;i++)s.push([0,U],[1,U]);
 s.push([2,H],[0,add(A0,RHO)],[3,J],[1,RHO]);
 return [r,s];
}
function verify(k){
 const [U0,V0]=make(k),raw=[...U0,...V0,...V0],ep=[Z],colors=[];
 for(const [color,l] of raw){ep.push(add(ep.at(-1),l));colors.push(color);}
 const P=ep[U0.length],Pp=ep[U0.length+V0.length];
 const moves=[Z,U,add(scale(U,2*k+1),RHO),sub(scale(U,2*k+2),TAU)];
 const top=add(Pp,moves[3]);
 if(ep.at(-1).some((_,i)=>!(add(ep.at(-1),Z)[i]===sub(add(Pp,Pp),P)[i])))throw Error('wrong template length');
 const all=moves.map(s=>ep.map(a=>add(a,s)));
 const endpoints=[...new Map([...all.flat(),top].map(x=>[x.join(","),x])).values()];
 const lines=new Map();
 for(let i=0;i<endpoints.length;i++)for(let j=i+1;j<endpoints.length;j++){
  const v=line(sub(endpoints[i],endpoints[j]));if(!v)continue;
  const z=v.join(',');if(lines.has(z))continue;
  const Y=TRI.map(p=>value(v,p));
  if(Math.min(...Y)<0&&Math.max(...Y)>0)lines.set(z,v);
 }
 const [cells,samples]=splitAt(TRI,[...lines.values()]);
 let np=0,checks=0;
 for(const p of samples)if(proper(MUS,p)){
  np++;
  const W=all.map(ar=>ar.map(l=>value(l,p))),lo=0,hi=value(top,p),C=value(moves[3],p);
  const cut=[...new Set([...W.flat().filter(x=>x>=lo&&x<=hi),hi])].sort((a,b)=>a-b);
  if(cut[0]!==lo||cut.at(-1)!==hi)throw Error('wrong domain');
  const js=[-1,-1,-1,-1];
  for(let i=0;i+1<cut.length;i++){
   const x=cut[i];
   for(let j=0;j<4;j++)while(W[j][js[j]+1]<=x)js[j]++;
   const v=colors[js[0]];let m=0,g=0;
   for(let j=1;j<=3;j++)if(js[j]>=0)m|=1<<colors[js[j]];
   while(m>>g&1)g++;
   if(v!==g)throw Error(JSON.stringify({k,p,x,colors:js.map(j=>colors[j]),m,v,g}));
   checks++;
  }
  if(colors[U0.length-1]!==3||colors[U0.length+V0.length-1]!==1||value(J,p)<0)throw Error('minimality marker');
 }
 return [k,lines.size,cells,np,checks];
}
const all=[];
for(let k=1;k<=15;k++)all.push(verify(k));
console.log(JSON.stringify({all,totals:all.reduce((t,v)=>t.map((s,i)=>s+v[i+1]),[0,0,0,0])}));
