console.log(JSON.stringify((function(){

const assert=(x,m)=>{if(!x)throw Error(m)};
function flow(q,m,blocks,size){
 const src=0, head=1+blocks.length, sink=head+q;
 const G=Array.from({length:sink+1},()=>[]);
 function e(v,w,c){G[v].push({w,c,j:G[w].length});G[w].push({w:v,c:0,j:G[v].length-1});}
 let P=0;
 for(let j=0;j<blocks.length;j++){
  const [a,p]=blocks[j];P+=p;e(src,j+1,p);for(let i=0;i<q;i++)if(i!==a)e(j+1,head+i,1);
 }
 for(let i=0;i<q;i++)e(head+i,sink,size[i]-+(i<m));
 let f=0;
 for(;;){
  const dist=Array(sink+1).fill(-1),Q=[src];dist[src]=0;
  for(let i=0;i<Q.length;i++)for(const r of G[Q[i]])if(r.c>0&&dist[r.w]<0){dist[r.w]=dist[Q[i]]+1;Q.push(r.w);}
  if(dist[sink]<0)break;
  const next=Array(sink+1).fill(0);
  function d(v,amt){if(v===sink)return amt;
   for(;next[v]<G[v].length;next[v]++){
    const r=G[v][next[v]];
    if(r.c<=0||dist[r.w]!==dist[v]+1)continue;
    const t=d(r.w,Math.min(amt,r.c));if(t){r.c-=t;G[r.w][r.j].c+=t;return t;}
   }return 0;
  }
  let t;while(t=d(src,1e9))f+=t;
 }
 return f===P;
}
function hall(q,m,blocks,size){
 const b=blocks.map(r=>r[1]);
 for(let j=1;j<=q;j++){
  let C=0;const loss=Array(q).fill(0);
  for(const [a,w] of blocks){C+=Math.min(w,j);if(w>=j)loss[a]++;}
  const R=size.map((s,i)=>s-+(i<m)+loss[i]).sort((a,b)=>b-a);
  if(R.slice(0,j).reduce((a,b)=>a+b,0)>C)return false;
 }
 return true;
}
let seed=984111;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}
let tests=0, interval=0, offset1=0,no=0;
for(let z=0;z<2200;z++){
 const m=1+rnd(8),q=m+1+rnd(4);
 const B=Array.from({length:3+rnd(60)},()=>[rnd(m),1+rnd(q-1)]);
 const n=m+B.reduce((s,r)=>s+r[1],0),small=Math.floor(n/q),zbig=n%q;
 if(!small)continue;
 const X=Array.from({length:q},(_,i)=>i);
 for(let i=X.length-1;i>0;i--){const j=rnd(i+1);[X[i],X[j]]=[X[j],X[i]];}
 const S=Array(q).fill(small);for(const j of X.slice(0,zbig))S[j]++;
 const a=flow(q,m,B,S),b=hall(q,m,B,S);assert(a===b,"transport Hall");
 no+=+!a;++tests;
}
for(let k=3;k<=72;k++)for(let t=2;t<=36;t++){
 const n=(2*t+1)*k-t-1, h=t+1+Math.floor((t-1)/2);
 const q0=Math.floor(n/(h+1))+1, edge=(t%2===1&&q0*(h+1)-n===1);
 const q=q0+(edge?1:0);offset1+=+edge;
 const B=Array.from({length:2*t},(_,i)=>[+(i>=t),k-1]).concat(Array.from({length:t-1},()=>[2,1]));
 function place(q){
  const S=Array(q).fill(Math.floor(n/q));
  for(let i=0;i<n%q;i++)S[q-i-1]++;
  return flow(q,k,B,S);
 }
 assert(place(q),"optimal upper");
 assert(!place(q0-1),"basic lower flow");
 if(edge)assert(!place(q0),"integral correction");
 interval++;
}
return {tests,no,interval,offset1};

})()));
