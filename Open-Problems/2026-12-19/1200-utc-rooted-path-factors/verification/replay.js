const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
function injection(left,right,ok){
 const p=new Map;function go(i,seen){for(const c of right)if(ok(i,c)&&!seen.has(c)){seen.add(c);if(!p.has(c)||go(p.get(c),seen)){p.set(c,i);return true;}}return false}
 for(const i of left)if(!go(i,new Set))return null;return [...p].map(([c,i])=>[i,c])
}
function make(c,i,grid){
 const C=Array.from({length:c},(_,x)=>x),I=Array.from({length:i},(_,x)=>x+c),n=c+i,G=Array.from({length:n},()=>0);
 for(const u of C)for(const v of C)if(u!==v)G[u]|=1<<v;
 for(const u of C)for(const v of I){const b=grid[u*i+v-c];if(b&1)G[u]|=1<<v;if(b&2)G[v]|=1<<u;}
 return {G,C,I,n}
}
const arc=(G,u,v)=>!!(G[u]&(1<<v));
function rooted({G,C,I,n},mask){
 const B=C.filter(v=>mask>>v&1),U=C.filter(v=>!(mask>>v&1)),A=I.filter(v=>mask>>v&1),J=I.filter(v=>!(mask>>v&1));
 const M=injection(J,C,(j,c)=>arc(G,c,j));if(!M||J.length>B.length)return null;
 const special=A.flatMap(a=>U.filter(c=>arc(G,a,c)).map(c=>[a,c]))[0];
 const P=[...B.map(c=>[c]),...A.map(i=>special?.[0]===i?[i,special[1]]:[i])];
 if(!U.length||special||J.length<B.length){
   const ends=new Map(P.filter(p=>C.includes(p.at(-1))).map(p=>[p.at(-1),p]));
   const spare=[...ends].filter(([c])=>!M.some(([,v])=>v===c)).map(([,p])=>p);
   const used=new Set(P.flat());
   for(const [j,c] of M){if(ends.has(c))ends.get(c).push(j);else{spare.shift().push(c,j);used.add(c)}}
   const unused=C.filter(c=>!used.has(c));
   if(unused.length){if(!spare.length)return null;spare[0].push(...unused);}
   return P;
 }
 const assigned=new Map(M.map(([j,c])=>[c,j]));
 let chosen=M.find(([,c])=>U.includes(c));
 if(!chosen){outer:for(const j of J)for(const c of U)if(arc(G,c,j)){chosen=[j,c];break outer;}}
 if(chosen){
   const [j,c]=chosen,prev=M.find(([v])=>v===j)[1];
   assigned.delete(prev); const root=B.find(v=>!assigned.has(v));
   if(root===undefined)throw Error('missing free clique root');
   assigned.delete(c);const p=P.find(p=>p[0]===root);p.push(...U.filter(v=>v!==c&&!assigned.has(v)),c,j);
   // All other off-root predecessors are final blocks on different free roots.
   const orphan=[...assigned].filter(([v])=>!B.includes(v));
   const free=B.filter(v=>v!==root&&!assigned.has(v));
   for(const q of P)if(assigned.has(q[0]))q.push(assigned.get(q[0]));
   orphan.forEach(([v,w],i)=>P.find(q=>q[0]===free[i]).push(v,w));return P;
 }
 const last=M.find(([j])=>U.some(c=>arc(G,j,c)));
 if(!last)return null;
 const [j,c]=last;
 for(const p of P)if(assigned.has(p[0]))p.push(assigned.get(p[0]));
 const first=U.find(v=>arc(G,j,v));P.find(p=>p[0]===c).push(first,...U.filter(v=>v!==first));return P;
}
function brute(G,mask){
 const n=G.length,all=(1<<n)-1,roots=Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1);
 const memo=new Set;
 function go(used,i,last){
  if(used===all)return true;if(i===roots.length)return false;
  const key=(used*16+i)*16+last;if(memo.has(key))return false;
  let avail=G[last]&~used;
  while(avail){const b=avail&-avail;avail^=b;if(go(used|b,i,31-Math.clz32(b)))return true}
  if(i+1<roots.length&&go(used,i+1,roots[i+1]))return true;
  memo.add(key);return false;
 }
 return roots.length>0&&go(mask,0,roots[0]);
}
function verify(G,mask,P){
 if(!P)return;const seen=new Set;
 for(const p of P){if(!(mask>>p[0]&1)||!p.length)throw Error('wrong root');for(let i=0;i<p.length;i++){if(seen.has(p[i])||i&&(!arc(G,p[i-1],p[i])||(mask>>p[i]&1)))throw Error('bad path');seen.add(p[i]);}}
 if(seen.size!==G.length||P.length!==pop(mask))throw Error('not spanning');
}
function parameters({G,C,I,n}){
 const a=I.length+Number(C.some(c=>I.every(i=>!arc(G,c,i)&&!arc(G,i,c))));
 const d=I.length?Math.min(...I.map(i=>Math.min(pop(G[i]),C.filter(c=>arc(G,c,i)).length))):n-1;
 return {a,d}
}
function check(limit=8){
 let graphs=0,queries=0,accepted=0,eligible=0,exEligible=0,minimum=Infinity,example=null;
 for(const [c,i] of [[0,3],[1,0],[1,3],[2,2],[2,3],[3,2],[3,3],[4,2],[5,1]]) {
 if(c*i>limit)continue;
 for(let code=0;code<4**(c*i);code++){
 const S=make(c,i,Array.from({length:c*i},(_,j)=>(code>>(2*j))&3));graphs++;
 const {G,n}=S,{a,d}=parameters(S); if(d>=a){eligible++; if(i>=3)exEligible++;}
 for(let m=1;m<(1<<n);m++)if(pop(m)>=i){
  const ans=rooted(S,m),literal=brute(G,m);verify(G,m,ans);queries++;accepted+=+literal;
  if(!!ans!==literal)throw Error(JSON.stringify({c,i,code,m,ans,literal}));
  if(pop(m)===a&&d>=a&&!ans)throw Error('conjecture in class');
 }
 }
 }
 return {graphs,queries,accepted,eligible,exEligible}
}function cycleMin(G){
 const n=G.length,N=1<<n,cycles=new Uint8Array(N);
 for(let root=0;root<n;root++){
 const r=1<<root,E=new Uint16Array(N);E[r]=r;
 for(let m=r;m<N;m+=2*r){
 for(let t=E[m];t;t&=t-1){const j=31-Math.clz32(t&-t);if(G[j]&r)cycles[m]=1;
 for(let q=G[j]&~m&~(r-1);q;q&=q-1){const b=q&-q;E[m|b]|=b;}
 }}
 }
 const dp=new Uint8Array(N).fill(127);dp[0]=0;
 for(let m=1;m<N;m++){const b=m&-m;for(let t=m;t;t=(t-1)&m)if((t&b)&&cycles[t])dp[m]=Math.min(dp[m],1+dp[m^t]);}
 return dp[N-1];
}
function sample(){
 let out={},first=null,seed=72125;
 const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
 for(const [c,i] of [[2,2],[3,2],[3,3],[4,2],[4,3],[5,3],[5,4],[6,4],[6,5]]){
 const row=[0,0,0,0,0];out[[c,i]]=row;const exhaustive=c*i<=9;
 for(let t=0;t<(exhaustive?4**(c*i):12000);t++){
 const grid=Array.from({length:c*i},(_,j)=>exhaustive?(t>>(2*j))&3:((rng()%100)<42?3:rng()&3));
 const S=make(c,i,grid),{a,d}=parameters(S);
 if(d<a)continue; row[0]++;
 const k=cycleMin(S.G);row[k]++;if(k===2&&!first)first={c,i,a,d,grid};
 if(k>2)throw Error('cycle promise');
 }
 }
 return {out,first};
}function twoCycles({G,C,I,n}){
 const x=injection(I,C,(i,c)=>arc(G,c,i)),y=injection(I,C,(i,c)=>arc(G,i,c));
 if(!x||!y)return null;
 const L=new Map(x),R=new Map(y);
 function parts(){
 const to=new Map([...L].map(([i,c])=>[c,i]).concat([...R])),from=new Set(to.values()),seen=new Set,paths=[],cys=[];
 function trace(s){const p=[];while(!seen.has(s)&&s!==undefined){seen.add(s);p.push(s);s=to.get(s)}return p}
 for(const c of C)if(!from.has(c))paths.push(trace(c));
 for(let z=0;z<n;z++)if(!seen.has(z))cys.push(trace(z));
 return {paths,cys}
 }
 let F;for(;;){F=parts();const Lu=new Set(L.values()),Ru=new Set(R.values());let change=false;
 outer:for(const Q of F.cys)for(const i of Q)if(I.includes(i)){
 for(const c of C)if(!Lu.has(c)&&arc(G,c,i)){L.set(i,c);change=true;break outer;}
 for(const c of C)if(!Ru.has(c)&&arc(G,i,c)){R.set(i,c);change=true;break outer;}
 }
 if(!change)break;}
 while(F.cys.length>=2){const u=F.cys[0].find(i=>I.includes(i)),v=F.cys[1].find(i=>I.includes(i));
 const p=L.get(u),q=L.get(v);if(!arc(G,q,u)||!arc(G,p,v))throw Error('stuck rows not full');
 L.set(u,q);L.set(v,p);F=parts();}
 if(!F.paths.length)return F.cys;
 if(F.cys.length===1){
  const A=F.cys[0], J=I.filter(j=>!A.includes(j)), B=C.filter(c=>!A.includes(c));
  outer:for(const x of A)if(I.includes(x))for(const j of J){
   const p=L.get(x),q=L.get(j);
   if(arc(G,p,j)&&arc(G,q,x)){L.set(x,q);L.set(j,p);F=parts();break outer;}
   const b=R.get(x),d=R.get(j);
   if(arc(G,j,b)&&arc(G,x,d)){R.set(x,d);R.set(j,b);F=parts();break outer;}
  }
  if(F.cys.length===1&&J.length>0&&B.length===I.length){
   const x=A.find(x=>I.includes(x)),u=B.find(u=>arc(G,u,x)),k=A.indexOf(x);
   const other=B.filter(c=>c!==u), path=[u,other.shift()];
   for(const j of J){path.push(j);if(other.length)path.push(other.shift());}
   path.push(...other);
   return [[u,...A.slice(k),...A.slice(0,k),...path.slice(1)]];
  }
  if(F.cys.length===1&&J.length===0){
   for(const c of B)for(const x of A)if(I.includes(x)){
    const k=A.indexOf(x),l=(k+1)%A.length,other=B.filter(v=>v!==c);
    if(arc(G,c,x))return [[...other,c,...A.slice(k),...A.slice(0,k)]];
    if(arc(G,x,c))return [[c,...other,...A.slice(l),...A.slice(0,l)]];
   }
  }
 }
 const P=F.paths.flat();
 if(P.length>=2)return [...F.cys,P];
 if(!F.cys.length)return null;
 const [c]=P, Q=F.cys[0];
 for(let j=0;j<Q.length;j++)if(I.includes(Q[j])){
  if(arc(G,c,Q[j]))return [[c,...Q.slice(j),...Q.slice(0,j)]];
  if(arc(G,Q[j],c)){const k=(j+1)%Q.length;return [[c,...Q.slice(k),...Q.slice(0,k)]];}
 }
 return null;
}
function cert(tightMode=false){
 let seed=812381,count=0,one=0,two=0,coverage=0,strict=0,sharpGap=null;
 const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
 for(const [c,i] of [[2,2],[3,2],[3,3],[4,2],[4,3],[5,3],[5,4],[6,4],[6,5],[7,4],[8,5]]){
 const masks=Array.from({length:1<<c},(_,j)=>j).filter(j=>pop(j)===i), exhaustive=c*i<=6;
 for(let t=0;t<(exhaustive?4**(c*i):1800);t++){
 let grid;
 if(exhaustive)grid=Array.from({length:c*i},(_,j)=>(t>>(2*j))&3);
 else {
 grid=Array(c*i);for(let j=0;j<i;j++){
 const u=masks[rng()%masks.length],v=masks[rng()%masks.length];
 for(let x=0;x<c;x++)grid[x*i+j]=((u>>x)&1)|(((v>>x)&1)<<1)|((t%3===0&&rng()%100<55)?3:0);
 }}
 const S=make(c,i,grid),{a,d}=parameters(S);if(d<a)continue;
 const out=twoCycles(S);if(!out||out.length>Math.min(2,a))throw Error(JSON.stringify({c,i,a,d,grid,out}));
 if(c<=i+1&&out.length!==1)throw Error('small excess'); if(d>i){strict++;if(out.length!==1)throw Error('strict');}
 const seen=new Set;
 for(const Q of out){if(Q.length<2)throw Error('short cycle');for(let j=0;j<Q.length;j++){if(seen.has(Q[j])||!arc(S.G,Q[j],Q[(j+1)%Q.length]))throw Error('bad cycle');seen.add(Q[j]);coverage++;}}
 if(seen.size!==S.n)throw Error('coverage');
 count++;if(out.length===1)one++;else two++;
 }
 }
 const S=make(5,3,[3,3,3,3,3,3,3,3,3,0,0,0,0,0,0]);
 const res=twoCycles(S);if(res?.length!==2||cycleMin(S.G)!==2)throw Error('sharp relaxed gap');sharpGap=parameters(S);
 return {count,one,two,strict,coverage,sharpGap};
}function sep({G,C,I,n},mask){
 const B=C.filter(v=>mask>>v&1),U=C.filter(v=>!(mask>>v&1)),A=I.filter(v=>mask>>v&1),J=I.filter(v=>!(mask>>v&1));
 const outgoing=injection(A,U,(a,c)=>arc(G,a,c));if(!outgoing)throw Error('root Hall');
 const start=new Map(outgoing), reserved=new Set(start.values());
 const available=C.filter(c=>!reserved.has(c));
 const incoming=injection(J,available,(j,c)=>arc(G,c,j));if(!incoming)throw Error('terminal Hall');
 if(!A.length)return rooted({G,C,I,n},mask);
 const children=new Map(incoming.map(([j,c])=>[c,j]));
 const freeB=B.filter(c=>!children.has(c));
 const extra=incoming.filter(([,c])=>!B.includes(c));
 if(freeB.length<extra.length)throw Error('roots must suffice');
 const P=B.map(c=>children.has(c)?[c,children.get(c)]:[c]);
 for(let j=0;j<extra.length;j++){const [w,c]=extra[j];P.find(p=>p[0]===freeB[j]).push(c,w)}
 for(const a of A)P.push([a,start.get(a)]);
 const used=new Set(P.flat());P.at(-1).push(...C.filter(v=>!used.has(v)));return P
}
function strongRoots(){
 let seed=501,graphs=0,q=0,large=0,brute20=0;
 const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
 for(const [c,i] of [[3,3],[4,3],[5,4],[5,5],[6,4],[6,5],[7,4],[7,5]]){
 const masks=Array.from({length:1<<c},(_,j)=>j).filter(j=>pop(j)===i);
 for(let t=0;t<620;t++){
 const E=new Array(c*i);for(let j=0;j<i;j++){
 const u=masks[rng()%masks.length],v=masks[rng()%masks.length];
 for(let x=0;x<c;x++)E[x*i+j]=((u>>x)&1)|(((v>>x)&1)<<1)|((t%3===0&&rng()%100<55)?3:0);}
 const S=make(c,i,E),{G,n}=S,{a,d}=parameters(S); if(d<a)continue;graphs++;
 for(let h=0;h<32;h++){
 const k=a+(rng()%(d-a+1));let m=0;while(pop(m)<k)m|=1<<(rng()%n);
 const P=sep(S,m);verify(G,m,P);if(!P||P.some(p=>p.filter(x=>x>=c).length>1))throw Error('not separated');q++;if(k>a)large++;}
 const Cc=twoCycles(S);if(Cc.length!==1){brute20++;if(cycleMin(G)!==1)throw Error('nonhamiltonian sample at exact threshold')}
 }
 }
 return {graphs,q,large,independentExhaustiveFallbacks:brute20}
}function tight(){let seed=299,first=null,count=0,st={};const rng=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};for(const [c,i] of [[4,3],[5,3],[5,4],[6,3],[6,4],[6,5],[7,4]]){const out=[0,0];st[[c,i]]=out;const masks=Array.from({length:1<<c},(_,j)=>j).filter(j=>pop(j)===i);for(let z=0;z<5000;z++){const E=new Array(c*i).fill(0);for(let j=0;j<i;j++){const a=masks[rng()%masks.length],b=masks[rng()%masks.length];for(let x=0;x<c;x++)E[x*i+j]=((a>>x)&1)|(((b>>x)&1)<<1);}
const S=make(c,i,E);if(parameters(S).a!==i)continue;const r=cycleMin(S.G);out[0]++;if(r!==1){out[1]++;if(!first)first={c,i,E,r};}count++;}}return {first,st,count}}
console.log(JSON.stringify({rooted:check(6),strong:strongRoots(),cycles:cert(),...(process.argv.includes('--deep')?{tight:tight()}: {})},null,2));
