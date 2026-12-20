function checks(){
 const R=n=>Array.from({length:n},(_,j)=>j), K=t=>t.slice().sort((a,b)=>a-b).join(",");
 const special=[[0,4,5],[0,3,5],[0,3,4],[0,2,5],[0,1,5],[1,3,4],[1,2,5],[1,2,4]];
 const arc=(a,b,n)=>R(n).filter(x=>((x-a+n)%n)>0&&((x-a+n)%n)<((b-a+n)%n));
 const ears=n=>R(n).map(i=>[i,(i+1)%n,(i+2)%n]);
 const allBooks=(n,es)=>es.flatMap(i=>R(n).filter(v=>v!==i&&v!==(i+1)%n).map(v=>[i,(i+1)%n,v]));
 const uniq=T=>[...new Set(T.map(K))].map(s=>s.split(",").map(Number));
 let checkedPairs=0;
 function safe(T,n){ // orientation signs from points on a parabola, not cyclic arc predicates
  const side=(a,b,c)=>Math.sign((b-a)*(c-a)*(c-b));
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){
    checkedPairs++;
    const shared=T[i].filter(x=>T[j].includes(x));if(shared.length!==1)continue;
    const [a,b]=T[i].filter(x=>x!==shared[0]),[c,d]=T[j].filter(x=>x!==shared[0]);
    if(side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0)return false;
  }return true;
 }
 function require(f,s){if(!f)throw Error(s);}
 let tops=0,mixed=0,pureMixed=0,one=0,coarea=0,local=0;
 for(let n=6;n<=30;n+=2){
  const N=n-4,m=n/2, M=n*(n-2)/2, p=R(m).map(x=>2*x);
  for(let z=0;z<2;z++){
   const H=uniq(allBooks(n,p.map(i=>i+z)));require(H.length===M&&safe(H,n),"top");tops++;
  }
  const C=uniq([...ears(n),...allBooks(n,[0,...R(m-2).map(i=>3+2*i)])]);require(C.length===M-N&&safe(C,n),"pure mixed");pureMixed++;
  if(n>=8){const tail=R(m-3).map(i=>6+2*i), V=R(n-6).map(i=>6+i);
     const H=uniq([...ears(n),...special,...allBooks(n,tail),...V.flatMap(v=>[[0,1,v],[4,5,v]])]);
     require(H.length===M-(n-6)&&safe(H,n),"mixed");mixed++;
  }
  if(n<=16)for(let a=0;a<n;a++)for(let b=a+2;b<n;b++)for(let c=b+2;c<n;c++){
   if(n-c+a<2)continue;
   const core=[a,b,c],Q=new Set();
   for(let j=0;j<3;j++){const v=core[j],w=core[(j+1)%3],y=core[(j+2)%3],i=v-(v%2);
    for(const x of arc(w,y,n))Q.add(K([i,i+1,x]));
   }
   let actual=0;
   for(const t of uniq(allBooks(n,p))) {const bad=!safe([t,core],n);require(bad===Q.has(K(t)),"arc matches");actual+=Number(bad);local++;}
   require(actual===n-3,"lost pages");one++;
  }
 }
 for(const n of [4,6,8]){
  const N=n-4,h=Array(n).fill(0);
  function rec(i){if(i<n){for(let z=0;z<=N;z++){h[i]=z;rec(i+1)}return;}
    let v=0,runs=0,current=0;const down=R(n).map(j=>h[j]>h[(j+1)%n]);
    for(let j=0;j<n;j++){v+=Math.max(0,h[j]-h[(j+1)%n]);if(down[j]&&!down[(j+n-1)%n])runs++;}
    for(let t=1;t<=N;t++)for(let j=0;j<n;j++)if(h[j]>=t&&h[(j+1)%n]<t)current++;
    require(v===current&&v<=N*runs&&runs<=n/2,"coarea");
    if(N>0&&v===n*N/2)require(h.every((x,j)=>x===(j%2===0?h[0]:N-h[0]))&&(h[0]===0||h[0]===N),"exact");
    coarea++;
  }rec(0);
 }
 return {tops,mixed,pureMixed,one,coarea,local,checkedPairs};
}
function literal(n){
const T=[], e=(x,y)=>(y-x+n)%n===1||(x-y+n)%n===1;
let ears=0;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
 const z=[[a,b],[b,c],[c,a]].filter(([x,y])=>e(x,y));
 if(z.length===2){ears++;continue;}
 T.push({a:[a,b,c],p:z.length?((z[0][0]+1)%n===z[0][1]?z[0][0]:z[0][1])%2:2});
}
const bit=i=>1n<<BigInt(i), adj=T.map(()=>0n), lookup=new Map(T.map((_,i)=>[bit(i),i]));
const between=(a,x,b)=>(x-a+n)%n<(b-a+n)%n;
for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){
 const u=T[i].a,w=T[j].a,X=u.filter(x=>w.includes(x));let safe=true;
 if(X.length===1){const [a,b]=u.filter(x=>x!==X[0]),[c,d]=w.filter(x=>x!==X[0]);safe=between(a,c,b)===between(a,d,b);}
 if(safe){adj[i]|=bit(j);adj[j]|=bit(i);}
}
const all=bit(T.length)-1n; let best=Math.max(0,(n/2-1)*(n-4)),nodes=0,ties=0,bad=0,witness=null;
const cap=n*(n-4)/2;
function expand(P,s,par,seq=[]){
 nodes++;
 if(par===3 || par>=4){if(s>best){best=s;witness=seq.map(i=>T[i]);}}
 if(s===cap){ties++;if(par===3||par>=4)bad++;return;}
 let Q=P,color=0,V=[],C=[];
 while(Q){color++;let A=Q;
 while(A){let x=A&-A,i=lookup.get(x);V.push(i);C.push(color);Q^=x;A=(A^x)&~adj[i];}}
 for(let j=V.length-1;j>=0;j--){
  if(s+C[j]<cap && s+C[j]<=best)return;
  const i=V[j],x=bit(i);expand(P&adj[i],s+1,par|(1<<T[i].p),[...seq,i]);P^=x;
 }
}
expand(all,0,0);
return {n,nodes,ties,bad,nonalignedDeficit:cap-best,ears,witness};
}
console.log(JSON.stringify({geometry:checks(),independent:[6,8,10].map(literal)},null,2));
