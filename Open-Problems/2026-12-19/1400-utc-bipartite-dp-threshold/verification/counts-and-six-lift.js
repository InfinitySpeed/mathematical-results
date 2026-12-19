
const assert=(a,s)=>{if(!a)throw Error(s)};
const pc=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
function data(n,E){
 const m=E.length,M=1<<m, forest=[], cb=[], cycles=[];
 for(let mask=0;mask<M;mask++){
  let p=Array.from({length:n},(_,i)=>i),find=x=>p[x]===x?x:find(p[x]), d=Array(n).fill(0), bad=false, active=[];
  for(let i=0;i<m;i++)if(mask>>i&1){
   const [u,v]=E[i]; d[u]++;d[v]++;let a=find(u),b=find(v);
   if(a===b)bad=true;else p[b]=a;active.push(u,v);
  }
  if(!bad)forest.push(mask);
  if(bad&&active.every(u=>d[u]===2)&&active.every(u=>find(u)===find(active[0])))cycles.push(mask);
 }
 const paths = cycles.map(c=>{const b=2**(31-Math.clz32(c));return [c^b,b];});
 for(const f of forest)cb[f]=paths.reduce((a,[p,e])=>(f&p)===p?a|e:a,0);
 return {m,M,forest,cb,cycles,g:cycles.length?Math.min(...cycles.map(pc)):Infinity};
}
function masks(n,E,q,P){
 const hist=new Int32Array(1<<E.length),x=Array(n).fill(0);
 function visit(i){if(i===n){let mask=0;for(let j=0;j<E.length;j++)if(P[j][x[E[j][0]]]===x[E[j][1]])mask|=1<<j;hist[mask]++;return;}for(let z=0;z<q;z++){x[i]=z;visit(i+1);}}
 visit(0);return hist;
}
function literal(n,E,q,P){
 let good=0;const adj=Array.from({length:n},()=>[]);
 for(let j=0;j<E.length;j++)adj[E[j][1]].push([E[j][0],P[j]]);
 let a=[];
 function r(i){if(i===n){good++;return;}for(let c=0;c<q;c++)if(adj[i].every(([j,p])=>p[a[j]]!==c)){a[i]=c;r(i+1);}}
 r(0);return good;
}
function evalCover(n,E,q,P,D,C){
 const H=masks(n,E,q,P),Z=H.slice(); const {m,M,forest,cb,g}=D;
 // Z[mask] = number of assignments satisfying every conflict in mask.
 for(let j=0;j<m;j++)for(let f=0;f<M;f++)if(!(f>>j&1))Z[f]+=Z[f|1<<j];
 let b=Array(n).fill(0), old=0,newer=0,forestNum=0;
 for(let f=0;f<M;f++)old+=(pc(f)%2?-1:1)*Z[f];
 for(const f of forest){
  const k=pc(f),x=q**(n-k),sign=k%2?-1:1;
  assert(Z[f]===x,'literal forest count');
  forestNum+=sign*x;
  let t=0;const e=cb[f];
  for(let y=e;y;y=(y-1)&e)t+=(pc(y)%2?1:-1)*Z[f|y];
  if(t<0)throw Error('bad score sign');b[k]+=t;
  newer+=sign*(x-t);
 }
 assert(H[0]===old&&old===newer&&newer===literal(n,E,q,P),'literal and inclusion-exclusion and NBC');
 let diff=0;for(let k=1;k<n;k++){diff+=(k%2?1:-1)*b[k];if(k%2===0&&Number.isFinite(g))assert(q*b[k]<=(m-g)*b[k-1],'leaf inequality');}
 assert(diff===old-forestNum,'gap from b');
 if(Number.isFinite(g)&&q>m-g){assert(diff>=0,'strict regime undercut');assert((diff===0)===D.cycles.every(c=>Z[c]===0),'equality criterion');}
 if(Number.isFinite(g)&&q===m-g)assert(diff>=0,'boundary');
 if(diff<0)C.under++;if(diff===0)C.tie++;else if(diff>0)C.over++;
 C.orders++;C.ass+=q**n;C.forest+=forest.length;
 if(C.orders%7===0){
   // Verify, literally at assignment-mask granularity, that each bad even-stage pair has a good leaf deletion.
   for(let h=0;h<M;h++)if(H[h])for(const f of forest)if((f&h)===f&&pc(f)%2===0&&(cb[f]&h)){
    let d=Array(n).fill(0);for(let i=0;i<m;i++)if(f>>i&1){const [a,b]=E[i];d[a]++;d[b]++;}
    assert(E.some(([a,b],i)=>(f>>i&1)&&(d[a]===1||d[b]===1)&&(cb[f^(1<<i)]&h)),'leaf survival');C.literalLeaf++;
   }
 }
}
function permutations(q){
 function f(a){if(a.length===q)return [a];let s=[];for(let v=0;v<q;v++)if(!a.includes(v))s.push(...f([...a,v]));return s;}
 return f([]);
}
function gauge(n,E,q,cb){
 const A=permutations(q), M=E.length,p=Array.from({length:n},(_,i)=>i),find=x=>p[x]===x?x:find(p[x]), ch=[],cur=Array(M).fill(A[0]);
 E.forEach(([u,v],i)=>{let a=find(u),b=find(v);if(a===b)ch.push(i);else p[b]=a;});
 function visit(j){if(j===ch.length){cb(cur);return;}for(const x of A){cur[ch[j]]=x;visit(j+1);}}
 visit(0);
}
function experiment(){
 let C={orders:0,ass:0,forest:0,literalLeaf:0,under:0,tie:0,over:0,shattered:0,graphs:0};
 for(let a=1;a<=3;a++)for(let b=1;b<=3;b++){
 if(a>b)continue;const E=Array.from({length:a*b},(_,i)=>[Math.floor(i/b),a+i%b]);
 for(let f=0;f<1<<E.length;f++){
  if(a===3&&b===3&&f!==511&&pc(f)>7) continue;
  let ed=E.filter((_,i)=>f>>i&1),d=data(a+b,ed);C.graphs++;
  for(const q of [2,3]){
    gauge(a+b,ed,q,P=>evalCover(a+b,ed,q,P,d,C));
  }
 }
 }
 const K=Array.from({length:9},(_,i)=>[Math.floor(i/3),3+i%3]);
 let seed=19;for(const q of [4,5,6,7,9])for(let t=0;t<45;t++){
   const E=t%2?K:K.slice(0,8),d=data(6,E);
   const P=E.map(()=>{let p=Array.from({length:q},(_,i)=>i);for(let i=q-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)|0;let j=(seed>>>0)%(i+1);[p[i],p[j]]=[p[j],p[i]];}return p;});
   evalCover(6,E,q,P,d,C);
   if(t%5===0){const F=E.slice().reverse(),S=P.slice().reverse();evalCover(6,F,q,S,data(6,F),C);}
 }
 // Known small K_{2,3} boundary: full q=2 forest can be attained without shattering; q=3 strict inequality requires shattering for equality only in the q>m-g direction.
 return C;
}

