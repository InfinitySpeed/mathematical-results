const store=(k,v)=>console.log(JSON.stringify({key:k,value:v})); const notify=x=>console.log(JSON.stringify(x));

function bin(n,r){if(r<0||r>n)return 0n;let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function check(K,a0,b0){let N=2*K,L=2*N+1,a=BigInt(a0),b=BigInt(b0),X=a*a,Y=b*b,H=Array(K+1).fill(0n);for(let k=0;k<=K;k++)for(let h=0;h<=k;h++)H[k]+=X**BigInt(k-h)*Y**BigInt(h);
function edge(i){return i>=N?a:b}const v=()=>Array(L).fill(0n),mat=()=>Array.from({length:L},v),P=[v()];P[0][N]=1n;for(let i=1;i<=N;i++){let w=v();for(let j=N-i;j<=N+i;j++)if((j-N-i)%2===0){w[j]=(j>0?P[i-1][j-1]*edge(j-1):0n)+(j<L-1?P[i-1][j+1]*edge(j):0n)}P.push(w)}
let W=[];for(let r=0;r<=N;r+=1){let M=mat();for(let i=0;i<=r;i++)for(let x=N-i;x<=N+i;x+=2){let u=P[i][x];if(!u)continue;for(let y=N-(r-i);y<=N+r-i;y+=2){let w=P[r-i][y];if(w)M[x][y]+=u*w}}W.push(M)}
let B=mat();for(let i=0;i<L;i++)B[i][i]=1n;let tests=0,terms=0;for(let m=0;m<=N;m++){for(let r=m%2;r+m<=N;r+=2){let k=(r+m)/2;for(let l=0;l<=m;l++){let d=m-2*l,s=0n;for(let x=Math.max(0,-d,N-r);x<=Math.min(L-1,L-1-d,N+r);x++){let y=x+d,u=B[x][y],v=W[r][x][y];if(u&&v){s+=u*v;terms++}}let R=BigInt(r+1)*bin(m,l)*bin(r,k-l)*H[k];if(s*BigInt(k+1)!==R)throw Error(JSON.stringify({K,a0,b0,m,r,l,s:String(s),R:String(R)}));tests++}}
if(m<N){let C=mat();for(let x=0;x<L;x++)for(let y=Math.max(0,x-m-1);y<=Math.min(L-1,x+m+1);y+=2){} // no parity shortcut near boundary
for(let x=0;x<L;x++)for(let y=Math.max(0,x-m-1);y<=Math.min(L-1,x+m+1);y++){if((y-x-m-1)%2)continue;C[x][y]=(y>0?B[x][y-1]*edge(y-1):0n)+(y<L-1?B[x][y+1]*edge(y):0n)}B=C}}
return {K,a:a0,b:b0,tests,terms}}
let out=[];for(let [K,a,b] of [[45,1,0],[45,2,3],[45,3,2],[45,1,1],[45,5,1],[45,0,1]]){let r=check(K,a,b);out.push(r);notify(r)}store("DW1000weightedDP",out);console.log(JSON.stringify(out));
