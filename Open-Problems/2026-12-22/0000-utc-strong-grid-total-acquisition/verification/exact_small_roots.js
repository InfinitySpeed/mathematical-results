function exactRoot(n,m,kind,goal){
const a=Array.from({length:n*m},(_,i)=>Array.from({length:n*m},(_,j)=>j).filter(j=>{let dx=Math.abs((i/m|0)-(j/m|0)),dy=Math.abs(i%m-j%m);return kind?Math.max(dx,dy)===1:dx+dy===1})),w=Array(n*m).fill(1),seen=new Set();let nodes=0;
function rec(k){nodes++;if(k===1)return w[goal]>0?[]:null;let key=w.join(",");if(seen.has(key))return null;seen.add(key);for(let i=0;i<w.length;i++)if(i!==goal&&w[i])for(let j of a[i])if(w[j]>=w[i]){let v=w[i];w[i]=0;w[j]+=v;let q=rec(k-1);w[i]=v;w[j]-=v;if(q)return [[i,j],...q];}return null;}
return {path:rec(n*m),nodes,states:seen.size};}
console.log(JSON.stringify(Object.fromEntries([0,1].flatMap(k=>[0,1,4].map(g=>[k+","+g,exactRoot(3,3,k,g)])))));