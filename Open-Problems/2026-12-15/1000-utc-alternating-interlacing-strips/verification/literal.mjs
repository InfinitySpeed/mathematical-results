
import fs from 'node:fs';
const rows=fs.readFileSync(new URL('counts.tsv',import.meta.url),'utf8').trim().split('\n').map(l=>l.trim().split(/\s+/));
function literal(n,h,w){
 const row=[];let N=0;for(let i=0;i<h;i++){row.push(Array.from({length:n-i},()=>N++));}
 if(N>30)throw Error('small literal control only');
 const tri=[];for(let l=1;l<h;l++)for(let j=0;j<row[l].length;j++)tri.push([row[l][j],row[l-1][j],row[l-1][j+1]]);
 const full=(1<<N)-1;let u=new Map([[0,1n]]);let visited=1;
 for(let rank=0;rank<N;rank++){
  const out=new Map();for(const [mask,c]of u){
   let bits=full^mask;
   while(bits){const b=bits&-bits;bits^=b;const y=mask|b;let ok=true;
    for(const [p,a,z]of tri){const x=(y>>p)&1,l=(y>>a)&1,r=(y>>z)&1;if(x!==l&&x!==r){ok=false;break;}}
    if(!ok)continue;
    for(let i=0;i<n-1;i++){const a=(y>>i)&1,b=(y>>(i+1))&1;if(w[i]==='U'?a<b:a>b){ok=false;break;}}
    if(ok)out.set(y,(out.get(y)??0n)+c);
   }
  }u=out;visited+=u.size;
 }
 return [u.get(full),visited];
}
let checked=0,st=0;
for(const [ns,hs,w,s,t]of rows){
 const n=+ns,h=+hs;if(!((n<=6&&h===5)||(n===6&&h===6)||(n===7&&h===5&&w==='DUDUDU')))continue;
 const [v,z]=literal(n,h,w);
 if(v!==BigInt(t)||z!==Number(s))throw Error('literal mismatch '+[n,h,w].join(' '));
 checked++;st+=z;
}
console.log('LITERAL',checked,st);
