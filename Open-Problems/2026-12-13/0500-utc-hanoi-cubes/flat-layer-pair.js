
function firstFlatLayerPair(N=5776){
 const D=Array.from({length:N+1},()=>[]);
 for(let i=1;i<=N/2;i++)for(let j=i+i;j<=N;j+=i)D[j].push(i);
 let prev=false,found=null,abundant=0;
 for(let n=2;n<=N;n++){
  const a=D[n];let possible=false;
  if(a.reduce((s,x)=>s+x,0)>=n){
   abundant++;let sum=1n;const exact=new Uint8Array(n+1);exact[0]=1;
   for(const x of a){sum|=sum<<BigInt(x);for(let j=n;j>=x;j--)exact[j]|=exact[j-x];}
   possible=!!((sum>>BigInt(n))&1n);if(possible!==!!exact[n])throw Error(n);
  }
  if(possible&&prev){found=n-1;break;}prev=possible;
 }
 if(found!==5775)throw Error("pair not reproduced");
 function layers(n){
  const p=new Int32Array(n+1);p.fill(-1);p[0]=0;
  for(const x of D[n])for(let k=n;k>=x;k--)if(p[k]<0&&p[k-x]>=0)p[k]=x;
  const a=[];for(let k=n;k;){if(p[k]<=0)throw Error("no layer");a.push(p[k]);k-=p[k];}
  return a.sort((a,b)=>b-a);
 }
 return {found,abundant,cert:[layers(found),layers(found+1)]};
}
module.exports=firstFlatLayerPair;
