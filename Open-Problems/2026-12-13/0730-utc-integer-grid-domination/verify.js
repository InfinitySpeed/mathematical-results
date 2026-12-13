
function setup(h,k){
 const C=(k+1)**h,D=new Uint8Array(C*h),H=new Uint8Array(C*h),U=new Uint32Array(C*h),V=new Uint32Array(C+1),W=new Uint16Array(C); 
 for(let c=0;c<C;c++){let t=c;for(let i=0;i<h;i++){D[c*h+i]=t%(k+1);W[c]+=D[c*h+i];t=Math.floor(t/(k+1));}}
 for(let c=0;c<C;c++){const t=c*h;let z=1;for(let i=0;i<h;i++){H[t+i]=Math.max(0,k-D[t+i]-(i?D[t+i-1]:0)-(i+1<h?D[t+i+1]:0));U[t+i]=z;z*=1+H[t+i];}V[c+1]=V[c]+z;}
 return {h,k,C,D,H,U,V,W,S:V[C]};
}
function build(q,mode){
 const {h,C,D,H,U,V}=q,N=C*C;
 if(N>95000000)throw Error("bounded transfer table budget exceeded");
 if(!mode)mode="dense";
 const small=q.S<=65535, A=small?new Uint16Array(N):new Uint32Array(N),B=small?new Uint16Array(N):new Uint32Array(N);
 for(let c=0;c<C;c++){
  const m=c*h,o=c*C;
  for(let b=0;b<C;b++){
   let x=V[b],y=V[c],t=b*h;
   for(let i=0;i<h;i++){
     x+=Math.min(H[t+i],D[m+i])*U[t+i];
     y+=Math.max(0,H[m+i]-D[t+i])*U[m+i];
   }
   A[o+b]=x;B[o+b]=y;
  }
 }
 return {A,B};
}
function prefix(q,P){
 const {h,C,H,U,V}=q;
 for(let b=0;b<C;b++){
   const mid=b*h,first=V[b],last=V[b+1];
   for(let i=0;i<h;i++){
    const step=U[mid+i],size=H[mid+i];if(!size)continue;
    const jump=step*(size+1);
    for(let p=first;p<last;p+=jump)for(let f=p+step;f<p+jump;f++)if(P[f-step]<P[f])P[f]=P[f-step];
   }
 }
}
const INF=0x3fffffff;
function initial(q){
 const A=new Int32Array(q.S).fill(INF);
 for(let b=0;b<q.C;b++)A[q.V[b+1]-1]=q.W[b];
 return A;
}
function advance(q,T,A){
 const P=A.slice(),B=new Int32Array(q.S).fill(INF);prefix(q,P);
 const {A:aa,B:bb}=T,{C,W,V}=q;
 for(let c=0;c<C;c++){
   const o=c*C,wt=W[c],last=o+C;
   for(let z=o;z<last;z++){
    const f=P[aa[z]];if(f<B[bb[z]])B[bb[z]]=f;
   }
   for(let z=V[c];z<V[c+1];z++)if(B[z]<INF)B[z]+=wt;
 }
 return B;
}
function val(q,A){
 let n=INF;for(let b=0;b<q.C;b++)if(A[q.V[b]]<n)n=A[q.V[b]];return n;
}
function key(A,h){
 let x=2166136261,y=0;
 for(let i=0;i<A.length;i++){
  const b=A[i]===INF?-333:A[i]-h;x=Math.imul(x^b,16777619);y=(Math.imul(y,65521)+b)|0;
 }
 return x+":"+y;
}
function solve(h,k,max=400,printEvery=0){
 const q=setup(h,k),T=build(q);
 let A=initial(q);const o=[0],seen=new Map(),profiles=[],fp=[];
 for(let n=1;n<=max;n++){
   const f=val(q,A);o.push(f);
   const id=key(A,f),old=seen.get(id);
   if(old){const p=old.n;let equal=true;for(let i=0;i<A.length;i++)if(A[i]===INF?profiles[p][i]!==INF:profiles[p][i]===INF||A[i]-f!==profiles[p][i]-old.f){equal=false;break;}if(equal)return {h,k,columns:q.C,states:q.S,transitionPairs:q.C**2,start:p,period:n-p,gain:f-old.f,methods:"complete residual profile",values:o,profileKeys:[id,fp[p-1],key(A,0),key(profiles[p],0)]};}
   seen.set(id,{n,f});fp.push(key(A,0));profiles[n]=A;
   if(printEvery&&n%printEvery===0)notify([h,k,n,f,q.S]);
   A=advance(q,T,A);
 }
 return {h,k,columns:q.C,states:q.S,transitionPairs:q.C**2,values:o,unknown:true};
}

