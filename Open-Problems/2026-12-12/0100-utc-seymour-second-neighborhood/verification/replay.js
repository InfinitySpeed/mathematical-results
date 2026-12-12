'use strict';
// Node 18+; deterministic and dependency-free. Graphs are arrays of out-neighbor lists.
const run = () => {

const NAMES = [
"Nonempty P implies q>=1","P size at most 2q-1","P fits inside the trap","Source out-neighborhood fits in the trap","Local arc capacity dominates sum of source outdegrees","Arc count deficit includes source excess","Exact unsaturated capacity deficit identity","If capacity is saturated then source excess is zero","Saturated P induces a tournament","Saturated P sends every arc to the rest of the trap","Saturated P is regular internally","All q=0 traps are bare out-neighborhoods","All q=1 sources in P have minimum outdegree",
"All nonempty P are saturated","Saturated q=1 implies a singleton","Saturated q=2 implies a directed triangle","Saturated q=2 external set is common to the triple","Two distinct targets cannot have the same trap","Two distinct saturated q=2 triples are disjoint","One saturated q=2 triple identifies its target","Saturated q=2 triangle arcs force overlap delta-1","Different saturated traps through one vertex have nested successor sets","Distinct same-q saturated traps are disjoint","A saturated block reconstructed from its local successors","All saturated blocks of q>=2 are disjoint across sizes","Every vertex in a saturated q=2 block is Seymour",
"Double counting unreachable pairs agrees","Slack sum equals n(n-1-delta)-m","For every vertex |U| exactly equals n-1-degree-|N2|","Global budget I <= Q + saturated-q2 + higher slack","Saturated-q2 sum bounded by floor(number of min-outdegrees/3)","No graph at boundary with q<=2 lacks a Seymour vertex","Every min-outdegree vertex is Seymour at boundary with q<=2","Every min-indegree vertex is Seymour at boundary with q<=2","If q<=2 at boundary then at least one minimum-outdegree source is Seymour","At least two Seymour vertices in the min-indegree class at the boundary","At boundary with q<=2 a Seymour vertex can be chosen at both min degrees","Boundary q<=2 with regular in/out: all vertices are Seymour","Replacing exact N2 by all two-walk endpoints never changes its size",
"At every boundary graph some q=2 target is nonempty and unsaturated","Every boundary graph with q<=2 has an edge with no two-walk return","Boundary q<=2 has a Seymour vertex in every strongly closed class","At the boundary existence of a saturation triangle forces out-regularity","A bad vertex at the boundary always has indegree below delta","A good boundary vertex can always be chosen with maximum outdegree","A good boundary vertex can always be chosen with maximum indegree","Boundary q<=2 forces missing edges to be a union of paths/cycles","Every boundary graph with q<=2 has adjacent non-Seymour vertices","Near-boundary target P is always a module of the underlying graph","Every boundary graph with q<=2 has exactly one Seymour vertex"
];
const stats=NAMES.map(()=>({tested:0,fails:0,witness:null,exists:0}));
function ck(i,cond,truth,G,extra){
 if(!cond)return;const s=stats[i-1];s.tested++;if(truth)s.exists++;else{ s.fails++; if(!s.witness)s.witness={n:G.length,arcs:G,extra}; }
}
function eq(a,b){return a.length===b.length&&a.every(x=>b.includes(x))}
function process(G,kind){
 const n=G.length, V=Array.from({length:n},(_,i)=>i), out=G.map(s=>new Set(s)), d=G.map(x=>x.length), m=d.reduce((a,b)=>a+b,0), delta=Math.min(...d), inn=V.map(i=>G.filter(s=>s.includes(i)).length), di=Math.min(...inn);
 const wand=G.map(s=>new Set(s.flatMap(x=>G[x]))), two=wand.map((s,i)=>[...s].filter(x=>!out[i].has(x))), U=V.map(i=>V.filter(x=>x!==i&&!out[i].has(x)&&!wand[i].has(x))), good=V.filter(i=>two[i].length>=d[i]), L=V.filter(i=>d[i]===delta);
 const T=V.map(x=>V.filter(y=>y!==x&&!out[y].has(x))), P=V.map(x=>V.filter(v=>U[v].includes(x))), q=T.map(t=>t.length-delta), sat=V.filter(x=>P[x].length&&P[x].length===2*q[x]-1), sat2=sat.filter(x=>q[x]===2), Q=q.reduce((a,b)=>a+b,0), I=U.reduce((a,b)=>a+b.length,0);
 const bd=n===2*delta+3, b2=bd&&q.every(x=>x<=2);
 const t=sat.filter(x=>q[x]>=2).length;
 const refined=Q+t+q.reduce((a,x)=>a+Math.max(0,x-2),0);
 if(I>refined||t>Math.floor(L.length/3))throw Error('refined total violated');
 for(const x of V){
  const px=P[x], tx=T[x], p=px.length, s=sat.includes(x), ext=tx.filter(y=>!px.includes(y)), local=px.flatMap(v=>G[v]), e=px.reduce((sum,v)=>sum+d[v]-delta,0);
  const a=px.reduce((t,v)=>t+G[v].filter(y=>px.includes(y)).length,0), b=px.reduce((t,v)=>t+G[v].filter(y=>ext.includes(y)).length,0), Ac=p*(p-1)/2,Bc=p*(tx.length-p);
  ck(1,p>0,q[x]>=1,G,x);ck(2,p>0,p<=2*q[x]-1,G,x);ck(3,p>0,px.every(v=>tx.includes(v)),G,x);ck(4,p>0,local.every(v=>tx.includes(v)),G,x);
  ck(5,p>0,Ac+Bc>=local.length,G,x); ck(6,p>0,p*(2*q[x]-1-p)>=2*e,G,x);ck(7,p>0,2*(Ac-a+Bc-b+e)===p*(2*q[x]-1-p),G,x);
  ck(8,s,e===0,G,x); ck(9,s,a===Ac,G,x);ck(10,s,b===Bc,G,x);ck(11,s,px.every(v=>G[v].filter(y=>px.includes(y)).length===q[x]-1),G,x);
  ck(12,q[x]===0,eq(tx,G[x]),G,x);ck(13,q[x]===1&&p>0,px.every(v=>d[v]===delta),G,x);
  ck(14,p>0,s,G,x);ck(15,s&&q[x]===1,p===1,G,x);ck(16,s&&q[x]===2,p===3&&px.every(v=>G[v].filter(y=>px.includes(y)).length===1),G,x);
  ck(17,s&&q[x]===2,px.every(v=>eq(G[v].filter(y=>!px.includes(y)),ext)),G,x);
  ck(20,s&&q[x]===2,V.filter(y=>eq(px,P[y])&&sat2.includes(y)).length===1,G,x);
  ck(21,s&&q[x]===2,px.every(v=>G[v].filter(w=>px.includes(w)).every(w=>G[v].filter(y=>out[w].has(y)).length===delta-1)),G,x);
  ck(24,s&&q[x]>=2,px.every(v=>eq(px,[...new Set([v,...G[v].filter(y=>px.includes(y)),...G[v].filter(y=>px.includes(y)).flatMap(y=>G[y].filter(z=>!out[v].has(z)&&z!==v))])])),G,x);
  ck(26,s&&q[x]===2,px.every(v=>good.includes(v)),G,x);
  ck(49,bd&&p>1,V.filter(v=>!px.includes(v)).every(v=>{const a=px.map(y=>out[v].has(y)||out[y].has(v));return a.every(Boolean)||!a.some(Boolean)}),G,x);
 }
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){
  const both=P[x].filter(z=>P[y].includes(z));
  ck(18,true,!eq(T[x],T[y]),G,[x,y]);
  ck(19,sat2.includes(x)&&sat2.includes(y),both.length===0,G,[x,y]);
  ck(22,sat.includes(x)&&sat.includes(y)&&both.length>0,both.every(v=>{const a=G[v].filter(z=>P[x].includes(z)),b=G[v].filter(z=>P[y].includes(z));return a.every(z=>b.includes(z))||b.every(z=>a.includes(z))}),G,[x,y]);
  ck(23,sat.includes(x)&&sat.includes(y)&&q[x]===q[y],both.length===0,G,[x,y]);
  ck(25,sat.includes(x)&&sat.includes(y)&&q[x]>=2&&q[y]>=2,both.length===0,G,[x,y]);
 }
 ck(27,true,I===P.reduce((a,s)=>a+s.length,0),G);
 ck(28,true,Q===n*(n-1-delta)-m,G);
 ck(29,true,V.every(v=>U[v].length===n-1-d[v]-two[v].length),G);
 ck(30,true,I<=Q+sat2.length+q.filter(t=>t>=3).reduce((a,t)=>a+t-1,0),G);
 ck(31,true,sat2.length<=Math.floor(L.length/3),G);
 ck(32,b2,good.length>0,G);
 ck(33,b2,L.every(v=>good.includes(v)),G);
 ck(34,b2,V.filter(v=>inn[v]===di).every(v=>good.includes(v)),G);
 ck(35,b2,L.some(v=>good.includes(v)),G);
 ck(36,b2,good.filter(v=>inn[v]===di).length>=2,G);
 ck(37,b2,good.some(v=>d[v]===delta&&inn[v]===di),G);
 ck(38,b2&&d.every(x=>x===delta)&&inn.every(x=>x===delta),good.length===n,G);
 ck(39,true,V.every(v=>wand[v].size===two[v].length),G);
 ck(40,bd,V.some(v=>q[v]===2&&P[v].length>0&&!sat2.includes(v)),G);
 ck(41,b2,V.some(v=>G[v].some(w=>!wand[w].has(v))),G);
 // Test the assertion on every nonempty sink strongly connected class.
 if(b2){const reach=V.map(v=>{const s=new Set([v]);for(const x of s)for(const y of G[x])s.add(y);return s}); for(const v of V){
  const cl=[...reach[v]].filter(w=>reach[w].has(v)); if(v===Math.min(...cl)&&cl.length===reach[v].size)ck(42,true,cl.some(w=>good.includes(w)),G,cl);
 }}
 ck(43,bd&&sat2.length>0,d.every(x=>x===delta),G);
 ck(44,bd,good.length===n||V.filter(v=>!good.includes(v)).every(v=>inn[v]<delta),G);
 ck(45,b2,good.some(v=>d[v]===Math.max(...d)),G);
 ck(46,b2,good.some(v=>inn[v]===Math.max(...inn)),G);
 ck(47,b2,V.every(v=>n-1-d[v]-inn[v]<=2),G);
 ck(48,b2,V.some(v=>!good.includes(v)&&G[v].some(w=>!good.includes(w))),G);
 ck(50,b2,V.some(v=>!good.includes(v))&&good.length===1,G);
}
let rng=37139;
function rand(){rng=(Math.imul(rng,1664525)+1013904223)|0;return(rng>>>0)/4294967296}
const examined={exhaustive:0,circ:0,denseMutation:0,random:0,structured:0};
function run(G,k){examined[k]++;process(G,k)}
for(let n=2;n<=5;n++){const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let c=0;c<3**E.length;c++){let t=c;const G=Array.from({length:n},()=>[]);for(const [i,j] of E){const a=t%3;t=(t-a)/3;if(a===1)G[i].push(j);if(a===2)G[j].push(i)}run(G,'exhaustive')}}
for(let n=5;n<=19;n+=2){
 for(let trial=0;trial<100;trial++){
  const d=Math.floor((n-3)/2); const choices=Array.from({length:d+1},(_,i)=>i+1).filter((_,i)=>i!==trial%(d+1)).map(x=>rand()<.5?x:n-x);
  const G=Array.from({length:n},(_,i)=>choices.map(x=>(i+x)%n));run(G,'circ');
  for(let m=0;m<2;m++){const H=G.map(s=>s.slice());const a=(rand()*n)|0,b=(rand()*n)|0;if(a===b)continue;const ix=H[a].indexOf(b),iy=H[b].indexOf(a);
   if(m===0){if(ix>=0){H[a].splice(ix,1);H[b].push(a)}else if(iy>=0){H[b].splice(iy,1);H[a].push(b)}else H[a].push(b)}
   else {const v=H[a].find(v=>v!==b&&!H[b].includes(v)&&!H[v].includes(b));if(v!==undefined){H[a].splice(H[a].indexOf(v),1);H[b].push(v)}}
   run(H,'denseMutation');
  }
  const X=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const v=rand();if(v<.4)X[i].push(j);else if(v<.8)X[j].push(i)}run(X,'random');
 }
}
// Forced saturation of size at least 3, then let the remaining arcs vary.
for(let q=2;q<=5;q++)for(let s=1;s<=5;s++)for(let w=0;w<12;w++){
 const p=2*q-1,n=p+s+3,G=Array.from({length:n},()=>[]),x=n-1;
 for(let a=0;a<p;a++){for(let t=1;t<q;t++)G[a].push((a+t)%p);for(let b=p;b<p+s;b++)G[a].push(b)}
 for(let a=p;a<n;a++)for(let b=a+1;b<n;b++){if(b===x&&a<p+s){G[x].push(a);continue;}const t=rand();if(t<.48)G[a].push(b);else if(t<.96)G[b].push(a)}
 for(let b=p+s;b<n-1;b++)for(let a=0;a<p;a++)if(rand()<.7)G[b].push(a);
 run(G,'structured');
}
return {examined,results:NAMES.map((name,i)=>({i:i+1,name,...stats[i]}))};
};
console.log(JSON.stringify(run(), null, 2));
