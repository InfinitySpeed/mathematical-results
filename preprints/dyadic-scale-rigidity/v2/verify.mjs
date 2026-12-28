// Reproducible finite checks; not a substitute for the unbounded proofs.
// Node.js (standard library only).
import assert from 'node:assert/strict';
const options=[[],[1,2],[2,4],[1,4],[1,2,4]];
function cycles(n) {
  const edges=[]; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
  const idx=new Map(edges.map(([u,v],k)=>[u*n+v,k])), out=[];
  const dfs=(s,p,used)=>{let v=p.at(-1);for(let w=s;w<n;w++){
    if(w===s){if(p.length>=3&&p[1]<v)out.push(p.map((x,i)=>{let y=p[(i+1)%p.length];return idx.get(Math.min(x,y)*n+Math.max(x,y))}));}
    else if(!(used>>w&1))dfs(s,[...p,w],used|1<<w);
  }};
  for(let v=0;v<n;v++)dfs(v,[v],1<<v);
  return [edges,out];
}
const dyadic=x=>x>0&&(x&(x-1))===0;
function checkThree(n,base) {
 const [edges,cs]=cycles(n), cache=new Map();
 const exact=types=>{const key=types.join('');if(cache.has(key))return cache.get(key);
  let lengths=new Set([0]);for(let t of types){const next=new Set();for(let u of lengths)for(let x of options[t])next.add(u+x);lengths=next;}
  const verdict=[...lengths].some(dyadic);cache.set(key,verdict);return verdict;};
 let valid=0,total=base**edges.length,labels=Array(edges.length);
 for(let id=0;id<total;id++){
   let x=id; for(let j=0;j<labels.length;j++){labels[j]=x%base;x=Math.floor(x/base);}
   let predicted=false,actual=false;
   for(let cy of cs){if(cy.some(i=>!labels[i]))continue;let types=cy.map(i=>labels[i]);
     predicted ||= types.some(t=>t!==3)||cy.length%3!==0;actual ||= exact(types);
     if(predicted&&actual)break;
   }
   assert.equal(actual,predicted);
   if(actual) continue; valid++;
   const parents=Array.from({length:n},(_,i)=>i);
   const root=x=>{while(parents[x]!==x)x=parents[x];return x;};
   let a=0,c=0,k=n;
   for(let j=0;j<edges.length;j++)if(labels[j]){if(labels[j]===3)c++;else a++;let [u,v]=edges[j],r=root(u),s=root(v);if(r!==s){parents[r]=s;k--;}}
   assert(3*a+2*c<=3*(n-k));
 }
 return {order:n,options:base,total,valid};
}
function checkQuotient(n) {
 const [E,cs]=cycles(n),labels=Array(E.length); let valid=0,nontrivial=0,total=4**E.length;
 for(let id=0;id<total;id++){
  let z=id;for(let i=0;i<E.length;i++){labels[i]=z%4;z=Math.floor(z/4);}
  let good=true;
  for(let cy of cs){if(cy.some(i=>!labels[i]))continue;let bit=1;for(let i of cy){let t=labels[i];bit=((t&1)?bit<<1:0)|((t&2)?bit<<2:0);}if(bit&((1<<1)|(1<<2)|(1<<4)|(1<<8)|(1<<16))){good=false;break;}}
  if(!good)continue;valid++;
  let adj=Array.from({length:n},()=>[]),overlap=0;for(let i=0;i<E.length;i++)if(labels[i]===3){overlap++;let[u,v]=E[i];adj[u].push(v);adj[v].push(u);}
  if(overlap)nontrivial++;
  let lab=Array(n).fill(-1),comp=Array(n).fill(-1),q=0;
  for(let u=0;u<n;u++)if(comp[u]<0){let queue=[u];comp[u]=q;lab[u]=0;for(let x of queue)for(let y of adj[x])if(comp[y]<0){comp[y]=q;lab[y]=1-lab[x];queue.push(y);}else assert.notEqual(lab[x],lab[y]);q++;}
  assert.equal(overlap,n-q);
  let Q=Array.from({length:q},()=>Array(q).fill(null)),F=Array.from({length:q},()=>Array.from({length:q},()=>[]));
  for(let i=0;i<E.length;i++)if(labels[i]>0&&labels[i]!==3){let[u,v]=E[i],x=comp[u],y=comp[v],p=lab[u]^lab[v];assert.notEqual(x,y);if(labels[i]===1){assert.equal(Q[x][y],null);Q[x][y]=Q[y][x]=p;}else{F[x][y].push(p);F[y][x].push(p);}}
  let e=0,d=0;
  for(let i=0;i<q;i++)for(let j=i+1;j<q;j++){
    assert(F[i][j].length<=2);if(F[i][j].length===2)assert.notEqual(F[i][j][0],F[i][j][1]);
    if(Q[i][j]!==null){e++;if(F[i][j].length)d++;assert(F[i][j].every(x=>x===Q[i][j]));}
    let common=0;for(let k=0;k<q;k++)if(Q[i][k]!==null&&Q[j][k]!==null)common++;
    assert(common<=2);if(Q[i][j]!==null){assert(common<=1);if(F[i][j].length)assert.equal(common,0);}
    for(let k=j+1;k<q;k++)if(Q[i][j]!==null&&Q[i][k]!==null&&Q[j][k]!==null)assert.equal(Q[i][j]^Q[i][k]^Q[j][k],0);
  }
  assert(2*e*e<=q*(q*(q-1)-d));
 }
 return {order:n,total,valid,nontrivial};
}
function checkGap() {
 let rng=12345678;const next=n=>{rng=(Math.imul(rng,1664525)+1013904223)|0;return (rng>>>0)%n;};
 for(let t=0;t<50000;t++){let n=1+next(25),a=Array.from({length:n},()=>1<<next(13)),M=a.reduce((s,x)=>s+x,0),P=1;while(P<M)P*=2;let bit=1n;for(let x of a)bit|=bit<<BigInt(x);let actual=Boolean((bit>>BigInt(P-M))&1n),predict=true;for(let j=1;2**j<=P;j++){let v=a.reduce((s,x)=>s+(x<2**j?x:0),0);if(v>0&&v<2**(j-1))predict=false}assert.equal(actual,predict);}
 return {randomLists:50000};
}
console.log(JSON.stringify({three:[checkThree(4,5),checkThree(5,4)],quotient:checkQuotient(5),gap:checkGap()},null,2));
