const check=x=>{if(!x)throw Error("check failed");};
const pc=m=>m?1+pc(m&(m-1)):0;
const parse=s=>s.split(',').map(Number);
function gen(w){
 const masks=Array.from({length:(1<<w)-1},(_,m)=>m);
 const cache=new Map();
 function next(s,M,end){
  const A=parse(s),p=Array.from({length:2*w},(_,i)=>i),B=Array(2*w).fill(0),actual=Array(w).fill(-1),V=Array(w).fill(-1);
  function root(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i;}
  function join(i,j){i=root(i);j=root(j);if(i===j||B[i]+B[j]>1)return false;p[i]=j;B[j]+=B[i];return true;}
  for(let i=0;i<w;i++){
   if(A[i]>=0){const label=A[i]>>1;if(actual[label]<0){actual[label]=i;B[i]=A[i]&1;}else p[i]=actual[label];}
   if(M>>i&1){B[w+i]=+end;}
  }
  for(let i=0;i<w;i++)if(M>>i&1){
   let j=(i+1)%w;
   if((M>>j&1)&&!join(w+i,w+j))return null;
   if(A[i]>=0&&!join(i,w+i))return null;
  }
  let z=0;
  for(let i=0;i<w;i++)if(M>>i&1){const r=root(w+i);if(V[r]===undefined)V[r]=-1;if(V[r]<0)V[r]=z++;A[i]=2*V[r]+B[r];}else A[i]=-1;
  return A.join(',');
 }
 const initial=new Map(masks.flatMap(m=>{let t=next(Array(w).fill(-1).join(','),m,true);return t===null?[]:[[t,w-pc(m)]]}));
 function step(v,last=false){const d=new Map;
  for(let [s,k] of v){
   const id=s+'|'+(+last);
   if(!cache.has(id))cache.set(id,masks.flatMap(m=>{const t=next(s,m,last);return t===null?[]:[[t,w-pc(m),m]]}));
   for(let [t,c] of cache.get(id))if(!d.has(t)||d.get(t)>k+c)d.set(t,k+c);
  }return d;
 }
 return {initial,step,next,masks};
}
function cylinder(w,N){
 const E=gen(w),V=[null,E.initial],seen=new Map(),rows=[];
 let pump=null;
 for(let n=2;n<=N;n++){
  const v=V[n-1],base=Math.min(...v.values()),key=[...v].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([a,b])=>a+':'+(b-base)).join(';');
  if(seen.has(key)){let [l,c]=seen.get(key);pump=[l,n-1,base-c];break}
  seen.set(key,[n-1,base]);
  const f=E.step(v,true),ans=Math.min(...f.values());rows.push([n,ans,ans-Math.ceil(w*(n+1)/3),v.size]);const W=E.step(v),empty=Array(w).fill(-1).join(','),ceil=W.get(empty);for(const [s,k] of W)if(s!==empty&&k>=ceil)W.delete(s);V.push(W);
 }
 return {w,pump,rows,states:V.at(-1).size};
}

