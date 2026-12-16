const pow=x=>x>0&&(x&(x-1))===0, check=(x,s)=>{if(!x)throw Error(s)};
function parts(n,gs){const id=Array(n).fill(-1),Q=[];for(let i=0;i<n;i++)if(id[i]<0){let a=[i];id[i]=Q.length;for(let j=0;j<a.length;j++)for(let g of gs){let v=g[a[j]];if(id[v]<0){id[v]=Q.length;a.push(v);}}Q.push(a);}return [id,Q];}
function edgeOrbits(n,gs,include=(i,j)=>true){const seen=new Set(),ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(include(i,j)&&!seen.has(i*n+j)){
let q=[[i,j]];seen.add(i*n+j);for(let z=0;z<q.length;z++)for(let g of gs){let [a,b]=q[z].map(x=>g[x]).sort((a,b)=>a-b),k=a*n+b;if(!seen.has(k)){seen.add(k);q.push([a,b]);}}ed.push(q);
}return ed;}
function dyadic(n,E){let A=Array.from({length:n},()=>[]);for(let [u,v] of E){A[u].push(v);A[v].push(u);}
 for(let len=4;len<=n;len*=2)for(let s=0;s<n;s++){
 function walk(v,used,d){if(d===len)return A[v].includes(s);for(let w of A[v])if(w>s&&!(used&(1n<<BigInt(w)))&&walk(w,used|(1n<<BigInt(w)),d+1))return true;return false;}
 if(walk(s,1n<<BigInt(s),1))return len;
 }return 0;
}
function cycles2(n,E){const A=Array.from({length:n},()=>[]);for(let [u,v] of E){A[u].push(v);A[v].push(u);}check(A.every(x=>x.length===2),"ladder not 2-regular");
 const S=new Set(),C=[];for(let v=0;v<n;v++)if(!S.has(v)){let u=v,p=-1,k=0;do{S.add(u);k++;let j=A[u][0]===p?A[u][1]:A[u][0];p=u;u=j;}while(u!==v);C.push(k);}return C;
}
let states=0,cross=0,inside=0,paths=0,bad=0,distinct=0,both=0,C={};
function audit(n,gs,all,reps){
 const [id,Q]=parts(n,gs), O=edgeOrbits(n,gs);check(Q.every(x=>pow(x.length)),"not a 2-action");
 for(let i=0;i<(all?2**O.length:reps);i++){
  let bits=all?i:0n;if(!all)for(let j=0;j<O.length;j++)if(rng()%(i%4+2)===0)bits|=1n<<BigInt(j);
  const E=O.filter((_,k)=>BigInt(bits)&(1n<<BigInt(k))).flat();states++;
  for(let a=0;a<Q.length;a++)for(let b=a;b<Q.length;b++){
   let f=E.filter(([x,y])=>Math.min(id[x],id[y])===a&&Math.max(id[x],id[y])===b);if(!f.length)continue;
   let V=a===b?Q[a]:Q[a].concat(Q[b]),L=new Map(V.map((x,j)=>[x,j])),h=f.map(e=>e.map(x=>L.get(x)));
   let violates=a===b?2*f.length>V.length:f.length>Math.max(Q[a].length,Q[b].length);
   if(a===b)inside++;else cross++;
   if(violates){let w=dyadic(V.length,h);check(w,"orbital certificate failed");bad++;C[w]=(C[w]||0)+1;
    if(a!==b){let eor=edgeOrbits(n,gs,(x,y)=>E.some(([u,v])=>x===u&&y===v)&&Math.min(id[x],id[y])===a&&Math.max(id[x],id[y])===b);if(eor.length>1)distinct++;else both++;}
   }
  }
 }
}
let seed=18248497;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed^(seed>>>16);}
function cyclic(sizes){let n=0,G=[];for(let s of sizes){for(let j=0;j<s;j++)G.push(n+(j+1)%s);n+=s;}return [n,[G]];}
function xor(sizes){let n=0,G=[[],[],[]];for(let i=0;i<sizes.length;i++){let s=sizes[i];for(let j=0;j<s;j++)for(let k=0;k<3;k++)G[k].push(n+(j^((2**((k+i)%3))&(s-1))));n+=s;}return [n,G];}
for(const sizes of [[2],[4],[8],[2,2],[4,2],[4,4],[8,2],[2,2,2],[4,1,1],[2,1,1,1],[1,1,1,1,1],[8,4,2],[4,4,4],[8,8],[8,8,2]]){
 for(let f of [cyclic,xor]){let [n,G]=f(sizes);let k=edgeOrbits(n,G).length;audit(n,G,k<=10,128);}
}
for(const s of [2,4,8,16])for(const d of [1,2,3,5,7])for(let a=1;a<s;a++)for(let b=1;b<s;b++){
 let E=[];for(let u=0;u<s;u++){if(u<(u^a))E.push([u,u^a]);if(u<(u^b))E.push([d*s+u,d*s+(u^b)]);for(let j=0;j<d;j++)E.push([j*s+u,(j+1)*s+u]);}
 let z=cycles2((d+1)*s,E),factor=a===b?2:4;check(z.every(k=>k===factor*(d+1)),"marked path lift");if(pow(d+1))check(z.every(pow),"dyadic marked path");paths++;
}
let dihedral=0, multipliers=new Set();
for(let m of [2,4,8,16])for(let d of [1,2,3,7])for(let a=0;a<m;a++)for(let b=0;b<m;b++){
 const s=2*m, E=[],gcd=(x,y)=>y?gcd(y,x%y):x;
 function shift(u,k){const j=u%m,t=u>=m?1:0;return ((j+(t?-k:k)+m)%m)+(1-t)*m;}
 for(let u=0;u<s;u++){if(u<shift(u,a))E.push([u,shift(u,a)]);if(u<shift(u,b))E.push([d*s+u,d*s+shift(u,b)]);for(let j=0;j<d;j++)E.push([j*s+u,(j+1)*s+u]);}
 let ex=(2*m/gcd(m,Math.abs(a-b)))*(d+1);
 check(cycles2((d+1)*s,E).every(x=>x===ex),"dihedral endpoint factor");multipliers.add(ex/(d+1));dihedral++;
}
console.log(JSON.stringify({dihedral, multipliers:[...multipliers].sort((a,b)=>a-b),states,cross,inside,bad,distinct,singleBiregular:both,dyadicLengths:C,paths}));
