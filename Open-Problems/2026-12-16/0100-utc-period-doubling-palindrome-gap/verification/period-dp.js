function periodDouble(N){
 const ctz=x=>31-Math.clz32(x&-x);
 const A=new Uint8Array(N+1), F=new Uint8Array((N>>>1)+4);
 let worst=0,first=[],nCounts=[],excessAt=new Map(),bestCut=new Int32Array(N+1);
 F[1]=1;for(let j=2;j<F.length;j++) F[j]=(j&1)?1+Math.min(F[j>>>1],F[(j>>>1)+1]):F[j>>>1];
 let checks=0,edgeCount=0;
 for(let n=1;n<=N;n++){
   let best=A[n-1]+1,bcut=n-1;
   if(n>=2 && !(ctz(n)&1) && !(ctz(n-1)&1) && A[n-2]+1<best){best=A[n-2]+1;bcut=n-2;}
   for(let p=1,t=0;p<=n;p*=2,t++){
     let c=((n>>>t)|1)*p;if(c>n)c-=2*p;
     for(let j=0;j<2&&c*2>n;j++,c-=2*p){
       let half=c>>>t;
       let radius=(half>1 && !((ctz(half-1)^ctz(half+1))&1) ? 3*p:p)-1;
       if(n-c<=radius){
         const m=2*c-n-1;edgeCount++;
         if(A[m]+1<best){best=A[m]+1;bcut=m;}
       }
       checks++;
     }
   }
   A[n]=best;bestCut[n]=bcut;
   const ex=best-F[(n+1)>>>1];
   if(ex<0)throw Error('lower bound violation at '+n);
   if(ex>worst){worst=ex;first.push([n,best,ex]);}
   nCounts[ex]=(nCounts[ex]||0)+1;
   if(!excessAt.has(ex))excessAt.set(ex,n);
 }
 return {A,F,bestCut,checks,edgeCount,nCounts,first,worst,excessAt:[...excessAt]};
}
const N=Number(process.argv[2]||8388608);const R=periodDouble(N);console.log(JSON.stringify({N,checks:R.checks,edgeCount:R.edgeCount,nCounts:R.nCounts,first:R.first,at:[72,299691,N].filter(x=>x<=N).map(n=>[n,R.A[n],R.F[(n+1)>>>1]])},null,2));
