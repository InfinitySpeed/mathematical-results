'use strict';
// Node 18+. Exact integers: trace-polynomial enumeration, Schur filter and exterior powers.
// This is an independently reproducible low-degree check, not a new global Lehmer bound.
function run() {

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a;};
const abs=a=>a<0n?-a:a;
const pow=(x,n)=>x**BigInt(n);
function unit(q){while(q.length>1){let n=q.length-1, a=q[0],z=q[n];if(abs(a)>=abs(z))return false;
 const b=[];let d=0n;for(let i=1;i<=n;i++){const y=z*q[i]-a*q[n-i];b.push(y);d=gcd(d,y);}
 if(d>1n)for(let i=0;i<b.length;i++)b[i]/=d;q=b;
 }return true;}
function radius(p,a,b){const n=p.length-1;return unit(p.map((x,j)=>x*pow(a,j)*pow(b,n-j)));}
function choose(n,k){let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return Math.round(r);}
function expf(g){const m=g.length-1,p=Array(2*m+1).fill(0n);for(let k=0;k<=m;k++)for(let j=0;j<=k;j++)p[m+2*j-k]+=BigInt(g[k]*choose(k,j));return p;}
function rootsPowers(f,len){const n=f.length-1,p=[BigInt(n)];for(let j=1;j<=len;j++){let v=0n;for(let k=1;k<=Math.min(n,j-1);k++)v+=f[n-k]*p[j-k];if(j<=n)v+=BigInt(j)*f[n-j];p.push(-v);}return p;}
function wedgePoly(f,k){const n=f.length-1,d=choose(n,k),p=rootsPowers(f,d*k),t=[0n];for(let r=1;r<=d;r++){const e=[1n];for(let j=1;j<=k;j++){let z=0n;for(let l=1;l<=j;l++)z+=(l%2?1n:-1n)*e[j-l]*p[r*l];if(z%BigInt(j))throw Error('Newton division');e.push(z/BigInt(j));}t.push(e[k]);}
 const c=[1n];for(let j=1;j<=d;j++){let u=0n;for(let l=1;l<=j;l++)u+=c[j-l]*t[l];if(u%BigInt(j))throw Error('wedge division');c.push(-u/BigInt(j));}return c.reverse();}
function rem(a,b){const r=a.slice(),d=b.length-1;for(let i=r.length-1;i>=d;i--){const c=r[i];for(let j=0;j<=d;j++)r[i+j-d]-=c*b[j];}return r.slice(0,d);}
function hasDiv(a,b){return rem(a,b).every(x=>x===0n);}
function div(a,b){const r=a.slice(),d=b.length-1,q=Array(a.length-d).fill(0n);for(let i=r.length-1;i>=d;i--){const c=r[i];q[i-d]=c;for(let j=0;j<=d;j++)r[i+j-d]-=c*b[j];}return q;}
const cyclo=[];for(let n=1;n<=60;n++){let p=Array(n+1).fill(0n);p[0]=-1n;p[n]=1n;for(let d=1;d<n;d++)if(n%d===0)p=div(p,cyclo[d-1]);cyclo.push(p);}
function cyclotomicProduct(f){let a=f;const fs=[];for(let i=0;i<cyclo.length;i++){const b=cyclo[i];while(a.length>=b.length&&hasDiv(a,b)){fs.push(i+1);a=div(a,b);}}return {ok:a.length===1,fs};}
function scan(m){
 let tot=0,s2n=0,rf=0,ws=0,cy=0,errors=[];const rejectedW=Array(m+1).fill(0);const keep=[];
 const g=[1];
 function dfs(k){
   if(k===m+1){
    const t=g.slice().reverse(),f=expf(t);rf++;
    if(!radius(f,6n,5n))return;
    ws++;
    const c=cyclotomicProduct(f);
    if(c.ok){cy++;keep.push({t,fs:c.fs});return;}
    for(let j=2;j<=m;j++)if(!radius(wedgePoly(f,j),6n,5n)){rejectedW[j]++;return;}
    errors.push(t);return;
   }
   const max=Number(BigInt(choose(m,k))*pow(61n,k)/pow(30n,k));
   for(let a=-max;a<=max;a++){
     if(k===2){
       const s=g[1]*g[1]-2*a;
       // Bounded real parts (A=61/30) and imaginary parts (B=11/30) of the t-roots.
       if(s*900>3721*m||(s*m-g[1]*g[1])*900 < -121*m*m){s2n++;continue;}
     }
     if(k===1||k===2)tot++;
     g.push(a);dfs(k+1);g.pop();
   }
 }
 dfs(1);return {m,tracePrefixes:tot,s2n,fullCandidates:rf,rootDiskPassed:ws,cyclotomic:cy,rejectedW,errors,keep};
}
return [1,2,3,4].map(scan);

}
const rows=run(); console.log(JSON.stringify(rows, null, 2)); if(rows.some(r=>r.errors.length))process.exitCode=1;
