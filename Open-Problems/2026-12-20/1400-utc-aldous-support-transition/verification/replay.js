function check(){
const fact=t=>{let f=1n;for(let i=2n;i<=BigInt(t);i++)f*=i;return f};
const q=t=>t*t*t-6n*t*t+8n*t-1n;
const sg=x=>x===0n?0:x>0n?1:-1;
function loc(W,R){
 let bits=0n;for(const w of W){bits*=2n;if(w<=R){bits++;R-=w}}
 return [bits,R===0n?bits:bits+1n,R===0n];
}
function reverse(W,R){
 let tail=W.reduce((a,b)=>a+b,0n), x=0n,r=R;
 for(const w of W){tail-=w;x*=2n;if(r>tail){x++;r-=w}}
 return x;
}
function weights(n){
 const N=BigInt(n),u=N*(N-5n),F=[1n],D=[1n,0n],A=[],B=[];
 for(let i=1;i<=n;i++){F.push(F[i-1]*BigInt(i));if(i>=2)D.push(BigInt(i)*D[i-1]+(i%2?-1n:1n));}
 for(let c=1;c<=n-2;c++){
  const k=n-c,C=BigInt(c),K=BigInt(k),bin=F[n]/(F[c]*F[k]);
  A[c]=bin*((u*(C-1n)-q(C))*D[k]-(k%2?-1n:1n)*(K-1n)*(5n*C-2n*N-1n));
  B[c]=bin*((u*(C-1n)-C*(C-1n)*(C-5n))*D[k]-3n*(C-1n)*K*(K-1n)*D[k-2]-(k>=3?2n*K*(K-1n)*(K-2n)*D[k-3]:0n));
  if(A[c]!==B[c])throw Error('character mismatch');
 }
 return [A,B,F];
}
function tOf(n){let t=2,f=1n,N=BigInt(n);for(;f*BigInt(t)<=N*(N-5n)/2n;f*=BigInt(t++));return t;}
function sqrt(x){if(x<2n)return x;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let a=(z+x/z)/2n;if(a>=z)return z;z=a}}
function band(t) {
 const T=BigInt(t),F=fact(t-1),Q=T*T-5n*T+5n;
 const between=([l,ld],[h,hd])=>{
  const root=a=>(5n+sqrt(25n+4n*(2n*F+a)))/2n;
  const lo=root(l/ld)+1n,hi=root((h-1n)/hd);return {lo,hi,n:hi-lo+1n};
 };
 const C=[2n*F+(T+1n)*q(T)+q(T+1n),T*T+T-1n];
 const H=[2n*T*F+T*(T+1n)*Q-q(T+1n),T*T];
 return {t,C,H,critical:between([Q,1n],[2n*F+q(T),T-1n]),middle:between(C,H)};
}
function splitForms(N,t){
 const T=BigInt(t),F=fact(t-1),d=N*(N-5n)-2n*F,Q=T*T-5n*T+5n;
 const min=(T-1n)*d-2n*F-q(T);
 const max=T*(T+1n)*(d-Q);
 const add=T*N*(N-5n)-q(T+1n);
 return [max-add,(T+1n)*min+add];
}
let checked=0,cases=0, mid=0,cross=0,zero=0,forced=0,signCheck=0,failMixed=0, samples=[];
for(let n=9;n<=480;n++){
 const t=tOf(n),[W,B,F]=weights(n);checked+=n-2;
 if(t>=n-2)continue;
 const tail=W.slice(t+1),T=tail.reduce((a,b)=>a+b,0n);
 if(tail.some(w=>w<=0n))continue;
 let rest=T, ok=true; for(const w of tail){rest-=w;if(w<=rest){ok=false;break;}}
 if(!ok)continue;
 const R=-W[1]-W[t];
 if(R<=0||R>=T)continue;
 cases++;
 const [lo,hi,tie]=loc(tail,R);
 if(hi!==reverse(tail,R))throw Error('forward/reverse disagreement');
 if(tie)zero++;
 const left=-R+T-tail[0],right=-R+tail[0];
 const [pl,pr]=splitForms(BigInt(n),t);
 if(sg(pl)!==sg(left)||sg(pr)!==sg(right))failMixed++;
 signCheck++;
 if(left<0n&&right>0n){if(hi!==(1n<<BigInt(tail.length-1))||tie)throw Error('half');mid++;}
 else cross++;
 if(samples.length<5 && !mid)samples.push(n);
 if(n<21){
  let seen=false,S=0n; const x=1<<tail.length;
  for(let m=0;m<x;m++){
   let z=0n;for(let j=0;j<tail.length;j++)if(m&(1<<(tail.length-1-j)))z+=tail[j];
   if(m&&z<=S)throw Error("literal order");S=z;
   if(z>=R&&!seen){if(BigInt(m)!==hi)throw Error("literal locator");seen=true;}forced++;
  }
 }
}
let synthetic=0,syntheticTies=0; const w=[81n,27n,9n,3n,1n];
for(let r=1n;r<121n;r++){
 const [lo,hi,tie]=loc(w,r);if(hi!==reverse(w,r))throw Error('synthetic');
 let u=-1;for(let i=0;i<32;i++){let s=0n;for(let j=0;j<5;j++)if(i&(1<<(4-j)))s+=w[j];if(s>=r){u=i;if(tie!==(s===r))throw Error('tie');break;}}
 if(BigInt(u)!==hi)throw Error("literal synthetic");synthetic++;syntheticTies+=tie?1:0;
}
const large=[];
for(let t=26;t<=120;t++){
 const b=band(t);if(b.middle.lo<b.critical.lo||b.middle.hi>b.critical.hi)throw Error("containment");
 for(const n of [b.middle.lo-1n,b.middle.lo,b.middle.hi,b.middle.hi+1n]){
  const [a,c]=splitForms(n,t);if((a<0&&c>0)!==(b.middle.lo<=n&&n<=b.middle.hi))throw Error("endpoint");
 }
 if([26,35,50,80,120].includes(t))large.push({t,frac:Number(b.middle.n)/Number(b.critical.n),lo:b.middle.lo,hi:b.middle.hi,crit:b.critical.n,middle:b.middle.n});
}
return {checked,cases,mid,cross,zero,forced,signCheck,failMixed,synthetic,syntheticTies,large,samples};
}
console.log(JSON.stringify(check(),(_,v)=>typeof v==='bigint'?String(v):v,2));
