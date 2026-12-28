// Reproduce finite certificates with Node.js; no dependencies.
// Binary primitivity is taken from the cited Handbook table.
const assert=(x,m)=>{if(!x)throw Error(m)};
const binary=(()=>{function replay(rec){let {D,k,m,terms,c}=rec;let g=(1n<<BigInt(m))|1n;for(let t of terms)g|=1n<<BigInt(t);function reduce(a){while(a.toString(2).length>m){let j=a.toString(2).length-1-m;a^=g<<BigInt(j)}return a}function mul(a,b){let r=0n,i=0n;while(b){if(b&1n)r^=a<<i;b>>=1n;i++}return reduce(r)}function pow(a,e){let r=1n;while(e){if(e&1n)r=mul(r,a);a=mul(a,a);e>>=1n}return r}
let beta=pow(2n,BigInt(c)),v=1n,rows=[];for(let b=0;b<=D;b++){let r=v;for(let a=0;a<=D;a++){if(a+b>=k&&a+b<=k+D)rows.push(r);r=reduce(r<<1n)}v=mul(v,beta)}let rank=0;for(let i=0;i<m;i++){let p=rank;while(p<m&&!((rows[p]>>BigInt(i))&1n))p++;if(p===m)continue;[rows[p],rows[rank]]=[rows[rank],rows[p]];for(let j=rank+1;j<m;j++)if(rows[j]>>BigInt(i)&1n)rows[j]^=rows[rank];rank++;}return{D,k,m,c,rank}
}return replay})();
const nonbinary=(()=>{function replay(rec){
let {p,e,m,D,k,c,terms}=rec,n=e*m,mod=Array(n+1).fill(0);mod[n]=1;for(let [j,v]of terms)mod[j]=v;function reduce(a){let z=a.slice();for(let i=z.length-1;i>=n;i--){let b=z[i]%p;if(!b)continue;for(let j=0;j<=n;j++)z[i-n+j]=(z[i-n+j]+p-(b*mod[j])%p)%p}while(z.length<n)z.push(0);return z.slice(0,n)}
function mul(a,b){let t=Array(2*n-1).fill(0);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j])t[i+j]=(t[i+j]+a[i]*b[j])%p;return reduce(t)}
let x=Array(n).fill(0),one=Array(n).fill(0);x[1]=1;one[0]=1;function pow(a,e){let b=one.slice();while(e){if(e&1n)b=mul(b,a);a=mul(a,a);e>>=1n}return b}
let beta=e===1?one:pow(x,(BigInt(p)**BigInt(n)-1n)/(BigInt(p)**BigInt(e)-1n));
let rows=[];for(let a=0;a<=D;a++)for(let b=0;b<=D;b++)if(a+b>=k&&a+b<=k+D){let x0=pow(x,BigInt(a+c*b));for(let z=0;z<e;z++){rows.push(x0);x0=mul(x0,beta)}}
let rank=0;for(let i=0;i<n;i++){let j=rank;while(j<n&&!rows[j][i])j++;if(j===n)continue;[rows[rank],rows[j]]=[rows[j],rows[rank]];let v=rows[rank][i],inv=1;while(inv*v%p!==1)inv++;for(let t=i;t<n;t++)rows[rank][t]=rows[rank][t]*inv%p;for(let z=rank+1;z<n;z++){let a=rows[z][i];for(let t=i;t<n;t++)rows[z][t]=(rows[z][t]+p-a*rows[rank][t]%p)%p;}rank++;}return {D,k,q:p**e,m,c,rank,expected:n}
}return replay})();
const primitive=(()=>{function primitive(rec,fs){let p=rec.p,n=rec.m*rec.e,N=BigInt(p)**BigInt(n)-1n,mod=Array(n+1).fill(0);mod[n]=1;for(let[j,v]of rec.terms)mod[j]=v;function mul(a,b){let t=Array(2*n-1).fill(0);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j])t[i+j]=(t[i+j]+a[i]*b[j])%p;for(let i=2*n-2;i>=n;i--)if(t[i]){let v=t[i];for(let j=0;j<=n;j++)t[i-n+j]=(t[i-n+j]+p-v*mod[j]%p)%p;}return t.slice(0,n)}
let x=Array(n).fill(0),one=Array(n).fill(0);x[1]=1;one[0]=1;function pow(a,e){let b=one.slice();while(e){if(e&1n)b=mul(b,a);a=mul(a,a);e>>=1n}return b}function eq(a,b){return a.every((x,i)=>x===b[i])}
let product=1n;for(let [f,k]of fs){let F=BigInt(f);for(let j=2n;j*j<=F;j++)if(F%j===0n)throw Error('not prime');product*=F**BigInt(k)}if(product!==N)throw Error('factor error');if(!eq(pow(x,N),one))throw Error('order not dividing N');for(let [f]of fs)if(eq(pow(x,N/BigInt(f)),one))throw Error('not primitive');return{p,n,tests:fs.length+1,N:N.toString(),factors:fs}
}return primitive})();
const b=require("./binary-witnesses.json"),c=require("./nonbinary-witnesses.json"),fs=require("./factorizations.json");
assert(b.length===181&&c.length===12,"certificate count");
for(const r of b)assert(binary(r).rank===r.m,"binary rank");
for(const r of c){assert(nonbinary(r).rank===r.m*r.e,"nonbinary rank");let z=fs.find(f=>f.D===r.D&&f.k===r.k&&f.q===r.q);primitive(r,z.factors);}
console.log("181 binary and 12 nonbinary witnesses pass");
assert(binary({D:4,k:2,m:19,terms:[5,2,1],c:8}).rank===19,"binary R=2 alternative");
// Verify exact binary R=3..6 margins.
// Exact binary R3-6 margin check.
for(let [R,p,w,j] of [[3,75,5,0n],[4,123,8,0n],[5,27,19,1n<<28n],[6,255,15,0n]]){
 let m=3*R*(R+1)+1,d=3*R,N=(1n<<BigInt(m))-1n,h=2*R+1,T=(1n<<BigInt(m-h))-2n;
 if(BigInt(p)**BigInt(w+1)<=N)throw Error("factor bound");
 let E7=(1n<<BigInt(w))*(10n*BigInt(d*d)*(1n<<BigInt(Math.floor(m/2)))+7n*BigInt(2*d+1))+7n*BigInt(d*d);
 let margin=7n*BigInt(p-w)*T-BigInt(p)*(E7+7n*BigInt(d)*j);
 if(margin<=0n)throw Error("inequality");
 console.log({R,m,margin:margin.toString()});
}
console.log("PASS");
