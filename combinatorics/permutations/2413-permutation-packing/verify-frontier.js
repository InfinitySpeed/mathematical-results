"use strict";
function count(p){let s=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]<p[j])for(let k=j+1;k<p.length;k++)if(p[k]<p[i])for(let l=k+1;l<p.length;l++)if(p[i]<p[l]&&p[l]<p[j])s++;return s;}
const data=require("./expected-19.json");
const reps=data.census.rows.find(row=>row.n===19).max;
if(reps.length!==48)throw Error("Wrong order-19 input");
let best=0,witness=null,tries=0;
for(const s of reps){
 const p=s.split(",").map(Number);
 if(count(p)!==558)throw Error("Not an order-19 maximizer");
 for(let x=0;x<20;x++)for(let y=1;y<=20;y++){
  const q=p.map(z=>z+(z>=y));q.splice(x,0,y);const z=count(q);tries++;
  if(z>best){best=z;witness=q;}
 }
}
if(tries!==19200||best!==691)throw Error("Expected frontier differs");
console.log(JSON.stringify({tries,best,witness}));
