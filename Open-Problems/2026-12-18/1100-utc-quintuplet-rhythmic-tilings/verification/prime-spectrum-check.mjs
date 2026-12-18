console.log((()=>{
const Rs=[];let total=0;
for(let p of [2,3,5,7,11,13])for(let n=1;n<=150;n++){
 const K=Math.floor((p*n-1)/(p-1)),a=Math.floor(K/p),dp=Array.from({length:n+1},()=>Array(a+1).fill(0n));dp[0][0]=1n;
 for(let d=1;d<=K;d++)for(let t=Math.min(d,n);t>0;t--)for(let j=+(d%p===0);j<=a;j++)dp[t][j]+=dp[t-1][j-(d%p===0)];
 let sum=0n,allowed=[];for(let j=0;j<=a;j+=p)if(dp[n][j]){sum+=dp[n][j];allowed.push(j);}
 if(K-a!==n||allowed.length!==1+Math.floor(a/p)||(n<=p*(p-1)&&sum!==1n))throw Error([p,n]);
 Rs.push([p,n,allowed.length]);total++;
}
return {total,maxRegimes:Math.max(...Rs.map(x=>x[2]))};})());
