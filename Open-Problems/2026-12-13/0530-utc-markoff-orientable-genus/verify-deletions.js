"use strict";
const {graph}=require("./core.js");
const {exactGenus,independentDistribution}=require("./orientable.js");
const {exactRibbon,ribbonDsu,literalRibbon}=require("./ribbon.js");
const order=require("./orders.json").mod5,G=graph(5),n=G.A.length;
function ok(b){if(!b)throw Error("deletion assertion");}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const signs=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
const ix=new Map(G.A.map((a,i)=>[a.join(","),i]));
const group=perms.flatMap(P=>signs.map(S=>G.A.map(a=>ix.get(P.map((v,i)=>(5+S[i]*a[v])%5).join(",")))));
for(const g of group)for(let u=0;u<n;u++)for(const v of G.N[u])ok(G.N[g[u]].includes(g[v]));
function run(N,O){
 const rem=new Set([0]),q=[0];
 for(let i=0;i<q.length;i++)for(const y of N[q[i]])if(!rem.has(y)){rem.add(y);q.push(y);}
 ok(q.length===N.length);
 const m=exactGenus({N},O),f=independentDistribution({N},O.slice().reverse());
 const s=exactRibbon({N},O),r=ribbonDsu({N},O.slice().reverse()),t=literalRibbon({N},O,s.w);
 ok(!m.unknown&&!s.unknown&&!r.unknown&&m.faces===f.faces&&s.faces===r.faces&&s.faces===t.faces&&!t.orientable&&s.eulerGenus===4&&2*m.genus>4);
 return {orientable:m.genus,nonorientable:s.eulerGenus,maxOrientableFaces:m.faces,maxRibbonFaces:s.faces,orientableWitness:m.bits,ribbonWitness:s.w,maxSignedStates:r.rows.reduce((a,b)=>Math.max(a,b[2]),0)};
}
const V=[],E=[];let seen=new Set();
for(let x=0;x<n;x++)if(!seen.has(x)){
 const orbit=new Set(group.map(p=>p[x]));for(const a of orbit)seen.add(a);
 const gap=i=>i-(i>x),O=order.filter(i=>i!==x).map(gap),N=G.N.filter((_,i)=>i!==x).map(a=>a.filter(i=>i!==x).map(gap));
 V.push({x,mark:G.A[x],count:orbit.size,...run(N,O)});
}
seen=new Set();
const canon=(u,v)=>Math.min(u,v)*n+Math.max(u,v);
for(let u=0;u<n;u++)for(const v of G.N[u])if(u<v&&!seen.has(canon(u,v))){
 const orbit=new Set(group.map(p=>canon(p[u],p[v])));
 for(const e of orbit)seen.add(e);
 const N=G.N.map((a,i)=>a.filter(j=>!(i===u&&j===v)&&!(i===v&&j===u)));
 E.push({u,v,mark:[G.A[u],G.A[v]],count:orbit.size,...run(N,order)});
}
ok(V.length===3&&E.length===4);
const sum=(a,k)=>a.filter(x=>x.orientable===k).reduce((s,x)=>s+x.count,0);
ok(sum(V,3)===36&&sum(V,4)===4&&sum(E,3)===36&&sum(E,4)===24);
console.log(JSON.stringify({vertices:V,edges:E}));
