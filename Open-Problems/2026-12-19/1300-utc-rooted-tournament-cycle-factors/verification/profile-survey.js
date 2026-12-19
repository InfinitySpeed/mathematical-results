const Q=[[0,1,3],[0,2,3],[0,2,4],[1,2,4],[1,3,4]],cut=[[0,1],[1,2],[2,3],[3,4],[4,0]];
function C(c){return Math.min(...cut.map(([a,b])=>c[a]+c[b]));}
function pack(c,r){let memo=new Map();function f(i){if(i===r.length)return true;const key=i+':'+c.join();if(memo.has(key))return memo.get(key);let ok=false;for(const t of Q){if((r[i]>=0&&!t.includes(r[i]))||!t.every(a=>c[a]))continue;t.forEach(a=>c[a]--);ok=f(i+1);t.forEach(a=>c[a]++);if(ok)break;}memo.set(key,ok);return ok;}return f(0);}
function rule(c,r){let h=c[4],j=Math.max(0,r.length-h),a=r.filter(x=>x===0).length,b=r.filter(x=>x===3).length;return j<=Math.min(c[0],c[3],c[0]+c[3]-a-b);}
function comps(s,n){if(n===1)return [[s]];let r=[];for(let i=0;i<=s;i++)for(const p of comps(s-i,n-1))r.push([i,...p]);return r;}

let surveys={oneLarge:0, aboveGateFailures:0, rootedPairTrials:0, distinctTypeFailures:0};
for(let k=2;k<=7;k++)for(let s=1;s<=k;s++)for(let a=1;a<=k+1;a++)for(let b=1;b<=k+1;b++)for(let c=1;c<=k+1;c++)for(let d=1;d<=k+1;d++){
 const cap=[2*k+1,a,b,c,d], gate=k+Math.floor(s/2);
 for(const counts of comps(s,5)){if(!counts.every((x,j)=>x<=cap[j]))continue;let r=counts.flatMap((x,j)=>Array(x).fill(j));while(r.length<k)r.push(-1);let ok=pack(cap,r);surveys.oneLarge++;if(!ok&&C(cap)>=gate)surveys.aboveGateFailures++;}
}
for(let i=0;i<4**5;i++){let c=Array.from({length:5},(_,j)=>Math.floor(i/4**j)%4);if(C(c)<3)continue;
 for(let a=0;a<5;a++)for(let b=a;b<5;b++){if(!c[a]||!c[b]||(a===b&&c[a]<2))continue;surveys.rootedPairTrials++;
 if(!Q.some((T,i)=>T.includes(a)&&Q.some((U,j)=>i!==j&&U.includes(b)&&c.every((v,p)=>v>=+T.includes(p)+ +U.includes(p)))))surveys.distinctTypeFailures++;}
}
if(surveys.oneLarge!==3501372 || surveys.aboveGateFailures!==0 || surveys.rootedPairTrials!==2530 || surveys.distinctTypeFailures!==90)throw Error('survey changed');
console.log(surveys);
