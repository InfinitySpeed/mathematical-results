"use strict";
const A=(ok)=>{if(!ok)throw Error('failure')};
function exact(g){
 const m=g.length, M=1<<m, v=Array(M).fill(0),last=Array(M).fill(0),pc=Array(M).fill(0);
 for(let i=1;i<M;i++)pc[i]=pc[i>>1]+(i&1);
 const out=g.map(r=>r.reduce((s,x,i)=>s|x<<i,0));
 for(let S=1;S<M;S++){let q=-1;
  for(let i=0;i<m;i++)if(S>>i&1){const U=S^1<<i,w=v[U]+pc[U&~out[i]];if(w>q){q=w;last[S]=i;}}
  v[S]=q;
 }
 const o=[];for(let S=M-1;S;){const j=last[S];o.unshift(j);S^=1<<j;}return o;
}
function local(g){let a=g.map((_,i)=>i);
 let j=0;while(true){let done=false;for(let k=0;k<a.length&&!done;k++){let s=0;for(let l=k+1;l<a.length;l++){s+=1-2*g[a[k]][a[l]];if(s>0){const x=a.splice(k,1)[0];a.splice(l,0,x);done=true;break;}}
 if(done)break;s=0;for(let l=k-1;l>=0;l--){s+=2*g[a[k]][a[l]]-1;if(s>0){const x=a.splice(k,1)[0];a.splice(l,0,x);done=true;break;}}}
 if(!done)return a;if(++j>100000)throw Error('local descent');}}
const rng=(()=>{let a=382761001;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return a>>>0;};})();
function build(n,word=null){const g=Array.from({length:n},()=>Array(n).fill(0));let k=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const x=word===null?rng()&1:(word>>k)&1;k++;g[a][b]=x;g[b][a]=x^1;}return g;}
function need(s,t){return 2*Math.max(s+t+1,2*t)-1;}
function budget(s,t){
 let ans=Infinity,start=0,left=0;
 for(let p=0;p<s.length;p++){
  let l=Math.max(0,2*t[0]-1),r=Math.max(0,2*s.at(-1)-1);
  for(let i=0;i<s.length-1;i++){if(i<p)l+=need(t[i+1],s[i]);else r+=need(s[i],t[i+1]);}
  if(l+r+1<ans){ans=l+r+1;start=p;left=l;}
 }
 return [ans,start,left];}
function extend(g,a,at,q,w,sign){
 const n=need(q,w), right=sign>0 ? (x,y)=>g[a[x]][a[y]] : (x,y)=>g[a[y]][a[x]];
 const ix=Array.from({length:n},(_,k)=>at+sign*(k+1));
 A(ix.every(z=>0<=z&&z<a.length));
 const opts=ix.filter(j=>right(at,j));A(opts.length>=q+w+1);
 const dest=opts.pop(), up=ix.slice(0,ix.indexOf(dest)).filter(j=>right(j,dest)).slice(0,w);A(up.length===w);
 const down=opts.filter(j=>!up.includes(j)).slice(0,q);A(down.length===q);
 A(down.every(j=>right(at,j))&&up.every(j=>right(j,dest)));
 return [dest,down,up];
}
function sample(g,a,s,t){
 const [b,p,left]=budget(s,t);if(b>a.length)return false;
 const seen=new Set(), take=j=>{A(!seen.has(j));seen.add(j);};
 const center=Array(s.length).fill(-1),inl=s.map(()=>[]),out=s.map(()=>[]);center[p]=left;take(left);
 let j=left,i=p;
 while(i<s.length-1){const [w,o,l]=extend(g,a,j,s[i],t[i+1],1);out[i]=o;inl[i+1]=l;i++;center[i]=w;take(w);for(const q of [...o,...l])take(q);j=w;}
 const last=Array.from({length:Math.max(0,2*s.at(-1)-1)},(_,i)=>j+i+1).filter(w=>g[a[j]][a[w]]).slice(0,s.at(-1));out[s.length-1]=last;last.forEach(take);A(last.length===s.at(-1));
 j=left;i=p;
 while(i>0){const [w,o,l]=extend(g,a,j,t[i],s[i-1],-1);inl[i]=o;out[i-1]=l;i--;center[i]=w;take(w);for(const q of [...o,...l])take(q);j=w;}
 const first=Array.from({length:Math.max(0,2*t[0]-1)},(_,i)=>j-i-1).filter(w=>g[a[w]][a[j]]).slice(0,t[0]);inl[0]=first;first.forEach(take);A(first.length===t[0]);
 for(let i=0;i<s.length;i++){
  if(i)A(g[a[center[i-1]]][a[center[i]]]);
  A(out[i].length===s[i]&&inl[i].length===t[i]);
  for(const w of out[i])A(g[a[center[i]]][a[w]]);
  for(const w of inl[i])A(g[a[w]][a[center[i]]]);
 }
 return true;
}
let exactCount=0,localCount=0,run=0,mixed=0,pivot=0;
for(let n=2;n<=6;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){
 const g=build(n,m),a=exact(g);exactCount++;
 for(let i=0;i<n-1;i++)for(let s=0;s<=3;s++)for(let t=0;t<=3;t++)
   if(i+need(s,t)<n){extend(g,a,i,s,t,1);localCount++;}
}
for(let j=0;j<800;j++){
 const m=24+rng()%37,g=build(m),a=local(g);
 for(let h=0;h<10;h++){
  let n=2+rng()%7,s=Array.from({length:n},()=>rng()%4),t=Array.from({length:n},()=>rng()%4);
  if(h%2===0)t.fill(0);
  if(sample(g,a,s,t)){run++;if(h%2)mixed++;let q=budget(s,t)[1];if(q>0&&q<n-1)pivot++;}
 }
}
console.log(JSON.stringify({exactTournaments:exactCount,exactLocalExtensions:localCount,seededFullEmbeddings:run,seededMixedEmbeddings:mixed,seededInteriorPivots:pivot}));