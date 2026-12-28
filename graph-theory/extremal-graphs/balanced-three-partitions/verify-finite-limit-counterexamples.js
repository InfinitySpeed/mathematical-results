
function test(k,m,p){
 let c=x=>BigInt(x*(m-x))**BigInt(p),M=Math.floor(m/2),cache=new Map();c=x=>{if(!cache.has(x))cache.set(x,BigInt(x*(m-x))**BigInt(p));return cache.get(x)};
 let U=(h,s)=>{if(s<0||s>h*M)return null;let q=Math.floor(s/h),r=s%h;return BigInt(h-r)*c(q)+(r?BigInt(r)*c(q+1):0n)};
 const min=(a,b)=>a===null?b:b===null?a:a<b?a:b;
 let vals=[];for(let h=1;h<=k;h++){let l=k+1-h,lo=0,hi=m;while(lo<hi){let r=(lo+hi)>>1,a=U(h,r),b=U(l,m-r);let ge=a===null?true:b===null?false:a>=b;if(ge)hi=r;else lo=r+1;}let best=0n;for(let r of [lo-1,lo])if(r>=0&&r<=m){let z=min(U(h,r),U(l,m-r));if(z>best)best=z}vals.push(best)}
 let mx=vals.reduce((a,b)=>a>b?a:b),win=vals.map((v,i)=>v===mx?i+1:0).filter(Boolean);return {win,extreme:vals[0]===mx||vals.at(-1)===mx};
}
let tested=0,fail=[];for(let k=3;k<=40;k++)for(let p of [6,7,8,10,16,24,32,64,128,256])for(let m of Array.from({length:16},(_,i)=>200*(k+1)+i*11)){let z=test(k,m,p);tested++;if(!z.extreme&&fail.length<40)fail.push({k,m,p,win:z.win})}
console.log(JSON.stringify({tested,fail}));
