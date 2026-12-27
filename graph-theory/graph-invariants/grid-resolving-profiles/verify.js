const C=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v};
let memo=new Map;
function polyadd(a,b,sg=1n){let c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]??0n)+sg*(b[i]??0n);return c}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function scale(a,v){return a.map(x=>v*x)}
function polys(r,s){let key=r+','+s;if(memo.has(key))return memo.get(key);let A=Array(r*s+1).fill(0n);for(let i=0;i<=r;i++)for(let j=0;j<=s;j++){let v=C(r,i)*C(s,j)*((r+s-i-j)%2?-1n:1n);for(let k=0;k<=i*j;k++)A[k]+=v*C(i*j,k)}
let I=[...A];for(let i=1;i<r;i++)for(let j=1;j<s;j++)I=polyadd(I,mul(polys(i,j).I,polys(r-i,s-j).A),-1n);let B=polyadd(scale(I,2n),A,-1n);let o={A,I,B};memo.set(key,o);return o;}
function formula(a,b){let R=Array(a*b+1).fill(0n),M=[...R];let U=(n,k)=>C(n-2,k-2);
for(let r=2;r<=a;r++)for(let s=2;s<=b;s++){let P=polys(r,s).B, W=U(a,r)*C(b,s)+C(a,r)*U(b,s)-U(a,r)*U(b,s);R=polyadd(R,scale(P,W));M=polyadd(M,scale(P,U(a,r)*U(b,s)))}
for(let s=2;s<=b;s++)R[s]+=2n*U(b,s);for(let r=2;r<=a;r++)R[r]+=2n*U(a,r);return {R,M}}
function direct(a,b){let n=a*b,V=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)V.push([i,j]);let E=[];for(let [x,y] of V){if(x<a-1)E.push([[x,y],[x+1,y]]);if(y<b-1)E.push([[x,y],[x,y+1]])}
let D=[...V.map(v=>[v]),...E].map(e=>V.map(v=>Math.min(...e.map(u=>Math.abs(u[0]-v[0])+Math.abs(u[1]-v[1])))));let sets=[new Set,new Set,new Set];for(let i=0;i<D.length;i++)for(let j=0;j<i;j++){let m=0;for(let p=0;p<n;p++)if(D[i][p]===D[j][p])m|=1<<p;let kind=i<n?0:j>=n?1:2;sets[kind].add(m)}for(let t of sets.slice(0,2))for(let m of t)sets[2].add(m);
let res=[];let pc=new Uint8Array(1<<n);for(let k=1;k<pc.length;k++)pc[k]=pc[k>>1]+(k&1);
for(let S of sets){let A=Array(n+1).fill(0n);let bad=new Uint8Array(1<<n);for(let m of S)for(let t=m;;t=(t-1)&m){bad[t]=1;if(!t)break;}for(let t=0;t<bad.length;t++)if(!bad[t])A[pc[t]]++;res.push(A)}
return res;
}
function directLiteral(a,b){let V=[];for(let x=0;x<a;x++)for(let y=0;y<b;y++)V.push([x,y]);let E=[];for(let [x,y] of V){if(x+1<a)E.push([[x,y],[x+1,y]]);if(y+1<b)E.push([[x,y],[x,y+1]])}let n=V.length,R=[0,1,2].map(()=>Array(n+1).fill(0n));
for(let t=0;t<(1<<n);t++){let S=V.filter((p,i)=>(t>>i)&1),k=S.length;
for(let [i,targets] of [V.map(v=>[v]),E,[...V.map(v=>[v]),...E]].entries()){let codes=new Set;for(let u of targets){let code=S.map(s=>Math.min(...u.map(p=>Math.abs(p[0]-s[0])+Math.abs(p[1]-s[1])))).join(',');if(codes.has(code))break;codes.add(code)}
if(codes.size===targets.length)R[i][k]++}}
return R;}
function exp(R){let n=R.length-1,A=0,B=1n;let gcd=(x,y)=>{while(y){let t=x%y;x=y;y=t}return x};A=0n;for(let k=0;k<n;k++){let d=C(n-1,k),c=C(n,k)-R[k];A=A*d+B*c;B*=d;let g=gcd(A,B);A/=g;B/=g}return [String(A),String(B),Number(A)/Number(B)]}
let nn=0,dd=0,literal=0;
for(let a=2;a<=6;a++)for(let b=2;b<=6;b++)if(a*b<=22){let {R,M}=formula(a,b),D=direct(a,b);for(let i=0;i<=a*b;i++)if(R[i]!==D[0][i]||R[i]!==D[1][i]||M[i]!==D[2][i])throw Error('profile mismatch '+a+','+b+','+i);nn++;dd+=1<<a*b;if(a*b<=16){let L=directLiteral(a,b);for(let i=0;i<=a*b;i++)if(R[i]!==L[0][i]||R[i]!==L[1][i]||M[i]!==L[2][i])throw Error('literal mismatch');literal+=1<<a*b}}
console.log({nn,dd,literal});let out=[];for(let s=2;s<=12;s++){let {R,M}=formula(s,s);out.push({s,standard:exp(R),mixed:exp(M)})}console.log(out)

