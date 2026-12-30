// Independent exhaustive count of all switching-relative signatures on 4-subsets.
const n=30;
const q=new Set(Array.from({length:28},(_,x)=>(x+1)**2%29));
const edge=(a,b)=>a===29||b===29?1:q.has((a-b+29)%29)?1:-1;
const hist={};
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
 const v=[a,b,c,d],counts=Array(8).fill(0);
 for(let x=0;x<n;x++) if(!v.includes(x)){
 let p=0;for(let i=1;i<4;i++) if(edge(x,v[i])!==edge(x,a))p|=1<<(i-1);
 counts[p]++;
 }
 for(const k of counts)hist[k]=(hist[k]||0)+1;
}
if(JSON.stringify(hist)!==JSON.stringify({2:42630,3:85260,4:85260,5:6090}))throw Error(JSON.stringify(hist));
console.log(hist);
