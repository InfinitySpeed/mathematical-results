function pc(x){let z=0;while(x){z++;x&=x-1;}return z;}
function B(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);}
function choose(n,k){const a=[];function rec(j,r,s){if(!r){a.push(s);return;}for(let i=j;i<=n-r;i++)rec(i+1,r-1,s|1<<i);}rec(0,k,0);return a;}
function oracle(F,n,p,i){if(!F.length)return {tau:0,cs:[]};let tau=0;for(;tau<=i+1;tau++)if(choose(n,tau).some(U=>F.every(f=>f&U)))break;return {tau,cs:choose(n,p+i).filter(U=>F.every(f=>pc(f&U)>=p))};}
function exhaustive(n,k,p,i){let E=choose(n,k),N=1<<E.length,K=choose(n,p+i),masks=K.map(w=>E.reduce((z,f,j)=>z|(pc(w&f)<p?1<<j:0),0)),H=choose(n,i).map(w=>E.reduce((z,f,j)=>z|((w&f)?0:1<<j),0));let L=choose(n,i+1).map(w=>E.reduce((z,f,j)=>z|((w&f)?0:1<<j),0));let best=-1,good=0,next=-1,winners=0,ws=[];for(let f=1;f<N;f++){if(H.some(x=>(x&f)===0)||!L.some(x=>(x&f)===0))continue;good++;let C=masks.reduce((s,x)=>s+((x&f)===0),0);if(C>best){next=best;best=C;winners=0;ws=[];}if(C===best){winners++;ws.push(f);}else if(C>next)next=C;}
for(let f of ws){let es=E.filter((x,i)=>f>>i&1),r=oracle(es,n,p,i);if(r.tau!==i+1||r.cs.length!==best)throw Error('replay');}
return {n,k,p,i,N,good,best,next,winners};}


