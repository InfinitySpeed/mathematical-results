const fs=require('fs');const stash=JSON.parse(fs.readFileSync(process.argv[2]||'witnesses.json','utf8'));
const per=A=>A.length?A.flatMap((x,k)=>per(A.filter((_,j)=>j!==k)).map(y=>[x,...y])):[[]];
const I=Array.from({length:12},(_,i)=>i), set=(K,i,j)=>{K[i][j]=K[j][i]=1;};
const P=per([0,1,2,3]), T=per([0,1,2]), F=P.filter(p=>p.every((y,i)=>i!==y&&p[y]===i));
const mk=(a,b,c,p)=>{const K=I.map(()=>I.map(()=>0)); for(let i=0;i<4;i++){set(K,i,a[i]);set(K,4+i,4+b[i]);set(K,8+i,8+c[i]);set(K,i,4+i);set(K,4+i,8+i);set(K,8+i,p[i]);}return K;};
const mul=(A,B)=>A.map((row,i)=>row.map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0)));
const B=K=>{const K2=mul(K,K);return K.map((r,i)=>r.map((v,j)=>12*Number(i===j)+2-v-K2[i][j]-Number(Math.floor(i/4)===Math.floor(j/4))))}
const canonical=K=>{let min=null;for(let t of T)for(let p of P){const L=t.flatMap(g=>p.map(i=>4*g+i));const s=L.map(i=>L.map(j=>K[i][j]).join('')).join('');if(min===null||s<min)min=s}return min};
const added=Array.from({length:6},(_,k)=>[[[0,1],[0,2],[1,2]].flatMap(([a,b])=>[[a*12+2*k,b*12+2*k],[a*12+2*k+1,b*12+2*k+1]]),[0,1,2].map(a=>[a*12+2*k,a*12+2*k+1])]);
const groups=new Map();let total=0,bad=0,dis=0;
for(let a of F)for(let b of F)for(let c of F)for(let p of P){
 total++;
 const K=mk(a,b,c,p);let reached=new Set([0]);for(let i of reached)for(let j of I)if(K[i][j])reached.add(j);
 if(reached.size!==12){dis++;continue}
 if(B(K).flat().some(x=>x<0)){bad++;continue}
 const s=canonical(K);groups.set(s,1+(groups.get(s)||0));
}
let wtotal=0; const ledger=[];
for(let w of stash){
 const canonicalKey=canonical(w.K);
 if(groups.get(canonicalKey)!==w.multiplicity)throw Error('class mismatch');groups.delete(canonicalKey);wtotal+=w.multiplicity;
 const M=B(w.K),U=Array.from({length:6},()=>Array(12).fill(0));
 let ep=new Map(w.edges.map(([i,j,k])=>[i+','+j,k]));
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)if(M[i][j]!== (ep.get(i+','+j)||0))throw Error('B mismatch');
 w.edges.forEach(([i,j,m],z)=>{
  let A=w.assignment.slice(6*z,6*z+6);
  if(A.some((x,k)=>x<0||x!==Math.floor(x)||x>m||(x&&i>>2===j>>2&&i>>2===k>>1))||A.reduce((r,x)=>r+x,0)!==m)throw Error('invalid allocation');
  for(let k=0;k<6;k++){U[k][i]+=A[k];U[k][j]+=A[k];}
 });
 if(U.some((u,k)=>u.some((x,i)=>x!==(i>>2===k>>1?1:2))))throw Error('factor degree');
 const K=Array.from({length:36},()=>Array(36).fill(0));
 // Install four prisms using sleeve slots 0..7, and install the 4-row
 // residual boundary using sleeve slots 8..11.
 for(let k=0;k<4;k++)for(let type of added[k])for(let [i,j] of type)set(K,i,j);
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)if(w.K[i][j])set(K,12*(i>>2)+8+(i&3),12*(j>>2)+8+(j&3));
 let tt=0,qq=0;
 for(let a=0;a<36;a++) for(let b=a+1;b<36;b++)for(let c=b+1;c<36;c++){
  tt+=K[a][b]*K[a][c]*K[b][c];
  for(let d=c+1;d<36;d++)qq+=K[a][b]*K[b][c]*K[c][d]*K[d][a]+K[a][b]*K[b][d]*K[d][c]*K[c][a]+K[a][c]*K[c][b]*K[b][d]*K[d][a];
 }
 const K2=mul(K,K);let pairs=0,sum=0;
 for(let i=0;i<36;i++)for(let j=i+1;j<36;j++){let v=2-K[i][j]-K2[i][j]-Number(Math.floor(i/12)===Math.floor(j/12));if(v<0)throw Error('negative full incidence');pairs+=v===2;sum+=v;}
 if(sum!==900||pairs!==288+3*tt+2*qq)throw Error('moment identity');
 let p5=0;
 function ring5(root,v,seq,visited){
   if(seq.length===5){if(K[v][root])p5++;return;}
   for(let j=root+1;j<36;j++)if(K[v][j]&&!(visited>>BigInt(j)&1n))ring5(root,j,[...seq,j],visited|1n<<BigInt(j));
 }
 for(let root=0;root<36;root++)ring5(root,root,[root],1n<<BigInt(root));
 if(p5%2)throw Error('nonintegral cycle count');
 p5/=2;
 const J=K.map((r,i)=>r.map((v,j)=>v+Number(i===j)));
 let E=J;
 const mh=[];
 for(let q=1;q<=5;q++){
   const tr=E.reduce((v,r,i)=>v+r[i],0);
   mh.push(8**q+18*3**q+7*(-4)**q+(-1)**q*(tr-2));
   E=mul(E,J);
 }
 const hh=[32-tt,171+3*tt+qq,1944+9*tt-4*qq-p5];
 if(mh[0]!==0||mh[1]!==480||mh[2]!==6*hh[0]||mh[3]!==7200+8*hh[1]||mh[4]!==210*hh[0]+10*hh[2])throw Error('trace failure');
 ledger.push([tt,qq,p5,...hh,pairs]);
}
if(groups.size||total!==648||bad!==270||dis!==12||stash.length!==24||wtotal!==366)throw Error('census mismatch');
console.log(JSON.stringify({total,bad,dis,classes:stash.length,wtotal,choices:[...new Set(ledger.map(JSON.stringify))].map(JSON.parse).sort((a,b)=>a[0]-b[0]||a[1]-b[1])}));
