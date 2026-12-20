const build=(n,j)=>{if(n===1){const id=j++;return [{L:[id],id,tag:"v"},j]}const p=1+rand(n-1);let a,b;[a,j]=build(p,j);[b,j]=build(n-p,j);return [{tag:rand(2)?"+":"-",L:a.L.concat(b.L),a,b},j]};
let seed=20122026;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const ck=(b,s)=>{if(!b)throw Error(s)};
function test(root,k,rev,oracle){const n=root.L.length,adj=Array.from({length:n},()=>Array(n).fill(false));function graph(x){if(x.tag==="v")return;graph(x.a);graph(x.b);if(x.tag==="+")for(const a of x.a.L)for(const b of x.b.L)adj[a][b]=adj[b][a]=true}graph(root);let out=[0,0,0,0,0,0,0];
function query(K){out[0]++;if(K.length<k)return;const q=new Set(K);const hit=x=>x.L.some(y=>q.has(y));const main=x=>hit(x.a)?x.a:x.b;const buf=x=>hit(x.a)?x.b:x.a;const S=new Map();let start=root;while(start.tag==="-")start=main(start);S.set(start,start.L.length);
function report(x,z){if(S.has(x)){if(x.tag==="-"){z.parts.push(main(x).L.concat(buf(x).L.slice(0,S.get(x)-main(x).L.length)));z.union.push(x)}else if(x.tag==="+"){z.parts.push(x.a.L,x.b.L);z.fixed+=x.L.length}else{z.parts.push(x.L);z.fixed++}return true}if(x.tag==="v")return false;const a=report(x.a,z),b=report(x.b,z);if(a!==b&&x.tag==="+"){const h=a?x.b:x.a;z.parts.push(h.L);z.hang.push([x,h]);z.fixed+=h.L.length}return a||b}
for(let step=0;;step++){
ck(step<=2*n,"termination");const z={parts:[],hang:[],union:[],fixed:0};report(root,z);
const U=z.parts.flat(),s=U.length;ck(U.length===new Set(U).size&&K.every(y=>U.includes(y)),"coverage");ck([...S.values()].every(w=>w*k>=s)&&S.size<k,"invariant");
const moves=[];for(const [x,h] of z.hang)if(k*h.L.length>s)moves.push(()=>{S.set(h,h.L.length);out[1]++});
for(const [x,w] of S){if(x.tag==="+")for(const c of [x.a,x.b])if(k*c.L.length>s)moves.push(()=>{S.delete(x);S.set(c,c.L.length);out[2]++});
if(x.tag==="-"){let a=main(x);if(k*a.L.length>s)moves.push(()=>{S.delete(x);S.set(a,a.L.length);out[3]++});if(w>a.L.length&&k*(w-1)>=s-1)moves.push(()=>{S.set(x,w-1);out[4]++})}}
if(moves.length){moves[rev?(moves.length-1):0]();continue}const t=Math.ceil(s/k),u=z.union.length,B=z.fixed;
ck(z.parts.every(p=>k*(p.length-1)<=s-1),"block cap");
for(let i=0;i<z.parts.length;i++)for(let j=0;j<i;j++)for(const a of z.parts[i])for(const b of z.parts[j])ck(adj[a][b],"part adjacency");
let bad=0;for(let i=0;i<s;i++)for(let j=0;j<i;j++)bad+=!adj[U[i]][U[j]];ck(k*bad*2<=s*(s-1),"literal density");ck(z.union.every(x=>S.get(x)===t)&&s===B+u*t,"one digit");let t2=t;if(S.size===k-1)out[5]++;{const lo=Math.ceil(B/(k-u)),hi=Math.floor((B+k-1)/(k-u));ck(lo<=t&&t<=hi&&hi-lo<k,"constant digit count")}
const C=z.parts.filter(p=>!z.union.some(x=>x.L.includes(p[0]))).concat(z.union.map(x=>main(x).L.concat(buf(x).L.slice(0,t2-main(x).L.length)))).flat();ck(K.every(y=>C.includes(y)),"canonical coverage");bad=0;for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)bad+=!adj[C[i]][C[j]];ck(2*k*bad<=C.length*(C.length-1),"canonical density");out[6]++;break}}
if(oracle){for(let m=1;m<(1<<n);m++){const K=root.L.filter(i=>m>>i&1);if(K.every((a,i)=>K.slice(0,i).every(b=>adj[a][b]))&&root.L.every(a=>K.includes(a)||K.some(b=>!adj[a][b])))query(K)}}else for(let i=0;i<12;i++){let K=[];function Q(x){if(x.tag==="v"){K.push(x.id);return}if(x.tag==="+"){Q(x.a);Q(x.b)}else Q(rand(2)?x.a:x.b)}Q(root);query(K)}return out}
function run(){let tot=[0,0,0,0,0,0,0], small=0,big=0;for(let n=2;n<=44;n++)for(let i=0;i<30;i++){const [T]=build(n,0);const orig=n<=11;if(orig)small++;else big++;for(let k=2;k<=Math.min(8,n);k++)for(let rev=0;rev<2;rev++)test(T,k,rev,orig).forEach((a,i)=>tot[i]+=a)}return {small,big,tot}}

function boxes(){let cnt=0,exact=0;for(let p=1;p<=6;p++)for(let m=1;m<=6;m++)for(let d=2;d<=8;d++)for(let e=1;e<d;e++){let mx=0,method2=0;function loop(arr){if(arr.length<p){for(let j=1;j<=m;j++)loop(arr.concat(j));return}let s=arr.reduce((a,b)=>a+b),q=arr.reduce((a,b)=>a+b*(b-1),0),prod=arr.reduce((a,b)=>a*b);if(d*q<=e*s*(s-1))mx=Math.max(mx,prod);if(e*p<d&&s>Math.floor(p*(d-e)/(d-e*p))&&d*q<=e*s*(s-1))throw Error("Turán cap");cnt++}loop([]);for(let s=p;s<=p*m;s++){const u=Math.floor(s/p),r=s%p;const q=(p-r)*u*(u-1)+r*u*(u+1);if(d*q<=e*s*(s-1))method2=Math.max(method2,u**(p-r)*(u+1)**r)}ck(mx===method2,"balanced box maximum");if(m>1&&e*p>=d)ck(mx===m**p,"whole graph");exact++}return{cnt,exact}}
console.log(JSON.stringify({cotree:run(),boxes:boxes()}));
