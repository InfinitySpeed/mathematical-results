const pars=m=>{
 const M=BigInt(m),r=Math.ceil(Math.log2(m)),simple=7*r*r+18*r+11;
 let p=1;while((1n<<BigInt(p-1))-BigInt(p-1)<M-1n)p++;
 function first(B){for(let k=1;k<=simple;k++){
  let j=1,P=BigInt(B);while(P<BigInt(k)*(M-1n)+1n){j++;P*=BigInt(B);}
  const a=B===4?2*p*j:j, Q=(B===4?P:M**BigInt(j))*BigInt(a)*(M-1n);
  if((1n<<BigInt(k-1))>=Q)return {a,k,j,Q:Q.toString()};
 }throw Error("missing parameter");}
 const even=first(4),odd=first(3);
 const n=Math.max(even.a+odd.a-1,even.a+even.k,odd.a+odd.k);
 function cyc(B,f){let j=1,z=BigInt(B);while(z<BigInt(f*j)*(M-1n)){j++;z*=BigInt(B);}return f*j;}
 const e0=cyc(4,2*p);let o0=1,pow=3n;while(pow<BigInt(Math.max(e0,o0))*(M-1n)){o0++;pow*=3n;}
 const oldDirect=e0>=o0?2*e0+o0-1:2*e0+2*o0-1;
 const i=4*Math.ceil(Math.log(m)),j=Math.ceil(Math.log(m)/Math.log(3));
 return {m,r,even,odd,n,simple,oldDirect,geislerLog10:+(j*(i*Math.log10(m)-Math.log10(3))).toFixed(2)};
};
if(typeof process!=="undefined") { const ms=process.argv.slice(2).map(Number); for(const m of (ms.length?ms:[10,100,1000,10000]))console.log(JSON.stringify(pars(m))); }
