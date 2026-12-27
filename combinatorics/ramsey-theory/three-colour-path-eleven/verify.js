// Node 18+. Numeric/exhaustive controls; the accompanying theorem is analytic.
const assert=require("node:assert/strict");
const E=n=>n*(n-1)/2;
const h=(n,k,d)=>E(k-d)+d*(n-k+d);
const cap=s=>s<11?E(s):Math.max(h(s+1,12,2),h(s+1,12,5))-s;
assert.equal(E(17),136);assert.equal(E(10)+E(7),66);
assert.equal(2*(9+10*4),98);
const colors=[];
for(let t=0;t<=8;t++){
 const s=21-t, N=s+1;
 const connected=cap(s), global=connected+E(t);
 const threshold=Math.max(h(N,12,4),h(N,12,3))-s;
 const g2=4*s-13;
 const g3=[];
 for(let j=4;j<=s-4;j++)g3.push([j,cap(s-j)+2*j-2]);
 const g3max=Math.max(...g3.map(x=>x[1]));
 if(t<=2){
  assert.ok(threshold+E(t)<70 && h(N,12,2)-s+E(t)<70);
  assert.ok(g3max+E(t)<70);
  for(let c=1;c<=N-6;c++)if(4*s-10-3*c+E(t)>=70)assert.deepEqual([s,c],[21,1]);
 }
 if(s===13){
  assert.equal(threshold,39);assert.equal(h(N,12,2)-s,40);
  assert.equal(g2,39);assert.equal(g3max,42);
  assert.deepEqual(g3.filter(x=>x[1]>=42),[[4,42]]);
 }
 colors.push({t,s,raw:global,effective:t<=2?Math.min(global,69):global,threshold,g2,g3max});
}
assert.equal(Math.max(...colors.map(x=>x.effective)),71);
assert.deepEqual(colors.filter(x=>x.effective>=70).map(x=>x.t),[8]);
let profiles=0,trips=0;
for(const a of colors)for(const b of colors)for(const c of colors){
 if(a.t<=b.t&&b.t<=c.t&&a.effective+b.effective+c.effective>=210){
  profiles++;assert.ok([a,b,c].filter(x=>x.t===8).length>=2);
  for(let x=0;x<=a.effective;x++)for(let y=0;y<=b.effective;y++){
   let z=210-x-y;if(z<0||z>c.effective)continue;
   trips++;assert.ok([x,y,z].filter(e=>e>=70).length>=2);
  }
 }
}
// All two-template type tables. Vertex types: exterior, hub, other giant.
// Ignore the optional single edge in each giant when counting guaranteed overlap.
let mat=Array.from({length:3},()=>Array(3).fill(0));
let min=Infinity, matrices=0,literal=0;
const include=(x,y)=>(x===0&&y===0)||(x>0&&y>0&&(x===1||y===1));
function audit(){
 const types=[];const counts=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  counts.push(mat[i][j]);for(let k=0;k<mat[i][j];k++)types.push([i,j]);
 }
 let a=0,b=0;
 for(let i=0;i<9;i++)for(let j=i;j<9;j++)
  if(include(i/3|0,j/3|0)&&include(i%3,j%3))a+=i===j?E(counts[i]):counts[i]*counts[j];
 for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){
  b+=+Boolean(include(types[i][0],types[j][0])&&include(types[i][1],types[j][1]));literal++;
 }
 assert.equal(a,b);min=Math.min(min,a);matrices++;
}
function rec(i,j,r,c){
 if(i===3){assert.ok(c.every(x=>x===0));audit();return;}
 if(j===3){if(r[i]===0)rec(i+1,0,r,c);return;}
 for(let x=0;x<=Math.min(r[i],c[j]);x++){
  mat[i][j]=x;r[i]-=x;c[j]-=x;rec(i,j+1,r,c);r[i]+=x;c[j]+=x;
 }
}
rec(0,0,[8,4,9],[8,4,9]);assert.ok(min>=4);
// Lower construction: 4 blocks of size 5, proper 3-coloring of pairs by xor.
let lower=0;
for(let c=1;c<4;c++){
 let masks=Array(20).fill(0);
 for(let i=0;i<20;i++)for(let j=i+1;j<20;j++){
  const a=Math.floor(i/5),b=Math.floor(j/5);
  if((a^b)===c||a===b&&c===1){masks[i]|=1<<j;masks[j]|=1<<i;}
 }
 for(let i=0;i<20;i++){
  let reached=1<<i;
  for(;;){let z=reached;for(let j=0;j<20;j++)if(reached>>j&1)z|=masks[j];if(z===reached)break;reached=z;}
  assert.equal(reached.toString(2).replaceAll('0','').length,10); lower++;
 }
}
console.log(JSON.stringify({colors,profiles,trips,matrices,literal,min,lower},null,2));