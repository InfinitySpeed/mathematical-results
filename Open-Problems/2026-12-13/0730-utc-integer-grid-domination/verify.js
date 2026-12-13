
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



function critical(z,stepLimit=2500000){
 const {h,k,start,period:p,gain:g}=z,q=setup(h,k),T=build(q);
 let aa=initial(q),J=new Int32Array(q.S).fill(INF);
 for(let n=1;n<start+p;n++){if(n>=start)for(let i=0;i<aa.length;i++)if(aa[i]<INF)J[i]=Math.min(J[i],p*aa[i]-g*n);if(n+1<start+p)aa=advance(q,T,aa);}
 if(J.some(a=>a===INF))throw Error("critical potential absent");
 const P=J.slice();prefix(q,P);
 const {C,W,V,D,H,U,S}=q,A=Array.from({length:S},()=>[]),R=Array.from({length:S},()=>[]);
 const cmp={pairs:0,edges:0};
 for(let c=0;c<C;c++)for(let b=0;b<C;b++){
  const i=c*C+b,dst=T.B[i],u=P[T.A[i]],delta=u+p*W[c]-g-J[dst];if(delta<0)throw Error("invalid potential");
  if(delta)continue;
  cmp.pairs++;
  const src=V[b],off=b*h,lim=Array.from({length:h},(_,j)=>Math.min(D[c*h+j],H[off+j]));
  function visit(j,s){
   if(j===h){if(J[s]===u){A[s].push(dst);R[dst].push(s);if(++cmp.edges>stepLimit)throw Error("critical graph cap");}return;}
   for(let v=0;v<=lim[j];v++)visit(j+1,s+v*U[off+j]);
  }
  visit(0,src);
 }
 const seen=new Uint8Array(S),finish=[];
 for(let i=0;i<S;i++)if(!seen[i]){
   const st=[[i,0]];seen[i]=1;
   while(st.length){const top=st.at(-1),v=top[0];if(top[1]<A[v].length){const w=A[v][top[1]++];if(!seen[w]){seen[w]=1;st.push([w,0]);}}
    else{finish.push(v);st.pop();}}
 }
 const color=new Int32Array(S).fill(-1),cyclic=[];let scc=0,steps=0;
 const colOf=v=>{let l=0,r=C;while(l+1<r){const m=(l+r)>>>1;if(V[m]<=v)l=m;else r=m;}return l;};
 for(let j=finish.length-1;j>=0;j--){
  const v=finish[j];if(color[v]>=0)continue;
  const group=[v];color[v]=scc;
  for(let t=0;t<group.length;t++)for(const w of R[group[t]])if(color[w]<0){color[w]=scc;group.push(w);}
  if(group.length>1||A[v].includes(v)){
   const inner=v=>A[v].filter(w=>color[w]===scc),m=group.reduce((a,v)=>a+inner(v).length,0),simple=m===group.length;
   let word=null,Wt=null;
   if(simple){let s=v,path=[];do{path.push(s);s=inner(s)[0];}while(s!==v);if(path.length!==group.length)throw Error("wrong cycle");word=path.map(s=>colOf(s));Wt=word.reduce((a,c)=>a+W[c],0);if(p*Wt!==g*group.length)throw Error("cycle weight mismatch");}

   const simpleCycles=[],lim=2500000;
   let complete=true;const touched=new Uint8Array(S),ids=group.slice().sort((a,b)=>a-b);
   function emit(path){
    const labels=path.map(colOf),total=labels.reduce((a,c)=>a+W[c],0),L=labels.length;
    if(p*total!==g*L)throw Error("bulk word incorrect weight");
    for(let j=0;j<L;j++)for(let i=0;i<h;i++){
     const a=labels[(j+L-1)%L]*h,b=labels[j]*h,c=labels[(j+1)%L]*h;
     if(D[a+i]+D[b+i]+D[c+i]+(i?D[b+i-1]:0)+(i+1<h?D[b+i+1]:0)<k)throw Error("literal bulk infeasibility");
    }
    simpleCycles.push({length:L,labels,weight:total});
   }
   function walk(s,t,path){
    if(++steps>lim){complete=false;return;}
    touched[t]=1;path.push(t);
    for(const f of inner(t)){
      if(f<s)continue;
      if(f===s)emit(path);
      else if(!touched[f]&&complete)walk(s,f,path);
    }
    path.pop();touched[t]=0;
   }
   if(simple)emit(word.map((_,j)=>{let t=v;while(j-->0)t=inner(t)[0];return t;}));
   else if(group.length<=220)for(const z of ids){if(!complete)break;walk(z,z,[]);}
   else complete=false;
   cyclic.push({n:group.length,m,simple,word,Wt,simpleCycles,complete,internalAdjacency:ids.map(v=>[v,colOf(v),inner(v)])});

  }
  scc++;
 }
 return {h,k,g,p,states:S,tightPairs:cmp.pairs,tightEdges:cmp.edges,components:scc,cyclic};
}

