const check=(x,s)=>{if(!x)throw Error(s||'check')};let seed=26221201;const R=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
function adj(n,E){let A=Array.from({length:n},()=>[]);E.forEach(([a,b],i)=>{A[a].push([b,i]);A[b].push([a,i])});return A;}
function brute(n,E,T,ban){
 let G=adj(n,E),S=new Set;
 for(let a of T){
  function dfs(v,V,P){if(v!==a&&T.has(v)&&ban.get(a)!==v)for(let e of P)S.add(e);
   for(let [w,e] of G[v])if(!(V>>w&1))dfs(w,V|1<<w,[...P,e]);}
  dfs(a,1<<a,[]);
 }
 return S;
}
function blocks(n,E){
 let A=adj(n,E),disc=Array(n).fill(0),lo=disc.slice(),S=[],Q=[],k=0;
 function dfs(v,p){disc[v]=lo[v]=++k;
  for(let [w,id] of A[v])if(id!==p){
    if(!disc[w]){S.push(id);dfs(w,id);lo[v]=Math.min(lo[v],lo[w]);if(lo[w]>=disc[v]){
      let B=[];for(;;){let x=S.pop();if(x===undefined)throw Error();B.push(x);if(x===id)break;}Q.push(B);}
    }else if(disc[w]<disc[v]){S.push(id);lo[v]=Math.min(lo[v],disc[w]);}
  }
 }
 for(let v=0;v<n;v++)if(!disc[v])dfs(v,-1);
 check(Q.flat().length===E.length&&new Set(Q.flat()).size===E.length);
 return Q;
}
function via(n,E,T,ban){
 let B=blocks(n,E),A=adj(n,E),seen=new Set;
 for(let ed of B){let F=new Set(ed),P=[...new Set(ed.flatMap(j=>E[j]))],V=[];
  for(let p of P){let Q=[p],S=new Set(Q),L=T.has(p)?[p]:[];
   for(let i=0;i<Q.length;i++)for(let [x,j] of A[Q[i]])if(!F.has(j)&&!S.has(x)){S.add(x);Q.push(x);if(T.has(x))L.push(x);}
   V.push(L);
  }
  if(V.some((a,i)=>V.slice(i+1).some(b=>a.some(x=>b.some(y=>x!==y&&ban.get(x)!==y)))))ed.forEach(e=>seen.add(e));
 }
 return seen;
}
let ctr={exact:0,random:0,scales:0,positive:0,negative:0,parallel:0};
function bench(n,E,T,ban){
 let a=brute(n,E,T,ban),b=via(n,E,T,ban);
 check(a.size===b.size&&[...a].every(x=>b.has(x)),JSON.stringify({n,E,T:[...T],ban:[...ban],a:[...a],b:[...b]}));
 if(a.size===E.length)ctr.positive++;else ctr.negative++;
}
for(let n=2;n<=5;n++){
 let L=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)L.push([i,j]);
 for(let m=0;m<2**L.length;m++){
  let E=L.filter((_,i)=>m>>i&1);
  for(let t=0;t<2**n;t++){
   let T=new Set(Array.from({length:n},(_,i)=>i).filter(i=>t>>i&1)),U=[...T],ban=new Map;
   if(U.length>=2){ban.set(U[0],U[1]);ban.set(U[1],U[0]);}
   bench(n,E,T,ban);ctr.exact++;
  }
 }
}
for(let it=0;it<2500;it++){
 let n=3+R(6),E=[],S=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(R(4)===0){E.push([i,j,1+R(18)]);if(R(4)===0){E.push([i,j,1+R(18)]);ctr.parallel++;}}
 for(let m=0;m<n;m++)S.push(Array.from({length:R(3)},()=>15+R(5)));
 for(let scale of [1,2,4,8]){
  const T=new Set,ban=new Map, p=[];
  for(let j=0;j<n;j++){
   let X=S[j].slice(1).map(x=>[x,0]);
   for(let k=0;k<E.length;k++){let [a,b,L]=E[k];if((j===a||j===b)&&L*scale>=8)X.push([L*scale,k+1]);}
   if(X.length)T.add(j);p[j]=X;
  }
  for(const [a,b] of E)if(p[a].length===1&&p[b].length===1&&p[a][0][0]<15&&p[a][0][1]===p[b][0][1]){ban.set(a,b);ban.set(b,a);}
  const F=E.filter(x=>x[2]*scale<=7).map(x=>x.slice(0,2));bench(n,F,T,ban);ctr.scales++;
 }
 ctr.random++;
}
for(let n=3;n<=30;n++){
 let E=Array.from({length:n},(_,i)=>[i,(i+1)%n]),T=new Set([0,1]);
 check(via(n,E,T,new Map).size===n);check(!via(n,E,T,new Map([[0,1],[1,0]])).size);
}
console.log(JSON.stringify(ctr));
