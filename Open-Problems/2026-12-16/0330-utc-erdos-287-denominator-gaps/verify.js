'use strict';
const text=x=>console.log(JSON.stringify(x));
{
const inv=(a,p)=>{for(let x=1;x<p;x++)if(a*x%p===1)return x;throw Error('not invertible')};
const cache=new Map;function masks(p,l,a){const key=[p,l,a].join();if(cache.has(key))return cache.get(key);const w=Array.from({length:a-l+1},(_,i)=>inv(l+i,p)),tab=new Uint32Array(1<<w.length),M=[];for(let s=0;s<tab.length;s++){if(s){const bit=s&-s;tab[s]=(tab[s^bit]+w[31-Math.clz32(bit)])%p}if(!tab[s])M.push(s)}cache.set(key,M);return M;}
function factors(n){let out=[];for(let p=2;p*p<=n;p+=(p===2?1:2))if(n%p===0){let q=1;while(n%p===0){n/=p;q*=p}out.push([p,q]);}if(n>1)out.push([n,n]);return out}
function force(n,m,M){for(let [p,q] of factors(n)){const a=Math.floor(M/q),l=Math.ceil(m/q);if(a>=p||a-l+1>12)continue;const bit=1<<(n/q-l);if(masks(p,l,a).every(s=>!(s&bit)))return [p,q];}return null;}
let witness=null,classes=0,local=0,forcedMasks=0,nontrivial=0,endpointCases=0;
for(let p of [5,7,11,13,17])for(let q=p;q<=15000;q*=p)for(let l=1;l<p;l++)for(let a=l+2;a<p&&a-l<12;a++){const ms=masks(p,l,a);if(ms.length<3)continue;
const u=ms.reduce((z,s)=>z|s,0);if(!u||ms.includes(u))continue;classes++;
for(let low of [1,Math.floor(q/3),Math.floor(q/2),q-1])for(let high of [1,Math.floor(q/3),Math.floor(q/2),q-1]){let m=l*q-low,M=a*q+high;if(m<2)continue;
if(force(m,m,M)||force(M,m,M)){endpointCases++;continue;}local++;let b=0,F=[];
for(let i=l;i<=a;i++)if(u&(1<<(i-l))){const n=i*q;for(let t of [n-1,n+1])if(t>m&&t<M){let f=force(t,m,M);if(f){b|=1<<(i-l);F.push([t,...f]);break;}}}
if(b)forcedMasks++;if(ms.every(s=>(s&b)!==b)){nontrivial++;if(!witness){witness={m,M,p,q,l,a,ms,u,b,F};}}}}
text({classes,local,forcedMasks,nontrivial,endpointCases,witness});
}
{
const inv=(a,p)=>{for(let x=1;x<p;x++)if(a*x%p===1)return x;throw Error('not invertible')};
const cache=new Map;function masks(p,l,a){const key=[p,l,a].join();if(cache.has(key))return cache.get(key);let d=1;for(let i=l;i<=a;i++){let x=d,y=i;while(y)[x,y]=[y,x%y];d=d/x*i}const M=[];for(let s=0;s<(1<<(a-l+1));s++){let z=0;for(let i=l;i<=a;i++)if(s&(1<<(i-l)))z+=d/i;if(z%p===0)M.push(s)}cache.set(key,M);return M;}
function factors(n){let out=[];for(let p=2;p*p<=n;p+=(p===2?1:2))if(n%p===0){let q=1;while(n%p===0){n/=p;q*=p}out.push([p,q]);}if(n>1)out.push([n,n]);return out}
function force(n,m,M){for(let [p,q] of factors(n)){const a=Math.floor(M/q),l=Math.ceil(m/q);if(a>=p||a-l+1>12)continue;const bit=1<<(n/q-l);if(masks(p,l,a).every(s=>!(s&bit)))return [p,q];}return null;}
let checkedNoAdj=0,both=null,witness=null,classes=0,local=0,forcedMasks=0,nontrivial=0,endpointCases=0;
for(let p of [5,7,11,13,17])for(let q=p;q<=15000;q*=p)for(let l=1;l<p;l++)for(let a=l+2;a<p&&a-l<12;a++){const ms=masks(p,l,a);if(ms.length<3)continue;
const u=ms.reduce((z,s)=>z|s,0);if(!u||ms.includes(u))continue;classes++;
for(let low of [1,Math.floor(q/3),Math.floor(q/2),q-1])for(let high of [1,Math.floor(q/3),Math.floor(q/2),q-1]){let m=l*q-low,M=a*q+high;if(m<2)continue;
if(force(m,m,M)||force(M,m,M)){endpointCases++;continue;}local++;let b=0,F=[];
for(let i=l;i<=a;i++)if(u&(1<<(i-l))){const n=i*q;for(let t of [n-1,n+1])if(t>m&&t<M){let f=force(t,m,M);if(f){b|=1<<(i-l);F.push([t,...f]);break;}}}
if(b)forcedMasks++;if(ms.every(s=>(s&b)!==b)){nontrivial++;if(!witness){witness={m,M,p,q,l,a,ms,u,b,F};} if(!both&&M-m<=250){checkedNoAdj++;let bad=false;for(let n=m+1;n+1<M;n++)if(force(n,m,M)&&force(n+1,m,M)){bad=true;break;} if(!bad)both={m,M,p,q,l,a,ms,u,b,F};}}}}
text({classes,local,forcedMasks,nontrivial,endpointCases,witness,both,checkedNoAdj});
}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i+=(i===2?1:2))if(n%i===0)return false;return true}
const successes=[];for(let e=1;e<=12;e++){const q=7**e;if(prime(2*q-1)&&(prime((3*q-1)/2)||prime((3*q+1)/2)))successes.push(e)}if(String(successes)!=='1,2')throw Error('scaled controls changed');text({successes});
