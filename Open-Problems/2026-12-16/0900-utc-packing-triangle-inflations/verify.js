const check=(a,m)=>{if(!a)throw Error(m)};
function bip(A){let c=Array(A.length).fill(-1);for(let i=0;i<A.length;i++)if(c[i]<0){let q=[i];c[i]=0;for(let u of q)for(let v of A[u]){if(c[v]===c[u])return null;if(c[v]<0){c[v]=1-c[u];q.push(v);}}}return c;}
function match(opts,cap){
 const occ=new Map(),res=[];
 for(let i=0;i<opts.length;i++)if(!aug(i,new Set()))return null;
 function aug(i,seen){for(let u of opts[i])for(let b=0;b<cap;b++){let slot=2*u+b;if(seen.has(slot))continue;seen.add(slot);
  if(!occ.has(slot)||aug(occ.get(slot),seen)){occ.set(slot,i);res[i]=u;return true;}
 }return false;}return res;
}
function build(H){
 const {N,M,E,J}=H,A=Array.from({length:3*N+M},()=>[]),T=Array.from({length:N},()=>[]),U=Array.from({length:N},()=>[]),all=[];
 const add=(a,b)=>{A[a].push(b);A[b].push(a);all.push([a,b]);};
 function port(i,v){let a=3*i+T[i].length+U[i].length;check(a<3*i+3,"degree");return a;}
 for(let i=0;i<N;i++)for(let j of [0,1,2])add(3*i+j,3*i+(j+1)%3);
 E.forEach(([a,b],i)=>{const u=port(a),v=port(b);T[a].push([b,u,i]);T[b].push([a,v,i]);add(u,v);});
 J.forEach(([a,b])=>{const u=port(a);U[a].push([b,u]);add(u,3*N+b);});
 check(A.every(x=>x.length<=3),"subcubic");return {A,T,U,all};
}
function vertWitness(H,port,residualHigh){
 const {A,all}=build(H);let high=new Set(port);
 if(residualHigh)for(let i=3*H.N;i<A.length;i++)high.add(i);
 const low=A.map((a,i)=>high.has(i)?[]:a.filter(v=>!high.has(v)));
 const dist=A.map((a,i)=>new Set(a.concat(a.flatMap(j=>A[j])).filter(j=>i!==j)));
 const h=A.map((a,i)=>!high.has(i)?[]:[...dist[i]].filter(v=>high.has(v)));
 const lowc=bip(low),highc=bip(h);if(!lowc||!highc)return null;
 const C=lowc.map((x,i)=>high.has(i)?4+highc[i]:2+x);
 for(let i=0;i<C.length;i++)for(let j of C[i]<=3?A[i]:dist[i])check(C[i]!==C[j],"base packed colors");
 const SG=Array.from({length:A.length+all.length},()=>[]);
 all.forEach(([a,b],i)=>{let v=A.length+i;SG[a].push(v);SG[b].push(v);SG[v].push(a,b);C.push(1);});
 for(let v=0;v<C.length;v++){
  let Q=[[v,0]], seen=new Set([v]);for(let [u,d] of Q)if(d<C[v])for(let w of SG[u])if(!seen.has(w)){
   if(C[w]===C[v])throw Error("literal subdivision distance");seen.add(w);Q.push([w,d+1]);
  }
 }return C;
}
function graphForChoices(H,groups,choice) {
 const A=Array.from({length:H.M},()=>[]);for(let i=0;i<groups.length;i++){
 const [u,v]=groups[i][choice[i]].uv;A[u].push(v);A[v].push(u);
 }return A;
}
function presentation(H){
 const {T,U}=build(H),vis=new Set(),paths=[],cyc=[],sing=[];
 for(let start=0;start<H.N;start++)if(!vis.has(start)){
 let Q=[start];vis.add(start);for(let i of Q)for(let [j] of T[i])if(!vis.has(j)){vis.add(j);Q.push(j);}
 if(Q.length===1){if(U[start].length>2)return null;sing.push(start);continue;}
 if(Q.some(i=>T[i].length>2))return null;
 if(Q.every(i=>T[i].length===2)){cyc.push(Q);continue;}
 const v=Q.find(i=>T[i].length===1),path=[v];let old=-1,cur=v;
 while(true){let op=T[cur].find(([j])=>j!==old);if(!op)break;old=cur;cur=op[0];path.push(cur);}
 check(path.length===Q.length,"path order");paths.push(path);
 }
 if(U.some(a=>new Set(a.map(x=>x[0])).size!==a.length))return null;
 return {T,U,paths,cyc,sing};
}
function forestChooser(H,groups){
 const Key=new Map();for(let i=0;i<groups.length;i++)for(let e of groups[i])if(e.path){let k=e.uv.slice().sort((a,b)=>a-b).join(',');Key.set(k,1+(Key.get(k)||0));}
 const pick=groups.map(G=>G.findIndex(e=>e.path&&Key.get(e.uv.slice().sort((a,b)=>a-b).join(','))===3)),D=Array.from({length:H.M},(_,i)=>i);
 function root(D,u){while(D[u]!==u)u=D[u];return u;}
 function recur(i,ds){if(i===groups.length)return true;if(pick[i]>=0)return recur(i+1,ds);
   for(let c=0;c<groups[i].length;c++){let [u,v]=groups[i][c].uv,u0=root(ds,u),v0=root(ds,v);if(u0===v0)continue;let d=ds.slice();d[u0]=v0;pick[i]=c;if(recur(i+1,d))return true;}
   pick[i]=-1;return false;
 }check(recur(0,D),"Rado representative");return pick;
}
function pathCert(H){
 const P=presentation(H);if(!P||P.cyc.some(q=>q.length===3))return null;const {T,U,paths,cyc,sing}=P,ports=Array(H.N).fill(-1),roots=sing.map(v=>({p:[v],op:[v],ring:false})),pending=[];
 const free=(i)=>[3*i,3*i+1,3*i+2].find(x=>T[i].every(([j,p])=>p!==x)&&U[i].every(([j,p])=>p!==x));
 function orient(path,v){const k=path.indexOf(v);for(let j=0;j<path.length;j++)if(j!==k)ports[path[j]]=T[path[j]].find(([i])=>i===path[j+(j<k?1:-1)])[1];}
 for(const path of paths){
  const a=path[0],b=path.at(-1),z=[a,b].find(v=>U[v].length<=1);
  if(z!==undefined)roots.push({p:path,op:[z===a?b:a],ring:false});
  else pending.push([a,b].map(v=>({v,uv:U[v].map(x=>x[0]),path})));
 }
 for(let comp of cyc){
  let word=[],v=comp[0],e=-1;for(let t=0;t<comp.length;t++){word.push(v);let [w,p,j]=T[v].find(x=>x[2]!==e);if(comp.length%2===0)ports[v]=p;v=w;e=j;}check(v===comp[0],"cycle order");if(comp.length%2===0)continue;
  const open=(i)=>{let p=word.slice(i+1).concat(word.slice(0,i+1));return {p,op:p.slice(1,-1),ring:true};};
  const fixed=word.findIndex((v,i)=>!U[v].length||!U[word[(i+1)%word.length]].length);
  if(fixed>=0){roots.push(open(fixed));continue;}
  let group=word.flatMap((v,i)=>{const a=U[v][0][0],b=U[word[(i+1)%word.length]][0][0];return a===b?[]:[{uv:[a,b],plan:open(i)}];});
  check(group.length>=2,"odd-ring candidates");pending.push(group);
 }
 const pick=forestChooser(H,pending);
 check(bip(graphForChoices(H,pending,pick))!==null,"representative graph");
 pending.forEach((g,i)=>{let o=g[pick[i]];if(o.path){let p=o.path;roots.push({p,op:[p[0]===o.v?p.at(-1):p[0]],ring:false});}else roots.push(o.plan);});
 let demand=[];
 for(let q of roots){
  let option=q.op.find(v=>q.ring?!U[v].length:U[v].length<2);
  if(option!==undefined){orient(q.p,option);ports[option]=free(option);continue;}
  const options=q.op.flatMap(v=>U[v].map(([u,p])=>({u,p,v})));
  check(options.length>=2,"root options");demand.push({path:q.p,options});
 }
 let mat=match(demand.map(i=>i.options.map(x=>x.u)),2);check(mat!==null,"root Hall");
 demand.forEach(({path,options},i)=>{const {p,v}=options.find(x=>x.u===mat[i]);orient(path,v);ports[v]=p;});
 check(ports.every(x=>Number.isInteger(x)&&x>=0),"all ports assigned");
 let cert=vertWitness(H,ports,false);check(cert,"mixed path certificates");return cert;
}
function highTemplate(H,col){
 const {T,U}=build(H), N=H.N,seen=Array(H.M).fill(-1);
 for(let i=0;i<N;i++)for(let [u] of U[i]){
 if(seen[u]<0)seen[u]=col[i];else if(seen[u]!==col[i])return null;
 }
 let loc=[],need=[];
 for(let i=0;i<N;i++){
 const free=[3*i,3*i+1,3*i+2].find(x=>T[i].every(([j,p])=>p!==x)&&U[i].every(([j,p])=>p!==x));
 let cross=T[i].find(([j])=>col[i]!==col[j]);
 loc[i]=free??cross?.[1];if(loc[i]===undefined)need.push(i);
 }
 let mat=match(need.map(i=>U[i].map(x=>x[0])),1);if(!mat)return null;
 need.forEach((v,i)=>loc[v]=U[v].find(x=>x[0]===mat[i])[1]);return loc;
}
function highLiteral(H,col){
 const {A,T,U}=build(H),Z=Array(H.M).fill(-1),sel=[];
 for(let i=0;i<H.N;i++)for(let [u] of U[i]){if(Z[u]>=0&&Z[u]!==col[i])return false;Z[u]=col[i];}
 function dfs(i){
 if(i===H.N)return true;
 for(let a=3*i;a<3*i+3;a++){let okay=true;for(let j=0;j<i&&okay;j++)if(col[i]===col[j]&&(A[a].includes(sel[j])||A[a].some(u=>A[u].includes(sel[j]))))okay=false;
 if(okay){sel.push(a);if(dfs(i+1))return true;sel.pop();}
 }return false;}return dfs(0);
}
const C={paired:0,triParallel:0,mixed:0,canonicalChecks:0,canonicalHits:0,canonicalObstructionsButPaths:0,caseWitnesses:0};
for(let m=2;m<=4;m++){let L=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)L.push([i,j]);for(let k=1;k<=3;k++){
 const R=[],D=Array(m).fill(0);
 function seq(n){if(n===2*k){
  const H={N:2*k,M:m,E:Array.from({length:k},(_,i)=>[2*i,2*i+1]),J:R.flatMap(([u,v],i)=>[[i,u],[i,v]])};
  C.paired++;check(pathCert(H),"paired cert");if(R.some(([u,v])=>R.filter(([x,y])=>u===x&&v===y).length===3))C.triParallel++;
  if(n<=4||C.paired%25===0){
   let hits=0;for(let k=0;k<2**(H.N-1);k++){
    const c=Array.from({length:H.N},(_,i)=>i?k>>(i-1)&1:0),p=highTemplate(H,c),f=highLiteral(H,c);
    C.canonicalChecks++;check(Boolean(p)===f,"canonical literal mismatch");
    if(p){C.canonicalHits++;hits++;check(vertWitness(H,p,true),"canonical verification");}
   }if(!hits)C.canonicalObstructionsButPaths++;
  }return;
 }
 for(let [u,v] of L)if(D[u]<3&&D[v]<3){D[u]++;D[v]++;R.push([u,v]);seq(n+1);R.pop();D[u]--;D[v]--;}
 }seq(0);
}}
let seed=1234561;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed>>>8)^seed)>>>0;}
for(let k=0;k<400;k++){
 let E=[],J=[],N=0;const path=(len,cycle=false)=>{for(let i=1;i<len;i++)E.push([N+i-1,N+i]);if(cycle)E.push([N+len-1,N]);N+=len;};
 for(let i=0;i<1+k%4;i++)path(2+rnd()%6);
 if(k%2)path(2+2*(rnd()%3),true);if(k%3)path(5+2*(rnd()%3),true);
 N+=k%3;
 const hDeg=Array(N).fill(0),d=Array(3+N%8).fill(0);
 for(let [i,j] of E){hDeg[i]++;hDeg[j]++;}
 for(let i=0;i<N;i++){const udeg=Math.min(2,3-hDeg[i]),want=k%7?udeg:rnd()%(udeg+1);let S=new Set();for(let j=0;j<want;j++){
  const opts=d.map((x,u)=>x<3&&!S.has(u)?u:-1).filter(u=>u>=0);let u;if(opts.length)u=opts[rnd()%opts.length];else{u=d.length;d.push(0);}d[u]++;S.add(u);J.push([i,u]);
 }}
 const H={N,M:d.length,E,J};check(pathCert(H),"path mix");C.mixed++;
}
for(let k=0;k<100;k++){
 const n=3+k%33,N=n,J=[];
 for(let i=0;i<n;i++)for(let d=0;d<3;d++)J.push([i,(i+d)%n]);
 const H={N,M:n,E:[],J},p=highTemplate(H,Array(n).fill(0));
 check(p&&vertWitness(H,p,true),"one-side inflation");C.caseWitnesses++;
}
const K4={N:3,M:1,E:[[0,1],[1,2],[2,0]],J:[[0,0],[1,0],[2,0]]};
check(!pathCert(K4),"odd path core wrongly accepted");
check(!highTemplate(K4,[0,0,0]),"all-U Hall obstruction");
check(vertWitness(K4,[2,4,7],false)!==null||vertWitness(K4,[2,3,7],false)!==null,"K4 mixed control");
console.log(JSON.stringify(C));
