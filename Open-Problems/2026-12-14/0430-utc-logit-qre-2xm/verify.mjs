
const SCALE=10n**28n, STEPS=768;
const ceil=(a,b)=>(a+b-1n)/b;
function L(A,B){
 let n=2n*A-B, sign=n<0n?-1n:1n;if(n<0n)n=-n;
 let low=SCALE*n/B,high=ceil(SCALE*n,B),lo=0n,hi=0n, NN=n*n,BB=B*B;
 for(let k=0;k<STEPS;k++){
  let d=BigInt(2*k+1);lo+=2n*low/d;hi+=ceil(2n*high,d);
  low=low*NN/BB;high=ceil(high*NN,BB);
 }
 hi+=ceil(2n*high*BB,BigInt(2*STEPS+1)*(BB-NN));
 return sign===1n?[lo,hi]:[-hi,-lo];
}
function staircase(m){
 let M=BigInt(m),logs=Array.from({length:m},(_,i)=>L(BigInt(2*i+1),2n*M));
 let min=null,n=0;const lam=16n*M**5n, B=4n*M;
 for(let i=0;i<m;i++)for(let d of [-1,1]){
  let x=BigInt(4*i+2+d),[lo,hi]=L(x,B),[ulo,uhi]=[lo-logs[i][1],hi-logs[i][0]], center=BigInt(4*i+2);
  for(let j=0;j<m;j++)if(j!==i){
   let other=BigInt(4*j+2),g=lam*((x-other)**2n-(x-center)**2n);
   if(g<=0n)throw Error('wrong dominant column');let h=g+B*B,V=lo-logs[j][1],W=hi-logs[j][0];
   if(V<0n)ulo-=ceil((-V)*B*B,h);if(W>0n)uhi+=ceil(W*B*B,h);
  }
  let margin=d===-1?-uhi:ulo;if(margin<=0n)throw Error('wrong staircase sign');
  if(min===null||margin<min)min=margin;n++;
 }
 return [m,n,min.toString()];
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function R(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];}
const A=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>R(x[0]*y[0],x[1]*y[1]),Z=R(0);
function kernel(slopes,weights){
 const S=65536n,P=slopes.map(x=>BigInt(x)*S);let n=0;
 function probe(x){
  let lo=Z,hi=Z,sgn=1;
  for(let j=0;j<P.length;j++){let d=x-P[j];if(d===0n)throw Error('pole');
   if(d<0n)sgn=-sgn;
   const w=BigInt(weights[j]);
   if(d<0n){const r=R(w*S,d);lo=A(lo,r);hi=A(hi,r);}
   else{hi=A(hi,R(w*S,d));if(S>d)lo=A(lo,R(w*(S-d),d));}
  }
  if(lo[0]>0n)return sgn;if(hi[0]<0n)return -sgn;
  throw Error('uncertain kernel witness');
 }
 let old=probe(P[0]-1n);
 for(let i=0;i+1<P.length;i++){
  let left=probe(P[i]+1n),right=probe(P[i+1]-1n);
  if(left!==old||right===left)throw Error('wrong gap alternation');
  n++;old=right;
 }
 if(probe(P.at(-1)+1n)!==old)throw Error('extreme sign mismatch');
 return n;
}
function mergeControl(n){
 let prime=37, U=[],V=[];
 for(let i=0;i<n;i++){
  const a=i%4-2,c=1+(13*i+7)%prime,b=30-((9*i+3)%prime);
  U.push([a,c,b]);V.push([a,c,2*b+1],[a,c,2*b-1]);
 }
 function combine(L){
  const O=new Map();
  for(let [a,c,b] of L){let v=O.get(a)||[0,0];v[0]+=c;v[1]+=c*b;O.set(a,v);}return O;
 }
 const X=combine(U),Y=combine(V);
 for(let [a,[c,b]] of X){const [p,q]=Y.get(a);if(p!==2*c||q!==4*b)throw Error('slope merge');}
 return X.size;
}
function replay(){
 let S=[],K=[],M=[];
 for(let m=2;m<=17;m++)S.push(staircase(m));
 for(let q=1;q<=12;q++){
  const g=Array.from({length:q+1},(_,i)=>i*i+2*i-q), c=g.map((_,i)=>2+((37*i+17*q)%61));
  K.push(kernel(g,c));
 }
 for(let q=1;q<=12;q++)M.push(mergeControl(q));
 let profile=[S.reduce((a,t)=>a+t[1],0),K.reduce((a,b)=>a+b,0),M.length];
 if(profile.join()!=='304,78,12')throw Error(profile.join());
 return {staircaseCases:S.length,staircaseSignedEndpoints:profile[0],kernelCases:K.length,exactKernelGapProbes:profile[1],mergeCases:profile[2],margins:S};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('verify.mjs'))console.log(JSON.stringify(replay()));
