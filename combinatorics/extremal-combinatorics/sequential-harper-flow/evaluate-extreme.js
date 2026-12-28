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

const out=[];for(let n of [9,17,33,65,129]){const q=499,a=249,H=(n-1)/2;out.push({...exactAverage(q,n,a,H),...prediction(q,n,a,H)})}
for(let q of [1,2,3,4,8,16])for(let n of [33,129,513])for(let p of [.25,.5,.75]){let a=Math.floor(q*.5),H=Math.round((n-1)*p);out.push({...exactAverage(q,n,a,H),...prediction(q,n,a,H)})}
console.log(JSON.stringify(out,null,2));