function ok(x,msg){if(!x)throw Error(msg)}
function C(n,k){if(k<0||k>n)return 0n;let p=1n;for(let i=0;i<k;i++)p=p*BigInt(n-i)/BigInt(i+1);return p}
function mulS(A,l){let B=Array(A.length+l-1),s=0n;for(let i=0;i<B.length;i++){if(i<A.length)s+=A[i];if(i>=l&&i-l<A.length)s-=A[i-l];B[i]=s}return B}
function dyadic(y,bits=30){let e=Math.floor(Math.log2(y)),s=bits-e,p=BigInt(Math.round(y*2**s));return[p,BigInt(s)]}
function evalH(H,p,s,rev,bits=48n){let D=H.length-1,v=H[rev?0:D]<<bits;for(let j=1;j<=D;j++){let h=H[rev?j:D-j];v=(((-v)*p)>>s)+(h<<bits)}return rev&&D%2?-v:v}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function patterns(k,d){let out=[],idx=[];for(let i=0;i<k;i++)for(let s=i;s<k;s++)if(i===0?s===0:true)idx.push([i,s]);let ix=(i,s)=>idx.findIndex(p=>p[0]===i&&p[1]===s);
function rec(b,left){if(b.length===k-1){b=[...b,left];let dp=Array.from({length:k},()=>Array(k).fill(0n));dp[0][0]=1n;for(let c=1;c<k;c++)for(let i=k-1;i>=1;i--)for(let s=k-1;s>=c;s--)for(let a=1;a<=Math.min(b[c-1],i,Math.floor(s/c));a++)dp[i][s]+=dp[i-a][s-a*c]*C(b[c-1],a);let terms=idx.flatMap(([i,s],j)=>dp[i][s]!==0n?[[j,dp[i][s]]]:[]);out.push({b,terms});return}for(let a=0;a<=left;a++)rec([...b,a],left-a)}rec([],d);return{idx,out}}
function tree(k,d){let nodes=[];function rec(b,last,dp){let p=b.length,left=d-p,terms=[];for(let i=0;i<k;i++)for(let s=i;s<k;s++)if(dp[i][s]!==0n)for(let q=0;q<=left&&i+q<k;q++){let m=s+q*last;if(m>=k)continue;terms.push([i+q,m,q===0,dp[i][s]*C(left,q)])}let children=[];if(left)for(let c=last;c<=k;c++){let D=dp.map(x=>x.slice());if(c<k)for(let i=1;i<k;i++)for(let s=c;s<k;s++)D[i][s]+=dp[i-1][s-c];children.push(rec([...b,c],c,D))}let node={terms,children,b};nodes.push(node);return node}let dp=Array.from({length:k},()=>Array(k).fill(0n));dp[0][0]=1n;return{root:rec([],1,dp),nodes:nodes.length}}
function direct(c,k){let n=c.length,L=[];for(let m=0;m<n;m++){let dp=Array(k*m+1).fill(0n);dp[0]=1n;for(let v of c)dp=mulS(dp,m*v+1).slice(0,k*m+1);L.push(dp[k*m]||0n)}return L.map((x,j)=>L.slice(0,j+1).reduce((a,b,i)=>a+( (j-i)%2?-1n:1n)*C(n,j-i)*b,0n))}
function viaSections(c,k){let n=c.length,dp=Array.from({length:k},()=>Array(k).fill(0n));for(let mask=0;mask<2**n;mask++){let i=0,s=0;for(let j=0;j<n;j++)if(mask>>j&1){i++;s+=c[j]}if(s<k)dp[i][s]++}
let H=Array(n).fill(0n);for(let i=0;i<k;i++)for(let s=i;s<k;s++)if(dp[i][s]){let S=[1n];for(let j=0;j<n;j++)S=mulS(S,k-s);for(let j=0;j<n;j++)H[j]+=(i%2?-1n:1n)*dp[i][s]*(S[(k-s)*j-i]||0n)}return H}
function trim(A){while(A.length&&A.at(-1)===0n)A.pop();return A}
function abs(x){return x<0n?-x:x}
function primitive(A){let g=A.reduce((a,b)=>gcd(a,abs(b)),0n);return g?A.map(v=>v/g):A}
function remainder(A,B){let a=A.slice(),lead=B.at(-1),s=lead<0n?-1n:1n;while(a.length>=B.length){let d=a.length-B.length,v=a.at(-1)*s;a=a.map(x=>x*abs(lead));for(let j=0;j<B.length;j++)a[d+j]-=B[j]*v;trim(a);a=primitive(a)}return a}
function sign(x){return x<0n?-1:x>0n?1:0}
function varCount(array){let A=array.filter(v=>v!==0);return A.slice(1).filter((x,j)=>x!==A[j]).length}
function sturmNegative(H){let A=trim(H.slice()),d=A.length-1;if(d<=0)return d===0;let B=A.slice(1).map((x,i)=>x*BigInt(i+1)),S=[A,B];while(B.length>1){let R=remainder(A,B).map(x=>-x);if(!R.length)return false;S.push(R);[A,B]=[B,R]}let a=varCount(S.map(P=>sign(P.at(-1))*(-1)**(P.length-1))),b=varCount(S.map(P=>sign(P[0])));return a-b===d}
let seed=12345678;function rand(max){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%max}
let tests=0;for(let k of [7,8,9])for(let n=2;n<=13;n++)for(let t=0;t<25;t++){let c=Array.from({length:n},()=>1+rand(2*k));if(c.reduce((a,b)=>a+b,0)<=k)continue;let A=direct(c,k),B=viaSections(c,k);ok(A.every((v,i)=>v===B[i]),'direct disagreement');ok(sturmNegative(A),'Sturm negative roots failed');tests++}
console.log({tests,allAgreement:true,allSturmPassed:true})
