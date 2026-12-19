function verify(){
// Exact verification of the signed K5 catalogue and its two physical checkerboard templates.
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);const ix=(a,b)=>E.findIndex(e=>e.includes(a)&&e.includes(b));
const U=E.reduce((s,[a,b],j)=>b<4?[...s,j]:s,[]);
const L1=z=>z.reduce((s,x)=>s+Math.abs(x),0);
const vectors=[],Z=Array(10).fill(0);
let partial=0;
function enumZ(i,tot){
 if(i===6){partial++; if(U.reduce((s,j)=>s+Z[j],0))return;let zz=Z.slice();
  for(let a=0;a<4;a++)zz[ix(a,4)]=-U.filter(j=>E[j].includes(a)).reduce((s,j)=>s+Z[j],0);
  let l=L1(zz);if(l&&l<=10)vectors.push(zz);return;
 }
 for(let z=-Math.min(5,10-tot);z<=Math.min(5,10-tot);z++){Z[U[i]]=z;enumZ(i+1,tot+Math.abs(z));}
}enumZ(0,0);
function reduce(V){
 const core=[];for(const u of V.slice().sort((a,b)=>L1(a)-L1(b)))
  if(!core.some(z=>z.every((x,j)=>!x||x*u[j]>0&&Math.abs(x)<=Math.abs(u[j]))))core.push(u);
 return core;
}
let leaves=0,bags=new Map,states=0;
for(let st=0;st<5;st++){
 const z=Array(10).fill(0);
 function rec(v,next,T,len){
  states++;
  for(let u=0;u<5;u++)if(u!==v){
   let i=ix(v,u);if(z[i]*next<0)continue;let B=1<<(2*u+(next===1?1:0));
   z[i]+=next;
   if(u===st&&next===-1){
    const L=len+1;if(L>=4){leaves++;const k=z.join(',');if(!bags.has(k))bags.set(k,z.slice());}
   }else if(!(T&B)&&len<9)rec(u,-next,T|B,len+1);
   z[i]-=next;
  }
 }
 rec(st,1,1<<(2*st),0);
}
const p=reduce(vectors),q=reduce([...bags.values()]);if(p.length!==60||q.length!==60||p.some(x=>!q.some(y=>x.join()===y.join())))throw Error('primitive disagreements');
const fs=[
 {z:[-1,0,0,1,0,1,0,0,0,-1],sol:["585","798720","1170","6389760","147492","9439488"]},
 {z:[-1,-1,1,1,1,0,0,0,0,-1],sol:["780","135201","4718610","285213760","36507224192","100687872","25769902080","5370019840","681574400"]}
];
const orbit=new Set();let orbitCounts=[];
for(const {z,sol} of fs){
 let before=orbit.size;
 function perm(a){if(a.length===5){for(let sg of [-1,1]){const v=Array(10).fill(0);E.forEach(([i,j],k)=>v[ix(a[i],a[j])]=sg*z[k]);orbit.add(v.join());}return;}for(let i=0;i<5;i++)if(!a.includes(i))perm([...a,i]);}
 perm([]);orbitCounts.push(orbit.size-before);
 let cols=[];for(let i=0;i<10;i++){let [a,b]=E[i], m=1|(2<<a)|(2<<b);if(z[i]<0)m^=63;for(let t=0;t<Math.abs(z[i]);t++)cols.push(m);}
 let used=0n, n=cols.length*6;
 for(let s of sol){
  let M=BigInt(s);if(used&M)throw Error('duplicate position');used|=M;const pairs=[];
  for(let i=0;i<n;i++)if(M>>BigInt(i)&1n)pairs.push([i%6,Math.floor(i/6)]);
  const rr=[...new Set(pairs.map(p=>p[0]))],cc=[...new Set(pairs.map(p=>p[1]))];if(pairs.length!==4||rr.length!==2||cc.length!==2||(((cols[cc[0]]>>rr[0])^(cols[cc[1]]>>rr[1]))&1)||(((cols[cc[0]]>>rr[0])^(cols[cc[0]]>>rr[1]))&1)!==1||(((cols[cc[0]]>>rr[0])^(cols[cc[1]]>>rr[0]))&1)!==1)throw Error('not checkerboard');
 }
 if(used!==(1n<<BigInt(n))-1n)throw Error('not complete');
}
if(orbit.size!==60||p.some(z=>!orbit.has(z.join())))throw Error('orbit classification');
const ee=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)ee.push([i,j]);
const pair=(u,w)=>ee.findIndex(p=>p.includes(u)&&p.includes(w));
const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
let checkPaths=0;
for(const z of p){
 let cols=[];for(let i=0;i<10;i++){let [a,b]=E[i], m=1|(2<<a)|(2<<b);if(z[i]<0)m^=63;for(let t=0;t<Math.abs(z[i]);t++)cols.push(m);}
 const B=Array(15).fill(0), plen=cols.length;
 const sets=cols.map(x=>[Array.from({length:6},(_,j)=>j).filter(j=>x>>j&1),Array.from({length:6},(_,j)=>j).filter(j=>!(x>>j&1))]);
 function walk(i){
  checkPaths++;
  if(i===plen)return B.every(v=>!v);
  const [a,b]=sets[i];for(let q of orders){let ev=a.map((u,j)=>[pair(u,b[q[j]]),u<b[q[j]]?1:-1]);ev.forEach(([j,x])=>B[j]+=x);
   if(walk(i+1))return true;ev.forEach(([j,x])=>B[j]-=x);}
  return false;
 }
 if(!walk(0))throw Error('no signed transition pairing');
}
return {partial,balanced:vectors.length,states,leaves,bags:bags.size,primitive:p.length,orbitCounts,checkPaths};
}
console.log(verify());