function compute(w,L){
 const count=v=>[...v].filter(x=>x).length, pat=Array.from({length:1<<w},(_,n)=>Array.from({length:w},(_,i)=>n>>i&1));
 const fill=s=>Array(w).fill(s), memo=new Map();
 function tr(a,b,last){
  const adj=Array.from({length:3*w},()=>[]),terminal=Array(3*w).fill(false),use=Array(3*w).fill(false);
  const edge=(u,v)=>{adj[u].push(v);adj[v].push(u);use[u]=use[v]=true;};
  for(let i=0;i<w;i++){
   if(a[i]>=0){let j=(a[i]>>1)+2*w;edge(i,j);terminal[j]=Boolean(a[i]&1);}
   if(b[i]){use[w+i]=true;terminal[w+i]=last;if(a[i]>=0)edge(i,w+i);if(b[(i+1)%w])edge(w+i,w+((i+1)%w));}
  }
  const f=fill(-1), seen=Array(3*w).fill(false);let label=0;
  for(let i=w;i<2*w;i++)if(use[i]&&!seen[i]){
    const Q=[i];seen[i]=true;let e=0,z=0;
    for(let t=0;t<Q.length;t++){
      let u=Q[t];e+=adj[u].length;z+=terminal[u];
      for(let v of adj[u])if(!seen[v]){seen[v]=true;Q.push(v);}
    }
    if(e!==2*(Q.length-1)||z>1)return null;
    for(let u of Q)if(u>=w&&u<2*w)f[u-w]=2*label+z;
    label++;
  }
  return f.join(',');
 }
 function step(V,end){const out=new Map;
   for(const [s,c] of V){
     const key=s+'|'+end;
     if(!memo.has(key)){
      let p=s.split(',').map(Number),T=[];
      for(let u of pat){let t=tr(p,u,end);if(t!==null)T.push([t,w-count(u)])}
      memo.set(key,T);
     }
     for(let [t,k] of memo.get(key))out.set(t,Math.min(out.get(t)??Infinity,c+k));
   }
   return out;
 }
 let V=step(new Map([[fill(-1).join(','),0]]),true), seen=new Map,rows=[],pump=null;
 for(let n=2;n<=L;n++){
  let b=Math.min(...V.values()),K=[...V].sort().map(([s,k])=>s+':'+(k-b)).join(';');
  if(seen.has(K)){let [j,k]=seen.get(K);pump=[j,n-1,b-k];break;}
  seen.set(K,[n-1,b]);let F=step(V,true),z=Math.min(...F.values());rows.push([n,z]);V=step(V,false);const empty=fill(-1).join(','),cut=V.get(empty);for(const [s,k] of V)if(k>cut)V.delete(s);
 }
 return {w,rows,pump,states:V.size};
}
function verifyClosed(n,path,pump){
 const Q=1<<n, emp=Array(2*n).fill(-1).join(','), mask=Array.from({length:Q},(_,x)=>Array.from({length:n},(_,j)=>!!(x>>j&1))),cost=mask.map(x=>n-x.filter(Boolean).length);
 function step(S,m,first=false,last=false){
 const a=S.split(',').map(Number),p=Array.from({length:3*n},(_,i)=>i),B=Array(3*n).fill(0),C=Array(3*n).fill(-1);
 function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x;}
 function add(x,y){x=root(x);y=root(y);if(x===y||B[x]+B[y]>1)return false;p[x]=y;B[y]+=B[x];return true;}
 for(let i=0;i<2*n;i++)if(a[i]>=0){let j=a[i]>>1;if(C[j]<0){C[j]=i;B[i]=a[i]&1;}else p[i]=C[j];}
 if(last){for(let i=0;i<n;i++)if(a[i]>=0&&a[n+i]>=0&&!add(i,i+n))return false;return true;}
 for(let i=0;i<n;i++)if(mask[m][i])B[2*n+i]=+(i===0||i===n-1);
 for(let i=0;i<n;i++)if(mask[m][i]){
  if(i+1<n&&mask[m][i+1]&&!add(2*n+i,2*n+i+1))return null;
  if(a[n+i]>=0&&!add(n+i,2*n+i))return null;
 }
 C.fill(-1);let k=0;
 const F=Array(2*n).fill(-1);
 for(let i=0;i<2*n;i++){
  const q=i<n?i:i-n, v=(first||i>=n)?2*n+q:q;
  if((v>=2*n&&!mask[m][q])||(v<n&&a[v]<0))continue;
  const t=root(v);
  if(C[t]<0)C[t]=k++;
  F[i]=2*C[t]+B[t];
 }
 return F.join(',');
 }
 let s=emp,W=[0],states=[emp];for(let i=0;i<path.length;i++){s=step(s,path[i],i===0);check(s!==null);states.push(s);W.push(W.at(-1)+cost[path[i]]);}check(step(s,0,false,true));if(pump){const [a,b,k]=pump;check(states[a]===states[b]&&W[b]-W[a]===k);}return W.at(-1);
}
function perfectWidth(n,L=400){
 const Q=1<<n, emp=Array(2*n).fill(-1).join(','), mask=Array.from({length:Q},(_,x)=>Array.from({length:n},(_,j)=>!!(x>>j&1))),cost=mask.map(x=>n-x.filter(Boolean).length);
 function step(S,m,first=false,last=false){
 const a=S.split(',').map(Number),p=Array.from({length:3*n},(_,i)=>i),B=Array(3*n).fill(0),C=Array(3*n).fill(-1);
 function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x;}
 function add(x,y){x=root(x);y=root(y);if(x===y||B[x]+B[y]>1)return false;p[x]=y;B[y]+=B[x];return true;}
 for(let i=0;i<2*n;i++)if(a[i]>=0){let j=a[i]>>1;if(C[j]<0){C[j]=i;B[i]=a[i]&1;}else p[i]=C[j];}
 if(last){for(let i=0;i<n;i++)if(a[i]<0&&a[n+i]<0)return false;for(let i=0;i<n;i++)if(a[i]>=0&&a[n+i]>=0&&!add(i,i+n))return false;for(let i=0;i<2*n;i++)if(a[i]>=0&&!B[root(i)])return false;return true;}
 for(let i=0;i<n;i++)if(!mask[m][i]){if(i+1<n&&!mask[m][i+1])return null;if(!first&&a[n+i]<0)return null;}
 for(let i=0;i<n;i++)if(mask[m][i])B[2*n+i]=+(i===0||i===n-1);
 for(let i=0;i<n;i++)if(mask[m][i]){
  if(i+1<n&&mask[m][i+1]&&!add(2*n+i,2*n+i+1))return null;
  if(a[n+i]>=0&&!add(n+i,2*n+i))return null;
 }
 C.fill(-1);let k=0;
 const F=Array(2*n).fill(-1);
 for(let i=0;i<2*n;i++){
  const q=i<n?i:i-n, v=(first||i>=n)?2*n+q:q;
  if((v>=2*n&&!mask[m][q])||(v<n&&a[v]<0))continue;
  const t=root(v);
  if(C[t]<0)C[t]=k++;
  F[i]=2*C[t]+B[t];
 }
 for(let i=0;i<3*n;i++)if((i<2*n?a[i]>=0:mask[m][i-2*n])&&C[root(i)]<0&&!B[root(i)])return null;
 return F.join(',');
 }
 let V=new Set;for(let m=0;m<Q;m++){let s=step(emp,m,true);if(s!==null)V.add(s);}
 let C=new Map,seen=new Map,rows=[];
 for(let w=1;w<=L;w++){
  let seq=[...V].sort().join(';');
  if(seen.has(seq))return {n,pump:[seen.get(seq),w],rows};
  seen.set(seq,w);
  if(w>=3)rows.push([w,[...V].some(s=>step(s,0,false,true)),V.size]);
  let W=new Set;
  for(let s of V){
   if(!C.has(s))C.set(s,Array.from({length:Q},(_,m)=>step(s,m)).filter(t=>t!==null));
   for(let t of C.get(s))W.add(t);
  }
  V=W;
 }
 return {n,pump:null,rows};
}
function literal(w,n,S){
 const N=w*n,u=S.slice(),I=j=>j>=0&&j<N&&u[j];
 for(;;){let delta=[];
 for(let i=0;i<N;i++)if(!u[i]){const x=i%w,b=i-x;
 if(+I(b+(x+1)%w)+(+I(b+(x+w-1)%w))+(+I(i-w))+(+I(i+w))>=3)delta.push(i);}
 if(!delta.length)return u.every(Boolean);
 for(let i of delta)u[i]=true;
 }}