function minResidueDefect(z,word,bound=26,mod=26,res=13,cap=180000000){
 const {h,k,start,period:p,gain:g}=z,q=setup(h,k),T=blockSetup(q);
 let A=initial(q),J=new Int32Array(q.S).fill(INF);
 for(let n=1;n<start+p;n++){if(n>=start)for(let i=0;i<A.length;i++)if(A[i]<INF)J[i]=Math.min(J[i],p*A[i]-g*n);if(n+1<start+p)A=blockAdvance(q,T,A);}
 const {C,S,V,H,D,W,U}=q,{cols,rows,rad}=T,[r0,r1,r2]=rad;
 const colOf=v=>{let a=0,b=C;while(a+1<b){const m=(a+b)>>>1;if(V[m]<=v)a=m;else b=m;}return a;};
 const guards=Array.from({length:h},(_,i)=>4<<(3*i)).reduce((a,b)=>a|b,0),pack=new Uint32Array(C);
 for(let c=0;c<C;c++)for(let i=0;i<h;i++)pack[c]|=D[c*h+i]<<(3*i);
 function successor(b,c){return V[c]+cols[0][c*r0+b%r0]+cols[1][c*r1+Math.floor(b/r0)%r1]+cols[2][c*r2+Math.floor(b/(r0*r1))];}
 let b=word[0],a=word.at(-1),s=V[b];for(let i=0;i<h;i++)s+=Math.max(0,H[b*h+i]-D[a*h+i])*U[b*h+i];
 for(let i=0,t=s;i<word.length;i++){
  const b=word[i],c=word[(i+1)%word.length],v=successor(b,c);
  if(p*W[c]-g+J[t]-J[v]!==0)throw Error("base is not critical");t=v;
 }

 const P=J.slice();prefix(q,P);
 const nearB=Array.from({length:C},()=>[]);let pairs=0;
 for(let c=0;c<C;c++){
   const A0=(c%r0)*C,A1=(Math.floor(c/r0)%r1)*C,A2=Math.floor(c/(r0*r1))*C,t=p*W[c]-g;
   const cols0=c*r0,cols1=c*r1,cols2=c*r2,start=V[c];
   let b=0;
   for(let z=0;z<r2;z++){
    const a=start+cols[2][cols2+z];
    for(let y=0;y<r1;y++){
     const x=a+cols[1][cols1+y];
     for(let v=0;v<r0;v++,b++){
      const target=x+cols[0][cols0+v],m=P[rows[0][A0+b]+rows[1][A1+b]+rows[2][A2+b]];
      const cost=t+m-J[target];if(cost<0)throw Error("negative reduced cost at pair filter");
      if(cost<=bound){nearB[b].push(c,target);pairs++;}
     }
    }
   }
 }
 const INF8=255,dd=new Uint8Array(S*mod).fill(INF8),pre=new Int32Array(S*mod).fill(-1),startID=s*mod,target=startID+res,lists=Array.from({length:bound+1},()=>[]);
 const M=new Map();let visited=0,probes=0,near=0,loaded=0;dd[startID]=0;lists[0].push(startID);
 function loads(t){
  if(M.has(t))return M.get(t);
  const c0=colOf(t);let d=0,j=t-V[c0];for(let i=h-1;i>=0;i--){const a=Math.floor(j/U[c0*h+i]);j-=a*U[c0*h+i];d|=a<<(3*i);}
  const L=[],B=nearB[c0];loaded++;
  for(let j=0;j<B.length;j+=2){const c=B[j];
   if((((pack[c]+guards-d)&guards)>>>0)!==(guards>>>0))continue;
   if(++probes>cap)throw Error("defect adjacency budget");
   const v=B[j+1],r=p*W[c]-g+J[t]-J[v];
   if(r<0)throw Error("negative reduced cost");if(r<=bound){L.push(v,r);near++;}
  }
  M.set(t,L);return L;
 }
 let cost=null,path=null;
 outer:for(let cost0=0;cost0<=bound;cost0++){
  const L=lists[cost0];
  for(let i=0;i<L.length;i++){
   const x=L[i];if(dd[x]!==cost0)continue;visited++;
   if(x===target){cost=cost0;break outer;}
   const b=Math.floor(x/mod),res=(x%mod+1)%mod,R=loads(b);
   for(let j=0;j<R.length;j+=2){
    const y=R[j]*mod+res,cost1=cost0+R[j+1];
    if(cost1<=bound&&cost1<dd[y]){dd[y]=cost1;pre[y]=x;lists[cost1].push(y);}
   }
  }
 }
 if(cost!==null){
   path=[];let v=target;while(v!==startID){path.push(colOf(Math.floor(v/mod)));v=pre[v];if(v<0)throw Error("broken path");}
   path.reverse();
   const n=path.length,total=path.reduce((a,x)=>a+W[x],0);
   if(n%mod!==res||p*total-g*n!==cost)throw Error("cycle deficient");
   for(let j=0;j<n;j++)for(let i=0;i<h;i++){
     const a=path[(j+n-1)%n]*h,b=path[j]*h,c=path[(j+1)%n]*h;
     if(D[a+i]+D[b+i]+D[c+i]+(i?D[b+i-1]:0)+(i+1<h?D[b+i+1]:0)<k)throw Error("independent literal repair infeasible");
   }
 }
 return {h,k,mod,res,bound,pairs,visited,probes,near,loaded,cost,path};
}

