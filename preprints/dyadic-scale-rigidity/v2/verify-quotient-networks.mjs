
function make(n){
 const pairs=[], index=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){index[i][j]=index[j][i]=pairs.length;pairs.push([i,j])}
 const cycles=[];
 for(let s=0;s<n;s++){
  function dfs(v,visited,edges,first){for(let w=s+1;w<n;w++)if(!(visited>>w&1))dfs(w,visited|1<<w,[...edges,index[v][w]],first<0?w:first);if(edges.length>=2&&first<v)cycles.push([...edges,index[v][s]])}dfs(s,1<<s,[],-1)
 }
 const powmask=(1<<2)|(1<<4)|(1<<8)|(1<<16);
 function safe(mask){for(const cy of cycles){let set=1;for(const e of cy){const m=mask[e];if(!m){set=0;break;}set=((m&1)?(set<<1):0)|((m&2)?(set<<2):0)|((m&4)?(set<<4):0)}if(set&powmask)return false;}return true}
 function test(mask){
   const extreme=pairs.map((_,i)=>(mask[i]&5)===5);
   const p=Array.from({length:n},(_,i)=>i);
   const find=x=>p[x]===x?x:(p[x]=find(p[x]));
   const join=(a,b)=>{p[find(a)]=find(b)};
   function path(a,b,omit){let visited=1<<a,todo=[a];while(todo.length){const u=todo.pop();for(let v=0;v<n;v++){const e=index[u][v];if(e>=0&&e!==omit&&extreme[e]&&!(visited>>v&1)){if(v===b)return true;visited|=1<<v;todo.push(v)}}}return false}
   for(let e=0;e<pairs.length;e++)if(extreme[e]){const [u,v]=pairs[e];if(path(u,v,e))join(u,v)}
   const ids=[...new Set(p.map((_,i)=>find(i)))],q=ids.length;
   const A=Array.from({length:q},()=>Array(q).fill(0)),B=Array.from({length:q},()=>Array(q).fill(0));
   for(let e=0;e<pairs.length;e++){const [u,v]=pairs[e],a=ids.indexOf(find(u)),b=ids.indexOf(find(v));const m=mask[e];if(a===b){if(m&&m!==5)return 'induced';continue;}if(m&1){if(A[a][b])return 'short-multiple';A[a][b]=A[b][a]=1;}if(m&2){if(B[a][b])return 'middle-multiple';B[a][b]=B[b][a]=1;}}
   let e0=0,e1=0,common=0;for(let u=0;u<q;u++)for(let v=u+1;v<q;v++){e0+=A[u][v];e1+=B[u][v];let c=0;for(let w=0;w<q;w++)c+=A[u][w]*A[v][w];if(c>1)return 'square';if(c&&B[u][v])return 'mixed-triangle';common+=c;}
   if(common+e1>q*(q-1)/2)return 'count';
   if(2*e0*e0-q*e0+q*e1>q*q*(q-1)/2)return 'bound';
   return '';
 }
 return {n,pairs,safe,test}
}
let total=0,valid=0;
for(let n of [4,5,6]){
 const {pairs,safe,test}=make(n);
 let count=n===4?8**pairs.length: n===5?5**pairs.length:250000;let v=0;
 let seed=836139;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>16;};
 for(let x=0;x<count;x++){let d=x;const mask=pairs.map(()=>{if(n===6)return rand()%8;const k=d%(n===4?8:5);d=Math.floor(d/(n===4?8:5));return n===4?k:[0,1,2,3,5][k]});if(safe(mask)){v++;const bad=test(mask);if(bad)throw new Error(JSON.stringify({n,mask,bad}));}}
 total+=count;valid+=v;console.log({n,count,valid:v});
}
console.log({total,valid});