function enumerate(){
 const R=[];for(let w=3;w<=8;w++)for(let n=2;n<=7;n++)if(w*n<=21){
 let k=w*n,hit=null,vis=0;
 const S=Array(w*n).fill(false);
 function go(i,t){if(t>=k)return;if(i===S.length){vis++;if(literal(w,n,S)){k=t;hit=S.slice()}return;}
 go(i+1,t);S[i]=true;go(i+1,t+1);S[i]=false;}
 go(0,0);R.push({w,n,k,hit,vis});
 }return R;
}
function heightThree(L=180){
 const A=[0,1,4,5],M=[0,1,2,3,4,5,6],weights=M.map(x=>+(!!(x&1))+(!!(x&2))+(!!(x&4))),K=16;
 let V=A.map(a=>Array.from({length:K},(_,s)=>s===2*a?weights[a]:-Infinity)),seen=new Map,rows=[];
 for(let m=1;m<=L;m++){
   const z=Math.max(...V.flat()),key=V.map(v=>v.map(x=>x-z).join(',')).join(';');
   if(seen.has(key)){let [j,y]=seen.get(key);return {period:[j,m,z-y],rows}}
   seen.set(key,[m,z]);
   if(m>=3){const W=V.map((v,i)=>Math.max(...v.filter((x,s)=>!(((s>>1)&A[i])&5))));rows.push([m,3*m-Math.max(...W)]);}
   V=V.map(v=>{
    const w=Array(K).fill(-Infinity);
    for(let s=0;s<K;s++)if(v[s]>-Infinity)for(let c of M){
     let p=s>>1,b=s&1;if(p&c&5)continue;
     let h=0;if(c&2){h=+(!!(c&1))+(!!(c&4))+b;if(h>1)continue;}
     w[2*c+h]=Math.max(w[2*c+h],v[s]+weights[c]);
    }
    return w;
   });
 }
 return {period:null,rows};
}

