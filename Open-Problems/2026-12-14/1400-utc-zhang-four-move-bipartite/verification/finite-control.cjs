function scan(a,c,max=1500000){
 let q=(c+1-2*a)/(4*a),p=c===4*a+1?5*a+1:(Number.isInteger(q)&&q>=1&&q<(a-1)/2?4*a:2),l0=p===4*a?(8*q-1)*a+2*q-1:p===2?null:0;
 const G=new Uint8Array(max),M=Array.from({length:32},(_,m)=>Math.clz32((~m)&-(~m))^31);
 let same=0;
 for(let n=0;n<max;n++){
   let m=0;if(n>=a)m|=1<<G[n-a];if(n>=2*a+1)m|=1<<G[n-2*a-1];if(n>=3*a)m|=1<<G[n-3*a];if(n>=c)m|=1<<G[n-c];
   let x=G[n]=M[m];
   if(p===2){if(x===n%2){same++;if(same===c)return {n,l:n-c+1,p,ok:true};}else same=0;}
   else if(n>=p){if(x===G[n-p]){same++;if(same===c){let start=n-p-c+1;for(let d=1;d<p;d++)if(p%d===0){let s=0;while(s<p&&G[start+s]===G[start+(s+d)%p])s++;if(s===p)return {n,l:start,p:d,ok:false};}return {n,l:start,p,ok:start===l0};}}else same=0;}
 }
 return {n:max,ok:false};
}

const assert=require("node:assert/strict");const G=new Set();
for(let a=3;a<=41;a+=2)for(let c=3*a+2;c<=999;c+=2)G.add(a+","+c);
for(let a=43;a<=201;a+=2)for(let t of [3,4,5,6,8,10,12,16,24,32,48,64,96,128,192,256,384])for(let o of [-3,-1,1,3,-2,0,2]){let c=a*t+o;if(c>3*a&&c%2===1)G.add(a+","+c);}
let positions=0,max=[];
for(let s of G){const [a,c]=s.split(",").map(Number),x=scan(a,c);assert(x.ok,JSON.stringify({a,c,...x}));positions+=x.n+1;if(!max.length||x.n>max[0])max=[x.n,a,c,x];}
assert.equal(G.size,14450);assert.equal(positions,317105428);console.log(JSON.stringify({scopes:G.size,positions,max}));

