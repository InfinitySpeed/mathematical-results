
function jac(a,n){
 let r=1n;a=(a%n+n)%n;
 while(a){
  while(!(a&1n)){a/=2n;if(n%8n===3n||n%8n===5n)r=-r;}
  if(a%4n===3n&&n%4n===3n)r=-r;
  [a,n]=[n%a,a];
 }
 return n===1n?r:0n;
}
function modpow(a,n,p){let t=1n;a=(a%p+p)%p;for(;n;n>>=1n,a=a*a%p)if(n&1n)t=t*a%p;return t;}
function factorJac(a,n){
 let t=1n;
 for(let p=3n;p*p<=n;p+=2n)for(;n%p===0n;n/=p){const z=modpow(a,(p-1n)/2n,p);t*=z===p-1n?-1n:z;}
 if(n>1n){const z=modpow(a,(n-1n)/2n,n);t*=z===n-1n?-1n:z;}
 return t;
}
const assert=(x,s)=>{if(!x)throw Error(s)};
let arith=0,replay=0,isolated=0;
for(let h=4;h<=256;h++){
 const k=(1n<<BigInt(h))-1n;
 const u=h%2===0?2n:2n+(1n<<BigInt((h+1)/2));
 for(const [x,y] of [[-1n,-1n],[2n,1n],[u,1n],[-u,-1n]]){
  assert(jac(x,k)===y,"Jacobi parity "+h);arith++;
  if(h<=35){assert(factorJac(x,k)===y,"prime-factor replay "+h);replay++;}
 }
 if(h%2){const q=(1n<<BigInt((h+1)/2));assert((q*q-2n)%k===0n,"root "+h);isolated++;}
}
assert(jac(6n,7n)===-1n,"exception h=3");
assert(jac(2n,3n)===-1n,"exception h=2");
let formTrials=0, accepted=0, unsplitAccepted=0;
const local=[];
for(const [p,s] of [[3,1],[5,1],[7,1],[3,2],[3,3]]){
 const q=p**(s+1),t=p**s, r=x=>(x%q+q)%q;
 const nonsq=Array.from({length:p-1},(_,i)=>i+1).find(x=>!Array.from({length:p},(_,i)=>i*i%p).includes(x));
 const coeffs=[p-1,nonsq*(p-1)%p];
 for(const d of coeffs)for(const e of coeffs){
  let count=0;formTrials+=q**4;
  const left=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>r(x*x+d*y*y)===t)).flat();
  const right=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>r(x*x+d*y*y)===r(t*e))).flat();
  const aa=left.flatMap((ok,i)=>ok?[i]:[]),bb=right.flatMap((ok,i)=>ok?[i]:[]);
  for(const a of aa)for(const b of bb){
   const x=(a/q)|0,y=a%q,z=(b/q)|0,w=b%q;
   if(r(x*z+d*y*w)===0){count++;if(s%2)assert(d===p-1&&e===p-1,"nonsplit");}
  }
  accepted+=count;if((d!==p-1||e!==p-1)&&count)unsplitAccepted+=count;
  local.push([p,s,d,e,count]);
 }
}
assert(unsplitAccepted>0,"even valuation control");
const summary={arith,replay,isolated,formTrials,accepted,unsplitAccepted,local};
console.log(JSON.stringify(summary));
