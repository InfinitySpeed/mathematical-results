"use strict";
const text=console.log;
const result=(()=>{
let seed=279721;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function closed(a){let g=a.reduce(gcd),b=a.map(x=>x/g),n=b.reduce((x,y)=>x+y,0),k=b.length,q=Math.floor(n/k),r=n%k,p=b.filter(x=>x%2).length;
if(r===0){let t=q;while(t%2===0)t/=2;return t===1?0:2*g}
return (p>=(q%2?k-r:r)?g:2*g)}
function key(a){return a.slice().sort((x,y)=>x-y).join(":")}
let visits=0,edges=0,zeroVisits=0;function forward(a){let S=new Set([key(a)]),q=[a],min=Infinity;for(let head=0;head<q.length;head++){let x=q[head];min=Math.min(min,Math.max(...x)-Math.min(...x));if(x.includes(0))zeroVisits++;visits++;for(let i=0;i<x.length;i++)for(let j=0;j<x.length;j++)if(i!==j&&x[j]>0&&x[i]>=x[j]){let y=x.slice();y[i]-=x[j];y[j]+=x[j];edges++;let z=key(y);if(!S.has(z)){S.add(z);q.push(y)}}}return {min,S}}
let c=0,testsTarget=0,fail=[];function test(a,targets=false){let r=forward(a);c++;if(r.min!==closed(a))fail.push([a,r.min,closed(a)]);if(targets){let g=a.reduce(gcd),p=a.filter(x=>x%2).length,N=a.reduce((x,y)=>x+y,0),k=a.length;if(g!==1)return;for(let t=0;t<30;t++){let b=Array(k).fill(1);for(let i=k;i<N;i++)b[rand(k)]++;let o=b.filter(x=>x%2),e=b.filter(x=>x%2===0).sort((x,y)=>x-y);if(o.length===0||e.length===0||o.length>p)continue;let good=o.some(O=>{let sum=O+e.reduce((x,y)=>x+y,0),h=e.length+1;for(let i=0;i<e.length-1;i++){if(sum<h*e[i]-1)return false;sum-=e[i];h--}let L=O+e.at(-1),r=1;do{if(r===O||L-r===O)return true;r=2*r%L}while(r!==1);return false});if(good){testsTarget++;if(!r.S.has(key(b)))fail.push([a,b,"target missed"])}}}}
for(let k=3;k<=5;k++)for(let n=k;n<=22;n++){function en(i,rem,a){if(i===1){if(rem>=1)test(a.concat(rem),true);return}for(let v=1;v<=Math.floor(rem/i);v++){if(a.length&&v<a.at(-1))continue;en(i-1,rem-v,a.concat(v))}}en(k,n,[])}
for(let t=0;t<280;t++){let k=t<100?3:t<200?4:5,n=k+rand(k===3?165:k===4?75:40),a=Array(k).fill(1);for(let i=k;i<n;i++)a[rand(k)]++;test(a,true)}
return {startCases:c,visits,edges,zeroVisits,targets:testsTarget,fail:fail.slice(0,10),nfail:fail.length}

})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
