function run(){

const assert=(x,s)=>{if(!x)throw Error(s)};
function spec(mode=5){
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
 const X=input("x"),Y=input("y"),X2=mul(X,X,"x2"),X3=mul(X2,X,"x3"),Y2=mul(Y,Y,"y2"),Z=mode===2?add(Y2,Y,"z"):mode===3?add(X3,X,"z"):add(X3,A,"z");
 eq.push([Z,mode===2?X3:Y2]);return {names,plus,zero,eq};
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
let forms=0, unique=0, checks=0, tests=0, curve=[];
for(const [p,h] of [[2,1],[3,1],[5,1],[7,1],[5,2],[5,3]]){
 const F=kfield(p,h),{q,add,mul,pts,det,neg}=F;
 const S=spec(p);
 let sols=0,direct=0;
 for(let a=0;a<q;a++)for(let b=0;b<q;b++){
  const R={I:[1,0,0],J:[0,1,0],O:[0,0,1],E:[1,1,1],A:[1,0,1],H:[0,1,1],D:[1,neg(1),0],x:[a,0,1],y:[b,0,1]};
  const put=(n,x,y)=>{R[n]=[x,y,1]};
  function mulg(a,b,n){
   const x=R[a][0],y=R[b][0];put(n+"Y",0,y);put(n+"P",1,y);put(n+"R",x,mul[x][y]);put(n+"Z",0,mul[x][y]);put(n,mul[x][y],0);
  }
  mulg("x","x","x2");mulg("x2","x","x3");mulg("y","y","y2");
  const sa=p===2?R.y2[0]:R.x3[0],sb=p===2?b:p===3?a:1;
  put("zY",0,sb);put("zP",sa,sb);put("z",add[sa][sb],0);
  for(const [x,y,z] of S.plus){assert(det(R[x],R[y],R[z])!==0,'noncollinearity');checks++;}
  for(const [x,y,z] of S.zero){assert(det(R[x],R[y],R[z])===0,'collinearity');checks++;}
  if(R.z[0]===(p===2?R.x3[0]:R.y2[0]))sols++;
  const x3=mul[mul[a][a]][a],y2=mul[b][b];
  if(p===2?add[y2][b]===x3:y2===add[x3][p===3?a:1])direct++;
  if(h===1||h===2&&(a*q+b)%79===0){
   // Independent literal algorithm: rebuild every output by searching all projective points.
   const N={I:R.I,J:R.J,O:R.O,E:R.E,x:R.x,y:R.y};
   for(const n of S.names)if(!(n in N)){
    const c=S.zero.filter(e=>e[0]===n);assert(c.length===2,'one pair of line constraints');
    const sols=pts.filter(Y=>c.every(([,u,w])=>det(Y,N[u],N[w])===0));
    assert(sols.length===1&&[0,1,2].every(i=>[0,1,2].every(j=>mul[sols[0][i]][R[n][j]]===mul[sols[0][j]][R[n][i]])),'ambiguous intersection');
    N[n]=sols[0];unique++;
   }
  }
  forms++;
 }
 assert(sols===direct,'curve mismatch');
 if(p===5){let s0=2n,s1=0n;for(let i=2;i<=h;i++)[s0,s1]=[s1,-5n*s0];assert(BigInt(sols)===BigInt(q)-s1,'point-count check');}curve.push([p,q,sols]);
}
function compile(s,B,J){
 const n=s.names.length,V=s.names.slice(),E=[];
 [...s.plus,...s.zero].forEach((C,i)=>{
  const start=V.length;C.forEach(name=>V.push(name+"_"+i));
  if(i<s.plus.length||(B>>BigInt(i-s.plus.length)&1n))E.push([start,start+1],[start,start+2],[start+1,start+2]);
 });
 const pairs=[...s.eq.map(a=>a.map(x=>s.names.indexOf(x))),...s.plus.concat(s.zero).flatMap((t,i)=>t.map((x,j)=>[s.names.indexOf(x),n+3*i+j]))];
 pairs.forEach(([u,v],i)=>{if(J>>BigInt(i)&1n){E.push([u,V.length],[v,V.length]);V.push("t"+i);}});
 const clr=V.map((_,j)=>j<n?0:j<n+3*(s.plus.length+s.zero.length)?(j-n)%3:-1);
 for(const [x,y] of E)if(clr[y]===-1){
   const banned=E.filter(e=>e[1]===y).map(e=>clr[e[0]]);
   clr[y]=[0,1,2].find(c=>!banned.includes(c));
 }
 assert(E.every(([x,y])=>x!==y&&clr[x]!==clr[y]),'invalid compiled graph');
 return [V,E];
}
const t=S.plus.length+S.zero.length,pairs=3*t+S.eq.length;
// All subsets obey the same incidence rule; test edge counts and graph 3-coloring for different selections.
let x=111311;const rng=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0};
for(let i=0;i<1000;i++){
 const B=(BigInt(rng())|BigInt(rng())<<32n)&((1n<<BigInt(S.zero.length))-1n);
 const J=(BigInt(rng())|BigInt(rng())<<32n|BigInt(rng())<<64n|BigInt(rng())<<96n|BigInt(rng())<<128n|BigInt(rng())<<160n)&((1n<<BigInt(pairs))-1n);
 // Triangle and tester masks use BigInt.
 const [V,E]=compile(spec([2,3,5][i%3]),B,J);
 const gen=E.filter(e=>e[1]<S.names.length+3*t);
 const test=E.filter(e=>e[1]>=S.names.length+3*t);
 assert(gen.length===3*(S.plus.length+B.toString(2).split("1").length-1)&&test.length===2*(J.toString(2).split("1").length-1),'edge count');
 assert(new Set(E.map(e=>e.join())).size===E.length,'parallel edge');
 tests++;
}
function literal(G,F){
 const [V,E]=G, n=V.length, C=Array(n).fill(-1), v=F.pts.length;
 const adj=Array.from({length:n},()=>new Set());
 for(const [x,y] of E){adj[x].add(y);adj[y].add(x);}
 const ts=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++) if(adj[a].has(b)&&adj[a].has(c)&&adj[b].has(c))ts.push([a,b,c]);
 let core=V.findIndex(x=>/^t[0-9]+$/.test(x));if(core<0)core=n;
 const free=adj.slice(core).map(e=>[...e]);assert(free.every(a=>a.every(x=>x<core))&&ts.every(e=>e[2]<core),'literal tester not independent');
 function walk(i){
  if(i===core){let p=1;for(const e of free){let num=0;for(let j=0;j<v;j++)if(e.every(k=>C[k]!==j))num++;p*=num;}return p;}
  let s=0;for(let a=0;a<v;a++){
   if([...adj[i]].some(j=>j<i&&C[j]===a))continue;
   C[i]=a;if(ts.some(([u,w,z])=>z===i&&!F.det(F.pts[C[u]],F.pts[C[w]],F.pts[a])))continue;
   s+=walk(i+1);
  }return s;
 }
 return walk(0);
}
let small=0;
const F=kfield(2),N=F.pts.length;
for(const Q of [
 {names:["a","b"],plus:[],zero:[],eq:[["a","b"]]},
 {names:["a","b","c"],plus:[["a","b","c"]],zero:[],eq:[]},
 {names:["a","b","c"],plus:[],zero:[["a","b","c"]],eq:[]},
 {names:["a","b"],plus:[["a","a","b"]],zero:[],eq:[]},
 {names:["a","b"],plus:[],zero:[["a","a","b"]],eq:[]},
]){
 const e=Q.eq.length+3*(Q.plus.length+Q.zero.length);
 const weight=(x,k)=>BigInt(x)**BigInt(k);
 let sum=0n;for(let B=0;B<1<<Q.zero.length;B++)for(let J=0;J<1<<e;J++){
  const ones=x=>x.toString(2).split('1').length-1;
  sum+=weight(-1,ones(B))*weight(2-N,e-ones(J))*BigInt(literal(compile(Q,BigInt(B),BigInt(J)),F));small++;
 }
 let direct=0;const a={};function f(i){
  if(i<Q.names.length){for(const x of F.pts){a[Q.names[i]]=x;f(i+1);}return;}
  if(Q.eq.some(([x,y])=>a[x]!==a[y]))return;
  if(Q.plus.some(([x,y,z])=>!F.det(a[x],a[y],a[z])))return;
  if(Q.zero.some(([x,y,z])=>F.det(a[x],a[y],a[z])))return;direct++;
 } f(0);assert(sum===BigInt(direct),'inclusion-exclusion does not transfer');
}
const frames=[];
for(const q of [2,3,5]){
 const {pts,det}=kfield(q);let f=0;
 for(const a of pts)for(const b of pts)if(a!==b)for(const c of pts)if(det(a,b,c))for(const d of pts)if(det(a,b,d)&&det(a,c,d)&&det(b,c,d))f++;
 assert(f===((q**3-1)*(q**3-q)*(q**3-q*q))/(q-1),'frame orbit count');frames.push([q,f]);
}
return {frames,specs:[2,3,5].map(spec),names:S.names.length,plus:S.plus.length,zero:S.zero.length,eq:S.eq.length,maxVertices:S.names.length+3*t+pairs,forms,unique,checks,tests,small,curve};
}
if(require.main===module)console.log(JSON.stringify(run()));
module.exports=run;
