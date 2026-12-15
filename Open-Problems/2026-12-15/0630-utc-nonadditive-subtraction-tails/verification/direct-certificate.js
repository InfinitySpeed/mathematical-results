
"use strict";
const cells=[
 [[1,0,0],[3,1,0],[2,0,1]],
 [[3,1,0],[2,1,0],[2,0,1]],
 [[2,0,1],[2,1,0],[1,0,1]]
];
const centers=[[18,2,3],[18,5,3],[6,1,3]];
function data(a,k,r,s){
 const X=r+s,Y=a-X,Z=a-2*r-s;
 const P='0'.repeat(a)+'1'.repeat(a);
 const Q='1'.repeat(X)+'2'.repeat(Y)+'0'.repeat(X)+'3'.repeat(Y);
 const start=P.repeat(k+1)+'2'.repeat(a-s)+'0'.repeat(X)+'3'.repeat(Y);
 const end=Q.repeat(k-1)+'1'.repeat(X)+'2'.repeat(Y)+P+'2'.repeat(r)+P.repeat(k)+'2'.repeat(Y)+'0'.repeat(2*r+s)+'3'.repeat(Z)+'1'.repeat(r);
 return [start,end];
}
function boundaries(a,k,r,s){
 const X=r+s,Y=a-X,Z=a-2*r-s;
 const runP=[a,a],runQ=[X,Y,X,Y];
 const p=[...Array.from({length:k+1},()=>runP).flat(),a-s,X,Y];
 const w=[...Array.from({length:k-1},()=>runQ).flat(),X,Y,a,a,r,...Array.from({length:k},()=>runP).flat(),Y,2*r+s,Z,r];
 const l=[0];for(const len of [...p,...w,...w])l.push(l.at(-1)+len);
 const A=[0,a,(2*k+1)*a+r,(2*k+2)*a-s];
 return [...A.flatMap(t=>l.map(x=>x+t)),[...p,...w].reduce((x,y)=>x+y,0)+A[3]];
}
function simulate(a,b,c,N){
 const s=new Uint8Array(N);
 for(let x=0;x<N;x++){let used=0;for(let t of [a,b,c])if(x>=t)used|=1<<s[x-t];let u=0;while(used>>u&1)u++;s[x]=u;}
 return s;
}
let pairs=0,centerValues=0,stress=0,stressValues=0;
function check(a,k,r,s,mandatory){
 const [U,V]=data(a,k,r,s),b=(2*k+1)*a+r,c=(2*k+2)*a-s,
       h=(2*k+4)*a-s,p=b+c,min=(k===1&&2*r+s===a)?p/3:p;
 const N=mandatory?U.length+V.length+c:U.length+2*V.length+c;
 const w=simulate(a,b,c,N),win=z=>+(z!=="0");
 if(U.length!==h||V.length!==p||callPrimitive(V)!==min||callPrimitive([...V].map(win).join(""))!==min)throw Error('minimality words');
 if(U.at(-1)===V.at(-1)||win(U[h-a-1])===win(V[p-a-1]))throw Error('preperiod marker');
 for(let i=0;i<N;i++){
  const char=i<h?U[i]:V[(i-h)%p];
  if(w[i]!==Number(char)||i>=h-a&&win(char)!==win(V[(i-h+p)%p]))throw Error(JSON.stringify({a,k,r,s,i,expected:char,actual:w[i]}));
 }
 if(mandatory)centerValues+=N;else{stress++;stressValues+=N;}
}
function callPrimitive(V){
 const pi=new Int32Array(V.length);
 for(let i=1;i<V.length;i++){
  let j=pi[i-1];while(j&&V[i]!==V[j])j=pi[j-1];if(V[i]===V[j])j++;pi[i]=j;
 }
 const q=V.length-pi[V.length-1];return V.length%q?q===V.length?q:V.length:q;
}
for(let k=1;k<=15;k++){
 for(let j=0;j<3;j++){
  const b=cells[j].map(([a,r,s])=>boundaries(a,k,r,s));
  for(let u=0;u<b[0].length;u++)for(let v=u+1;v<b[0].length;v++){
   const Y=b.map(w=>w[u]-w[v]);
   if(Math.min(...Y)<0&&Math.max(...Y)>0)throw Error("breakpoint order changes inside named triangle");
   pairs++;
  }
  const [a,r,s]=centers[j];check(a,k,r,s,true);
 }
}
for(let a=2;a<=23;a++)for(let k=1;k<=10;k++)for(let r=1;r<=a/2;r++)for(let s=0;2*r+s<=a;s++)check(a,k,r,s,false);
for(const k of [16,17,30,51,110])for(let a=2;a<=41;a++)for(const r of [1,Math.floor(a/2)])for(const s of [0,a-2*r])check(a,k,r,s,false);
console.log(JSON.stringify({pairs,centerValues,stress,stressValues}));
