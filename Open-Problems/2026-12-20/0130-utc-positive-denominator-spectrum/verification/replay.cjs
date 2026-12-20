const Q=require('./witnesses.json');

const spectra={4:[1,2,3],5:[1,2,3,4,5],6:[1,2,3,4,5,6,7,8,9],7:[...Array.from({length:18},(_,i)=>i+1),20,24,32],8:[...Array.from({length:40},(_,i)=>i+1),42,44,45,48,56]};
function goN(n,variant=0){
 const W=spectra[n-1],T=spectra[n],L=1<<n,max=T.at(-1),v=Array(n).fill(0),sums=new Uint16Array(L),buckets=Array.from({length:max+1},()=>new Uint16Array(L)),count=new Uint16Array(max+1),wit={};
 const prime=variant?263:257, inv=new Int16Array(prime);
 inv[1]=1;for(let i=2;i<prime;i++)inv[i]=(prime-((prime/i|0)*inv[prime%i])%prime)%prime;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
 let vec=0,subsets=0,rank=0,primitive=0;
 function findBasis(B,L){let K=new Int16Array(n*n),piv=0,ids=[];for(let ii=0;ii<L;ii++){let a=B[ii],r=Array.from({length:n},(_,k)=>(a>>k)&1);for(let j=0;j<n;j++){let v=r[j];if(!v)continue;
 if(K[j*n+j]){for(let k=j;k<n;k++)r[k]=(r[k]+prime*prime-v*K[j*n+k])%prime;continue;}
 let f=inv[v];for(let k=j;k<n;k++)K[j*n+k]=f*r[k]%prime;
 ids.push(a);if(++piv===n)return ids;break;}}
 return null;}
 function leaf(){
 vec++;let g=v.reduce(gcd,0);if(g===1)primitive++;
 let active=T.filter(t=>!(t%g)&&!wit[t/g]);if(!active.length)return;
 count.fill(0);let use=Array(max+1).fill(false);for(let t of active)use[t]=true;
 if(!variant){for(let m=1;m<L;m++){let lo=m&-m,d=sums[m^lo]+v[31-Math.clz32(lo)];sums[m]=d;if(use[d])buckets[d][count[d]++]=m;}}
 else {const k=n>>1,h=1<<k,w=1<<(n-k),a=Array(h).fill(0),b=Array(w).fill(0);for(let i=0;i<k;i++)for(let j=0;j<1<<i;j++)a[j+(1<<i)]=a[j]+v[i];for(let i=0;i<n-k;i++)for(let j=0;j<1<<i;j++)b[j+(1<<i)]=b[j]+v[i+k];for(let i=0;i<h;i++)for(let j=0;j<w;j++){let t=a[i]+b[j];if(use[t])buckets[t][count[t]++]=i|(j<<k);}}
 subsets+=L-1;
 for(let t of active){if(wit[t/g]||count[t]<n)continue;rank++;let rows=findBasis(buckets[t],count[t]);if(rows)wit[t/g]={v:v.map(x=>x/g),rows};}
 }
 function rec(i,j){if(i===n){leaf();return;}for(let k=j;k<W.length;k++){v[i]=W[k];rec(i+1,k);}}
 rec(0,0);
 return {n,vec,subsets,rank,primitive,ds:Object.keys(wit).map(Number),wit};
}

