import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('./frontiers.json',import.meta.url),'utf8'));

const literal=(p)=>{let c=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)for(let k=j+1;k<p.length;k++)for(let l=k+1;l<p.length;l++)if(p[k]<p[i]&&p[i]<p[l]&&p[l]<p[j])c++;return c};
function insertion(a){
 const m=a.length,w=m+2,b=new Int16Array(w*w);
 function add(i,j,x,y){b[i*w+x]++;b[(j+1)*w+x]--;b[i*w+y+1]--;b[(j+1)*w+y+1]++;}
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){
  const x=a[i],y=a[j],z=a[k];
  if(y<z&&z<x)add(0,i,y+1,z);
  if(y<x&&x<z)add(i+1,j,z+1,m);
  if(x<z&&z<y)add(j+1,k,0,x);
  if(z<x&&x<y)add(k+1,m,x+1,y);
 }
 for(let i=0;i<=m;i++)for(let x=0;x<=m;x++){const q=i*w+x;if(i)b[q]+=b[q-w];if(x)b[q]+=b[q-1];if(i&&x)b[q]-=b[q-w-1];}
 return b;
}
const insert=(a,i,x)=>{const z=a.map(v=>v+(v>=x));z.splice(i,0,x);return z};
const del=(a,i)=>a.filter((_,j)=>i!==j).map(v=>v-(v>a[i]));
const rot=p=>{const q=[];for(let i=0;i<p.length;i++)q[p[i]]=p.length-1-i;return q};
const key=p=>String.fromCharCode(...p);
function canon(p){let k=key(p);for(let z=0;z<3;z++){p=rot(p);const b=key(p);if(b<k)k=b;}return k}
const decode=k=>Array.from(k,x=>x.charCodeAt(0));

function compare(n, parents, expected, checkEvery=false){
 let best=0;
 for(const p of parents){const c=literal(p);const a=insertion(p);const w=n+2;
 for(let i=0;i<=n;i++)for(let v=0;v<=n;v++){const z=c+a[i*w+v];if((checkEvery||z>=expected)&&literal(insert(p,i,v))!==z)throw Error('literal mismatch');best=Math.max(best,z);}}
 if(best!==expected)throw Error(`nonmatching extension ${n}: ${best}`);
}
for(const [n,p] of Object.entries(data.opts)){
 if(p.some(z=>z.length!==+n||new Set(z).size!==+n||Math.min(...z)!==0||Math.max(...z)!==+n-1||literal(z)!==data.best[n]))throw Error('bad optimum witness');
}
for(const [n,[p,s]] of Object.entries(data.lower))if(p.length!==+n||new Set(p).size!==+n||Math.min(...p)!==0||Math.max(...p)!==+n-1||literal(p)!==s)throw Error('bad lower witness');
compare(20,data.opts[20],832,true);
compare(21,data.opts[21],1007);
let frontier=new Map();
for(const p of data.opts[20])for(let i=0;i<=20;i++)for(let x=0;x<=20;x++){const q=insert(p,i,x),k=canon(q);frontier.set(k,decode(k));}
if(frontier.size!==1574)throw Error('wrong intermediate frontier');
compare(21,[...frontier.values()],1006);
console.log('All witnesses and the one- and two-insertion obstructions replayed.');
