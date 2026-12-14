
function det(A){
 if(A.length===1)return A[0][0]; let a=0;
 for(let j=0;j<A.length;j++)a+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(x=>x.filter((_,k)=>k!==j)));return a;
}
function cr(A,i,j){return (i+j)%2?-det(A.filter((_,k)=>k!==i).map(x=>x.filter((_,k)=>k!==j))):det(A.filter((_,k)=>k!==i).map(x=>x.filter((_,k)=>k!==j)));}
function ordered(v){return v.every((x,j)=>!j||x>v[j-1])||v.every((x,j)=>!j||x<v[j-1]);}
function test(A){if(det(A)!==0)return 0;let C=A.map((_,i)=>A.map((_,j)=>cr(A,i,j)));let p=C.find(v=>v.some(Boolean));if(!p)return 1;
 const q=C[0].map((_,j)=>C.map(x=>x[j])).find(v=>v.some(Boolean));return ordered(p)&&ordered(q)?3:2;
}
function viaElimination(A){
 let M=A.map(r=>r.map(BigInt)),j0=0,P=[];for(let j=0;j<4;j++){let i=j0;while(i<4&&!M[i][j])i++;if(i===4)continue;[M[i],M[j0]]=[M[j0],M[i]];for(let k=j0+1;k<4;k++){let a=M[k][j],b=M[j0][j];if(a)M[k]=M[k].map((v,h)=>v*b-M[j0][h]*a);}P.push(j);j0++;}
 if(P.length!==3)return {rank:P.length};
 let u=[0n,0n,0n,0n],f=[0,1,2,3].find(i=>!P.includes(i));u[f]=1n;
 for(let i=2;i>=0;i--){let j=P[i],b=M[i][j],s=M[i].reduce((r,x,k)=>r+x*u[k],0n);u=u.map(x=>x*b);u[j]=-s;}
 return {rank:3,ordered:u.every((x,j)=>!j||x>u[j-1])||u.every((x,j)=>!j||x<u[j-1])};
}

function fullResidual(A){
 let C=A.map((_,i)=>A.map((_,j)=>cr(A,i,j)));
 let u=C.map((_,j)=>C.map(x=>x[j])).find(v=>v.some(Boolean)), v=C.find(v=>v.some(Boolean));
 // u (column of cofactor) is left null, v (row) is right null.
 let diff=a=>a.slice(1).map((w,j)=>BigInt(Math.abs(w-a[j]))),w=diff(u).concat(diff(v));
 let L=w.reduce((x,y)=>x*y,1n),n=BigInt(A.flat().reduce((s,x)=>s+x,0));
 let a=[0,1,2].map(j=>A.slice(0,j+1).flat().reduce((s,x)=>s+BigInt(x),0n));
 let b=[0,1,2].map(j=>A.flatMap(v=>v.slice(0,j+1)).reduce((s,x)=>s+BigInt(x),0n));
 let M=Array.from({length:6},()=>Array(6).fill(0n));
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  let C=i<3&&j<3? a[i]*(n-a[j]):i>=3? b[i-3]*(n-b[j-3]):n*A.slice(0,i+1).flatMap(v=>v.slice(0,j-2)).reduce((s,x)=>s+BigInt(x),0n)-a[i]*b[j-3];
  M[i][j]=M[j][i]=-C*L;
 }
 for(let i=0;i<6;i++){let g=i<3?0:3;M[i][i]=-M[i].slice(g,g+3).reduce((s,x,j)=>s+x*w[g+j],0n)/w[i];}
 let d=M[0][0]*M[1][1]-M[0][1]**2n;
 if(!(d>0n&&M[0][0]>0n))return false;
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(d*M[i][j]!==M[i][0]*(M[1][1]*M[0][j]-M[0][1]*M[1][j])+M[i][1]*(M[0][0]*M[1][j]-M[0][1]*M[0][j]))return false;
 return true;
}
function enumPair(a,b){
 let A=[],total=0,rank3=0,ok=0,residual=0,sample=null,residualSample=null;const split=(i,left,rest,row,fn)=>{if(i===3){if(left<=rest[i])fn(row.concat(left));return;}for(let z=Math.max(0,left-rest.slice(i+1).reduce((x,y)=>x+y,0));z<=Math.min(left,rest[i]);z++)split(i+1,left-z,rest,row.concat(z),fn);};
 function visit(j,r){if(j===3){if(r.reduce((a,b)=>a+b,0)!==a[j])throw Error('margin');A.push(r);
  ++total;let z=test(A);if(z>=2)rank3++;if(z===3){ok++;if(!sample)sample=A.slice();if(fullResidual(A)){residual++;if(!residualSample)residualSample=A.slice();}}
  if(total%127===1||z===3){let x=viaElimination(A),y=viaElimination(A[0].map((_,j)=>A.map(v=>v[j])));if((x.rank===3)!==(z>=2)||(x.rank===3&&x.ordered&&y.ordered)!==(z===3)||x.rank!==y.rank)throw Error('rank replay');}
  A.pop();return;}
  split(0,a[j],r,[],row=>{A.push(row);visit(j+1,r.map((z,i)=>z-row[i]));A.pop();});
 }visit(0,b.slice());return {a,b,total,rank3,ok,residual,sample,residualSample};
}
const P=[[4,4,4,5],[1,5,5,6],[1,1,7,8],[2,5,5,5],[3,4,5,5],[1,7,8,1],[1,4,8,4],[5,4,4,4],[3,5,5,4],[3,6,6,2]];
const cases=[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[3,3],[3,4],[3,6],[4,4],[4,6],[6,6],[7,7],[8,8],[9,9]];
function run(){return cases.map(([i,j])=>enumPair(P[i],P[j]));}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('contingencies.mjs'))console.log(JSON.stringify(run()));

