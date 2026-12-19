
function poly(n,l,r,type,maxNeg=100){
 let M=type?2*n-1:n;
 let dict=new Map([[0,new Map([[0,1n]])]]);
 for(let i=1;i<=n;i++){
  const a=type?Math.max(i,l+1):Math.max(1,l+2-i),b=type?Math.min(2*n-i,2*n-1-r):Math.min(n,n-r+i-1);
  let edge=((1<<b)-1)^((1<<(a-1))-1),next=new Map();
  for(let [state,p] of dict){
   const S=[];for(let j=1;j<=M;j++)if(state>>(j-1)&1)S.push(j);
   
   const put=(j,t,neg,last,iv)=>{
    if(j===i){if((t^state)&~edge)return;let q=next.get(t);if(!q)next.set(t,q=new Map());
      for(let [k,v] of p){if((k>>12)+neg>maxNeg)continue;const h=k+(neg<<12)+iv;q.set(h,(q.get(h)??0n)+v);}return}
    const low=j===0?1:Math.max(last+1,S[j-1]), hi=j===i-1?M:S[j];
    for(let x=low;x<=hi;x++){
     const a=j>0&&x===S[j-1], c=j>0&&!a&&S[j-1]>last;
     put(j+1,t|(1<<(x-1)),neg+(+c),x,iv+(+a));
    }
   };
   put(0,0,0,0,0);
  }
  dict=next;
 }
 const out={};for(const p of dict.values())for(const [k,v] of p)out[k]=String(BigInt(out[k]??'0')+v);
 return out;
}
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function polys(n,l,r,type,maxNeg=1){
 const M=type?2*n-1:n;
 let dict=new Map([[0,new Map([[0,1n]])]]);
 for(let i=1;i<=n;i++){
  const a=type?Math.max(i,l+1):Math.max(1,l+2-i),b=type?Math.min(2*n-i,2*n-1-r):Math.min(n,n-r+i-1);
  let edge=((1<<b)-1)^((1<<(a-1))-1),next=new Map();
  for(let [state,p] of dict){
   const add=(plus,minus)=>{const s=state^plus^minus,neg=+(minus!==0);let q=next.get(s);if(!q)next.set(s,q=new Map());
    let iv=0, P=plus;while(P){const j=P&-P;P^=j;iv+=pop(state&~(j-1));} if(minus)iv-=pop(state&~(minus-1));
    for(let [k,v] of p){if((k>>8)+neg>maxNeg)continue;const h=k+(neg<<8)+iv;q.set(h,(q.get(h)??0n)+v);}
   };
   const free=edge&~state,occ=edge&state;
   for(let f=free;f;f&=f-1)add(f&-f,0);
   if(maxNeg && [...p.keys()].some(x=>x<256))for(let c=occ;c;c&=c-1){const x=c&-c;for(let u=free&(x-1);u;u&=u-1){const y=u&-u;for(let v=free&~((x<<1)-1);v;v&=v-1)add(y|(v&-v),x);}}
  }
  dict=next;
 }
 const out={};for(const p of dict.values())for(const [k,v] of p)out[k]=String(BigInt(out[k]??'0')+v);
 return out;
}
function table(n,l,r,type,maxNeg=100){
 const M=type?2*n-1:n, pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};
 let dp=new Map([[0,new Map([[0,1n]])]]);
 for(let i=1;i<=n;i++){
  const a=type?Math.max(i,l+1):Math.max(1,l+2-i),b=type?Math.min(2*n-i,2*n-1-r):Math.min(n,n-r+i-1);
  if(a>b)return {};
  const rows=[];for(let s=1;s<1<<(b-a+1);s++) {let neu=0,old=0,p=0;
    for(let x=s;x;x&=x-1) {let bit=(x&-x)<<(a-1);if(p++&1)old|=bit;else neu|=bit}
    if((p&1)&&(p>>1)<=maxNeg)rows.push([neu,old,p>>1]);}
  const out=new Map();
  for(let [state,p] of dp)for(let [pos,neg,k] of rows){
   if((pos&state)||((state&neg)!==neg))continue;
   let inv=0;for(let x=pos;x;x&=x-1)inv+=pop(state&~((x&-x)-1));for(let x=neg;x;x&=x-1)inv-=pop(state&~((x&-x)-1));
   const u=pos^neg^state;let q=out.get(u);if(!q)out.set(u,q=new Map());
   for(const [a,v] of p)if((a>>12)+k<=maxNeg)q.set(a+(k<<12)+inv,(q.get(a+(k<<12)+inv)??0n)+v);
  }
  dp=out;
 }
 const result={};for(const p of dp.values())for(const [k,v] of p)result[k]=String(BigInt(result[k]??'0')+v);
 return result;
}
const tri=n=>n*(n-1)/2;
function permFormula(n,l,r,q){
 const L=Math.max(l,r),m=n-l-r,g=Math.abs(l-r),N=n-L;
 const v=[0n];for(let j=1;j<=N;j++)v.push(1n+q*v.at(-1));
 let x=q**BigInt(tri(l+1))*v[N]**BigInt(g);
 for(let j=1;j<=N;j++)x*=v[j];for(let j=m;j<N;j++)x*=v[j];return x;
}
function deadlineRaw(n,l,r,q,type){
 const v=[0n],pw=[1n];for(let j=1;j<=n;j++){v.push(1n+q*v.at(-1));pw.push(q*pw.at(-1))}
 let p=Array(n+1).fill(0n);p[0]=1n;
 const step=(d,right,opt)=>{
  const w=opt?p.slice():Array(n+1).fill(0n);
  for(let k=0;k<d;k++)w[k+1]+=p[k]*v[d-k]*(right?pw[n-d]:1n);
  p=w;
 };
 if(type){for(let d=1;d<n;d++){if(d>l)step(d,0,1);if(d>r)step(d,1,1)}step(n,0,0);}
 else {for(let d=1;d<n;d++){if(d>=n-r)step(d,0,0);if(d>=n-l)step(d,1,0)}for(let i=l+r;i<n;i++)step(n,0,0);}
 return p[n];
}
const asPoly=(a,m)=>Object.fromEntries(Object.entries(a).filter(([k])=>(+k>>12)===m).map(([k,v])=>[(+k)&4095,v]));
function topFormula(n,l,r){
 const L=Math.max(l,r),h=Math.min(n-1-L,Math.floor((n-1)/2)),m=h*(n-1-h);
 if(n%2===0&&L<=h)return {m,p:{[tri(h+1)]:"1",[tri(h+2)]:"1"}};
 return {m,p:{[l>h?tri(l+1):tri(h+1)]:"1"}};
}
function bin(n,k){
 if(k<0||k>n||n<0)return 0n;let v=1n;
 for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v;
}
function hessFormula(n,q,u){
 const c=Array(n+1).fill(0n);c[1]=1n;
 for(let d=2;d<=n;d++)for(let k=0;k<=d-2;k++)c[d]+=bin(d-1,k)*bin(d-2,k)/BigInt(k+1)*u**BigInt(k);
 const F=Array(n+1).fill(0n);for(let z=1;z<=n;z++){F[z]=c[z];for(let d=1;d<z;d++)F[z]+=q*c[d]*F[z-d];}
 return q**BigInt(tri(n-1))*F[n];
}
function band(n,l,r,tightLeft){
 const h=Math.min(tightLeft,n-1-tightLeft);
 // When balanced exactly, neither flip changes the central orientation.
 let B=Array.from({length:n},(_,j)=>{
  const i=j+1,mid=i<=h+1?h+1:i<=n-h?i:n-h,a=Math.min(h,i-1,n-i);
  let row=Array.from({length:n},(_,z)=>z+1<mid-a||z+1>mid+a?0:(z+1-mid+a)%2?-1:1);
  // Construct center h+1 or its reflected center n-h using the tight left margin.
  return n-tightLeft===h+1?row:row.reverse();
 });
 let A=B.map(row=>row.slice().reverse());
 let D=B.slice().reverse().map(row=>Array(tightLeft).fill(0).concat(row,Array(n-1-tightLeft).fill(0)));
 return [A,D];
}
function checkArray(X,l,r,type){
 let n=X.length,M=X[0].length,S=Array(M).fill(0),inv=0,mu=0;
 for(let i=1;i<=n;i++){
  const a=type?Math.max(i,l+1):Math.max(1,l+2-i),b=type?Math.min(2*n-i,2*n-1-r):Math.min(n,n-r+i-1);
  let y=0;
  for(let j=1;j<=M;j++){
    const c=X[i-1][j-1];if(c&&(j<a||j>b))throw Error('margin '+[n,l,r,type,i,j]);
    if(c===-1)mu++;y+=c;if(y!==0&&y!==1)throw Error('row');
    inv+=y*S[j-1];S[j-1]+=c;if(S[j-1]!==0&&S[j-1]!==1)throw Error('col');
  }
  if(y!==1)throw Error('row total');
 }
 if(!type&&S.some(x=>x!==1))throw Error('asm total');
 return {inv,mu};
}
function evalBulk(p,m,q,u){return Object.entries(p).reduce((s,[k,v])=>s+BigInt(v)*q**BigInt((+k)&4095)*u**BigInt(m===null?(+k)>>12:0),0n);}

