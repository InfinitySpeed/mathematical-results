function igcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function vecNorm(x){let g=x.reduce(igcd);return g?x.map(r=>r/g):x;}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];

const alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
function packTree(T,H,wide=2){
 if(T.e){let p='';
 const enc=i=>{let s='';for(let j=0;j<wide;j++){s=alphabet[i%64]+s;i=Math.floor(i/64);}if(i)throw Error('encoding width');return s;};
 for(let [a,b] of T.e)p+=enc(a)+enc(b);
 return p;
 }
 return [H[T.i].p,packTree(T.p,H,wide),packTree(T.q,H,wide)];
}
function d3(R){
 let [a,b,c]=R;
 return a[0]*b[1]*c[2]+a[1]*b[2]*c[0]+a[2]*b[0]*c[1]-a[2]*b[1]*c[0]-a[1]*b[0]*c[2]-a[0]*b[2]*c[1];
}
function cones(C){
 let W=new Map;
 for(let a=0;a<C.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++){
  const R=[C[a],C[b],C[c]],
   z=Array.from({length:4},(_,j)=>(j%2?-1:1)*d3(R.map(X=>X.filter((_,k)=>k!==j))));
  if(z.every(t=>!t))continue;let d=z.find(Boolean)<0?-1:1,w=vecNorm(z.map(x=>d*x));
  if(C.every(y=>dot(w,y)>=0))W.set(w.join(),w);
 }
 const V=[...W.values()];if(!V.length||C.some(y=>V.every(w=>dot(y,w)===0)))throw Error('empty relative interior');
 return V;
}
function raysIndependent(n){
 let R=[];for(let i=0;i<n**4;i++){let x=i,A=new Array(4);for(let j=3;j>=0;j--){A[j]=x%n;x=Math.floor(x/n);}if(A.includes(0))R.push([A,n-Math.max(...A)]);}
 return R;
}
function replayTree(n,m,T,wide=2){
 let rays=raysIndependent(n),v=rays.length,q=[[T,Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)) )]],leaves=0,nodes=0,verts=0,links=0;
 const dec=s=>{let a=0;for(let x of s){let j=alphabet.indexOf(x);if(j<0)throw Error('alphabet');a=64*a+j;}return a;};
 while(q.length){
  let [w,C]=q.pop();nodes++;
  if(Array.isArray(w)){let [p,L,R]=w;if(p.length!==4||!p.every(Number.isSafeInteger)||p.every(t=>t===0))throw Error('branch form');q.push([L,C.concat([p])],[R,C.concat([p.map(x=>-x)])]);continue;}
  if(typeof w!=='string'||w.length%(2*wide)||w.length/(2*wide)!==v-m)throw Error('chain certificate size');
  let X=cones(C).map(z=>[z[0],z[0]+z[1],z[0]+z[1]+z[2],z.reduce((a,b)=>a+b,0)]);verts+=X.length;leaves++;
  let tail=new Set,head=new Set;
  for(let i=0;i<w.length;i+=2*wide){
   let a=dec(w.slice(i,i+wide)),b=dec(w.slice(i+wide,i+2*wide));
   if(a>=v||b>=v||a===b||tail.has(a)||head.has(b))throw Error('bad bipartite matching');
   tail.add(a);head.add(b);let [u,l]=rays[a], [p]=rays[b];
   for(let z of X){
    let end=dot(u,z)+l*z.reduce((s,x)=>s+x,0),start=dot(p,z);
    if(!Number.isSafeInteger(end)||!Number.isSafeInteger(start)||end>start)throw Error('intervals not separated');
   }
   links++;
  }
 }return [n,m,nodes,leaves,verts,links];
}
function literal(n,A,t2){
 let W=A.reduce((a,b)=>a+b,0),c=0;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let d=0;d<n;d++){
  let h=A[0]*a+A[1]*b+A[2]*d;for(let e=0;e<n;e++){
   let l=2*(h+A[3]*e);if(l<t2&&t2<l+2*W)c++;
  }
 }return c;
}
function L(n){return (8*n**3+3*n*n-26*n+21)/3;}
function tiltedControls(nMax=40){
 let count=0;for(let n=2;n<=nMax;n++){
  let a=n-1,A=[a,a,a,n],t2=4*n*(n-1)+1,v=literal(n,A,t2);if(v!==L(n))throw Error('tilted formula '+n);count+=n**4;
 }
 if(literal(3,[1,2,2,2],21)!==63)throw Error('special size3 winner');
 return count;
}
function ndCount(d,n,A,t2){
 let W=A.reduce((a,b)=>a+b,0),x=0;
 function rec(j,q){if(j===d){if(2*q<t2&&t2<2*(q+W))x++;return;}for(let i=0;i<n;i++)rec(j+1,q+A[j]*i);}
 rec(0,0);return x;
}
function multiDimension(){
 let checks=[];
 for(let d=2;d<=6;d++)for(let n=2;n<=6;n++){
  let h=Math.floor((d*(n-2)+1)/2),A=Array(d).fill(n-1);A[d-1]=n;
  let observed=ndCount(d,n,A,2*(n-1)*(h+d)+1), D=ndCount(d,n,Array(d).fill(1),2*(h+d)-1);
  let a=Array((d-1)*(n-1)+1).fill(0);a[0]=1;for(let j=0;j<d-1;j++){
   let c=Array(a.length).fill(0);for(let i=0;i<a.length;i++)for(let x=0;x<n&&x+i<a.length;x++)c[i+x]+=a[i];a=c;
  }
  let u=(a[h+d]||0)+(a[h-n]||0);if(observed!==D+u)throw Error('arbitrary-d control');
  checks.push([d,n,observed,D,u]);
 }return checks;
}

function verify(data){
 let got=[],Q=data.orders;if(Q.length!==7)throw Error('wrong endpoint range');
 for(let i=0;i<7;i++){const {n,m,s,v}=Q[i];if(n!==i+2||m!==(n===3?63:L(n)))throw Error('wrong order');
  if(n!==3&&literal(n,[n-1,n-1,n-1,n],4*n*(n-1)+1)!==m)throw Error('lower witness');
  const z=replayTree(n,m,s);if(JSON.stringify(z)!==JSON.stringify(v))throw Error('certificate statistics');got.push(z);
 }
 const t=tiltedControls(40),multi=multiDimension();if(t!==data.literalTiltCells||t!==21781331||multi.length!==25)throw Error('controls');
 return {got,tiltedCells:t,multi:multi.length};
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('verify.mjs'))Promise.all([import('node:fs'),import('node:path')]).then(([fs,path])=>console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(path.join(path.dirname(process.argv[1]),'CERTIFICATES.json'),'utf8'))))));
