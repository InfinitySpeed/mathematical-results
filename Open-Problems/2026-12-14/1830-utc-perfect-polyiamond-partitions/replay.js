const gcd=(a,b)=>b?gcd(b,a%b):a;
const formula=new Map(),lattice=new Map(),keys=(m)=>[...m].sort();
for(let b=2;b<=10;b++)for(let a=1;a<b;a++)if(gcd(a,b)===1){
  const u=a*(2*b+a),v=6*b*b,g=gcd(u,v);
  for(let k=v/g;k<=100;k+=v/g){const j=k*u/v;formula.set([k,j,a,b].join(","),true);}
}
for(let n=2;n<=100;n++)for(let m=1;m<n;m++){
  let C=0;for(let i=0;i<m;i++) C+=2*n+2*i+1;
  for(let k=2;k<=100;k++)if((k*C)%(6*n*n)===0){
    const g=gcd(m,n);lattice.set([k,k*C/(6*n*n),m/g,n/g].join(","),true);
  }
}
const a=keys(formula),b=keys(lattice);
if(JSON.stringify(a)!==JSON.stringify(b))throw Error("unequal representations");
const klist=[...new Set(a.map(([z])=>Number(z.split(",")[0])))].sort((a,b)=>a-b);
if(klist[0]!==24)throw Error("minimum mismatch");
const fixed=[...lattice.keys()].filter(x=>x.startsWith("24,"));
console.log(JSON.stringify({scopedEqualities:a.length,pieceCounts:klist,first:fixed,mapsAgree:true},null,2));