function patchHalf(z){
 const {h,k}=z,q=setup(h,k),w=z.cyclic[0].word;const p=w.length/2;if(!Number.isInteger(p))throw Error("odd bulk word");
 function chk(X,i,j){const n=X.length;
  return X[j][i]+(i?X[j][i-1]:0)+(i+1<h?X[j][i+1]:0)+X[(j+n-1)%n][i]+X[(j+1)%n][i];
 }
 const output=[];
 for(let a=0;a<w.length;a++){
  const base=Array.from({length:p},(_,j)=>Array.from(q.D.slice(w[(a+j)%w.length]*h,w[(a+j)%w.length]*h+h)));
  const bad=[];for(let j=0;j<p;j++)for(let i=0;i<h;i++){const c=chk(base,i,j);if(c<k)bad.push([i,j,k-c]);}
  const rel=Array.from({length:p},(_,j)=>j).filter(j=>bad.some(([i,t])=>j===t||j===(t+1)%p||j===(t+p-1)%p)).flatMap(j=>Array.from({length:h},(_,i)=>[i,j])).filter(([i,j])=>base[j][i]<k);
  let min=100,witness=null;
  function fit(X,cap,use,start){
   if(bad.every(([i,j])=>chk(X,i,j)>=k)){witness=use.slice();return true;}
   if(!cap)return false;
   for(let z=start;z<rel.length;z++){
    const [i,j]=rel[z];if(X[j][i]>=k)continue;
    X[j][i]++;use.push([i,j]);if(fit(X,cap-1,use,z))return true;use.pop();X[j][i]--;
   }
   return false;
  }
  for(let b=0;b<=5;b++){if(fit(base.map(v=>v.slice()),b,[],0)){min=b;break;}}
  output.push({a,bad,min,witness});
 }
 const best=Math.min(...output.map(x=>x.min));return {h,k,p,best,output};
}

