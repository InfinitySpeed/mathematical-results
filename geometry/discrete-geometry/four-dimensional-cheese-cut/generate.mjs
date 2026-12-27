
function rayList(n){
 const U=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let d=0;d<n;d++)if(Math.min(a,b,c,d)===0)U.push([[a,b,c,d],n-Math.max(a,b,c,d)]);
 return U;
}
function igcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function vecNorm(x){let g=x.reduce(igcd);return g?x.map(r=>r/g):x;}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];
function build(n){
 let U=rayList(n),H=[],Hmap=new Map,constant=[];
 for(let i=0;i<4;i++){let p=Array(4).fill(0);p[i]=1;H.push({p,edges:[]});Hmap.set(p.join(),i);}
 for(let i=0;i<U.length;i++)for(let j=0;j<U.length;j++)if(i!==j){
  const [[a,b,c,d]]= [U[i][0]],[[e,f,g,h],l]=U[j],
    x=d-h-l,y=c-g-l+x,z=b-f-l+y,w=a-e-l+z;
  let p=vecNorm([w,z,y,x]);
  if(p.every(t=>t>=0)){constant.push([i,j]);continue;}
  if(p.every(t=>t<=0))continue;
  const dir=p.find(Boolean)>0, q=dir?p:p.map(x=>-x), k=q.join(',');
  let z0=Hmap.get(k);if(z0===undefined){z0=H.length;Hmap.set(k,z0);H.push({p:q,edges:[]});}
  H[z0].edges.push([i,j,dir?1:-1]);
 }
 const V=Array.from({length:4},(_,i)=>({x:Array.from({length:4},(_,j)=>+(i===j)),F:[0,1,2,3].filter(j=>i!==j)}));
 return {U,H,V,constant};
}
function sever(V,id,p){
 let A=[],B=[],Z=[],P=[],N=[];for(let q of V){let z=dot(q.x,p);if(z>0){A.push(q);P.push([q,z]);}else if(z<0){B.push(q);N.push([q,-z]);}else Z.push({x:q.x,F:[...q.F,id]});}
 let seen=new Set(Z.map(x=>x.x.join()));
 for(let [a,p] of P)for(let [b,q] of N){
  let F=a.F.filter(t=>b.F.includes(t));if(F.length<2)continue;
  let w=a.x.map((t,i)=>t*q+b.x[i]*p);if(w.some(x=>!Number.isSafeInteger(x)))throw Error('nonexact determinant');
  let x=vecNorm(w),k=x.join();if(!seen.has(k)){seen.add(k);Z.push({x,F:F.concat([id])});}
 }
 if(!Z.length)throw Error('section lost');
 return [A.concat(Z),B.concat(Z)];
}

function bip(A,required){
 const N=A.length,L=new Int32Array(N).fill(-1),R=new Int32Array(N).fill(-1),D=new Int32Array(N),Q=new Int32Array(N);
 let m=0;
 if(required<=0)return {chain:[]};
 function result(){return {chain:[...L].flatMap((t,i)=>t<0?[]:[[i,t]])};}
 for(let i=0;i<N;i++)for(let j of A[i])if(R[j]===-1){L[i]=j;R[j]=i;m++;if(m>=required)return result();break;}
 function phase(){
  D.fill(-1);let end=0,reachable=false;for(let i=0;i<N;i++)if(L[i]<0){D[i]=0;Q[end++]=i;}
  for(let k=0;k<end;k++){let i=Q[k];for(let j of A[i]){
   let p=R[j];if(p<0)reachable=true;
   else if(D[p]<0){D[p]=D[i]+1;Q[end++]=p;}
  }}
  return reachable;
 }
 function augment(i){for(let j of A[i]){let p=R[j];if(p<0||D[p]===D[i]+1&&augment(p)){L[i]=j;R[j]=i;return true;}}D[i]=-1;return false;}
 while(phase())for(let i=0;i<N;i++)if(L[i]<0&&D[i]===0&&augment(i)){if(++m>=required)return result();}
 // D from the last unsuccessful phase gives reachability on left copies.
 let z=new Uint8Array(N);
 for(let i=0;i<N;i++)if(D[i]>=0)for(let j of A[i])z[j]=1;
 return {antichain:[...D].map((x,i)=>+(x>=0&&!z[i])),m};
}
function chainCert(n,target,nodeCap=50000){
 let {U,H,V,constant}=build(n),tot=0,leafs=0,maxv=0,spl=0;let root={},Q=[[V,root]];
 while(Q.length){
  let [V,w]=Q.pop();if(++tot>nodeCap)return {status:'cap',tot,leafs,maxv,spl,unique:H.length};
  maxv=Math.max(maxv,V.length);
  const A=Array.from({length:U.length},()=>[]);
  function edge(i,j){A[j].push(i);}
  for(let [i,j] of constant)edge(i,j);
  let amb=[];
  for(let i=4;i<H.length;i++){
   let l=Infinity,r=-Infinity;for(let v of V){let z=dot(v.x,H[i].p);l=Math.min(z,l);r=Math.max(z,r);}
   if(l<0&&r>0)amb.push(i);else for(let [a,b,s] of H[i].edges)if(s===(r>0?1:-1))edge(a,b);
  }
  let y=bip(A,U.length-target);
  if(y.chain){w.e=y.chain;leafs++;continue;}
  let S=y.antichain;
  if(S.reduce((a,b)=>a+b,0)!==U.length-y.m)throw Error('matching extremal');
  let best=-1,score=0;
  for(let i of amb){let n=0,p=0;for(let [a,b,s] of H[i].edges)if(S[a]&&S[b]){n++;p+=(s>0);}
   let v=n+Math.min(p,n-p);if(v>score){best=i;score=v;}}
  if(best<0)return {status:'feasible',tot,leafs,maxv,spl,unique:H.length,poly:V,subset:S.flatMap((v,i)=>v?[U[i]]:[])};
  let [P,N]=sever(V,best,H[best].p);w.i=best;w.p={};w.q={};Q.push([P,w.p],[N,w.q]);spl++;
 }
 return {status:'proved',tot,leafs,maxv,spl,unique:H.length,root};
}

const alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
function packTree(T,H,wide=2){
 if(T.e){let p='';
 const enc=i=>{let s='';for(let j=0;j<wide;j++){s=alphabet[i%64]+s;i=Math.floor(i/64);}if(i)throw Error('encoding width');return s;};
 for(let [a,b] of T.e)p+=enc(a)+enc(b);
 return p;
 }
 return [H[T.i].p,packTree(T.p,H,wide),packTree(T.q,H,wide)];
}

if(typeof process!=='undefined'&&process.argv[1]?.endsWith('generate.mjs')){
 const n=Number(process.argv[2]||4);
 if(!Number.isInteger(n)||n<2||n>8)throw Error('scope 2..8');
 const m=n===3?63:(8*n**3+3*n*n-26*n+21)/3,r=chainCert(n,m,1000);if(r.status!=='proved')throw Error(r.status);
 console.log(JSON.stringify({n,m,s:packTree(r.root,build(n).H)}));
}
