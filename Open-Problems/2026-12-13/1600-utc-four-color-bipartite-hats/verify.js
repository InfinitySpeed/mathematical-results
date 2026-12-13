'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const path=require('node:path');
const here=x=>path.join(__dirname,x);
const X=Array.from({length:64},(_,i)=>i);
const Q=[0,1,2,3], bits=x=>1n<<BigInt(x), A=x=>x&3,B=x=>x>>2&3,C=x=>x>>4;
const all=(1n<<64n)-1n, mask=L=>L.reduce((a,x)=>a|bits(x),0n);
const cubes=X.map(z=>mask(X.filter(x=>A(x)!==A(z)&&B(x)!==B(z)&&C(x)!==C(z))));
const isBlock=S=>cubes.every(m=>S&m);
const fib=f=>Q.map(c=>mask(X.filter(x=>f(x)===c)));
const onto=(f,S)=>f.every(m=>m&S);
const parity=x=>{let v=0;while(x){v^=1;x&=x-1}return v};
const linear=([a,b])=>fib(x=>parity(x&a)+2*parity(x&b));
function exactDirect(F,joint=false) {
 let n=F.length,L=1<<(2*n), histogram=Array(65).fill(0);
 for(let y=0;y<L;y++){
   let possible=all;
   for(let j=0;j<n;j++)possible&=~F[j][y>>(2*j)&3];
   const q=cubes.findIndex(D=>!(D&possible));assert(q>=0);
   histogram[q]++;
   if(joint)for(const x of X){
     assert(F.some((f,j)=>f[y>>(2*j)&3]&bits(x))||A(x)===A(q)||B(x)===B(q)||C(x)===C(q));
   }
 }
 return histogram;
}
const strategy=[[12,32],[8,16],[12,48],[2,4],[1,4],[3,4]];
assert(exactDirect(strategy.map(linear),true).reduce((a,b)=>a+b)===4096);
function mul(a,b){let r=0;for(let i=0;i<2;i++){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7;}return r}
const ho=mask(X.filter(x=>A(x)!==0&&A(x)===B(x)&&C(x)!==0&&C(x)!==mul(A(x),A(x))));
assert(isBlock(ho));
let F4=0;
for(const a of Q)for(const b of Q)for(const c of Q)if((a||b||c)&&(a||b||c)===1){
 const H=fib(x=>mul(a,A(x))^mul(b,B(x))^mul(c,C(x)));
 assert(!onto(H,ho));F4++;
}
assert(F4===21);
const P=[A,B,C];
let P27=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)P27.push(linear([a<<(2*i),b<<(2*j)]));
const obj=JSON.parse(fs.readFileSync(here('product-27.json'),'utf8'));
const W27=obj.witnesses.map(([m,w])=>{
 const S=BigInt(w);assert(isBlock(S));
 let z=0;P27.forEach((f,i)=>{if(onto(f,S))z|=1<<i});
 assert(z===m);return z;
});
const win=new Set(obj.winners);assert(win.size===126);
const counts=[0,0],verified=new Set();
for(const d of [5,6]){
 for(let v=(1<<d)-1;v<1<<27;){
    const killed=W27.some(w=>!(w&v));
    assert(killed!==win.has(v));
    if(!killed){exactDirect(P27.filter((_,i)=>v>>i&1));verified.add(v);counts[d-5]++}
    const x=v&-v,u=v+x;v=(((u^v)>>>2)/x)|u;
 }
}
assert.deepEqual(counts,[0,126]);assert(verified.size===126);
const P150=P.map(fib);
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let a=1;a<8;a++)for(let b=1;b<8;b++)
 P150.push(fib(x=>((a<<1)>>P[i](x)&1)+2*((b<<1)>>P[j](x)&1)));
assert(P150.length===150);
const W150=fs.readFileSync(here('product-150.txt'),'utf8').trim().split(/\s+/).map(w=>{
 const S=BigInt(w);assert(isBlock(S));
 return P150.reduce((v,f,i)=>onto(f,S)?v|bits(i):v,0n);
});
assert(W150.length===764);
console.log('PASS all 262144 hat colorings at n=6; 21 F4 directions; 126 product-linear sextuples verified against all right words; 764 certified product blockers');
