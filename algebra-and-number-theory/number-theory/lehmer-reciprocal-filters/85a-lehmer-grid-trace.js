"use strict";
const m=6,N=2*m,R=8;
const bin=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
const C=Array.from({length:N+1},(_,j)=>bin(N,j)), B=Array.from({length:N+1},(_,j)=>bin(N-2,j-1));
const abs=x=>x<0n?-x:x;
function graeffe(a){
 const c=Array(N+1).fill(0n);
 for(let i=0;i<=N;i++)for(let j=i&1;j<=N;j+=2)c[(i+j)/2]+=(j&1?-1n:1n)*a[i]*a[j];
 return c;
}
function fixedTrace(a,X,Y){
 const D=X*Y,e=(X-Y)**2n,s=-a[N-1],s2=s*s-2n*a[N-2]+BigInt(N); // sum of trace-root squares
 let L=s*D-e,H=s*D+e;const edge=BigInt(N)*D;
 if(L>edge||H<-edge)return true;
 L=L<-edge?-edge:L;H=H>edge?edge:H;
 let psi=null;
 for(let j=0;j<=m;j++){
    const b=BigInt(-N+4*j)*D;
    if(L<=b&&b<=H){psi=BigInt(4*m)*D*D;break;}
    if(j<m && b<L&&H<b+4n*D){const p=(L-b-2n*D)**2n,q=(H-b-2n*D)**2n;psi=BigInt(4*(m-1))*D*D+(p>q?p:q);break;}
 }
 if(psi===null)throw Error('missing feasible segment');
 return s2*D*D>psi+4n*e*D+e*e;
}

function gridTrace(a,X,Y){
  const D=X*Y,e=(X-Y)**2n,s=-a[N-1];
  if(e>4n*D||(s+BigInt(N))%4n!==0n) return false;
  const s2=s*s-2n*a[N-2]+BigInt(N);
  return (s2-BigInt(4*m))*D*D>2n*e*(e>D?e:D);
}
const Rplus=R+1,old=Array(R+2).fill(0),fresh=Array(R+2).fill(0);
let corpus=0, earlier=0,later=0,terminalChanges=0;const earlierExamples=[];
function check(a){
 const input=a.slice(1,m+1).map(Number);
 let X=1177n,Y=1000n,b=Rplus,c=Rplus;
 for(let r=0;r<=R;r++){
   const classical=fixedTrace(a,X,Y)||a.some((x,j)=>abs(x)*X*Y>C[j]*X*Y+B[j]*(X-Y)**2n);
   if(c===Rplus&&(classical||gridTrace(a,X,Y)))c=r;
   if(classical){b=r;break;}
   if(r!==R){
     const y=graeffe(a);
     if(corpus%199===0){
        const z=Array(N+1).fill(0n);
        for(let i=0;i<=N;i+=2)for(let j=0;j<=N;j+=2)z[(i+j)/2]+=a[i]*a[j];
        for(let i=1;i<=N;i+=2)for(let j=1;j<=N;j+=2)z[(i+j)/2]-=a[i]*a[j];
        if(z.some((v,i)=>y[i]!==v))throw Error('Graeffe disagreement');
     }
     a=y;X*=X;Y*=Y;
   }
 }
 old[b]++;fresh[c]++;
 if(c<b){earlier++;earlierExamples.push({input,old:b,fresh:c});}
 if(c>b)later++;
 if(b===Rplus&&c!==Rplus)terminalChanges++;
}
function visit(w){
 if(w.length===m){corpus++;check([1n,...w,...w.slice(0,-1).reverse(),1n]);return;}
 for(let x=-2;x<=2;x++)visit(w.concat(BigInt(x)));
}
visit([]);
const steps=(a)=>a.reduce((z,x,r)=>z+Math.min(r,R)*x,0);
let equality=0;
for(let m=2;m<=20;m++)for(let nplus=1;nplus<m;nplus++){
  // r=3/2, T=r²=9/4 gives delta=25/36, two exterior trace roots ±13/6.
  const h=[13n,-13n,...Array(nplus-1).fill(12n),...Array(m-nplus-1).fill(-12n)];
  if(h.reduce((a,b)=>a+b*b,0n)!==144n*BigInt(m)+50n)throw Error('wrong sharpness');
  if(h.reduce((a,b)=>a+b,0n)!==BigInt(2*nplus-m)*12n)throw Error('trace changed');
  equality++;
}

let splitControls=0,largeSharp=0;
for(let J=1;J<=6;J++){
 const power=(j)=>4n**BigInt(j),den=(j)=>3n**BigInt(j);
 const D=power(J)*den(J),e=(power(J)-den(J))**2n,abs=x=>x<0n?-x:x;
 const cap=2n*e*(e>D?e:D);
 for(let i=0;i<=J;i++)for(let j=0;i+j<=J;j++){
   const a=(power(i)-den(i))**2n*(D/(power(i)*den(i)));
   const b=(power(j)-den(j))**2n*(D/(power(j)*den(j)));
   const t=abs(a-b);
   const excess=4n*(a+b-t)*D+t*t+a*a+b*b;
   if(excess>cap)throw Error('wrong split bound');
   splitControls++;
 }
 if(e>D){
   const h=[2n*D+e,2n*D-e,-2n*D];
   if(h.reduce((a,b)=>a+b,0n)!==2n*D||h.reduce((a,b)=>a+b*b,0n)!==12n*D*D+cap)
     throw Error('wrong large-delta extremizer');
   largeSharp++;
 }
}
if(later!==0)throw Error('screen became weaker');
console.log(JSON.stringify({corpus,old,fresh,earlier,terminalChanges,earlierExamples,splitControls,largeSharp,stepsBefore:steps(old),stepsAfter:steps(fresh),equality}));
