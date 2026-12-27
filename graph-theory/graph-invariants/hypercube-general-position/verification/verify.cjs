function solve(n,d,target,lim){const N=1<<n,a=(1<<d)-1,pc=Array(N).fill(0);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
const ok=(x,y,z)=>((x^y)&(x^z))&&((y^x)&(y^z))&&((z^x)&(z^y));
const V=[];for(let x=1;x<N;x++)if(x!==a&&pc[x]>=d&&pc[x^a]>=d&&ok(0,a,x))V.push(x);
let E=Array.from({length:N},()=>new Uint8Array(N));for(let x of V)for(let y of V)E[x][y]=pc[x^y]>=d&&ok(0,x,y)&&ok(a,x,y)?1:0;
const A=[];let nodes=0,ans=null;function dfs(U){if(++nodes>lim)throw Error('limit');if(A.length+2===target){ans=[0,a,...A];return true}if(U.length+A.length+2<target)return false;
let groups=[],C=[],T=[];for(let u of U){let k=0;while(k<groups.length&&groups[k].some(v=>E[u][v]))k++;if(!groups[k])groups[k]=[];groups[k].push(u);}
for(let i=0;i<groups.length;i++)for(let u of groups[i]){C.push(u);T.push(i+1);}
while(C.length&&T.pop()+A.length+2>=target){let u=C.pop();let W=C.filter(v=>E[u][v]&&A.every(w=>ok(u,v,w)));A.push(u);if(dfs(W))return true;A.pop();}return false;}
let complete=true;try{dfs(V)}catch(e){if(e.message!=='limit')throw e;complete=false}
return {n,d,target,nodes,ans,complete};}
function replay(n,d,k,limit){let p=1<<n,b=(1<<d)-1,pc=(a)=>a.toString(2).replace(/0/g,'').length, ds=Array.from({length:p},(_,i)=>pc(i));
let D=(a,b)=>ds[a^b]; const good=(a,b,c)=>{let x=D(a,b),y=D(a,c),z=D(b,c);return x+y>z&&x+z>y&&y+z>x;};
let S=[0,b], masks=Array.from({length:p},(_,i)=>1n<<BigInt(i)), adj=Array(p).fill(0n);
let V=[];for(let i=1;i<p;i++)if(i!==b&&D(i,0)>=d&&D(i,b)>=d&&good(i,0,b))V.push(i);
for(let x of V)for(let y of V)if(D(x,y)>=d&&good(x,y,b)&&good(x,y,0))adj[x]|=masks[y];
let low=A=>A&-A, index=new Map(masks.map((x,i)=>[x,i])), nodes=0;
function seq(bits){let a=[];while(bits){let q=low(bits);bits^=q;a.push(index.get(q))}return a;}
function dfs(bits){if(++nodes>limit)throw 'limit';if(S.length===k)return S.slice();let rem=bits, groups=[];
while(rem){let eligible=rem,g=[];while(eligible){let q=eligible&-eligible,i=index.get(q);g.push(i);rem^=q;eligible&=~(adj[i]|q);}groups.push(g);}
for(let c=groups.length-1;c>=0&&S.length+c+1>=k;c--)for(let i of groups[c]){bits^=masks[i];let z=bits&adj[i];
for(let j of seq(z))if(S.some(l=>!good(i,j,l)))z^=masks[j];S.push(i);let w=dfs(z);if(w)return w;S.pop();}
return null;}
try{return {n,d,k,ans:dfs(V.reduce((b,i)=>b|masks[i],0n)),nodes,complete:true};}catch(e){if(e!=='limit')throw e;return {n,d,k,nodes,complete:false};}
}
const assert=require("node:assert/strict");
const witnesses=[
[0,3,234,230,210,141,97,177,62,93],
[0,7,254,217,181,171,115,225,109,57],
[0,15,252,226,209,169,150,101,90,51]];
const dd=(a,b)=>a.toString(2).padStart(8,"0").split("").filter((x,i)=>x!==b.toString(2).padStart(8,"0")[i]).length;
for(const [w,W] of witnesses.entries()){
 assert.equal(new Set(W).size,10); assert(W.every(z=>0<=z&&z<256)); let min=8;
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){ min=Math.min(min,dd(W[i],W[j]));
 for(let k=j+1;k<10;k++){const a=dd(W[i],W[j]),b=dd(W[i],W[k]),c=dd(W[j],W[k]);assert(a+b>c&&a+c>b&&b+c>a);}}
 assert.equal(min,w+2);
}
for(let d=1;d<=8;d++){
 let a=solve(8,d,11,4000000),b=replay(8,d,11,4000000);
 assert(a.complete&&b.complete&&!a.ans&&!b.ans); console.log(JSON.stringify({d,primary:a.nodes,independent:b.nodes}));
}
for(const [n,k] of [[3,4],[4,5],[5,6],[6,8],[7,9]]){
 assert(Array.from({length:n},(_,i)=>replay(n,i+1,k,500000)).some(r=>r.ans));
 assert(Array.from({length:n},(_,i)=>replay(n,i+1,k+1,500000)).every(r=>r.complete&&!r.ans));
}
console.log("gp(Q8)=10; all witness, upper bound and smaller-dimension controls passed.");
