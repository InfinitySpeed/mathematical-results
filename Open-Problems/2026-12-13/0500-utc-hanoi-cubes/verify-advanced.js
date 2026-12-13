
const {clippedValley,rectangleProfiles,floorMosaics,rowCounts}=require("./advanced.js");
function audit(){
 const rows=[];
 for(let n=63;n<=85;n+=2){
  const rich=clippedValley(n); if(rich.unknown)throw Error("Incomplete rich "+n);
  if(!rich.answer.length){rows.push({n,rich});continue;}
  const all=clippedValley(n,4000000,2);
  if(all.unknown)throw Error("Incomplete all "+n);
  const floor=floorMosaics(n,all.answer);
  if(floor.stopped)throw Error("Incomplete floor "+n);
  let caps=[];
  for(const F of floor.mosaics){
   let s=F[0][2],h=n-s;
   if(F.some(t=>t[2]!==s))throw Error("Nonuniform mosaic "+n);
   while(h){
    const rect=rectangleProfiles(n,h,s-1,4000000);if(rect.unknown)throw Error("Incomplete cap "+n+","+h);
    const P=rect.profiles.map(t=>t.parts),row=rowCounts(n,P);
    if(!row.solutions.length){caps.push({h,s,rect,row});break;}
    let keep=P.filter((p,i)=>row.solutions.some(v=>v[i]>0));
    const G=floorMosaics(n,keep);
    if(G.stopped)throw Error("Incomplete cap floor "+n);
    caps.push({h,s,rect,row,capFloor:G});
    if(!G.mosaics.length)break;
    if(G.mosaics.length!==1)throw Error("Multiple cap floors");
    const T=G.mosaics[0],z=T[0][2];if(T.some(t=>t[2]!==z))throw Error("Nonuniform cap floor");
    h-=z;s=z;if(!h)throw Error("Constructive cube found "+n);
   }
  }
  rows.push({n,rich,all,floor,caps});
 }
 return rows;
}
console.log(JSON.stringify(audit()));
