'use strict';
const maxn=+(process.argv[2]||11), fac=[1], tab=[new Uint32Array([1])], mx=[1];
for(let i=1;i<=maxn;i++)fac[i]=fac[i-1]*i;
const pc=new Uint8Array(1<<maxn);
for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
for(let n=1;n<=maxn;n++){
 const m=n-1,a=new Uint8Array(m), dest=new Uint8Array(m),L=new Uint32Array(n),R=new Uint32Array(n);
 const out=n<maxn?new Uint32Array(fac[n]):null;
 const posUpper=Array.from({length:n},(_,p)=>Array.from({length:n-p},(_,i)=>mx[p+i]*mx[n-1-p-i]).reduce((a,b)=>a+b,0));
 const positions=Array.from({length:n},(_,i)=>i).sort((a,b)=>posUpper[b]-posUpper[a]);
 let best=0,winners=[],calls=0,skip=0,total=0;
 function destRank(){let seen=0,id=0;for(let i=m-1;i>=0;i--){const x=dest[i];id+=pc[seen&((1<<x)-1)]*fac[m-1-i];seen|=1<<x;}return id;}
 function next(){
  let i=m-2;while(i>=0&&a[i]>=a[i+1])i--;if(i<0)return false;
  let j=m-1;while(a[i]>=a[j])j--;
  [a[i],a[j]]=[a[j],a[i]];for(let j=i+1,k=m-1;j<k;j++,k--)[a[j],a[k]]=[a[k],a[j]];
  return true;
 }
 function lr(){
   let seen=0;R[m]=0;
   for(let j=m-1;j>=0;j--){const x=a[j];R[j]=R[j+1]+pc[seen&((1<<x)-1)]*fac[m-1-j];seen|=1<<x;}
   L[0]=0;
   for(let h=1;h<=m;h++){let seen=0,z=0;for(let j=h-1;j>=0;j--){const x=a[j];z+=pc[seen&((1<<x)-1)]*fac[h-1-j];seen|=1<<x;}L[h]=z;}
 }
 function fullRank(p){
  let seen=0,id=0;
  for(let i=n-1;i>=0;i--){const x=i===p?m:dest[i-(i>p)];id+=pc[seen&((1<<x)-1)]*fac[n-1-i];seen|=1<<x;}return id;
 }
 // Iterate each state with exactly one vacancy h; a is the remaining cars in spot order.
 if(out){
  for(let i=0;i<m;i++)a[i]=i;
  do{
   lr();
   for(let p=0;p<n;p++){
    for(let i=0;i<m;i++)dest[i]=a[i];
    for(let h=p;h<n;h++){
      if(h>p){dest[h-1]=a[p];if(h>p+1)dest[h-2]=a[h-1];}
      const val=tab[h][L[h]]*tab[m-h][R[h]];
      out[fullRank(p)]+=val;calls++;
    }
   }
  }while(next());
  let max=0;total=0;for(const c of out){if(c>max)max=c;total+=c;}mx[n]=max;tab[n]=out;best=max;
 }else{
  for(const p of positions){
   if(posUpper[p]<best){skip+=fac[m];continue;}
   let block=new Uint32Array(fac[m]);
   for(let i=0;i<m;i++)a[i]=i;
   do {
    lr();for(let i=0;i<m;i++)dest[i]=a[i];
    for(let h=p;h<n;h++){
      if(h>p){dest[h-1]=a[p];if(h>p+1)dest[h-2]=a[h-1];}
      block[destRank()]+=tab[h][L[h]]*tab[m-h][R[h]];calls++;
    }
   }while(next());
   for(let i=0;i<m;i++)a[i]=i;
   let id=0;
   do{
    const val=block[id++];if(val>best){best=val;winners=[];}
    if(val===best){const w=Array.from(a);w.splice(p,0,m);winners.push(w);}
   }while(next());
  }
 }
 const expected=[1,1,2,4,9,21,51,131,341,897,2400,6500,17726][n];
 if(best!==expected)throw Error('maximum mismatch at '+n);
 if(n>=10&&n===maxn&&winners.length!==1)throw Error('nonunique at '+n);
 console.log(JSON.stringify({n,best,winners,total:out?total:null,transitions:calls,skip,posUpper}));
}