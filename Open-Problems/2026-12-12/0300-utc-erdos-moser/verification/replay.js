const tables = (()=>{
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};const lcm=(a,b)=>a/gcd(a,b)*b;const pow=(a,b,m)=>{let r=1%m;for(a%=m;b;b>>=1n,a=(a*a)%m)if(b&1n)r=(r*a)%m;return r};function brute(p,e,k){const q=p**e,D=q*p;let s=0,good=[];for(let m=0;m<D;m++){const v=pow(m,k,q);if(s===v)good.push(m);s=(s+v)%q;}return good;}function formula(p,e){let q=p**e,out=[0],inv=0;for(let i=1;i<q;i++)if(i*(p-1)%q===1){inv=i;break;}for(let r=1;r<p;r++)out.push(p*((q+(2-r)*inv%q)%q)+r);return out.sort((a,b)=>a-b);}
let cases=[];for(let p of [2,3,5,7,11,13,17,19,23])for(let e=1;p**(e+1)<=30000&&e<=7;e++){let q=p**e,phi=q/p*(p-1),k=BigInt(lcm(phi,2)),B=brute(p,e,k),F=formula(p,e);if(B.join()!==F.join())throw Error('mismatch');let control=brute(p,e,k+2n);cases.push({p,e,k:String(k),count:B.length,unstable:B.join()!==control.join(),localBranch:B.find(x=>x%p===1)});}
const groups=[[2,5],[3,3],[5,2],[7,2],[11,1],[13,1],[17,1],[19,1]],bgcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},blcm=(a,b)=>a/bgcd(a,b)*b;let A=0n,Q=1n,K=2n;for(let [p,e] of groups){let P=BigInt(p),m=P**BigInt(e+1),target=BigInt(formula(p,e).find(x=>x%p===1));while(A%m!==target)A+=Q;Q*=m;K=blcm(K,P**BigInt(e-1)*(P-1n));}const CRT=groups.map(([p,e])=>({p,e,residue:String(A%(BigInt(p)**BigInt(e+1)))}));return {cases,full:{A:String(A),Q:String(Q),K:String(K),CRT}};
})();
const scan = (()=>{
let lower=0n, D=10n**80n, p=3n;
for(let j=0;j<90;j++){lower+=2n*D/(BigInt(2*j+1)*p);p*=9n}
const A=154931367633011971n, Q=474183289924344000n, K=5040n;
let count=[0,0,0,0], first=null, second=null;
for(let j=0;j<200000;j++){
 const m=A+BigInt(j)*Q, x=(2n*m-3n)*lower, div=2n*K*D;
 const k=K*((x+div/2n)/div), lo=x-2n*D*k, hi=lo+91n*(2n*m-3n);
 if(lo < -div/2n || hi >= div/2n) throw new Error('ambiguous nearest multiple');
 const abs=x=>x<0n?-x:x;
 const l=lo<=0n&&hi>=0n?0n:abs(lo)<abs(hi)?abs(lo):abs(hi), h=abs(lo)>abs(hi)?abs(lo):abs(hi);
 for(let t=0;t<4;t++){let z=10n**BigInt(t);if(h*z<2n*D)count[t]++;else if(l*z<2n*D)throw new Error('ambiguous threshold')}
 const row={j,m,k,l,h};
 if(!first||l<first.l){second=first;first=row}
 else if(!second||l<second.l){second=row}
}
if(first.h>=second.l)throw new Error('ambiguous minimum');
if(first.h*1000000n>=2666n*2n*D || first.l*10000000n<=26657n*2n*D)throw new Error('best residual bounds');
return {count,best:first.j,m:String(first.m),k:String(first.k)};
})();
if(tables.cases.length!==35 || tables.cases.filter(x=>x.unstable).length!==31 || scan.count.join()!=='80,8,1,0' || scan.best!==173158) throw new Error('receipt mismatch');
console.log(JSON.stringify({tables,scan}));
