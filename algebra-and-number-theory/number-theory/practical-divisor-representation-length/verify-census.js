"use strict";
function fac(n){let a=[];for(let p=2;p*p<=n;p++){if(n%p===0){let e=0,q=1;while(n%p===0){n/=p;e++;q*=p;}a.push({p,e,q});}}if(n>1)a.push({p:n,e:1,q:n});return a;}
function divisors(f,unit){let d=[1];for(let o of f){let b=d.slice();if(unit){for(let x of b)d.push(x*o.q);}else{let z=1;for(let j=1;j<=o.e;j++){z*=o.p;for(let x of b)d.push(x*z);}}}return d.sort((a,b)=>a-b);}
function stages(f,unit){if(unit)f=f.slice().sort((a,b)=>a.q-b.q);let S=[1],N=[1],T=[1];let h=0,cap=0;for(let i=0;i<f.length;i++){
 let o=f[i],b=unit?o.q:o.p;if(b>S[i]+1)return null;
 let j=0;while(S[j]<b-1)j++;
 if(j>i)throw Error("prefix");
 let cost=T[j],mult=unit?1:o.e;
 h+=mult*cost;cap=Math.max(cap,j?N[j-1]:1);
 S.push(S[i]*(unit?1+o.q:(o.q*o.p-1)/(o.p-1)));N.push(N[i]*o.q);T.push(T[i]*(unit?2:o.e+1));
 }return {S,N,T,h,cap,f};}
function knap(n,d){let a=new Uint16Array(n+1);a.fill(65535);a[0]=0;for(let x of d)for(let j=n;j>=x;j--)if(a[j-x]+1<a[j])a[j]=a[j-x]+1;return a;}
function greedy(m,d){let out=[];for(let i=d.length-1;i>=0;i--)if(d[i]<=m){m-=d[i];out.push(d[i]);}return m===0?out:null;}
function comb(m,data,unit,i=data.f.length){if(!m)return [];if(i===0){if(m!==1)throw Error("base");return [1];}
 let o=data.f[i-1],b=unit?o.q:o.p,pow=unit?1:o.e,ret=[],scale=1;
 for(let j=0;j<pow;j++){
 let y=m%b;m=Math.floor(m/b);
 let z=0;while(data.S[z]<y)z++;
 let ds=divisors(data.f.slice(0,z),unit),w=greedy(y,ds);if(!w)throw Error("coverage");
 ret.push(...w.map(x=>x*scale));scale*=b;
 }
 ret.push(...comb(m,data,unit,i-1).map(x=>x*scale));
 return ret;}
let Tmax=Array(12001).fill(1),Wmax=Array(12001).fill(1);for(let n=2;n<=12000;n++){let f=fac(n),T=f.reduce((x,o)=>x*(o.e+1),1),W=2**f.length;Tmax[n]=Math.max(T,Tmax[n-1]);Wmax[n]=Math.max(W,Wmax[n-1]);}
let input=0,practical=0,unitary=0,targets=0,replays=0,recordsOrd=[],recordsU=[],bestO=0,bestU=0,fail=0;
for(let n=1;n<=12000;n++){
 let f=fac(n);input++;
 for(let unit of [false,true]){
 let ds=divisors(f,unit),a=knap(n,ds),valid=!a.includes(65535),s=stages(f,unit);
 if(valid!==!!s)throw Error("criterion disagreement "+n+" "+unit);
 if(!s){fail++;continue;}
 if(unit)unitary++;else practical++;
 if(s.cap*s.cap>n)throw Error("sqrt prefix");
 let h=0,hard=0;for(let m=1;m<=n;m++){targets++;if(a[m]>h){h=a[m];hard=m;}}
 let limit=unit?2*f.length*Wmax[Math.floor(Math.sqrt(n))]:f.reduce((s,o)=>s+o.e,0)*(1+Math.floor(Math.log2(n)))*Tmax[Math.floor(Math.sqrt(n))];
 if(n>1&&(h>s.h||s.h>limit))throw Error("upper bound "+n);
 let sample=n<=100?Array.from({length:n},(_,i)=>i+1):[1,n,n-1,hard,Math.floor(n/2),Math.floor(n/3)];
 for(let m of sample){let c=comb(m,s,unit);if(c.reduce((x,y)=>x+y,0)!==m||new Set(c).size!==c.length||!c.every(x=>ds.includes(x))|| (n>1&&c.length>s.h))throw Error("recursive cert "+n+" "+m);replays++;}
 if(unit&&h>bestU){bestU=h;recordsU.push({n,h,hard,upper:s.h});}
 if(!unit&&h>bestO){bestO=h;recordsOrd.push({n,h,hard,upper:s.h});}
 }
}
console.log(JSON.stringify({input,practical,unitary,fail,targets,replays,recordsOrd,recordsU}));
