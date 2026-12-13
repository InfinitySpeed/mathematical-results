const v=Number(process.argv[2]||18),k=Number(process.argv[3]||10),K=4,m=8;
if (!([[18,10],[23,13]].some(([x,y])=>x===v&&y===k))) throw Error("Supported exact endpoints: 18 10 or 23 13");
const C=Array(8).fill(0),T=Array(16).fill(0), hist=Array(v+1).fill(0);let found=0;
function bad(t,p,q,r,s,left){
 if(left===0)return true;if(t===16)return false;
 const a=t&1,b=(t>>1)&1,c=(t>>2)&1,d=(t>>3)&1;
 const top=Math.min(T[t],left,a?p:left,b?q:left,c?r:left,d?s:left);
 for(let z=top;z>=0;--z)if(bad(t+1,p-a*z,q-b*z,r-c*z,s-d*z,left-z))return true;
 return false;
}
function split(i,left,z){
 if(i===8){
  if(left||z>=8)return;
  hist[z]++;
  if(!bad(0,K,K,K,K,m)){found++;throw Error('cover: '+T);}
  return;
 }
 for(let x=Math.max(0,i===7?left:0);x<=Math.min(left,C[i]);++x){
  T[i]=C[i]-x;T[i+8]=x;
  split(i+1,left-x,i?z:T[0]);
 }
}
for(let a=0;a<=k;a++)for(let b=0;b<=k-a;b++)for(let c=0;c<=k-a-b;c++)for(let d=0;d<=Math.min(k-a-b,k-a-c);d++){
 C[7]=a;C[3]=b;C[5]=c;C[6]=d;
 C[1]=k-a-b-c;C[2]=k-a-b-d;C[4]=k-a-c-d;
 C[0]=v-C.reduce((s,x,i)=>s+(i?x:0),0);
 if(C[0]>=0) split(0,k,0);
}
console.log(hist, hist.reduce((a,b)=>a+b), found);


