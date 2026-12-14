
function replay(){
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a);}
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denom');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];};
 const N=F(0),O=F(1),A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),neg=x=>[-x[0],x[1]],D=(x,y)=>M(x,F(y[1],y[0])),cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],S=x=>x.reduce(A,N);
 function solve(Q,R){
  const B=Q.map((q,i)=>[...q,R[i]]),n=B.length;
  for(let i=0;i<n;i++){let p=i;while(p<n&&!B[p][i][0])p++;if(p===n)return null;
   [B[i],B[p]]=[B[p],B[i]];let u=B[i][i];B[i]=B[i].map(v=>D(v,u));
   for(let j=0;j<n;j++)if(j!==i&&B[j][i][0]){let c=B[j][i];B[j]=B[j].map((v,k)=>A(v,neg(M(c,B[i][k]))));}}
  return B.map(q=>q[n]);
 }
 function primal(G,a){
  const n=a.length;let best=null;
  for(let m=1;m<(1<<n);m++){const I=Array.from({length:n},(_,i)=>i).filter(i=>(m>>i)&1);
   const p=solve(I.map(i=>I.map(j=>G[i][j])),I.map(i=>a[i]));if(!p||p.some(x=>x[0]<0n))continue;
   if(G.some((row,j)=>cmp(S(I.map((i,k)=>M(p[k],row[i]))),a[j])<0n))continue;
   const val=S(I.map((i,k)=>M(p[k],a[i])));if(best===null||cmp(val,best)<0n)best=val;
  }if(best===null)throw Error('no primal witness');return best;
 }
 function hull(G,a){
  const c=G.map((row,i)=>row.map((v,j)=>D(v,M(a[i],a[j])))),n=a.length;let best=null;
  for(let m=1;m<(1<<n);m++){const I=Array.from({length:n},(_,i)=>i).filter(i=>(m>>i)&1),k=I.length;
   const Q=I.map(i=>I.map(j=>c[i][j]).concat([F(-1)]));Q.push(I.map(()=>O).concat([N]));
   const q=solve(Q,I.map(()=>N).concat([O]));if(!q||q.slice(0,k).some(x=>x[0]<0n))continue;
   if(c.some(row=>cmp(S(I.map((i,j)=>M(row[i],q[j]))),q[k])<0n))continue;
   if(best===null||cmp(q[k],best)<0n)best=q[k];
  }if(best===null)throw Error('no hull witness');return D(O,best);
 }
 const profiles=[[3,1,1],[2,2,1],[4,1,1],[3,2,1],[2,2,2],[5,1,1]],ws=[[1,1,1,1,1,1,1],[5,1,2,1,2,1,1],[3,2,4,2,1,1,1],[5,3,2,2,1,2,1]];
 let rowCount=0,probes=0,maxLabel=0;const distributions=[];
 for(const counts of profiles){
  let group=counts.flatMap((m,i)=>Array(m).fill(i)),n=group.length;
  for(const [t,h,f] of [[0,1,0],[1,30,0],[1,50,0],[1,30,1],[1,50,1]]){
   const q=F(2*t*h,h*h+t*t),q2=M(q,q),cr=f?M(q2,F(16,25)):q2,within=f?A(O,neg(M(q2,F(9,25)))):O,c=A(O,neg(M(cr,F(Math.max(...counts.map(z=>n-z))))));
   const lim=n===5?F(15,16):n===6?F(31,32):N;
   if(n<7&&cmp(c,lim)<0n)throw Error('row margin');
   for(const weights of ws){const a=weights.slice(0,n).map(x=>F(x,8)),ss=S(a.map(x=>M(x,x)));
    for(let b=0;b<4;b++){
     const sign=i=>i===0?1:((b>>(i-1))&1)?-1:1;
     const G=group.map((i,p)=>group.map((j,q)=>p===q?O:i===j?within:M(F(sign(i)*sign(j)),cr)));
     const x=primal(G,a),y=hull(G,a);
     if(cmp(x,y)!==0n||cmp(x,D(ss,c))>0n||cmp(ss,c)<=0n&&cmp(x,O)>0n)throw Error('projection mismatch');
     if(t===0){const v=S(counts.map((_,g)=>group.reduce((p,q,i)=>q===g&&cmp(a[i],p)>0n?a[i]:p,N)).map(s=>M(s,s)));if(cmp(v,x)!==0n)throw Error('orthogonal closed form');}
     probes++;maxLabel=Math.max(maxLabel,Math.round(Number(x[0])/Number(x[1])*1e5));
    }rowCount++;
   }distributions.push([counts.join(':'),t,h,f,c[0].toString()+'/'+c[1].toString()]);
  }
 }
 // Exact bounds for the radical margins: sqrt(2)>14142/10000,
 // sqrt(2+sqrt(2))<18478/10000, by squaring (use sqrt(2)<141422/100000).
 const sq=x=>M(x,x),lo=F(14142,10000),hi=F(141422,100000),v=F(18478,10000);
 if(cmp(sq(lo),F(2))>=0n||cmp(sq(hi),F(2))<=0n||cmp(sq(v),A(F(2),hi))<=0n)throw Error('radicals');
 const bet=D(A(F(2),neg(v)),F(4));
 if(cmp(M(A(M(F(2),lo),F(-1)),bet),F(1,16))<=0n||cmp(M(A(M(F(2),lo),F(-2)),bet),F(1,32))<=0n)throw Error('constants');
 if(cmp(sq(F(10)),M(F(49),F(2)))<=0n)throw Error('negative n=7 control');
 if(rowCount!==120||probes!==480)throw Error('control count');return {rowCount,probes,distributions};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('verify.mjs')) console.log(JSON.stringify(replay()));
