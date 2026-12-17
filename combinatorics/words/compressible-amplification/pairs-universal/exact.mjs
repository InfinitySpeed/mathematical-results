
function hist(n){const p=[[0,0],[0,n]];for(let a=1;2*a<=n;a++)for(let v=a;v<=n-a;v++)p.push([a,v]);return p;}
function simple(n,r){
 if(r>=n)return 1;
 if(r===0)return Math.floor(n*n/4)+2;
 if(r===1){const m=n>>1;return m*(m+1)/2+2;}
 if(r===2)return Math.ceil((Math.floor(n*n/4)+6)/4);
 if(r>=(n>>1)){if(n%2&&r===n-1)return 2;return 3*r>=2*n-(n%2?4:2)?3:4;}
 return null;
}
function exact(n,r,options={}){
 const x=simple(n,r);if(x!==null&&!options.ignoreSimple)return x;
 const p=hist(n),M=p.length,bit=p.map((_,i)=>1n<<BigInt(i)),r0=r>>1,box=[];
 const idx=new Map(bit.map((b,i)=>[b,i]));
 for(let i=0;i<M;i++){
  const [a,v]=p[i], ys=a+v,zs=v-a;
  const t=new Set(), near=p.map(([b,w],j)=>[b,w+b,w-b,j]).filter(([b,y,z,j])=>j>=i&&b<=a+r0&&Math.abs(y-ys)<=r&&Math.abs(z-zs)<=r);
  const ybounds=[...new Set([ys-r,...near.map(q=>q[1]).filter(y=>y<=ys)])],zbounds=[...new Set([zs-r,...near.map(q=>q[2]).filter(z=>z<=zs)])];
  for(const y of ybounds)for(const z of zbounds){
   let mark=0n;for(const [,Y,Z,j] of near)if(Y>=y&&Y<=y+r&&Z>=z&&Z<=z+r)mark|=bit[j];
   t.add(mark);
  }
  const b=[...t];box.push(b.filter(m=>!b.some(x=>x!==m&&(m&x)===m)));
 }
 const full=(1n<<BigInt(M))-1n;
 const scores=new Map([[0n,0]]);
 function visit(mask){
  if(scores.has(mask))return scores.get(mask);
  const i=idx.get(mask&-mask);let ans=M;
  for(const set of box[i])ans=Math.min(ans,1+visit(mask&~set));
  scores.set(mask,ans);return ans;
 }
 const s=r0+1,upper=(Math.floor(n/(2*s))+1)*(Math.floor(n/s)+1);
 if(!options.forceMemo && upper*Math.log2((r+1)**2+1)<s*(n+1)){
  const area=(r0+1)*(r+1)-Math.floor((r0+1)**2/2);
  function seek(mask,budget){
   if(!mask)return true;if(!budget)return false;
   let free=0;for(let z=mask;z;z&=z-1n)free++;
   if(free>area*budget)return false;
   const i=idx.get(mask&-mask);
   return box[i].some(b=>seek(mask&~b,budget-1));
  }
  let lo=1,hi=upper;while(lo<hi){const k=(lo+hi)>>1;if(seek(full,k))hi=k;else lo=k+1;}return lo;
 }
 return visit(full);
}

function high(n,r){
 const p=hist(n), t=n-(n%2),corner=[[0,0],[0,n]],classes=[];
 const w=p.map(([a,v])=>[a+v,v-a]);const distance=([y,z],[v,w])=>Math.max(Math.abs(y-v),Math.abs(z-w),Math.abs((y-z)-(v-w)));
 if(r>=n)return {p:1,w:[[0,0]],classes:[w]};
 if(n%2&&r===n-1)return {p:2,w:[[0,0],[n,n]],classes:[w.filter(([y])=>y<=n-1),w.filter(([y])=>y===n)]};
 const rest=w.filter(([y,z])=>y>r&&z<n-r);
 const bad=rest.find(([y,z])=>y-z<t-r);
 const base=[w.filter(([y])=>y<=r),w.filter(([y,z])=>y>r&&z>=n-r)];
 if(bad)return {p:4,w:[[0,0],[n,n],[t,0],bad],classes:[...base,rest.filter(([y,z])=>y-z<=r),rest.filter(([y,z])=>y-z>r)]};
 return {p:3,w:[[0,0],[n,n],[t,0]],classes:[...base,rest]};
}
function audit(){
 let cases=0,strict=0;
 for(let n=3;n<=55;n++)for(let r=n>>1;r<=n+2;r++){
  const best=high(n,r);if(best.p!==simple(n,r))throw Error('closed');
  for(const g of best.classes){const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(const [y,z] of g)for(const [i,t] of [y,z,y-z].entries()){lo[i]=Math.min(lo[i],t);hi[i]=Math.max(hi[i],t);}if(hi.some((t,i)=>t-lo[i]>r))throw Error('upper');}
  const keys=best.classes.flat().map(x=>x.join());if(new Set(keys).size!==hist(n).length||new Set(keys).size!==keys.length)throw Error('coverage');
  for(const a of best.w)for(const b of best.w)if(a!==b&&Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),Math.abs(a[0]-a[1]-b[0]+b[1]))<=r)throw Error('lower');
  cases++;
 }
 for(let n=1;n<=10;n++)for(let r=0;r<=n;r++){
  const v=exact(n,r,{ignoreSimple:true,forceMemo:true}),q=exact(n,r,{ignoreSimple:true});if(v!==q)throw Error('computation mismatch');if(simple(n,r)!==null&&simple(n,r)!==q)throw Error('shortcut mismatch');strict++;
 }
 console.log(JSON.stringify({proofControlCases:cases,exactRecomputations:strict,examples:[exact(100,50),exact(100,66),exact(101,65),exact(101,66)]}));
}
if(process.argv[2]==='--audit')audit();
else{const n=Number(process.argv[2]),r=Number(process.argv[3]);if(!Number.isInteger(n)||n<1||n>1e6||!Number.isSafeInteger(r)||r<0)throw Error('Usage: node exact.mjs <longueur 1..1000000> <erreur entière >=0> ou --audit');console.log(exact(n,r));}
