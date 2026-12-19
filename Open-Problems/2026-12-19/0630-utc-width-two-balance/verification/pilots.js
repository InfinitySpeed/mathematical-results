
function strip(n,broken,extras=[]){
 const s=(n+1)>>1,t=n>>1,P=Array.from({length:n},()=>0),Q=new Set(broken);
 for(let i=0;i<n;i++){if(i>=2)P[i]=0;if(i>=3&&!Q.has(i-3))P[i]=(i-3>>1)+1}
 for(let [a,b] of extras){if((a^b)&1)P[b]=Math.max(P[b],(a>>1)+1);}
 const lo=[],hi=[];
 for(let k=0;k<=n;k++){let l=Infinity,h=-1;for(let i=Math.max(0,k-t);i<=Math.min(k,s);i++){let j=k-i;let ok=true;for(let a=0;a<i;a++)if(P[2*a]>j)ok=false;for(let a=0;a<j;a++)if(P[2*a+1]>i)ok=false;if(ok){l=Math.min(i,l);h=i}}lo.push(l);hi.push(h);}
 return {lo,hi,n,s,t};
}
function uq(a){let n=16*a+34,s=n/2, M=[6,...Array.from({length:a+1},(_,k)=>8+4*k)], B=[];M=[...M,...M.map(j=>s+2-j)];for(let j=1;j<=n-4;j+=4)B.push(j);for(let j of M)B.push(2*j-4);return strip(n,B);}
function q23(){return strip(23,[1,5,8,9,10,11,14,18],[[8,13],[9,14]]);}
function score(X,exact=false){
 const {n,lo,hi,s,t}=X, Z=exact?0n:0,O=exact?1n:1;
 if(lo[0]!==0||hi[0]!==0||lo[n]!==s||hi[n]!==s)return null;
 for(let k=1;k<=n;k++)if(lo[k]<Math.max(0,k-t)||hi[k]>Math.min(k,s)||lo[k]-lo[k-1]<0||lo[k]-lo[k-1]>1||hi[k]-hi[k-1]<0||hi[k]-hi[k-1]>1||(k<n&&lo[k]>=hi[k]))return null;
 const F=[[O]],R=Array(n+1);R[n]=[O];
 const get=(A,k,i)=>A[k][i-lo[k]]??Z;
 for(let k=1;k<=n;k++){const a=[];for(let i=lo[k];i<=hi[k];i++)a.push(get(F,k-1,i-1)+get(F,k-1,i));F[k]=a;}
 for(let k=n-1;k>=0;k--){const a=[];for(let i=lo[k];i<=hi[k];i++)a.push(get(R,k+1,i+1)+get(R,k+1,i));R[k]=a;}
 const den=F[n][0],D=Array.from({length:s+1},()=>Array(t+1).fill(Z));
 for(let k=1;k<=n;k++) for(let i=Math.max(1,lo[k]);i<=hi[k];i++)D[i][k-i]=get(F,k-1,i-1)*get(R,k,i);
 let num=Z,pairs=[];
 for(let i=1;i<=s;i++){let p=Z;for(let j=1;j<=t;j++){p+=D[i][j-1];let b=p<den-p?p:den-p;if(b>num){num=b;pairs=[];}if(b===num)pairs.push([i,j]);}}
 return {num,den,pairs};
}
function change(X,j,l,h){let Y={...X,lo:[...X.lo],hi:[...X.hi]};Y.lo[j]+=l;Y.hi[j]+=h;return Y;}
function edits(X,mode=0){const out=[]; for(let j=2;j<X.n-1;j++)for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++){if(!l&&!h)continue;if(mode===0&&(l&&h))continue;let Y=change(X,j,l,h);if(score(Y))out.push([Y,j,l,h]);}return out;}
function key(X){return X.lo.join(",")+"/"+X.hi.join(",");}
function fract(a){return Number(a.num)/Number(a.den);}

function beam(X,rounds,K,mode){let b=[[X,fract(score(X)),[]]], seen=new Set([key(X)]),log=[];for(let z=0;z<rounds;z++){let nb=[];for(let [x,v,ops] of b)for(let [y,j,l,h] of edits(x,mode)){let k=key(y);if(seen.has(k))continue;seen.add(k);nb.push([y,fract(score(y)),[...ops,[j,l,h]]]);}
nb.sort((a,b)=>a[1]-b[1]);b=nb.slice(0,K);log.push([seen.size,nb.length,b[0]]);}return log;}

function hunt(X, count, seed, maxW=5){
 let x=X,v=fract(score(X)),best=[x,v],valid=0,accepted=0,record=[];
 const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
 for(let k=0;k<count;k++){
  const cyc=2000,t=(k%cyc)/(cyc-1);
  if(k%cyc===0){x=best[0];v=best[1];}
  const j=2+Math.floor(rng()*(x.n-3)), l=rng()<0.5?-1:1, h=rng()<0.5?-1:1;
  let y={...x,lo:x.lo.slice(),hi:x.hi.slice()};
  let mode=Math.floor(rng()*6), len= mode>=3?1+Math.floor(rng()*6):1;
  for(let i=j;i<Math.min(x.n-1,j+len);i++){
   if(mode%3!==1)y.lo[i]+=l;if(mode%3!==0)y.hi[i]+=h;
   if(y.hi[i]-y.lo[i]>=maxW){y=null;break;}
  }
  if(!y)continue;
  const z=score(y);if(!z)continue;
  const a=fract(z);valid++;
  if(a<best[1]){best=[y,a];record.push([k,a]);}
  const temp=0.005*(1-t)**3+1e-8;
  if(a<=v||rng()<Math.exp((v-a)/temp)){x=y;v=a;accepted++;}
 }
 return {best,valid,accepted,record};
}
console.log(JSON.stringify({beams:[beam(q23(),6,100,1),beam(uq(0),5,80,1),beam(uq(1),5,60,1)],annealing:[hunt(q23(),120000,725),hunt(uq(0),100000,105723),hunt(uq(2),120000,514211,4)]}));
