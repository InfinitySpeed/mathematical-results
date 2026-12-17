
function choose(n,k){let B=[];function f(a,j){if(a.length===k){B.push(a);return;}for(let z=j;z<n;z++)f([...a,z],z+1);}f([],0);return B;}
let patterns=0,needs=0;
for(let n=1;n<=4;n++){
 let faces=choose(n,3),pairs=choose(n,2),allowed=Array.from({length:3**n},(_,z)=>Array.from({length:n},()=>{let x=z%3;z=(z/3)|0;return x;}));
 for(let b=0;b<1<<faces.length;b++){
  let arr=faces.filter((_,i)=>b>>i&1),G=pairs.filter(([x,y])=>arr.some(a=>a.includes(x)&&a.includes(y)));
  let prop=allowed.some(c=>G.every(([x,y])=>c[x]!==c[y]));patterns++;
  if(!prop)for(let R of arr){let a=arr.filter(x=>x.some(z=>!R.includes(z)));if(n!==4||a.length<2)throw Error('missing faces');for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i].filter(k=>a[j].includes(k)&&R.includes(k)).length!==1)throw Error('shared point');needs++;}
 }
}
let small=0,trials=0,checks=0,witnesses=0;
for(let t=4n;t<=1024n;t++){
 // 1/2+(t-3)/16 >= 3/4-1/(t+1) for the broad-r branch.
 if((t+5n)*(t+1n)<12n*(t+1n)-16n)throw Error('large deficit window');small++;
 // Square completion at rational r = j/2000. All arithmetic avoids sqrt.
 for(let j=0n;j<=1000n;j+=17n){
  let q=2000n, num=3n*q*q*(t+1n)-8n*j*q*(t+1n)+4n*j*j*(t+1n)**2n;
  let lower=3n*q*q*(t+1n)-4n*q*q;
  if(num-lower!==4n*((t+1n)*j-q)**2n||num<lower)throw Error('square');trials++;
 }
 let q=2n*(t+1n),v=t-1n,Q=q*q,A=Q-v*v,B=(q+v)*q/2n;
 if(A>2n*B||A>Q||B>Q)throw Error('triangle');
 // Signed integer coefficients of the rank-two Gram construction.
 let d=[[0n,B,A],[B,0n,B],[A,B,0n]],qv=[-v,q,-v],pv=[1n,0n,-1n];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(Q-2n*d[i][j]!==qv[i]*qv[j]+(Q-v*v)*pv[i]*pv[j])throw Error('mass');
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)for(let l=0;l<3;l++){
  if(d[i][j]*d[k][l]>d[i][k]*d[j][l]+d[i][l]*d[j][k])throw Error('ptolemy');checks++;
 }
 const score=(t+1n)*A+2n*(t-1n)*B;
 if((9n*t*Q-4n*score)*(t+1n)!==(3n*(t+1n)-4n)*Q)throw Error('upper');
 witnesses++;
}
console.log(JSON.stringify({patterns,needs,small,trials,checks,witnesses}));