function search13(bulk,defect,attempts=72,iters=180000){
 const h=8,n=13,k=2,N=h*n,goal=47,q=setup(h,k),neigh=Array.from({length:N},(_,v)=>{
  const j=Math.floor(v/h),i=v%h;return [v,((j+1)%n)*h+i,((j+n-1)%n)*h+i,...(i?[v-1]:[]),...(i+1<h?[v+1]:[])];
 });
 const X=new Uint8Array(N),D=new Uint8Array(N),def=a=>a<2?2-a:0,seeds=[];
 for(const w of [bulk,defect])for(let a=0;a<w.length;a++){
  const z=[];for(let j=0;j<n;j++)for(let i=0;i<h;i++)z.push(q.D[w[(a+j)%w.length]*h+i]);seeds.push(z);
 }
 let rng=378926451,best=999,arg=null,done=0,steps=0;
 function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)/4294967296;}
 function pick(n){return Math.floor(rand()*n);}
 function init(s){
  X.set(s);let tot=X.reduce((a,b)=>a+b,0);while(tot!==goal){const i=pick(N);if(tot<goal&&X[i]<2){X[i]++;tot++;}else if(tot>goal&&X[i]){X[i]--;tot--;}}
  for(let i=0;i<N;i++){D[i]=neigh[i].reduce((a,v)=>a+X[v],0);}
  return D.reduce((a,b)=>a+def(b),0);
 }
 function change(a,b){
  let delta=0;for(const x of neigh[a]){delta+=def(D[x]-1)-def(D[x]);D[x]--;}
  for(const x of neigh[b]){delta+=def(D[x]+1)-def(D[x]);D[x]++;}
  X[a]--;X[b]++;return delta;
 }
 for(let r=0;r<attempts;r++){
   const initSeed=(r<seeds.length||arg===null)?seeds[r%seeds.length]:arg;
   let f=init(initSeed);done++;
   for(let z=0;z<iters;z++){
    steps++;
    if(f<best){best=f;arg=[...X];if(!best)return {attempts:done,steps,best,witness:arg};}
    let b=pick(N);
    if(f&&rand()<0.83){let t=pick(N);while(D[t]>=2)t=(t+1)%N;const A=neigh[t];b=A[pick(A.length)];}
    if(X[b]>=2)continue;
    let a=pick(N);while(X[a]===0||a===b)a=pick(N);
    const m=change(a,b);
    const phase=(z%60000)/60000,T=1.05*(1-phase)+0.15; 
    if(m<=0||rand()<Math.exp(-m/T))f+=m;else change(b,a);
   }
 }
 return{attempts:done,steps,best,witness:null,near:arg};
}

