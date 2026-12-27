function seq(N,kind){let a=kind==='L'?[1,2,3,4]:[1,2,3];while(a.at(-1)<N)a.push(a.at(-1)+a.at(-2));return a}
function count(n,kind='F',stats=null){
 let S=Array.from({length:n},(_,i)=>i+1),T=seq(2*n,kind).filter(x=>x>=2),W=new Map();
 let numer=1n,denom=1n;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function mult(a,b){let g=gcd(a,b);return [a/g,b/g]}
 function get(i,j){return W.get(i*SCALE+j)||[1n,1n]}
 function add(i,j,num,den,W1){let [a,b]=get(i,j);W1.set(i*SCALE+j,mult(a*den+b*num,b*den));}
 function fact(a,b){numer*=a;denom*=b;[numer,denom]=mult(numer,denom)}
 const SCALE=n+1;
 while(S.length){
 while(T.at(-1)>2*S.at(-1))T.pop();
 if(!T.length)return 0n;
 if(S.at(-1)<5||T.at(-1)<=7){
  const A=new Set(T);let memo=new Map;
  function go2(j,U){if(!U)return [1n,1n];if(memo.has(U))return memo.get(U);let y=[0n,1n];
  for(let i=0;i<S.length;i++)if(U>>i&1&&A.has(S[j]+S[i])){let [a,b]=get(S[j],S[i]);let [p,q]=go2(j+1,U^(1<<i));y=mult(y[0]*b*q+a*p*y[1],y[1]*b*q);}
  memo.set(U,y);return y}
  let [a,b]=go2(0,(1<<S.length)-1);fact(a,b);break;
 }
 let M=T.at(-1),A=T.at(-2),B=T.at(-3);if(!(M===A+B&&2*B>=A))throw Error('sequence');
 let V=new Set(S),D=new Set,large=S.filter(x=>x>B),Q=new Map(W);
 if(!large.length){T.pop();continue;}
 for(let x of large){
  let y=x>=A?M-x:A-x,z=M-x;
  if(x>=A||!V.has(z)){
    if(!V.has(y)||y>B||D.has(y))return 0n;
    D.add(y);let [a,b]=get(x,y);fact(a*a,b*b);if(stats)stats.forced++;
  }else{
    if(!(z>B&&z<A))throw Error('tail');
    let [a,b]=get(x,z);fact(a,b);
    let u=A-z;
    if(V.has(y)&&V.has(u)){let [p,q]=get(x,y),[r,s]=get(u,z);if(!T.includes(y+u))throw Error('new target');
      add(u,y,p*r*b,q*s*a,Q);if(stats)stats.modified++;}
  }
 }
 W=Q;S=S.filter(x=>x<=B&&!D.has(x));T.pop();if(stats)stats.rounds++;
 }
 if(numer%denom)throw Error('not integer');return numer/denom;
}
function brute(n,kind){let S=new Set(seq(2*n,kind).filter(x=>x>=2));let dp=new Map([[0n,1n]]);for(let i=1;i<=n;i++){let T=new Map();for(let [u,a] of dp)for(let j=1;j<=n;j++){let v=1n<<BigInt(j-1);if(!(v&u)&&S.has(i+j))T.set(u|v,(T.get(u|v)||0n)+a);}dp=T;}return dp.get((1n<<BigInt(n))-1n)||0n}
function canon(n,kind) {
 const L=seq(2*n,kind).filter(x=>x>=2),out=new Int32Array(n+1);let k=n,j=L.length-1;
 while(k){while(L[j]>2*k)j--;const p=L[j],t=p-1-k;if(!(t>=0&&t<k))throw Error('canonical');for(let i=t+1;i<=k;i++)out[i]=p-i;k=t}
 return [out,L];
}
function uniqueByCycles(n,kind){
 let [p,L]=canon(n,kind),d=new Int32Array(n+1),inv=new Int32Array(n+1),Q=[];
 for(let i=1;i<=n;i++){inv[p[i]]=i;}
 for(let i=1;i<=n;i++)for(let m of L){let j=m-i;if(j>0&&j<=n&&j!==p[i])d[inv[j]]++;}
 for(let i=1;i<=n;i++)if(!d[i])Q.push(i);
 for(let t=0;t<Q.length;t++){let i=Q[t];for(let m of L){let j=m-i;if(j>0&&j<=n&&j!==p[i]&&!--d[inv[j]])Q.push(inv[j]);}}
 return Q.length===n;
}
function lucasPred(N){
 let F=[0,1];while(F.at(-1)<=N)F.push(F.at(-1)+F.at(-2));
 let U=new Set([1]);for(let j=3;j+1<F.length;j++)U.add(F[j+1]-([1,2].includes(j%4)?1:0));return U;
}
function controls(){
 let p=lucasPred(6000),nodes=0,cmp=0,j=0;
 for(let n=1;n<=6000;n++){if(uniqueByCycles(n,'L')!==p.has(n))throw Error('cycle mismatch '+n);nodes+=n;j++;}
 for(let kind of ['L','F'])for(let n=1;n<=23;n++){if(brute(n,kind)!==count(n,kind))throw Error('permanent mismatch '+n);cmp++;}
 for(let [n,i,j] of [[14,1,8],[23,2,13]]){let [p,L]=canon(n,'L'),v=p.slice();[v[i],v[j]]=[v[j],v[i]];for(let i=1;i<=n;i++)if(!L.includes(i+p[i])||!L.includes(i+v[i]))throw Error('bad switch');if(v[i]===p[i])throw Error('same');}
 return {nodes,cmp,cycleSizes:j};
}
function cmpShift(a,as,b,bs){
 if(as>=bs){let x=a<<BigInt(as-bs);return x>b?1:x<b?-1:0;}
 let y=b<<BigInt(bs-as);return a>y?1:a<y?-1:0;
}
function compareRate(a,n,b,m){
 const s=Math.max(0,a.toString(2).length-20),t=Math.max(0,b.toString(2).length-20),A=a>>BigInt(s),B=b>>BigInt(t);
 let x=BigInt(m),y=BigInt(n);
 if(cmpShift(A**x,s*m,(B+(t?1n:0n))**y,t*n)>0)return 1;
 if(cmpShift((A+(s?1n:0n))**x,s*m,B**y,t*n)<0)return -1;
 return cmpShift(a**x,0,b**y,0);
}
function records(N){
 let measures=[],best=1,b=1n;
 for(let n=2;n<=N;n++){
 let a=count(n,'F');if(compareRate(a,n,b,best)>0){best=n;b=a;measures.push(n);}
 }
 let P=seq(N+2,'F').filter(x=>x>=5&&x-1<=N).map(x=>x-1);
 if(P.join()!=measures.join())throw Error('conjecture mismatch '+measures);
 return measures;
}
if(typeof process!=="undefined"&&process.argv[1])console.log(JSON.stringify({control:controls(),records:records(Number(process.argv[2]||4000))}));
