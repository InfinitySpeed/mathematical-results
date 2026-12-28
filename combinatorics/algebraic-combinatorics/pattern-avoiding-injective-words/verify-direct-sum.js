function* perms(arr){if(!arr.length){yield [];return}for(let i=0;i<arr.length;i++){for(let x of perms(arr.slice(0,i).concat(arr.slice(i+1))))yield [arr[i],...x]}}
function normalize(a){return a.map(x=>1+a.filter(y=>y<x).length)}
function contains(a,p){const n=a.length,k=p.length;let b=[];function rec(s){if(b.length===k)return true;for(let i=s;i<=n-(k-b.length);i++){let ok=true;for(let j=0;j<b.length;j++)if((a[i]>b[j])!==(p[b.length]>p[j])){ok=false;break}if(ok){b.push(a[i]);if(rec(i+1))return true;b.pop()}}return false}return rec(0)}
function bonds(p){let asc=[],desc=[];for(let i=0;i<p.length-1;i++){if(p[i+1]===p[i]+1)asc.push(i);if(p[i+1]===p[i]-1)desc.push(i)}return [asc,desc]}
function canon(p){let r=p.slice().reverse(),c=p.map(x=>p.length+1-x),rc=c.slice().reverse();return [p,r,c,rc].map(x=>x.join("")).sort()[0]}
function unknown(p){return p[0]!==1&&p[0]!==p.length&&p.at(-1)!==1&&p.at(-1)!==p.length&&bonds(p).every(a=>a.length)}

function sum(a,b){return a.concat(b.map(x=>x+a.length))}
let ps=[];for(let k=1;k<=3;k++)ps.push(...perms(Array.from({length:k},(_,i)=>i+1)));
let checks=0,avoiders=0,configs=0;for(let A of ps)for(let B of ps){let p=sum(A,B);configs++;for(let n=1;n<=7;n++)for(let pi of perms(Array.from({length:n},(_,i)=>i+1))){if(contains(pi,p))continue;avoiders++;for(let j=1;j<=n+1;j++){let lo=n+1,hi=0;for(let g=1;g<=n;g++){if(contains(pi.slice(0,g).filter(x=>x<j),A)){lo=g;break}}for(let g=n;g>=1;g--){if(contains(pi.slice(g-1).filter(x=>x>=j),B)){hi=g;break}}if(!(hi<lo))throw Error("bad gap");let q=pi.map(x=>x>=j?x+1:x);q.splice(hi,0,j);if(contains(q,p))throw Error(JSON.stringify({A,B,pi,j,lo,hi,q}));checks++}}}
console.log(JSON.stringify({configs,avoiders,checks}))
