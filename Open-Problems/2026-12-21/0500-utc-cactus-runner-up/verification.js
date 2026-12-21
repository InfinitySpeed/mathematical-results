function merge(g) {
let out=[{key:"()",n:1,d:0,bs:[]}], all=[[],out], blocks=[];
for(let n=2;n<=g;n++){
 let b=[]; for(const t of all[n-1])b.push({key:"E"+t.key,cs:[t],n:n-1,d:t.d,cy:false});
 if(n>=3) {
  function gen(left,cs){
   if(!left){if(cs.length<2)return;let a=cs.map(x=>x.key).join(""),z=cs.slice().reverse().map(x=>x.key).join("");if(a<=z)b.push({key:"C"+a,cs:cs.slice(),n:n-1,d:1+cs.reduce((s,x)=>s+x.d,0),cy:true});return;}
   for(let j=1;j<=left;j++)if(j<n-1)for(const t of all[j]){cs.push(t);gen(left-j,cs);cs.pop();}
  }gen(n-1,[]);
 }
 blocks.push(...b);out=[];
 function root(left,start,bs,d){if(!left){out.push({n,d,bs:bs.slice(),key:"("+bs.map(x=>x.key).join("")+")"});return;}for(let i=start;i<blocks.length;i++){let b=blocks[i];if(b.n>left)break;bs.push(b);root(left-b.n,i,bs,d+b.d);bs.pop();}}
 root(n-1,0,[],0);all.push(out);
}
return all;
}
function graph(t) {
const a=[];
function grow(t){let v=a.length;a.push(0);for(const b of t.bs){let u=v;for(const c of b.cs){const w=grow(c);a[u]|=1<<w;a[w]|=1<<u;u=w;}if(b.cy){a[u]|=1<<v;a[v]|=1<<u;}}return v;}grow(t);return a;
}
function count(a){let ans=0;for(let s=1;s<(1<<a.length);s++){let z=s&-s,t=z;while(t){let p=t&-t;t^=p;let r=a[31-Math.clz32(p)]&s&~z;t|=r;z|=r;}ans+=(z===s);}return ans;}
function dp(t){let h=1,N=0;for(const b of t.bs){let cs=b.cs.map(dp),H=0,S=0;for(let i=0;i<cs.length;i++){let p=1;for(let j=i;j<cs.length;j++){p*=cs[j][0];S+=p;}}if(!b.cy)H=1+cs[0][0];else{H=cs.reduce((p,x)=>p*x[0],1);for(let i=0;i<cs.length;i++)for(let j=i-1;j<cs.length;j++){let p=1;for(let k=0;k<cs.length;k++)if(k<i||k>j)p*=cs[k][0];if(j>=i)H+=p;}}
for(const x of cs)S+=x[1]-x[0];h*=H;N+=S;}return [h,N+h];}
function runner(n,d){let e=n-1-2*d,M=2**(n-1)+n-1+d;if(d===0)return n<4?null:M-(2**(n-3)-1);if(n===4)return 12;if(n===5&&d===1)return 19;if(e>=1)return M-2**(n-4)+2;if(d>=3)return M-6*(2**(n-5)-1);return null;}
function replay(limit){let t=merge(limit),counts=[],results=[];for(let n=1;n<=limit;n++){counts.push(t[n].length);let levels=new Map;for(const v of t[n]){let c=count(graph(v));if(c!==dp(v)[1])throw [n,v,c,dp(v)];if(!levels.has(v.d))levels.set(v.d,new Set);levels.get(v.d).add(c);}for(const [d,ls]of levels){let L=[...ls].sort((a,b)=>b-a);if((L[1]??null)!==runner(n,d))throw [n,d,L,runner(n,d)];results.push([n,d,L[0],L[1]??null]);}}return {counts,results};}function witness(n,d){
const a=Array(n).fill(0);let m=1;
function edge(i,j){a[i]|=1<<j;a[j]|=1<<i;}
function leaf(v){const x=m++;edge(v,x);return x;}
function cycle(v,k){let u=v;for(let i=1;i<k;i++)u=leaf(u);edge(u,v);}
if(d===0){let v=leaf(0);leaf(v);while(m<n)leaf(0);}
else if(n===4){cycle(0,3);leaf(0);}
else if(n===5&&d===1){cycle(0,3);leaf(0);leaf(1);}
else if(n===2*d+1){cycle(0,3);cycle(1,3);while(m<n)cycle(0,3);}
else{cycle(0,4);for(let i=1;i<d;i++)cycle(0,3);while(m<n)leaf(0);}
return a;
}
function iso(a,b){
const n=a.length,p=Array(n).fill(-1),pop=x=>{let i=0;while(x){x&=x-1;i++;}return i;}, da=a.map(pop),db=b.map(pop);
let ids=a.map((_,i)=>i).sort((i,j)=>da[j]-da[i]);
function rec(s,used){if(s===n)return true;let u=ids[s];
for(let v=0;v<n;v++)if(!(used>>v&1)&&da[u]===db[v]){
let ok=true;for(let i=0;i<s&&ok;i++){let w=ids[i];ok=(a[u]>>w&1)===(b[v]>>p[w]&1);}if(ok){p[u]=v;if(rec(s+1,used|(1<<v)))return true;}}
return false;}return rec(0,0);}
function equality(limit){const all=merge(limit);let checks=0;for(let n=1;n<=limit;n++)for(const t of all[n])if(runner(n,t.d)!==null&&dp(t)[1]===runner(n,t.d)){if(!iso(graph(t),witness(n,t.d)))throw [n,t];checks++;}return checks;}
function labeled(){let tested=0;for(let n=1;n<=6;n++){const ed=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)ed.push([u,v]);const ls=new Map();for(let x=0;x<(1<<ed.length);x++){
const a=Array(n).fill(0);let e=0;for(let i=0;i<ed.length;i++)if(x>>i&1){const[u,v]=ed[i];a[u]|=1<<v;a[v]|=1<<u;e++;}
let z=1;function flood(x){let out=x;for(let i=0;i<n;i++)if(x>>i&1)out|=a[i];return out;}for(let k=0;k<n;k++)z=flood(z);if(z!==(1<<n)-1)continue;
let cy=0;
function rec(s,u,used,len){for(let v=s;v<n;v++)if(a[u]>>v&1){if(v===s){if(len>=3)cy++;}else if(!(used>>v&1))rec(s,v,used|1<<v,len+1);}}
for(let s=0;s<n;s++)rec(s,s,1<<s,1);
let d=e-n+1;if(cy!==2*d)continue;tested++;
if(!ls.has(d))ls.set(d,new Set());let c=count(a);ls.get(d).add(c);if(runner(n,d)===c&&!iso(a,witness(n,d)))throw [n,a];}
for(const [d,ss] of ls){let s=[...ss].sort((a,b)=>b-a);if((s[1]??null)!==runner(n,d))throw [n,d,s];}}return tested;}
function productReplay(){
let all=0;
for(let k=2;k<=8;k++)for(let b=0;b<k;b++)for(let mask=0;mask<64;mask++){
const a=Array.from({length:k-1},(_,i)=>2+((mask*11+i*7+b*17)%19));if(a.length<2)continue;
let Z=a.reduce((p,x)=>p*x,1),v=Infinity;
for(let j=1;j<(1<<a.length)-1;j++){
let p=a.reduce((z,x,i)=>j>>i&1?z*x:z,1);v=Math.min(v,(p-1)*(Z/p-1));}
let m=Math.min(...a);if(v!==(m-1)*(Z/m-1))throw [a,v];all++;}
return all;}

console.log(JSON.stringify({profile:replay(10),witnesses:equality(10),labeled:labeled(),partition:productReplay()}));