function allResidueDefects(z,word,bound=26,mod=26,res=13,cap=180000000){
 const {h,k,start,period:p,gain:g}=z,q=setup(h,k),T=blockSetup(q);
 let A=initial(q),J=new Int32Array(q.S).fill(INF);
 for(let n=1;n<start+p;n++){if(n>=start)for(let i=0;i<A.length;i++)if(A[i]<INF)J[i]=Math.min(J[i],p*A[i]-g*n);if(n+1<start+p)A=blockAdvance(q,T,A);}
 const {C,S,V,H,D,W,U}=q,{cols,rows,rad}=T,[r0,r1,r2]=rad;
 const colOf=v=>{let a=0,b=C;while(a+1<b){const m=(a+b)>>>1;if(V[m]<=v)a=m;else b=m;}return a;};
 const guards=Array.from({length:h},(_,i)=>4<<(3*i)).reduce((a,b)=>a|b,0),pack=new Uint32Array(C);
 for(let c=0;c<C;c++)for(let i=0;i<h;i++)pack[c]|=D[c*h+i]<<(3*i);
 function successor(b,c){return V[c]+cols[0][c*r0+b%r0]+cols[1][c*r1+Math.floor(b/r0)%r1]+cols[2][c*r2+Math.floor(b/(r0*r1))];}
 let b=word[0],a=word.at(-1),s=V[b];for(let i=0;i<h;i++)s+=Math.max(0,H[b*h+i]-D[a*h+i])*U[b*h+i];
 for(let i=0,t=s;i<word.length;i++){
  const b=word[i],c=word[(i+1)%word.length],v=successor(b,c);
  if(p*W[c]-g+J[t]-J[v]!==0)throw Error("base is not critical");t=v;
 }

 const P=J.slice();prefix(q,P);
 const nearB=Array.from({length:C},()=>[]);let pairs=0;
 for(let c=0;c<C;c++){
   const A0=(c%r0)*C,A1=(Math.floor(c/r0)%r1)*C,A2=Math.floor(c/(r0*r1))*C,t=p*W[c]-g;
   const cols0=c*r0,cols1=c*r1,cols2=c*r2,start=V[c];
   let b=0;
   for(let z=0;z<r2;z++){
    const a=start+cols[2][cols2+z];
    for(let y=0;y<r1;y++){
     const x=a+cols[1][cols1+y];
     for(let v=0;v<r0;v++,b++){
      const target=x+cols[0][cols0+v],m=P[rows[0][A0+b]+rows[1][A1+b]+rows[2][A2+b]];
      const cost=t+m-J[target];if(cost<0)throw Error("negative reduced cost at pair filter");
      if(cost<=bound){nearB[b].push(c,target);pairs++;}
     }
    }
   }
 }
 const INF8=255,dd=new Uint8Array(S*mod).fill(INF8),pre=new Int32Array(S*mod).fill(-1),startID=s*mod,target=startID+res,lists=Array.from({length:bound+1},()=>[]);
 const M=new Map();let visited=0,probes=0,near=0,loaded=0;dd[startID]=0;lists[0].push(startID);
 function loads(t){
  if(M.has(t))return M.get(t);
  const c0=colOf(t);let d=0,j=t-V[c0];for(let i=h-1;i>=0;i--){const a=Math.floor(j/U[c0*h+i]);j-=a*U[c0*h+i];d|=a<<(3*i);}
  const L=[],B=nearB[c0];loaded++;
  for(let j=0;j<B.length;j+=2){const c=B[j];
   if((((pack[c]+guards-d)&guards)>>>0)!==(guards>>>0))continue;
   if(++probes>cap)throw Error("defect adjacency budget");
   const v=B[j+1],r=p*W[c]-g+J[t]-J[v];
   if(r<0)throw Error("negative reduced cost");if(r<=bound){L.push(v,r);near++;}
  }
  M.set(t,L);return L;
 }
 const answer=Array(mod).fill(null);let todo=mod;
 outer:for(let cost0=0;cost0<=bound;cost0++){
  const L=lists[cost0];
  for(let i=0;i<L.length;i++){
   const x=L[i];if(dd[x]!==cost0)continue;visited++;
   if(Math.floor(x/mod)===s&&!answer[x%mod]){answer[x%mod]={cost:cost0,id:x};if(--todo===0)break outer;}
   const b=Math.floor(x/mod),res=(x%mod+1)%mod,R=loads(b);
   for(let j=0;j<R.length;j+=2){
    const y=R[j]*mod+res,cost1=cost0+R[j+1];
    if(cost1<=bound&&cost1<dd[y]){dd[y]=cost1;pre[y]=x;lists[cost1].push(y);}
   }
  }
 }

 const out=answer.map((a,r)=>{
  if(!a)return null;const path=[];let v=a.id;while(v!==startID){path.push(colOf(Math.floor(v/mod)));v=pre[v];if(v<0)throw Error("broken path");}
  path.reverse();const n=path.length,total=path.reduce((a,x)=>a+W[x],0);
  if(n%mod!==r||p*total-g*n!==a.cost)throw Error("cycle deficient");
  for(let j=0;j<n;j++)for(let i=0;i<h;i++){
     const a=path[(j+n-1)%n]*h,b=path[j]*h,c=path[(j+1)%n]*h;
     if(D[a+i]+D[b+i]+D[c+i]+(i?D[b+i-1]:0)+(i+1<h?D[b+i+1]:0)<k)throw Error("literal repair infeasible");
  }
  return {r,weight:total,length:n,cost:a.cost,path};
 });
 return {h,k,mod,res,bound,pairs,visited,probes,near,loaded,out};
}


