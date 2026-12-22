
const assert=(x,m)=>{if(!x)throw Error(m)};
function replay(A,B,C){
 const H=A*B, Q=1<<H,V=H*C, ID=(x,y)=>x+A*y, all=(v,m)=>(v&m)===m;
 const M=Array.from({length:Q},(_,p)=>Array.from({length:Q},(_,q)=>{
  let w=1n;
  for(let x=0;x<A;x++)for(let y=0;y<B;y++){
   const h=1<<ID(x,y);
   if(x>0&&y>0&&(p&h)&&all(q,h|(1<<ID(x-1,y))|(1<<ID(x,y-1))))w*=2n;
   if(x+1<A&&y+1<B&&!(q&h)&&!(p&(h|(1<<ID(x+1,y))|(1<<ID(x,y+1)))))w*=2n;
  }
  return w;
 }));
 const F=[Array(Q).fill(1n)],Bwd=[Array(Q).fill(1n)];
 for(let z=1;z<C;z++){
  let a=Array(Q).fill(0n), b=Array(Q).fill(0n);
  for(let p=0;p<Q;p++)for(let q=0;q<Q;q++){a[q]+=F[z-1][p]*M[p][q];b[p]+=Bwd[z-1][q]*M[p][q]}
  F.push(a);Bwd.push(b);
 }
 const Z=F[C-1].reduce((a,b)=>a+b,0n);
 const cache=new Map;
 function marg(L,positive){
  const lo=Math.min(...L.map(x=>x[2])),hi=Math.max(...L.map(x=>x[2]));
  const masks=Array(hi-lo+1).fill(0);
  for(const [x,y,z] of L)masks[z-lo]|=1<<ID(x,y);
  const K=[lo,hi,positive,...masks].join();
  if(cache.has(K))return cache.get(K);
  const fine=(s,k)=>positive?all(s,masks[k]):!(s&masks[k]);
  let v=F[lo].map((w,p)=>fine(p,0)?w:0n);
  for(let z=lo+1;z<=hi;z++){
   const w=Array(Q).fill(0n);
   for(let q=0;q<Q;q++)if(fine(q,z-lo))for(let p=0;p<Q;p++)if(v[p])w[q]+=v[p]*M[p][q];
   v=w;
  }
  let ans=v.reduce((s,w,p)=>s+w*Bwd[C-1-hi][p],0n);
  cache.set(K,ans);return ans;
 }
 const dim=[A,B,C];const terms=[];
 for(let j=1;j<=3;j++){
  const delta=[];
  for(let i=0;i<=j;i++)for(let k=0;k+i<=j;k++)for(let l=0;l+i+k<=j;l++)delta.push([i,k,l]);
  let num=0n, checks=0;
  let zp=Array.from({length:delta.length+1},(_,i)=>Z**BigInt(i));
  for(let x=0;x<A;x++)for(let y=0;y<B;y++)for(let z=0;z<C;z++)for(const s of [-1,1]){
   const g=new Map;
   for(const p of delta){
    const t=[x,y,z].map((v,i)=>v+s*p[i]),b=t.map((v,i)=>Math.floor(v/dim[i])),c=t.map((v,i)=>v-dim[i]*b[i]),k=b.join();
    if(!g.has(k))g.set(k,[]);g.get(k).push(c);
   }
   if(j===1&&g.size===1)continue;
   let a=zp[delta.length-g.size];
   for(const cells of g.values())a*=marg(cells,s<0);
   num+=a;checks++;
  }
  let extraCoins=0;for(let i=1;i<j;i++)extraCoins+=(i+1)*(i+2)*(i+3)/6;
  let den=zp[delta.length]*(1n<<BigInt(extraCoins));
  terms.push({j,num:String(num),den:String(den),checks, expected:Number(num*10n**15n/den)/1e15,delta:delta.length,extraCoins});
 }
 const hints=terms.map((_,i)=>24**.75/6*(Math.log(Number(Z))+Math.log(2)*terms.slice(0,i+1).reduce((a,b)=>a+b.expected,0))/V);
 return {shape:[A,B,C],Z:String(Z),terms,hints,marginals:cache.size};
}
const Q=10n**38n;
function logUnit(a,b){
 if(a<b||a>2n*b)throw Error('domain');
 const p=a-b,q=a+b;let l=0n;
 for(let k=0;k<64;k++){let j=BigInt(2*k+1);l+=2n*Q*p**j/(j*q**j)}
 return {lo:l,hi:l+129n}; // floor loss <64; tail < Q*3^-128 < 1 unit.
}
const log2=logUnit(2n,1n);
function logint(A){let k=BigInt(A.toString(2).length-1),b=1n<<k;
 let t=logUnit(A,b);return {lo:k*log2.lo+t.lo,hi:k*log2.hi+t.hi};}
function certify(r,digits=6){
 let low=logint(BigInt(r.Z)).lo,hi=logint(BigInt(r.Z)).hi;
 for(const t of r.terms){const a=BigInt(t.num),b=BigInt(t.den);low+=a*log2.lo/b;hi+=(a*log2.hi+b-1n)/b;}
 // 24^(3/4)/6 is the positive fourth root of 32/3.
 let a=0n,b=3n*Q;
 while(b-a>1n){let m=(a+b)/2n;if(3n*m**4n<=32n*Q**4n)a=m;else b=m;}
 const V=BigInt(r.shape.reduce((a,b)=>a*b,1));
 const scale=10n**BigInt(digits), denom=Q*Q*V;
 return {lo:String(a*low*scale/denom),hi:String((b*hi*scale+denom-1n)/denom),digits};
}undefined
const exact=replay(3,3,32);
const ci=certify(exact,12);
if(ci.lo!=="1443729573528"||ci.hi!=="1443729573529")throw Error("interval");
console.log(JSON.stringify({exact,interval:ci},null,2));
if(process.argv.includes("--modular"))for(const p of [8191,12289,32749]){const m=residues(3,32,3,p),P=BigInt(p);if(BigInt(m.Z)!==BigInt(exact.Z)%P)throw Error("Z");for(let j=0;j<3;j++)if(BigInt(m.result[j])!==BigInt(exact.terms[j].num)%P)throw Error("modular marginal mismatch");console.log(m);}
