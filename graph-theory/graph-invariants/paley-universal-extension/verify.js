const ck=x=>{if(!x)throw Error("verification failed");};
function isPrime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
function qp(L){
 const S=new Map;for(let p=3;p<=L;p+=2)if(isPrime(p))for(let q=p,d=1;q<=L;q*=p,d++)if(q%4===1)S.set(q,[p,d]);
 return [...S].sort(([a],[b])=>a-b).map(([q,[p,d]])=>[q,p,d]);
}
function field(p,d){
 const q=p**d,m=x=>((x%p)+p)%p,neg=Array(q),chi=new Int8Array(q).fill(-1);chi[0]=0;
 if(d===1){for(let x=0;x<q;x++){neg[x]=m(-x);if(x)chi[m(x*x)]=1;}const mul=(x,y)=>m(x*y),iv=Array(q);iv[1]=1;for(let x=2;x<q;x++)iv[x]=m(-Math.floor(q/x)*iv[q%x]);return {q,p,d,add:(x,y)=>m(x+y),mul,inv:x=>iv[x],neg,chi,poly:null};}
 function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a;}
 const Pow=Array.from({length:d},(_,i)=>p**i),dig=x=>Pow.map(k=>Math.floor(x/k)%p),D=Array.from({length:q},(_,i)=>dig(i));
 const enc=a=>a.reduce((x,b,i)=>x+b*Pow[i],0);
 function sub(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)-(b[i]||0))));}
 const inv=Array(q).fill(0);for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
 function rem(a,b){a=a.slice();for(let t=a.length-1;t>=b.length-1;t--){let c=m(a[t]*inv[b.at(-1)]);for(let j=0;j<b.length;j++)a[t-b.length+1+j]=m(a[t-b.length+1+j]-c*b[j]);}return trim(a);}
 function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a;}
 function mulp(a,b,f){const v=Array(Math.max(0,a.length+b.length-1)).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]=m(v[i+j]+a[i]*b[j]);return rem(v,f);}
 function pow(a,k,f){let y=[1];while(k){if(k%2)y=mulp(y,a,f);k=Math.floor(k/2);if(k)a=mulp(a,a,f);}return y;}
 function irred(f){const X=[0,1];let z=X;for(let k=1;k<=d;k++){z=pow(z,p,f);if(k<=Math.floor(d/2)&&gcd(sub(z,X),f).length>1)return false;}return sub(z,X).length===0;}
 let f=null;for(let x=1;x<q;x++)if(x%p){let z=[...D[x],1];if(irred(z)){f=z;break;}}ck(f);
 for(let x=0;x<q;x++){neg[x]=enc(D[x].map(x=>m(-x)));if(x)chi[enc(mulp(D[x],D[x],f))]=1;}
 ck(chi.filter(x=>x===1).length===(q-1)/2);ck(chi[neg[1]]===1);
 const mul=(x,y)=>enc(mulp(D[x],D[y],f)),iv=Array(q);for(let x=1;x<q;x++)iv[x]=enc(pow(D[x],q-2,f));return {q,p,d,neg,chi,poly:f,mul,inv:x=>iv[x],add:(x,y)=>enc(D[x].map((a,i)=>m(a+D[y][i])))};
}
function checkWord(F,W){
 let found=Array(1<<W.length).fill(0);
 for(let x=0;x<F.q;x++)if(!W.includes(x)){
  let k=0;for(let i=0;i<W.length;i++)if(F.chi[F.add(x,F.neg[W[i]])]===1)k|=1<<i;
  found[k]++;
 }
 return found;
}
function testField(F,k,cap=Infinity){
 const q=F.q,m=Math.ceil(q/32),B=Array.from({length:q},()=>[new Uint32Array(m),new Uint32Array(m)]);
 for(let a=0;a<q;a++)for(let x=0;x<q;x++)if(a!==x){
  const z=+(F.chi[F.add(x,F.neg[a])]===1);B[a][z][x>>5]|=1<<(x&31);
 }
 let tested=0,cut=false,witness=null,stack=[0,1];
 const root=[];for(let i=0;i<4;i++){let v=new Uint32Array(m),a=B[0][i&1],b=B[1][i>>1];for(let j=0;j<m;j++)v[j]=a[j]&b[j];root.push(v);}
 function dfs(V,l,need){
  if(need===1){
   for(let a=l;a<q;a++){
    if(++tested>cap){cut=true;return false;}
    const [P,N]=B[a];
    for(let f=0;f<V.length;f++){
     const S=V[f];let one=0,two=0;
     for(let j=0;j<m;j++){one|=S[j]&P[j];two|=S[j]&N[j];if(one&&two)break;}
     if(!one||!two){witness=[...stack,a];return false;}
    }
   }
   return true;
  }
  for(let a=l;a<=q-need;a++){
   const X=[],[P,N]=B[a];
   for(let e=0;e<2;e++)for(let i=0;i<V.length;i++){
    let U=new Uint32Array(m),S=V[i],T=e?N:P;
    for(let j=0;j<m;j++)U[j]=S[j]&T[j];X.push(U);
   }
   stack.push(a);if(!dfs(X,a+1,need-1))return false;stack.pop();
  }
  return true;
 }
 let pass;
 if(k===2){tested=1;pass=root.every(x=>x.some(z=>z));if(!pass)witness=[0,1];}
 else pass=dfs(root,2,k-2);
 const histogram=witness?checkWord(F,witness):null;if(witness)ck(histogram.includes(0));
 return {q:F.q,p:F.p,d:F.d,poly:F.poly,k,pass,cut,tested,witness,histogram};
}
function projective(F,k,cap=Infinity){
 const {q,add,mul,inv,neg,chi}=F,m=Math.ceil(q/32),q2=q*q;
 ck(k===4||k===5);
 const M=new Uint16Array(q),D=new Uint16Array(q2),Mg=new Uint16Array(q2),P=new Uint16Array(q2);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){D[x*q+y]=add(x,neg[y]);Mg[x*q+y]=mul(x,y);}
 const N=Uint16Array.from({length:q},(_,i)=>i?inv(i):0);
 for(let x=2;x<q;x++) {
   const u=D[q+x],v=D[x*q+1],ix=N[x],iu=N[u];
   M[x]=Math.min(x,ix,u,iu,Mg[x*q+N[v]],Mg[v*q+ix]);
 }
 function X(u,v,w,z){const top=Mg[D[z*q+v]*q+D[w*q+u]],bot=Mg[D[z*q+u]*q+D[w*q+v]];return M[Mg[top*q+N[bot]]];}
 function Xi(v,w,z){return M[Mg[D[z*q+v]*q+N[D[w*q+v]]]];}
 for(let a=2;a<q;a++)for(let b=a+1;b<q;b++)P[a*q+b]=Math.min(Xi(0,a,b),Xi(1,a,b),X(0,1,a,b));
 const B=Array.from({length:q},()=>[new Uint32Array(m),new Uint32Array(m)]);
 for(let a=0;a<q;a++)for(let x=0;x<q;x++)if(a!==x)B[a][+(chi[D[x*q+a]]===1)][x>>5]|=1<<(x&31);
 const root=[];
 for(let e=0;e<4;e++){let v=new Uint32Array(m),a=B[0][e&1],b=B[1][e>>1];for(let j=0;j<m;j++)v[j]=a[j]&b[j];root.push(v);}
 const split=(U,a)=>B[a].flatMap(T=>U.map(S=>Uint32Array.from(S,(x,i)=>x&T[i])));
 function both(U,a){
  const P=B[a][0],N=B[a][1];
  for(let i=0;i<U.length;i++){const S=U[i];let one=0,two=0;for(let j=0;j<m;j++){one|=S[j]&P[j];two|=S[j]&N[j];if(one&&two)break;}if(!one||!two)return false;}return true;
 }
 function IMG(a,x,j){if(j===1)return Mg[a*q+N[x]];
  if(j===2)return Mg[D[x*q+a]*q+N[D[x*q+1]]];
  return Mg[Mg[a*q+D[x*q+1]]*q+N[D[x*q+a]]];
 }
 function canonical(a,b,c){
  for(let j=1;j<=3;j++){let u=IMG(a,b,j),v=IMG(a,c,j);if(u>v)[u,v]=[v,u];if(u<b||(u===b&&v<c))return false;}
  return true;
 }
 let tested=0,pairs=0,triples=0,cut=false,witness=null;
 outer:for(let a=2;a<q;a++)if(M[a]===a){
  const A=split(root,a),L=[];for(let b=a+1;b<q;b++)if(M[b]>=a&&P[a*q+b]>=a)L.push(b);
  for(let i=0;i<L.length;i++){
   const b=L[i];pairs++;
   if(k===4){if(++tested>cap){cut=true;break outer;}if(!both(A,b)){witness=[0,1,a,b];break outer;}continue;}
   const V=split(A,b);
   for(let j=i+1;j<L.length;j++){const c=L[j];triples++;if(P[b*q+c]<a||Xi(a,b,c)<a||X(0,a,b,c)<a||X(1,a,b,c)<a||!canonical(a,b,c))continue;
    if(++tested>cap){cut=true;break outer;}if(!both(V,c)){witness=[0,1,a,b,c];break outer;}
   }
  }
 }
 const histogram=witness?checkWord(F,witness):null;if(witness)ck(histogram.includes(0));return {q,k,pass:!cut&&!witness,cut,tested,pairs,triples,witness,histogram};
}
function projectiveHybrid(F,k,cap=Infinity){
 const {q,add,mul,inv,neg,chi}=F,m=Math.ceil(q/32),q2=q*q;
 ck(k===4||k===5);
 const M=new Uint16Array(q),D=new Uint16Array(q2),Mg=new Uint16Array(q2),P=new Uint16Array(q2);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){D[x*q+y]=add(x,neg[y]);Mg[x*q+y]=mul(x,y);}
 const N=Uint16Array.from({length:q},(_,i)=>i?inv(i):0);
 for(let x=2;x<q;x++) {
   const u=D[q+x],v=D[x*q+1],ix=N[x],iu=N[u];
   M[x]=Math.min(x,ix,u,iu,Mg[x*q+N[v]],Mg[v*q+ix]);
 }
 function X(u,v,w,z){const top=Mg[D[z*q+v]*q+D[w*q+u]],bot=Mg[D[z*q+u]*q+D[w*q+v]];return M[Mg[top*q+N[bot]]];}
 function Xi(v,w,z){return M[Mg[D[z*q+v]*q+N[D[w*q+v]]]];}
 const T=new Uint16Array(q),PT=new Uint16Array(q2);
 for(let a=2;a<q;a++)if(M[a]===a){let c=0;for(let x=0;x<q;x++)c+=chi[Mg[Mg[x*q+D[x*q+1]]*q+D[x*q+a]]];T[a]=Math.abs(c);}
 for(let a=2;a<q;a++)for(let b=a+1;b<q;b++){const u=Xi(0,a,b),v=Xi(1,a,b),w=X(0,1,a,b);P[a*q+b]=Math.min(u,v,w);PT[a*q+b]=T[u]+T[v]+T[w];}
 const B=Array.from({length:q},()=>[new Uint32Array(m),new Uint32Array(m)]);
 for(let a=0;a<q;a++)for(let x=0;x<q;x++)if(a!==x)B[a][+(chi[D[x*q+a]]===1)][x>>5]|=1<<(x&31);
 const root=[];
 for(let e=0;e<4;e++){let v=new Uint32Array(m),a=B[0][e&1],b=B[1][e>>1];for(let j=0;j<m;j++)v[j]=a[j]&b[j];root.push(v);}
 const split=(U,a)=>B[a].flatMap(T=>U.map(S=>Uint32Array.from(S,(x,i)=>x&T[i])));
 function both(U,a){
  const P=B[a][0],N=B[a][1];
  for(let i=0;i<U.length;i++){const S=U[i];let one=0,two=0;for(let j=0;j<m;j++){one|=S[j]&P[j];two|=S[j]&N[j];if(one&&two)break;}if(!one||!two)return false;}return true;
 }
 function IMG(a,x,j){if(j===1)return Mg[a*q+N[x]];
  if(j===2)return Mg[D[x*q+a]*q+N[D[x*q+1]]];
  return Mg[Mg[a*q+D[x*q+1]]*q+N[D[x*q+a]]];
 }
 function canonical(a,b,c){
  for(let j=1;j<=3;j++){let u=IMG(a,b,j),v=IMG(a,c,j);if(u>v)[u,v]=[v,u];if(u<b||(u===b&&v<c))return false;}
  return true;
 }
 let tested=0,pairs=0,triples=0,elliptic=0,cut=false,witness=null;
 outer:for(let a=2;a<q;a++)if(M[a]===a){
  const A=split(root,a),L=[];for(let b=a+1;b<q;b++)if(M[b]>=a&&P[a*q+b]>=a)L.push(b);
  for(let i=0;i<L.length;i++){
   const b=L[i];pairs++;
   if(k===4){if(++tested>cap){cut=true;break outer;}if(!both(A,b)){witness=[0,1,a,b];break outer;}continue;}
   const V=split(A,b);
   for(let j=i+1;j<L.length;j++){const c=L[j];triples++;if(P[b*q+c]<a)continue;const u=Xi(a,b,c),v=X(0,a,b,c),w=X(1,a,b,c);if(u<a||v<a||w<a||!canonical(a,b,c))continue;
    if(++tested>cap){cut=true;break outer;}
    const L0=q-95-T[a]-T[M[b]]-T[M[c]]-PT[a*q+b]-PT[a*q+c]-PT[b*q+c]-T[u]-T[v]-T[w];
    if(L0>0&&L0*L0>16*q){elliptic++;continue;}
    if(!both(V,c)){witness=[0,1,a,b,c];break outer;}
   }
  }
 }
 const histogram=witness?checkWord(F,witness):null;if(witness)ck(histogram.includes(0));return {q,k,pass:!cut&&!witness,cut,tested,pairs,triples,elliptic,witness,histogram};
}
function literalFour(){
 const R=[];for(let [q,p,d] of qp(169)){
  const F=field(p,d);for(let k of [2,3,4]){
   let n=0,low=Infinity,W0=null;
   function walk(W,lo){
    if(W.length===k){n++;const B=checkWord(F,W),m=Math.min(...B);if(m<low){low=m;W0=W.slice();}return;}
    for(let a=lo;a<=q-(k-W.length);a++)walk([...W,a],a+1);
   }
   walk([0,1],2);R.push({q,p,d,k,min:low,tested:n,witness:W0});
  }
 }return R;
}
function projectiveControls(){
 let n=0,samples=[];
 for(let q of [13,17,29,41,53,89,113,125,169]){
  let [_,p,d]=qp(q).at(-1),F=field(p,d);const r=projective(F,4),g=testField(F,4);ck(r.pass===g.pass);samples.push({q,raw:g.tested,canon:r.tested,pass:r.pass});
  function det(a,b){if(a===q)return 1;if(b===q)return F.neg[1];return F.add(a,F.neg[b]);}
  function word(x,W){let base=F.chi[det(x,W[0])],z=0;for(let i=1;i<W.length;i++)z|=+(F.chi[det(x,W[i])]*base===1)<<(i-1);return z;}
  function U(a,b,c,d,x){let z=x===q?a:F.add(F.mul(a,x),b),w=x===q?c:F.add(F.mul(c,x),d);return w?F.mul(z,F.inv(w)):q;}
  for(let j=0;j<12;j++){
   let m=[(j+2)%q,(10*j+1)%q,(16*j+4)%q,(23*j+7)%q];if(F.mul(m[0],m[3])===F.mul(m[1],m[2]))continue;
   let W=[q,0,1],x=j+2;
   while(W.length<6){let y=x%q;if(!W.includes(y))W.push(y);x+=j+1;if((j+1)%q===0)x++;}
   let Z=W.map(x=>U(...m,x)),k=null;
   for(let a=0;a<=q;a++)if(!W.includes(a)){let z=word(a,W)^word(U(...m,a),Z);if(k===null)k=z;ck(k===z);n++;}
  }
 }
 return {samples,checks:n};
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function orbitControls(){
 const R=[];
 for(const [p,s,d] of [[3,1,2],[3,2,2],[3,1,4],[3,1,6],[5,1,2],[5,1,3],[5,1,4],[7,1,2],[11,1,2],[13,1,2],[17,1,2]]){
  const F=field(p,s*d),t=p**s,q=F.q;
  function pow(x,e){let y=1;while(e){if(e%2)y=F.mul(y,x);e=Math.floor(e/2);if(e)x=F.mul(x,x);}return y;}
  const A=Array.from({length:q},(_,i)=>pow(i,t)),W=A.filter((v,i)=>v===i),Y=new Set(W),visited=new Set;ck(W.length===t);
  let O=0,distinct=new Set;
  function pattern(x){return W.map(a=>F.chi[F.add(x,F.neg[a])]===1?'+':'-').join('');}
  for(let x=0;x<q;x++)if(!visited.has(x)){
   let z=x,S=Y.has(x)?null:pattern(x);O++;
   if(S)distinct.add(S);
   while(!visited.has(z)){visited.add(z);if(S)ck(S===pattern(z));z=A[z];}
   ck(z===x);
  }
  let Burn=Array.from({length:d},(_,j)=>t**gcd(d,j)).reduce((a,b)=>a+b,0)/d;
  ck(Burn===O&&distinct.size<=O-W.length);R.push({q,t,d,orbits:O,outsideOrbits:O-W.length,patterns:distinct.size});
 }
 return R;
}

function allFailures(F,k,cap=Infinity){
 const {q,add,mul,inv,neg,chi}=F,m=Math.ceil(q/32),q2=q*q;
 ck(k===4||k===5);
 const M=new Uint16Array(q),D=new Uint16Array(q2),Mg=new Uint16Array(q2),P=new Uint16Array(q2);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++){D[x*q+y]=add(x,neg[y]);Mg[x*q+y]=mul(x,y);}
 const N=Uint16Array.from({length:q},(_,i)=>i?inv(i):0);
 for(let x=2;x<q;x++) {
   const u=D[q+x],v=D[x*q+1],ix=N[x],iu=N[u];
   M[x]=Math.min(x,ix,u,iu,Mg[x*q+N[v]],Mg[v*q+ix]);
 }
 function X(u,v,w,z){const top=Mg[D[z*q+v]*q+D[w*q+u]],bot=Mg[D[z*q+u]*q+D[w*q+v]];return M[Mg[top*q+N[bot]]];}
 function Xi(v,w,z){return M[Mg[D[z*q+v]*q+N[D[w*q+v]]]];}
 for(let a=2;a<q;a++)for(let b=a+1;b<q;b++)P[a*q+b]=Math.min(Xi(0,a,b),Xi(1,a,b),X(0,1,a,b));
 const B=Array.from({length:q},()=>[new Uint32Array(m),new Uint32Array(m)]);
 for(let a=0;a<q;a++)for(let x=0;x<q;x++)if(a!==x)B[a][+(chi[D[x*q+a]]===1)][x>>5]|=1<<(x&31);
 const root=[];
 for(let e=0;e<4;e++){let v=new Uint32Array(m),a=B[0][e&1],b=B[1][e>>1];for(let j=0;j<m;j++)v[j]=a[j]&b[j];root.push(v);}
 const split=(U,a)=>B[a].flatMap(T=>U.map(S=>Uint32Array.from(S,(x,i)=>x&T[i])));
 function both(U,a){
  const P=B[a][0],N=B[a][1];
  for(let i=0;i<U.length;i++){const S=U[i];let one=0,two=0;for(let j=0;j<m;j++){one|=S[j]&P[j];two|=S[j]&N[j];if(one&&two)break;}if(!one||!two)return false;}return true;
 }
 function IMG(a,x,j){if(j===1)return Mg[a*q+N[x]];
  if(j===2)return Mg[D[x*q+a]*q+N[D[x*q+1]]];
  return Mg[Mg[a*q+D[x*q+1]]*q+N[D[x*q+a]]];
 }
 function canonical(a,b,c){
  for(let j=1;j<=3;j++){let u=IMG(a,b,j),v=IMG(a,c,j);if(u>v)[u,v]=[v,u];if(u<b||(u===b&&v<c))return false;}
  return true;
 }
 let tested=0,pairs=0,triples=0,cut=false,witness=null,bad=[];
 outer:for(let a=2;a<q;a++)if(M[a]===a){
  const A=split(root,a),L=[];for(let b=a+1;b<q;b++)if(M[b]>=a&&P[a*q+b]>=a)L.push(b);
  for(let i=0;i<L.length;i++){
   const b=L[i];pairs++;
   if(k===4){if(++tested>cap){cut=true;break outer;}if(!both(A,b)){witness=[0,1,a,b];break outer;}continue;}
   const V=split(A,b);
   for(let j=i+1;j<L.length;j++){const c=L[j];triples++;if(P[b*q+c]<a||Xi(a,b,c)<a||X(0,a,b,c)<a||X(1,a,b,c)<a||!canonical(a,b,c))continue;
    if(++tested>cap){cut=true;break outer;}if(!both(V,c)){witness=[0,1,a,b,c];bad.push(witness);}
   }
  }
 }
 const histogram=witness?checkWord(F,witness):null;if(witness)ck(histogram.includes(0));return {q,k,pass:!cut&&!witness,cut,tested,pairs,triples,witness,histogram,bad};
}
function classKey(F,W){
 const q=F.q,Y=[q,...W];let best=null;
 function de(a,b){if(a===q)return 1;if(b===q)return F.neg[1];return F.add(a,F.neg[b]);}
 for(let a of Y)for(let b of Y)if(b!==a)for(let c of Y)if(c!==a&&c!==b){
  let L=Y.filter(z=>z!==a&&z!==b&&z!==c).map(z=>F.mul(F.mul(de(z,b),de(c,a)),F.inv(F.mul(de(z,a),de(c,b))))).sort((x,y)=>x-y);
  if(!best||L.some((v,i)=>v<best[i]&&L.slice(0,i).every((w,j)=>w===best[j])))best=L;
 }
 return best.join(',');
}
function failCatalog(F){
 const R=allFailures(F,5),M={};
 for(let W of R.bad){const h=checkWord(F,W);ck(h.includes(0));const k=classKey(F,W);(M[k]??=[]).push({W,H:h});}
 const i=Array.from({length:F.q},(_,x)=>x).find(x=>F.mul(x,x)===F.neg[1]);
 const bolza=classKey(F,[0,1,F.neg[1],i,F.neg[i]]);
 return {q:F.q,tested:R.tested,bad:R.bad.length,bolza,keys:Object.keys(M),witnesses:Object.fromEntries(Object.entries(M).map(([k,x])=>[k,{representatives:x.length,first:x[0]}]))};
}
function stabilizer(F,W){
 const q=F.q,Y=[q,...W],S=W.filter(x=>x!==0&&x!==1).slice().sort((a,b)=>a-b);let n=0;
 ck(S.length===3);
 function de(a,b){if(a===q)return 1;if(b===q)return F.neg[1];return F.add(a,F.neg[b]);}
 for(let a of Y)for(let b of Y)if(b!==a)for(let c of Y)if(c!==a&&c!==b){
  let L=Y.filter(z=>z!==a&&z!==b&&z!==c).map(z=>F.mul(F.mul(de(z,b),de(c,a)),F.inv(F.mul(de(z,a),de(c,b))))).sort((x,y)=>x-y);
  if(L.every((v,i)=>v===S[i]))n++;
 }
 const count=6*q*(q-1)/n;ck(Number.isInteger(count));return {stabilizer:n,affineSets:count};
}
function bolza(F){
 const q=F.q,i=Array.from({length:q},(_,x)=>x).find(x=>F.mul(x,x)===F.neg[1]);ck(i);
 const W=[0,1,F.neg[1],i,F.neg[i]],H=checkWord(F,W);
 const sets=[[0,1,F.neg[1]],[0,1,i],W];
 const trace=sets.map(A=>{let N=0;for(let x=0;x<q;x++){let r=1;for(let a of A)r=F.mul(r,F.add(x,F.neg[a]));N+=F.chi[r];}return N;});
 const clq=W.every(a=>W.every(b=>a===b||F.chi[F.add(a,F.neg[b])]===1));
 if(clq)ck(q-95+3*trace[0]+12*trace[1]+trace[2]===32*H.at(-1));
 return {q,i,W,min:Math.min(...H),missing:H.map((x,i)=>x?null:i).filter(x=>x!==null),trace,clq};
}
function traceControls(){
 const R=[];
 for(let q of [13,29,53,89,125,169,509,529,569,625,729,953,961,1321]){
  const [_,p,d]=qp(q).at(-1),F=field(p,d);let tries=0,terms=0;
  function de(a,b){if(a===q)return 1;if(b===q)return F.neg[1];return F.add(a,F.neg[b]);}
  function mult(A){return A.reduce((y,x)=>F.mul(y,x),1);}
  for(let i=0;i<48;i++){
   let Q=i%2?[q]:[];
   for(let j=0;Q.length<4;j++){const x=(i*i+17*j*j+(13*i+1)*j+19)%q;if(!Q.includes(x))Q.push(x);}
   const [a,b,c,t]=Q,z=F.mul(mult([de(t,b),de(c,a)]),F.inv(mult([de(t,a),de(c,b)])));
   let y=0,z0=0;
   for(let x=0;x<=q;x++){if(!Q.includes(x))y+=F.chi[mult(Q.map(a=>de(x,a)))];if(x<q)z0+=F.chi[mult([x,F.add(x,F.neg[1]),F.add(x,F.neg[z])])];}
   ck(Math.abs(y)===Math.abs(z0));tries++;terms+=2*q+1;
  }
  R.push({q,tries,terms});
 }
 return R;
}
function cutoffAudit(){
 const R=[];for(let [k,m] of [[2,6],[3,26],[4,170],[5,1340]]){
 const B=(k-3)*2**(k-1)+2,C=(k+1)*2**(k-1)-1;
 check(m-C>0&&(m-C)**2>B**2*m);
 check(m-1-C<=0||(m-1-C)**2<=B**2*(m-1));
 R.push({k,minAutomaticInt:m,coeff:B,constant:C});
 }
 function check(x){if(!x)throw Error("cutoff mismatch");}
 return R;
}
function run(options=[]){
 const pure=options.includes("--pure"),hybrid=options.includes("--hybrid"),quick=options.includes("--quick"),four=[];
 const r=options.find(x=>x.startsWith("--range="));
 let lo=5,hi=quick?593:1339;if(r)[lo,hi]=r.slice(8).split(":").map(Number);
 if(!r)for(let [q,p,d] of qp(169)){const f=field(p,d);for(let k of [2,3,4])four.push(testField(f,k));}
 const five=qp(hi).filter(([q])=>q>=lo).map(([q,p,d])=>{
   const F=field(p,d);
   return q<433?testField(F,5):pure||q<953||(!hybrid&&q>=1181)?projective(F,5):projectiveHybrid(F,5);
 });
 const failedOrders=new Set([529,569,953]);
 if(five.some(a=>a.cut||a.pass!==(a.q>=509&&!failedOrders.has(a.q))))throw Error("five-vertex theorem mismatch");
 if(four.some(a=>a.cut||a.pass!==(a.q>=([0,0,9,29,89][a.k]))))throw Error("small theorem mismatch");
 if(r)return {lo,hi,pure,hybrid,five};
 const affineCross=options.includes("--affine")?[509,521].map(q=>testField(field(q,1),5)):[];
 const failureOrbits=options.includes("--catalogue")?[529,569,953].map(q=>{const [,p,d]=qp(q).at(-1);return failCatalog(field(p,d));}):[];
 return {cutoff:cutoffAudit(),four,five,affineCross,failureOrbits,bolza:[569,953].map(q=>bolza(field(q,1))),projective:projectiveControls(),orbit:orbitControls(),traces:traceControls()};
}
if(typeof process!=="undefined"&&process.argv[1]?.endsWith("verify.js"))console.log(JSON.stringify(run(process.argv.slice(2)),null,2));