// Run: node verification/cubic750.js
'use strict';
const result=(()=>{
const N=750,C=Array.from({length:N+1},(_,x)=>x*x*x);
const A=[],B=[],P=new Map();for(let x=1;x<=N;x++)for(let y=x;y<=N;y++){const p=C[x]+C[y];if(!P.has(p))P.set(p,[]);P.get(p).push([x,y]);}
for(let w=1;w<=N;w++)for(let z=1;z<=N;z++){
 const T=3*C[w]-C[z];for(const [x,y] of P.get(T)??[])if(y<=z&&x!==z)A.push([x,y,z,w]);
 let x=1,y=z;while(x<=y){const H=C[x]+C[y];if(H<T)x++;else if(H>T)y--;else{if(x!==z)B.push([x,y,z,w]);x++;y--;}}
}
const sig=R=>R.map(x=>x.join(",")).sort().join(";");
if(sig(A)!==sig(B))throw Error("solution census");
const es=A.map(r=>[...new Set(r)]).map(e=>[Math.max(...e),e]);
const fits=(E,k)=>{if(k<0)return false;if(!E.length)return true;if(!k)return false;const e=E.reduce((b,x)=>x.length<b.length?x:b);return e.some(v=>fits(E.filter(x=>!x.includes(v)),k-1));};
let changed=[],prev=-1,data=[];
for(let n=1;n<=N;n++){
 const E=es.filter(([m])=>m<=n).map(([m,e])=>e);
 if(n!==1&&!es.some(([m])=>m===n)){data.push([n,prev]);continue;}
 let groups=[];
 for(const e of E){const g=groups.filter(t=>t.some(f=>f.some(x=>e.includes(x))));groups=groups.filter(t=>!g.includes(t));groups.push(g.flat().concat([e]));}
 let v=0;
 for(const G of groups){
 const V=[...new Set(G.flat())], s=G.map(h=>h.reduce((a,x)=>a|1<<V.indexOf(x),0));let a=V.length;
 for(let m=0;m<2**V.length;m++)if(s.every(e=>m&e)){let b=m,k=0;while(b){b&=b-1;k++;}a=Math.min(a,k);}
 if(!fits(G,a)||fits(G,a-1))throw Error("hitting mismatch "+n+" "+a);
 v+=a;
 }
 if(v!==prev){changed.push([n,v,E.length]);prev=v;}
 data.push([n,v]);
}
return {same:A.length,changed,last:data.at(-1),minimum:Math.min(...es.map(r=>r[0])),solutions:A};
})();
console.log(JSON.stringify(result,null,2));
if(result.same!==33||result.last[0]!==750||result.last[1]!==18||result.minimum!==108)throw Error('changed results');
