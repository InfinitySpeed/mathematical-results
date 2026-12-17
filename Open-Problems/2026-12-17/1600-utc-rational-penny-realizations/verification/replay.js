// Node, no dependencies. Independent ordered walk and opposed-half-path counts.
// Distances use exact integers in the safe-number range, no floating point tolerance.
const ds=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2;
function vectors(d){
 const a=[];for(let x=-d;x<=d;x++)for(let y=-d;y<=d;y++)if(x*x+y*y===d*d)a.push([x,y]);return a;
}
function mask(P,d,closed){
 const n=P.length;if(new Set(P.map(String)).size!==n)return false;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let edge=j===i+1||(closed&&i===0&&j===n-1),q=ds(P[i],P[j]);
   if(edge?q!==d*d:q<=d*d)return false;
 }return true;
}
function balance(P){
 const m=new Map();for(let i=0;i<P.length;i++){
  const p=P[i],q=P[(i+1)%P.length];let x=q[0]-p[0],y=q[1]-p[1];
  m.set(String([x,y]),(m.get(String([x,y]))||0)+1);
  m.set(String([-x,-y]),(m.get(String([-x,-y]))||0)-1);
 }return [...m.values()].every(x=>x===0);
}
function dfs(d,n){
 const a=vectors(d);let tot=0,bad=0;
 function rec(P){
  const m=P.length,p=P[m-1];for(let [x,y] of a){
   const q=[p[0]+x,p[1]+y];if(m===n-1&&ds(P[0],q)!==d*d)continue;
   if(P.slice(m===n-1?1:0,-1).some(r=>ds(r,q)<=d*d))continue;
   const C=[...P,q];if(m<n-1)rec(C);else{tot++;bad+=!balance(C);}
  }
 }
 rec([[0,0]]);return [tot,bad];
}
function meet(d,n){
 const a=vectors(d),m=new Map();let total=0,bad=0;
 function rec(P){
   if(P.length===n/2+1){const k=String(P.at(-1));if(!m.has(k))m.set(k,[]);m.get(k).push(P);return;}
   const q=P.at(-1);for(let p of a){const r=[q[0]+p[0],q[1]+p[1]];if(mask([...P,r],d,false))rec([...P,r]);}
 }
 rec([[0,0]]);
 for(let U of m.values())for(let X of U)for(let Y of U){
   const P=[...X,...Y.slice(1,-1).reverse()];if(!mask(P,d,true))continue;
   total++;const E=P.map((p,i)=>{const q=P[(i+1)%n];return [q[0]-p[0],q[1]-p[1]];});
   bad+=E.some(([x,y])=>E.filter(p=>p[0]===x&&p[1]===y).length!==E.filter(p=>p[0]===-x&&p[1]===-y).length);
 }
 return [total,bad];
}
const fixtures=[
 [5,8,[[0,0],[-5,0],[-10,0],[-14,-3],[-11,-7],[-8,-11],[-4,-8],[0,-5]]],
 [65,6,[[0,0],[-65,0],[-128,16],[-128,-49],[-76,-88],[-16,-63]]],
 [85,6,[[0,0],[-85,0],[-162,36],[-162,-49],[-111,-117],[-36,-77]]]
];
for(const [d,n,P] of fixtures){
 if(!mask(P,d,true)||balance(P))throw Error('fixture');
 console.log('witness',d,n,Math.min(...P.flatMap((p,i)=>P.slice(i+2).map((q,j)=>i===0&&j===n-3?Infinity:ds(p,q)))));
}
for(const [d,n] of [[1,6],[5,4],[5,6],[5,8],[13,6],[25,6],[65,6],[85,6]]){
 const A=dfs(d,n),B=meet(d,n);if(String(A)!==String(B))throw Error('counts');
 console.log(d,n,...A);
}
