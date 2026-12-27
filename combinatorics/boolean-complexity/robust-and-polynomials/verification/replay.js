"use strict";
const result=(()=>{
const assert=(x,msg)=>{if(!x)throw Error(msg);};
const pow=(a,b)=>a**BigInt(b);
function binom(n,j){let v=1n;for(let i=1;i<=j;i++)v=v*BigInt(n+1-i)/BigInt(i);return v;}
function f(u,D,r){let out=0n;for(let j=0;2*j<r;j++)out+=binom(r,j)*pow(u,j)*pow(D-u,r-j);return out;}
function f2(u,D,r){let row=[1n];for(let j=0;j<r;j++)row=Array.from({length:row.length+1},(_,i)=>(row[i]??0n)*(D-u)+(row[i-1]??0n)*u);return row.slice(0,(r+1)/2).reduce((a,b)=>a+b);}
function evalP(X,D,method,trace=false){
 let m=X.length,d=2n*D*BigInt(m),w=X.map(u=>D-u),p=1n,h=1n;
 let K=0,a=1;while(a<300*m){a*=9;K++;}
 if(method===1){
   for(let j=0;j<=K;j++){
     let q=w.reduce((x,y)=>x+y);
     assert(0n<=q&&q<=d,"range");
     p*=d-q;h*=d;
     if(j<K){let r=51+12*j, g=pow(3n*d-4n*q,2);w=w.map((v,i)=>v*g*f(X[i],D,r));d=d*d*d*pow(D,r);}
   }
 }else{
   let v=X.map(u=>D-u), e=2n*D*BigInt(m),l=1n,t=1n;
   for(let j=0;j<=K;j++){
     const q=v.reduce((x,y)=>x+y)*l;
     p*=e*t-q;h*=e*t;
     if(j<K){let r=51+12*j, old=e*t; l*=pow(3n*old-4n*q,2); t*=old*old;v=v.map((z,i)=>z*f2(X[i],D,r));e*=pow(D,r);}
   }
 }
 return [p,h];
}
assert(18n*pow(8n,25)<pow(9n,25),"initial tail");
assert(2n*pow(8n,6)<pow(9n,6),"geometric tail");
assert(8*300>2187,"yes constants");
assert(177*177*9*300<16*2300*2300,"degree coefficient");
for(let j=0;j<=20;j++)for(let u=0n;u<=12n;u++){
 const r=51+12*j, v=f(u,12n,r),w=f2(u,12n,r), q=pow(12n,r);
 assert(v===w,"binomial replay");assert(v>=0n&&v<=q,"filter positivity");
 if(u>=8n)assert(v*18n*pow(2n,j)<q,"tail high");
 if(u<=4n)assert((q-v)*18n*pow(2n,j)<q,"tail low");
}
const A=4n;assert(27n*f(1n,A,51)>24n*pow(A,51),"filter at 1/4 >8/9"); 
let controls=0,yes=0,no=0,gray=0;
function test(U){
 let X=U.map(BigInt);const [p,q]=evalP(X,6n,1),[p2,q2]=evalP(X,6n,2);
 assert(p*q2===p2*q,"independent recurrence");
 if(X.some(v=>v<=2n)){assert(3n*p<=q,"yes");yes++;}
 else if(X.every(v=>v>=4n)){assert(3n*p>=2n*q,"no");no++;}
 else gray++;
 assert(p>=0n&&p<=q,"range");controls++;
}
function gen(L,n,min){if(!n){test(L);return;}for(let i=min;i<=6;i++)gen(L.concat(i),n-1,i);}
for(let m=1;m<=4;m++)gen([],m,0);
for(let m of [7,11,24,71]){
 test(Array(m).fill(3).map((x,i)=>i?x:2));test(Array(m).fill(4));
 test(Array.from({length:m},(_,i)=>i%2===0?3:6));
}
return {controls,yes,no,gray,filterControls:273};

})();
console.log(result);