function dualAll(n,k,m,i,target,cap,distinct=true){
const E=choose(n,n-k),P=choose(n,i),C=choose(n,m);let K=Math.ceil(C.length/32);let ps=E.map(e=>P.reduce((s,p,j)=>s|((p&e)===p?1n<<BigInt(j):0n),0n));let lists=P.map(p=>E.map((x,j)=>[x,j]).filter(([x,j])=>(x&p)===p).map(x=>x[1]));let drop=E.map(e=>{let b=Array(K).fill(0);C.forEach((c,j)=>{if(pc(c&e)>i)b[j>>5]|=1<<(j%32)});return b});let B=Array(K).fill(-1);if(C.length%32)B[K-1]=(1<<(C.length%32))-1;
let cnt=0,term=0,overflow=false,S=[0],solution=null;
function fast(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function rec(q,b,sk){if(++cnt>cap){overflow=true;return true;}if(!q){solution=S.slice();return true;}let opt=null;for(let j=0;j<P.length;j++){if(!((q>>BigInt(j))&1n))continue;let hs=[];
for(let e of lists[j]){if((sk>>BigInt(e))&1n)continue;let w=b.map((x,i)=>x&~drop[e][i]);if(w.reduce((s,x)=>s+fast(x),0)>=target)hs.push([e,w]);}
if(!hs.length){term++;return false;}if(!opt||hs.length<opt.length)opt=hs;if(opt.length===1)break;}
for(let [e,w] of opt){S.push(e);if(rec(q&~ps[e],w,sk))return true;S.pop();if(distinct)sk|=1n<<BigInt(e);}return false;}
rec(((1n<<BigInt(P.length))-1n)&~ps[0],B.map((x,j)=>x&~drop[0][j]),0n);return {n,k,m,i,target,cnt,term,overflow,solution:solution&&solution.map(i=>E[i])};}

function dualLit2(n,k,m,i,target,cap) {
const E=choose(n,n-k),P=choose(n,i),M=choose(n,m);const B=P.map(p=>E.map((x,j)=>[x,j]).filter(([e])=>(p&e)===p));let nodes=0,stops=0,timeout=false,found=false;
const banned=Array(E.length).fill(false);
function rec(S,T) {if(++nodes>cap){timeout=true;return true;}if(!S.length){found=true;return true;}
let options=null;for(let j of S){let r=[];for(let [e,id] of B[j])if(!banned[id]){let c=T.filter(x=>pc(x&e)<=i);if(c.length>=target)r.push([e,id,c]);}if(!r.length){stops++;return false;}if(!options||r.length<options.length)options=r;if(options.length===1)break;}
let marked=[];for(let [e,id,c] of options){if(rec(S.filter(j=>(P[j]&e)!==P[j]),c))return true;marked.push(id);banned[id]=true;}for(let j of marked)banned[j]=false;return false;}
rec(Array.from({length:P.length},(_,j)=>j).filter(j=>(E[0]&P[j])!==P[j]),M.filter(x=>pc(x&E[0])<=i));return {n,k,m,i,target,nodes,stops,timeout,found};}

function weighted(k,p,i,a){let h=a.length-i,n=a.reduce((s,x)=>s+x,0),V=[],at=0;
for(let w of a){let m=0;for(let j=0;j<w;j++)m|=1<<at++;V.push(m);}
let F=[];for(let H of choose(a.length,h)){let f=0;for(let j=0;j<a.length;j++)if(H>>j&1)f|=V[j];while(pc(f)<k){if(n>=30)throw Error('ground cap');f|=1<<n++;}F.push(f);}
let c=oracle(F,n,p,i);const p0=a.reduce((t,v)=>{for(let j=t.length-1;j>=1;j--)t[j]+=t[j-1]*v;return t;},[1,...Array(p+i).fill(0)])[p+i];if(c.tau!==i+1||c.cs.length!==p0)throw Error('weighted reduction');return {k,p,i,a,n,count:c.cs.length};}


const assert=(x,m)=>{if(!x)throw new Error(m);};
let x=[];for(let [n,k,m,i,t] of [[7,4,4,2,16],[8,5,4,2,36],[8,4,4,2,17],[10,6,5,2,57]]) {
 const a=dualAll(n,k,m,i,t,1200000),b=dualLit2(n,k,m,i,t,1200000);
 assert(!a.overflow&&!a.solution&&!b.timeout&&!b.found,'exact upper certificate');x.push({a,b});}
const literalControls=[{"p":2,"s":1,"i":0,"first":3,"secondLane":1,"threshold":true},{"p":2,"s":1,"i":4,"first":7,"secondLane":5,"threshold":true},{"p":2,"s":1,"i":6,"first":9,"secondLane":7,"threshold":true},{"p":3,"s":1,"i":2,"first":6,"secondLane":3,"threshold":true},{"p":5,"s":1,"i":2,"first":8,"secondLane":3,"threshold":true},{"p":3,"s":2,"i":2,"first":21,"secondLane":15,"threshold":false},{"p":3,"s":2,"i":3,"first":28,"secondLane":22,"threshold":true},{"p":3,"s":2,"i":4,"first":36,"secondLane":30,"threshold":true},{"p":4,"s":2,"i":2,"first":28,"secondLane":18,"threshold":false},{"p":4,"s":2,"i":3,"first":36,"secondLane":26,"threshold":false},{"p":4,"s":3,"i":2,"first":84,"secondLane":64,"threshold":false},{"p":5,"s":2,"i":2,"first":36,"secondLane":21,"threshold":false}];
for(let {p,s,i,first,secondLane} of literalControls) {
 let k=p+s,n=k+i,F=choose(n,k),H=F.concat(((1<<(k-1))-1)|(1<<n));
 let a=oracle(F,n,p,i),b=oracle(H,n+1,p,i);
 assert(a.tau===i+1&&b.tau===i+1&&a.cs.length===first&&b.cs.length===secondLane,'near diagonal replay');}
for(let {k,p,i,a,count} of [{"k":4,"p":2,"i":2,"a":[2,1,1,1],"n":14,"count":2},{"k":4,"p":2,"i":2,"a":[2,2,1,1],"n":12,"count":4},{"k":5,"p":2,"i":2,"a":[3,2,1,1],"n":16,"count":6},{"k":5,"p":2,"i":2,"a":[2,2,2,2],"n":14,"count":16},{"k":7,"p":2,"i":2,"a":[4,3,3,3],"n":16,"count":108},{"k":4,"p":2,"i":3,"a":[2,1,1,1,1],"n":22,"count":2},{"k":5,"p":2,"i":1,"a":[3,2,1],"n":9,"count":6},{"k":4,"p":3,"i":1,"a":[2,1,1,1],"n":6,"count":2},{"k":5,"p":3,"i":2,"a":[2,2,1,1,1],"n":15,"count":4},{"k":6,"p":3,"i":2,"a":[3,2,1,1,1],"n":20,"count":6},{"k":5,"p":3,"i":3,"a":[2,2,1,1,1,1],"n":28,"count":4},{"k":6,"p":4,"i":1,"a":[2,2,1,1,1],"n":9,"count":4}])assert(weighted(k,p,i,a).count===count,'weighted replay');
let a=weighted(4,2,2,[2,2,2,2]),b=oracle(choose(8,6),8,3,2);
assert(a.n===8&&a.count===16&&b.tau===3&&b.cs.length===56,'boundary witnesses');
let u=oracle(choose(6,4),7,2,2),v=oracle(choose(7,5),8,2,2);
assert(u.tau===3&&u.cs.length===15&&v.tau===3&&v.cs.length===35,'small ground witnesses');
let f=[251,637,702,719,758,950,1401,1466,1483,1522,1852,1869,1908,1934,1990],z=oracle(f,11,2,2);assert(f.every(y=>pc(y)===7)&&z.tau===3&&z.cs.length===130,'130 witness');
const hs=[];for(let h=2;h<=7;h++){let q=Math.floor(7/h),r=7%h,count=0;
 for(let a=0;a<=4;a++)count+=B(r,a)*B(h+2-r,4-a)*(q+1)**a*q**(4-a);
 hs.push(count);}
assert(Math.max(...hs)===126,'baseline template');
for(let q of [{"n":5,"k":3,"p":2,"i":2,"N":1024,"good":1,"best":5,"next":-1,"winners":1},{"n":6,"k":3,"p":2,"i":2,"N":1048576,"good":477964,"best":5,"next":3,"winners":6},{"n":6,"k":3,"p":2,"i":3,"N":1048576,"good":1,"best":6,"next":-1,"winners":1},{"n":6,"k":4,"p":3,"i":2,"N":32768,"good":1,"best":6,"next":-1,"winners":1},{"n":7,"k":5,"p":3,"i":2,"N":2097152,"good":1,"best":21,"next":-1,"winners":1},{"n":7,"k":5,"p":4,"i":2,"N":2097152,"good":1,"best":7,"next":-1,"winners":1},{"n":7,"k":6,"p":4,"i":2,"N":128,"good":0,"best":-1,"next":-1,"winners":0},{"n":6,"k":4,"p":2,"i":2,"N":32768,"good":1,"best":15,"next":-1,"winners":1}]){let r=exhaustive(q.n,q.k,q.p,q.i);assert(JSON.stringify(r)===JSON.stringify(q),'exhaustive family replay');}
console.log(JSON.stringify({x,hs,near:literalControls.length,weighted:12,actual:z.cs.length}));