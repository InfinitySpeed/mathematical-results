function verify(C){
const assert=(p,s)=>{if(!p)throw Error(s);};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const el=(a,b)=>le(a,b)&&le(b,a);
let masks=0,labels=0,rows=0,dualColumns=0,permTests=0;
for(let n=4;n<=7;n++){
const edges=[];const id=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=edges.length;edges.push([i,j]);}
const N=1<<edges.length,seen=new Uint8Array(N);
const S=(1<<n)-1;
const adj=m=>{const a=Array(n).fill(0);edges.forEach(([i,j],k)=>{if(m>>k&1){a[i]|=1<<j;a[j]|=1<<i;}});return a;};
const isconn=a=>{let reach=1;for(let k=0;k<n;k++){let s=reach;for(let i=0;i<n;i++)if(s>>i&1)reach|=a[i];}return reach===S;};
const pop=m=>{let c=0;for(let i=0;i<n;i++)c+=m>>i&1;return c;};
for(const rec of C[n]){
 const a=adj(rec.m),ed=edges.filter((_,k)=>rec.m>>k&1);let orbit=0;
 const valid=v=>v.every(r=>pop(r)>=Math.max(1,n-5)&&pop(r)<=3)&&isconn(v)&&isconn(v.map((r,i)=>S^r^(1<<i)));
 assert(valid(a),"invalid representative");let local=new Set();
 function visit(p,left){if(!left){let m=0;for(const [i,j] of ed)m|=1<<id[p[i]][p[j]];local.add(m);permTests++;return;}for(let i=0;i<n;i++)if(left>>i&1)visit([...p,i],left^(1<<i));}visit([],S);
 for(const m of local){assert(!seen[m],"overlapping orbits");seen[m]=1;orbit++;}assert(orbit===rec.orbit,"orbit cardinality");
 const orange=rec.kind==="orange";const col=n+2+(orange?0:1);const A=[],b=[];
 for(let i=0;i<n;i++){A.push(Array.from({length:col},(_,j)=>j<n?-(i===j||Boolean(a[i]>>j&1)?1:0):+(j===n)));b.push(Q(0));
 A.push(Array.from({length:col},(_,j)=>j<n?-(i===j||!(a[i]>>j&1)?1:0):+(j===n+1)));b.push(Q(0));}
 for(let k=0;k<3;k++){A.push(Array.from({length:col},(_,j)=>k===0?+(j<n):j===n+k-1?-1:(!orange&&j===n+2?1:0)));}
 b.push(Q(1),orange?Q(-1,2):Q(1,2),orange?Q(-3,5):Q(2,5));
 const obj=Array.from({length:col},(_,j)=>j<n?0:orange?(j===n?9:4):+(j===n+2));
 const y=rec.y.map(([p,q])=>{assert(p>=0&&q>0,"invalid multiplier");return Q(p,q);});
 assert(y.length===A.length,"row count");
 for(let j=0;j<col;j++){const v=y.reduce((s,z,i)=>add(s,mul(z,Q(A[i][j]))),Q(0));assert(le(Q(obj[j]),v),"dual column");dualColumns++;}
 const vb=y.reduce((s,z,i)=>add(s,mul(z,b[i])),Q(0));assert(el(vb,Q(...rec.v))&&le(vb,Q(orange?7:1)),"dual bound");
 assert(orange===(n===7&&rec.m===44280),"exception identity");rows++;}
 for(let m=0;m<N;m++){const a=adj(m),degrees=a.map(pop);
 const eligible=degrees.every(d=>d>=Math.max(1,n-5)&&d<=3)&&isconn(a)&&isconn(a.map((x,i)=>S^x^(1<<i)));
 assert(eligible===Boolean(seen[m]),"missing or surplus graph at "+n+":"+m);masks++;labels+=+eligible;}
}
const g=[112,76,42,22,9,5,3];let rationalWitnesses=0;
for(let p=1;p<=120;p++)for(let j=0;j<=p;j++){const A=p+j,B=p,D=5*A+3*B,w=[2*A,A,A,A,B,B,B];assert(w.reduce((s,z)=>s+z,0)===D,"weight");let α=D,β=D;for(let v=0;v<7;v++){let x=w[v];for(let z=0;z<7;z++)if(g[v]>>z&1)x+=w[z];α=Math.min(α,x);β=Math.min(β,D+w[v]-x);}assert(α===3*A+B&&β===2*A+3*B&&9*α+4*β===7*D,"frontier construction");rationalWitnesses++;}
return {masks,labels,rows,dualColumns,permTests,rationalWitnesses};}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verify(JSON.parse(require("fs").readFileSync(__dirname+"/certificates.json","utf8")))));
