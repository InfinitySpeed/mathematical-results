
function independentPW4(target,maxVisited=20000){
 const b=4,L=Math.max(...target)-2;
 const ids=[0,1,2,3],all=[0,1,2,3,4],P=ids.flatMap(i=>ids.slice(i+1).map(j=>[i,j]));
 function perms(A){return A.length?A.flatMap((x,i)=>perms(A.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
 const ps=perms(ids);
 const F=[];
 for(let m=0;m<64;m++){
  const p=ids.slice(),d=[0,0,0,0],j=[];
  const root=a=>p[a]===a?a:root(p[a]);
  let ok=true;for(let i=0;i<6;i++)if(m>>i&1){
   const [u,v]=P[i],a=root(u),b=root(v);p[a]=b;j.push(i);if(a===b||++d[u]>2||++d[v]>2){ok=false;break;}
  }
  if(ok)F.push(j);
 }
 const mm=new Map(F.map((a,i)=>[a.join(),i]));
 const pm=ps.map(p=>[...p,...F.map(f=>4+mm.get(f.map(j=>P.findIndex(([a,b])=>[a,b].includes(p[P[j][0]])&&[a,b].includes(p[P[j][1]]))).sort((a,b)=>a-b).join()))]);
 function graph(n,E){
   let A=Array.from({length:n},()=>[]);for(const [u,v] of E){A[u].push(v);A[v].push(u);}
   return A;
 }
 function hits(A,e){
   const max=Math.max(...target);
   let found=false;const V=A.map(()=>false);V[e]=true;
   function dfs(v,len){
    for(const w of A[v]){
     if(w===e){if(len>=3&&target.includes(len))found=true;}
     else if(!V[w]&&len<max&&!found){V[w]=true;dfs(w,len+1);V[w]=false;}
    }
   }dfs(e,1);return found;
 }
 let reps=[],seen=new Set(),directTransitions=0,depths={},notall=0;
 function consider(A,E,B){
   let sizes=B.map(x=>Math.min(A[x].length,3)), marked=new Set(B);
   let paths=P.map(([i,j])=>{
    const beg=B[i],end=B[j],R=new Map();
    function dfs(v,vis,ell){
     for(const w of A[v])if(w===end){const k=[vis,ell+1].join();if(!R.has(k))R.set(k,[vis,ell+1]);}
     else if(ell+1<L&&!marked.has(w)&&!(vis>>BigInt(w)&1n))dfs(w,vis|(1n<<BigInt(w)),ell+1);
    }
    dfs(beg,0n,0);return [...R.values()];
   });
   let forest=F.map(s=>{
     let mask=0;
     function go(j,U,n){if(j===s.length){mask|=1<<n;return;}for(const [M,w] of paths[s[j]])if(!(U&M)&&n+w<=L)go(j+1,U|M,n+w);}
     go(0,0n,0);return mask;
   });
   let sig=[...sizes,...forest], key=null,best=0;
   for(let j=0;j<pm.length;j++){
    const x=pm[j].map(k=>sig[k]),q=x.map(z=>z.toString(16).padStart(4,'0')).join("");
    if(key===null||q<key){key=q;best=j;}
   }
   if(seen.has(key))return;
   if(reps.length===maxVisited)throw Error("cap");
   seen.add(key);reps.push([A,E,ps[best].map(x=>B[x])]);
   depths[A.length]=(depths[A.length]??0)+1;
 }
 for(let m=0;m<64;m++){
   let E=P.filter((_,i)=>m>>i&1),A=graph(4,E);
   if(ids.some(j=>hits(A,j)))continue;
   consider(A,E,ids);
 }
 for(let i=0;i<reps.length;i++){
    const [A,E,B]=reps[i];let d=A.length;
    if(B.every(v=>A[v].length>=3))return {closed:false,reps:reps.length,n:d,E,B};
    for(let m=0;m<16;m++){
     const C=E.concat(B.filter((_,i)=>m>>i&1).map(v=>[v,d])),G=graph(d+1,C);
     if(hits(G,d))continue;
     const Q=[...B,d];for(const u of Q)if(G[u].length>=3){directTransitions++;consider(G,C,Q.filter(v=>v!==u));}
    }
 }
 return {closed:true,reps:reps.length,directTransitions,depths};
}
 console.log(JSON.stringify(independentPW4([4,8,16])));
