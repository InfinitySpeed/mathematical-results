function packets(){
const cases=[
[8,630,[15,23,27,39,61,62],[19,19],[212,214,104,106,106,108],[2,2,1,1,1,1],6],
[9,840,[15,23,27,39,61,62],[19,51],[283,284,139,141,141,143],[2,2,1,1,1,1],6],
[10,504,[15,23,27,39,61,62],[51,51],[172,172,83,85,85,87],[2,2,1,1,1,1],6],
[11,2520,[48,25,45,21,35,26],[44,44],[724,722,359,361,1446,1085],[2,2,1,1,4,3],7]];
const gen=(n,m)=>Array.from({length:n},(_,i)=>(m>>i)&1);
let witness=0,nodes=0,witnessExt=0,coef=[];
for(const [s,L,rows,extra,x,p,d] of cases){
 const C=Array.from({length:6},(_,i)=>rows.map(m=>m>>i&1));const V=extra.map(m=>gen(6,m));
 for(let j=0;j<6;j++){
  const prod=(a)=>C.reduce((z,c,i)=>z+c[j]*a[i],0);
  if(prod(x)+V.reduce((z,c)=>z+c[j],0)!==s+L||prod(p)!==d||L%d)throw Error('row sum / direction');
 }
 if(!Array.from({length:9},(_,i)=>i+1).every(a=>s%a===0||L%a===0))throw Error('criterion');
 // No s-block even with unlimited supply of the six basis columns.
 function literal(j,h){
   nodes++;if(j===C.length+V.length)return h.every(x=>x===0);
   const v=j<C.length?C[j]:V[j-C.length];const q=Math.min(j<C.length?s:1,...h.filter((_,i)=>v[i]));for(let k=0;k<=q;k++)if(literal(j+1,h.map((x,i)=>x-k*v[i])))return true;return false;
 }
 if(literal(0,Array(6).fill(s)))throw Error('split found');
 for(const t of [2,3,7,111,100000000]){const xx=x.map((z,j)=>z+p[j]*(t-1)*L/d);
  if(C[0].some((_,j)=>C.reduce((u,c,i)=>u+c[j]*xx[i],0)+V.reduce((u,c)=>u+c[j],0)!==s+t*L))throw Error('progression');witnessExt++;}
 witness++;coef.push(p);
}
// Independent subset-interval verification on every multiset of length <=8 with values <=D.
let instances=0,applied=0,runs=0;
function test(S,D){
 instances++;
 for(let d=1;d<=D;d++)if(S.filter(x=>x===d).length>=D-1){
   applied++;let rest=S.filter(x=>x!==d), kept=S.length-rest.length, loss=0;while(rest.length>=d){
    const first=new Map([[0,0]]);let sum=0;for(let i=0;i<d;i++){sum+=rest[i];const r=sum%d;if(!first.has(r)){first.set(r,i+1);continue;}
    const chunk=rest.splice(first.get(r),i+1-first.get(r));kept+=chunk.reduce((s,x)=>s+x,0)/d;break;}}
   loss=rest.reduce((s,x)=>s+x,0);if(loss>(d-1)*D)throw Error('loss');
   const total=S.reduce((s,x)=>s+x,0), dp=new Set([0]);for(const x of S)for(const y of [...dp])dp.add(y+x);
   for(let q=0;q<=kept;q++){runs++;if(!dp.has(d*q))throw Error('hole');}
   if(total!==kept*d+loss)throw Error('conservation');
 }
}
function rec(D,S,b){test(S,D);if(S.length===8)return;for(let q=b;q<=D;q++)rec(D,[...S,q],q);}
for(let D=2;D<=9;D++)rec(D,[],1);
return {witness,nodes,witnessExt,instances,applied,runs};}
function control(){
let host=0,all=0,vFail=0;
for(let N=1;N<=14;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=Math.min(N-a,N-b);c++)for(let d=0;d<=N-Math.max(a+b,a+c,b+c);d++){
 const P=[N-a-b-d,N-a-c-d,N-b-c-d], seen=new Set();host++;
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=c;k++)for(let l=0;l<=d;l++){
  const r=[i+j+l,i+k+l,j+k+l], lo=Math.max(...r), hi=Math.min(...r.map((v,e)=>v+P[e]));
  for(let t=lo;t<=hi;t++)seen.add(t);
 }
 for(let s=1;s<N;s++){all++;if(!seen.has(s)){vFail++;if((s&1)===0||((N-s)&1)===0)throw Error('three-row control');}}
}
let menus=0,tasks=0,asymm=0;
for(let D=2;D<=8;D++)for(let h=2;h<=4;h++)for(let a=0;a<5;a++)for(let b=0;b<4;b++)for(let c=0;c<3;c++){
 let packets=[...Array(a).fill(D),...Array(b).fill(D-1),...Array(c).fill(2)],ones=h*(D-1),T=ones+packets.reduce((a,b)=>a+b,0);
 for(let tt=0;tt<7;tt++){
  let levels=Array.from({length:h},(_,i)=>1+(2*tt+5*i+2*a+b+c)%Math.max(1,Math.floor(T/h)));
  if(levels.reduce((x,y)=>x+y,0)>T)continue;let bag=packets.slice(), reserve=ones;menus++;
  for(let d of levels){while(d>0){const j=bag.findIndex(x=>x<=d);if(j<0)break;d-=bag.splice(j,1)[0];}if(d>reserve)throw Error('multi-target');reserve-=d;tasks++;}
 }
}
return {host,all,vFail,menus,tasks};}
console.log(packets());console.log(control());
