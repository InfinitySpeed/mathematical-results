const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=x=>{let s=0;while(x){s++;x&=x-1;}return s};
const triples=m=>{let s=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)s.push((1<<i)|(1<<j)|(1<<k));return s;};
function sigAudit(m,S){
if(m<=6){const L=triples(m).map(x=>S.map(y=>pop(x&y)).join(""));assert(new Set(L).size===L.length,"literal signatures");}
let H=Array.from({length:m},()=>[]);for(let i=0;i<S.length;i++)for(let j=0;j<m;j++)if(S[i]>>j&1)H[j].push(i);
const A=new Set(H.filter(a=>a.length===1).map(a=>a[0])),z=H.filter(a=>a.length===0).length;
const B1=new Set(),types=[0,0,0,0],P=H.filter(a=>a.length===2);let f=0,e=0,t=0;
for(let row of P){let a=row.filter(i=>A.has(i));if(a.length===2)f++;else if(a.length===1)B1.add(row.find(i=>!A.has(i)));else e++}
for(let row of H)if(row.length===3)types[row.filter(i=>!A.has(i)).length]++;else if(row.length>=4)t++;
const a=A.size,c=B1.size,L=S.length,b=L-c-a,[X,Y,Z,W]=types;
assert(new Set(H.map(x=>x.join())).size===m,'distinct');assert(z+f<=1,'finite exceptions');
assert(a+c+f+e+X+Y+Z+W+t+z===m,'support categories');
const lhs=[4*e,3*X,3*X+2*Y+Z+2*f,4*(2*e+Y+2*Z+3*W),6*(a+2*c+2*e+2*f+3*(X+Y+Z+W)+4*t)];
const rhs=[8*b+2*c,a,2*a-c,12*b+8*c,18*L];
assert(lhs.every((v,i)=>v<=rhs[i]),'source inequalities');
const reduce=v=>v.reduce((x,y)=>x+y,0);
assert(reduce(rhs)-reduce(lhs)===39*L+24*z+10*f-24*m-b-3*Z-6*W,'dual expansion');
assert(39*L>=24*(m-1)+b+3*Z+6*W,'limit');return z+2*f;
}
function exhaustive(m){
 let Q=triples(m),C=[],N=1<<Q.length;
 for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){let v=0;for(let k=0;k<Q.length;k++)if(pop(Q[i]&Q[k])!==pop(Q[j]&Q[k]))v|=1<<k;C.push(v)}
 let valid=0,best=Q.length, checked=0;
 for(let f=0;f<N;f++){if(C.some(v=>!(v&f)))continue;valid++;let l=pop(f);best=Math.min(best,l);if(valid<=30000||valid%1009===0){sigAudit(m,Q.filter((u,i)=>f>>i&1));checked++}}
 return {m,N,valid,best,checked}
}
function stress(){
let t=1234567;const rand=()=>((t=Math.imul(t,1664525)+1013904223)|0)>>>0;let verified=0,probes=0,weights=[0,0,0];
for(let m=7;m<=29;m++)for(let a=0;a<50;a++){
  let Q=triples(m),S=[],set=new Set(),check=true,target=Math.min(Q.length,m+2+a%7);
  while(S.length<target){let j=rand()%Q.length;if(!set.has(j)){set.add(j);S.push(Q[j]);}}
  const code=new Set();
  for(let w of Q){let key=S.map(z=>pop(z&w)).join("");if(code.has(key)){check=false;break;}code.add(key)}probes++;
  if(!check)continue;weights[sigAudit(m,S)]++;verified++;
}
return {verified,probes,weights};}
console.log(JSON.stringify({exhaustive:[exhaustive(5),exhaustive(6)],stress:stress()}));
