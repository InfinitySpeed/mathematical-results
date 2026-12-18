
function make(){
 const G=new Map,J=new Map,T=new Map,Z=new Map,M=new Map;
 function graph(n,e){let A=Array.from({length:n},()=>[]);for(let [x,y] of e){A[x].push(y);A[y].push(x)}return A;}
 function lengths(A){function go(v,s,d){if(d===4)return 4;let m=d;for(let u of A[v])if(!s.includes(u))m=Math.max(m,go(u,[...s,u],d+1));return m}return A.map((_,i)=>go(i,[i],0));}
 function code(n,e,A){
  if(n<=4){let best=999,q=0;function p(S){if(S.length===n){let t=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[S[i]].includes(S[j]))t|=1<<k;if(t<best){best=t;q=S.slice()}return}for(let i=0;i<n;i++)if(!S.includes(i))p([...S,i]);}p([]);return {id:n+':'+best,n,e:e.map(([u,v])=>[q.indexOf(u),q.indexOf(v)])};}
  let D=A.map(a=>a.length).sort((a,b)=>b-a), id,e2=[];
  if(e.length===n){id='t:'+n;for(let i=1;i<n;i++)e2.push([0,i]);e2.push([1,2]);}
  else if(D[1]===1){id='s:'+n;for(let i=1;i<n;i++)e2.push([0,i]);}
  else {if(D[2]!==1||D[0]+D[1]!==n)throw Error('tree '+D);id='d:'+D[0]+':'+D[1];e2.push([0,1]);for(let i=0;i<D[0]-1;i++)e2.push([0,i+2]);for(let i=D[0]+1;i<n;i++)e2.push([1,i]);}
  if(id[0]==='t'||id[0]==='s'){const z=id[0];id=z.toUpperCase();e2=[[0,1],[0,2],[0,3],[0,4]];if(z==='t')e2.push([1,2]);return {id,n:5,e:e2};}
  if(D[1]===2)return {id:'D',n:5,e:[[0,1],[0,2],[0,3],[1,4]]};
  return {id:'U',n:6,e:[[0,1],[0,2],[0,3],[1,4],[1,5]]};
 }
 function register(n,e,A=graph(n,e)){let a=code(n,e,A);if(!G.has(a.id)){G.set(a.id,a);a.L=lengths(graph(a.n,a.e));let v=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i].includes(j))for(let k=j+1;k<n;k++)if(A[i].includes(k)&&A[j].includes(k))v++;Z.set(a.id,v);}return a.id}
 const root=register(1,[]), frozen='4:63';
 function internal(x){if(T.has(x))return T.get(x);let {n,e}=G.get(x),A=graph(n,e),opts=new Set;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!A[i].includes(j)){let f=[...e,[i,j]],B=graph(n,f);if(lengths(B).every(x=>x<4))opts.add(register(n,f,B))}T.set(x,[...opts]);return T.get(x);}
 function join(x,y){let key=x+'|'+y;if(J.has(key))return J.get(key);let a=G.get(x),b=G.get(y),n=a.n+b.n,e=[...a.e,...b.e.map(([i,j])=>[i+a.n,j+a.n])],opts=new Set;for(let i=0;i<a.n;i++)for(let j=0;j<b.n;j++)if(a.L[i]+b.L[j]<3)opts.add(register(n,[...e,[i,j+a.n]]));J.set(key,[...opts]);return J.get(key);}
 function solve(S){let key=S.join(',');if(M.has(key))return M.get(key);let max=-1,min=1e9;function step(a){let d=0;let seen=new Set;a=a.filter(x=>{if(x===frozen){d+=4;return false}if(x==='U'||x==='T'){if(x==='T')d++;if(seen.has(x))return false;seen.add(x)}return true}).sort();d-=Number(seen.has('T'));let [p,q]=solve(a);max=Math.max(max,q+d);min=Math.min(min,p+d);}
 for(let i=0;i<S.length;i++){if(i&&S[i-1]===S[i])continue;
 for(let z of internal(S[i]))step([...S.slice(0,i),z,...S.slice(i+1)]);
 for(let j=i+1;j<S.length;j++){if(j>i+1&&S[j-1]===S[j])continue;for(let z of join(S[i],S[j]))step([...S.slice(0,i),...S.slice(i+1,j),...S.slice(j+1),z]);}
 }
 if(max<0)min=max=S.reduce((a,x)=>a+Z.get(x),0);let r=[max,min];M.set(key,r);return r;}
 return {solve:n=>solve(Array(n).fill(root)),data:()=>[M.size,G.size,J.size]};
}
const C=make();for(let n=1;n<=34;n++)console.log(JSON.stringify([n,C.solve(n),C.data()]));
