'use strict';
const maxn=+(process.argv[2]||11), fac=[1], tab=[new Uint32Array([1])], mx=[1];
for(let i=1;i<=maxn;i++)fac[i]=fac[i-1]*i;
const pc=new Uint8Array(1<<maxn);
for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
for(let n=1;n<=maxn;n++){
 const a=new Uint8Array(n),suf=new Uint32Array(n+1), res=n<maxn||process.env.FULL==='1'?new Uint32Array(fac[n]):null;
 const posUpper=Array.from({length:n},(_,p)=>Array.from({length:n-p},(_,i)=>mx[p+i]*mx[n-1-p-i]).reduce((a,b)=>a+b,0));
 const positions=Array.from({length:n},(_,i)=>i).sort((a,b)=>posUpper[b]-posUpper[a]);
 let best=0,winners=[],total=0,calls=0,skip=0;
 function prefix(from,to){
   let used=0,rank=0,f=0;
   for(let j=to-1;j>=from;j--){const x=a[j];rank+=pc[used&((1<<x)-1)]*fac[f++];used|=1<<x;}
   return rank;
 }
 function count(p){
  let used=0;
  for(let j=n-1;j>p;j--){const x=a[j];suf[j]=suf[j+1]+pc[used&((1<<x)-1)]*fac[n-1-j];used|=1<<x;}
  let left=prefix(0,p);
  let val=tab[p][left]*tab[n-1-p][suf[p+1]];
  for(let j=p+1;j<n;j++){
    // The branch has prefix a[0..j-1] with position p replaced by a[j].
    const old=a[p];a[p]=a[j];
    left=prefix(0,j);
    a[p]=old;
    val+=tab[j][left]*tab[n-1-j][suf[j+1]];
  }
  return val;
 }
 function rec(i,mask,rank,p){
  if(i===n){
    const val=count(p);calls++;
    if(res)res[rank]=val;
    total+=val;
    if(val>best){best=val;winners=[];}
    if(val===best)winners.push(Array.from(a));
    return;
  }
  if(i===p){a[i]=n-1;rec(i+1,mask,rank+(n-1-i)*fac[n-1-i],p);return;}
  for(let m=mask;m;m&=m-1){const bit=m&-m,r=31-Math.clz32(bit);a[i]=r;const d=pc[mask&(bit-1)];rec(i+1,mask^bit,rank+d*fac[n-1-i],p);}
 }
 for(const p of positions){
   if(!res&&posUpper[p]<best){skip+=fac[n-1];continue;}
   rec(0,(1<<(n-1))-1,0,p);
 }
 if(res)tab[n]=res;
 mx[n]=best;
 const expected=[1,1,2,4,9,21,51,131,341,897,2400,6500,17726][n];
 if(best!==expected)throw Error('maximum mismatch at '+n);
 if(n>=10&&winners.length!==1)throw Error('nonunique at '+n);
 console.log(JSON.stringify({n,best,winners,total:n<maxn||!skip?total:null,calls,skip,posUpper}));
}