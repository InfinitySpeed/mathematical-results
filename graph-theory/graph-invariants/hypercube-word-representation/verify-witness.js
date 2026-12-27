const fs=require('fs'), W=JSON.parse(fs.readFileSync(process.argv[2]||'witness.json'));for(const [name,w] of Object.entries(W)){
const n=name==='Q4'?16:8,k=name==='Q4'?4:3;
for(let i=0;i<n;i++)if(w.filter(x=>x===i).length!==k)throw Error('multiplicity');
if(w.length!==n*k)throw Error('unexpected length');
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const v=w.filter(x=>x===i||x===j),d=i^j;if(v.every((x,t)=>t===0||x!==v[t-1])!==(!(d&(d-1))))throw Error('pair '+[i,j]);}
console.log(name,n*(n-1)/2);}
