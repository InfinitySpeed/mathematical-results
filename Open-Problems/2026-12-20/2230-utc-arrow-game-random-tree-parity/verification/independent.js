"use strict";
const result=(()=>{
function spiderValue(lengths){
 const memo=new Map();let calls=0;
 const run=(n,a,b)=> n===0?0: a===0&&b===0?n%2:a===0||b===0?n:a===b?n%2:(n>=2&&n%2===0?1:0);
 function value(s,L){
  if(!L.length)return 0;
  if(s===3)return L.reduce((a,[n,p])=>a^run(n,0,p),0);
  if(s&&L.length===1)return run(L[0][0],3-s,L[0][1]);
  L=L.slice().sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
  const key=s+"|"+L.join(";");if(memo.has(key))return memo.get(key);
  const reach=new Set();
  for(let i=0;i<L.length;i++){
   const L0=L.filter((_,k)=>k!==i),[n,b]=L[i];
   for(let j=1;j<=n;j++)for(let d=1;d<=2;d++){
    if(j===n&&b!==0&&b!==d)continue;
    reach.add(run(n-j,d,b)^(j>1?value(s,[...L0,[j-1,d]]):value(s|d,L0)));
   }
  }
  let g=0;while(reach.has(g))g++;calls++;memo.set(key,g);return g;
 }
 return [value(0,lengths.map(x=>[x,0])),calls];
}
function rootedOrbits(){
 const leaf="*";const menu=[leaf,[leaf],[[leaf]],[leaf,leaf]];
 const samples=[];
 for(const a of menu)for(const b of menu)for(const c of menu){
   const t=[a,b,c];
   let k=0;
   function find(x){if(x===leaf)k++;else x.forEach(find);}
   find(t);if(k>10)continue;
   const classes=new Map();
   for(let i=0;i<2**k;i++){
    let j=0;
    function map(x){if(x===leaf)return (i>>j++&1)?"a":"b";return "("+x.map(map).sort().join("")+")";}
    let sign=1;for(let v=i;v;v&=v-1)sign=-sign;
    const c=map(t);if(classes.has(c)&&classes.get(c)!==sign)throw Error("bad parity");classes.set(c,sign);
   }
   const actual=[...classes.values()].reduce((a,b)=>a+b,0);
   // Three disjoint, possibly equal branch shapes. Their individual colour
   // orbit classes can be derived directly, then combine via multiset types.
   function types(a){if(a===leaf||a.length===1&&a[0]===leaf||a.length===1)return [1,1];return [2,1];}
   let predicted=1;
   const group=new Map();for(const x of t){const q=JSON.stringify(x);if(!group.has(q))group.set(q,[x,0]);group.get(q)[1]++;}
   for(const [x,m] of group.values()){
    const [p,q]=types(x);let coeff=0;
    for(let i=0;i<=m;i++){
     function M(w,s){let z=1;for(let i=1;i<=s;i++)z=z*(w+i-1)/i;return z;}
     coeff+=(-1)**i*M(p,m-i)*M(q,i);
    }predicted*=coeff;
   }
   if(predicted!==actual||actual<0)throw Error("cycle index mismatch");
   samples.push([k,classes.size,actual]);
 }
 return {templates:samples.length,orbits:samples.reduce((a,b)=>a+b[1],0),nonzero:samples.filter(x=>x[2]>0).length};
}
return {spider:spiderValue([1,3,7]),orbits:rootedOrbits()};

})();
console.log(JSON.stringify(result,null,2));
