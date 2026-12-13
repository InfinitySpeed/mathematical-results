
function graph(p){
 const A=[],id=new Map(),f=x=>(x%p+p)%p;
 const key=(a,b,c)=>(a*p+b)*p+c;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)if((a||b||c)&&!f(a*a+b*b+c*c-a*b*c)){id.set(key(a,b,c),A.length);A.push([a,b,c]);}
 const N=A.map(([a,b,c],i)=>[[f(b*c-a),b,c],[a,f(a*c-b),c],[a,b,f(a*b-c)]].map(t=>id.get(key(...t))).filter(j=>j!==i));
 return {p,A,N};
}
function cycleList(N,L){
 const f=new Set(),out=[];
 for(let a=0;a<N.length;a++){
  const stack=[a],seen=new Set([a]);
  const dfs=x=>{for(const j of N[x]){
    if(j===a&&stack.length>=3&&stack[1]<x){out.push(stack.slice());}
    if(j<=a||seen.has(j)||stack.length>=L)continue;
    seen.add(j);stack.push(j);dfs(j);stack.pop();seen.delete(j);
  }};dfs(a);
 }
 return out;
}
function rotation(G){
 const {N}=G,A=[],D=[];
 N.forEach((n,u)=>{D.push(A.length);for(const v of n)A.push([u,v]);});
 const P=new Array(A.length),Q=new Array(A.length),X=new Array(A.length);
 A.forEach(([u,v],i)=>{const L=N[v],j=L.indexOf(u);if(j<0)throw Error("adj");P[i]=D[v]+(j+1)%L.length;Q[i]=D[v]+(j+L.length-1)%L.length;X[i]=v;});
 function lengths(s){
  let c=0,F=[],seen=new Uint8Array(A.length);
  for(let i=0;i<A.length;i++)if(!seen[i]){let x=i,L=0;while(!seen[x]){seen[x]=1;L++;x=s[X[x]]?Q[x]:P[x];}F.push(L);c++;}
  return {c,F:F.sort((x,y)=>x-y)};
 }
 return {A,D,P,Q,X,lengths};
}
function hunt(G,restarts=100,steps=2000){
 const {N}=G,R=rotation(G),n=N.length,vars=N.map((v,i)=>[v,i]).filter(x=>x[0].length>2).map(x=>x[1]);
 let rng=9743715,random=()=>{rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)/4294967296;};
 let B={c:0};
 for(let i=0;i<restarts;i++){
  let S=Uint8Array.from(N,()=>random()<0.5?1:0),z=R.lengths(S).c;
  for(let j=0;j<steps;j++){
   const k=vars[random()*vars.length|0];S[k]^=1;
   const q=R.lengths(S),t=.24+(1-j/steps)*1.8;
   if(q.c>=z||random()<Math.exp((q.c-z)/t)){z=q.c;if(z>B.c)B={...q,S:[...S]};}else S[k]^=1;
  }
 }
 return B;
}
module.exports={graph,cycleList,rotation,hunt};
