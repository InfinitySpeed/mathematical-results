
const raw=[[".+++++++++++++-+","--+++++---+++-++","-+++--++++-++--+","++-+++++-+-++++-"],["-.-+-+-++--++-++","-+---++-++++-+++","+++-+-+--++-++-+","+-+--++++++-+-+-"],["-+.--++-+-+-+---","+-+--++++---++++","++++-+--+++-+-+-","-+---++--++-++-+"],["--+.--++++-+----","+---+-+-++-++-+-","+-++++++++++-+--","+--+-+--+---++--"],["-+++.---+++---++","+--+-+---+-+++-+","-+-++++-+---++--","+---+-+-++++-+--"],["---++.+-+----+-+","+++-++--+--+---+","--+++---++---+++","++++--+-+-++++++"],["-+--+-.+-+--+--+","++++--+----+-++-","++-++--++-++++++","+++-++--++---+++"],["--+-++-.++--+++-","--+-----+-++++--","+--+--+-+-+----+","++-----+--+--++-"],["------+-.+++++++","-+++-+-+++-++-+-","+-++++++----+-++","+-+----++-+---+-"],["-++--+---.-+-+-+","-+-++---+---++++","++++-+-----+-+-+","---+-+-+----+---"],["-+-+-+++-+.--++-","++-----+--+++-++","-+++--++--+--++-","+--+--+-+-++++--"],["--+-++++--+.--++","++-++++++-++++--","+--+--+--+-++++-","-+++--++--+++-++"],["---+++---+++.---","+-+++--+++++-+++","+++-+-+-+--+--+-","----+-++-+++----"],["-++++-+----++.+-","-++-+-++-+-+++-+","-+-++++--+++--++","-+--------+--+-+"],["+-++-++--+--+-.+","++++--+-+++-+--+","--+--++-+-++++++","--+++---+--+---+"],["--++---+--+-++-.","+++-++---++-+++-","++---+++++---+++","++-++--+---+-++-"]];
const M=[0,1,2,3].map(j=>raw.map(row=>[...row[j]].map(t=>t==='+'?1:t==='-'?-1:0)));
const [U,P,C,F]=M;
const tr=A=>A.map((row,i)=>row.map((_,j)=>A[j][i]));
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((t,v,k)=>t+v*B[k][j],0)));
const eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
const scale=(A,k)=>A.map(r=>r.map(x=>k*x));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const anti=(A,B)=>eq(mul(A,B),scale(mul(B,A),-1));
const com=(A,B)=>eq(mul(A,B),mul(B,A));
const eye=(n,k=1)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?k:0));
const square=(A,k)=>eq(mul(A,A),eye(A.length,k));
const gram=(A,k)=>eq(add(mul(A,tr(A)),mul(tr(A),A)),eye(A.length,k));
const kron=(A,B)=>A.flatMap(r=>B.map(s=>r.flatMap(x=>s.map(y=>x*y))));

function unsignedSolutions(conds,sym=false, cap=20){
 const p=257,n=16, map=Array.from({length:n},()=>Array(n)), pos=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  if(sym&&j<i)map[i][j]=map[j][i];else {map[i][j]=pos.length;pos.push([i,j]);}
 }
 const W=pos.length, mat=[], mod=x=>((x%p)+p)%p;
 const inv=Array(p).fill(0);inv[1]=1;for(let i=2;i<p;i++)inv[i]=p-Math.floor(p/i)*inv[p%i]%p;
 for(const [A,sign] of conds)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let row=new Int16Array(W);
  for(let t=0;t<n;t++){row[map[t][j]]+=A[i][t];row[map[i][t]]+=sign*A[t][j];}
  mat.push(row.map(mod));
 }
 const piv=[];
 for(let j=0;j<W;j++){
  let p0=piv.length;while(p0<mat.length&&!mat[p0][j])p0++;if(p0===mat.length)continue;
  let t=piv.length;[mat[t],mat[p0]]=[mat[p0],mat[t]];let x=inv[mat[t][j]];
  for(let z=j;z<W;z++)mat[t][z]=mod(mat[t][z]*x);piv.push(j);
  for(let i=0;i<mat.length;i++){if(i===t)continue;x=mat[i][j];if(x)for(let z=j;z<W;z++)mat[i][z]=mod(mat[i][z]-x*mat[t][z]);}
 }
 const free=pos.map((_,i)=>i).filter(i=>!piv.includes(i)), v=new Array(W), ans=[];
 if(free.length>cap)return{dim:free.length,ans,skipped:true};
 const coeff=piv.map((p,i)=>[p,free.map((j,t)=>[t,-mat[i][j]]).filter(x=>x[1])]).sort((a,b)=>a[1].length-b[1].length);
 let modular=0;
 for(let f=0;f<(1<<free.length);f++){
  let ok=true;for(const [p,row] of coeff){let z=0;for(const[t,x]of row)z+=(f>>t&1?1:-1)*x;z=mod(z);if(z!==1&&z!==256){ok=false;break;}v[p]=z===1?1:-1;}
  if(!ok)continue;modular++;free.forEach((j,t)=>v[j]=f>>t&1?1:-1);
  const A=map.map(r=>r.map(k=>v[k]));
  if(conds.every(([B,s])=>(s===1?anti:com)(A,B)))ans.push(A);
 }
 return{dim:free.length,ans,modular};
}
const tests=[
["extend source triple",[[U,1],[C,1],[F,1],[tr(F),1]],false],
["X",[[U,1],[C,1],[F,1],[tr(F),1],[P,1]],true],
["Xp",[[U,1],[C,-1],[F,-1],[tr(F),-1],[P,1]],true],
["X without P",[[U,1],[C,1],[F,1],[tr(F),1]],true],
["Xp without P",[[U,1],[C,-1],[F,-1],[tr(F),-1]],true],
["P family",[[U,1],[F,-1],[tr(F),-1]],true],
["C family",[[U,1],[F,1],[tr(F),1]],true]
];
if(![square(U,-15),square(P,16),square(C,16),square(F,0),gram(F,32),anti(U,C),anti(U,F),anti(C,F),com(P,F),eq(C,tr(C)),com(P,C)].every(Boolean))throw Error("source transcription");
const report=tests.map(([k,c,s])=>{const a=unsignedSolutions(c,s);return[k,a.dim,a.modular,a.ans.length,a.ans.filter(A=>square(A,16)).length]});
console.log(JSON.stringify(report));
