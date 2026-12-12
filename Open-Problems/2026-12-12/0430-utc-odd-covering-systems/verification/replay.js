function run(){
 const canon=(S)=>{let K=new Set(S.E.filter(([a,b])=>a!==b).map(([a,b])=>Math.min(a,b)*S.n+Math.max(a,b)));return {n:S.n,E:[...K].sort((a,b)=>a-b).map(k=>[(k/S.n)|0,k%S.n])};};
 const C=n=>canon({n,E:Array.from({length:n},(_,i)=>[i,(i+1)%n])});
 const K=n=>({n,E:Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat()});
 const P=n=>({n,E:Array.from({length:n-1},(_,i)=>[i,i+1])});
 const S=n=>({n,E:Array.from({length:n-1},(_,i)=>[0,i+1])});
 const dis=(A,B)=>({n:A.n+B.n,E:[...A.E,...B.E.map(e=>e.map(x=>x+A.n))]});
 const join=(A,B)=>canon({n:A.n+B.n,E:[...dis(A,B).E,...Array.from({length:A.n},(_,i)=>Array.from({length:B.n},(_,j)=>[i,A.n+j])).flat()]});
 const add=(A,Q)=>canon({n:A.n,E:[...A.E,...Q]});
 const sub=(A,i)=>{const [u,v]=A.E[i];return canon({n:A.n+1,E:A.E.filter((_,k)=>k!==i).concat([[u,A.n],[v,A.n]])});};
 const rm=(A,i)=>({n:A.n,E:A.E.filter((_,k)=>k!==i)});
 const M=A=>canon({n:2*A.n+1,E:[...A.E,...A.E.flatMap(([u,v])=>[[u,v+A.n],[v,u+A.n]]),...Array.from({length:A.n},(_,i)=>[A.n+i,2*A.n])]});
 const prism=A=>canon({n:2*A.n,E:dis(A,A).E.concat(Array.from({length:A.n},(_,i)=>[i,i+A.n]))});
 const wheel=n=>join(C(n),K(1));
 const pent=canon({n:10,E:[...C(5).E,...Array.from({length:5},(_,i)=>[[i,5+i],[5+i,5+(i+2)%5]]).flat()]});
 const adjacency=(A)=>{const a=Array.from({length:A.n},()=>[]);for(let [u,v] of A.E){a[u].push(v);a[v].push(u);}return a;};
 function iso(X,Y){if(X.n!==Y.n||X.E.length!==Y.E.length)return false;
  const A=adjacency(X),B=adjacency(Y),w=A.map((L,i)=>[i,L.length]).sort((a,b)=>b[1]-a[1]).map(p=>p[0]);
  const m=Array(X.n).fill(-1),used=Array(X.n).fill(false);
  function r(k){if(k===X.n)return true;let u=w[k];for(let v=0;v<X.n;v++)if(!used[v]&&A[u].length===B[v].length){
    let ok=true;for(let i=0;i<k;i++){let p=w[i];if(A[u].includes(p)!==B[v].includes(m[p])){ok=false;break;}}
    if(ok){m[u]=v;used[v]=true;if(r(k+1))return true;used[v]=false;m[u]=-1;}
  }return false;}return r(0);
 }
 function color(G){
  let A=adjacency(G),C=Array(G.n).fill(-1),nodes=0;
  function go(k){nodes++;if(k===G.n)return true;
   let best=-1,mx=-1,H;
   for(let v=0;v<G.n;v++)if(C[v]<0){let s=new Set(A[v].map(u=>C[u]).filter(x=>x>=0));let rank=1000*s.size+A[v].length;
    if(s.size===3)return false;if(rank>mx){best=v;H=s;mx=rank;}}
   for(let a=0;a<(k?3:1);a++)if(!H.has(a)){C[best]=a;if(go(k+1))return true;C[best]=-1;}
   return false;
  }
  return {ok:go(0),C,nodes};
 }
 function CRT(A){
  const n=A.n+A.E.length, primes=[];
  for(let x=5;primes.length<n;x+=2)if(!Array.from({length:Math.max(0,Math.floor(Math.sqrt(x))-1)},(_,i)=>i+2).some(k=>x%k===0))primes.push(x);
  const P=primes.map(BigInt),Q=P.reduce((a,b)=>a*b,1n);
  const z=P.map(p=>{const b=Q/p;let i=1n;while(b*i%p!==1n)i++;return b*i;});
  let all=z.reduce((a,b)=>a+b,0n)%Q, F=[];
  for(let j=0;j<A.E.length;j++){
    const [u,v]=A.E[j],e=[u,v,A.n+j];
    let a=(all-e.reduce((s,x)=>s+z[x],0n))%Q;if(a<0n)a+=Q;
    let active=P.flatMap((x,i)=>a%x===0n?[i]:[]);if(active.length!==3||!e.every(x=>active.includes(x)))throw Error('wrong CRT incidence');F.push(active);
  }
  return F;
 }
 function fiber(F,n){
  const C=Array(n).fill(7);let nodes=0;
  function pc(s){return (s&1)+((s>>1)&1)+((s>>2)&1);}
  function go(mask){
   nodes++;
   let D=mask.slice(),again=true;
   while(again){again=false;for(const e of F){
    let A=e.map(i=>D[i]),U=[0,0,0];
    for(let a of [1,2,4])if(A[0]&a)for(let b of [1,2,4])if(a!==b&&(A[1]&b)) {
     const c=7^a^b;if(A[2]&c){U[0]|=a;U[1]|=b;U[2]|=c;}
    }
    if(U.some(d=>!d))return false;
    for(let i=0;i<3;i++)if(U[i]!==A[i]){D[e[i]]=U[i];again=true;}
   }}
   let best=-1,score=-1;
   for(let i=0;i<n;i++)if(pc(D[i])>1){
    const l=F.filter(e=>e.includes(i)).length,r=100*(3-pc(D[i]))+l;
    if(r>score){best=i;score=r;}}
   if(best<0)return true;
   for(let a of [1,2,4])if(D[best]&a){let t=D.slice();t[best]=a;if(go(t))return true;}
   return false;
  }
  return {ok:go(C),nodes};
 }
 function test(A,label){
  const F=CRT(A),p=color(A),q=fiber(F,A.n+A.E.length);
  if(p.ok!==q.ok)throw Error(label);
  let ess=0;
  if(!p.ok)for(let i=0;i<A.E.length;i++){
   const k=color(rm(A,i)).ok,w=fiber(F.filter((_,j)=>i!==j),A.n+A.E.length).ok;
   if(k!==w)throw Error('edge deletion');ess+=+k;
  }
  return {A,label,ok:p.ok,ess,direct:p.nodes,crt:q.nodes};
 }
 const stages=[],old=[];
 function take(L){
  const R=[];for(const [label,G] of L){let A=canon(G);if(old.some(x=>iso(A,x.A)))continue;let x=test(A,label);old.push(x);R.push(x);if(R.length===10)break;}
  if(R.length<10)throw Error('did not test 10 distinct cases: '+R.length);
  stages.push(R);
 }
 const w5=wheel(5);
 take([['triangle',C(3)],['square',C(4)],['pentagon',C(5)],['hexagon',C(6)],['K4',K(4)],['K5',K(5)],['K6',K(6)],['K2,3',join(dis(K(1),K(1)),dis(dis(K(1),K(1)),K(1)))],['triangular prism',prism(C(3))],['Petersen',pent]]);
 if(!stages[0].some(o=>!o.ok&&o.ess===6))throw Error('expected critical K4');
 // Add a hub to less obvious bases after complete graphs produced short obstructions.
 take([['even wheel 4',wheel(4)],['odd wheel 5',w5],['odd wheel 7',wheel(7)],['even wheel 8',wheel(8)],['star plus hub',join(S(5),K(1))],['path plus hub',join(P(6),K(1))],['two triangles plus hub',join(dis(C(3),C(3)),K(1))],['chorded pentagon plus hub',join(add(C(5),[[0,2]]),K(1))],['bipartite prism plus hub',join(prism(C(4)),K(1))],['square plus triangle plus hub',join(dis(C(4),C(3)),K(1))]]);
 const crit=stages[1].filter(o=>!o.ok&&o.ess===o.A.E.length);
 if(!crit.some(o=>o.label==='odd wheel 5'))throw Error('odd wheel needed');
 // Break individual tight edges, contrasting rim/spoke mechanisms with other graphs.
 const changes=[];
 for(const a of crit){const A=a.A;let target=a.label;for(let i of [0,1,2,3,5,7,9])if(i<A.E.length)changes.push(['subdivide '+target+' edge '+i,sub(A,i)]);}
 for(const a of stages[0].filter(x=>!x.ok)){for(let i of [0,1])changes.push(['subdivide '+a.label+' edge '+i,sub(a.A,i)]);}
 for(let i=0;i<5;i++){changes.push(['subdivide and chord W5 e'+i,add(sub(w5,i),[[2,6]])]);}
 take(changes);
 // Since breaking edges can restore feasibility, use lifted obstructions with different supports.
 const adapt=stages[2].slice().sort((x,y)=>Number(y.ok)-Number(x.ok)||x.A.n-y.A.n);
 take([['Mycielski pentagon',M(C(5))],['Mycielski square',M(C(4))],['Mycielski triangle',M(C(3))],['Mycielski Petersen',M(pent)],...adapt.map(x=>['Mycielski '+x.label,M(x.A)]),['Mycielski heptagon',M(C(7))]]);
 // Distinguish obstructions under graph products and disconnected gluing.
 const pos=stages[3].filter(o=>o.ok).slice(0,4), neg=stages[3].filter(o=>!o.ok).slice(0,4);
 take([...pos.map(x=>['prism '+x.label,prism(x.A)]),...neg.map(x=>['disjoint tail '+x.label,dis(x.A,P(3))]),...crit.map(x=>['two-layer '+x.label,prism(x.A)]),['two-color support plus edge',join(P(5),K(2))],['separated odd wheel',dis(w5,P(5))],['separated C5',dis(C(5),K(2))]]);
 return stages;
}
console.log(JSON.stringify(run(),null,2));
