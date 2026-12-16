
function ck(b,s){if(!b)throw Error(s);}
function cyc(n,E){let A=Array.from({length:n},()=>[]);for(let [u,v] of E){A[u].push(v);A[v].push(u);}
 for(let k=4;k<=n;k*=2)for(let s=0;s<n;s++){
  let path=[s];function dfs(){let x=path.at(-1);if(path.length===k)return A[x].includes(s)?[...path]:null;
   for(let y of A[x])if(y>s&&!path.includes(y)){path.push(y);let R=dfs();if(R)return R;path.pop();}return null;}
  let R=dfs();if(R)return R;
 }return null;
}
function proj(x,m){let j=0,y=0;for(let i=0;m>>i;i++)if(m>>i&1){y|=((x>>i)&1)<<j;j++;}return y;}
const pop=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
const C={controls:0,loops:0,parallel:0,simple:0,max:0,allSimpleProject:0};
function one(k,bm,cm,d,z,same){
 const f=1<<k,b=1<<pop(bm),c=1<<pop(cm),path=[],edges=new Set(),E=[],lookup=new Map();
 let L=d+2,wit=null;const key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let x=0;x<f;x++){
  const p=[proj(x,bm)];for(let j=0;j<=d;j++)p.push((same?b:b+c)+j*f+x);
  p.push((same?0:b)+(proj(x,cm)^z));path.push(p);
  for(let i=0;i+1<p.length;i++)edges.add(key(p[i],p[i+1]));
  const a=p[0],t=p.at(-1),K=key(a,t);
  if(!wit&&a===t){wit=p.slice(0,-1);C.loops++;}
  else if(!wit&&lookup.has(K)){let q=lookup.get(K);if(q[0]===a)q=q.slice().reverse();wit=p.concat(q.slice(1,-1));C.parallel++;}
  if(!lookup.has(K)){lookup.set(K,p);E.push([a,t]);}
 }
 if(!wit){C.simple++;const Q=cyc(same?b:b+c,E);ck(Q,'compressed graph had no dyadic cycle');
  wit=[];
  for(let j=0;j<Q.length;j++){let a=Q[j],b=Q[(j+1)%Q.length],P=lookup.get(key(a,b));if(P[0]!==a)P=P.slice().reverse();wit.push(...P.slice(0,-1));}
  C.allSimpleProject+=Q.length;
 }
 ck(wit.length>=4&&!(wit.length&(wit.length-1))&&new Set(wit).size===wit.length&&wit.every((v,i)=>edges.has(key(v,wit[(i+1)%wit.length]))),'bad lift witness');
 C.max=Math.max(C.max,wit.length);C.controls++;
}
for(let k=2;k<=4;k++)for(let m=1;m<(1<<k)-1;m++)for(let t=1;t<(1<<k)-1;t++)for(let d of [0,2,6]){
 one(k,m,t,d,0,false);
 if(m===t&&d>0)for(let z of [0,1])one(k,m,t,d,z,true);
}
console.log(JSON.stringify(C));
