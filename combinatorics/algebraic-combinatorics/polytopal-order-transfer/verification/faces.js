const A=(x,s)=>{if(!x)throw Error(s||'check')};
function edgeDP(N,edges){
 const lo=N,hi=N+1,es=[...edges],last=Array(N+2).fill(-1);
 for(let i=0;i<es.length;i++)for(let v of es[i])last[v]=i;
 const memo=new Map;
 function rec(k,parts,rel){
  if(k===es.length){if(parts.length!==2)throw Error('forgotten state');return [1n];}
  const code=k+'|'+parts.map(x=>x.join(',')).join(';')+'|'+rel.map(x=>x.join('')).join('');
  if(memo.has(code))return memo.get(code);
  const a=parts.map(x=>x.slice()),r=rel.map(x=>x.slice()),[v,w]=es[k];
  function id(x){let i=a.findIndex(p=>p.includes(x));if(i>=0)return i;
   for(let p of r)p.push(0);r.push(Array(a.length+1).fill(0));a.push([x]);return a.length-1;}
  const i=id(v),j=id(w),out=[];
  for(let equal of [true,false]){
   let p=a.map(x=>x.slice()),d=r.map(x=>x.slice()),valid=true;
   if(equal&&i!==j){
    if(d[i][j]||d[j][i])valid=false;
    else {
     p[i]=p[i].concat(p[j]).sort((a,b)=>a-b);
     for(let q=0;q<d.length;q++){d[i][q]|=d[j][q];d[q][i]|=d[q][j];}
     p.splice(j,1);d.splice(j,1);for(let R of d)R.splice(j,1);
    }
   }else if(!equal){if(i===j||d[j][i])valid=false;else d[i][j]=1;}
   if(!valid)continue;
   for(let h=0;h<d.length;h++)for(let x=0;x<d.length;x++)if(d[x][h])for(let y=0;y<d.length;y++)d[x][y]|=d[h][y];
   if(d.some((q,i)=>q[i]))continue;
   let all=p.map(q=>q.filter(x=>x===lo||x===hi||last[x]>k));
   const rem=all.map((q,i)=>[q,i]).filter(([q])=>q.length).sort(([q],[r])=>q[0]-r[0]);
   const closed=all.length-rem.length;
   let f=rec(k+1,rem.map(x=>x[0]),rem.map(([,i])=>rem.map(([,j])=>d[i][j])));
   for(let h=0;h<f.length;h++)out[closed+h]=(out[closed+h]??0n)+(f[h]??0n);
  }
  memo.set(code,out);return out;
 }
 return rec(0,[[lo],[hi]],[[0,1],[0,0]]).map(x=>x??0n);
}
function literalF(N,E){
 let S=Array(N+1).fill(0n);
 for(let m=0;m<2**E.length;m++){
  let root=Array.from({length:N+2},(_,i)=>i),F=x=>x===root[x]?x:F(root[x]);
  E.forEach(([a,b],i)=>{if(m>>i&1)root[F(a)]=F(b)});
  if(F(N)===F(N+1))continue;
  const X=[...new Set(root.map((v,i)=>F(i)))],I=new Map(X.map((v,i)=>[v,i])),Q=X.map(()=>[]),G=X.map(()=>0);
  E.forEach(([a,b],i)=>{if(!(m>>i&1)){a=I.get(F(a));b=I.get(F(b));Q[a].push(b);G[b]++;}});Q[I.get(F(N))].push(I.get(F(N+1)));G[I.get(F(N+1))]++;
  let L=G.flatMap((v,i)=>v===0?[i]:[]);for(let j=0;j<L.length;j++)for(let v of Q[L[j]])if(--G[v]===0)L.push(v);
  if(L.length===X.length)S[L.length-2]++;
 }
 return S;
}
function hasse(P){
 const n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&P[i][j]&&!P.some((r,k)=>k!==i&&k!==j&&P[i][k]&&P[k][j]))E.push([i,j]);
 for(let i=0;i<n;i++){if(!P.some((r,j)=>i!==j&&r[i]))E.push([n,i]);if(!P[i].some((x,j)=>j!==i&&x))E.push([i,n+1]);}return E;
}
let seed=20262230;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
let count=0,total=0;
for(let j=0;j<320;j++){
 const n=2+rnd(5),P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j||i<j&&rnd(4)===0));
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(P[i][k])for(let j=0;j<n;j++)P[i][j]||=P[k][j];
 const E=hasse(P),L=literalF(n,E);total+=2**E.length;
 for(let ord of [E,E.slice().reverse()]){const F=edgeDP(n,ord);A(F.length===L.length&&F.every((x,j)=>x===L[j]),'face mismatch');count++;}
}
let cv={};
for(let n=2;n<=12;n++){
 let E=[];for(let i=0;i<n;i++){E.push([2*n,2*i],[2*i,2*i+1],[2*((i+1)%n),2*i+1],[2*i+1,2*n+1]);}
 // Both first crown vertices retained by the wrap edge; process cyclically.
 let F=edgeDP(2*n,E);
 if(n<=4){const L=literalF(2*n,E);A(F.every((x,i)=>x===L[i]));}
 A(F.at(-1)===1n&&F.at(-2)===BigInt(4*n));cv[n]=F.map(String);
}
console.log(JSON.stringify({count,total,crown12:cv[12],crown3:cv[3]}));
