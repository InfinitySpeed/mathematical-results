'use strict';
const deg=(n,E)=>{const a=Array(n).fill(0);for(const [u,v] of E){a[u]++;a[v]++}return a};
function literal(n,E,B,X){const d=deg(n,E),b=deg(n,E.filter((_,i)=>B[i])).map((z,i)=>z+((X>>i)&1));return E.every(([u,v],i)=>B[i]?b[u]!==b[v]:d[u]+1-b[u]!==d[v]+1-b[v]);}
function sat(n,E,B){const D=deg(n,E),b=deg(n,E.filter((_,i)=>B[i]));const R=Array.from({length:2*n},(_,i)=>1<<i);
 E.forEach(([u,v],i)=>{for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(B[i]?b[u]+x===b[v]+y:D[u]-b[u]-x===D[v]-b[v]-y){R[2*u+x]|=1<<(2*v+1-y);R[2*v+y]|=1<<(2*u+1-x);}});
 for(let k=0;k<2*n;k++)for(let j=0;j<2*n;j++)if(R[j]>>k&1)R[j]|=R[k];
 return D.every((_,i)=>!(R[2*i]>>(2*i+1)&1)||!(R[2*i+1]>>(2*i)&1));
}
const counts={instances:0, oracleAssignments:0, fixedBlueFailures:0, matchingFailures:0, allRedFailures:0, assembled:0, uniformized:0, gapObstructions:0};
for(let n=2;n<=5;n++){let L=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L.push([i,j]);for(let a=0;a<1<<L.length;a++){let E=L.filter((_,i)=>a>>i&1),has=false,hm=false;for(let b=0;b<1<<E.length;b++){let B=E.map((_,i)=>b>>i&1),ok=false;for(let x=0;x<1<<n;x++){counts.oracleAssignments++;if(literal(n,E,B,x)){ok=true;break}}if(sat(n,E,B)!==ok)throw Error('oracle');counts.instances++;if(!ok)counts.fixedBlueFailures++;if(!b&&!ok)counts.allRedFailures++;has||=ok;hm||=ok&&deg(n,E.filter((_,i)=>B[i])).every(x=>x<=1);}if(!hm)counts.matchingFailures++;if(!has)throw Error('conjecture');}}
function check(E,B,X){const d=deg(X.length,E),b=deg(X.length,E.filter((_,i)=>B[i])).map((z,i)=>z+X[i]);return E.every(([u,v],i)=>B[i]?b[u]!==b[v]:d[u]-b[u]!==d[v]-b[v]);}
function appendTrees(E,B,X,T,seed){let n=X.length;
 const d=deg(n,E),b=deg(n,E.filter((_,i)=>B[i])).map((v,i)=>v+X[i]);
 for(let i=0;i<n;i++)for(let j=d[i];j<T[i];j++){
  const u=X.length,v=u+1,k=(i+j+seed)%3;
  E.push([i,u]);B.push(0);X.push((((T[i]+1-b[i])%2)+(k+1))%2);
  if(k){E.push([u,v]);B.push(0);X.push((T[i]+1-b[i])%2);}
  if(k===2){E.push([u,v+1]);B.push(0);X.push((T[i]+1-b[i])%2);}
 }
 if(!check(E,B,X))throw Error('attachment');
}
for(let a=3;a<=15;a++)for(let c=3;c<=15;c++)for(let gap=2;gap<=6;gap++)for(let s=0;s<7;s++){
 const E=[],X=[],B=[],T=[];let z=0;
 for(const m of [a,c]){for(let k=0;k<m;k++){E.push([z+k,z+(k+1)%m]); B.push(m%2&&k===0?1:0); X.push(m%2?(k===0?1:k===1?0:k%2):k%2);T.push(z?8+gap:8);}z+=m;}
 for(let i=0;i<a;i++)for(let j=a;j<a+c;j++)if((3*i+5*j+s)%7<2&&!(gap===2&&j===a&&c%2)){E.push([i,j]);B.push(0);}
 appendTrees(E,B,X,T,s); counts.assembled++;
}
for(let n=3;n<=5;n++){
 let L=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L.push([i,j]);for(let a=0;a<1<<L.length;a++){
  let E=L.filter((_,i)=>a>>i&1);let ok=false;
  for(let b=0;!ok&&b<1<<E.length;b++){const B=E.map((_,i)=>b>>i&1);for(let x=0;!ok&&x<1<<n;x++){
   const X=Array.from({length:n},(_,i)=>x>>i&1);const mark=deg(n,E.filter((_,i)=>B[i])).map((v,i)=>v+X[i]);if(E.every(([i,j])=>mark[i]!==mark[j])){appendTrees(E.slice(),B.slice(),X,Array(n).fill(n+2),a);counts.uniformized++;ok=true;}
  }}if(!ok)throw Error('uniformize');
 }
}
function permutations(p){return p.length?p.flatMap((x,i)=>permutations(p.filter((_,j)=>i!==j)).map(q=>[x,...q])):[[]];}
for(let g of [0,1,2])for(const x of permutations([0,1,2]))for(const y of permutations([0,1,2])){
 if(!x.some(b=>y.includes(b+g)))throw Error('triangle gap');counts.gapObstructions++;
}
console.log(JSON.stringify(counts));