function allHessenberg(n,visit){
 const H=[1];
 function go(i,h){if(i===n){H.push(n+1);visit(H.slice());H.pop();return;}
  for(let b=h;b<=i+1;b++){H.push(b);go(i+1,b);H.pop();}
 }
 go(1,1);
}
function moveBlocks(H){
 const n=H.length-1;let z=0;while(z<n&&H[z+1]===z+2)z++;
 const G=H.slice(z).map(h=>h-z);
 while(G.length<=n)G.push(G.at(-1));return G;
}
function unmoveBlocks(G){
 const n=G.length-1;let z=n;while(z&&G[z]===G[z-1])z--;
 const s=n-z;return Array.from({length:s},(_,j)=>j+1).concat(G.slice(0,z+1).map(h=>h+s));
}
function literalHoles(H,ast){
 const n=H.length-1,L=n-2,M=n+Number(ast),rows=[];
 for(let i=1;i<=n;i++){
  const prev=H[i-1],post=H[i];
  const b=Array.from({length:M},(_,j)=>Number(j+1<=i+1&&j+1!==post)-Number(j+1<=i&&j+1!==prev));
  rows.push(ast?Array(L).fill(0).concat(b):b.reverse());
 }
 return ast?rows.reverse():rows;
}
function runHoles(){
 let moves=0,lengths=0;
 for(let n=2;n<=12;n++){
  let ag=new Set();
  allHessenberg(n,H=>{
   const G=moveBlocks(H),HH=unmoveBlocks(G);
   if(H.join()!==HH.join()||ag.has(G.join()))throw Error('bijection');
   ag.add(G.join());
   const x=checkArray(literalHoles(H,false),n-2,0,0),y=checkArray(literalHoles(G,true),n-2,0,1);
   if(x.mu!==y.mu||x.inv!==y.inv)throw Error('literal weight');
   moves++;
  });
  let count=0;const G=[1,1];
  function visit(i,h){
   if(i===n+1){
    let z=n;while(z&&G[z]===G[z-1])z--;
    if(!z||G[z]===z+1){count++;if(!ag.has(G.join()))throw Error('inverse missed');}
    return;
   }
   for(let b=h;b<=i+1;b++){G.push(b);visit(i+1,b);G.pop();}
  }
  visit(2,1);if(count!==ag.size)throw Error('end count');lengths++;
 }
 return {moves,lengths};
}

