
function motif(E,M,mode){
 const n=M.length,adj=M.map(()=>[]);E.forEach(([a,b],i)=>{adj[a].push([b,i]);adj[b].push([a,i]);});
 const cy=[];
 for(let s=0;s<n;s++){
 function rec(V,W){let u=V.at(-1);for(let [v,e] of adj[u]){if(v===s&&W.length>=1&&e>W[0])cy.push({V:V.slice(),W:[...W,e]});if(v>s&&!V.includes(v))rec([...V,v],[...W,e]);}}
 rec([s],[]);
 }
 let P=M.map(()=>[]),V=mode?M.map((_,i)=>n-1-i):M.map((_,i)=>i),cuts=0,nodes=0,w=null;
 let L=adj.map((row,i)=>{
  let A=[];function dfs(Q){if(Q.length===row.length){A.push(Q);return;}for(let z=0;z<M[i];z++)if(!Q.includes(z)&&(Q.length?Q.length>1||z<=M[i]>>1:z===0))dfs([...Q,z]);}dfs([]);return A;
 });
 const index=(v,e)=>adj[v].findIndex(x=>x[1]===e);
 const cyc=V.map((_,j)=>cy.filter(X=>Math.max(...X.V.map(v=>V.indexOf(v)))===j).map(({V,W})=>V.map((v,i)=>[v,index(v,W[i]),index(v,W[(i+V.length-1)%V.length])])));
 function forbidden(Y){
  if(mode){let f=1n<<BigInt(Y.length);for(let [v,x,y] of Y){let d=(P[v][x]-P[v][y]+M[v])%M[v];f=f<<BigInt(d)|f<<BigInt(M[v]-d);}
   return !!(f&(16n|256n|65536n|4294967296n));}
  let f=[Y.length];for(let [v,x,y] of Y){let d=Math.abs(P[v][x]-P[v][y]);f=f.flatMap(u=>[u+d,u+M[v]-d]);}
  return f.some(u=>u>=4&&!(u&(u-1)));
 }
 function go(j){nodes++;if(j===n){w=P.map(x=>x.slice());return true;}let i=V[j];for(let p of L[i]){P[i]=p;if(cyc[j].some(forbidden)){cuts++;continue;}if(go(j+1))return true;}return false;}
 return {open:go(0),cy:cy.length,nodes,cuts,w};
}
const K=(x,y)=>Array.from({length:x},(_,i)=>Array.from({length:y},(_,j)=>[i,x+j])).flat();
for(let [label,E,x,y] of [["K33",K(3,3),3,3],["K24+leaf edge",[...K(2,4),[2,3]],2,4],["K24+hub edge",[...K(2,4),[0,1]],2,4],["K24+duplicate",[...K(2,4),[0,2]],2,4],["K25",K(2,5),2,5]]){
 let R=[];for(let a of [5,7])for(let mode of [0,1]){
 let M=Array.from({length:x+y},(_,i)=>i<x?a:12-a);R.push({a,mode,...motif(E,M,mode)});
 }if(R.some(x=>x.open!==(label==='K25'&&x.a===5)))throw Error('mixed motif verdict '+label);console.log({label,R});
}
