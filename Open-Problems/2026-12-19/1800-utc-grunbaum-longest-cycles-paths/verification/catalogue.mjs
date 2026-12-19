import fs from 'node:fs';
import {createHash} from 'node:crypto';
const cfg={
 'hypo10.g6':[1,10], 'hypo13.g6':[1,10], 'hypo15.g6':[1,12],
 'hypo16.g6':[4,11], 'hypo18.g6':[14,13], 'hypo19.g6':[34,10],
 'hypo20_g5.g6':[4,14], 'hypo21_g5.g6':[85,14], 'hypo22_g5.g6':[420,12],
 'hypo23_g5.g6':[85,15], 'hypo24_g5.g6':[2530,13], 'hypo25_g6.g6':[1,20],
 'k2-hypoham_g3_18v.g6':[3,13], 'k2-hypoham_g3_19v.g6':[28,10],
 'k2-hypoham_g4_20v.g6':[2,15], 'k2-hypoham_g5_21v.g6':[31,14],
 'k2-hypoham_g5_22v.g6':[332,12], 'k2-hypoham_g5_23v.g6':[19,16],
 'k2-hypoham_g5_24v.g6':[613,13], 'k2-hypoham_g6_25v.g6':[1,20]
};
for(const [p,[wanted,three]] of Object.entries(cfg)){
 const data=fs.readFileSync(p);let lines=data.toString('ascii').split(/\r?\n/).map(x=>x.replace(/^>>graph6<</,'')).filter(Boolean);
 let min3=Infinity,emin=Infinity,emax=0,gshort=0;
 for(const line of lines){let n=line.charCodeAt(0)-63,M=n*(n-1)/2;
  if((line.length-1)*6<M||n<3||n>25)throw Error('bad graph6 '+p);
  let bit='';for(let j=1;j<line.length;j++)bit+=(line.charCodeAt(j)-63).toString(2).padStart(6,'0');
  if(bit.slice(M).includes('1'))throw Error('bad padding '+p);
  const a=Array.from({length:n},()=>[]);let x=0,e=0;
  for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(bit[x++]==='1'){a[i].push(j);a[j].push(i);e++;}
  const d=a.map(x=>x.length);if(Math.min(...d)<3)throw Error('degree');
  min3=Math.min(min3,d.filter(x=>x===3).length);emin=Math.min(e,emin);emax=Math.max(e,emax);
  const g=Number(p.match(/_g(\d)/)?.[1]??3);
  for(let u=0;u<n;u++){
   const dist=Array(n).fill(-1),par=Array(n).fill(-1),q=[u];dist[u]=0;
   for(let j=0;j<q.length;j++){let v=q[j];for(let w of a[v])if(dist[w]<0){dist[w]=dist[v]+1;par[w]=v;q.push(w);}else if(par[v]!==w&&par[w]!==v&&dist[v]+dist[w]+1<g)gshort++;}
   if(q.length!==n)throw Error('disconnected card');
  }
 }
 if(lines.length!==wanted||min3!==three||gshort!==0)throw Error('mismatch '+p);
 const n=lines[0].charCodeAt(0)-63;
 if(p.startsWith('hypo')&&min3<=Math.floor((n+1-8)/2))throw Error('card degree gate not excluded');
 console.log(p, lines.length, min3, emin, emax, createHash('sha256').update(data).digest('hex'));
}
