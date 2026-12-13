const tally={};const pop=Array.from({length:1024},(_,k)=>k.toString(2).replaceAll("0","").length);
const ind=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)ind.push([i,j]);const ix=(i,j)=>ind.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));const per=(a)=>a.length? a.flatMap(x=>per(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]];const act=per([0,1,2,3,4]).map(p=>ind.map(([i,j])=>ix(p[i],p[j])));const S=[],es=[];for(let x=0;x<1024;x++)if(act.every(p=>p.reduce((m,j,i)=>m|(((x>>i)&1)<<j),0)>=x)){S.push(ind.filter((_,i)=>x>>i&1));es.push(pop[x]);}
const permitted=Array.from({length:1024},(_,x)=>x).filter(x=>(pop[x&31]-pop[x>>5])%3===0);
let A=Array(10).fill(0);
for(let L=0;L<S.length;L++)for(let R=L;R<S.length;R++){
 const eS=es[L]+es[R];if(eS>20)continue;
 A.fill(0);for(const [i,j] of S[L]){A[i]|=1<<j;A[j]|=1<<i;}for(const [i0,j0] of S[R]){const i=i0+5,j=j0+5;A[i]|=1<<j;A[j]|=1<<i;}
 let localOK=true;for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(pop[A[i]&A[j]]+(A[i]>>j&1)>2)localOK=false;if(!localOK)continue;
 const keys=eS+"-"+L+"-"+R, D=tally[keys]={congruence:0,capPassed:0,normBiasPassed:0,capacityPassed:0,one:null};
 function run(i,ec){if(i<5){for(let j=0;j<32;j++){
   if((pop[j]-pop[A[i]&31])%3!==0)continue;
   A[i]|=j<<5;for(let t=0;t<5;t++)if(j>>t&1)A[t+5]|=1<<i;
   run(i+1,ec+pop[j]);
   A[i]&=31;for(let t=0;t<5;t++)A[t+5]&=~(1<<i);
 }return;}
 if(![6,-3,-12].includes(eS-ec))return;
 for(let j=5;j<10;j++)if((pop[A[j]>>5]-pop[A[j]&31])%3!==0)return;
 D.congruence++;
 let residual=Array.from({length:10},()=>Array(10).fill(0));
 for(let j=0;j<10;j++)for(let k=j+1;k<10;k++){
  const c=2-(A[j]>>k&1)-pop[A[j]&A[k]]; if(c<0)return; residual[j][k]=c;
 }
 D.capPassed++;
 const nonZeroInside=A.filter(x=>pop[x&31]!==pop[x>>5]).length;
 const outNeed=(120-2*(eS-ec))/9-nonZeroInside;
 let allowed=[],exceptional=[];
 for(const x of permitted){const ii=[];for(let j=0;j<10;j++)if(x>>j&1)ii.push(j);
  let ok=true;for(let j=0;j<ii.length;j++)for(let k=j+1;k<ii.length;k++)if(residual[ii[j]][ii[k]]===0)ok=false;
  if(ok){allowed.push(x);if(pop[x&31]!==pop[x>>5])exceptional.push(x);}
 }
 if(outNeed>0&&exceptional.length===0)return;
 D.normBiasPassed++;
 let capBias=0;
 for(let j=0;j<10;j++)for(let k=j+1;k<10;k++)if((j<5)===(k<5))capBias+=residual[j][k];
 if(3*outNeed>capBias)return; // each imbalanced ±3 neighbor set uses >=3 same-sign pairs
 for(let j=0;j<10;j++)for(let k=j+1;k<10;k++)if(residual[j][k]&&!allowed.some(x=>(x>>j&1)&&(x>>k&1)))return;
 D.capacityPassed++;D.one??=A.slice();
 }
 run(0,0);
}
const sums={};let survivors=[];for(const [k,d] of Object.entries(tally)){const e=+k.split("-")[0];const a=sums[e]??=(Array(5).fill(0));a[0]++;for(const [i,t] of ["congruence","capPassed","normBiasPassed","capacityPassed"].entries())a[i+1]+=d[t];if(d.capacityPassed)survivors.push([k,d.capacityPassed,d.one]);}const total=Object.values(sums).reduce((a,r)=>a.map((v,i)=>v+r[i]),[0,0,0,0,0]);if (total.join(",")!=="231,59310,1230,604,0" || survivors.length!==0) throw Error("unexpected replay result");console.log(JSON.stringify({sums,total,survivors}));

