
function direct(n,max){let A=new Map([['0,'.repeat(n-1)+'0',0]]);
 function sg(x){let k=x.join(','),v=A.get(k);if(v!==undefined)return v;let M=new Set;for(let i=0;i<n;i++)if(x[i]){
  let y=x.slice();y[i]--;M.add(sg(y.slice().sort((a,b)=>a-b)));
  for(let j=i+1;j<n;j++)if(x[j]){y[j]--;M.add(sg(y.slice().sort((a,b)=>a-b)));y[j]++;}
 }v=0;while(M.has(v))v++;A.set(k,v);return v;}
 return sg;
}
function fixed(lower,H){let X=[], n=lower.length;
 const r=(j,x)=>{if(j===n){X.push(x);return;}for(let i=0;i<=lower[j];i++)r(j+1,x.concat(i));};r(0,[]);
 const I=new Map(X.map((v,i)=>[v.join(),i])),ss=X.map(x=>x.reduce((s,v)=>s+v,0));
 const N=X.map(x=>{let a=[],b=[];for(let i=0;i<n;i++)if(x[i]){
   let y=x.slice();y[i]--;a.push(I.get(y.join()));for(let j=i+1;j<n;j++)if(x[j]){y[j]--;b.push(I.get(y.join()));y[j]++;}
  }return [a,b];});
 const G=Array.from({length:H+1},()=>new Uint8Array(X.length));let z=0,outcome=0;
 for(let h=0;h<=H;h++)for(let i=0;i<X.length;i++){
  const S=new Set;let [a,b]=N[i];for(let j of [...a,...b]){if(j>=i)throw Error('topological order');S.add(G[h][j]);}
  if(h){S.add(G[h-1][i]);for(let j of a)S.add(G[h-1][j]);}
  let v=0;while(S.has(v))v++;G[h][i]=v;
  if(h>=3*ss[i]+2){if(v!==G[h-2][i])throw Error('SG periodicity');z++;}
  if(h>=2*ss[i]+2){if((v===0)!==(G[h-2][i]===0))throw Error('outcome periodicity');outcome++;}
 }return {X,G,z,outcome,get:(x,h)=>G[h][I.get(x.join())]};
}
function gapState(x,K){let s=[];for(let i=0;i<x.length;i++){let g=x[i]-(i?x[i-1]:0);s.push(g<=K?g:K+1+((g-K-1)&1));}return s.join(',');}
function quotientFailures(){
 const sg=direct(6),K=Array.from({length:7},(_,i)=>i),F=K.map(()=>new Map),bad=K.map(()=>null),a=Array(6),mx=23;
 const rec=(i,lo)=>{if(i===6){let v=+(sg(a)>0);for(let K=0;K<7;K++)if(!bad[K]){let key=gapState(a,K),z=F[K].get(key);if(!z)F[K].set(key,[a.slice(),v]);else if(z[1]!==v)bad[K]=[K,z[0],z[1],a.slice(),v];}return;}for(let j=lo;j<=mx&&!bad.every(Boolean);j++){a[i]=j;rec(i+1,j);}};
 rec(0,0);if(bad.some(x=>x===null))throw Error('missing collision');return bad;
}
const profiles=[[0,0],[1,1],[2,2],[0,2,3],[1,1,1],[1,3,4],[2,3,4,5],[0,0,1,2],[1,2,3,4],[1,1,3,3,4],[1,3,4,4,5],[2,3,3,4,5],[0,1,1,2,3],[1,1,1,1,1],[1,2,3,4,5],[4,4,4,4,4],[1,0,2,0,3,1],[2,2,2,2,2,2],[2,3,1,0,2,1],[0,1,2,3,4,5],[1,1,1,1,1,1,1],[0,0,1,2,3,4,5],[1,2,1,2,1,2,1],[2,2,2,2,2,2,2]];
function replay(){
 let R=[],total=0,totalS=0,totalP=0;
 for(const x of profiles){const H=3*x.reduce((s,v)=>s+v,0)+10, F=fixed(x,H),sg=direct(x.length+1), cap=Math.min(11,H);let local=0;
  for(let h=0;h<=cap;h++)for(const p of F.X){let got=F.get(p,h),wanted=sg([...p,h].sort((a,b)=>a-b));if(got!==wanted)throw Error('literal SG replay');local++;}
  total+=local;totalS+=F.z;totalP+=F.outcome;R.push([x,local,F.z,F.outcome]);
 }
 let bad=quotientFailures();if(JSON.stringify([R.length,total,totalS,totalP,bad.length])!=='[24,150635,408531,507049,7]')throw Error('wrong receipt');return {total,totalS,totalP,R,bad};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('verify.mjs'))console.log(JSON.stringify(replay()));
