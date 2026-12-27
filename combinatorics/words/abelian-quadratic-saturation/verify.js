'use strict';
const A=24,H=48,L=32,U=64,K=65,P=129,C=1300n,T=130n*C**66n;
if(H!==2*A||U!==2*L||L-A!==8||2*H-A-U!==8||K*4-(U+U+P)!==3||T%130n||27n*C**65n>=T**3n)throw Error('arithmetic');
let cases=0;
for(let p=3;p<=20;p++)for(let d=1;d<p;d++)for(let f=1;f<p;f++){
 const A=new Set(Array.from({length:d},(_,i)=>i));
 const exact=[];for(let a=0;a<p;a++)if(Array.from({length:f},(_,i)=>(a+i)%p).some(x=>A.has(x)))exact.push(a);
 const derived=new Set;for(let z=-(f-1);z<=d-1;z++)derived.add((z+p)%p);
 if(exact.length!==derived.size||exact.some(x=>!derived.has(x)))throw Error('cyclic overlap');
 cases++;
}
console.log(JSON.stringify({letters:K+1,probabilityExponent:K*4,dependencyExponent:U+U+P,cyclicOverlapControls:cases}));