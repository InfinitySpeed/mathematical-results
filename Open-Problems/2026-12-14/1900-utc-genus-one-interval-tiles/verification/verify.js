// Usage: node verify.js
"use strict";
const assert=require("node:assert/strict");
const T=(a,m,b)=>[...Array.from({length:a},(_,i)=>i),...Array.from({length:b},(_,i)=>a+m+i)];
const iso=(x,y)=>assert.deepEqual(x.sort((a,b)=>a-b),y.sort((a,b)=>a-b));
const at=(s,d)=>s.map(x=>x+d);
const gcd=(a,b)=>b?gcd(b,a%b):a;
let mirror=0,fuse=0,slice=0,mixed=0,all=[0,0,0];
for(let a=1;a<=16;a++)for(let b=1;b<=16;b++)for(let m=1;m<=65;m++) {
 if(m>=b) {
  iso([...T(a,m,b),...at(T(b,m,a),a)],T(a+b,m-b,a+b));
  mirror++;
 }
 if(a===b)for(let t=1;t*a<=a+m;t++){
  const out=[];
  for(let i=0;i<t;i++)out.push(...at(T(a,m,a),i*a));
  iso(out,T(t*a,a+m-t*a,t*a));fuse++;
 }
 // Independent direct unfolding of mirror-then-fuse, rather than composing arrays.
 if(m>=b)for(let t=1;t*(a+b)<=a+m;t++){
   const h=a+b, L=a+m, shape=T(a,m,b), rev=shape.map(x=>L+b-1-x);
   const v=Array(t*h+L).fill(0);
   for(let j=0;j<t;j++){
    for(let i of shape)v[j*h+i]++;
    for(let i of rev)v[j*h+a+i]++;
   }
   for(let i=0;i<v.length;i++)assert.equal(v[i],+(i<t*h||i>=L));
   mixed++;
 }
}
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let m=0;m<=16;m++)
 for(let g=1;g<=9;g++)for(let u=0;u<g;u++){
   const start=-2*g+u;
   const fine=at(T(g*a,g*m,g*b),start);
   const outer=at(T(a,m,b),Math.ceil(start/g));
   iso(fine.filter(x=>x%g===0).map(x=>x/g),outer);
   slice++;
 }
// All gaps with total arm size <=3, and two width-four statements.
function cert(a,m,b) {
 for(const [x,y] of [[a,b],[b,a]])if(m>=y)
  for(let t=1;t*(x+y)<=x+m;t++){
   const k=t*(x+y),r=x+m-k;
   if(!r||r/gcd(k,r)<=2)return true;
  }
 if(a===b)
  for(let t=1;t*a<=a+m;t++){
   const k=t*a,r=a+m-k;
   if(!r||r/gcd(k,r)<=2)return true;
  }
 return m<=2;
}
for(let m=1;m<=3000;m++) {
 assert(cert(1,m,1)&&cert(1,m,2));all[0]++;
 assert(cert(1,m,3)&&cert(2,m,2));all[1]++;
 assert(cert(1,m,4));all[2]++;
}
console.log(JSON.stringify({mirror,fuse,slice,mixed,all}));