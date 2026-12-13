"use strict";
const ck=x=>{if(!x)throw Error("check failed");};
const OUT0=-1,OUT1=-2;
function profile(m){
 const E=1n<<BigInt(m),b=2n*E+1n;let L=0n,H=1n;
 while(H*H<3n*b)H*=2n;
 while(H-L>1n){let M=(H+L)/2n;if(M*M>=3n*b)H=M;else L=M;}
 const d=Number(H),D=BigInt(d),u=Array.from({length:d+1},(_,k)=>BigInt(k)*BigInt(d-k)),r=u.map(x=>x*(D*D+x));
 const z=k=>r[k]??0n;
 const A=Array.from({length:d+1},(_,k)=>z(k+1)+2n*z(k)+z(k-1)),B=Array.from({length:d+1},(_,k)=>b*(z(k+1)+z(k-1))-2n*(b-2n)*z(k));
 const W=[
  [r[1],4n*(D-1n)**2n+(4n*D*D-12n)*(D-1n)+2n,4n*D*D+12n*D-32n,16n],
  [b*r[1],4n*(D-1n)**2n+4n*(D*D-3n*b)*(D-1n)+2n*b,4n*D*D+12n*D-20n-12n*b,16n]
 ];
 ck([...A,...B,...W.flat()].every(x=>x>=0n));
 return {m,d,E,A,B,W};
}
function choose(n,k){
 if(k<0||k>n)return 0n;
 k=Math.min(k,n-k);let v=1n;
 for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);
 return v;
}
function compiler(m,rev=true){
 const P=profile(m),d=P.d,N=d+1,T=[null],START=0;
 const alloc=()=>{const i=T.length;T.push(null);return i;};
 function fair(a,b,id=alloc()){
  const h=alloc(),t=alloc();T[id]=[h,t];T[h]=[id,a];T[t]=[b,id];return id;
 }
 function weighted(rows,idRoot=null){
  rows=rows.filter(([,w])=>w>0n);
  ck(rows.length>0);if(rows.length===1){ck(idRoot===null);return rows[0][0];}
  const root=idRoot===null?alloc():idRoot,ends=[];
  let sum=0n;for(const [,w] of rows){sum+=w;ends.push(sum);}
  let M=1n;while(M<sum)M*=2n;
  function rec(lo,hi,override=null){
   if(lo>=sum)return root;
   let j=0;while(ends[j]<=lo)j++;
   if(hi<=ends[j])return rows[j][0];
   const c=(lo+hi)/2n,a=rec(lo,c),b=rec(c,hi);
   return fair(a,b,override===null?alloc():override);
  }
  const x=rec(0n,M,root);ck(x===root);return root;
 }
 function walk(n,L,R){
  const A=[L];for(let i=1;i<n;i++)A.push(alloc());A[n]=R;
  for(let i=1;i<n;i++)T[A[i]]=[A[i+1],A[i-1]];return A;
 }
 function sampler(select,root=null){
  const rows=[];
  for(let k=0;k<2;k++){
   const out=k===0?OUT1:OUT0, a=P.W[k],memo=new Map;
   function med(lo,n,r,j){
    if(n===1){ck(r===1&&j===1);return select(out,lo);}
    const s=[lo,n,r,j].join();if(memo.has(s))return memo.get(s);
    const z=[],nL=Math.floor(n/2),nR=n-nL;
    for(let t=Math.max(0,r-nR);t<=Math.min(r,nL);t++){
      const w=choose(nL,t)*choose(nR,r-t);if(!w)continue;
      const target=j<=t?med(lo,nL,t,j):med(lo+nL,nR,r-t,j-t);z.push([target,w]);
    }
    const node=weighted(z);memo.set(s,node);return node;
   }
   rows.push([select(out,0),a[0]],[select(out,d),a[0]]);
   for(let k=1;k<=3;k++){const r=2*k-1,w=choose(d-1,r);if(w)rows.push([med(1,d-1,r,k),a[k]*w]);}
  }
  return weighted(rows,root);
 }
 if(rev==="word"){
  const rows=[];
  for(let s=0;s<2;s++){
   const out=s===0?OUT1:OUT0, a=P.W[s];
   function chain(bit,n){
    if(n===0)return out;
    const z=alloc(),tail=chain(bit,n-1);
    T[z]=bit===0?[tail,START]:[START,tail];return z;
   }
   let M=alloc();T[M]=[chain(0,d-1),chain(1,d-1)];rows.push([M,a[0]]);
   for(let j=1;j<=3;j++)if(d>=2*j){
    const runs=2*j, memo=new Map;
    function rem(n,k){
     if(n===d)return k===runs?out:START;
     if(k>runs||runs-k>d-n)return START;
     const s=n+":"+k;if(memo.has(s))return memo.get(s);
     const z=alloc(),stay=rem(n+1,k),shift=rem(n+1,k+1);
     T[z]=k%2?[stay,shift]:[shift,stay];memo.set(s,z);return z;
    }
    const z=alloc();T[z]=[rem(1,1),START];rows.push([z,a[j]]);
   }
  }
  weighted(rows,START);
 }else if(rev){
  const pre=[];
  for(const L of [true,false]){
   const A={};for(const out of [OUT0,OUT1])A[out]=walk(d,L?out:START,L?START:out);
   const root=sampler((out,k)=>A[out][d-k]);
   pre.push(walk(N,L?START:root,L?root:START)[L?1:d]);
  }
  fair(pre[0],pre[1],START);
 }else{
  const A={};
  for(const out of [OUT0,OUT1]){
   const L=walk(N,START,out)[1],R=walk(N,out,START)[d];A[out]=walk(d,L,R);
  }
  const x=sampler((out,k)=>A[out][d-k],START);ck(x===START);
 }
 ck(T.every(x=>Array.isArray(x)&&x.length===2&&x.every(i=>i>=-2&&i<T.length)));
 let V=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(const j of T[Q[i]])if(j>=0&&!V.has(j)){V.add(j);Q.push(j);}
 const RR=Array.from({length:T.length},()=>[]),todo=[];
 for(let i=0;i<T.length;i++)for(let j of T[i])if(j>=0)RR[j].push(i);else todo.push(i);
 let Z=new Set(todo);for(let i=0;i<todo.length;i++)for(let j of RR[todo[i]])if(!Z.has(j)){Z.add(j);todo.push(j);}
 ck([...V].every(x=>Z.has(x)));
 return {T,states:T.length,reachable:V.size,d,m,rev};
}

