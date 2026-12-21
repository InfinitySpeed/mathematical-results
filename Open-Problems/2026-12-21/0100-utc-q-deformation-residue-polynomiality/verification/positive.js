function run(){

const assert=(x,s)=>{if(!x)throw Error(s)};
function spec(){
 let names=["I","J","O","E"],plus=[["I","J","O"],["E","I","J"],["E","I","O"],["E","J","O"]],zero=[],eq=[];
 const v=n=>{assert(!names.includes(n),'duplicate label'); names.push(n);return n};
 const at=(n,a,b,c,d)=>(v(n),zero.push([n,a,b],[n,c,d]),n);
 const A=at("A","E","J","O","I"), H=at("H","E","I","O","J"),D=at("D",A,H,"I","J");
 const input=n=>(v(n),zero.push([n,"O","I"]),plus.push([n,"I","J"]),n);
 const lift=(a,n)=>at(n,a,D,"O","J");
 const mul=(a,b,n)=>{
  const Y=lift(b,n+"Y"),P=at(n+"P",A,"J",Y,"I"),R=at(n+"R","O",P,a,"J"),Z=at(n+"Z",R,"I","O","J");
  return at(n,Z,D,"O","I");
 };
 const add=(a,b,n)=>{
  const Y=lift(b,n+"Y"),P=at(n+"P",a,"J",Y,"I");return at(n,P,D,"O","I");
 };
 const X=input("x"),Y=input("y"),X2=mul(X,X,"x2"),X3=mul(X2,X,"x3"),Y2=mul(Y,Y,"y2"),Z=add(X3,A,"z");
 eq.push([Z,Y2]);return {names,plus,zero,eq};
}
const S=spec();
function kfield(p,h=1){
 const q=p**h;
 const irreducible=h===1?null:h===2?[2,0]:h===3?[1,1,0]:[2,0,0,0]; 
 // For h>1 only p=5. The h=2 and h=3 choices are used here.
 assert(h===1||p===5&&h<=3,'test field outside bank');
 const digit=x=>Array.from({length:h},(_,i)=>Math.floor(x/p**i)%p);
 const m=x=>(x%p+p)%p;
 const enc=u=>u.reduce((s,x,i)=>s+m(x)*p**i,0);
 const A=(a,b)=>enc(digit(a).map((x,i)=>x+digit(b)[i]));
 const neg=a=>enc(digit(a).map(x=>-x));
 const M=(a,b)=>{
 const t=Array(2*h-1).fill(0),aa=digit(a),bb=digit(b);
 for(let i=0;i<h;i++)for(let j=0;j<h;j++)t[i+j]+=aa[i]*bb[j];
 for(let i=2*h-2;i>=h;i--)for(let j=0;j<h;j++)if(irreducible)t[i-h+j]-=m(t[i])*irreducible[j];
 return enc(t.slice(0,h));
 };
 const mul=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>M(a,b)));
 const add=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>A(a,b)));
 for(let a=1;a<q;a++)assert(mul[a].includes(1),'reducible modulus');
 const det=([a,b,c],[d,e,f],[g,j,k])=>{
  const t=(a,b,c)=>mul[a][mul[b][c]];
  return [t(a,e,k),t(b,f,g),t(c,d,j),neg(t(c,e,g)),neg(t(a,f,j)),neg(t(b,d,k))].reduce((r,x)=>add[r][x],0);
 };
 const pts=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)pts.push([x,y,1]);for(let x=0;x<q;x++)pts.push([x,1,0]);pts.push([1,0,0]);
 return {q,add,mul,det,pts,neg};
}

function partitions(mask){
 if(!mask)return [[]];
 let start=mask&-mask,rest=mask^start, P=[];
 for(let a=rest;;a=(a-1)&rest){for(const x of partitions(rest^a))P.push([a|start,...x]);if(!a)break;}
 return P;
}
const pow=(n,k)=>BigInt(n)**BigInt(k), pop=x=>x.toString(2).split("1").length-1;
function get(E,n,q,k){
 const all=(1<<n)-1, ed=E.map(([u,v])=>(1<<u)|(1<<v));
 const ind=x=>ed.every(e=>(e&x)!==e);
 const C=(b,a)=>partitions(b).reduce((s,P)=>P.every(ind)?s+fall(a,P.length):s,0n);
 const fall=(a,j)=>Array.from({length:j},(_,i)=>BigInt(a)-BigInt(i)).reduce((x,y)=>x*y,1n);
 const v=j=>(pow(q,j)-1n)/BigInt(q-1);
 let s=v(k)*pow(q,n)*C(all,v(k-1)),t=0n;
 for(let I=0;I<=all;I++)if(ind(I)){
 for(const P of partitions(all^I))t+=pow(q-1,pop(I))*fall(v(k-2),P.length)*P.reduce((s,B)=>s*C(B,BigInt(q))**2n,1n);
 }
 return s+v(k)*(v(k)-1n)*t;
}
function direct(E,n,q,k){
 const F=kfield(q),plus=F.add,times=F.mul;
 const pts=[];
 for(let z=0;z<q**k;z++){
   const a=Array.from({length:k},(_,i)=>Math.floor(z/q**i)%q);
   if(a.find(x=>x)!==1)continue;pts.push(a);
 }
 const basis=i=>Array.from({length:k},(_,j)=>+(i===j));
 const u=basis(0),v=basis(1);
 function rank(a){a=a.map(r=>r.slice());let z=0;
 for(let j=0;j<k&&z<a.length;j++){
  const i=a.findIndex((r,i)=>i>=z&&r[j]!==0);if(i<0)continue;
  [a[i],a[z]]=[a[z],a[i]];const inv=times[a[z][j]].indexOf(1);
  a[z]=a[z].map(x=>times[x][inv]);
  for(let b=z+1;b<a.length;b++)if(a[b][j]){
   const c=F.neg(a[b][j]);a[b]=a[b].map((x,i)=>plus[x][times[c][a[z][i]]]);
  }z++;
 }return z;
 }
 function extension(b){
  const O=pts.filter(x=>rank([u,x])===2&&rank([b,x])===2);
  const K=O.map(x=>O.map(y=>rank([u,x,y])===3&&rank([b,x,y])===3));
  const order=Array(n).fill(0),a=Array.from({length:n},(_,i)=>E.flatMap(([x,y])=>y===i?[x]:[]));
  function f(i){if(i===n)return 1n;let s=0n;
  for(let j=0;j<O.length;j++)if(a[i].every(x=>K[order[x]][j])){order[i]=j;s+=f(i+1);}return s;}
  return f(0);
 }
 const N=BigInt(pts.length);return N*extension(u)+N*(N-1n)*extension(v);
}
let nGraphs=0,cases=0;
for(let n=0;n<=4;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let m=0;m<1<<edges.length;m++){
  const E=edges.filter((_,i)=>m>>i&1),a=Array.from({length:n},()=>new Set());
  for(const [u,v] of E){a[u].add(v);a[v].add(u);}
  if(E.some(([u,v])=>[...a[u]].some(w=>a[v].has(w))))continue;nGraphs++;
  for(const [q,k] of [[2,2],[2,3],[2,4],[3,2],[3,3]]){let x=get(E,n,q,k),y=direct(E,n,q,k);assert(x===y,'join counts disagree');cases++;}
 }
}
return {nGraphs,cases};
}
if(require.main===module)console.log(JSON.stringify(run()));
module.exports=run;
