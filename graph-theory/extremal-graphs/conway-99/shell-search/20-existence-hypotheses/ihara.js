const text=x=>console.log(JSON.stringify(x));
const N=512;
const S=[14n,3n,-4n].map(a=>{const s=[2n,a];for(let i=2;i<=N;i++)s[i]=a*s[i-1]-13n*s[i-2];return s;});
const T=S[0].map((x,i)=>x+54n*S[1][i]+44n*S[2][i]+(i%2?0n:1188n)), p=[0n];
for(let i=1;i<=N;i++){let t=T[i];for(let j=1;j<i;j++)if(i%j===0)t-=BigInt(j)*p[j];if(t<0n||t%BigInt(2*i))throw Error('obstruction at '+i);p[i]=t/BigInt(i);}
console.log('512 exact lengths; undirected counts at lengths 1..12: '+p.slice(1,13).map(x=>String(x/2n)).join(','));

