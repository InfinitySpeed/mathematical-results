
// Exact large-p integer comparator and eventual extreme-shore candidate test.

'use strict';
function costs(m,p){return Array.from({length:m+1},(_,x)=>BigInt(x*(m-x))**BigInt(p))}
function plus(a,b){return a===null||b===null?null:a+b}
function min(a,b){return a===null?b:b===null?a:a<b?a:b}
function direct(k,m,c){let dp=[0n];for(let h=1;h<=k;h++){let q=Array(h*m+1).fill(null);for(let s=0;s<dp.length;s++)for(let x=0;x<=m;x++)q[s+x]=min(q[s+x],dp[s]+c[x]);dp=q;}return dp;}
function peak(M,c){if(M===0)return 0;let j=0;for(let x=1;x<M;x++)if(c[x+1]-c[x]>c[j+1]-c[j])j=x;for(let x=1;x<M;x++){let a=c[x]-c[x-1],b=c[x+1]-c[x];if((x<=j&&a>b)||(x>j&&a<b))throw Error('nonunimodal');}return j;}
function balanced(q,s,J,c){if(q===0)return s===0?0n:null;if(s<0||s>q*J)return null;let a=Math.floor(s/q),b=s%q;return BigInt(q-b)*c[a]+(b?BigInt(b)*c[a+1]:0n)}
function phi(h,s,m,c,J){const M=Math.floor(m/2);if(s<0||s>h*M)return null;if(M===0)return s===0?0n:null;let best=null;for(let z=0;z<=Math.min(h,Math.floor(s/M));z++){let u=h-z,v=s-z*M,base=BigInt(z)*c[M];if(u===0){if(v===0)best=min(best,base);continue;}for(let b=0;b<=Math.min(M-1,v);b++){let q=balanced(u-1,v-b,J,c);if(q!==null)best=min(best,base+q+c[b]);}}return best;}
function fast(k,m,c,J,a){let j=Math.floor(a/m),r=a%m;if(r===0)return 0n;return min(phi(k-j,r,m,c,J),phi(j+1,m-r,m,c,J));}
function bisect(k,m,c,J){let z=0n;let ties=[];for(let j=0;j<k;j++){let lo=0,hi=m;while(lo<hi){let r=Math.floor((lo+hi)/2);let x=phi(k-j,r,m,c,J),y=phi(j+1,m-r,m,c,J);const ge=x===null?true:y===null?false:x>=y;if(ge)hi=r;else lo=r+1;}for(let r of [...new Set([lo-1,lo])])if(r>=0&&r<=m){let v=fast(k,m,c,J,j*m+r);if(v>z){z=v;ties=[j*m+r];}else if(v===z)ties.push(j*m+r);}}return {z,ties};}

let rows=[],cases=0,compares=0,interior=0,candidateLoss=0;
for(let k=3;k<=12;k++)for(let p of [6,7,8,10,14,20])for(let m of [31,63,127,255,200*(k+1)]){let c=costs(m,p),M=Math.floor(m/2),J=peak(M,c);const eta=k**(1/p-1),r=(1-eta)/(1-eta/k),a0=Math.floor(r*m),a1=Math.ceil(r*m);
let near=min(null,null);near=fast(k,m,c,J,a0);let z=fast(k,m,c,J,a1);if(z>near)near=z;
let b=bisect(k,m,c,J);let best=b.z;if(near<best)candidateLoss++;let exactExtreme=b.ties.some(a=>a<m||a>(k-1)*m);if(!exactExtreme)interior++;
if(m>=200*(k+1)){// Compare minima against the exact uniform allocator formula (when feasible) at all residues.
 const ub=(h,s)=>{if(s<0||s>h*M)return null;let q=Math.floor(s/h),v=s%h;return BigInt(h-v)*c[q]+(v?BigInt(v)*c[q+1]:0n)};
 for(let j=0;j<k;j++)for(let t=1;t<m;t+=Math.max(1,Math.floor(m/7))){let actual=fast(k,m,c,J,j*m+t),candidate=min(ub(k-j,t),ub(j+1,m-t));if(actual!==candidate)throw Error('uniform mismatch '+[k,p,m,j,t]);compares++;}}
cases++;rows.push({k,p,m,near:near===best,extreme:exactExtreme});}
console.log(JSON.stringify({cases,uniformComparisons:compares,interiorCases:interior,candidateLoss,failExamples:rows.filter(x=>!x.near||!x.extreme).slice(0,20)}));