const witnesses=[{"n":4,"width":3,"ans":6,"path":[2,5,14],"pump":null},{"n":4,"width":4,"ans":7,"path":[5,10,5,14],"pump":null},{"n":4,"width":5,"ans":9,"path":[5,10,6,5,14],"pump":null},{"n":4,"width":6,"ans":10,"path":[5,10,7,10,5,14],"pump":null},{"n":4,"width":7,"ans":13,"path":[1,14,5,10,6,5,14],"pump":null},{"n":4,"width":8,"ans":14,"path":[1,14,5,10,7,10,5,14],"pump":[2,8,10]},{"n":4,"width":9,"ans":16,"path":[2,13,6,10,5,14,5,10,7],"pump":null},{"n":4,"width":10,"ans":17,"path":[5,10,7,10,5,14,5,10,5,14],"pump":[2,8,10]},{"n":4,"width":11,"ans":19,"path":[5,10,7,10,5,14,5,10,6,5,14],"pump":[2,8,10]},{"n":4,"width":12,"ans":20,"path":[5,10,7,10,5,14,5,10,7,10,5,14],"pump":[2,8,10]},{"n":4,"width":13,"ans":23,"path":[1,14,5,10,7,10,5,14,5,10,6,5,14],"pump":[2,8,10]},{"n":4,"width":14,"ans":24,"path":[1,14,5,10,7,10,5,14,5,10,7,10,5,14],"pump":[2,8,10]},{"n":4,"width":15,"ans":26,"path":[2,13,6,10,5,14,5,10,7,10,5,14,5,10,7],"pump":[4,10,10]},{"n":5,"width":3,"ans":7,"path":[5,10,30],"pump":null},{"n":5,"width":4,"ans":8,"path":[10,23,10,29],"pump":null},{"n":5,"width":5,"ans":11,"path":[5,14,21,10,30],"pump":null},{"n":5,"width":6,"ans":13,"path":[2,29,10,23,10,29],"pump":[2,6,8]},{"n":5,"width":7,"ans":15,"path":[5,14,21,14,21,10,30],"pump":null},{"n":5,"width":8,"ans":16,"path":[10,23,10,29,10,23,10,29],"pump":[4,8,8]},{"n":5,"width":9,"ans":19,"path":[5,14,21,14,21,14,21,10,30],"pump":[2,6,8]},{"n":5,"width":10,"ans":21,"path":[2,29,10,23,10,29,10,23,10,29],"pump":[2,6,8]},{"n":5,"width":11,"ans":23,"path":[5,14,21,14,21,14,21,14,21,10,30],"pump":[2,6,8]}];
function formula(w,n){switch(w){
 case 3:return n+2;case 4:return Math.floor(3*n/2)+1+(n===3);case 5:return Math.ceil((5*(n+1)+2)/3);
 case 6:return 2*n+2+(n%2);case 7:return Math.ceil((7*(n+1)+2)/3)+(n===3);
 case 8:return Math.ceil(8*(n+1)/3)+(n===3)+(n>=17&&n%6===5);
 case 9:return 3*n+4+(n===3);
}}
function fixedPath(n,m){return n===4?Math.ceil((5*m+2*(m%2))/3):2*m+(m%4!==0);}
function verifyFormula(w,r){
  check(r.rows.every(([n,x])=>formula(w,n)===x));if(!r.pump)return;
  const [a,b,k]=r.pump,p=b-a;
  for(let n=a+1;n<a+1+12*p+36;n++)check(formula(w,n+p)===formula(w,n)+k);
  // After 36, every displayed piecewise formula is affine on residues mod 6;
  // enough checks span all residue classes and the exceptional transitions.
}
function checkWitness(w){
  check(w.path.length===w.width);check(verifyClosed(w.n,w.path,w.pump)===w.ans);check(w.ans===fixedPath(w.n,w.width));
  let sample=[w.path];
  if(w.pump){const [a,b,k]=w.pump;check(b-a===(w.n===4?6:4)&&k===(w.n===4?10:8));
    sample.push([...w.path.slice(0,a),...w.path.slice(a,b),...w.path.slice(a,b),...w.path.slice(b)]);
  }
  for(let A of sample){const S=Array.from({length:A.length*w.n},(_,i)=>!(A[i%A.length]>>(Math.floor(i/A.length))&1));check(literal(A.length,w.n,S));check(S.filter(Boolean).length===fixedPath(w.n,A.length));}
}

