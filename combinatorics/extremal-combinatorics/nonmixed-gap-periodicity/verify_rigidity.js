function gcd(a,b){return b?gcd(b,a%b):a}
function mod(x,P){return (x%P+P)%P}
function run(){
let stats={adjacent:{cases:0,solutions:0,nodes:0},remainder:{cases:0,solutions:0,nodes:0}};
for(let a=2;a<=17;a++)for(let b=1;b<a;b++)if(gcd(a,b)===1)for(let k=1;k<=5;k++)for(let m=1;m<=5;m++){
 let K=k+m+1,r=mod(a-b,K);if(r!==1&&r!==K-1)continue;
 let [u,v,l,o]=r===1?[a,b,k,m]:[b,a,m,k],d=Math.floor((u-v)/K),H=v+l*d,N=l*u+(o+1)*v,h=u-v;
 if(N>65||H>8)continue;
 let M0=[];for(let i=0;i<=k;i++)for(let j=0;j<=m;j++)if(i+j)M0.push(i*a+j*b);
 function check(P,expect,mode){
  let M=new Set(M0.flatMap(w=>[mod(w,P),mod(-w,P)])),target=P*H/N,count=0,nodes=0;
  let V=Array.from({length:P-1},(_,i)=>i+1).filter(x=>!M.has(x));
  function walk(A,V){nodes++;if(A.length===target){count++;if(!expect)throw Error("unexpected optimum");let C=new Set(A),ok=false;for(let t of A){let n=0;for(let i=0;i<target;i++){let x=mode==="adjacent"?mod(t+Math.floor(i/H)*N+(i%H),P):mod(t+i*h,P);if(C.has(x))n++}if(n===target){ok=true;break}}if(!ok)throw Error("shape");return}
   let need=target-A.length;while(V.length>=need){let x=V.pop();walk([...A,x],V.filter(y=>!M.has(mod(y-x,P))))}}
  if(!M.has(0))walk([0],V);
  if(expect&&count!==H)throw Error("count");
  stats[mode].cases++;stats[mode].solutions+=count;stats[mode].nodes+=nodes;
 }
 check(N,true,"remainder");if(a===b+1)for(let P=N/gcd(H,N);P<=Math.min(3*N,100);P+=N/gcd(H,N))if(P*H/N<=8)check(P,P%N===0,"adjacent");
}
return stats;
}
console.log(JSON.stringify(run()));