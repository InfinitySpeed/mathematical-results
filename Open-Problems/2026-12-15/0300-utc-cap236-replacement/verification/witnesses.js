
const P=3**7,DIG=Array.from({length:P},(_,i)=>Array.from({length:7},(_,k)=>Math.floor(i/3**k)%3));
const get=a=>a.reduceRight((s,v)=>3*s+v,0);
function third(a,b){return get(DIG[a].map((x,i)=>(6-x-DIG[b][i])%3))}
const T=new Set(["123","124","135","146","156","236","245","256","345","346"]);
const seed=DIG.flatMap((v,i)=>{
 const l=v.slice(0,6),t=v[6],s=l.flatMap((x,j)=>x?[j+1]:[]), even=l.filter(x=>x===2).length%2===0;
 return (t===2?s.length===1:(s.length===6&&even)||(s.length===3&&T.has(s.join(""))===(t===0)))?[i]:[];
});
const idx=new Int16Array(P).fill(-1);seed.forEach((v,i)=>idx[v]=i);
const outside=DIG.flatMap((_,i)=>idx[i]<0?[i]:[]), edges=Array.from({length:P},()=>[]);
for(let i=0;i<236;i++)for(let j=0;j<i;j++){let v=third(seed[i],seed[j]);if(idx[v]>=0)throw Error("seed line");edges[v].push(i,j);}

const witnesses=[
 {r:22,D:[26,62,364,688,794,798,803,807,818,834,866,899,915,947,980,992,1032,1107,1188,1223,1235,1275],T:[1822,2146,783,735,731]},
 {r:26,D:[14,32,92,111,117,255,272,279,326,327,767,768,815,822,839,977,983,1002,1062,1080,1213,1375,1429,1447,1453,1457],T:[365,2186,2182,2176,2158,2104,1942]},
 {r:25,D:[26,62,182,267,364,634,688,776,780,803,807,818,834,866,899,915,947,980,992,1005,1032,1071,1152,1223,1235],T:[1822,2146,2092,747,735,731]}
];
const caps=[seed,...witnesses.map(({r,D,T})=>{
 if(D.length!==r||new Set(D).size!==r||D.some(x=>idx[x]<0)||new Set(T).size!==T.length||T.some(x=>idx[x]>=0))throw Error("bad edits");
 return seed.filter(x=>!D.includes(x)).concat(T);
})].map(S=>new Set(S));
const hist={};for(const x of outside){const d=edges[x].length/2;hist[d]=(hist[d]||0)+1;}
let lines=0;
for(let d=1;d<P;d++)if(DIG[d].find(x=>x)!==2){
 const q=DIG[d].findIndex(x=>x);let steps=DIG[d];
 for(let x=0;x<P;x++)if(DIG[x][q]===0){
   const y=get(DIG[x].map((v,i)=>(v+steps[i])%3)),z=get(DIG[x].map((v,i)=>(v+2*steps[i])%3));
   if(caps.some(S=>S.has(x)&&S.has(y)&&S.has(z)))throw Error("line");
   lines++;
 }
}
console.log({seedSize:seed.length,distinct:caps.map(S=>S.size),lines,hist});
