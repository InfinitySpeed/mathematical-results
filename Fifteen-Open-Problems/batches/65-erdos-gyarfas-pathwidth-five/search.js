
function genericPW(b,target,maxStates=5000) {
 const L=Math.max(...target)-2;
 if(L>20||b>5)throw Error('limits');
 const keep=(1<<(L+1))-1, forbidden=target.reduce((s,n)=>s|(1<<(n-2)),0);
 const edges=[];const id=Array.from({length:b+1},()=>[]);
 for(let z=1;z<=b;z++)for(let u=0;u<z;u++){id[u][z]=id[z][u]=edges.length;edges.push([u,z]);}
 const k=b*(b-1)/2, a=(1<<k)-1;
 function graph(t,n) {
    let v=Array.from({length:n},()=>[]),p=Array.from({length:n},(_,i)=>i),cycle=false;
    const find=x=>p[x]===x?x:(p[x]=find(p[x]));
    for(let i=0;i<edges.length;i++)if(t>>i&1){
     let [u,w]=edges[i],r=find(u),s=find(w);v[u].push(w);v[w].push(u);
     if(r===s)cycle=true;else p[r]=s;
    }
    return {v,ok:!cycle&&v.every(x=>x.length<=2)};
 }
 const F=[];for(let t=0;t<=a;t++){const g=graph(t,b);if(g.ok)F.push({t,...g,c:t.toString(2).replaceAll('0','').length});}
 const J=new Map(F.map((x,i)=>[x.t,i]));
 function permutations(v){return v.length?v.flatMap((x,i)=>permutations(v.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
 const ids=Array.from({length:b},(_,i)=>i), all=[...ids,b],ps=permutations(ids), perms=ps.map(p=>[...p,...F.map(({t})=>{
  let f=0;for(let i=0;i<k;i++)if(t>>i&1){const [u,v]=edges[i];f|=1<<id[p[u]][p[v]];}
  return b+J.get(f);
 })]);
 function canon(s){
   let best=s;
   for(const p of perms){
    for(let i=0;i<s.length;i++)if(s[p[i]]!==best[i]){if(s[p[i]]<best[i])best=p.map(i=>s[i]);break;}
   }
   return best;
 }
 const keys=F.flatMap((x,j)=>{if(!x.t||x.v.some(r=>r.length===0)&&false)return [];
 const E=ids.filter(i=>x.v[i].length===1);return E.length===2?[[j,...E]]:[];});
 const trans=Array.from({length:1<<b},()=>all.map(()=>[]));
 for(let add=0;add<1<<b;add++)for(let j=0;j<F.length;j++){
  const t=F[j].t, g=graph(t|(add<<k),b+1);
  if(!g.ok)continue;
  const n=add.toString(2).replaceAll('0','').length;
  for(let f=0;f<=b;f++){
   const neigh=g.v[f];if(neigh.length===1)continue;
   const map=x=>x-(x>f);
   let v=0;
   for(let i=0;i<edges.length;i++)if((t|(add<<k))>>i&1){const [u,w]=edges[i];if(u!==f&&w!==f)v|=1<<id[map(u)][map(w)];}
   if(neigh.length===2)v|=1<<id[map(neigh[0])][map(neigh[1])];
   const q=J.get(v);if(q===undefined)throw Error('bad projected forest');
   trans[add][f].push([j,q,n]);
  }
 }
 const extended=Array.from({length:1<<b},(_,m)=>all.map(f=>{
  const q=[];for(let sub=m;;sub=(sub-1)&m){q.push(...trans[sub][f]);if(!sub)break;}
  return q;
 }));
 function initial(t){
  const init=graph(t,b).v;
  for(let i=0;i<b;i++){
   let found=false;
   function cyc(u,vis,len){
     for(const v of init[u]){if(v===i){if(len>=3&&target.includes(len))found=true;} else if(!(vis>>v&1))cyc(v,vis|1<<v,len+1);}
   }cyc(i,1<<i,1);
   if(found)return null;
  }
  return [...init.map(v=>Math.min(v.length,3)),...F.map(({t:s,c})=>s&t?((s&t)===s?1<<c:0):(s===0?1:0))];
 }
 let states=[],seen=new Set(),down=false,transitions=0,terminal=null,maxDepth=0,closed=0;
 function insert(a,d,par,m,f){
   let s=canon(a),k=s.join('.');
   if(seen.has(k))return;
   if(states.length>=maxStates){down=true;return;}
   seen.add(k);states.push({s,d,par,m,f});
 }
 for(let t=0;t<=a;t++){const s=initial(t);if(s)insert(s,b,-1,t,-1);}
 for(let at=0;at<states.length&&!terminal&&!down;at++){
   const {s,d}=states[at];maxDepth=Math.max(maxDepth,d);closed++;
   if(s.slice(0,b).every(x=>x===3)){terminal=at;break;}
   for(let m=0;m<1<<b;m++){
     if(keys.some(([j,u,v])=>(m>>u&1)&&(m>>v&1)&&(s[b+j]&forbidden)))continue;
     const ds=[...ids.map(j=>Math.min(3,s[j]+(m>>j&1))),Math.min(3,m.toString(2).replaceAll('0','').length)];
     for(let f=0;f<=b;f++)if(ds[f]>=3){
       let next=Array(F.length).fill(0);
       for(const [j,q,h] of extended[m][f])next[q]|=(s[b+j]<<h)&keep;
       transitions++;insert([...ds.filter((_,j)=>j!==f),...next],d+1,at,m,f);
     }
   }
 }
 let end=null;if(terminal!==null){end=[];for(let t=terminal;t>=0;t=states[t].par)end.push(states[t]);end.reverse();}
 return {b,target,forestSummaries:F.length,visited:states.length,closed,transitions,down,maxDepth,witness:end?.map(x=>[x.d,x.m,x.f])??null,states};
}
const targets=process.argv.slice(3).map(Number); const {states,...a}=genericPW(4,targets,Number(process.argv[2])); console.log(a);
