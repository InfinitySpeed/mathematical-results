"use strict";
const {graph,cycleList,rotation}=require("./core.js");
const {exactGenus,independentDistribution,optimumOrbits}=require("./orientable.js");
const {exactRibbon,ribbonDsu,literalRibbon}=require("./ribbon.js");
const order=require("./orders.json");
function ok(b,m){if(!b)throw Error(m||"check");}
function sizes(G){return [G.N.length,G.N.reduce((s,r)=>s+r.length,0)/2];}
function shortCornerAudit(G){
 const n=G.N.length,Q=rotation(G),corners=G.N.flatMap((a,v)=>a.flatMap((b,i)=>a.slice(i+1).map(c=>[v,b,c])));
 function types(v,b,c){
   const a=G.A[v],z=a.indexOf(0);if(z<0)return [0,0];
   const two=a.findIndex(x=>x===2||x===3),p=G.N[v].indexOf(b),q=G.N[v].indexOf(c);
   if(p!==z&&q!==z)return [0,1];
   return [+(p===two||q===two),0];
 }
 const sum=corners.map(t=>types(...t)).reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]);
 const hist={},S=new Set();let sqv=0;
 for(const C of cycleList(G.N,8)){
  const [b,c]=C.map((v,i)=>types(v,C[(i+1)%C.length],C[(i+C.length-1)%C.length])).reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]);
  const key=[C.length,b,c].join(",");hist[key]=(hist[key]||0)+1;
  ok(3*b+5*c>=4*(9-C.length));
  if(C.length===4){for(const v of C){ok(!S.has(v),"square intersection");S.add(v);sqv++;}}
 }
 // Independent dart-word enumeration: each simple cycle has 2L marked orientations.
 const H={};for(let a=0;a<n;a++){let path=[a];
  function walk(x){for(const v of G.N[x]){
    if(v===a&&path.length>=3)H[path.length]=(H[path.length]||0)+1;
    else if(path.length<8&&!path.includes(v)){path.push(v);walk(v);path.pop();}
  }}
  walk(a);
 }
 const normalized={};for(const [k,v] of Object.entries(H))normalized[k]=v/(2*Number(k));
 ok(JSON.stringify(normalized)===JSON.stringify({4:6,6:6,7:24,8:12}));
 ok(JSON.stringify(Object.entries(hist).sort())===JSON.stringify(Object.entries({"4,0,4":6,"6,4,0":6,"7,1,1":24,"8,2,2":12}).sort()));
 ok(sum.join(",")==="24,24"&&sqv===24);
 const odd=[[0,1,2],[0,4,2],[3,4,2],[3,4,0],[2,4,0],[2,1,0],[2,1,2]].map(a=>G.A.findIndex(b=>b.join(",")===a.join(",")));
 ok(new Set(odd).size===7&&odd.every((u,i)=>G.N[u].includes(odd[(i+1)%7])));
 const bi=[];
 for(let x=0;x<3;x++)for(let y=x+1;y<3;y++){
  const seen=new Set(),lengths=[];
  for(let a=0;a<n;a++)if(!seen.has(a)){
   const q=[a];seen.add(a);
   for(let j=0;j<q.length;j++)for(let u of [G.N[q[j]][x],G.N[q[j]][y]])if(!seen.has(u)){seen.add(u);q.push(u);}
   lengths.push(q.length);
  }
  lengths.sort((a,b)=>a-b);ok(lengths.join(",")==="4,4,6,6,10,10");bi.push(lengths);
 }
 return {hist,normalized,corners:sum,sqv,odd,bi};
}
function literalOrientableBrute(G){
 const R=rotation(G),vars=G.N.map((a,i)=>[a,i]).filter(x=>x[0].length===3).map(x=>x[1]),s=new Uint8Array(G.N.length),h={};
 function go(i){if(i===vars.length){let c=R.lengths(s).c;h[c]=(h[c]||0)+1;return;}s[vars[i]]=0;go(i+1);s[vars[i]]=1;go(i+1);}
 go(0);return h;
}
function ribbonBrute(G){
 const n=G.N.length,o=Array.from({length:n},(_,i)=>i),e=sizes(G)[1];let face=0;
 for(let r=0;r<(1<<e);r++){
  let key="",k=0;for(let i=0;i<n;i++){let x=0,z=0;for(const j of G.N[i])if(j<i){x|=((r>>k)&1)<<z;k++;z++;}key+=x;}
  face=Math.max(face,literalRibbon(G,o,key).faces);
 }
 return face;
}
const G=graph(5),order5=order.mod5,sg=exactGenus(G,order5),P=independentDistribution(G,order5.slice().reverse()),rg=exactRibbon(G,order5),rd=ribbonDsu(G,order5.slice().reverse()),wit=literalRibbon(G,order5,rg.w),sym=optimumOrbits(G,order5);
ok(sizes(G).join(",")==="40,60"&&G.N.every(x=>x.length===3));
ok(sg.genus===4&&sg.faces===14&&P.faces===14&&P.total===String(1n<<40n)&&+P.distribution[14]===80576);
ok(rg.faces===18&&rg.eulerGenus===4&&rd.faces===18&&wit.faces===18&&!wit.orientable);
ok(sym.autos===24&&sym.rotations===80576&&Object.values(sym.hist).reduce((a,b)=>a+b,0)===3432&&Object.values(sym.histMirror).reduce((a,b)=>a+b,0)===1740);
const G7=graph(7),O7=order.mod7,C7=exactGenus(G7,O7),p7=literalOrientableBrute(G7);
ok(C7.genus===0&&C7.faces===Math.max(...Object.keys(p7).map(Number)));
const K4={N:Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>j).filter(j=>j!==i))};
const K33={N:Array.from({length:6},(_,i)=>i<3?[3,4,5]:[0,1,2])};
const controls=[K4,K33].map((x,i)=>{
 const o=x.N.map((_,i)=>i),v=exactGenus(x,o),r=exactRibbon(x,o),w=ribbonBrute(x);
 ok(v.genus===i&&r.eulerGenus===i&&r.faces===w);return {orientable:v.genus,euler:r.eulerGenus,faces:w};
});
const data={size:sizes(G),orientable:sg,distribution:P,nonorientable:rg,ribbonDsu:rd,ribbonWitness:wit,short:shortCornerAudit(G),sym,controls,mod7:{size:sizes(G7),genus:C7.genus,faces:C7.faces,brute:p7}};
console.log(JSON.stringify(data));