function pairReference(h,k,p,start,gain,known,L=null){
 const {C,D,H,W}=setup(h,k),Q=C*C,N=(L===null?start+p+1:L),minA=new Uint32Array(C),req=new Uint32Array(Q),B=k+1,pr=Array.from({length:h},(_,i)=>B**i);
 for(let b=0;b<C;b++){
  let t=0;for(let i=0;i<h;i++)t+=H[b*h+i]*pr[i];minA[b]=t;
  for(let c=0;c<C;c++){let t=0;for(let i=0;i<h;i++)t+=Math.max(0,H[b*h+i]-D[c*h+i])*pr[i];req[c*C+b]=b*C+t;}
 }
 let A=new Int32Array(Q).fill(INF),save=null;for(let b=0;b<C;b++)A[b*C]=W[b];
 let tests=0;const hit=[];
 for(let n=1;n<=N;n++){
  if(n===start+1)save=A.slice();
  if(n===start+p+1){if(!save)throw Error("reference checkpoint absent");for(let z=0;z<Q;z++)if(A[z]===INF?save[z]!==INF:save[z]===INF||A[z]-save[z]!==gain)throw Error(JSON.stringify({h,k,n,z,expected:save[z],actual:A[z]}));tests=Q;}
  const M=A.slice();
  for(let b=0;b<C;b++){
   const off=b*C;
   for(let i=0;i<h;i++){
     const st=pr[i],jump=st*B;
     for(let v=off;v<off+C;v+=jump)for(let f=v+jump-st-1;f>=v;f--)if(M[f+st]<M[f])M[f]=M[f+st];
   }
  }
  let f=INF;for(let b=0;b<C;b++)if(M[b*C+minA[b]]<f)f=M[b*C+minA[b]];
  hit.push(f);const g=n>=known.length?known[start+(n-start)%p]+Math.floor((n-start)/p)*gain:known[n];
  if(f!==g)throw Error(JSON.stringify({h,k,n,expected:g,f}));
  if(n===N)break;
  const E=A;E.fill(INF);
  for(let c=0;c<C;c++){
   const off=c*C,t=W[c];for(let z=off;z<off+C;z++){const d=M[req[z]];if(d<INF)E[z]=d+t;}
  }
  A=E;
 }
 return {h,k,widths:N,tests,weightChecks:hit.length,verified:true};
}


function blockSetup(q){
 const {h,k,C,D,H,U,V,S}=q,B=k+1;
 const l=[Math.ceil(h/3),Math.ceil((h-Math.ceil(h/3))/2)];l.push(h-l[0]-l[1]);
 const off=[0,l[0],l[0]+l[1]],rad=l.map(a=>B**a);
 const rows=rad.map(u=>new Uint32Array(u*C)),cols=rad.map(u=>new Uint32Array(u*C));
 for(let b=0;b<C;b++)for(let o=0;o<3;o++)for(let v=0;v<rad[o];v++){
  let a=o===0?V[b]:0,z=0,c=v,t=b*h+off[o];
  for(let i=0;i<l[o];i++){
   const j=c%B;c=Math.floor(c/B);a+=Math.min(H[t+i],j)*U[t+i];z+=Math.max(0,H[t+i]-j)*U[t+i];
  }
  rows[o][v*C+b]=a;cols[o][b*rad[o]+v]=z;
 }
 const M=new Uint32Array(S),reps=[];
 for(let b=0;b<C;b++){
  let r=0;for(let i=0;i<h;i++)r=r*B+D[b*h+i];
  if(b>r)continue;
  reps.push([b,r]);
  if(b===r)continue;
  for(let j=V[b];j<V[b+1];j++){
    let rem=j-V[b],z=V[r];
    for(let i=h-1;i>=0;i--){
      const d=Math.floor(rem/U[b*h+i]);rem-=d*U[b*h+i];z+=d*U[r*h+(h-1-i)];
    }
    M[j]=z;
  }
 }
 return {rad,rows,cols,M,reps};
}
function blockAdvance(q,T,A){
 const P=A.slice(),BB=new Int32Array(q.S).fill(INF);prefix(q,P);
 const {reps,rows,cols,rad,M}=T,[r0,r1,r2]=rad,[a0,a1,a2]=rows,[v0,v1,v2]=cols,{V,C,W}=q;
 for(const [c,rev] of reps){
  const cc0=c%r0,cc1=Math.floor(c/r0)%r1,cc2=Math.floor(c/(r0*r1));
  const A0=cc0*C,A1=cc1*C,A2=cc2*C;
  const X0=c*r0,X1=c*r1,X2=c*r2,start=V[c],end=V[c+1],wt=W[c];
  let b=0;
  for(let i=0;i<r2;i++){
   const a=start+v2[X2+i];
   for(let j=0;j<r1;j++){
    const d=a+v1[X1+j];
    for(let k=0;k<r0;k++,b++){
     const idx=d+v0[X0+k],f=P[a0[A0+b]+a1[A1+b]+a2[A2+b]];
     if(f<BB[idx])BB[idx]=f;
    }
   }
  }
  if(rev===c){for(let j=start;j<end;j++)if(BB[j]<INF)BB[j]+=wt;}
  else for(let j=start;j<end;j++)if(BB[j]<INF)BB[M[j]]=(BB[j]+=wt);
 }
 return BB;
}
function blockSolve(h,k,max=160,printEvery=10){
 const q=setup(h,k),T=blockSetup(q);let A=initial(q);const o=[0],seen=new Map(),profiles=[],fp=[];
 for(let n=1;n<=max;n++){
   const f=val(q,A);o.push(f);const id=key(A,f),old=seen.get(id);
   if(old){const p=old.n;let equal=true;for(let i=0;i<A.length;i++)if(A[i]===INF?profiles[p][i]!==INF:profiles[p][i]===INF||A[i]-f!==profiles[p][i]-old.f){equal=false;break;}if(equal)return {h,k,columns:q.C,states:q.S,transitionPairs:q.C*T.reps.length,blockRadices:T.rad,start:p,period:n-p,gain:f-old.f,methods:"blocked symmetric complete residual profile",values:o,profileKeys:[id,fp[p-1],key(A,0),key(profiles[p],0)]};}
   seen.set(id,{n,f});fp.push(key(A,0));profiles[n]=A;
   if(printEvery&&n%printEvery===0)notify(["blocked",h,k,n,f,q.S]);
   A=blockAdvance(q,T,A);
 }
 return {h,k,columns:q.C,states:q.S,values:o,unknown:true};
}


