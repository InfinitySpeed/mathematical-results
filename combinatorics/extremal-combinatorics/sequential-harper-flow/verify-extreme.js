const SCALE=1n<<80n;
function ceildiv(a,b){return(a+b-1n)/b}
function interval(num,den){if(num<0n||den<=0n||num>den)throw Error("bad probability");return [num*SCALE/den,ceildiv(num*SCALE,den)]}
function mul(A,B){return [A[0]*B[0]/SCALE,ceildiv(A[1]*B[1],SCALE)]}
function add(A,B){return [A[0]+B[0],A[1]+B[1]]}
function probmul(A,num,den){num=BigInt(num);den=BigInt(den);return [A[0]*num/den,ceildiv(A[1]*num,den)]}
function oneMinus(A){return [SCALE-A[1],SCALE-A[0]]}
function prefix(a){let b=[0n];for(let x of a)b.push(b.at(-1)+x);return b}
function at(a,i){return i<0||i>=a.length?0n:a[i]}
function range(pre,a,b){if(a>b||b<0||a>=pre.length-1)return 0n;return pre[Math.min(b+1,pre.length-1)]-pre[Math.max(0,a)]}
function expand(prev,q){let curr=Array(prev.length+q).fill(0n),s=0n;for(let i=0;i<curr.length;i++){s+=at(prev,i)-at(prev,i-q-1);curr[i]=s}return curr}
function share(prev,cur,pre,a,b){let s=a+b;let A=range(pre,s-a,s),Ap=range(pre,s+1-a,s+1);let den=at(prev,b)*at(cur,s+1),num=A*at(cur,s+1)-Ap*at(cur,s);return interval(num,den)}
function getShares(q,n,a,H){let N=n-1,S=Array.from({length:n},()=>new Map),Z=Array.from({length:n},()=>new Map);S[0].set(0,[SCALE,SCALE]);let prev=Array(q+1).fill(1n),count=0;
for(let m=2;m<=n;m++){let cur=expand(prev,q),pre=prefix(prev),l=m-1,r=m-2;
for(let k=Math.max(0,l-(N-H));k<=Math.min(H,l);k++){S[l].set(k,share(prev,cur,pre,a,q*k));count++}
for(let k=Math.max(0,r-(N-H));k<=Math.min(H,r);k++){if(r-k<N-H){Z[r].set(k,share(prev,cur,pre,0,q*k+a));count++}}
prev=cur}
return {S,Z,count}}
function exactAverage(q,n,a,H){let N=n-1,{S,Z,count}=getShares(q,n,a,H),T=Array.from({length:n},()=>new Map);T[N].set(H,[SCALE,SCALE]);for(let l=N-1;l>=0;l--){for(let k=Math.max(0,l-(N-H));k<=Math.min(H,l);k++){let high=H-k,low=N-H-(l-k),A=[0n,0n];if(high>0)A=add(A,probmul(T[l+1].get(k+1),high,N-l));if(low>0)A=add(A,probmul(mul(oneMinus(Z[l].get(k)),T[l+1].get(k)),low,N-l));T[l].set(k,A)}}
let probs=new Map([[0,[SCALE,SCALE]]]),out=[0n,0n],massErrors=[];
for(let l=0;l<=N;l++){let sum=[0n,0n],next=new Map;function put(k,p){next.set(k,add(next.get(k)??[0n,0n],p))}
 for(let [k,P] of probs){sum=add(sum,mul(mul(P,S[l].get(k)),T[l].get(k)));if(l<N){let high=H-k,low=N-H-(l-k);if(high>0)put(k+1,probmul(P,high,N-l));if(low>0)put(k,probmul(P,low,N-l));}}
 out=add(out,sum);probs=next;}
return {q,n,a,H,lo:Number(out[0])/Number(SCALE),hi:Number(out[1])/Number(SCALE),widthQuanta:(out[1]-out[0]).toString(),scale:SCALE.toString(),bounds:out.map(x=>x.toString()),shareChecks:count}}
function tilt(q,p){let lo=-100,hi=100,mean,variance,weights;for(let it=0;it<80;it++){let tau=(lo+hi)/2,off=Math.max(tau,0),w=Array.from({length:q+1},(_,j)=>Math.exp(tau*j/q-off)),sum=w.reduce((a,b)=>a+b,0);weights=w.map(x=>x/sum);mean=weights.reduce((v,x,j)=>v+x*j/q,0);if(mean<p)lo=tau;else hi=tau;}
variance=weights.reduce((v,x,j)=>v+x*(j/q-mean)**2,0);return {tau:(lo+hi)/2,v:variance,weights}}
function prediction(q,n,a,H){let p=H/(n-1),t=tilt(q,p),h=1/q,v=t.v,alpha=h*p*(1-p)/v;let k=h/v*t.weights.slice(0,a+1).reduce((s,w,j)=>s+(p-j/q)*w,0)/t.weights[a];return {alpha,kappa:k,asymptotic:k*(-Math.expm1(-alpha*Math.log(n-1)))/alpha,fixedLimit:k/alpha}}

function layersByTuples(q,n){let L=[null];for(let m=1;m<=n;m++){let counts=Array(m*q+1).fill(0n);function go(d,s){if(d===m){counts[s]++;return}for(let v=0;v<=q;v++)go(d+1,s+v)}go(0,0);L.push(counts)}return L}
function directShare(L,q,m,a,b){let s=a+b,A=0n,Ap=0n;for(let j=0;j<=a;j++){A+=at(L[m-1],s-j);Ap+=at(L[m-1],s+1-j)}let den=L[m-1][b]*L[m][s+1],num=A*L[m][s+1]-Ap*L[m][s];return interval(num,den)}
function brute(q,n,a,H){let L=layersByTuples(q,n),coords=[a,...Array(H).fill(q),...Array(n-1-H).fill(0)],sum=[0n,0n],count=0,checks=0;
function rec(order,mask,rank,W){if(order.length===n){sum=add(sum,W);count++;return}let m=order.length+1;for(let i=0;i<n;i++)if(!(mask>>i&1)){let x=coords[i],w=W;if(m===1){w=i===0?[SCALE,SCALE]:[0n,0n]}else if(i===0){w=directShare(L,q,m,x,rank);checks++}else if(mask&1){let S=directShare(L,q,m,x,rank);w=mul(w,oneMinus(S));checks++}rec([...order,i],mask|1<<i,rank+x,w)}}
rec([],0,0,[0n,0n]);return {count,checks,bounds:probmul(sum,n,count).map(x=>x.toString())}}

let out=[];for(let q=1;q<=4;q++)for(let n=3;n<=7;n++)for(let a of [...new Set([0,Math.floor(q/2),q-1])])for(let H of [...new Set([1,Math.floor((n-1)/2),n-2])]){let f=exactAverage(q,n,a,H),b=brute(q,n,a,H);let ok=BigInt(f.bounds[0])<=BigInt(b.bounds[1])&&BigInt(b.bounds[0])<=BigInt(f.bounds[1]);if(!ok)throw Error("mismatch");out.push({q,n,a,H,...b,ok})}console.log(JSON.stringify(out,null,2));