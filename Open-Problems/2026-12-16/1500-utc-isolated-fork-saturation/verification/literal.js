// Node.js. Independent literal comparability-mask enumeration.
// A 4-set witness has exactly two comparabilities, both upwards from one point.
function literal(n){
const N=1<<n,M=N-1,W=Math.ceil(N/32),d=new Uint8Array(N*N);
for(let a=1;a<M;a++)for(let b=1;b<M;b++)d[a*N+b]=a!==b&&((a&b)===a||(a&b)===b);
const low=(a,b)=>a!==b&&(a&b)===a;
const b=new Uint32Array(N*N*N*W), ix=(a,c,e)=>((a*N+c)*N+e)*W;
function set(x,y,z,t){b[ix(y,z,t)+(x>>>5)]|=1<<(x%32);}
let edges=0;
for(let a=1;a<M;a++)for(let c=a+1;c<M;c++)for(let e=c+1;e<M;e++)for(let f=e+1;f<M;f++){
 const A=d[a*N+c], B=d[a*N+e], C=d[a*N+f], D=d[c*N+e], E=d[c*N+f], F=d[e*N+f];
 if(A+B+C+D+E+F!==2)continue;
 if(!((A&&B&&low(a,c)&&low(a,e))||(A&&C&&low(a,c)&&low(a,f))||(B&&C&&low(a,e)&&low(a,f))||
 (D&&E&&low(c,e)&&low(c,f))))continue;
 set(a,c,e,f);set(c,a,e,f);set(e,a,c,f);set(f,a,c,e);edges++;
}
const S=[],limit=n-1, allwords=Array.from({length:W},(_,i)=>new Uint32Array(1)[0]);for(let x=1;x<M;x++)allwords[x>>>5]|=1<<(x%32);
let nonfree=0,checked=0,witness=null;
function rec(last){const banned=new Uint32Array(W), own=new Uint32Array(W);
 for(let i=0;i<S.length;i++){const a=S[i];own[a>>>5]|=1<<(a%32);for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++) {
 let off=ix(a,S[j],S[k]);for(let z=0;z<W;z++)banned[z]|=b[off+z];
 }}
 checked++;if(allwords.every((v,i)=>((v&(~(own[i]|banned[i])))===0))){witness=S.slice();return;}
 if(S.length===limit)return;
 for(let x=last+1;x<M;x++){if(((banned[x>>>5]>>>(x%32))&1)===1){nonfree++;continue;}S.push(x);rec(x);S.pop();if(witness)return;}
}
rec(0);return {n,edges,checked,nonfree,witness};}
for(let n=3;n<=6;n++){
 const o=literal(n); if(o.witness)throw new Error(JSON.stringify(o));
 console.log(JSON.stringify(o));
}
