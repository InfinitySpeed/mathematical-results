"use strict";

function search(K,method){
let cap=(K+1)*(K+2)*(K+3)/6,counters=Array.from({length:K+1},()=>[0,Infinity,[],0,0]),seen=0, total=0, maxm=[];
const nmon=(a,b,d,U)=>{
 let z=0;for(let i=0;i<=U;i+=a)for(let j=i;j<=U;j+=b)z+=Math.floor((U-j)/d)+1;return z;
};
for(let m=5;m<=cap;m++){
 const U=(K+1)*m-1;
 const A=new Int32Array(m),D=new Uint8Array(U+1),B=new Int32Array(U+1);
 for(let a=m+1;a<=U-2;a++){
   if(a%m===0||nmon(a,a+1,a+2,U)<m)continue;
   for(let b=a+1;b<U;b++){
     if(nmon(a,b,b+1,U)<m)break;
     if(b%m===0||b%m===a%m)continue;
     let brep=false;for(let i=0;i<=b;i+=a)if((b-i)%m===0){brep=true;break;}if(brep)continue;
     B.fill(0);for(let i=0;i<=U;i+=a)for(let j=i;j<=U;j+=b)for(let k=j;k<=U;k+=m)B[k]=1;
     for(let d=b+1;d<=U;d++){
       if(nmon(a,b,d,U)<m)break;
       if(B[d]||d%m===0||d%m===a%m||d%m===b%m)continue;
       seen++;
       let C,W,g,L;
       if(method===1){
        A.fill(U+1);
        for(let i=0;i<=U;i+=a)for(let j=i;j<=U;j+=b)for(let k=j;k<=U;k+=d)if(k<A[k%m])A[k%m]=k;
        if(A.includes(U+1))continue;
        let mx=0, sum=0;for(let k of A){mx=Math.max(mx,k);sum+=k;}
        C=mx-m+1;g=(sum-m*(m-1)/2)/m;L=C-g;W=4*L-C;
       }else{
        D.fill(0);D[0]=1;let last=0,G=0,run=1;
        for(let i=1;i<=U;i++){
           D[i]=(i>=m&&D[i-m])||(i>=a&&D[i-a])||(i>=b&&D[i-b])||(i>=d&&D[i-d])?1:0;
           if(D[i]){if(++run===m)break;}else{last=i;G++;run=0;}
        }
        if(run<m)continue;
        C=last+1;g=G;L=C-g;W=4*L-C;
       }
       total++;let ix=Math.ceil(C/m);const rec=counters[ix];rec[0]++;
       if(W<rec[1]){rec[1]=W;rec[2]=[m,a,b,d,C,L];rec[3]=0;}if(W===rec[1])rec[3]++;
       if(g>100)rec[4]++;
       maxm[ix]=m;
     }
   }
 }
}
return {K,method,cap,seen,total,maxm,counters};
}

function literal(K){let tally=Array.from({length:K+1},()=>[0,Infinity,0]);let nt=0;
for(let m=5;m<=(K+1)*(K+2)*(K+3)/6;m++){const U=(K+1)*m-1;
for(let a=m+1;a<U-1;a++)for(let b=a+1;b<U;b++)for(let d=b+1;d<=U;d++){
 const reach=new Uint8Array(U+1),gens=[m,a,b,d];reach[0]=1;let gaps=0,last=0;
 let cnt=1,bad=false;
 for(let i=1;i<=U;i++){
   let x=0;for(let g of gens)if(g<i&&reach[i-g]){x=1;break;}
   if(x&&gens.includes(i)){bad=true;break;}
   reach[i]=x||gens.includes(i)?1:0;
   if(!reach[i]){gaps++;last=i;} 
 }
 if(bad||U-last<m)continue;
 const C=last+1,w=4*(C-gaps)-C,h=Math.ceil(C/m),v=tally[h];v[0]++;
 if(w<v[1]){v[1]=w;v[2]=0;}if(w===v[1])v[2]++;
 nt++;
}
}
return {nt,tally}
}

function witnesses(J){
 for(let j=1;j<=J;j++)for(let odd of [false,true]){
   const [a,b,d]=odd?[5*j+4,10*j+6,10*j+7]:[5*j+1,10*j+3,10*j+4];
   const C=10*j+(odd?4:0),U=C+4,reach=new Uint8Array(U+1),gens=[5,a,b,d];
   reach[0]=1;let gaps=0,last=0;
   for(let i=1;i<=U;i++){
      const sum=gens.some(g=>g<i&&reach[i-g]);
      if(sum&&gens.includes(i))throw Error('nonminimal generator');
      reach[i]=sum||gens.includes(i)?1:0;
      if(!reach[i]){last=i;gaps++;}
   }
   if(last+1!==C||4*(C-gaps)-C!==2*j)throw Error('mismatch');
 }
 return 2*J;
}
const K=Number(process.argv[2]||8);
if(!Number.isInteger(K)||K<3||K>8)throw Error('select an audited depth from 3 to 8');
const ap=search(K,1),dp=search(K,2);
const compact=o=>JSON.stringify([o.cap,o.seen,o.total,o.maxm,o.counters]);
if(compact(ap)!==compact(dp))throw Error('residues versus membership');
const raw=literal(3);
if(JSON.stringify(raw.tally)!==JSON.stringify(ap.counters.slice(0,4).map(x=>[x[0],x[1],x[3]])))throw Error('literal depth-3 control');
console.log(JSON.stringify({ap,dp,raw,familyChecks:witnesses(2000)}));
