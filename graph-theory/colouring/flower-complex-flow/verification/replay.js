
function verify(Rnum,Rden,depth=12,style=0){
 const M=1<<depth,H=BigInt(Rden*M),Q=10000000n;
 const nums=Array.from({length:M+1},(_,i)=>BigInt(Rden*M+(Rnum-Rden)*i));
 const lo=31415926,hi=31415927;
 function cosTaylor(z,d,n){
  let x=1n,y=1n;const z2=z*z,d2=d*d;
  let zp=1n;
  for(let k=1n;k<=BigInt(n);k++){let q=d2*(2n*k-1n)*(2n*k);zp*=z2;x=x*q+(k&1n?-zp:zp);y*=q;}
  return [x,y];
 }
 let lp=cosTaylor(BigInt(lo),2n*Q,style?17:15),hp=cosTaylor(BigInt(hi),2n*Q,style?18:16);
 if(lp[0]<=0n||hp[0]>=0n)throw Error('pi');
 const C=new Map();
 function ang(i,j,k){
  if(i>j)[i,j]=[j,i];
  const key=i+','+j+','+k;if(C.has(key))return C.get(key);
  const a=nums[i],b=nums[j],c=nums[k],x=a*a+b*b-c*c,y=2n*a*b;
  const r=Math.floor(Math.acos(Number(x)/Number(y))*Number(Q));
  const l=r-2,h=r+3,[u,v]=cosTaylor(BigInt(l),Q,style?17:15),[w,z]=cosTaylor(BigInt(h),Q,style?18:16);
  if(u*y < x*v || w*y > x*z)throw Error('acos not enclosed');
  C.set(key,[l,h]);return [l,h]
 }
 const A=ang(M,M,0),B=ang(0,0,M);
 if(2*A[0]<=B[1]||2*B[1]-A[0]>=lo)throw Error('phase signs');
 const data=[];
 for(let mode=0;mode<2;mode++)for(let close=0;close<2;close++){
  let cells=0,passed=0,maxd=0,mingap=1e9;
  const n=mode===0?3:4;
  function go(x,y,k){
   cells++;maxd=Math.max(k,maxd);
   const upper=!close? B[1]+ang(0,x[0],M)[1]+ang(0,x[1],M)[1]-lo : hi-A[0]-ang(M,y[0],0)[0]-ang(M,y[1],0)[0];
   const f=!mode? lo-ang(x[2],0,M)[1]-ang(0,x[1],M)[1]+ang(y[2],y[0],0)[0] : lo+ang(y[2],y[3],0)[0]-ang(x[2],x[0],M)[1]-ang(x[3],x[1],M)[1];
   if(f>upper){passed++;mingap=Math.min(mingap,f-upper);return}
   let j=0;
   for(let i=1;i<n;i++)if(y[i]-x[i]>y[j]-x[j]||(style&&y[i]-x[i]===y[j]-x[j]))j=i;
   const mid=(x[j]+y[j])>>1;if(mid===x[j]||mid===y[j])throw Error('unclosed '+[mode,close,x,y,f,upper]);
   const a=x.slice(),b=y.slice();a[j]=mid;b[j]=mid;go(x,b,k+1);go(a,y,k+1);
  }
  go(Array(n).fill(0),Array(n).fill(M),0);
  data.push({mode,close,cells,passed,maxd,mingap});
 }
 return {Rnum,Rden,depth,style,cache:C.size,data}
}

function rationals(){
 const a=133n,b=134n,m=100n,ss=b*b;
 if(!(a*a*100n>=176n*m*m && b*b*100n<=180n*m*m))throw Error('bracket range');
 if(!(ss**3n-4n*ss*m**4n+m**6n<0n))throw Error('beta < 2 alpha');
 if(!((2n*a*a-m*m)**2n*(4n*m*m-b*b)>4n*m*m*a**4n))throw Error('derivatives');
 const Qt=10000000000n;
 const cos=(z,d,k)=>{let x=1n,y=1n,zp=1n;for(let t=1n;t<=k;t++){let q=d*d*(2n*t-1n)*(2n*t);zp*=z*z;x=x*q+(t%2n?-zp:zp);y*=q;}return [x,y]};
 const lo=31415926535n,hi=31415926536n;
 if(!(cos(lo,2n*Qt,19n)[0]>0n&&cos(hi,2n*Qt,20n)[0]<0n))throw Error('pi');
 const [xl,yl]=cos(7n*hi,15n*Qt,19n),[xh,yh]=cos(7n*lo,15n*Qt,20n);
 if(!((2n*yh-2n*xh)*m*m>a*a*yh&&(2n*yl-2n*xl)*m*m<b*b*yl))throw Error('R*');
 return {rationalBracket:[1.33,1.34]};
}
const rows=[];
for(let R of [[4,3],[669,500],[13382,10000],[133826,100000]])for(let q=0;q<2;q++)rows.push(verify(...R,18,q));

console.log(JSON.stringify({rationals:rationals(),tests:rows}));
