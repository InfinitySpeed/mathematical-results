function checkCycle(a, k, word) {
 const n=word.length/12; if(!Number.isInteger(n)||n<2*k+1)throw Error('n range');
 const E=[];
 const at=(i,L,p)=>+word[(i*2+L)*6+p];
 const vertex=(i,L,p)=>(i*2+L)*3+p;
 for(let i=0;i<n;i++)for(let L=0;L<2;L++) {
   let seen=new Set(word.slice((i*2+L)*6,(i*2+L)*6+6));
   if(seen.size!==6||[...seen].some(x=>x<'0'||x>'5'))throw Error('invalid vertex label');
   for(let p=0;p<3;p++) E.push([vertex(i,L,(p+1)%3),vertex(i,L,(p+2)%3),at(i,L,p+3)]);
 }
 function linker(i,L,p,j,M,q) {
   if(at(i,L,p)!==at(j,M,q))throw Error('mismatched connector');
   E.push([vertex(i,L,p),vertex(j,M,q),at(i,L,p)]);
 }
 for(let i=0;i<n;i++){
   linker(i,0,1,(i+a)%n,0,0);linker(i,1,1,(i+k)%n,1,0);linker(i,0,2,i,1,2);
 }
 let N=Array.from({length:6*n},()=>new Set());
 for(const [x,y] of E){
   if(x===y||N[x].has(y))throw Error('non-simple truncation');
   N[x].add(y);N[y].add(x);
 }
 if(N.some(a=>a.size!==3)||E.length!==9*n)throw Error('noncubic truncation');
 const seen=[...Array(6)].map(()=>[]);let pairs=0;
 for(const [x,y,c] of E) {
  for(const [a,b] of seen[c]){
   pairs++;
   if(x===a||x===b||y===a||y===b||N[x].has(a)||N[x].has(b)||N[y].has(a)||N[y].has(b))throw Error('non-induced color class');
  }
  seen[c].push([x,y]);
 }
 return {graphs:1,pairs};
}
function inputSignature(a,k,w){
 const names=[];
 for(let L=0;L<2;L++)for(let i=0;i<(L?k:a);i++){
  const p=12*i+6*L;
  names.push(w[p]+[w[p+4],w[p+5]].sort().join(''));
 }
 return names.join('|');
}
function pseudoforest(a,b,w) {
 const n=w.length/12,N=2*n, E=[];
 for(let i=0;i<n;i++) E.push([2*i,2*((i+a)%n),+w[12*i+1]],[2*i+1,2*((i+b)%n)+1,+w[12*i+7]],[2*i,2*i+1,+w[12*i+2]]);
 let sharp=0, components=0;
 for(let c=0;c<6;c++) {
   let K=new Set(),m=0;
   for(const [x,y,z] of E)if(z===c){if(K.has(x)||K.has(y))throw Error('connector matching'); K.add(x);K.add(y);m++;}
   let e=0,A=Array.from({length:N},()=>[]);
   for(const [x,y] of E)if(K.has(x)&&K.has(y))e++;else if(!K.has(x)&&!K.has(y)){A[x].push(y);A[y].push(x);}
   if(8*m<N+2*e||6*m<N)throw Error('density');
   let Q=new Set();
   for(let x=0;x<N;x++)if(!K.has(x)&&!Q.has(x)){
    let R=[x],sum=0;Q.add(x);
    for(let i=0;i<R.length;i++){
     sum+=A[R[i]].length;
     for(const z of A[R[i]])if(!Q.has(z)){Q.add(z);R.push(z);}
    }
    if(sum>2*R.length||6*m===N&&sum!==2*R.length)throw Error('pseudoforest');
    components++;
   }
   if(6*m===N){if(e!==m)throw Error('equality');sharp++;}
 }
 return {sharp,components};
}
function verify(data) {
 let stats={families:[],base:0,expanded:0,sameColorPairs:0,looseFamilies:[],sharp:0,components:0};
 for(const [a,k,rows] of data) {
  const src=new Map(rows);let m=2*k+1;
  if(src.size!==m||rows.length!==m)throw Error('seed size '+[a,k]);
  const p=inputSignature(a,k,src.get(m));
  const prefix=src.get(m).slice(0,12*k); let identical=true;
  for(let n=m;n<2*m;n++){
   const w=src.get(n);if(w.length!==12*n||inputSignature(a,k,w)!==p)throw Error('entry signature');
   if(!w.startsWith(prefix))identical=false;
   stats.sameColorPairs+=checkCycle(a,k,w).pairs; const q=pseudoforest(a,k,w); stats.sharp+=q.sharp;stats.components+=q.components;stats.base++;
  }
  for(let n=2*m;n<=2*m+68;n++){
   const q=Math.floor(n/m)-1,r=n-q*m;
   const w=src.get(r)+src.get(m).repeat(q);
   stats.sameColorPairs+=checkCycle(a,k,w).pairs;stats.expanded++;
  }
  stats.families.push([a,k]);if(!identical)stats.looseFamilies.push([a,k]);
 }
 return stats;
}