const nsum=a=>a[0]+a[1]+a[2]+a[3];
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function scanAlt(limit=17) {
 const R=Array.from({length:limit+1},(_,n)=>{let r=[];for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)for(let k=0;k<=n-i-j;k++)r.push([i,j,k,n-i-j-k]);return r;});
 const cache=new Map;let tried=0,orderedRight=0,orderedBoth=0,fit=0,positives=0,exc=[],read=[];
 const dj=(a,b,c,i)=>i===0?det3([a[1],a[2],a[3]],[b[1],b[2],b[3]],[c[1],c[2],c[3]])
  :i===1?-det3([a[0],a[2],a[3]],[b[0],b[2],b[3]],[c[0],c[2],c[3]])
  :i===2?det3([a[0],a[1],a[3]],[b[0],b[1],b[3]],[c[0],c[1],c[3]])
  :-det3([a[0],a[1],a[2]],[b[0],b[1],b[2]],[c[0],c[1],c[2]]);
 for(let a=1;a<limit-2;a++){
 let t0=tried, r0=orderedRight, b0=orderedBoth, f0=fit;
 for(let b=1;b<limit-a-1;b++)for(let c=1;c<limit-a-b;c++){
  const d=limit-a-b-c;if([a,b,c,d].filter(v=>v===1).length>1)continue;
  for(let U of R[a])for(let V of R[b])for(let W of R[c]){
   tried++;let w=[dj(U,V,W,0),dj(U,V,W,1),dj(U,V,W,2),dj(U,V,W,3)];
   if(!(w[0]<w[1]&&w[1]<w[2]&&w[2]<w[3]||w[0]>w[1]&&w[1]>w[2]&&w[2]>w[3]))continue;
   orderedRight++;
   // Last row is uniquely fixed in its first/last coordinates by the two linear equations.
   let norm=(x,y)=>y?norm(y,x%y):Math.abs(x);let gg=w.reduce(norm,0)*(w[0]<w[3]?1:-1);let ww=w.map(x=>x/gg), key=d+':'+ww.join(',');let sols=cache.get(key);if(!sols){sols=R[d].filter(z=>z.reduce((t,v,i)=>t+v*ww[i],0)===0);cache.set(key,sols);}for(let Z of sols){
    let col=U.map((v,h)=>v+V[h]+W[h]+Z[h]);if(col.includes(0)||col.filter(v=>v===1).length>1)continue;
    let B=[U,V,W,Z], q=viaElimination(B[0].map((_,j)=>B.map(x=>x[j])));
    if(!q.ordered)continue;orderedBoth++;
    if(fullResidual(B)){fit++;if(exc.length<6)exc.push(B);}
   }
  }
 }
 read.push([a,tried-t0,orderedRight-r0,orderedBoth-b0,fit-f0]);
 }
 return {tried,orderedRight,orderedBoth,fit,exc,read};
}
const expected=[[1,1178540,33712,3542,0],[2,3091550,102144,3966,0],[3,3901500,147512,4194,0],[4,4179105,159498,3638,0],[5,3950744,169088,3692,0],[6,3358404,131074,2054,0],[7,2585400,112156,1872,0],[8,1799325,68550,930,0],[9,1119360,42804,464,0],[10,606320,18528,132,0],[11,269360,8108,52,0],[12,81900,1260,0,0],[13,0,0,0,0],[14,0,0,0,0]];
function verify(){const a=scanAlt(17);if(a.fit!==0||a.tried!==26121508||a.orderedRight!==994434||a.orderedBoth!==24536||JSON.stringify(a.read)!==JSON.stringify(expected))throw Error(JSON.stringify(a));return a;}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('scan-independent.mjs'))console.log(JSON.stringify(verify()));
