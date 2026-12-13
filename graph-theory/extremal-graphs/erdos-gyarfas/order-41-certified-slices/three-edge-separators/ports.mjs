const shapes=[{"n":7,"E":[[0,5],[0,6],[1,4],[1,6],[2,3],[2,6],[3,4],[3,5],[4,5]]},{"n":7,"E":[[0,5],[0,6],[1,4],[1,6],[2,3],[2,5],[3,4],[3,5],[4,6]]},{"n":8,"E":[[0,6],[0,7],[1,5],[1,7],[2,3],[2,4],[3,4],[3,7],[4,5],[4,6],[5,6]]}];
const expected=[[[2,6],[2,6],[2,6]],[[2,6],[2,6],[3,6]],[[2,7],[3,7],[3,7]]];
const powers=[4,8,16,32];
for(let i=0;i<3;i++){
 const {n,E}=shapes[i],adj=Array.from({length:n},()=>[]);
 for(const [u,v] of E){adj[u].push(v);adj[v].push(u);}
 for(const [j,[a,b]] of [[0,1],[0,2],[1,2]].entries()){
  const lengths=new Set();
  function dfs(v,seen,k){if(v===b){lengths.add(k);return;}
   for(const w of adj[v])if(!(seen>>w&1))dfs(w,seen|1<<w,k+1);
  }
  dfs(a,1<<a,0);
  const [lo,hi]=expected[i][j];if(lengths.size!==hi-lo+1||[...lengths].some(k=>k<lo||k>hi))throw Error("path interval");
 }
}
const pairs=expected.flat(), triangle=[];
function scan(k,lo,hi,p){
 if(!k){if(!powers.some(d=>lo<=d&&d<=hi))triangle.push(p);return;}
 pairs.forEach(([a,b],i)=>scan(k-1,lo+a,hi+b,[...p,i]));
}
for(let s=1;s<=3;s++)scan(s,3,3,[]);
if(JSON.stringify(triangle)!=="[[5,5]]")throw Error("triangle profile");
console.log("PASS: nine intervals and the unique B12-B12 triangle type");
