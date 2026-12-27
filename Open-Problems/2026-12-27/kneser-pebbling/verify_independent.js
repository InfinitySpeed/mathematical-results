function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
let rat=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},add=([a,b],[c,d])=>rat(a*d+b*c,b*d),mul=([a,b],[c,d])=>rat(a*c,b*d);
let out=[];for(let t of [55,100,200]){let row=n=>{let a=[1n];for(let j=1;j<=n;j++)a.push(a.at(-1)*BigInt(n-j+1)/BigInt(j));return a};let R=row(t),S=row(t+1),N=Array.from({length:t+1},(_,i)=>R[i>>1]*S[Math.ceil(i/2)]),n=N.reduce((s,v)=>s+v,0n),L=Math.floor(t/2)+4,T=[];for(let d=1;d<=t;d++){let k=d>>1,h=Math.ceil(k/2);if(!(d%2))h=Math.min(k-1,h);let r=row(t-h),start=2*h+1;let C=Array.from({length:d+1},(_,i)=>i<=start?1n:r[(i>>1)-h]*r[Math.ceil(i/2)-1-h]);T[d]=Array.from({length:d+1},(_,i)=>i===0?[0n,1n]:rat((1n<<BigInt(d-i))*C[i]*N[d],C[d]*N[i]))}let x=[],cost=[0n,1n];for(let d=t;d>=1;d--){let c=[0n,1n];for(let D=d+1;D<=t;D++)c=add(c,mul(x[D],T[D][d]));x[d]=c[0]>c[1]?[0n,1n]:rat(c[1]-c[0],c[1]);if(d>=L&&c[0]>c[1])throw Error('negative')}for(let i=1;i<=t;i++){let c=[0n,1n];for(let d=i;d<=t;d++)c=add(c,mul(x[d],T[d][i]));if(i>=L&&c[0]!==c[1]||c[0]<c[1])throw Error('cover');cost=add(cost,mul(c,[N[i],1n]))}let B=cost[0]/cost[1]+1n;let rel=Number(B-n)/Number(n);out.push({t,n:n.toString(),bound:B.toString(),excess:rel})}console.log(out);
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r}
function tree(t){let ct2=t%2?3*(t+1):3*t+2;let s=0n;for(let d=1;d<=t+1;d++){let f=Math.floor(d/2),c=Math.ceil(d/2)-1;let cnt=choose(t,f)*choose(t,c);if(t%2&&d===t+1)cnt=choose(t,(t-1)/2)**2n;s+=BigInt(t+1)*(1n<<BigInt(t+1-d))*cnt}return 2n*s/BigInt(ct2)+1n}
for(let t=55;t<=100;t++){
let n=choose(2*t+1,t),B=tree(t),L=BigInt((n**1000n).toString(2).length-1);let left=(200n*B)**200n*1000n**109n,right=9n**200n*n**218n*L**109n;if(right<=left)throw Error('fail '+t);}
let n=choose(201,100),L=BigInt((n**1000n).toString(2).length-1),den=10n*2n**100n,num=9n**100n+den;
let left=(200n*num)**200n*1000n**109n,right=9n**200n*n**218n*L**109n*den**200n;let onset=right>left;
let growth=203n**109n*2n**100n>51n**109n*9n**100n;if(!onset||!growth)throw Error('base');
console.log({originalConj2:46,base:onset,growth});

