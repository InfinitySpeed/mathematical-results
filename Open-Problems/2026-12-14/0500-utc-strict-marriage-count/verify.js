function solve(a,rev=false){
const n=a.length/2, R=a.map(row=>{let b=[];row.forEach((v,i)=>b[v]=i);return b;}),p=new Int8Array(n),w=new Int8Array(n);let nodes=0;
function rec(i,mask){
nodes++;if(i===n)return 1; let z=0;
for(let j of a[i]){if(mask>>j&1)continue;let ok=true;
for(let k=0;k<i;k++){const l=p[k];if(R[k][j]<R[k][l]&&R[n+j][k]<R[n+j][i]||R[i][l]<R[i][j]&&R[n+l][i]<R[n+l][k]){ok=false;break;}}
if(ok){p[i]=j;z+=rec(i+1,mask|1<<j);}}
return z;}
return [rec(0,0),nodes];}

const a=[[0,10,8,7,6,3,2,9,1,5,4],[1,9,0,2,3,6,7,5,4,8,10],[2,8,1,3,9,0,4,5,7,6,10],[3,6,7,4,5,1,0,8,10,2,9],[4,5,6,7,8,10,9,1,0,3,2],[5,4,7,6,10,8,0,1,9,2,3],[6,3,2,0,1,5,9,10,8,4,7],[7,6,5,4,0,1,9,2,10,8,3],[8,10,0,9,3,2,7,6,4,5,1],[9,1,8,10,6,7,2,3,0,4,5],[10,8,2,3,1,0,9,5,4,6,7],[9,4,5,3,7,2,10,6,1,8,0],[8,0,5,4,7,3,6,10,2,9,1],[4,5,3,7,0,9,8,1,6,10,2],[5,4,9,0,1,8,2,10,6,3,7],[6,1,8,10,2,7,3,5,4,0,9],[0,8,1,2,10,6,3,7,4,5,9],[2,10,8,1,0,9,5,4,7,3,6],[10,2,1,8,9,0,4,5,3,7,6],[7,1,6,3,5,4,0,9,2,10,8],[3,5,0,7,4,6,10,2,8,1,9],[1,7,3,6,4,5,9,0,8,10,2]], hist={},equal=[];
function counter(profile){const n=profile.length/2;
// Swapping the two sides is an independent traversal of women, with no change in preferences.
return solve(profile.slice(n).concat(profile.slice(0,n)))[0];}
const base=solve(a)[0];if(base!==1854||counter(a)!==base)throw Error('seed');
for(let i=0;i<22;i++)for(let j=0;j<10;j++){const row=a[i];[row[j],row[j+1]]=[row[j+1],row[j]];const q=solve(a)[0],r=counter(a);if(q!==r||q>base)throw Error('neighborhood mismatch');if(q===base)equal.push([i,j]);hist[q]=(hist[q]||0)+1;[row[j],row[j+1]]=[row[j+1],row[j]];}
const swap=([i,j])=>{const row=a[i];[row[j],row[j+1]]=[row[j+1],row[j]];};
let peak=0,pairs=0,ties=0,bestPair=null;
for(let i=0;i<equal.length;i++)for(let j=i+1;j<equal.length;j++){swap(equal[i]);swap(equal[j]);const q=solve(a)[0];if(q!==counter(a))throw Error('double count');pairs++;if(q>peak){peak=q;bestPair=[equal[i],equal[j]];}if(q===base)ties++;swap(equal[j]);swap(equal[i]);}
const say=x=>typeof text==='function'?text(x):console.log(JSON.stringify(x));say({base,neighbors:220,pairs,peak,ties,bestPair,maxNeighbor:Math.max(...Object.keys(hist).map(Number)),hist});
const idx=Array.from({length:22},()=>new Set());
for(const [i,j] of equal){idx[i].add(j);}
const R=a.map(row=>{let b=[];row.forEach((v,i)=>b[v]=i);return b;}),p=new Int8Array(11);
function prefer(i,x,y){
 const u=R[i][x],v=R[i][y];
 let same=true;for(let j=Math.min(u,v);j<Math.max(u,v);j++)if(!idx[i].has(j))same=false;if(same)return 0;
 return u<v?1:-1;
}
let relaxed=0,ambiguous=0;
function relaxedRec(i,mask,uncertain){
if(i===11){relaxed++;if(uncertain)ambiguous++;return;}
for(let j of a[i]){if(mask>>j&1)continue;let ok=true,U=uncertain;
for(let k=0;k<i;k++){const l=p[k];const x=prefer(k,j,l),y=prefer(11+j,k,i),z=prefer(i,l,j),w=prefer(11+l,i,k);
if(x===1&&y===1||z===1&&w===1){ok=false;break;}if(x>=0&&y>=0||z>=0&&w>=0)U=true;
}
if(ok){p[i]=j;relaxedRec(i+1, mask|1<<j,U);}}
}
relaxedRec(0,0,false);say({equal,relaxed,ambiguous});

if(relaxed!==1854||ambiguous!==0||equal.length!==12||pairs!==66||ties!==66)throw Error('unexpected certificate');
