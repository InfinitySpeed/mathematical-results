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
function literalSat(g){let n=g.length;let covered=Array.from({length:n},()=>new Uint8Array(n));for(let a=0;a<n;a++){function walk(u,steps,seen){if(!steps){covered[a][u]=1;return}for(let v of g[u])if(!(seen&(1<<v)))walk(v,steps-1,seen|(1<<v));}walk(a,6,1<<a);}
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(covered[a][b]===+g[a].has(b))return false;return true}
function boundCheck(g){let n=g.length;let X=new Set(),Y=new Set();for(let v=0;v<n;v++)if(g[v].size===1){X.add(v);Y.add([...g[v]][0])}
let deg=g.map((ns,i)=>[...ns].filter(v=>!X.has(v)).length),B=new Set([...Y].filter(v=>g[v].size===3)),D=new Set([...Y].filter(v=>g[v].size>=4)),C=new Set(g.map((_,i)=>i).filter(v=>!X.has(v)&&!Y.has(v)&&g[v].size>=3));let gg=[...C].reduce((s,v)=>s+g[v].size-3,0)+[...D].reduce((s,v)=>s+g[v].size-4,0);const coreNodes=g.map((_,i)=>i).filter(i=>!X.has(i));
for(let M of [4,5,6,7,10,33]){
let H=new Set(coreNodes.filter(v=>deg[v]>=M)),eH=0,gLo=0;for(let h of H)eH+=deg[h];for(let v of [...C,...D])if(!H.has(v))gLo+=deg[v]-3;
let B1=[...B].filter(v=>[...g[v]].some(w=>H.has(w))),B0=[...B].filter(v=>!B1.includes(v));
const near2=(v)=>{let map=new Map();for(let u of g[v])if(!X.has(u)&&!H.has(u))for(let h of g[u])if(H.has(h))map.set(h,u);return map;};
let h0=B0.length?new Set(near2(B0[0]).keys()):new Set(),good=0,bad={},far=0,primary=[],secondary=[],B1edges=[];
for(let v of B1)B1edges.push([[...g[v]].find(w=>H.has(w)),v]);
for(let v of B0){let m=near2(v);if(![...m.keys()].some(h=>h0.has(h))){far++;continue};let hs=[...m.keys()];if(hs.length>=2){primary.push([hs[0],m.get(hs[0]),v,2],[hs[1],m.get(hs[1]),v,1]);good++;continue}
let h=hs[0],u=m.get(h),route=null;for(let z of g[v])if(!X.has(z)&&!H.has(z))for(let w of g[z])if(w!==v&&!H.has(w)&&!X.has(w)&&g[w].has(h)){route=[h,w,z,v];break}
if(route){primary.push([h,u,v,2]);secondary.push(route);good++}else{bad[h]=(bad[h]||0)+1}}
let badCount=Object.values(bad).reduce((s,x)=>s+x,0);if(3*(good+B1.length)>4*eH+4*gLo+3*H.size)throw Error('capacity');
let c4=1+2*(1+(M-2)+(M-2)**2+(M-2)**3);let c5=1+2*(1+(M-2)+(M-2)**2+(M-2)**3+(M-2)**4);
if(far>c4||Object.values(bad).some(v=>v>c5))throw Error('bad sectors');
if(3*B.size>(4+15/(M-3))*gg+3*(c4+2*(M-2)*c5)+1e-7)throw Error('refined b bound');
if(B.size+D.size>3*gg+281)throw Error('total Y');
}
if(29*(g.reduce((s,ns)=>s+ns.size,0)/2-n)<4*n-462)throw Error('finite bound');
}
let checks=0,pairs=0,Bmax=0;
for(let t=1;t<=2;t++)for(let r=0;r<=2;r++){let g=H(t,r);if(!literalSat(g))throw Error('literal H');boundCheck(g);checks++;pairs+=g.length*(g.length-1)/2;}
for(let rep=0;rep<110;rep++){let n=7+rep%7,g=newG(n),edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);for(let j=edges.length-1;j>0;j--){let k=Math.floor(rnd()*(j+1));[edges[j],edges[k]]=[edges[k],edges[j]]}for(let [i,j] of edges)if(!path(g,i,j,6))add(g,i,j);if(!literalSat(g))throw Error('literal random');boundCheck(g);checks++;pairs+=n*(n-1)/2;}
for(let L=5;L<=7;L++)for(let r=0;r<50;r++){let core=4+r%3,n=core+L-1,g=newG(n),p=[0,...Array.from({length:L-1},(_,i)=>core+i),1];for(let i=0;i<L;i++)add(g,p[i],p[i+1]);let edges=[];for(let i=0;i<core;i++)for(let j=i+1;j<core;j++)edges.push([i,j]);for(let j=edges.length-1;j>0;j--){let k=Math.floor(rnd()*(j+1));[edges[j],edges[k]]=[edges[k],edges[j]]}for(let [a,b] of edges)if(!path(g,a,b,6))add(g,a,b);if(!literalSat(g))continue;boundCheck(g);checks++;pairs+=n*(n-1)/2;}
return {checks,pairs,thresholdChecks:checks*6};
})();
console.log(JSON.stringify(result));