function pseudoCounterexample() {
 const n=5,a=1,b=2,c=[3,2,5,1,5,2,0,0,3,2,4,1,4,1,5];
 const E=[],A=Array.from({length:10},()=>[]);
 for(let i=0;i<n;i++)E.push([2*i,2*((i+a)%n)],[2*i+1,2*((i+b)%n)+1],[2*i,2*i+1]);
 E.forEach(([u,v],j)=>{A[u].push([v,c[j]]);A[v].push([u,c[j]]);});
 if(A.some(L=>new Set(L.map(e=>e[1])).size!==3))throw Error('not proper');
 const T=A.map(L=>[0,1,2,3,4,5].filter(x=>!L.some(e=>e[1]===x)));
 let comp=[];
 for(let z=0;z<6;z++) {
  let S=new Set(),pairs=[];
  E.forEach(([u,v],j)=>{if(c[j]===z){S.add(u);S.add(v);}});
  let Q=new Set();
  for(let u=0;u<10;u++)if(!S.has(u)&&!Q.has(u)){
   let R=[u],degree=0;Q.add(u);
   for(let i=0;i<R.length;i++)for(let [v] of A[R[i]])if(!S.has(v)){degree++;if(!Q.has(v)){Q.add(v);R.push(v);}}
   if(degree>2*R.length)throw Error('fails pseudoforest');
   pairs.push([R.length,degree/2]);
  }
  comp.push(pairs);
 }
 const common=(u,v)=>T[u].filter(x=>T[v].includes(x));
 if(E.some(([u,v])=>common(u,v).length>2))throw Error('fails pairwise palette test');
 if(A[4].some(([v])=>common(4,v).join()!=='4,5'))throw Error('missing Hall obstruction');
 return comp;
}

function localButNotGlobal() {
 const n=5,c=[3,4,1,1,5,4,3,2,5,4,2,0,0,3,5],A=Array.from({length:10},()=>[]);
 function e(u,v,p,q,j){A[u].push([v,p,q,c[j]]);A[v].push([u,q,p,c[j]]);}
 for(let i=0;i<n;i++){e(2*i,2*((i+1)%n),1,0,3*i);e(2*i+1,2*((i+2)%n)+1,1,0,3*i+1);e(2*i,2*i+1,2,2,3*i+2);}
 const T=A.map(L=>[0,1,2,3,4,5].filter(x=>!L.some(e=>e[3]===x)));
 if(T.some(L=>L.length!==3))throw Error('not proper');
 for(let z=0;z<6;z++) {
  let Q=new Set();
  for(let u=0;u<10;u++)if(T[u].includes(z)&&!Q.has(u)){
   let R=[u],s=0;Q.add(u);
   for(let i=0;i<R.length;i++)for(let [v] of A[R[i]])if(T[v].includes(z)){s++;if(!Q.has(v)){Q.add(v);R.push(v);}}
   if(s>2*R.length)throw Error('counterexample pseudoforest');
  }
 }
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 function inter(u,v){return T[u].filter(c=>T[v].includes(c));}
 const dom=T.map(t=>perms.map(p=>p.map(i=>t[i])));
 const local=dom.map((P,u)=>P.filter(x=>A[u].every(([v,i])=>{let C=inter(u,v);return C.length<2||C.length===2&&C.includes(x[i]);})).length);
 if(local.some(c=>!c))throw Error('not locally compatible');
 let changed=true,prunings=0;
 while(changed){
  changed=false;
  for(let u=0;u<10;u++)for(let [v,p,q] of A[u]){
   const next=dom[v].filter(y=>dom[u].some(x=>x.filter((_,i)=>i!==p).every(c=>y.every((d,j)=>j===q||c!==d))));
   if(next.length<dom[v].length){changed=true;prunings++;dom[v]=next;}
   if(!next.length)return {local,prunings,contradiction:v};
  }
 }
 throw Error('expected arc-consistency contradiction');
}
const names=["certificates-small.json","certificates-large.json","certificates-igraphs.json"];
const fs=require('node:fs');
const data=names.flatMap(f=>JSON.parse(fs.readFileSync(require('node:path').join(__dirname,f),'utf8')));
console.log(JSON.stringify({certificates:verify(data),localCounterexample:pseudoCounterexample(),globalCounterexample:localButNotGlobal()}));
