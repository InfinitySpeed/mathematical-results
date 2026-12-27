'use strict';
const result = (function(){
let seed=876231;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
function newG(n){return Array.from({length:n},()=>new Set())}
function add(g,a,b){g[a].add(b);g[b].add(a)}
function path(g,a,b,L,ban=new Set()){function dfs(v,d,seen){if(d===0)return v===b;if(v===b)return false;for(let w of g[v])if(!(seen&(1<<w))&&!ban.has(w))if(dfs(w,d-1,seen|(1<<w)))return true;return false}return dfs(a,L,1<<a)}
function sat(g){for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){if(g[i].has(j)){g[i].delete(j);g[j].delete(i);const p=path(g,i,j,6);add(g,i,j);if(p)return false}else if(!path(g,i,j,6))return false;}return true}
function classify(g){let n=g.length, X=new Set(),Y=new Set(),Z2=new Set(),C=new Set(),B=new Set(),D=new Set();for(let i=0;i<n;i++)if(g[i].size===1){X.add(i);Y.add([...g[i]][0])}for(let i=0;i<n;i++){if(Y.has(i)){if(g[i].size===3)B.add(i);else if(g[i].size>=4)D.add(i);else throw Error('Y')}else if(!X.has(i)){if(g[i].size===2)Z2.add(i);else if(g[i].size>=3)C.add(i);else throw Error('Z')}}
let threads=[],seen=new Set();for(let v of Z2){if(seen.has(v))continue;let comp=[],Q=[v];seen.add(v);while(Q.length){let u=Q.pop();comp.push(u);for(let w of g[u])if(Z2.has(w)&&!seen.has(w)){seen.add(w);Q.push(w)}}let ends=[];for(let u of comp)for(let w of g[u])if(!Z2.has(w))ends.push(w);if(ends.length!==2||ends.some(w=>!C.has(w)))throw Error('ends');threads.push({comp,ends,L:comp.length+1})}
let long=new Set(),q=0,y=0,z=0;
for(let i of C)for(let j of g[i]){if(C.has(j)&&i<j)q++;if(D.has(j))y++}
for(let i of D)for(let j of g[i])if(D.has(j)&&i<j)z++;
let lengths=[0,0,0,0,0,0,0,0];for(let th of threads){if(th.L>7)throw Error('too long');lengths[th.L]++;if(th.L>=5)for(let v of th.ends){if(long.has(v))throw Error('matching');long.add(v)}if(th.L>=5&&th.ends[0]===th.ends[1])throw Error('loop');if(th.L>=5){let [a,b]=th.ends;let l=8-th.L;if(!path(g,a,b,l,new Set(th.comp)))throw Error('alternate length');if(th.L===6)for(let w of g[a])if(g[b].has(w)&&B.has(w))throw Error('forbidden leaf support');}}
let a=Z2.size,b=B.size,c=C.size,d=D.size,e=g.reduce((s,G)=>s+G.size,0)/2,x=e-n,t=threads.length;
if(2*a>6*t+6*q+3*y)throw Error('charge bound');
if(17*x<2*n+2.5*d-8-1e-7)throw Error('dual bound');
if(2*x<c+d||x<a/3+b-c+d/2-1e-7||6*x<n-b-d-8-1e-7)throw Error('component bound');
return {n,e,a,b,c,d,t,q,y,z,lengths}
}
function H(t,r){let n=6+3*t+r,g=newG(n);for(let U of [[0,1,2,3],[2,3,4,5]])for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!(U[i]===2&&U[j]===3))add(g,U[i],U[j]);for(let l=0;l<t;l++){let u=6+3*l;add(g,0,u);add(g,u,u+1);add(g,u+1,u+2);add(g,u+2,1)}for(let i=0;i<r;i++)add(g,4+i,6+3*t+i);return g}
let results={}; 
for(let L=5;L<=7;L++){let count=0,nfull=0,one=null,tryCount=0;for(let core=4;core<=7;core++){for(let rep=0;rep<120;rep++){let n=core+L-1,g=newG(n);let p=[0,...Array.from({length:L-1},(_,i)=>core+i),1];for(let i=0;i<L;i++)add(g,p[i],p[i+1]);let edges=[];for(let i=0;i<core;i++)for(let j=i+1;j<core;j++)edges.push([i,j]);for(let j=edges.length-1;j>0;j--){let h=Math.floor(rnd()*(j+1));[edges[j],edges[h]]=[edges[h],edges[j]]}for(let [i,j] of edges)if(!path(g,i,j,6))add(g,i,j);tryCount++;if(!sat(g))continue;nfull++; if(g[0].size>=3&&g[1].size>=3){let a=classify(g);count++; if(!one)one={n,edges:g.flatMap((ns,i)=>[...ns].filter(j=>i<j).map(j=>[i,j])),a}}}}results[L]={tryCount,nfull,count,one}}
return results;
})();
console.log(JSON.stringify(result));