function wrapper(m){
 let fast=compiler(m),word=compiler(m,"word"),d=fast.d,T=[null];
 const importModule=Q=>{const root=T.length;for(const row of Q.T)T.push(row.map(i=>i>=0?i+root:i));return root;};
 const F=importModule(fast),W=importModule(word),n=T.length;
 for(let bit=0;bit<=1;bit++)for(let i=1;i<d;i++){
   const target=i+1===d?W:T.length+1;
   T.push(bit===0?[target,F]:[F,target]);
 }
 T[0]=[n,n+d-1];ck(T.every(row=>row.every(i=>i>=-2&&i<T.length)));
 return {T,states:T.length,fast,word,d,detector:[0,n,n+d-1],starts:[F,W]};
}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!n)return [0n,1n];if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const ADD=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),NEG=a=>[-a[0],a[1]],SUB=(a,b)=>ADD(a,NEG(b));
const MUL=(a,b)=>R(a[0]*b[0],a[1]*b[1]),DIV=(a,b)=>{ck(b[0]);return R(a[0]*b[1],a[1]*b[0]);};
const ZERO=R(0),ONE=R(1),str=x=>String(x[0])+"/"+String(x[1]),val=x=>Number(x[0])/Number(x[1]);
function solveOne(T,a,b){
 const p=R(a,b),q=SUB(ONE,p),I=Array(T.length).fill(-1),L=Array(T.length),inside=new Uint8Array(T.length),S=[],blocks=[];
 let t=0;
 function dfs(i){
  I[i]=L[i]=t++;S.push(i);inside[i]=1;
  for(let j of T[i])if(j>0){if(I[j]<0){dfs(j);L[i]=Math.min(L[i],L[j]);}else if(inside[j])L[i]=Math.min(L[i],I[j]);}
  if(L[i]===I[i]){const B=[];let z;do{z=S.pop();inside[z]=0;B.push(z);}while(z!==i);blocks.push(B);}
 }
 for(const j of T[0])if(j>0&&I[j]<0)dfs(j);
 const V=new Map([[0,[ZERO,ZERO,ZERO]],[-1,[ZERO,ONE,ZERO]],[-2,[ONE,ONE,ZERO]]]);
 let maxBlock=0;
 for(const B of blocks){
  const n=B.length;maxBlock=Math.max(maxBlock,n);
  const J=new Map(B.map((i,j)=>[i,j]));
  const A=Array.from({length:n},(_,i)=>Array.from({length:n+3},(_,j)=>(i===j||j===n+2)?ONE:ZERO));
  for(let i=0;i<n;i++)for(let k=0;k<2;k++){
   const j=T[B[i]][k],P=k===0?p:q;
   if(J.has(j)){const l=J.get(j);A[i][l]=SUB(A[i][l],P);}
   else{const Q=V.get(j);ck(Q);for(let l=0;l<3;l++)A[i][n+l]=ADD(A[i][n+l],MUL(P,Q[l]));}
  }
  for(let i=0;i<n;i++){
   let piv=i;while(piv<n&&!A[piv][i][0])piv++;ck(piv<n);
   if(piv!==i)[A[i],A[piv]]=[A[piv],A[i]];
   for(let j=i+1;j<n;j++)if(A[j][i][0]){
    const f=DIV(A[j][i],A[i][i]);
    for(let k=i+1;k<n+3;k++)if(A[i][k][0])A[j][k]=SUB(A[j][k],MUL(f,A[i][k]));
    A[j][i]=ZERO;
   }
  }
  const W=[];
  for(let i=n-1;i>=0;i--){
   const Q=A[i].slice(n);
   for(let j=i+1;j<n;j++)if(A[i][j][0])for(let k=0;k<3;k++)Q[k]=SUB(Q[k],MUL(A[i][j],W[j][k]));
   W[i]=Q.map(x=>DIV(x,A[i][i]));V.set(B[i],W[i]);
  }
 }
 let ans=[ZERO,ZERO,ONE];
 for(let k=0;k<2;k++){
  const Q=V.get(T[0][k]);ck(Q);
  for(let l=0;l<3;l++)ans[l]=ADD(ans[l],MUL(k===0?p:q,Q[l]));
 }
 const [mass1,terminal,duration]=ans;ck(terminal[0]>0n);
 return {terminal:str(terminal),duration:str(duration),output:str(DIV(mass1,terminal)),mean:str(DIV(duration,terminal)),approx:val(DIV(duration,terminal)),maxBlock,components:blocks.length};
}
function exact(m,a,b){
 const E=1n<<BigInt(m),h=BigInt(2*a-b),w=BigInt(b);return str(R(w*w,2n*(w*w+E*h*h)));
}
function suite(){
 const O=[];
 for(let m=1;m<=7;m++){
  const X=compiler(m),Y=compiler(m,false);
  let row={m,d:X.d,newStates:X.states,oldStates:Y.states,rows:[]};
  for(let [a,b] of [[1,4],[1,3],[2,5],[1,2],[3,5],[2,3],[3,4]]){
   const N=solveOne(X.T,a,b),P=solveOne(Y.T,a,b);
   ck(N.output===exact(m,a,b)&&P.output===N.output);
   const F=profile(m),W=F.A.map((x,i)=>x+F.B[i]),K=W.reduce((s,t)=>s+t,0n),g=Array.from({length:F.d+1},(_,k)=>BigInt(a)**BigInt(k)*BigInt(b-a)**BigInt(F.d-k));
   const sigma=R(W.reduce((s,x,i)=>s+x*g[i],0n),K*g.reduce((s,x)=>s+x,0n));
   let M=1n;while(M<K)M*=2n;
   ck(N.terminal===str(MUL(sigma,R(BigInt(a)*BigInt(b-a),BigInt(b)**2n))));
   ck(P.terminal===str(MUL(MUL(sigma,R(K,M)),R(2n*BigInt(a)*BigInt(b-a),BigInt(b)**2n))));
   row.rows.push({a,b,old:P,new:N,ratio:P.approx/N.approx});
  }
  O.push(row);
 }
 return O;
}
function parseQ(s){return s.split('/').map(BigInt);}
function powQ(a,k){let z=ONE;for(;k;k=Math.floor(k/2),a=MUL(a,a))if(k%2)z=MUL(z,a);return z;}
function wrapperCheck(m,a,b,ctx=null){
 const X=ctx||wrapper(m),p=R(a,b),q=SUB(ONE,p),memo=new Map();
 function walk(i){
  if(i===X.starts[0])return [ZERO,ZERO];
  if(i===X.starts[1])return [ONE,ZERO];
  if(memo.has(i))return memo.get(i);
  let [u,v]=X.T[i].map(walk),z=[ADD(MUL(p,u[0]),MUL(q,v[0])),ADD(ONE,ADD(MUL(p,u[1]),MUL(q,v[1])))];
  memo.set(i,z);return z;
 }
 const det=walk(0),w=ADD(powQ(p,X.d),powQ(q,X.d));
 const det0=Array.from({length:X.d-1},(_,i)=>ADD(powQ(p,i+1),powQ(q,i+1))).reduce(ADD,ONE);
 ck(str(det[0])===str(w)&&str(det[1])===str(det0));
 const F=solveOne(X.fast.T,a,b),W=solveOne(X.word.T,a,b),out=ADD(MUL(det[0],parseQ(W.output)),MUL(SUB(ONE,det[0]),parseQ(F.output)));
 ck(str(out)===exact(m,a,b)&&F.output===W.output);
 const time=ADD(det[1],ADD(MUL(det[0],parseQ(W.mean)),MUL(SUB(ONE,det[0]),parseQ(F.mean))));
 return {m,a,b,d:X.d,states:X.states,detectWord:str(det[0]),detectorMean:str(det[1]),fastMean:F.mean,wordMean:W.mean,output:str(out),mean:str(time),approx:val(time)};
}
function wrapperSuite(){
 const R=[];
 for(let m=1;m<=6;m++){const X=wrapper(m);for(let [a,b] of [[1,100],[1,16],[1,4],[1,2],[3,4],[15,16],[99,100]])R.push(wrapperCheck(m,a,b,X));}
 for(let m of [7,8,9]){const X=wrapper(m);for(let [a,b] of [[1,100],[1,2]])R.push(wrapperCheck(m,a,b,X));}
 return R;
}
function formulaSuite(){
 const out=[];
 for(let m=1;m<=12;m++){
  const {d,A,B}=profile(m),V=A.reduce((s,t,i)=>s+t+B[i],0n);
  for(const [a,b] of [[1,100],[1,5],[1,4],[1,3],[1,2],[2,3],[3,4],[4,5],[99,100]]){
   const geom=(n)=>Array.from({length:n},(_,k)=>BigInt(a)**BigInt(k)*BigInt(b-a)**BigInt(n-1-k));
   const g=geom(d+1),h=geom(d),G=g.reduce((s,t)=>s+t),H=h.reduce((s,t)=>s+t),last=g[d];
   let up=0n;
   for(let j=0;j<=d;j++){
    if(j)up+=h[d-j];
    ck((H-up)*last+up*g[0]===H*g[d-j]);
   }
   const mass=A.reduce((s,x,k)=>s+(x+B[k])*g[k],0n),yes=A.reduce((s,x,k)=>s+x*g[k],0n);
   ck(str(R(yes,mass))===exact(m,a,b));
   ck(1000n*mass*BigInt(d)>=V*G && 1000n*mass*BigInt(b)>=V*G*BigInt(Math.abs(2*a-b)));
   out.push({m,a,b,d,identities:d+1,sigma:str(R(mass,V*G)),tau:str(R(g[0]+last,2n*G))});
  }
 }
 return out;
}
function inventories(){ const S=[];for(let m=1;m<=12;m++){const X=wrapper(m),Y=compiler(m,false);S.push({m,d:X.d,wrapped:X.states,reverse:X.fast.states,word:X.word.states,forward:Y.states});} return S; }
function run(){return {forwardReverse:suite(),wrapper:wrapperSuite(),formula:formulaSuite(),inventories:inventories()};}

console.log(JSON.stringify(run(),null,0));
