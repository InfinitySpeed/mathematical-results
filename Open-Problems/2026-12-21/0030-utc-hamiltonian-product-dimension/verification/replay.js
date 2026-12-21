
const assert=(x,s)=>{if(!x)throw Error(s)};
const path=n=>Array.from({length:n-1},(_,i)=>[i,i+1]);
const ce=n=>[...path(n),[n-1,0]];
function dsu(n){let a=Array.from({length:n},(_,i)=>i);
 function F(x){while(a[x]!==x){a[x]=a[a[x]];x=a[x]}return x}
 return (x,y)=>{x=F(x);y=F(y);if(x===y)return false;a[x]=y;return true};
}
function tree(n,edges,first=[]){let add=dsu(n),r=[];for(const e of [...first,...edges])if(add(...e))r.push(e);
 assert(r.length===n-1,'disconnected'); return r;
}
function color(n,edges,k,pre=[]){
 let a=Array.from({length:n},()=>[]),used=Array.from({length:n},()=>new Set());
 let c=Array(edges.length).fill(-1);
 edges.forEach(([x,y],i)=>{a[x].push([y,i]);a[y].push([x,i]);});
 function set(i,j){const [x,y]=edges[i];assert(!used[x].has(j)&&!used[y].has(j),'collision');used[x].add(j);used[y].add(j);c[i]=j;}
 pre.forEach(([i,j])=>set(i,j));
 let q=[[0,-1]];for(let p=0;p<q.length;p++){let [x,parent]=q[p];for(const [y,i] of a[x])if(y!==parent){if(c[i]<0){let j=0;while(used[x].has(j)||used[y].has(j))j++;assert(j<k,'palette');set(i,j);} q.push([y,x]);}}
 return c;
}
function prod(n,A,h,H){
 return [...A.flatMap(([u,v])=>Array.from({length:h},(_,j)=>[u*h+j,v*h+j])),
 ...H.flatMap(([x,y])=>Array.from({length:n},(_,u)=>[u*h+x,u*h+y]))];
}
const key=(u,v)=>u<v?u+':'+v:v+':'+u;
function splice(C,h,T,pre){
 const n=C.length, k=color(h,T,n,pre), m=new Map();
 function add(u,v){assert(!m.has(key(u,v)),'duplicate');m.set(key(u,v),[u,v]);}
 for(let i=0;i<n;i++)for(let j=0;j<h;j++)add(C[i]*h+j,C[(i+1)%n]*h+j);
 for(let i=0;i<T.length;i++){let [s,t]=T[i],x=C[k[i]],y=C[(k[i]+1)%n];
  assert(m.delete(key(x*h+s,y*h+s))&&m.delete(key(x*h+t,y*h+t)),'splice edge absent');add(x*h+s,x*h+t);add(y*h+s,y*h+t);
 }
 return m;
}
function literal(n,A,h,H,E){
 const a=Array.from({length:n*h},()=>[]), A0=new Set(A.map(e=>key(...e))), H0=new Set(H.map(e=>key(...e)));
 assert(E.length===n*h,'edge count');
 for(const [x,y] of E){let u=Math.floor(x/h),v=Math.floor(y/h),s=x%h,t=y%h;
  assert(x!==y&&(u===v?H0.has(key(s,t)):s===t&&A0.has(key(u,v))),'literal nonedge');a[x].push(y);a[y].push(x);}
 assert(a.every(q=>q.length===2),'not 2regular');
 let seen=new Set(),x=0,prev=-1;
 do{assert(!seen.has(x),'short loop');seen.add(x);let y=a[x][0]===prev?a[x][1]:a[x][0];prev=x;x=y;}while(x!==0);
 assert(seen.size===a.length,'not Hamiltonian');return [...seen];
}
let counts={small:0,growth:0,portCases:0,portVertices:0,links:0,formula:0,sat:0,precolorTrees:0};
for(let n=3;n<=28;n++)for(const h of [2,3,4,8]){
 const got=splice(Array.from({length:n},(_,i)=>i),h,path(h),[]);
 literal(n,ce(n),h,path(h),[...got.values()]);counts.small++;
}
for(const a of [2,3,4,5,7,13,35])for(let f=0;f<=8;f++){
 let C=a===2?null:Array.from({length:a},(_,i)=>i),n=a;
 for(let j=0;j<5;j++){
 const h=2+((f>>(j%3))&1);
 const H=path(h),A=C?C.map((v,i)=>[v,C[(i+1)%n]]):path(2);
 const E= C?[...splice(C,h,H,[]).values()]:h===2?[[0,1],[1,3],[3,2],[2,0]]:[[0,1],[1,2],[2,5],[5,4],[4,3],[3,0]];
 const next=literal(n,A,h,H,E);if(!C||n<45){C=next;n*=h;}
 counts.growth++;
 }
}
let seed=487113;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
for(let rep=0;rep<150;rep++){
 const g=2+random(13),Cs=[],A=[],edges=[],lens=Array.from({length:g},()=> 8+random(10));
 let n=0;for(const s of lens){const C=Array.from({length:s},(_,j)=>n+j);n+=s;Cs.push(C);C.forEach((v,j)=>A.push([v,C[(j+1)%s]]));}
 for(let i=1;i<g;i++){let j=rep%5===0?0:random(i);const u=Cs[j][random(lens[j])],v=Cs[i][random(lens[i])];edges.push([j,i,u,v]);A.push([u,v]);}
 const D=Math.max(...Cs.map((_,x)=>edges.filter(e=>e[0]===x||e[1]===x).length));
 const d=Math.max(2,1+Math.ceil(Math.log2(D))), h=1<<d;
 let H=[];for(let x=0;x<h;x++)for(let b=0;b<d;b++)if(!(x>>b&1))H.push([x,x^(1<<b)]);
 const ports=H.filter(([x,y])=>y===x+1).slice(0,D),T=tree(h,H,ports);
 let B=new Map(),pre=Cs.map(()=>[]),colors=color(g,edges,D,[]);
 for(let i=0;i<edges.length;i++){
  const [x,y,u,v]=edges[i],k=colors[i],j=T.findIndex(e=>e===ports[k]);
  pre[x].push([j,Cs[x].indexOf(u)]);pre[y].push([j,Cs[y].indexOf(v)]);
 }
 for(let i=0;i<g;i++)for(const [k,e] of splice(Cs[i],h,T,pre[i])){assert(!B.has(k),'disjoint factors');B.set(k,e);}
 for(let i=0;i<edges.length;i++){
 const [x,y,u,v]=edges[i],[a,b]=ports[colors[i]];
 assert(B.delete(key(u*h+a,u*h+b))&&B.delete(key(v*h+a,v*h+b)),'port missing');
 B.set(key(u*h+a,v*h+a),[u*h+a,v*h+a]);B.set(key(u*h+b,v*h+b),[u*h+b,v*h+b]);
 }
 literal(n,A,h,H,[...B.values()]);counts.portCases++;counts.links+=edges.length;counts.portVertices+=n*h;
}
const ceil2=x=>Math.ceil(Math.log2(x));
function param(m,B){
 const D=Math.ceil(Math.sqrt(m))+2,L=Math.max(2,ceil2(B)), W=Math.max(3*m,3*B);
 const R=1+ceil2(L*(D+2)*W);return {B,D,L,R,total:L+R};
}
for(let m=2;m<=100001;m++){
 const ell=ceil2(m),p=param(m,16*ell*(Math.ceil(Math.sqrt(m))+2));
 assert(p.B>=p.R*p.D+1,'degree bound');assert(p.total<=6*ell+15,'coarse total');
 if(m<=4000) for(let d=1;d<m;d++)if(d>Math.ceil(Math.sqrt(m))) assert(Math.floor(m/(d+1))<=Math.ceil(Math.sqrt(m)),'Win arithmetic');
 counts.formula++;
}

