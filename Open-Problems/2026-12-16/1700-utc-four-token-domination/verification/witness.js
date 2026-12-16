const chosen=[263,523,51,1572,596,344,771,1155,15,1043,1091,1320,163,99,408,609,389,1553,30,195,209,660,326,201,1157,1050,54,305,673,105,169,226,1094,1074,1345,46,785,705,1410,1546,1285,801,778,538,525];
function assert(x){if(!x)throw Error('assertion failed');}
const big=[2,3,4,5,6,7,8,9,10], S=new Set(chosen);
assert(S.size===45);
const make=(xs,r)=>r===0?[0]:xs.flatMap((x,i)=>make(xs.slice(i+1),r-1).map(z=>z|(1<<x)));
const levels=[make(big,4),make(big,3).flatMap(x=>[x|1,x|2]),make(big,2).map(x=>x|3)];
let seen=new Set(),probes=0;
for(let w of chosen){
 let B=Array.from({length:11},(_,i)=>i).filter(i=>w>>i&1);
 assert(B.length===4);seen.add(w);
 for(let i of B)for(let j=0;j<11;j++)if(!(w>>j&1)&&(i<2)!==(j<2)){seen.add(w^(1<<i)^(1<<j));probes++;}
}
let counts=levels.map(Z=>Z.filter(x=>seen.has(x)).length);
assert(counts.join()==='126,168,36');
console.log(JSON.stringify({counts,probes,total:seen.size}));
