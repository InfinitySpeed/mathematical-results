function model(N){
 const ins=(f,L)=>{let g=Array(f.length+1).fill(0n);for(let j=0;j<f.length;j++){g[j]+=BigInt(j+1)*f[j];g[j+1]+=BigInt(L-j)*f[j]}while(g.length>1&&!g.at(-1))g.pop();return g};
 const A=[[ [1n] ]];for(let k=1;k<=N;k++){let row=[];for(let i=0;i<=k;i++){let L=3*k-i;let p=i>0?A[k-1][i-1]:[],q=i<k?ins(A[k-1][i],L-3):[];let s=Array.from({length:Math.max(p.length,q.length)},(_,j)=>(p[j]||0n)+(q[j]||0n));row.push(ins(s,L-2))}A.push(row)}return {A,ins}
}
function roots(f,cap=300, bits=3){
let d=f.length-1, temp=f.map((x,j)=>j%2?-x:x);if(!d)return {ok:true,segments:[],nodes:1,depth:0};let coeff=temp.slice(),b=1n;for(let j=0;j<=d;j++){coeff[j]=coeff[j]*b;b*=BigInt(j+1)}b=1n;for(let j=d;j>=0;j--){coeff[j]*=b;b*=BigInt(d-j+1)}
let nodes=0,depth=0,segments=[],points=[];const st=[[coeff,0n,0]];
while(st.length){let [a,u,k]=st.pop();nodes++;depth=Math.max(depth,k);let prev=0,v=0;for(let x of a){let s=x>0n?1:x<0n?-1:0;if(s){if(prev&&s!==prev)v++;prev=s}}if(!v)continue;
if(v===1&&a[0]&&a[d]){
  if(k>=bits) {segments.push([u,k,a[0]>0n?1:-1]);continue}
}
if(k>=cap)return {ok:false,nodes,depth,segments,points};
let l=Array(d+1),r=Array(d+1),w=a.slice();l[0]=w[0]<<BigInt(d);r[d]=w[d]<<BigInt(d);for(let j=1;j<=d;j++){for(let i=0;i<=d-j;i++)w[i]+=w[i+1];let sh=BigInt(d-j);l[j]=w[0]<<sh;r[d-j]=w[d-j]<<sh}
if(!w[0]){let m=0;while(m<=d&&!l[d-m])m++;points.push([2n*u+1n,k+1,m])}
st.push([r,2n*u+1n,k+1],[l,2n*u,k+1]);
}
return {ok:segments.length+points.length===d&&points.every(p=>p[2]===1),segments,points,nodes,depth}
}
function independent(N){
 // q[k][n](z) = JS(n+k,n;z), computed by the connection-coefficient recurrence.
 let M=2*N+1,Q=[Array.from({length:M+1},()=>[1n])];
 for(let k=1;k<=N;k++){let row=[Array(k+1).fill(0n)];for(let n=1;n<=M;n++){let f=Q[k-1][n],last=row[n-1],s=BigInt(n),z=s*s;row.push(Array.from({length:k+1},(_,i)=>last[i]+z*(f[i]||0n)+s*(f[i-1]||0n)))}Q.push(row)}
 let B=[[ [1n] ]];for(let k=1;k<=N;k++){let row=[];for(let i=0;i<=k;i++){let d=2*k-i-1,m=3*k-i+1,bin=[1n]; for(let j=1;j<=d;j++)bin[j]=-bin[j-1]*BigInt(m+1-j)/BigInt(j);row.push(Array.from({length:d+1},(_,j)=>bin.slice(0,j+1).reduce((s,c,t)=>s+c*Q[k][1+j-t][i],0n)))}B.push(row)}return B;
}
function sig(f,u,k){
 const z=-u,w=(1n<<BigInt(k))-u;let s=f.at(-1),q=w;for(let j=f.length-2;j>=0;j--){s=s*z+f[j]*q;q*=w}return s>0n?1:s<0n?-1:0;
}
function intervals(f,r){
 if(!r.ok)throw Error("root isolation didn't finish: "+JSON.stringify({d:f.length-1,depth:r.depth,ns:r.segments.length,np:r.points?.length}));
 const cmp=(u,k,v,l)=> k>=l?u-(v<<BigInt(k-l)):(u<<BigInt(l-k))-v;
 let a=r.segments.concat((r.points||[]).map(([u,k])=>[u,k,0])).sort((x,y)=>Number(cmp(x[0],x[1],y[0],y[1])));for(let j=0;j<a.length;j++){let [u,k,s]=a[j];if(u<0n||u+(s?1n:0n)>(1n<<BigInt(k))||(!s&&(u===0n||u===(1n<<BigInt(k)))))throw Error("nonnegative argument endpoint");if(j&&!s&&!a[j-1][2]&&cmp(a[j-1][0],a[j-1][1],u,k)===0n)throw Error("repeated root point");if(sig(f,u,k)!==s||(s&&sig(f,u+1n,k)!==-s))throw Error("endpoint");if(j&&cmp(a[j-1][0]+(a[j-1][2]?1n:0n),a[j-1][1],u,k)>0n)throw Error("overlap")}return a;
}
function order(f,u,g,v){
 // Return -1 for u-root first, +1 for v-root first, guarded if endpoint coincidence.
 function cmp(a,b,c,d){return b>=d?a-(c<<BigInt(b-d)):(a<<BigInt(d-b))-c}
 const refine=(p,[a,b,s])=>{let m=2n*a+1n,h=sig(p,m,b+1);if(!h)return [m,b+1,0];return [h===s?m:m-1n,b+1,s]};
 let calls=0;while(calls<256){if(!u[2]&&!v[2]&&cmp(u[0],u[1],v[0],v[1])===0n)return [0,calls];if(cmp(u[0]+(u[2]?1n:0n),u[1],v[0],v[1])<=0n)return [-1,calls];if(cmp(v[0]+(v[2]?1n:0n),v[1],u[0],u[1])<=0n)return [1,calls];if(u[2]&&(!v[2]||u[1]<=v[1]))u=refine(f,u);else v=refine(g,v);calls++}return [0,calls]
}
function strong(R,C){
const N=Math.max(R,C),{A,ins}=model(N),B=independent(N),checks={lemmaGood:0,lemmaBad:0,fourGood:0,fourBad:0,nodes:0,brackets:0,firstLemma:null,firstFour:null};
function verify(f,g,F,G){let x=roots(f),y=roots(g);let a=intervals(F,x),b=intervals(G,y);checks.nodes+=x.nodes+y.nodes;checks.brackets+=a.length+b.length;for(let j=0;j<a.length;j++){let [z]=order(g,b[j],f,a[j]),[w]=order(f,a[j],g,b[j+1]);if(z!==-1||w!==-1)return {j,z,w}}return null}
for(let k=2;k<=N;k++){if(k<=R)for(let i=0;i<=k-2;i++){
 let L=3*k-i-2,r=verify(ins(A[k][i+2],L),A[k][i],ins(B[k][i+2],L),B[k][i]);
 if(r){checks.lemmaBad++;checks.firstLemma??={k,i,...r}}else checks.lemmaGood++;
}
if(k>=5&&k<=C){
 let L=3*k-7,r=verify(ins(A[k-1][4],L),A[k-2][0],ins(B[k-1][4],L),B[k-2][0]);
 if(r){checks.fourBad++;checks.firstFour??={k,...r}}else checks.fourGood++;
}}
return checks
}
const stats=strong(39,70);
if(JSON.stringify(stats)!==JSON.stringify({"lemmaGood":741,"lemmaBad":0,"fourGood":66,"fourBad":0,"nodes":175770,"brackets":67713,"firstLemma":null,"firstFour":null}))throw Error("wrong receipt: "+JSON.stringify(stats));
if(typeof process!=="undefined")console.log(JSON.stringify(stats));
