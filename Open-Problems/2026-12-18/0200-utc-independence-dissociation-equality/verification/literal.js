
function pop(m){let k=0;while(m){m&=m-1;k++}return k}
function independent(n, edges){const A=Array(n).fill(0);for(const [a,b] of edges){A[a]|=1<<b;A[b]|=1<<a}let best=0;for(let m=0;m<1<<n;m++){let k=pop(m);if(k<=best)continue;if(A.every((v,i)=>!(m>>i&1)||!(v&m)))best=k;}return best}
let histogram={}, tests=0;
for(let a=0;a<3;a++)for(let b=0;b<3;b++) for(let c=0;c<3;c++){
 let E=[];for(let u=0;u<a;u++)for(let v=0;v<b;v++)E.push([u,a+v]);
 let F=[[0,1]];for(let u=0;u<2;u++)for(let v=0;v<c;v++)F.push([u,2+v]);
 if(independent(a+b,E)!==Math.max(a,b)||independent(2+c,F)!==Math.max(1,c))throw Error('bag');
 tests++;
}
function check(G){const n=18;let A=Array(n).fill(0);for(const [a,b] of G){A[a]|=1<<b;A[b]|=1<<a}let al=0,di=0;
for(let m=0;m<1<<n;m++){const k=pop(m);if(k>al&&A.every((v,i)=>!(m>>i&1)||!(v&m)))al=k;if(k>di&&A.every((v,i)=>!(m>>i&1)||((v&m)&((v&m)-1))===0))di=k;}
return [al,di];}
const C=[];for(let b of [0,5])for(let i=0;i<5;i++)C.push([b+i,b+(i+1)%5]);
const paired=[...C,[1,6],[10,11],[12,13],[14,15],[16,17],[0,10],[2,12],[5,14],[7,16]];
const unpaired=[...C,[1,10],[6,11],[12,13],[14,15],[16,17],[0,11],[2,12],[5,14],[7,16]];
const G=check(paired), H=check(unpaired);
if(G.join()!=='8,14'||H[0]<9||H[1]!==14)throw Error(JSON.stringify({G,H}));
console.log(JSON.stringify({tests,G,H,vertexSubsets:2*(1<<18)}));