const checks=(() => {
let all=0,total=0n,hess=0,perm=0,top=0,construct=0,fail=[];
for(let n=1;n<=7;n++)for(let l=0;l<n;l++)for(let r=0;l+r<n;r++){
 const p=table(n,l,r,0),q=table(n,l,r,1),v=poly(n,l,r,0),w=poly(n,l,r,1);
 if([q,v,w].some(x=>JSON.stringify(p)!==JSON.stringify(x)))throw Error('literal '+[n,l,r]);
 const {m,p:want}=topFormula(n,l,r),got=Math.max(...Object.keys(p).map(k=>(+k)>>12));
 if(m!==got||JSON.stringify(asPoly(p,m))!==JSON.stringify(want))throw Error('top '+[n,l,r]);
 for(const x of [0n,1n,2n,3n])if(evalBulk(asPoly(p,0),0,x,1n)!==permFormula(n,l,r,x))throw Error('perm literal');
 if(n>=2&&l===n-2&&r===0)for(const x of [0n,1n,2n,3n])for(const u of [0n,1n,2n,3n]){
  if(evalBulk(p,null,x,u)!==hessFormula(n,x,u))throw Error('Hess literal');hess++}
 all++;total+=Object.values(p).reduce((a,b)=>a+BigInt(b),0n);
}
for(let n=1;n<=28;n++)for(let l=0;l<n;l++)for(let r=0;l+r<n;r++)for(const q of [-1n,0n,1n,2n,3n]){
 const x=permFormula(n,l,r,q);
 if(deadlineRaw(n,l,r,q,0)!==x||deadlineRaw(n,l,r,q,1)!==x)throw Error('deadline '+[n,l,r,q]);perm++;
}
for(let n=1;n<=36;n++)for(let l=0;l<n;l++)for(let r=0;l+r<n;r++){
 const {m,p}=topFormula(n,l,r);const L=Math.max(l,r),h=Math.min(n-1-L,Math.floor((n-1)/2));
 const ts=n%2===0&&L<=h?[h,h+1]:[l===L?Math.max(L,n-1-h):h];
 const sums=[{},{}];
 for(const tightLeft of ts)for(const [type,X] of band(n,l,r,tightLeft).entries()){
   const {inv,mu}=checkArray(X,l,r,type);
   if(mu!==m)throw Error('max construction');sums[type][inv]=String(+(sums[type][inv]??0)+1);construct++;
 }
 if(sums.some(v=>JSON.stringify(v)!==JSON.stringify(p)))throw Error('max profile '+[n,l,r]);
 top++;
}
return {all,total:String(total),hess,perm,top,construct};
})();
const low=(()=>{let cases=0;for(let n=1;n<=8;n++)for(let l=0;l<n;l++)for(let r=0;l+r<n;r++){if(JSON.stringify(polys(n,l,r,0))!==JSON.stringify(polys(n,l,r,1)))throw Error('first layer');cases++}return cases})();
console.log(JSON.stringify({checks, low, hole:runHoles()}));
