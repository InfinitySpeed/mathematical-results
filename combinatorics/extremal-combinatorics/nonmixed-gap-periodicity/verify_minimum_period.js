function gcd(a,b){return b?gcd(b,a%b):a}
function mod(x,P){return (x%P+P)%P}
function verify(a,b,k,m,P,C){
 const A=new Set(C),p=A.size,K=k+m+1,s=P-K*p;if(s<0)throw Error("negative holes");
 const h=a-b;let more=0;
 for(let [u,v,l] of [[a,b,k],[b,a,m]]){
  let dh=u-v,U=new Set;for(let i=1;i<=l;i++)for(let x of A)U.add(mod(x+i*u,P));
  if(U.size!==l*p)throw Error("overlap");
  let c=[...U].filter(x=>!U.has(mod(x+dh,P))).length;
  if(c>s)throw Error("boundary exceeds holes");
  let R=[...A].filter(x=>!A.has(mod(x+dh,P))),L=[...A].filter(x=>!A.has(mod(x-dh,P)));
  let seen=new Set(),sum=0,matched=0;
  for(let x of R){let hit=0;for(let d=1;d<l;d++){let y=mod(x+dh+d*u,P);if(L.includes(y)){if(hit++||seen.has(y))throw Error("multiple match");seen.add(y);sum+=d;matched++}}}
  if(c!==l*(R.length-matched)+sum)throw Error("boundary count");
  if(s<l){more++;if(mod(dh*p+u*c,P)!==0)throw Error("congruence")}
 }
 return more
}
function egcd(a,b){if(b===0)return [1,0];let[x,y]=egcd(b,a%b);return [y,x-Math.floor(a/b)*y]}
let subsets=0,instances=0,critical=0,witnesses=0,maxFactor=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let k=1;k<=5;k++)for(let m=1;m<=5;m++){
 let K=k+m+1;
 for(let P=K;P<=25;P++){
  let M=new Set;for(let i=0;i<=k;i++)for(let j=0;j<=m;j++)if(i+j){let x=mod(i*a+j*b,P);M.add(x);M.add(mod(-x,P));}
  if(M.has(0))continue;let V=Array.from({length:P-1},(_,i)=>i+1).filter(x=>!M.has(x));
  function rec(A,t){subsets++;critical+=verify(a,b,k,m,P,A);for(let i=t;i<V.length;i++)if(A.every(x=>!M.has(V[i]-x)))rec([...A,V[i]],i+1)}
  rec([0],0);instances++;
 }
 if(gcd(a,b)!==1)continue;let r=mod(a-b,K);if(r!==1&&r!==K-1)continue;
 let [u,v,l,o]=r===1?[a,b,k,m]:[b,a,m,k],d=Math.floor((u-v)/K),H=v+l*d,N=l*u+(o+1)*v;
 let[x,y]=egcd(u,v),w=mod(x*(H+1)+y*H,N),C=Array.from({length:N},(_,i)=>i).filter(i=>mod(i*w,N)<H);
 if(C.length!==H)throw Error("witness size");let D=new Set;for(let i=0;i<=k;i++)for(let j=0;j<=m;j++)if(i+j)D.add(mod(i*a+j*b,N));
 for(let x of C)for(let y of C)if(D.has(mod(x-y,N)))throw Error("witness conflict");
 verify(a,b,k,m,N,C);witnesses++;maxFactor=Math.max(maxFactor,gcd(H,N));
}
console.log(JSON.stringify({instances,subsets,critical,witnesses,maxFactor}));