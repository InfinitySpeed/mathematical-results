const main=()=>{

const H=["123","125","136","145","146","234","246","256","345","356"].map(t=>[...t].map(x=>+x-1)),K=new Set(H.map(x=>x.join("")));
const representative=[[0],[0,1],[0,1,2],[0,1,3],[0,1,2,3],[0,1,2,3,4]];
const calc=(q,M,layers=1,weights=null)=>{
 const k=M.length;let S=BigInt(6-k),Q=BigInt(q),B=6n*Q*S,front=weights??Array.from({length:6},(_,i)=>6n*(M.includes(i)?24n*S:Q-BigInt(k)*24n));
 if(front.reduce((s,v)=>s+v,0n)!==B)throw Error('weight sum');
 const parts=[];for(let i=0;i<6;i++)if(M.includes(i))for(let j=0;j<6;j++){if(front[i]%6n)throw Error('noninteger');parts.push([i,j,front[i]/6n]);}else parts.push([i,-1,front[i]]);
 const direct=(i,j,k)=>{let r=[parts[i],parts[j],parts[k]];let u=r.map(a=>a[0]);if(new Set(u).size===3)return K.has(u.sort().join(""));if(new Set(u).size!==1)return false;let v=r.map(a=>a[1]);return new Set(v).size===3&&K.has(v.sort().join(""));};
 const P=parts.length;let sum=0n,tr=0,quad=0;
 for(let a=0;a<P;a++)for(let b=a;b<P;b++)for(let c=b;c<P;c++){
  if(direct(a,b,c)){sum+=24n*parts[a][2]*parts[b][2]*parts[c][2];tr++;}
  for(let d=c;d<P;d++){if(+direct(a,b,c)+ +direct(a,b,d)+ +direct(a,c,d)+ +direct(b,c,d)>2)throw Error("forbidden");quad++;}
 }
 for(let a=0;a<P;a++)for(let b=a;b<P;b++){
  let C=a===b?parts[a][2]:4n*parts.reduce((s,_,i)=>s+(direct(a,b,i)?parts[i][2]:0n),0n);
  if(C*Q<4n*B)throw Error('codegree');
 }
 for(let [, , v] of parts)sum+=v**3n;
 let A=H.reduce((z,[a,b,c])=>z+864n*front[a]*front[b]*front[c],0n)+front.reduce((z,v,i)=>z+BigInt(M.includes(i)?41:36)*v**3n,0n);
 if(sum*36n!==A)throw Error('weighted recursion');
 return {A:String(A),D:String(144n*B**3n),verdict:A>41n*B**3n,quad,tr,leaf:P};
};
const rows=[];
for(let q=133;q<=144;q++)for(let j=0;j<6;j++){
 const M=representative[j];rows.push({q,design:j+1,refined:M, ...calc(q,M)});
}
const weights=[[[0],140,[152,145,145,145,145,108]],[[0,1],140,[150,150,122,122,148,148]]];
return {H,rows};

};
const alt=()=>{

const E=["123","125","136","145","146","234","246","256","345","356"].map(t=>[...t].map(x=>+x-1));
const out=[];
for(let n of [3,4,5])for(let k=1;k<=n;k++){
 let edge=E.filter(L=>L.every(i=>i<n)), wins=0, feasible=0,best=0;
 for(let q=133;q<=144;q++){
  const t=BigInt(n-k),Q=BigInt(q); if(t===0n&&q<24*n)continue;
  const A=t===0n?1n:24n*t,B=t===0n?0n:Q-24n*BigInt(k),D=t===0n?BigInt(n):Q*t;
  if((t>0&&B*Q<4n*D)||A*Q<24n*D)continue;
  for(let m=0;m<1<<n;m++){
   let K=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);if(K.length!==k)continue;
   const W=Array.from({length:n},(_,i)=>K.includes(i)?A:B);if(W.reduce((s,v)=>s+v,0n)!==D)throw Error('weight sum');
   if(W.some((a,i)=>W.some((b,j)=>i<j&&Q*edge.reduce((z,L)=>L.includes(i)&&L.includes(j)?z+W[L.find(p=>p!==i&&p!==j)]:z,0n)<D)))continue;
   let N=864n*edge.reduce((z,[a,b,c])=>z+W[a]*W[b]*W[c],0n)+W.reduce((z,v,i)=>z+BigInt(K.includes(i)?41:36)*v**3n,0n);
   wins+=+(N>41n*D**3n);feasible++;best=Math.max(best,Number(N)/Number(144n*D**3n));
  }
 }
 out.push([n,k,feasible,wins,best]);
}
return out;

};
const r=main(), a=alt();
const ex=r.rows.find(x=>x.q===143&&x.design===6);
if(r.rows.length!==72||r.rows.filter(r=>r.verdict).length!==52||r.rows.reduce((x,r)=>x+r.quad,0)!==1155072||BigInt(ex.A)*11696828n!==BigInt(ex.D)*3339527n||a.some(x=>x[3]))throw Error('replay');
console.log(JSON.stringify({ex,cases:r.rows.length,alt:a}));
