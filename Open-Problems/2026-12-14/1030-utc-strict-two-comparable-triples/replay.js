function build(a,b,c){
let V=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k=0;k<c;k++)V.push([i,j,k]);
const ok=(x,y)=>{let l=0,g=0;for(let j=0;j<3;j++){l+=x[j]<y[j];g+=x[j]>y[j];}return l>=2||g>=2;};
return {V,ok};}
function clique(a,b,c,cap=8e6,mode=0,seed=[]){
let {V,ok}=build(a,b,c),L=V.length,deg=V.map(x=>V.reduce((n,y)=>n+ok(x,y),0));
let O=V.map((x,i)=>i).sort((i,j)=>mode?deg[i]-deg[j]:deg[j]-deg[i]);V=O.map(i=>V[i]);
let A=V.map(x=>V.reduce((p,y,i)=>p|(ok(x,y)?1n<<BigInt(i):0n),0n)),bits=V.map((_,i)=>1n<<BigInt(i)),B=new Map(bits.map((p,i)=>[p,i]));
let best=seed.map(x=>V.findIndex(y=>x.join()===y.join())),nodes=0,stopped=false,picks=[];
function go(P){
 if(++nodes>cap){stopped=true;return}
 let t=P,order=[],colors=[],nc=0;
 while(t){nc++;let q=t;while(q){let p=q&-q,j=B.get(p);order.push(j);colors.push(nc);t^=p;q&=~(p|A[j]);}}
 for(let i=order.length-1;i>=0;i--){
  if(picks.length+colors[i]<=best.length||stopped)return;
  let j=order[i];picks.push(j);let q=P&A[j];
  if(q)go(q);else if(picks.length>best.length)best=picks.slice();
  picks.pop();P^=bits[j];
 }
}
go((1n<<BigInt(L))-1n);
return {a,b,c,nodes,stopped,best:best.map(i=>V[i])};}
function thin(b,c){return Math.min(2*b,2*c,Math.floor(2*(b+c)/3));}
function witness(b,c){
 let m=thin(b,c),q=m>>1,r=m%2,X=Math.max(0,2*q+r-b),Y=q-X,p=[],y=0,z=0;
 for(let i=0;i<X;i++){p.push([0,y,z],[1,y,z+1]);y++;z+=2;}
 for(let i=0;i<Y;i++){p.push([0,y,z],[1,y+1,z]);y+=2;z++;}
 if(r)p.push([0,y,z]);return p;
}
const W6=[[5,2,0],[4,0,4],[2,1,5],[1,5,1],[3,3,2],[0,4,3],[0,3,1],[3,5,3],[2,0,2],[5,3,4],[4,4,5],[1,1,0],[5,5,5],[0,0,0]],W7=[[0,0,0],[6,6,6],[6,2,0],[0,5,4],[1,6,4],[4,1,2],[3,4,1],[2,0,5],[1,3,3],[5,4,2],[2,3,6],[6,4,3],[3,5,5],[3,1,0],[0,3,1],[4,6,5],[1,0,2],[5,5,6]];
function verify(doSlow=true){
 if(W6.length!==14||W7.length!==18)throw Error('witness lengths');
 const comp=(x,y)=>{const a=x.reduce((s,t,i)=>s+(t<y[i]),0),b=x.reduce((s,t,i)=>s+(t>y[i]),0);return Math.max(a,b)>=2;};
 let pairs=0,thinCnt=0,cubic=[];
 for(let [n,L] of [[6,W6],[7,W7]])for(let i=0;i<L.length;i++){if(L[i].some(x=>x<0||x>=n))throw Error('range');for(let j=0;j<i;j++){if(!comp(L[i],L[j]))throw Error('pair');pairs++;}}
 for(let b=1;b<=40;b++)for(let c=1;c<=40;c++){let L=witness(b,c);if(L.length!==thin(b,c))throw Error('thin');for(let i=0;i<L.length;i++){
  if(L[i][1]>=b||L[i][2]>=c)throw Error('box');
  for(let j=0;j<i;j++)if(L[j].reduce((z,x,k)=>z+(x<L[i][k]),0)<2)throw Error('order');
 }thinCnt++;}
 let wide=0;for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let d=0;d<=5;d++){
 let c=a*b-d;if(c<=0)continue;
 let r=clique(a,b,c,80000);if(r.stopped)continue;if(r.best.length!==a*b-[0,1,2,2,3,4][d])throw Error('wide');wide++;
 }
 for(let n=1;n<=6;n++){let r=clique(n,n,n,2e6);if(r.stopped||r.best.length!==[0,1,2,5,8,11,14][n])throw Error('clique');cubic.push(r.nodes);}
 let backward=null;
 if(doSlow){let r=clique(6,6,6,15e6,1,W6);if(r.stopped||r.best.length!==14)throw Error('reverse order');backward=r.nodes;}
 return {pairs,thinCnt,wide,cubic,backward};
}
if(typeof process!=="undefined"&&process.argv[1])console.log(JSON.stringify(verify(!process.argv.includes('--fast'))));
