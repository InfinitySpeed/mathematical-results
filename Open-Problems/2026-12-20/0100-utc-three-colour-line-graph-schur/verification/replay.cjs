const C=require("./certificates.json");
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
const key=a=>a.slice().sort((x,y)=>y-x).join(',');
const pas=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
const sig=[];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){let v=[i,j,3-i-j],swaps=0;for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)swaps+=v[a]<v[b];sig.push([v,swaps%2?-1n:1n]);}
function schur(p,m){return sig.reduce((s,[z,q])=>{let w=p.map((v,i)=>v+2-i-z[i]);return s+(w.some(v=>v<0)?0n:q*(m[key(w)]??0n));},0n);}
function gam(n,c,k,m){let t=[];for(let j=0;j<=k;j++){let v=m[key([n-c-j,j,c])]??0n;for(let i=0;i<j;i++)v-=t[i]*pas(n-c-2*i,j-i);t.push(v);}return t[k];}
function parts(n){const p=[];for(let a=n;a>=0;a--)for(let b=Math.min(a,n-a);b>=0;b--){let c=n-a-b;if(c<=b)p.push([a,b,c]);}return p;}
let count=0,coords=0;
for(let n=0;n<=17;n++){const P=parts(n),D=C[n],miss=P.filter(p=>!D.some(d=>key(d.p)===key(p)));assert(miss.length===(n===9||n===12||n===15?1:0)&&miss.every(p=>p.every(x=>x===n/3)),'certificate coverage');assert(new Set(D.map(x=>key(x.p))).size===D.length,'duplicate');
 for(const {p,terms} of D){let den=terms.reduce((s,[c,j,a,b])=>{assert(BigInt(a)>0n&&BigInt(b)>0n,'nonnegative rational');return s*BigInt(b);},1n);
  for(const z of P){const m={[key(z)]:1n};let v=terms.reduce((s,[c,j,a,b])=>s+BigInt(a)*(den/BigInt(b))*gam(n,c,j,m),0n);
   assert(v===den*schur(p,m),'coefficient identity '+p+' '+z);coords++;}
  count++;}
}
const q=[0,0,0,0,45,4,54,180,260,270,720,1080].map(BigInt),order9=[];
for(let c=0;c<=3;c++)for(let b=c;b<=(9-c)/2;b++)order9.push([9-b-c,b,c]);
const m=Object.fromEntries(order9.map((p,i)=>[key(p),q[i]]));
for(let c=0;c<=9;c++)for(let j=0;j<=(9-c)/2;j++)assert(gam(9,c,j,m)>=0n,'cone witness');
assert(schur([3,3,3],m)===-10n,'negative');
let graph=0,term=0,gammaTests=0,schurTests=0;const controls={};
for(let n=0;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let scans=0;
 for(let a=0;a<1<<E.length;a++){const V=Array(n).fill(0),F=E.filter(([i,j],k)=>a>>k&1&&(V[i]++,V[j]++,true));if(Math.max(0,...V)>3)continue;
  const p=n%2,L=(n-p)/2,D=3*L-F.length;if(D<0)continue;const c=[0,0,0],used=Array(n).fill(0),m={};
  function go(k){if(k===F.length){let z=key(c.map(x=>L-x));m[z]=(m[z]??0n)+1n;term++;return;}const [a,b]=F[k];for(let j=0;j<3;j++)if(!((used[a]|used[b])>>j&1)){used[a]^=1<<j;used[b]^=1<<j;c[j]++;go(k+1);c[j]--;used[a]^=1<<j;used[b]^=1<<j;}}
  go(0);for(const z in m){let ls=z.split(',');let d=new Set(ls).size,mult=d===1?1n:d===2?3n:6n;assert(m[z]%mult===0n,'symmetry');m[z]/=mult;}
  for(let i=0;i<=D;i++)for(let j=0;j<=(D-i)/2;j++){assert(gam(D,i,j,m)>=0n,'actual gamma');gammaTests++;}
  for(const p of parts(D)){assert(schur(p,m)>=0n,'small graph');schurTests++;}
  graph++;scans++;
 }controls[n]=scans;
}
return {count,coords,abstractCounterexample:String(schur([3,3,3],m)),graph,term,gammaTests,schurTests,controls};
})());
