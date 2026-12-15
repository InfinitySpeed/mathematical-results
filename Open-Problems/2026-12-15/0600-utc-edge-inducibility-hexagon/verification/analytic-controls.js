
const choose=(n,k,call,s=[],i=0)=>{if(!k){call(s);return;}for(let j=i;j<=n-k;j++)choose(n,k-1,call,[...s,j],j+1)};
const pc=n=>{let s=0;while(n){n&=n-1;s++;}return s};
const aim=[222,233,2223,3333];
const pairs=([a,b])=>[a,b];
function sw(a,x,y){
 let m=0,c=0;
 x.forEach((v,i)=>y.forEach((w,j)=>{if(a[j]>>i&1)m+=v*w;}));
 choose(x.length,3,I=>choose(y.length,3,J=>{
  for(const i of I)if(J.reduce((d,j)=>d+((a[j]>>i)&1),0)!==2)return;
  for(const j of J)if(I.reduce((d,i)=>d+((a[j]>>i)&1),0)!==2)return;
  c+=I.reduce((d,i)=>d*x[i],1)*J.reduce((d,i)=>d*y[i],1);
 }));
 return [m,c];
}
function hstar(t,b,w){
 const B=b.reduce((s,v)=>s+v,0),T=t.reduce((s,v)=>s+v,0);
 let pairs=0;
 for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){
  const ti=t[i],tj=t[j];
  if(8*ti*tj>(ti+tj)*(1+ti)*(1+tj))throw Error('pair gap');
  pairs+=b[i]*b[j]*ti*tj/(1+ti)/(1+tj);
 }
 if(32*pairs>T*B*B*(1+1e-14))throw Error('star');
 const x=[w,...t],y=[1,...b],A=[((1<<x.length)-1)^1,...b.map((_,i)=>1|(1<<(i+1)))];
 const [m,c]=sw(A,x,y);
 if(216n*BigInt(c)>BigInt(m)**3n)throw Error('literal star');
 return +(c>0&&216n*BigInt(c)===BigInt(m)**3n);
}
let nStar=0,eqStar=0,s=91575679;
function draw(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>8)%n;}
for(let k=0;k<1100;k++){
 const n=2+draw(5);eqStar+=hstar(Array.from({length:n},()=>1+draw(6)),Array.from({length:n},()=>1+draw(7)),1+draw(7));nStar++;
}
eqStar+=hstar([1,1],[1,1],1);nStar++;
let crown=0,eqCrown=0,mixed=0,eqMixed=0;
for(let k=0;k<700;k++){
 const n=(k===0?3:3+draw(6)),A=Array.from({length:n},(_,i)=>((1<<n)-1)^(1<<i));
 const x=A.map(()=>1+draw(7)),y=A.map(()=>1+draw(9));
 if(k===0){x.fill(2);y.fill(7);}
 const [m,c]=sw(A,x,y);
 if(216n*BigInt(c)>BigInt(m)**3n)throw Error('literal crown');
 if(216n*BigInt(c)===BigInt(m)**3n&&c)eqCrown++;
 crown++;
 const B=Array.from({length:n+2},()=>draw(2)?((1<<n)-1)^(1<<draw(n)):(()=>{const a=draw(n),b=(a+1+draw(n-1))%n;return (1<<a)|(1<<b)})());
 const [z,f]=sw(B,x,Array.from({length:B.length},()=>1+draw(5)));
 if(216n*BigInt(f)>BigInt(z)**3n)throw Error('literal mixed');
 if(216n*BigInt(f)===BigInt(z)**3n&&f)eqMixed++;
 mixed++;
}
let equalSensitivity=0;
for(let a=0;a<=12;a++)for(let b=0;b<=12;b++)for(let c=0;c<=12;c++){
 const P=144*(a+b+c)-24*(a*b+a*c+b*c)+6*a*b*c;
 const e=[a,b,c].every(x=>x===0||x===12)&&[0,24].includes(a+b+c);
 if(P<0||(P===0)!==e)throw Error('corner equality');
 equalSensitivity++;
}
let telescopes=0,strictParts=0;
for(let r=5n;r<=4096n;r++){
 const L=[8n*(r-1n)*(r-2n),3n*r*r],R=[8n*(r-2n)*(r-3n),3n*(r-1n)**2n];
 if(L[0]*R[1]*r*r*(r-3n)!==R[0]*L[1]*(r-1n)**3n)throw Error('telescoping');
 if(L[0]>=L[1]*3n)throw Error('historical bound');
 telescopes++;
}
for(let n=5;n<=100;n++)for(let j=0;j<=100;j++){
 const x=j/(100*n);
 if((1-x)**3/(1-3*x) > ((n-1)/n)**3/(1-3/n)+1e-13)throw Error('pruning');
 strictParts++;
}
console.log(JSON.stringify({nStar,eqStar,crown,eqCrown,mixed,eqMixed,equalSensitivity,telescopes,strictParts}));
