
function search(h,seed,N,kind,init){
 const n=2*h-1;let x=seed>>>0;
 const u=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0;},r=d=>u()%d;
 const T=new Int16Array(h*n),C=new Int16Array(h*n),P=new Int16Array(n);
 for(let d=0;d<n;d++)P[d]=1+(kind&1?Math.floor(4*(Math.abs(d-h+1)/(h-1))**2):0);
 for(let j=0;j<n;j++){
  const a=Array.from({length:h},(_,i)=>i);
  if(init){for(let i=0;i<h;i++)a[i]=init[j*h+i];}
  else if(kind&2){let k=r(h),rev=r(2);for(let i=0;i<h;i++)a[i]=(k+(rev?h-i:i))%h;}
  else for(let i=h-1;i>0;i--){let b=r(i+1);[a[i],a[b]]=[a[b],a[i]];}
  T.set(a,j*h);
 }
 let E=0;
 function add(i,d,v){const k=i*n+d,z=C[k];C[k]+=v;let cost=P[d]*(v===1?z:1-z);E+=cost;}
 for(let j=0;j<n;j++)for(let i=0;i<h;i++)add(i,h-1+T[((j+1)%n)*h+i]-T[j*h+i],1);
 let best=E,W=T.slice();
 function mutate(j,i,k){
  let a=j*h,b=((j+1)%n)*h,c=((j+n-1)%n)*h,f=T[a+i],g=T[a+k];
  add(i,h-1+T[b+i]-f,-1);add(i,h-1+f-T[c+i],-1);
  add(k,h-1+T[b+k]-g,-1);add(k,h-1+g-T[c+k],-1);
  add(i,h-1+T[b+i]-g,1);add(i,h-1+g-T[c+i],1);
  add(k,h-1+T[b+k]-f,1);add(k,h-1+f-T[c+k],1);
  T[a+i]=g;T[a+k]=f;
 }
 for(let q=0;q<N&&E;q++){
  const F=q/N, T0=(kind&1?4:1.55)*(1-F)**2+0.07;
  let j=r(n),i=r(h),k=r(h-1);if(k>=i)k++;
  let old=E;mutate(j,i,k);
  if(E>old&&u()/4294967296>=Math.exp((old-E)/T0))mutate(j,i,k);
  if(E<best){best=E;W=T.slice();}
 }
 return {h,seed,best,T:[...W]};
}
for(let h of [2,3,7,9,13,19,21,22,23]){let rec=null;for(let i=0;i<4;i++){let z=search(h,4477239+i*1664,1800000,i);if(!rec||z.best<rec.best)rec=z;if(!z.best)break;}console.log(JSON.stringify({h,seed:rec.seed,best:rec.best}));}
