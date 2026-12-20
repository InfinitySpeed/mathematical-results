function exact(n,m){
let rows=Array.from({length:3*n},()=>[]),N=3*n,all=(1n<<BigInt(N))-1n, count=0,nodes=0,omitted={};
let bits=rows.map((_,x)=>1n<<BigInt(x)),D=Array.from({length:m+1},(_,x)=>1n<<BigInt(x));
for(let d=1;d<=m;d++)for(let a=0;a+2*d<N;a++){
 let r=[bits[a]|bits[a+d]|bits[a+2*d],D[d]];
 for(let x=a;x<=a+2*d;x+=d)rows[x].push(r);
}
function visit(occ,ds){
 nodes++;if(occ===all){count++;let k=[];for(let i=1;i<=m;i++)if(!(ds&D[i]))k.push(i);let s=k.join(",");omitted[s]=(omitted[s]||0)+1;return;}
 let x=0;while(occ&bits[x])x++;
 for(let [b,e] of rows[x])if(!(b&occ)&&!(e&ds))visit(occ|b,ds|e);
}
visit(0n,0n);return {n,m,count,nodes,omitted};
}
import fs from 'node:fs';
const expected=JSON.parse(fs.readFileSync(new URL('./counts.json',import.meta.url)));
for(const r of expected){const actual=exact(r.n,r.m);
if(JSON.stringify(actual)!==JSON.stringify(r))throw Error(JSON.stringify(actual));}
console.log("Reproduced "+expected.length+" exact counts, "+expected.reduce((a,r)=>a+r.nodes,0)+" nodes.");