function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;return b===0n?a:gcd(b,a%b);}
function frac(h){
 let a=0n,b=1n,p=0n,s=0n,A=[0n,1n],P=[0n,0n];
 for(let i=1;i<=h;i++){[a,b]=[b,-3n*b-a];[p,s]=[s,1n-3n*s-p];A.push(b);P.push(s);}
 const den=A[h+1],num=-P[h+1];const zz=A.map((a,i)=>a*num+P[i]*den).slice(1,h+1);
 let g=zz.reduce((u,v)=>gcd(u,v),den),D=den/g,W=zz.map(z=>z/g);if(D<0n){D=-D;W=W.map(x=>-x);}
 let N=W.reduce((a,b)=>a+b),d=gcd(N,D);return {h,D,W,frac:[N/d,D/d]};
}
function resPeriod(h){
 const n=h+1;let p=1;
 if(n%2===0)p=3;
 if(n%3===0)p=p===1?4:12;
 if(n%5===0)p*=5;
 return p;
}


function lucas(h){
 const N=h+1,L=[2n,1n];while(L.length<=N)L.push(L.at(-1)+L.at(-2));
 const value=i=>i>=0?L[i]:(i&1?-L[-i]:L[-i]);const D=L[N];
 const W=Array.from({length:N+1},(_,i)=>(D-(i&1?-1n:1n)*value(N-2*i))/5n);
 const G=(N%3===0?(N%2===0?2:4):1)*(N%4===2?3:1);
 return {N,D,W,G,period:resPeriod(h),q:D/BigInt(G)};
}
function correction(i,j,s){
 const r6=i%6;
 if(s===2){const z=[0,1,1,0,-1,-1][r6];return BigInt(j&1?-z:z);}
 if(s===4){const a=[3,-1,-1,-1],b=[-1,-1,3,-1];return BigInt(r6===1?a[j%4]:r6===2?b[j%4]:r6===4?-b[j%4]:r6===5?-a[j%4]:0);}
 if(s===3){const z=[2,-1,-1][j%3];return BigInt(i%4===1?z:i%4===3?-z:0);}
 return 0n;
}
function template(h,k){
 const {N,D,W,G,period}=lucas(h),g=gcd(k,D),d=Number(D/g);
 if(d>60||period%d!==0)return null;
 const s2=d%4===0?4:d%2===0?2:1,s3=d%3===0?3:1;
 if(s2*s3!==d)throw Error("incompatible Lucas gcd");
 const a=k/g, target=Number(a*W[1]%BigInt(d));
 const r2=s2===1?[0]:s2===2?[1]:[-1,1],r3=s3===1?[0]:[-1,1];
 let m2=0,m3=0,ok=false;
 for(const u of r2)for(const v of r3)if((u*s3+v*s2-target)%d===0){m2=u;m3=v;ok=true;}
 if(!ok)throw Error("residue unsolved");
 const X=Array.from({length:N+1},(_,i)=>Array.from({length:d},(_,j)=>{
  const t=a*W[i]+BigInt(m2*s3)*correction(i,j,s2)+BigInt(m3*s2)*correction(i,j,s3);
  if(t%BigInt(d)!==0n)throw Error(JSON.stringify({h,k:String(k),i,j,den:d,res:String(t)}));
  return t/BigInt(d);
 }));
 for(let i=1;i<N;i++)for(let j=0;j<d;j++){
  const S=X[i][j]+X[i-1][j]+X[i+1][j]+X[i][(j+d-1)%d]+X[i][(j+1)%d];
  if(X[i][j]<0n||X[i][j]>k||S!==k)throw Error(JSON.stringify({h,k:String(k),i,j,reached:String(S)}));
 }
 for(let i=0;i<d;i++)if(X[0][i]||X[N][i])throw Error("boundary nonzero");
 for(let t=1;t<d;t++)if(d%t===0&&X.every(r=>r.every((v,j)=>v===r[j%t])))throw Error("wrong least period");
 return X.slice(1,-1);
}
function lucasControls(max=300){
 const totals={max,thresholds:0,weightsCompared:0,certifiedFixtures:0,cells:0,leastPeriods:{}};
 for(let h=1;h<=max;h++){
  const x=lucas(h),y=frac(h);
  if(x.D!==y.D||x.W.length!==h+2||!x.W.slice(1,-1).every((a,i)=>a===y.W[i])||gcd(x.D,BigInt(x.period))!==BigInt(x.G))throw Error("closed form or gcd disagrees");
  totals.thresholds++;totals.weightsCompared+=h;
  for(let d=1;d<=x.G;d++)if(x.G%d===0)for(let a=1;a<=2*d;a++)if(gcd(BigInt(a),BigInt(d))===1n){
   const k=x.D/BigInt(d)*BigInt(a),Z=template(h,k);
   if(!Z||Z[0].length!==d)throw Error("denominator bug");
   totals.certifiedFixtures++;totals.cells+=h*d;totals.leastPeriods[d]=(totals.leastPeriods[d]??0)+1;
  }
 }
 return totals;
}


