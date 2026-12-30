function ok(x,msg){if(!x)throw Error(msg)}
function C(n,k){if(k<0||k>n)return 0n;let p=1n;for(let i=0;i<k;i++)p=p*BigInt(n-i)/BigInt(i+1);return p}
function mulS(A,l){let B=Array(A.length+l-1),s=0n;for(let i=0;i<B.length;i++){if(i<A.length)s+=A[i];if(i>=l&&i-l<A.length)s-=A[i-l];B[i]=s}return B}
function dyadic(y,bits=30){let e=Math.floor(Math.log2(y)),s=bits-e,p=BigInt(Math.round(y*2**s));return[p,BigInt(s)]}
function evalH(H,p,s,rev,bits=48n){let D=H.length-1,v=H[rev?0:D]<<bits;for(let j=1;j<=D;j++){let h=H[rev?j:D-j];v=(((-v)*p)>>s)+(h<<bits)}return rev&&D%2?-v:v}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function hermite(H){let D=H.length-1;if(D<=1)return true;let P=[BigInt(D)];for(let i=1;i<=2*D-2;i++){let p=0n;for(let j=1;j<=Math.min(i-1,D);j++)p+=H[j]*P[i-j];if(i<=D)p+=BigInt(i)*H[i];P.push(-p)}let M=Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>P[i+j])),den=1n;for(let k=0;k<D;k++){let piv=M[k][k];if(piv<=0n)return false;for(let i=k+1;i<D;i++)for(let j=k+1;j<D;j++){let v=piv*M[i][j]-M[i][k]*M[k][j];ok(v%den===0n,'Bareiss');M[i][j]=v/den}den=piv}return true}
function smallProof(k,n,split=0){let D=n>=2*k?Math.floor(n*(k-1)/k):n>k||split===1?n-2:n-1,sections=Array.from({length:k+1},()=>[1n]);for(let a=1;a<=n;a++)for(let l=1;l<=k;l++)sections[l]=mulS(sections[l],l);
let idx=[];for(let i=0;i<k;i++)for(let s=i;s<k;s++)if(i===0?s===0:true)idx.push([i,s]);let Hs=idx.map(([i,s])=>Array.from({length:D+1},(_,j)=>sections[k-s][(k-s)*j-i]||0n));
let v=[],mins=[],lastP=0n,lastQ=1n;for(let j=1;j<D;j++){let th=j*Math.PI/n,r=Math.sin(th)/Math.sin(th+Math.PI/k),x=r**k,rev=x>1,[p,q]=dyadic(rev?1/x:x),pp=rev?1n<<q:p,qq=rev?p:1n<<q;ok(pp*lastQ>qq*lastP,'ordered');lastP=pp;lastQ=qq;let V=Array.from({length:k},()=>Array(k).fill(0n));for(let h=0;h<idx.length;h++){let [i,s]=idx[h];V[i][s]=BigInt((i+j)%2?-1:1)*evalH(Hs[h],p,q,rev,96n)-BigInt(D+1)}v.push(V);mins.push(V.map(row=>{let b=0n,res=Array(k);for(let s=k-1;s>=0;s--){b=b<row[s]?b:row[s];res[s]=b}return res}))}
let stats={n,visited:0,pruned:0,signLeaves:0,hermiteLeaves:0,invalid:0,failed:0,checks:0};let all=Array.from({length:D-1},(_,j)=>j),B=Array.from({length:k},()=>Array(k).fill(0n));B[0][0]=1n;
function walk(depth,last,total,dp,js){stats.visited++;let left=n-depth;if(total+left*k<2*k){stats.invalid++;return}let terms=[];for(let i=0;i<k;i++)for(let s=0;s<k;s++)if(dp[i][s])for(let q=0;q<k-i&&q<=left;q++){let m=s+q*last;if(m>=k)break;terms.push([i+q,m,q===0,dp[i][s]*C(left,q)])}
let failed=[];for(let j of js){let L=0n;for(let[i,s,exact,m] of terms)L+=m*(exact?v[j][i][s]:mins[j][i][s]);stats.checks++;if(L<=0n)failed.push(j)}
if(failed.length===0){stats.pruned++;if(!left)stats.signLeaves++;return}if(!left){let H=Array(D+1).fill(0n);for(let h=0;h<idx.length;h++){let[i,s]=idx[h],c=dp[i][s];if(!c)continue;for(let j=0;j<=D;j++)H[j]+=(i%2?-c:c)*Hs[h][j]}ok(H[0]===1n&&H[D]>0n&&H.every(x=>x>=0n),'coeff');stats.hermiteLeaves++;if(!hermite(H)){stats.failed++;throw Error('negative Hermite')}return}
for(let c=last;c<=k;c++){let T=dp.map(a=>a.slice());if(c<k)for(let i=1;i<k;i++)for(let s=c;s<k;s++)T[i][s]+=dp[i-1][s-c];walk(depth+1,c,total+c,T,failed)}}
if(n<=k&&split===1){B[1][1]=1n;walk(1,1,1,B,all)}else walk(0,n<=k?2:1,0,B,all);return stats}

const k=Number(process.argv[2]||9),NN=Number(process.argv[3]||100);let stats={orders:0,visited:0,checks:0,hermiteLeaves:0,failed:0};for(let n=2;n<NN;n++){for(let split of (n<=k?[1,2]:[0])){let s=smallProof(k,n,split);stats.orders++;for(let key of ["visited","checks","hermiteLeaves","failed"])stats[key]+=s[key];ok(!s.failed,'failed')} }console.log({complete:k,NN,stats});

