
const tre=(C)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>[i,j+3])).flat();
const pri=[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]];
const cube=Array.from({length:8},(_,i)=>[1,2,4].filter(d=>i<(i^d)).map(d=>[i,i^d])).flat();
const mob=Array.from({length:8},(_,i)=>[i,(i+1)%8]).concat(Array.from({length:4},(_,i)=>[i,i+4]));
function tri(G){
 let E=G.filter(([a,b])=>a!==0&&b!==0),j=0;for(let [a,b] of G.filter(([a,b])=>a===0||b===0)){E.push([[0,6,7][j++],a===0?b:a]);}return E.concat([[0,6],[0,7],[6,7]]);
}
const K=[cube,mob,tri(pri),tri(tre())];
const pop=a=>a?1+pop(a&(a-1)):0;
function allForests(n,G){
 let R=[];for(let s=0;s<1<<G.length;s++){
  const p=Array.from({length:n},(_,i)=>i);const f=i=>p[i]===i?i:f(p[i]);let good=true;
  for(let i=0;i<G.length;i++)if(s>>i&1){const [a,b]=G[i].map(f);if(a===b){good=false;break;}p[a]=b;}
  if(good)R.push(s);
 }return R;
}

function iso(G,H){
 const n=10,A=Array(n).fill(0),B=Array(n).fill(0);for(let [x,y] of G){A[x]|=1<<y;A[y]|=1<<x;}
 for(let [x,y] of H){B[x]|=1<<y;B[y]|=1<<x;}
 let m=Array(n).fill(-1);
 function go(used,placed){
  if(placed===(1<<n)-1)return true;let j=-1,max=-1;
  for(let i=0;i<n;i++)if(!(placed>>i&1)){let v=pop(A[i]&placed);if(v>max){max=v;j=i}}
  for(let i=0;i<n;i++)if(!(used>>i&1)&&m.every((x,k)=>x<0||((B[i]>>x&1)===(A[j]>>k&1)))){m[j]=i;if(go(used|1<<i,placed|1<<j))return true;m[j]=-1;}
  return false;
 }return go(0,0);
}
function get(n){
 const cyc=Array.from({length:n},(_,i)=>[i,(i+1)%n]),U=[];let total=0;
 function go(rem,L){if(!rem){total++;let G=cyc.concat(L);if(!U.some(H=>iso(G,H)))U.push(G);return;}
 let i=31-Math.clz32(rem&-rem), N=rem^(1<<i);
 for(let j=i+2;j<n;j++)if(!(i===0&&j===n-1)&&(N>>j&1))go(N^(1<<j),L.concat([[i,j]]));}
 go((1<<n)-1,[]);
 const pet=Array.from({length:5},(_,i)=>[[i,(i+1)%5],[5+i,5+(i+2)%5],[i,i+5]]).flat();
 U.push(pet);return {total,U};
}
const {total,U}=get(10);
const bridge=[[0,2],[5,7],[0,3],[5,8],[1,2],[6,7],[1,3],[6,8],[2,3],[7,8],[0,4],[1,4],[5,9],[6,9],[4,9]];U.push(bridge);
console.error({total,count:U.length}); console.log(JSON.stringify(U));
