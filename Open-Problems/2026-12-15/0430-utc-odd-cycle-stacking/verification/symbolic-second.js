// Independent integer interpolation verifier; use node symbolic-second.js.
const raw=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'fits.json'),'utf8'));
const forms = new Map(raw.map(([key,R])=>[key.flat().join(':'),R.map(s=>{
 const [a,b='1']=s.split('/');if(8n%BigInt(b))throw Error('denominator');return 8n*BigInt(a)/BigInt(b);
})]));
let count=0;
function test(fun,d,e,moreD,moreE){
 const a=fun(d,e,d+e);
 if(a<0n)throw Error('base');
 const b=moreD ? fun(d+2,e,d+e+2)-a : 0n;
 const c=moreE ? fun(d,e+2,d+e+2)-a : 0n;
 if(b<0n||c<0n)throw Error('axis');
 if(moreD&&moreE&&fun(d+2,e+2,d+e+4)-a-b-c<0n)throw Error('mixed');
 count++;
}
const state=[-1,0,1,2], plus=(a,b)=>a<0?b:b<0?a:(a+b)%3;
for(let d0=0;d0<8;d0++)for(let e0=0;e0<8;e0++)for(const side of [1,-1]){
 if(!d0&&side<0)continue;
 let low=d0,edge=e0;
 const moreD=d0>=6,moreE=e0>=6;
 if(!moreD&&!moreE&&low+edge<12)continue;
 while(low+edge<12){if(moreD)low+=2;else edge+=2;}
 function L(d,h,shift,p,m,r){
  const n=2*h+1,v=(side*d+shift+n)%n,dist=Math.min(v,n-v);
  const a=v===0?0:v===dist?1:-1;
  const tag=dist<=4?['lo',dist]:h-dist<=4?['hi',h-dist]:['mid',dist%2];
  const i=r<0?0:1+r*(h%2?1:2)%3;
  const coeff=forms.get([a,h%2,...tag,p,m,i].join(':'));
  if(!coeff)throw Error('missing form');
  return coeff[0]*(1n<<BigInt(h-1))+coeff[1]*(1n<<BigInt(dist))+coeff[2];
 }
 const verify=f=>test(f,low,edge,moreD,moreE);
 for(const p of [0,1])for(let m=0;m<4;m++)for(let r of state){
  verify((d,e,h)=>L(d,h,0,p,m,r));
  verify((d,e,h)=>(40n<<BigInt(h-1))-24n-L(d,h,0,p,m,r));
 }
 for(let m=0;m<4;m++)for(let r of state)
  verify((d,e,h)=>L(d,h,0,0,m,r)-L(d,h,0,1,m,r));
 if(!low)verify((d,e,h)=>8n-L(d,h,0,0,0,1));
 if(side===1&&edge===1)verify((d,e,h)=>-L(d,h,0,0,1,-1));
 if(side===-1&&edge===0)verify((d,e,h)=>-L(d,h,0,0,2,-1));
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(!(a&b))for(let i of state)for(let j of state){
  for(const z of [-1,1])verify((d,e,h)=>L(d,h,0,0,a,i)+L(d,h,0,0,b,j)-L(d,h,z,0,a|b,plus(i,j)));
  verify((d,e,h)=>L(d,h,0,1,a,i)+L(d,h,0,1,b,j)-L(d,h,0,1,a|b,plus(i,j)));
 }
 verify((d,e,h)=>L(d,h,0,1,3,0)-(24n<<BigInt(h-1)));
 verify((d,e,h)=>L(d,h,0,1,3,h%2?1:2)-(32n<<BigInt(h-1))+24n);
 verify((d,e,h)=>L(d,h,0,1,3,h%2?2:1)-(40n<<BigInt(h-1))+24n);
}
console.log(count+' exact nonnegative coefficient tests');

