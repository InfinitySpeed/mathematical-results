const text=x=>console.log(JSON.stringify(x));

const W=[];
let digits=Array(6).fill(0);
function gen(i,C){if(i===6){W.push(digits.slice());return;}for(let q=0;q<6;q++)if(C[q>>1]<2){digits[i]=q;C[q>>1]++;gen(i+1,C);C[q>>1]--;}}
gen(0,[0,0,0]);
const A=[0,0,2,2,4,4];
function agr(X,Y){let d=0;for(let i=0;i<6;i++)d+=X[i]===Y[i];return d;}
const h=(a,b)=>a!==b&&((a%2===b%2)||(a>>1)===(b>>1));
const S=W.filter(x=>agr(A,x)===0);
let n=0,cut=0,portable=0,examples={}; const hist={};
const pk=new Map();
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)if(agr(S[i],S[j])===0){
 n++;
 const P=[A,S[i],S[j]];
 let d=0,m=0,e=0; const degree=[0,0,0];
 for(let k=0;k<6;k++){
  const [a,b,c]=P.map(x=>x[k]);
  d+=new Set([a>>1,b>>1,c>>1]).size===2;
  m+=(a%2===b%2&&a%2===c%2);
  degree[0]+=h(a,b);degree[1]+=h(a,c);degree[2]+=h(b,c);
 }
 e=degree.reduce((a,b)=>a+b,0);
 if(e!==6+d+2*m)throw new Error('type identity');
 const key=[m,d].join(',');
 hist[key]=(hist[key]??0)+1;
 if(m>3){cut++;continue;}
 const key2=[m,d,...degree.slice().sort()].join(',');
 if(!pk.has(key2))pk.set(key2,P);
}
let nPorts=0,minPort=1e6,maxPort=0,failed=0,synthetic=0,prunedPorts=0,maxRemote=0,minRemote=1e6;
for(const [key,P] of pk){
 const portList=Array.from({length:3},()=>Array(6).fill(0));
 const weakList=Array.from({length:3},()=>Array(6).fill(0));
 const dd=key.split(',').map(Number);
 for(const x of W){
  let g=P.map(p=>agr(x,p)), a=g.reduce((u,v)=>u+v);
  for(let i=0;i<3;i++)if(g[i]===1&&g.every(v=>v<=2)){
    const k=x.findIndex((v,j)=>v===P[i][j]);weakList[i][k]++;
    if(g.every(v=>v<=1))portList[i][k]++;
  }
 }
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
 const z=portList[i][j];minPort=Math.min(minPort,z);maxPort=Math.max(maxPort,z);nPorts++;
 if(!z)failed++;
 prunedPorts+=weakList[i][j]-z;synthetic+=weakList[i][j];
 }
 const a=dd[0],d=dd[1];const bound=Math.floor((27+d-Math.max(0,2*d+4*a-6))/6);
 maxRemote=Math.max(maxRemote,bound);minRemote=Math.min(minRemote,bound);
}
const mk=[];
for(let m=1;m<512;m++){
 const E=[];for(let z=0;z<9;z++)if((m>>z)&1)E.push([z/3|0,z%3]);
 if(new Set(E.map(x=>x[0])).size===E.length&&new Set(E.map(x=>x[1])).size===E.length)mk.push(E);
}
let naive=[0,0,0,0],tight=[0,0,0,0],matrixCut=0;
for(let mask=0;mask<3**9;mask++){
 let n=mask;const S=Array.from({length:9},()=>{const v=n%3;n=n/3|0;return v});
 let lost=false;
 for(const E of mk){
  if(E.some(([i,j])=>S[3*i+j]!==1))continue;
  const k=E.length;naive[k]++;
  if(E.some(([i,j])=>[0,1,2].some(z=>S[3*i+z]===2||S[3*z+j]===2))||E.some(([i,j],z)=>E.some(([a,b],w)=>z!==w&&(S[3*i+b]!==0||S[3*a+j]!==0)))){lost=true;continue;}
  tight[k]++;
 }
 matrixCut+=lost;
}
text({alphabet:W.length,firstDisjoint:S.length,packetCount:n,over3Faces:cut,representativeTypes:pk.size,nPorts,minPort,maxPort,failed,synthetic,prunedPorts,minRemote,maxRemote,naive,tight,matrixCut,hist});

