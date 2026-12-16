// Inconclusive n=7 experiment. No lower bound follows from stopped=true.
// 946743 hyperedges, 2000001 counted nodes (last is the overflow check), no witness.
// Two other n=7 attempts were cancelled without a verdict.
function solve(n,cap=2000000){
const N=1<<n,M=N-1,W=N>>>5,lim=n-1;
function ix(a,b,c){if(a>b){let d=a;a=b;b=d}if(b>c){let d=b;b=c;c=d}if(a>b){let d=a;a=b;b=d}return ((c*(c-1)*(c-2)/6+b*(b-1)/2+a)|0)*W;}
const B=new Uint32Array((N*(N-1)*(N-2)/6)*W),R=new Uint8Array(N*N);
for(let a=1;a<M;a++)for(let b=1;b<M;b++)R[a*N+b]=a===b?0:(a&b)===a?1:(a&b)===b?2:0;
const T=Array.from({length:N},()=>[]), U=Array.from({length:N*N},()=>[]);
function add(x,a,b,c){B[ix(a,b,c)+(x>>>5)]|=1<<(x%32);T[x].push(a,b,c);U[x*N+a].push(b,c);U[x*N+b].push(a,c);U[x*N+c].push(a,b);}
let m=0;
for(let a=1;a<M;a++)for(let b=a+1;b<M;b++)for(let c=b+1;c<M;c++)for(let d=c+1;d<M;d++){
 let x=R[a*N+b],y=R[a*N+c],z=R[a*N+d],p=R[b*N+c],q=R[b*N+d],r=R[c*N+d];
 let k=+(x>0)+ +(y>0)+ +(z>0)+ +(p>0)+ +(q>0)+ +(r>0);
 if(k===2&&((x===1&&y===1)||(x===1&&z===1)||(y===1&&z===1)||(p===1&&q===1))){
 m++;add(a,b,c,d);add(b,a,c,d);add(c,a,b,d);add(d,a,b,c);}
}
const S=[],on=new Uint8Array(N),F=Array.from({length:lim+1},()=>new Uint32Array(W)),memo=new Set(),bits=Array.from({length:N},(_,i)=>1n<<BigInt(i));let nodes=0,stopped=false,fastOne=0,fastTwo=0;
const ord=Array.from({length:M-1},(_,i)=>i+1).sort((a,b)=>T[b].length-T[a].length);
function rec(mask){
 if(memo.has(mask))return;if(++nodes>cap){stopped=true;return;}memo.add(mask);
 let dep=S.length,rem=lim-dep,A=F[dep],valid=x=>!on[x]&&!((A[x>>>5]>>>(x%32))&1),cand=null;
 const missing=ord.filter(valid);
 if(!missing.length)return S.slice();
 if(!rem)return;
 if(rem===1){
 ++fastOne;const choices=new Uint32Array(W).fill(0xffffffff);
 for(const x of missing){
 const v=new Uint32Array(W);v[x>>>5]|=1<<(x%32);
 for(let i=0;i<dep;i++)for(let j=i+1;j<dep;j++){let off=ix(x,S[i],S[j]);for(let z=0;z<W;z++)v[z]|=B[off+z];}
 let any=0;for(let z=0;z<W;z++)any|=(choices[z]&=v[z]&~A[z]);if(!any)return;
 }
 for(let x=1;x<M;x++)if(valid(x)&&((choices[x>>>5]>>>(x%32))&1))return [...S,x];
 return;
 }
 for(const x of missing.slice(0,12)){
 let P=new Map([[bits[x],[x]]]);let cut=false;
 const insert=(op)=>{let v=0n;for(let y of op)v|=bits[y];P.set(v,op);if(cand&&P.size>=cand.size)cut=true;};
 if(rem===2){
 ++fastTwo;
 for(const a of S){const u=U[x*N+a];for(let z=0;z<u.length&&!cut;z+=2){
 let b=u[z],c=u[z+1];if((on[b]||valid(b))&&(on[c]||valid(c)))insert([b,c].filter(y=>!on[y]));
 }if(cut)break;}
 }else{
 let t=T[x];for(let z=0;z<t.length&&!cut;z+=3){let a=t[z],b=t[z+1],c=t[z+2];if((on[a]||valid(a))&&(on[b]||valid(b))&&(on[c]||valid(c)))insert([a,b,c].filter(y=>!on[y]));}
 }
 if(!cut && (!cand || P.size<cand.size))cand=P;
 if(cand?.size===1)break;
 }
 let opts=[...cand.values()];
 if(!dep){const x=opts[0][0],r=new Set();opts=opts.filter((op,i)=>{if(!i)return true;
 let sig=[];for(let a of op)for(let b of op)if(a!==b){let c=op.find(y=>y!==a&&y!==b),t=new Uint8Array(16);for(let z=0;z<n;z++)t[8*((x>>z)&1)+4*((a>>z)&1)+2*((b>>z)&1)+((c>>z)&1)]++;sig.push(t.join(','));}
 let k=sig.sort()[0];if(r.has(k))return false;r.add(k);return true;});
 }
 for(const op of opts){
 let ok=true;let q=mask;
 for(const x of op){let k=S.length,old=F[k];if((old[x>>>5]>>>(x%32))&1){ok=false;break;}let nw=F[k+1];nw.set(old);
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let off=ix(x,S[i],S[j]);for(let z=0;z<W;z++)nw[z]|=B[off+z];}
 on[x]=1;S.push(x);q|=bits[x];}
 if(ok){let g=rec(q);if(g)return g;}
 while(S.length>dep)on[S.pop()]=0;
 if(stopped)return;
 }
}
let w=rec(0n);return {n,m,nodes,stopped,fastOne,fastTwo,witness:w??null};
}
for(let n=5;n<=7;n++)console.log(JSON.stringify(solve(n)));