function composeResidueControls(A,bulk){
 const q=setup(8,2),cycle=[...bulk.slice(1),bulk[0]],K=26,d=Array(K).fill(1e9),L=Array(K).fill(1e9),W=Array(K).fill(null),edges=A.out.filter(z=>z&&z.r!==0);
 d[0]=L[0]=0;W[0]=[];
 for(let z=0;z<K;z++){let change=false;for(let i=0;i<K;i++)if(W[i])for(const e of edges){const j=(i+e.r)%K,c=d[i]+e.cost,n=L[i]+e.length;if(c<d[j]||c===d[j]&&n<L[j]){d[j]=c;L[j]=n;W[j]=W[i].concat(e.r);change=true;}}if(!change)break;}
 const out=Array.from({length:K},(_,r)=>{const lo=((-46*r%13)+13)%13;return{r,cost:d[r],base:lo,excess:(d[r]-lo)/13,length:L[r],components:W[r]};});
 const literal=[];
 for(const a of out)for(const m of a.r===0?[1,2]:[0,1]){
  const w=a.components.flatMap(r=>A.out[r].path).concat(...Array.from({length:m},()=>cycle)),n=w.length;let S=0,mi=Infinity;
  for(let j=0;j<n;j++){const c=w[j],l=w[(j+n-1)%n],r=w[(j+1)%n];S+=q.W[c];for(let z=0;z<8;z++)mi=Math.min(mi,q.D[c*8+z]+q.D[l*8+z]+q.D[r*8+z]+(z?q.D[c*8+z-1]:0)+(z<7?q.D[c*8+z+1]:0));}
  if(n%26!==a.r||mi<2||S!==Math.ceil(46*n/13)+a.excess)throw Error("literal composition mismatch");literal.push({residue:a.r,n,weight:S,minimumNeighborhood:mi});
 }
 return {out,literal};
}

const mode=process.argv[2],args=process.argv.slice(3).map(Number);
function send(z){console.log(JSON.stringify(z));}
if(mode==="lucas"){send(lucasControls(args[0]??300));}
else if(mode==="resonance"){send(resonanceControls(args[0]??150,args[1]??150));}
else if(mode==="brute"){const R=bruteControls();send({fixtures:R.length,nodes:R.reduce((a,b)=>a+b.nodes,0)});}
else if(mode==="width9"){
 const z=blockSolve(9,2,41,0);
 if(z.start!==38||z.period!==3||z.gain!==12||z.states!==450410||z.values.length!==42||z.values[10]!==42||z.values[20]!==82||z.values[30]!==122||z.values[40]!==162)throw Error("height-nine immutable checkpoint mismatch");
 send({...z,scalar:scalar(z)});
}
else if(["bulk","defect","patch","search13","allres","compose"].includes(mode)){
 const fs=require("node:fs"),path=require("node:path"),R=JSON.parse(fs.readFileSync(path.join(__dirname,"results.json"),"utf8"));
 if(mode==="bulk"){const [h,k]=args,z=R.profiles.find(r=>r.h===h&&r.k===k);if(!z||!z.period)throw Error("missing fixed-pair receipt");send(critical(z));}
 else{const z=R.profiles.find(r=>r.h===8&&r.k===2),b=R.bulkCriticalComponents.find(r=>r.h===8&&r.k===2);if(mode==="patch")send(patchHalf(b));else if(mode==="search13")send(search13(b.cyclic[0].word,R.cylinderOddDefect.path));else if(mode==="allres") send(allResidueDefects(z,b.cyclic[0].word,13,26,13,450000000));else if(mode==="compose")send(composeResidueControls(R.cylinderAllResidueWitnesses,b.cyclic[0].word));else send(minResidueDefect(z,b.cyclic[0].word,13,26,13,450000000));}
}
else if(["dense","blocked","pair"].includes(mode)){
 const [h,k,max=300]=args;if(![h,k,max].every(Number.isSafeInteger)||h<1||k<1||max<1||(k+1)**h>25000)throw Error("positive integers and a bounded state alphabet required");
 if(mode==="dense") {const x=solve(h,k,max);send({...x,scalar:scalar(x)});}
 if(mode==="blocked") {const x=blockSolve(h,k,max,0);send({...x,scalar:scalar(x)});}
 if(mode==="pair"){
  const fs=require("node:fs"),path=require("node:path"),R=JSON.parse(fs.readFileSync(path.join(__dirname,"results.json"),"utf8"));
  const z=R.profiles.find(r=>r.h===h&&r.k===k);if(!z||!z.period)throw Error("missing fixed-pair receipt");
  send(pairReference(h,k,z.period,z.start,z.gain,z.values,args.length>=3?max:null));
 }
}
else throw Error("usage: node verify.js dense|blocked|pair h k [max] | lucas [maxHeight] | resonance [height period] | brute | bulk h k | patch | defect | search13 | allres | compose | width9");
