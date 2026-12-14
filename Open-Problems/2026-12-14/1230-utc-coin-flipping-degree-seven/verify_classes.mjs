function exact(){
 const trim=a=>{while(a.length>1&&!a.at(-1))a.pop();return a};
 const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
 const cv=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z};
 const evalP=(a,x)=>a.reduceRight((s,c)=>s*x+c,0n);
 const num=(a,n)=>{let d=a.length-1,p=[1n],q=[1n],l=[p],r=[q];for(let j=0;j<d;j++){l.push(p=mul(p,[-BigInt(j),1n]));r.push(q=mul(q,[n-BigInt(j),-1n]))}let c=Array(d+1).fill(0n);for(let i=0;i<=d;i++){let b=mul(l[i],r[d-i]);for(let j=0;j<=d;j++)c[j]+=BigInt(a[i])*b[j]}return trim(c)};
 const literal=(a,n,j)=>{let d=a.length-1,l=[1n],r=[1n];for(let k=0;k<d;k++){l.push(l[k]*(j-BigInt(k)));r.push(r[k]*(n-j-BigInt(k)))}return a.reduce((s,u,i)=>s+BigInt(u)*l[i]*r[d-i],0n)};
 const bern=(a,l,r)=>{let m=a.length-1,h=r-l,b=Array(m+1).fill(0n);
 for(let i=0;i<=m;i++)if(a[i])for(let j=0;j<=i;j++)b[j]+=a[i]*cv(i,j)*l**BigInt(i-j)*h**BigInt(j);
 let out=[];for(let j=0;j<=m;j++){let v=0n;for(let i=0;i<=j;i++)v+=b[i]*cv(m-i,j-i);out.push(v)}return out};
 const check=(a,n)=>{let p=num(a,n),s=[[0n,n]],leaves=0,nodes=0;while(s.length){let [l,r]=s.pop();nodes++;let L=evalP(p,l),R=evalP(p,r);if(L<0n||R<0n){let j=L<0n?l:r;let val=literal(a,n,j);if(val!==evalP(p,j)||val>=0n)throw Error("literal mismatch");return {j,val,nodes,leaves}}if(l===r||bern(p,l,r).every(x=>x>=0n)){leaves++;continue}let mid=(l+r)/2n;s.push([mid+1n,r],[l,mid])}return {leaves,nodes}}
 const solve=(a,start)=>{let b=a.map((x,j)=>cv(a.length-1,j)-BigInt(x));let steps=0;const ok=n=>{steps++;let l=check(a,n);if("j"in l)return [false,0,l];let r=check(b,n);return "j"in r?[false,1,r]:[true,l,r]};let hi=BigInt(start);while(!ok(hi)[0])hi*=2n;let lo=BigInt(a.length-1)-1n;while(hi-lo>1n){let m=(hi+lo)/2n;if(ok(m)[0])hi=m;else lo=m}return {a,n:hi,high:ok(hi),low:ok(lo),steps}}
 return {num,literal,check,solve,cv}
}
function exact2(){
 const E=exact(),{literal}=E;
 function check(a,n){
 let d=a.length-1,st=[[0n,n]],leaves=0,nodes=0;
 function diff(u,h,sgn){let c=Array.from({length:Math.min(d+1,Number(h+1n))},(_,j)=>literal(a,n,u+BigInt(j)*sgn));let result=c[0],coeff=1n,j=0n;
 while(c.length>1){for(let i=0;i<c.length-1;i++)c[i]=c[i+1]-c[i];c.pop();j++;coeff=coeff*(h-j+1n)/j;if(c[0]<0n)result+=coeff*c[0]}return result>=0n;
 }
 while(st.length){let [l,r]=st.pop(),v=literal(a,n,l),w=literal(a,n,r);nodes++;if(nodes>20000)throw Error("cap");if(v<0n||w<0n)return {j:v<0n?l:r,val:v<0n?v:w,nodes,leaves};
 if(l===r||diff(l,r-l,1n)||diff(r,r-l,-1n)){leaves++;continue}
 let m=(l+r)/2n;st.push([m+1n,r],[l,m]);
 }
 return {leaves,nodes}
 }
 return {check}
}
function fastprep(anti,N,d,hom){
 const v0=hom(0,0,0),V=[0,1,2].map(i=>hom(i===0?1:0,i===1?1:0,i===2?1:0).map((u,j)=>u-v0[j]));
 const X=1n<<34n,fb=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),r=[];
 const fall=(n,d)=>{let p=1n;for(let i=0;i<d;i++)p*=n-BigInt(i);return p};
 const ex=exact();let n=BigInt(N),dn=fall(n,d);
 for(let j=1;j<N;j++){
  if(anti&&j*2>N)continue;
  const g=BigInt(j),y=ex.literal(v0,n,g),w=V.map(p=>ex.literal(p,n,g));
  let z=[y,...w].map(a=>Number(fb(a*X,dn)));if(z.some(u=>Math.abs(u)>Number(X)))throw Error('weight bound');r.push(z);
 }
 // Lower floor of each rational; the error lies [0,1) times each signed parameter.
 const SC=Number(X);
 return (a,b,c)=>{
  const em=Math.max(0,-a)+Math.max(0,-b)+Math.max(0,-c),ep=1+Math.max(0,a)+Math.max(0,b)+Math.max(0,c);
  if((Math.max(1,Math.abs(a),Math.abs(b),Math.abs(c))*SC)*4>=Number.MAX_SAFE_INTEGER)return false;
  for(let w of r){let q=w[0]+w[1]*a+w[2]*b+w[3]*c;if(q<em||q>SC-ep)return false}
  return true;
 }
}
function symmetry(M,anti,independent){
const e=exact(), e2=independent?exact2():null, vv=BigInt(M),V=vv*vv;
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a};
const reduce=a=>{a=trim(a);let g=a.reduce(gcd,0n);return g>1n?a.map(x=>x/g):a};
const negrem=(p,q)=>{let r=p.slice(),z=q.at(-1),s=z>0n?1n:-1n;
 while(r.length>=q.length){let k=r.length-q.length,c=r.at(-1);r=r.map(x=>x*z*s);for(let i=0;i<q.length;i++)r[i+k]-=s*c*q[i];r=reduce(r)}
 return r.map(x=>-x)
};
const sturm=F=>{let a=trim(F.map(BigInt));while(a.length&&!a[0])a.shift();if(!a.length)return false;
 const s= f=>f.reduce((p,c)=>p+c,0n); if(s(a)<=0n)return false;
 let b=trim(a.slice(1).map((u,i)=>u*BigInt(i+1))),seq=[a];
 while(b.length){seq.push(b);[a,b]=[b,negrem(a,b)]}
 const varr=a=>{let last=0n,k=0;for(let x of a)if(x){if(last*x<0n)k++;last=x}return k};
 return varr(seq.map(g=>g[0]))===varr(seq.map(s))
};
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
function valid(a,b,c){let W=[0,16*a,4*b,c];if(!anti)return sturm(W)&&sturm([64,-16*a,-4*b,-c]);let K=mul([1,-1],mul([64,-32*a,-8*b,-2*c],[64,-32*a,-8*b,-2*c]));return sturm(K.map((q,i)=>i?-q:4096-q));}
function hpoly(a,b,c){let p=[0,a,-a+b,-2*b+c,b-3*c,3*c,-c];if(anti){p=mul(p,[1,-2]);p[1]++}let d=p.length-1;return p.map((_,j)=>Number(p.slice(0,j+1).reduce((s,c,i)=>s+BigInt(c)*e.cv(d-i,j-i),0n)))}
let sites=[];
for(let i=1;i<=M/2-(anti?1:0);i++){let u=BigInt(i),U=u*(vv-u);let D=(anti?vv-2n*u:1n)*U*V*V,L=anti?-u*V**3n:0n,H=anti?(vv-u)*V**3n:V**3n;sites.push({U,D,L,H})}
const anchors=[sites[0],sites[Math.floor(sites.length/2)],sites.at(-1)];
let cap=0n;for(let i=0;i<3;i++){let {U,D,L,H}=anchors[i],d=D*anchors.reduce((s,v,j)=>j===i?s:s*(U>=v.U?U-v.U:v.U-U),1n),n=(H>=-L?H:-L)*V**2n;cap+=ceil(n,d)}
let lin=[];for(let i=0;i<sites.length;i++)for(let j=0;j<sites.length;j++)if(i!==j){let A=sites[i],B=sites[j];lin.push([A.D*B.D*(B.U-A.U)*V,(B.H*A.D-A.L*B.D)*V**2n,(A.U**2n-B.U**2n)*A.D*B.D])}
const fast=fastprep(anti,192,anti?7:6,hpoly);let quick=0,sturmCalls=0,hard=0; const w=48,w2=w*w,W=anti?w*w2**3:w2**3;
 const probes=Array.from({length:anti?23:24},(_,j)=>{let i=j+1, U=i*(w-i),s=anti?w-2*i:1;return [anti?i*w2**3:0,s*U*w2**2,s*U*U*w2,s*U**3]});
 if(probes.some(([z,u,v,t])=>z+(u+v+t)*50000>=Number.MAX_SAFE_INTEGER))throw Error('sample integer width');
 let best=1n, good=0,tested=0,records=[], witnesses=[],groups={}, coeffs=[];