const coverWitnesses=[{"w":6,"n":2,"cost":6,"out":[42,21]},{"w":6,"n":4,"cost":10,"out":[42,23,58,21]},{"w":6,"n":6,"cost":14,"out":[42,23,58,23,58,21]},{"w":6,"n":8,"cost":18,"out":[42,23,58,23,58,23,58,21]},{"w":6,"n":10,"cost":22,"out":[42,23,58,23,58,23,58,23,58,21]},{"w":8,"n":2,"cost":8,"out":[170,85]},{"w":8,"n":5,"cost":16,"out":[85,238,85,187,85]},{"w":8,"n":8,"cost":24,"out":[170,117,175,85,254,85,187,85]},{"w":8,"n":11,"cost":32,"out":[85,187,85,239,85,187,85,254,85,187,85]},{"w":8,"n":14,"cost":40,"out":[170,221,170,127,170,245,174,117,175,85,254,85,187,85]}];
function verifyCoveringControls(covers){
 function update(w,n,U){
   return U.map((infected,j)=>{if(infected)return true;const x=j%w,y=(j-x)/w;
     const around=+U[y*w+(x+1)%w]+(+U[y*w+(x+w-1)%w]);
     return around+(y>0?+U[j-w]:0)+(y+1<n?+U[j+w]:0)>=3;
   });
 }
 function lift(U,w,d){return Array.from({length:d*U.length},(_,i)=>U[Math.floor(i/(w*d))*w+(i%(w*d))%w]);}
 const out=[];
 for(const {w,n,cost,out:rows} of covers){
   const S=Array.from({length:n*w},(_,i)=>!(rows[Math.floor(i/w)]>>(i%w)&1));
   check(S.filter(Boolean).length===cost&&cost===w*(n+1)/3);
   for(let d=2;d<=6;d++){
     let X=S.slice(),Y=lift(X,w,d),round=0;
     for(;!X.every(Boolean);round++){
       const A=update(w,n,X),B=update(w*d,n,Y);check(A.filter(Boolean).length>X.filter(Boolean).length);
       const L=lift(A,w,d);check(B.every((v,i)=>v===L[i]));X=A;Y=B;
     }
     check(Y.every(Boolean));out.push([w,n,d,round,cost*d]);
   }
 }
 return out;
}
function run(includeWidth9=false){
  const primary=[],secondary=[];
  for(let w=3;w<=(includeWidth9?9:8);w++){const r=cylinder(w,45);verifyFormula(w,r);check(r.pump!==null||w===9);primary.push(r);}
  for(let w=3;w<=9;w++){const r=compute(w,45);verifyFormula(w,r);check(r.pump!==null);secondary.push(r);}
  const brute=enumerate();check(brute.every(({w,n,k})=>k===formula(w,n)));
  witnesses.forEach(checkWitness);
  for(let n of [4,5]){
    let list=witnesses.filter(w=>w.n===n),p=n===4?6:4;
    for(let m=3;m<=30;m++)check(list.some(w=>m===w.width||w.pump&&m>=w.width&&(m-w.width)%p===0));
  }
  const perfect=perfectWidth(5);
  check(JSON.stringify(perfect.pump)==="[4,8]");check(JSON.stringify(perfect.rows.map(r=>r[1]))==="[false,true,false,false,false]");
  const h3=heightThree();check(h3.rows.every(([m,x])=>Math.ceil(3*m/2)===x));
  const covering=verifyCoveringControls(coverWitnesses); check(covering.length===50);
  return {primary,secondary,brute,witnesses,perfect,h3,covering};
}
if(typeof process!=="undefined"&&process.argv[1]?.endsWith("verify.js"))console.log(JSON.stringify(run(process.argv.includes('--full')),null,2));