function polyTrim(A){while(A.length>1&&A.at(-1)===0n)A.pop();return A;}
function monicQuotient(A,B){
 const W=A.slice(),z=Array(A.length-B.length+1).fill(0n);
 for(let i=A.length-1;i>=B.length-1;i--){const a=W[i],k=i-(B.length-1);z[k]=a;if(a)for(let j=0;j<B.length;j++)W[k+j]-=a*B[j];}
 if(W.some(x=>x!==0n))throw Error("nonexact cyclotomic division");return polyTrim(z);
}
function resonanceControls(maxHeight=120,maxP=120){
 let tests=0,zeros=0,coords=0;const Phi=[null],resonant={};
 for(let p=1;p<=maxP;p++){
  let a=Array(p+1).fill(0n);a[0]=-1n;a[p]=1n;
  for(let d=1;d<p;d++)if(p%d===0)a=monicQuotient(a,Phi[d]);Phi[p]=a;
  const deg=a.length-1,one=Array(deg).fill(0n),none=Array(deg).fill(0n);one[0]=1n;
  let u=none,v=one;
  for(let h=1;h<=maxHeight;h++){
   const high=v[deg-1],low=v[0],x=v.map((t,i)=>t+(i?v[i-1]:0n)+(i+1<deg?v[i+1]:0n)-high*a[i]-low*a[i+1]/a[0]-u[i]);
   const zero=x.every(a=>a===0n),N=h+1;
   const predicted=p===3?N%2===0:p===2||p===4?N%3===0:p===5&&N%5===0;
   if(zero!==predicted)throw Error(JSON.stringify({h,p,zero}));
   tests++;coords+=deg;if(zero){zeros++;resonant[p]=(resonant[p]??0)+1;}
   [u,v]=[v,x];
  }
 }
 return {maxHeight,maxP,tests,zeros,coords,resonant};
}


