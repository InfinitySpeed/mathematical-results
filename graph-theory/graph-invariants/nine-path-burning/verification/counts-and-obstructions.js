"use strict";

function countWitness(n,m,L){
 let B=[];for(let x=L;x<=m*m-(n-1)*L;x++){let b=x%2?1:2;while(b<=m&&b*(2*m-b)<x)b+=2;B.push([x,b]);}
 let dp=Array.from({length:n+1},()=>Array(m+2).fill(0n));dp[0][0]=1n;const all=(1n<<BigInt(1+m*m))-1n;
 for(let i=0;i<n;i++)for(let q=0;q<dp[i].length;q++)if(dp[i][q])for(let [x,b] of B)dp[i+1][Math.min(m+1,q+b)]|=(dp[i][q]<<BigInt(x))&all;
 if(!(dp[n][m+1]>>BigInt(m*m)&1n))return null;
 function ext(i,q,s){if(!i)return [];for(let [x,b] of B)if(x<=s)for(let y=0;y<=m+1;y++)if(Math.min(m+1,y+b)===q&&(dp[i-1][y]>>BigInt(s-x)&1n))return [x,...ext(i-1,y,s-x)];throw Error('missing');}
 return ext(n,m+1,m*m).sort((a,b)=>a-b);
}
function maximum(n,m,start=1){let l=start,h=Math.floor(m*m/n),sol=null;while(l<=h){let k=(l+h)>>1,z=countWitness(n,m,k);if(z){sol=z;l=k+1;}else h=k-1;}return sol;}

function census(m,L,H){const d=m*m-9*L;if(d<0)return 0;const a=Array.from({length:10},()=>new Float64Array(d+1));a[0][0]=1;for(let x=0;x<=H-L;x++)for(let n=1;n<=9;n++)for(let s=x;s<=d;s++)a[n][s]+=a[n-1][s-x];return a[9][d];}
console.log(Array.from({length:12},(_,i)=>[25+i,maximum(9,25+i,55)]));
console.log(Array.from({length:10},(_,i)=>[27+i,census(27+i,78,2*(27+i)+76)]));