function layerTree(n,A,h,H){
 const delta=Math.max(...Array.from({length:h},(_,x)=>H.filter(e=>e.includes(x)).length));
 assert(n>=delta,'label gate');
 const c=color(h,H,delta);
 return [...A.flatMap(([u,v])=>Array.from({length:h},(_,j)=>[u*h+j,v*h+j])),
    ...H.map(([a,b],i)=>[c[i]*h+a,c[i]*h+b])];
}
function leafTree(n,A,h,H){
 let deg=Array(h).fill(0);for(const [x,y] of H){deg[x]++;deg[y]++;}
 const x=deg.findIndex(x=>x===1),y=H.find(e=>e.includes(x)).find(t=>t!==x);
 const labs=Array.from({length:h},(_,i)=>i).filter(i=>i!==x);
 const rem=H.filter(e=>!e.includes(x)).map(e=>e.map(v=>labs.indexOf(v)));
 const base=layerTree(n,A,h-1,rem).map(e=>e.map(v=>Math.floor(v/(h-1))*h+labs[v%(h-1)]));
 const ports=Array.from({length:n},(_,i)=>[i*h+x,i*h+y]);
 return {T:[...ports,...base],ports};
}
for(let z=0;z<80;z++){
 let n1=3+random(7),n2=3+random(7),h=2+random(7);
 const randtree=n=>Array.from({length:n-1},(_,i)=>[i+1,random(i+1)]);
 let A=randtree(n1),B=randtree(n2),H=randtree(h);
 if(Math.max(...Array.from({length:n2},(_,x)=>B.filter(e=>e.includes(x)).length))>n1)B=path(n2);
 const X=layerTree(n1,A,n2,B), K=leafTree(n1*n2,X,h,H);
 const D=Math.max(...[A,B,H].map(E=>Math.max(...Array.from({length:10},(_,i)=>E.filter(e=>e.includes(i)).length))));
 const degrees=new Int32Array(n1*n2*h);
 const add=dsu(degrees.length);for(const [u,v]of K.T){assert(add(u,v),'not a tree');degrees[u]++;degrees[v]++;}
 assert(K.T.length===degrees.length-1,'not spanning'); assert(Math.max(...degrees)<=D+3,'port tree degree');
 assert(K.ports.every(([u,v])=>degrees[u]===1),'ports not leaf'); counts.precolorTrees++;
}
for(const d of [3,5,7,9,13,17,25,33,49,65]){
 const h=d+2,n=1+d*h,A=[];
 for(let i=0;i<d;i++){
  const p=1+i*h; A.push([0,p]);
  for(let u=0;u<h;u++)for(let v=u+1;v<h;v++)
   if(!(u===0&&v<=2)&&!(u>=3&&u%2===1&&v===u+1))A.push([p+u,p+v]);
 }
 const degree=new Int32Array(n);for(const [x,y] of A){degree[x]++;degree[y]++;}
 assert(degree.every(t=>t===d)&&n===(d+1)**2,'primitive regular family');
 for(let r=0;2**r<d;r++){
    const q=2**r, add=dsu(n*q);
    let edges=0;
    for(const [x,y] of A)if(x&&y)for(let j=0;j<q;j++)if(add(x*q+j,y*q+j)) edges++;
    for(let i=1;i<n;i++)for(let j=0;j<q;j++)for(let b=0;b<r;b++)if(!(j>>b&1)&&add(i*q+j,i*q+(j^(1<<b))))edges++;
    assert((n-1)*q-edges===d&&q<d,'toughness witness'); counts.sat++;
 }
}
function best(m){
 const D=Math.ceil(Math.sqrt(m))+2;let B=4;
 while(true){let p=param(m,B);const b=D*p.R+1;if(B>=b)return p;B=b;}
}
const samples=[10,100,1000,10000,1000000].map(m=>[m,best(m)]);
const extra={lower:counts.sat,leafTrees:counts.precolorTrees};
console.log(JSON.stringify({counts,samples,extra}));