let target=independent?BigInt(independent):8n,basis=0,totalNodes=0, checksum=0;
for(let c=-cap;c<=cap;c++){
 let lo=null,hi=null;for(let [z,v,w] of lin){let n=v+w*c;if(z>0n){let b=floor(n,z);if(hi===null||b<hi)hi=b}else{let b=ceil(-n,-z);if(lo===null||b>lo)lo=b}}
 // Optional deterministic upper count of b-slices.
 for(let b=lo;b<=hi;b++){
 basis++;
 let l=null,h=null;for(let z of sites){let shift=z.D*(b*z.U*V+c*z.U*z.U),dd=z.D*V**2n;
    let a=ceil(z.L*V**2n-shift,dd),capB=floor(z.H*V**2n-shift,dd);if(l===null||l<a)l=a;if(h===null||h>capB)h=capB}
 for(let a=l;a<=h;a++){
 tested++;let A=Number(a),B=Number(b),C=Number(c);if(!anti&&!A&&!B&&!C)continue;
   if(Math.max(Math.abs(A),Math.abs(B),Math.abs(C),1)<50000&&probes.some(([z,u,v,t])=>{let q=z+u*A+v*B+t*C;return q<=0||q>=W}))continue;
   let easy=fast(A,B,C);
   if(!easy){sturmCalls++;if(!valid(A,B,C))continue;hard++;}else quick++;
   good++;
 groups[A]=(groups[A]||0)+1;checksum=(checksum+((A*41191+B*19937+C*9739)%1000000007))%1000000007;
 if(easy)continue;
 const H=hpoly(A,B,C),J=H.map((q,j)=>Number(e.cv(H.length-1,j))-q);
 const checker=independent?e2.check:e.check;
 function pass(n){let u=checker(H,n);totalNodes+=u.nodes;if("j"in u)return false;
 if(anti)return true;let v=checker(J,n);totalNodes+=v.nodes;return !("j"in v)}
 if(!pass(target)){
 if(independent)throw Error(`secondary upper failed ${A},${B},${C}`);
 let low=target,high=target*2n;while(!pass(high)){high*=2n;if(high>1n<<70n)throw Error(`bad strict admissibility: ${[A,B,C]}`)}while(high-low>1n){let m=(low+high)/2n;if(pass(m))high=m;else low=m}
 target=high;best=high;records.push({abc:[A,B,C],H,n:`${best}`})
 }
 if(independent){let n=target-1n;if(!anti&&!pass(n))witnesses.push([A,B,C])}
 }
 }
}
return {anti,M,cap:Number(cap),good,tested,basis,records,groups,checksum,witnesses,quick,sturmCalls,hard,target:`${target}`,totalNodes};
}
function replay(which){
 const anti=which==="complement"||which==="complement-dual";
 if(which==="complement-dual"){ const z=symmetry(14,true,28415296),expected={"target":"28415296","good":1780934,"tested":2405896,"basis":538361,"quick":1469102,"hard":311832,"totalNodes":12228682,"checksum":626046533}; for(let k of Object.keys(expected))if(z[k]!==expected[k])throw Error("dual receipt mismatch "+k); return z; }
 const z=symmetry(12,anti,false),exp=anti?{"target":"28415296","good":1780934,"tested":2752104,"basis":625317,"quick":1469102,"hard":311832,"totalNodes":4993437,"checksum":626046533}:{"target":"479956","good":172014,"tested":218501,"basis":111392,"quick":152093,"hard":19921,"totalNodes":665867,"checksum":493704352};
 for(const k of Object.keys(exp))if(exp[k]!==z[k])throw Error("census mismatch "+k+" "+z[k]);
 return z;
}
if(typeof process!=="undefined")console.log(JSON.stringify(replay(process.argv[2])));
