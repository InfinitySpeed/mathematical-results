"use strict";
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r;}return a;}
function rat(a,b){let d=gcd(a,b);return [String(a/d),String(b/d)];}
function num(a,b){return Number(a*1000000000000n/b)/1e12;}
let fact=[1n];for(let j=1;j<=200;j++)fact[j]=fact[j-1]*BigInt(j);
let regimes=0,compositions=0,small=0,bruteRows=0,extrema=0;let records=[];
for(let s=1;s<=100;s++){
 let n=2*s,D=2n*BigInt(s)**3n, W=0n,A=0n,B=0n,lo=null,hi=null,types=new Map();
 for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++){
  let c=s-a-b,P=BigInt((s+a)*(s+b)*(s+c));
  let w=fact[n]/(fact[a]**2n*fact[b]**2n*fact[c]**2n);
  W+=w;A+=w*P;B+=w*P*P;compositions++;
  if(lo===null||P<lo)lo=P;if(hi===null||P>hi)hi=P;
  types.set([a,b,c].join(","),w);
 }
 let u=Math.floor(s/3),r=s%3,expected=BigInt(s+u)**BigInt(3-r)*BigInt(s+u+1)**BigInt(r);
 if(hi!==expected||lo!==D)throw Error("extrema "+s);extrema+=2;
 // Independent literal sequence enumeration, order matters.
 if(n<=8){
  const X=[[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1],[-1,-1,1,1],[-1,1,-1,1],[-1,1,1,-1]];
  let found=new Map(),ct=[0,0,0],sum=[0,0,0,0];
  function rec(i){if(i===n){bruteRows++;if(sum.some(x=>x!==0))return;let key=ct.join(",");found.set(key,(found.get(key)||0n)+1n);return;}for(let j=0;j<6;j++){ct[j%3]++;for(let x=0;x<4;x++)sum[x]+=X[j][x];rec(i+1);for(let x=0;x<4;x++)sum[x]-=X[j][x];ct[j%3]--;}}
  rec(0);
  if(found.size!==types.size)throw Error("support mismatch");
  for(const [k,v] of found){let c=k.split(",").map(Number);if(c.some(x=>x%2!==0))throw Error("pair imbalance");let t=c.map(x=>x/2).join(",");if(types.get(t)!==v)throw Error("count mismatch");}small++;
 }
 let V=W*B-A*A,den=W*W*D*D;
 if([1,2,3,4,5,10,20,30,40,50,60,80,100].includes(s))records.push({n,mean:rat(A,W*D),scaledGap:num(BigInt(n)*(32n*W*D-27n*A),27n*W*D),n2Variance:num(BigInt(n*n)*V,den),target:4/81,orientations:String(W)});
 regimes++;
}
console.log(JSON.stringify({regimes,compositions,small,bruteRows,extrema,records}));
