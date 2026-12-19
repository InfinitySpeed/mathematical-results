// node verification/replay.js
const N={modeParams:0,strictUpper:0,publicComparison:0,rayComparisons:0,rationalTailPairs:0,certifiedTailSigns:0,formulaChecks:0,finiteSpecialM:0,pairSignChecks:0};
function raw(m) {let C=[1n],S=[1n];for(let j=1;j<=m;j++){C[j]=C[j-1]*BigInt(m-j+1)/BigInt(j);S[j]=S[j-1]+C[j];}return {C,S};}
function sign(x){return x<0n?-1:x>0n?1:0;}
function cmp(row,r,p,q){return BigInt(q)*row.C[r]-BigInt(p-q)*row.S[r-1];}
function mode(row,p,q){let lo=0,hi=row.C.length;while(hi-lo>1){let r=(lo+hi)>>1;if(cmp(row,r,p,q)>=0n)lo=r;else hi=r;}return lo;}
function floor(x,y){let s=x/y;return x<0n&&x%y?s-1n:s;}
function ceil(x,y){return -floor(-x,y);}
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a;};
const max=(x,y)=>x>y?x:y;
const min=(x,y)=>x<y?x:y;
function up(m,p,q){
 let P=BigInt(p),Q=BigInt(q),D=P-Q;
 let direct=ceil((D*BigInt(m)+2n*P)*Q,D*(P+Q))-1n;
 return Number(min(BigInt(m),direct));
}
function hcf(m,r,k,p,q){ // exact compare using truncation of the public fraction
 let a=0n,b=1n;
 for(let j=Math.min(k,r-1);j>=1;j--){
  [a,b]=[2n*BigInt(j)*BigInt(r-j)*b,BigInt(m-2*r+2+3*j)*b+a];
 }
 return (BigInt(q)*(BigInt(m)+2n)-BigInt(p+q)*BigInt(r))*b+BigInt(q)*a;
}
for(let m=0;m<=320;m++){
 const row=raw(m);
 for(let q=1;q<=19;q++)for(let p=q+1;p<=2*q+15;p++)if(gcd(p,q)===1){
  const u=up(m,p,q),R=mode(row,p,q);N.modeParams++;
  if(R>u)throw Error('upper');
  if(u<m){if(cmp(row,u+1,p,q)>=0n)throw Error('strict');N.strictUpper++;}
  const P=BigInt(p),Q=BigInt(q),d=P-Q;
  const oldk=ceil((P-2n*Q)*d-2n*Q*Q,Q*d),old=ceil((BigInt(m)-oldk)*Q,P+Q);
  if(BigInt(u)>old)throw Error('comparison');
  N.publicComparison+=BigInt(u)<min(BigInt(m),old);
 }
}
const memo=Array.from({length:423},(_,m)=>raw(m));
for(let q=1;q<=9;q++)for(let p=q+1;p<=q+14;p++)if(gcd(p,q)===1){
 const last=new Map();
 for(let m=1;m<=422;m++)for(let r=1;r<=m;r++){
  let C=(p+q)*r-q*m,D=p-q;
  if(C<=q || D*C>=2*p*q)continue;
  const s=sign(cmp(memo[m],r,p,q)),old=last.get(C);
  if(old!==undefined&&((old>=0&&s<=0)||(old>0&&s!==1)))throw Error('on fixed ray must turn positive once');
  last.set(C,s);N.rayComparisons++;
 }
 const P=BigInt(p),Q=BigInt(q),d=P-Q;
 // Sufficient r budget: gap g between c_* and next smaller grid point.
 const M=2n*P*Q, gNum=M%d||d;
 const T=1n+max(3n,max(ceil((2n*max(2n*P-5n*d,0n))*Q,d*d),ceil((6n*Q*Q*d+16n*Q**3n+2n*Q*d*d)*d*Q,d**3n*gNum)));
 // Check certificates without constructing enormous binomial coefficients.
 for(let c0=0;c0<p+q;c0++){
   const m=Number(ceil((T+4n)*BigInt(p+q),Q))+c0;
   const r=up(m,p,q);
   if(r<T||hcf(m,r,2,p,q)<=0n)throw Error('tail sign budget');
   N.certifiedTailSigns++;
 }
 N.rationalTailPairs++;
}
const exceptions=[],refValues={};
for(let m=0;m<=217;m++){
 const row=memo[m],r=Math.floor((2*m+11)/5);
 const direct=row.S.reduce((best,S,i)=>S*2n**BigInt(i)*3n**BigInt(best)>row.S[best]*2n**BigInt(best)*3n**BigInt(i)?i:best,0);
 const b=mode(row,3,2);
 if(direct!==b)throw Error('two exact oracles disagree');
 if(b!==r)exceptions.push([m,b]);
 if(m>=212)refValues[m]={r,b,lower: r>0?sign(cmp(row,r,3,2)):null,upper:r<m?sign(cmp(row,r+1,3,2)):null};
 if(m>=213&&(b!==r||cmp(row,r,3,2)<=0n||cmp(row,r+1,3,2)>=0n))throw Error('exact seed');
 N.finiteSpecialM++;
}
for(let m=213;m<=422;m++){let r=Math.floor((2*m+11)/5),R=mode(memo[m],3,2);if(R!==r||cmp(memo[m],r,3,2)<=0n)throw Error('special ray');N.formulaChecks++;}
let m0=[5,6,7,3,4],T=[80,21,217,38,14];const piv=[];for(let j=0;j<5;j++){const f=m=>Math.floor((2*m+11)/5);let x=[sign(cmp(memo[m0[j]],f(m0[j])-1,3,2)),sign(cmp(memo[T[j]-5],f(T[j]-5),3,2)),sign(cmp(memo[T[j]],f(T[j]),3,2))];if(x.join()!=='1,-1,1')throw Error('threshold');piv.push([j,T[j],m0[j],x]);}console.log(JSON.stringify({N,piv}));
