
import fs from 'node:fs';
const rows=(file)=>fs.readFileSync(new URL(file,import.meta.url),'utf8').trim().split('\n').map(l=>l.trim().split(/\s+/));
const check=(x,msg)=>{if(!x)throw Error(msg);};
const flip=s=>s.replace(/[UD]/g,x=>x==='U'?'D':'U');
const rev=s=>[...s].reverse().join('');
const orbit=s=>new Set([s,flip(s),rev(s),rev(flip(s))]);
const canon=s=>[...orbit(s)].sort()[0];
const alt=n=>Array.from({length:n-1},(_,i)=>i%2?'U':'D').join('');
const survivor=s=>s[0]!==s[1]&&s.at(-2)!==s.at(-1)&&!s.includes('UUU')&&!s.includes('DDD');
function words(n,pred){const S=new Set();for(let x=0;x<2**(n-1);x++){
 let s='';for(let j=0;j<n-1;j++)s+=x>>j&1?'U':'D';if(pred(s))S.add(canon(s));
}return S;}
function beta(s){let p=[1n];for(const u of s)p=Array.from({length:p.length+1},(_,j)=>(u==='U'?p.slice(0,j):p.slice(j)).reduce((a,b)=>a+b,0n));return p.reduce((a,b)=>a+b);}
const number={};let sum=0n;
for(const [n,h,s,z,v] of rows('counts.tsv')){
 check(Number(n)===s.length+1,'word length');const key=h+' '+n;number[key]??={};
 check(!number[key][s],'duplicate');number[key][s]=BigInt(v);sum+=BigInt(z);
}
let groups=0,repairs=0,allrepairs=0,totalDen=0,fails=[];
for(const [type,hh,nn] of rows('coverage.tsv')){
 groups++;const h=+hh,n=+nn,r=number[hh+' '+nn],a=alt(n),b=r[a],basewords=words(n,type==='all'?()=>true:survivor);
 check(Object.keys(r).length===basewords.size,'count mismatch '+hh+' '+nn);
 for(const s of basewords){
  check(Object.hasOwn(r,s)&&r[s]>0n,'omitted word '+s);
  if(s!==a)check(r[s]<b,'wrong maximum');
  for(let j=1;j<s.length;j++)if(s[j]===s[j-1]){
   const t=canon(s.slice(0,j)+flip(s.slice(j)));
   check(Object.hasOwn(r,t),'missing repaired word '+s);
   repairs++;allrepairs+=type==='all';
   if(r[t]<=r[s])fails.push([h,n,s,j,t,r[s].toString(),r[t].toString()]);
  }
 }
}
check(JSON.stringify(fails)===JSON.stringify([[6,9,"DDUDDUDD",4,"DDUDUDUU","19428509760589439372723296","19363564409496355100910912"],[6,11,"DUUDUUDUUD",5,"DUUDUDUDDU","526287459955582263007452368002267330688","469323839237467311072167634732865127168"],[7,10,"DUUDDUDDU",4,"DUUDUDUUD","261950101803635659625200474790866752","243534483031213686525844165621720960"]]),'unexpected repair result');
for(const h of [5,6,7]){
 const tab=number[h+' 10'],w='DUDDUDDUD',a=alt(10);
 check(tab[w]*beta(a)>tab[a]*beta(w),'normalized counterexample did not replay');
}
const signed={};for(const [n,h,s,z,j,v] of rows('signed.tsv')){signed[n]??={};signed[n][s]??=[];signed[n][s][j]=BigInt(v);}
let layers=0,total=0n;for(let n=3;n<=9;n++){
 const a=alt(n),S=words(n,()=>true),tab=signed[n];
 check(Object.keys(tab).length===S.size,'signed scope missing');
 const A=tab['D'.repeat(n-1)][2];
 for(const s of S){
  const v=tab[s];check(v[n]===A*beta(s),'closed signed check');
  if(n===9)total+=v[2]*BigInt(orbit(s).size);
  for(let j=2;j<n;j++){
   const k=v[j]-v[j+1],m=tab[a][j]-tab[a][j+1];
   check(k>=0n&&!(k&1n),'signed evenness');
   if(s!==a)check(k<m,'nonalternating layer extremum');
  }
 }
 layers+=n-2;
}
check(total===208281207764672005131064950713344n,'size-nine total');
console.log(JSON.stringify({groups,distinctRecords:Object.values(number).reduce((a,b)=>a+Object.keys(b).length,0),repairComparisons:repairs,allwordRepairComparisons:allrepairs,fails,layers,totalNine:total.toString(),thresholdStates:sum.toString()}));
