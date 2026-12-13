"use strict";
const {altBottom,allBottom}=require("./slice-solvers.js");
const {verifyArithmetic}=require("./arithmetic.js");
const firstFlatLayerPair=require("./flat-layer-pair.js");
const left=[],right=[];
for(let n=3;n<=61;n+=2){
 const L=allBottom(n),R=altBottom(n);
 if(L.stop||R.unknown||L.ans.some(p=>p.length>=3)||R.found.length)throw Error("Unclosed side "+n);
 const keys=new Set(L.ans.map(p=>p.join(",")));
 if(L.ans.some(p=>!keys.has(p.slice().reverse().join(","))))throw Error("Reflection mismatch "+n);
 left.push(L);right.push(R);
}
console.log(JSON.stringify({left,right,arithmetic:verifyArithmetic(),pair:firstFlatLayerPair()}));
