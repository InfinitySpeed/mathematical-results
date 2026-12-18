
const assert=(x)=>{if(!x)throw Error('check')};
function windmill(parts){let b=[...parts].map(()=>[]),E=[],n=1;for(let i=0;i<parts.length;i++){for(let j=0;j<parts[i];j++)b[i].push(n++);let A=[0,...b[i]];for(let u=0;u<A.length;u++)for(let v=u+1;v<A.length;v++)E.push([A[u],A[v]]);}return {n,E,B:b}}
function formula({B},D){let T=D.slice(1).reduce((a,b)=>a+b,0),Z=D.slice(1).filter(x=>x===0).length;return D[0]+2*T+Z+Math.max(0,...B.map(g=>D[0]-1+2*(T-g.reduce((a,v)=>a+D[v],0))-Math.max(0,Math.min(...g.map(v=>D[v]))-1)));}
function oracle({n,E},D,U){
 const M=new Map, A=Array.from({length:n},()=>[]);for(let [a,b] of E){A[a].push(b);A[b].push(a)}
 const W=[];let v=1;for(let i=0;i<n;i++){W.push(v);v*=U+1;}assert(Number.isSafeInteger(v));
 function ok(C,k){if(M.has(k))return M.get(k);if(C.every((c,i)=>c>=D[i])){M.set(k,true);return true;}
 for(let i=0;i<n;i++)if(C[i]>=2)for(let j of A[i]){C[i]-=2;C[j]++;const s=ok(C,k-2*W[i]+W[j]);C[i]+=2;C[j]--;if(s){M.set(k,true);return true}}
 M.set(k,false);return false;}
 return {ok,states:()=>M.size,W}
}
function enumerate(n,s,cb){let C=Array(n).fill(0);function g(i,t){if(i===n-1){C[i]=t;cb([...C]);return}for(let a=0;a<=t;a++){C[i]=a;g(i+1,t-a)}}g(0,s)}
function blocknet(tree,C,D){function node(x){return C[x.v]-D[x.v]+x.b.reduce((a,B)=>{let t=B.reduce((r,y)=>{let v=node(y);return r+(v<0?v:Math.floor(v/2));},0);return a+(t<0?2*t:t);},0);}return node(tree)>=0}
let cases=0, roots=0, states=0, mixed=0;
for(let p of [[1],[2],[4],[1,1],[2,2],[1,3],[1,1,2],[1,1,1,1],[2,3],[1,1,3]]){
 const G=windmill(p);for(let t=1;t<=3;t++)enumerate(G.n,t,D=>{
  let value=formula(G,D), O=oracle(G,D,value), miss=false, z=D.filter(x=>x===0).length;
  for(let s of [value-1,value])enumerate(G.n,s,C=>{
   let ok=O.ok(C,C.reduce((a,x,i)=>a+x*O.W[i],0));roots++;if(s===value)assert(ok);else miss||=!ok;
   let T={v:0,b:G.B.map(B=>B.map(v=>({v,b:[]})))};assert(ok===blocknet(T,C,D));
  });
  assert(miss);cases++;states+=O.states();if(z>0&&z<G.n)mixed++;
  if(p.length>=2)assert(value<=4*t+G.n-2-(G.n-z));
 });
}
let g={n:6,E:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,4],[4,5]]};
let tree={v:0,b:[[{v:1,b:[]},{v:2,b:[[{v:3,b:[]},{v:4,b:[[{v:5,b:[]}]]}]]}]]},general=0;
for(let t=1;t<=3;t++)enumerate(g.n,t,D=>{const O=oracle(g,D,7);for(let s=0;s<=7;s++)enumerate(g.n,s,C=>{assert(O.ok(C,C.reduce((a,x,i)=>a+x*O.W[i],0))===blocknet(tree,C,D));general++});});
console.log(JSON.stringify({cases,roots,states,mixed,general}));