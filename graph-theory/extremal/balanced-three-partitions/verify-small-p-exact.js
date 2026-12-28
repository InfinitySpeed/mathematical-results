
function cost(m,p,x){return (BigInt(x)*BigInt(m-x))**BigInt(p)}
function full(m,p){let dp=[0n];for(let k=1;k<=3;k++){let q=Array(k*m+1).fill(null);for(let i=0;i<dp.length;i++)for(let x=0;x<=m;x++){let v=dp[i]+cost(m,p,x);if(q[i+x]===null||v<q[i+x])q[i+x]=v}dp=q}return dp}
let parity=0,oddWitness=0,mis=0;
for(let m=2;m<=180;m++){let r=Math.floor(m/2),f=BigInt(r*(m-r)),d=full(m,2),a=Math.floor(3*m/2); if(m%2===0){if(d[a]!==f*f)throw Error("even");parity++}else if(m>=13){let target=f*f-4n*BigInt(r-1); if(d[a]!==target)throw Error("odd "+m);oddWitness++}if(m%2&&m>=13&&d[a]!==d.reduce((x,y)=>x>y?x:y))mis++}
let split=0;for(let m=13;m<=401;m+=2){let r=(m-1)/2,f=BigInt(r*(r+1));for(let x=0;x<=r;x++){let c=cost(m,2,x)+cost(m,2,r-x),t=BigInt(x*(r-x));if(c!==f*f+2n*t*(t-BigInt(r+1)))throw Error("identity");if(x>=2&&r-x>=2&&c<f*f)throw Error("integer lower");split++}}
let graphTests=0; // exact bound from uniform spread in terminal subgraph
for(let m=301;m<=10001;m+=2){let r=(m-1)/2,f=BigInt(r*(r+1)),q=Math.ceil((r+1)/3),g=3n*cost(m,2,q);if(g>=f*f-4n*BigInt(r-1))throw Error("terminal");graphTests++}
console.log(JSON.stringify({evenWitnesses:parity,oddWitnesses:oddWitness,oddBipartiteMaxMismatch:mis,splitIdentities:split,terminalBounds:graphTests}))
