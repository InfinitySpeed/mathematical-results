// Exact finite inequality census. Node: node this-file.js
function ispp(q){for(let p=2;p<=q;p++){if(q%p)continue;let n=q;while(n%p===0)n/=p;return n===1}return false}
function primes(n){let out=[];for(let p=2;p<=n;p++){let a=true;for(let i=2;i*i<=p;i++)if(p%i===0){a=false;break}if(a)out.push(p)}return out}
function rt(n,k){let a=0n,b=1n<<BigInt(Math.ceil(n.toString(2).length/k)+1);while(b-a>1n){let c=(a+b)/2n;if(c**BigInt(k)>=n)b=c;else a=c}return b}
function m(D,k){return (D+1)*(D+2)/2+k*(D-k)}function maxM(D){return m(D,Math.floor(D/2))}
let out=[];
for(let D=1;D<=25;D++)for(let k=0;k<=Math.floor(D/2);k++)for(let q=3;q<=D;q++)if(ispp(q)){
 let M=m(D,k),d=D+k,Q=BigInt(q)**BigInt(M),N=Q-1n,J=0n,K=0n;
 for(let r=2;r<=D;r++)if(M%r===0){let w=Math.floor(D/r);J+=BigInt(w+1)*BigInt(q)**BigInt(r*maxM(w))}
 for(let p of primes(D))if((q-1)%p===0){let w=Math.floor(D/p),max=0;for(let l=0;l<=D;l++){let t=0;for(let a=0;a<=D;a++)for(let b=0;b<=w;b++)if(a+p*b>=l&&a+p*b<=l+D)t++;max=Math.max(max,t)}K+=BigInt((q-1)*(D+1))*BigInt(q)**BigInt(max)}
 let E=27n*rt(Q,4)*(BigInt(d*d)*rt(Q,2)+BigInt(d*d+2*d+1)),inv=5n*rt(Q,16),A=N*(Q+E)+BigInt(d)*Q*(J+K)*inv*BigInt(q-1),B=BigInt(q-1)*N*N;
 out.push({D,k,q,m:M,ok:A<B});
}
console.log(JSON.stringify({total:out.length,pass:out.filter(x=>x.ok).length,fail:out.filter(x=>!x.ok)},null,2));