function gRank(rows,g,P,inv){let A=Array(g).fill(null),d=0;
 for(const row of rows){let a=row.slice();for(let i=0;i<g;i++){if(!a[i])continue;if(!A[i]){let t=inv[a[i]];for(let j=i;j<g;j++)a[j]=a[j]*t%P;A[i]=a;d++;break;}let q=a[i];for(let j=i;j<g;j++)a[j]=(a[j]+P*P-q*A[i][j])%P;}if(d===g)return true;}return false;
}
function groupScan(n,D,seed){
 const present=new Set(seed),W=spectra[n-1],T=spectra[n],P=263,Inv=new Int16Array(P);
 Inv[1]=1;for(let i=2;i<P;i++)Inv[i]=(P-((P/i|0)*Inv[P%i])%P)%P;
 const v=Array(n).fill(0),f=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
 let vec=0,countProfiles=0,rank=0,test=0,newValues=[];
 function scan(){
  vec++;const d=v.reduce(f,0),active=T.filter(t=>!(t%d)&&D.includes(t/d)&&!present.has(t/d));if(!active.length)return;
  const w=[],m=[];for(const x of v){if(w.at(-1)===x)m[m.length-1]++;else{w.push(x);m.push(1);}}
  const dest=new Set(active),g=w.length,cs=Array(g).fill(0),B=Array.from({length:57},()=>null);
  const K=m.reduce((s,x,i)=>x>1?s|(1<<i):s,0);
  function r(j,s,b){
   if(s>active.at(-1))return;
   if(j===g){countProfiles++;if(dest.has(s)){if(!B[s])B[s]=[[],0];B[s][0].push(cs.slice());B[s][1]|=b;}return;}
   for(let p=0;p<=m[j];p++){cs[j]=p;r(j+1,s+p*w[j],b|(p>0&&p<m[j]?1<<j:0));}
  }r(0,0,0);
  for(const s of active){test++; const b=B[s];if(!b||b[1]!==K||b[0].length<g)continue;rank++;if(gRank(b[0],g,P,Inv)){present.add(s/d);newValues.push(s/d);}}
 }
 function vrec(i,j){if(i===n){scan();return;}for(let k=j;k<W.length;k++){v[i]=W[k];vrec(i+1,k);}}vrec(0,0);
 return{n,vec,countProfiles,rank,test,newValues,ds:[...present].sort((a,b)=>a-b)};
}
function determinant(A){let n=A.length,D=[1n];for(let m=1;m<(1<<n);m++){let r=0;for(let K=m;K;K&=K-1)r++;let c=0,s=0n;for(let k=0;k<n;k++)if(m>>k&1){if(A[r-1][k])s+=((r-1+c)%2?-1n:1n)*D[m^1<<k];c++;}D[m]=s;}return D.at(-1);}
function verify(Q){let h=0,l=1n;const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};for(const [d,{v,rows}] of Object.entries(Q.wit)){let q=BigInt(d);if(v.some(x=>x<=0)||gcd(q,v.map(BigInt).reduce(gcd))!==1n)throw Error('not primitive');let A=rows.map(x=>v.map((_,j)=>x>>j&1));if(!determinant(A))throw Error('singular');if(A.some(r=>r.reduce((s,x,j)=>s+x*v[j],0)!==+d))throw Error('literal');l=l*q/gcd(l,q);h++;}
return {h,l:String(l)};}
for(let n=6;n<=10;n++)console.log(n,verify(Q[n]));
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
const lcm=(xs)=>xs.map(BigInt).reduce((a,b)=>a*b/gcd(a,b),1n);
const range=n=>Array.from({length:n},(_,i)=>i+1);
const S_n9=range(98).concat([100,101,102,104,105,108,110,120]); // Table A.5 upper list after divisors; proof discusses noncyclic cases.
for(const [n,b] of [[6,spectra[6]],[7,range(18)],[8,spectra[8]],[9,S_n9]]) {
  if(lcm(b)!==BigInt(verify(Q[n]).l))throw Error("upper/positive period disagreement "+n);
}
if(process.argv.includes('--full'))for(let n=6;n<=8;n++){
 const a=goN(n),b=groupScan(n,range(56),[]);
 if(JSON.stringify(a.ds)!==JSON.stringify(b.ds)||JSON.stringify(a.ds)!==JSON.stringify(Object.keys(Q[n].wit).map(Number)))throw Error('spectra mismatch');
 console.log(n,a.vec,a.subsets,a.rank,b.countProfiles,b.rank,b.test);
}