function bruteGrid(h,n,k){
 const N=h*n,adj=Array.from({length:N},(_,v)=>{
  const i=Math.floor(v/n),j=v%n;return [v,...(i?[v-n]:[]),...(i+1<h?[v+n]:[]),...(j?[v-1]:[]),...(j+1<n?[v+1]:[])];
 });
 const chosen=Array(N).fill(0),last=adj.map(a=>Math.max(...a)),need=Array(N).fill(0),dom=Array(N).fill(0);
 let upper=k*N,nodes=0,witness=null;
 function rec(i,c){
  if(c>=upper)return;nodes++;
  if(i===N){upper=c;witness=chosen.slice();return;}
  for(let a=0;a<=k;a++){
   chosen[i]=a;for(const x of adj[i])dom[x]+=a;
   if(adj[i].every(x=>last[x]>i||dom[x]>=k))rec(i+1,c+a);
   for(const x of adj[i])dom[x]-=a;
  }
 }
 rec(0,0);
 return{h,n,k,upper,nodes,witness};
}
function bruteControls(){
 const r=[];
 for(let h=1;h<=3;h++)for(let n=h;n<=Math.floor(12/h);n++)for(let k=1;k<=4;k++){
   const x=bruteGrid(h,n,k),t=solve(h,k,n),z=t.values[n]??t.values[t.start+(n-t.start)%t.period]+Math.floor((n-t.start)/t.period)*t.gain;
   if(x.upper!==z)throw Error(JSON.stringify({h,n,k,b:x.upper,d:z}));
   if(x.witness){const a=x.witness;if(a.reduce((u,v)=>u+v)!==z)throw Error("bad brute witness");}
   r.push(x);
 }
 return r;
}


function scalar(z){
 const {start,p:alt,period:p,gain:g,values:v}=z;if(!p)return z;
 const value=n=>v[n]??v[start+(n-start)%p]+Math.floor((n-start)/p)*g;
 let d=p,s=g;
 for(let a=1;a<=p;a++)if(p%a===0&&g*a%p===0){const u=g*a/p;let ok=true;for(let j=start;j<start+p;j++)if(value(j+a)-value(j)!==u){ok=false;break;}if(ok){d=a;s=u;break;}}
 let onset=start;
 while(onset>1&&value(onset-1+d)-value(onset-1)===s)onset--;
 const tail=Array.from({length:d},(_,i)=>value(onset+i)),prefix=Array.from({length:onset-1},(_,i)=>value(i+1));
 const all=prefix.concat(tail);
 // Search for a single rounded affine rule on the stable residues; list finite exceptions only when exact there.
 let best=null,lo=Math.min(...tail.map((v,i)=>d*v-s*(onset+i))),hi=Math.max(...tail.map((v,i)=>d*v-s*(onset+i)))+d-1;
 for(let b=lo;b<=hi;b++){
   let err=0;for(let j=onset;j<onset+d;j++)if(Math.floor((s*j+b)/d)!==value(j))err++;
   const ex=[];for(let j=1;j<onset;j++){const v=value(j)-Math.floor((s*j+b)/d);if(v)ex.push([j,v]);}
   if(!best||err<best.residueErrors||err===best.residueErrors&&ex.length<best.exceptions.length)best={offset:b,residueErrors:err,exceptions:ex};
 }
 return {h:z.h,k:z.k,onset,period:d,gain:s,prefix,tail,rounded:best,lastExact:v.length-1,states:z.states,profileStart:start,profilePeriod:p};
}


const mode=process.argv[2],args=process.argv.slice(3).map(Number);
function send(z){console.log(JSON.stringify(z));}
if(mode==="lucas"){send(lucasControls(args[0]??300));}
else if(mode==="resonance"){send(resonanceControls(args[0]??150,args[1]??150));}
else if(mode==="brute"){const R=bruteControls();send({fixtures:R.length,nodes:R.reduce((a,b)=>a+b.nodes,0)});}
else if(["dense","blocked","pair"].includes(mode)){
 const [h,k,max=300]=args;if(![h,k,max].every(Number.isSafeInteger)||h<1||k<1||max<1)throw Error("positive integers required");
 if(mode==="dense") {const x=solve(h,k,max);send({...x,scalar:scalar(x)});}
 if(mode==="blocked") {const x=blockSolve(h,k,max,0);send({...x,scalar:scalar(x)});}
 if(mode==="pair"){
  const fs=require("node:fs"),path=require("node:path"),R=JSON.parse(fs.readFileSync(path.join(__dirname,"results.json"),"utf8"));
  const z=R.profiles.find(r=>r.h===h&&r.k===k);if(!z||!z.period)throw Error("missing fixed-pair receipt");
  send(pairReference(h,k,z.period,z.start,z.gain,z.values,args.length>=3?max:null));
 }
}
else throw Error("usage: node verify.js dense|blocked|pair h k [max] | lucas [maxHeight] | resonance [height period] | brute");
