(()=>{
'use strict';
const check=(x,m)=>{if(!x)throw Error(m)};
function* sets(n,k,start=0,a=0n){if(!k){yield a;return;}for(let j=start;j<=n-k;j++)yield*sets(n,k-1,j+1,a|(1n<<BigInt(j)));}
function pc(n){let a=0;while(n){n&=n-1n;a++;}return a;}
const B=(n,k)=>{if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x;};
const P=s=>Math.floor((s+1)**2/4);
let parabola=0,params=0;
for(let s=1;s<=160;s++)for(let t=3;t<=s+2;t++)for(let b=s+1;(t-2)*b<=(t-1)*s;b++){
 const bound=(t-1)*b-t*(t-2)*(b-s);
 check(bound<=P(s)+1,'union bound');parabola++;
}
const out={parabola};
function example(s,i,reduce=0){
 const t=Math.ceil((s+3)/2),a=s-t+2,p=P(s)-reduce,m=p+i,k=p+s,n=k+i+1;
 if(s<2||p<1||n<t*(a+1))return null;
 const U=(1n<<BigInt(n))-1n, priv=(1n<<BigInt(t))-1n;
 const opt=Array.from({length:t},(_,j)=>U^((priv^(1n<<BigInt(j)))|(((1n<<BigInt(a))-1n)<<BigInt(t+j*a))));
 check(opt.reduce((x,y)=>x|y,0n)===U&&pc(opt.reduce((x,y)=>x&y,U))<i,'support conditions');
 for(const c of opt)check(pc(c)===m,'candidate size');
 const Q=[...sets(n,i+1)].filter(Y=>!opt.some(c=>(Y&c)===Y));
 let hit=0;
 for(const I of sets(n,i)){check(Q.some(Y=>(I&Y)===I),'ordinary transversal lower');hit++;}
 const F=Q.map(q=>U^q);let cnt=0,cap=0;const actual=new Set();
 for(const C of sets(n,m)){
   const A=F.every(f=>pc(f&C)>=p);
   const Cbits=[...Array(n).keys()].filter(j=>(C>>BigInt(j))&1n);
   function* sub(arr,l,j=0,b=0n){if(!l){yield b;return;}for(let x=j;x<=arr.length-l;x++)yield*sub(arr,l-1,x+1,b|(1n<<BigInt(arr[x])));}
   let G=true;const Yset=new Set(Q);
   for(const I of sub(Cbits,i+1))if(Yset.has(I)){G=false;break;}
   check(A===G,'independent cover criterion');
   if(A){actual.add(C);cnt++;}cap++;
 }
 check(opt.every(c=>actual.has(c)),'specified covers');
 return {s,i,p,k,n,t,a,edges:F.length,coverTests:cap,tauTests:hit,covers:cnt,complete:String(B(k+i,m))};
}
const samples=[];
for(const [s,i,d] of [[2,2,0],[2,3,0],[2,5,0],[2,3,1],[3,2,0],[3,3,0],[3,3,1],[3,4,2],[4,2,0],[4,3,1],[4,3,0],[5,2,0],[5,2,1],[1,2,0]]){
 const z=example(s,i,d);if(z)samples.push(z);
}
out.samples=samples;
const controls=[];
for(let s=1;s<=6;s++)for(let i=1;i<=5;i++){
 const p=P(s)+1,m=p+i,k=p+s,n=k+i;
 if(n>24)continue;
 const U=(1n<<BigInt(n))-1n;const F=[...sets(n,i)].map(d=>U^d);let cnt=0;
 for(const C of sets(n,m)){const D=U^C;check(pc(D)===s,'minus');check((U^F[0])!==C,'sanity');check(F.length>0&&n-i-s===p,'tight');cnt++;}
 check(BigInt(cnt)===B(n,s),'complete coefficient');
 controls.push({s,i,p,n,cnt,edges:F.length});
}
out.controls=controls;
console.log(JSON.stringify(out,null,2));
})();
(()=>{
'use strict';
const check=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let j=0;for(;x;x&=x-1)j++;return j;};
function all(n,k){return Array.from({length:1<<n},(_,i)=>i).filter(x=>pc(x)===k);}
const r=[];
for(const [n,p,i] of [[5,2,1],[6,2,2],[5,1,1],[6,1,2]]){
 const k=n-i-1,s=k-p,m=p+i,U=(1<<n)-1,C=all(n,m),D=all(n,i),Q=all(n,i+1);
 const ban=C.map(c=>Q.reduce((a,q,j)=>a|(((q&c)===q?1:0)<<j),0));
 // Q has up to 20 entries in these controls.
 const inc=D.map(d=>Q.reduce((a,q,j)=>a|(((q&d)===d?1:0)<<j),0));
 const parent=new Uint32Array(1<<C.length),un=new Uint32Array(1<<C.length);let ok=0,big=0,max=0;
 for(let f=1;f<(1<<C.length);f++){
  const h=f&-f,j=31-Math.clz32(h);parent[f]=parent[f^h]|ban[j];un[f]=un[f^h]|C[j];
  if(inc.some(x=>!(x&~parent[f])))continue;
  const supp=pc(un[f]);
  if(p>Math.floor((s+1)**2/4))check(supp<=k+i,'support');
  max=Math.max(max,pc(f));ok++;if(supp>k+i)big++;
 }
 r.push({n,k,p,i,s,checked:(1<<C.length)-1,realizable:ok,overspill:big,max});
}
console.log(JSON.stringify(r,null,2));
})();
