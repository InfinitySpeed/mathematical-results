
const assert=(x,m)=>{if(!x)throw Error(m)};
const {a:h,o}=new Function("\nconst pop=x=>{let k=0;while(x){x&=x-1;k++;}return k};\nconst order=[...Array(256).keys()].sort((a,b)=>pop(a)-pop(b)||(a^b ? ((a&((a^b)&-(a^b)))?-1:1):0));\nconst a=[0],Z=new Set();for(const x of order){Z.add(x);for(let i=0;i<8;i++)Z.add(x^(1<<i));a.push(Z.size);}\nconst o={};for(let k=226;k<=236;k++){\n let s=[];\n for(let b=1;b<=k/2;b++){\n  let r=0;for(let i=1;i<=9;i++)if((i-1)*(i-2)/2<=b-1)r=i;\n  let ub=8*k-1793,lb=Math.max(a[b]-(256-k+b),b*(9-r));\n  if(lb<=ub)s.push([b, lb]);\n }o[k]=s;\n}\nreturn {a,o};")();
const target=[1,2,3,4,5,6,7,8,9,11,12,13,16,17,18,19,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43];
assert(JSON.stringify(o[229].map(a=>a[0]))===JSON.stringify(target),"229 parity ranges");
const comb=(n,k,ids=[],i=0)=>k===0?[ids]:Array.from({length:n-i-k+1},(_,j)=>j+i).flatMap(j=>comb(n,k-1,ids.concat(j),j+1));
const O=[...Array(9).keys()].flatMap(k=>comb(8,k).map(z=>z.reduce((s,j)=>s+(1<<j),0)));
for(let b=1;b<=256;b++)assert(h[b]===Array.from({length:256},(_,x)=>x).filter(x=>O.slice(0,b).some(y=>{const z=x^y;return (z&(z-1))===0;})).length,"independent Harper at "+b);
const p=n=>n.toString(2).replaceAll("0","").length;
const N=x=>Array.from({length:512},(_,i)=>i).filter(v=>p(x^v)===2);
for(const [x,expected] of [[3,14],[15,6],[63,0],[255,0]])assert(N(0).filter(v=>N(x).includes(v)).length===expected,"common distance-two");
assert(N(0).filter(v=>N(3).includes(v)&&N(5).includes(v)).length===7,"common triple");
for(const b of [11,12,13])for(let H=4*b-39;H<=9;H++)assert(10*H>H*(H-1)+3*(b-H),"r6 clique");
assert(15*9>9*8+3*7,"r7 clique");
const upper=[0,510,485,473,435,424,363,390,338,332,240,202,156,308,125,175,215,287,102,58];
assert(upper.length===20&&upper.every((a,i)=>p(a)%2===0&&upper.slice(i+1).every(b=>p(a^b)>=4)),"code witness");
const retained=Array.from({length:512},(_,v)=>v).filter(v=>p(v)%2===1||upper.includes(v));const domain=new Set(retained),seen=new Set();let comps=0,e=0;
for(const v of retained){if(seen.has(v))continue;comps++;let q=[v],degs=0;seen.add(v);for(const x of q)for(let i=0;i<9;i++){const y=x^(1<<i);if(!domain.has(y))continue;degs++;if(!seen.has(y)){seen.add(y);q.push(y);}}assert(degs===2*(q.length-1),"cycle");e+=degs/2;}
assert(retained.length===276&&e===180&&comps===96,"witness totals");
const more=[];for(let b=1;b<=115;b++){const D=47,q=Math.floor(D/b),s=D%b;if(h.slice(1,b+1).every((z,i)=>{const j=i+1;return z-26-b<=j*q+Math.max(0,j-b+s);}))more.push(b);}
assert(more.at(-1)===59,"230 relaxation");
console.log({target,upper,retained:retained.length,e,comps,nextMinorityMax:more.at(-1)});
