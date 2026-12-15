
function tables(n,h,byrank=false){
 const dp=Array.from({length:n},(_,i)=>Math.min(h,n-i));const T=[];
 for(let i=0;i<n-1;i++){const a=dp[i],b=dp[i+1];let M=[[],[]];for(let s=0;s<2;s++)for(let v=0;v<1<<a;v++){
  const p=[];for(let u=0;u<1<<b;u++)if((s?(v&1)<=(u&1):(v&1)>=(u&1))&&!((~(v^u)&(v^(v>>1)))&((1<<(a-1))-1)))p.push(u);
  M[s].push(p);
 }T.push(M);}
 const N=dp.reduce((a,b)=>a+b),ret=new Map();
 const bit=x=>{let i=0;while(x){x&=x-1;i++;}return i;};
 function dfs(i,v,s){
  if(i===n-1){const ds=byrank?Array.from({length:N+1},(_,j)=>v.reduce((a,b)=>a+b[j],0n)):v.reduce((a,b)=>a+b,0n);ret.set(s,ds);return;}
  for(let g=0;g<2;g++){
   const k=1<<dp[i+1];const a=byrank?Array.from({length:k},()=>Array(N+1).fill(0n)):Array(k).fill(0n);
   for(let p=0;p<v.length;p++)for(const q of T[i][g][p]){
    if(byrank){const d=bit(q);for(let z=0;z+d<=N;z++)a[q][z+d]+=v[p][z];}
    else a[q]+=v[p];
   }
   dfs(i+1,a,s+(g?'D':'U'));
  }
 }
 const s=1<<dp[0];dfs(0,byrank?Array.from({length:s},(_,j)=>{const a=Array(N+1).fill(0n);a[bit(j)]=1n;return a;}):Array(s).fill(1n),"");
 return ret;
}
function analyze(n,h,f=false){
 const a=tables(n,h,f),alt=Array.from({length:n-1},(_,i)=>i%2?'D':'U').join("");
 const best=a.get(alt);let relative=0,ties=0,badRepair=0,firstBad=0,layerBad=0,layerTies=0,firstExample=null;
 for(const [w,s] of a){
  if(f){if(w!==alt&&!Array.from(alt,x=>x==='U'?'D':'U').every((c,j)=>c===w[j])){
   for(let z=0;z<s.length;z++){if(s[z]>best[z]){layerBad++;firstExample??=[w,z,String(s[z]),String(best[z])];}else if(s[z]===best[z])layerTies++;}}
  }else{
   if(s>best)relative++;if(s===best)ties++;
   let first=true;
   for(let k=1;k<w.length;k++)if(w[k]===w[k-1]){
    const q=w.slice(0,k)+w.slice(k).replace(/[UD]/g,x=>x==='U'?'D':'U');
    if(a.get(q)<=s){badRepair++;if(first)firstBad++;firstExample??=[w,q,String(s),String(a.get(q))];}first=false;
   }
  }
 }
 return {n,h,relative,ties,badRepair,firstBad,layerBad,layerTies,firstExample};
}

let count=0,rank=0;
for(let h=3;h<=8;h++)for(let n=h;n<=11;n++){
 const a=analyze(n,h);
 if(a.relative||a.ties!==2||a.badRepair)throw Error('raw state comparison');
 count++;
 if(n<=8){const q=analyze(n,h,true);if(q.layerBad)throw Error('raw layer comparison');rank++;}
}
console.log('RAW_MASK_CONTROLS',count,rank);
