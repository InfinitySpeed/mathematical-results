function* perms(arr){if(!arr.length){yield [];return}for(let i=0;i<arr.length;i++){for(let x of perms(arr.slice(0,i).concat(arr.slice(i+1))))yield [arr[i],...x]}}
function normalize(a){return a.map(x=>1+a.filter(y=>y<x).length)}
function contains(a,p){const n=a.length,k=p.length;let b=[];function rec(s){if(b.length===k)return true;for(let i=s;i<=n-(k-b.length);i++){let ok=true;for(let j=0;j<b.length;j++)if((a[i]>b[j])!==(p[b.length]>p[j])){ok=false;break}if(ok){b.push(a[i]);if(rec(i+1))return true;b.pop()}}return false}return rec(0)}
function bonds(p){let asc=[],desc=[];for(let i=0;i<p.length-1;i++){if(p[i+1]===p[i]+1)asc.push(i);if(p[i+1]===p[i]-1)desc.push(i)}return [asc,desc]}
function canon(p){let r=p.slice().reverse(),c=p.map(x=>p.length+1-x),rc=c.slice().reverse();return [p,r,c,rc].map(x=>x.join("")).sort()[0]}
function unknown(p){return p[0]!==1&&p[0]!==p.length&&p.at(-1)!==1&&p.at(-1)!==p.length&&bonds(p).every(a=>a.length)}
let all=[...perms([1,2,3,4,5,6])];let candidates=all.filter(unknown);let representatives=[...new Set(candidates.map(canon))];
let ps=[...perms([1,2,3])];
function insert(a,j,g){let b=a.map(x=>x>=j?x+1:x);b.splice(g,0,j);return b}
function* merges(A,D){if(!A.length){yield D.map(x=>[x]);return}if(!D.length){yield A.map(x=>[x]);return}for(let t of merges(A.slice(1),D))yield [[A[0]],...t];for(let t of merges(A,D.slice(1)))yield [[D[0]],...t];for(let t of merges(A.slice(1),D.slice(1)))yield [[A[0],D[0]],...t]}
function edge(p,q,r,s,forbid){let A=[],D=[];for(let i=0;i<p.length;i++)if(i!==r)A.push("a"+i);for(let i=0;i<q.length;i++)if(i!==s)D.push("d"+i);
let oa=[...A,"a"+r].sort((x,y)=>p[+x[1]]-p[+y[1]]),od=[...D,"d"+s].sort((x,y)=>q[+x[1]]-q[+y[1]]);
for(let m of merges(A,D)){let idx={},n=m.length;for(let i=0;i<n;i++)for(let x of m[i])idx[x]=i;
let au=r===p.length-1?n:idx["a"+(r+1)],bl=s===0?0:idx["d"+(s-1)]+1,bu=s===q.length-1?n:idx["d"+(s+1)];if(bu<=au||bl>au+1)continue;idx["a"+r]=n;idx["d"+s]=n;let pre=Array(n+1).fill(0);for(let o of [oa,od])for(let i=1;i<o.length;i++)pre[idx[o[i]]]|=1<<idx[o[i-1]];let v=Array(n+1).fill(0),full=(1<<(n+1))-1;
function top(mask,k){if(mask===full)return !forbid.some(p=>contains(v.slice(0,n),p));for(let i=0;i<=n;i++)if(!(mask>>i&1)&&(pre[i]&mask)===pre[i]){v[i]=k;if(top(mask|1<<i,k+1))return true}return false}if(top(0,1))return true}return false}
function check(S){let types=S.flatMap((p,i)=>p.map((_,r)=>({p,i,r}))),reach=new Set(types.filter(v=>v.r===0).map(v=>v.i*3+v.r));let prev=-1;while(prev!==reach.size){prev=reach.size;for(let a of types)if(reach.has(a.i*3+a.r)&&a.r!==2)for(let b of types)if(!reach.has(b.i*3+b.r)&&edge(a.p,b.p,a.r,b.r,S))reach.add(b.i*3+b.r)}return !types.some(v=>v.r===2&&reach.has(v.i*3+v.r))}
let result=[];for(let mask=0;mask<64;mask++){let S=ps.filter((_,i)=>mask>>i&1);let w=null;outer:for(let n=1;n<=6;n++)for(let a of perms(Array.from({length:n},(_,i)=>i+1)))if(!S.some(p=>contains(a,p)))for(let j=1;j<=n+1;j++){if(Array.from({length:n+1},(_,g)=>g).every(g=>S.some(p=>contains(insert(a,j,g),p)))){w={a,j};break outer}}let graph=check(S);result.push({mask,S:S.map(p=>p.join("")),w,graph})}

console.log(JSON.stringify(result));