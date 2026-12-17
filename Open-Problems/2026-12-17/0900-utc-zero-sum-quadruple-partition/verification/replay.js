
function group(A){let n=A.reduce((a,b)=>a*b,1),D=A.map((_,i)=>A.slice(0,i).reduce((a,b)=>a*b,1));
 const vals=Array.from({length:n},(_,i)=>A.map((a,j)=>Math.floor(i/D[j])%a));
 const plus=vals.map(x=>vals.map(y=>A.reduce((s,a,j)=>s+((x[j]+y[j])%a)*D[j],0)));
 const neg=plus.map(a=>a.indexOf(0));
 return {n,A,D,plus,neg};}
function has4(G,S){
 let {plus:P,neg:N}=G,n=S.length;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(P[S[a]][S[b]]===N[P[S[c]][S[d]]])return true;
 return false;
}
function first8(G,cap=1e7){
 let {plus:P,neg:N,n}=G,A=[],vis=0,w=null;
 function rec(j,s){if(++vis>cap)return true;if(A.length===7){let z=N[s];if(z>=j&&!has4(G,[...A,z])){w=[...A,z];return true;}return false;}
 for(let i=j;i<=n-(8-A.length);i++){A.push(i);if(rec(i+1,P[s][i]))return true;A.pop();}
 return false;}
 rec(0,0);return {w,vis,done:vis<=cap};
}

function tuples(){
 let R=[];function go(A){if(A.length)R.push(A);if(A.length>=5)return;for(let i=2;i<=18;i++)if(!A.length||i%A.at(-1)===0)go([...A,i]);}
 go([]);return R.sort((a,b)=>a.reduce((x,y)=>x*y,1)-b.reduce((x,y)=>x*y,1));
}
function sub(A,B){return A.length>=B.length&&B.every((b,i)=>A[A.length-B.length+i]%b===0);}

function allSmall(G,mode){let {n,plus:P,neg:N}=G,D=1<<n;
 if(n>20)throw Error('not small');
 let A=new Uint8Array(D),C=new Uint8Array(D),H=new Uint8Array(D),good=new Uint8Array(D),hits=[],z=0,B=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=N[P[P[i][j]][k]];if(a>k)B[i].push((1<<i)|(1<<j)|(1<<k)|(1<<a));}
 let F=B.flat();
 good[0]=1;
 for(let m=1;m<D;m++){let f=m&-m,j=31-Math.clz32(f),r=m^f;A[m]=P[A[r]][j];C[m]=C[r]+1;if(C[m]%4||A[m])continue;
  if(mode===0){good[m]=B[j].some(b=>(b&m)===b&&good[m^b]);}
  else {let any=F.some(b=>(b&m)===b);if(!any){hits.push(C[m]);H[m]=1;}else good[m]=1;}
  if(!mode&&!good[m])hits.push(C[m]);
  z++;
 }
 return {min:hits.length?Math.min(...hits):null,hits:hits.length,z};
}

const WIT=[[[4,4],[0,1,2,3,4,5,6,7]],[[2,2,6],[0,1,2,4,5,6,7,11]],[[2,12],[0,1,2,3,4,5,6,7]],[[5,5],[0,1,2,3,5,6,7,11]],[[3,3,3],[0,1,2,3,4,9,10,13]],[[3,9],[0,1,2,3,4,5,6,12]],[[2,14],[0,1,2,3,4,5,6,11]],[[2,2,2,4],[0,1,2,4,8,9,10,12]],[[2,2,8],[0,1,2,4,5,6,7,19]],[[2,16],[0,1,2,3,4,5,6,15]],[[2,18],[0,1,2,3,4,5,6,19]],[[3,12],[0,1,2,3,4,5,6,21]],[[6,6],[0,1,2,4,6,7,8,20]],[[2,2,10],[0,1,2,4,5,6,7,27]],[[3,15],[0,1,2,3,4,5,6,30]],[[7,7],[0,1,2,3,5,7,8,37]],[[11,11],[0,1,2,3,4,9,11,113]],[[13,13],[0,1,2,3,4,11,13,161]],[[17,17],[0,1,2,3,4,5,17,274]],[[2,2,2,2,2,2],[0,1,2,4,8,16,32,63]]];
const extra=[[2,4],[3,3],[2,6],[2,2,4],[2,8],[3,6],[2,10]];
const A0=Array.from({length:18},(_,i)=>i===0?[]:[i+1]).concat(extra);
function cyclic(n){if(n<19)throw Error('n');if(n<21)return [0,1,2,3,4,5,6,2*n-21];if(n<28)return [0,1,2,3,4,5,n-14,n-1];return [0,1,2,3,4,5,6,n-21];}
function direct(A,S){
 let n=A.reduce((x,y)=>x*y,1),D=A.map((_,i)=>A.slice(0,i).reduce((a,b)=>a*b,1));
 if(S.length!==8||new Set(S).size!==8||S.some(v=>v<0||v>=n))throw Error('size');
 function zero(L){return A.every((m,i)=>L.reduce((s,x)=>s+Math.floor(x/D[i])%m,0)%m===0);}
 if(!zero(S))throw Error('whole');
 let N=0;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){if(zero([S[i],S[j],S[k],S[l]]))throw Error('quad');N++;}
 return N;
}
let vd=0;for(let [A,S] of WIT)vd+=direct(A,S);
for(let n=19;n<=300;n++)vd+=direct([n],cyclic(n));
function secondTuples(){
 let out=new Set;
 for(let m=2;m<=18;m++){
 let a=m,peq=[];for(let p=2;p<=a;p++)if(a%p===0){let e=0;while(a%p===0){a/=p;e++;}peq.push([p,e]);}
 function mix(i,W){if(i===peq.length){out.add(W.filter(x=>x>1).join());return;}
 let [p,e]=peq[i];function asgn(j,Z,l){if(j===4){let C=[...Z,e];mix(i+1,W.map((x,k)=>x*p**C[k]));return;}for(let t=l;t<=e;t++)asgn(j+1,[...Z,t],t);}
 asgn(0,[],0);}
 mix(0,[1,1,1,1,1]);
 }
 return out;
}
let X=tuples(),Y=secondTuples();if(X.length!==Y.size||X.some(A=>!Y.has(A.join())))throw Error('invariant factor universe');
let w=0,u=0;
for(let A of X){
 const q=WIT.some(([B])=>sub(A,B));
 const r=A0.some(B=>A.join()===B.join())||A.every(x=>x===2);
 if(q===r)throw Error('unclassified or overlap '+A);
 w+=+q;u+=+r;
}
let tot=0;
for(let A of A0){let G=group(A),a=allSmall(G,0),b=allSmall(G,1);
 if(a.z!==b.z||a.hits||b.hits)throw Error('exception failure '+A);tot+=a.z;
}
for(let n of [8,16,32]){
 let b=0;
 // Distinct pair sums in a four-free set imply at most n−1 such pairs.
 for(let m=8;m<=n;m+=4)if(m===8||m*(m-1)/2>n-1)b++;
 if(b!==n/4-1)throw Error('binary cutoff');
}
console.log({covered:w,exceptions:u,groups:X.length,finiteExceptionFamilies:A0.length,zeroSumSubsets:tot,witnessQuadruples:vd});
