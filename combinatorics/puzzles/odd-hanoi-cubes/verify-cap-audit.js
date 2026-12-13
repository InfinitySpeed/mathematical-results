"use strict";
const A=require("./advanced.js"),B=require("./independent-caps.js");
function literalFor(R){
 let total=0;
 for(const z of R.profiles){let s=0;const floor=z.parts.map(k=>{const a=[s,0,k];s+=k;return a;});total+=B.literalCap(R.w,R.h,R.limit,[...floor,...z.cap]);}
 return total;
}
const key=P=>P.map(x=>x.join(",")).sort().join("|");
let runs=0,pos=0,literal=0;
for(let w=4;w<=16;w++)for(let h=3;h<=16;h++)for(let k of [...new Set([h,h-1,Math.ceil(h*.70)])]){
 const X=A.rectangleProfiles(w,h,k,500000),Y=B.independentCaps(w,h,k,500000);
 if(X.unknown||Y.unknown||key(X.profiles.map(p=>p.parts))!==key(Y.yes))throw Error("Cross check "+[w,h,k]);
 runs++;pos+=X.profiles.length;literal+=literalFor(X);
}
const hard=[];
for(const d of require("./expected-advanced.json"))for(const {rect} of (d.caps||[])){
 const [W,H,k]=[rect.w,rect.h,rect.limit],R=B.independentCaps(W,H,k);
 hard.push({W,H,k,right:R,tiles:literalFor(rect)});
 if(!R.unknown&&key(R.yes)!==key(rect.profiles.map(p=>p.parts)))throw Error("Cap profiles differ "+[W,H,k]);
}
console.log(JSON.stringify({runs,pos,literal,hard}));
