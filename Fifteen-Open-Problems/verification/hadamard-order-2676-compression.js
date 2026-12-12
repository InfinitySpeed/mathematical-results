'use strict';
function run() {
const sums=(m,odd)=>{let a=[];function go(k,lo,left,x){if(!k){if(!left)a.push(x);return}for(let t=lo;t*t*k<=left;t+=odd?2:1){if(k===1&&t*t!==left)continue;go(k-1,t,left-t*t,[...x,t])}}go(4,odd?1:0,m,[]);return a};const ss=sums(2676,true),bb=sums(669,false);
const perms=x=>{let s=new Map();function f(p,l){if(!l.length){s.set(p.join(','),p);return}for(let i=0;i<l.length;i++)f([...p,l[i]],l.filter((_,k)=>k!==i))}f([],x);return [...s.values()]};
const mod=(a,m)=>((a%m)+m)%m;const P=new Set();let viableS=0,signAndPair=0,parityPassed=0; const sets=[];for(const x of bb)sets.push(...perms(x));
for(const s0 of ss){let yes=false;for(let m=0;m<16;m++){const s=s0.map((v,i)=>(m>>i&1)?-v:v);
 for(const b0 of sets)for(let k=0;k<16;k++){
   const b=b0.map((v,i)=>(k>>i&1)?-v:v);const rows=[];
   for(let i=0;i<4;i++){const u=(s[i]+4*b[i])/3,v=(s[i]-2*b[i])/3;if(!Number.isInteger(u)||!Number.isInteger(v)||mod(u,4)!==3||mod(v,2)!==1||Math.abs(u)>223||Math.abs(v)>223)break;rows.push([u,v]);}
   if(rows.length!==4)continue;signAndPair++;
   if(mod(rows.reduce((a,x)=>a+x[0],0),8)!==0||mod(rows.reduce((a,x)=>a+x[1],0),4)!==2)continue;
   parityPassed++;P.add(JSON.stringify(rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1])));yes=true;
 }
}if(yes)viableS++;}
for(const x of P){const L=JSON.parse(x); if(L.reduce((a,[u,v])=>a+u*u+2*v*v,0)!==2676||L.reduce((a,[u,v])=>a+2*u*v+v*v,0)!==0)throw Error('direct check')}
return {sumTypes:ss.length,differenceTypes:bb.length,viableSumTypes:viableS,signAndPair,parityPassed,canonical:P.size,profiles:[...P].sort()};
}
const P=run();const classes={};for(const p of P.profiles){const m={};for(const r of JSON.parse(p))m[r]=(m[r]??0)+1;const k=Object.values(m).sort().join('');classes[k]=(classes[k]??0)+1;}console.log(JSON.stringify({classes,...P},null,2));