console.log(experiment());
console.log((()=>{
const W=[[1,2,0,4,5,3],[3,5,4,1,0,2],[4,3,5,0,2,1],[2,0,1,5,3,4]],q=6,I=[0,1,2,3,4,5],P=[I,I,I,I,W[0],W[1],I,W[2],W[3]];
const N=Array.from({length:6*q},()=>[]);
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let i=0;i<q;i++){const u=q*a+i,v=q*(b+3)+P[3*a+b][i];N[u].push(v);N[v].push(u);}
if(N.some(P=>P.length!==3))throw Error('wrong lift degree');
let g=Infinity;
for(let u=0;u<N.length;u++){const p=Array(N.length).fill(-1),d=p.slice(),Q=[u];d[u]=0;for(let i=0;i<Q.length;i++){const v=Q[i];for(let w of N[v]){if(d[w]<0){d[w]=d[v]+1;p[w]=v;Q.push(w);}else if(p[v]!==w&&p[w]!==v)g=Math.min(g,d[v]+d[w]+1);}}}
if(g!==8)throw Error('lift girth wrong');
const E=Array.from({length:9},(_,i)=>[Math.floor(i/3),3+i%3]);if(literal(6,E,q,P)!==8910)throw Error('six count');
const M=[0,0,0,0,1,2,0,3,6],forms=[[[0,1],[3,-1],[4,1],[1,-1]],[[0,1],[3,-1],[5,1],[2,-1]],[[1,1],[4,-1],[5,1],[2,-1]],[[0,1],[6,-1],[7,1],[1,-1]],[[3,1],[6,-1],[7,1],[4,-1]],[[1,1],[7,-1],[6,1],[3,-1],[5,1],[2,-1]],[[0,1],[6,-1],[7,1],[4,-1],[5,1],[2,-1]],[[0,1],[6,-1],[8,1],[2,-1]],[[1,1],[4,-1],[3,1],[6,-1],[8,1],[2,-1]],[[3,1],[6,-1],[8,1],[5,-1]],[[0,1],[6,-1],[8,1],[5,-1],[4,1],[1,-1]],[[1,1],[7,-1],[8,1],[2,-1]],[[0,1],[3,-1],[4,1],[7,-1],[8,1],[2,-1]],[[0,1],[3,-1],[5,1],[8,-1],[7,1],[1,-1]],[[4,1],[7,-1],[8,1],[5,-1]]];
let vals=forms.map(C=>C.reduce((a,[e,s])=>a+M[e]*s,0));
if(vals.some(x=>x===0||Math.abs(x)>6))throw Error('large-shift witness');
return {g,proper:8910,cycleCount:vals.length,maxAbs:Math.max(...vals.map(Math.abs)),minAbs:Math.min(...vals.map(Math.abs))};
})());
