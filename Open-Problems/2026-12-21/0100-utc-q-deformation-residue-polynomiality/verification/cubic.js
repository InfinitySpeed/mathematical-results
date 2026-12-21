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

function compile(S,B,J){
 const n=S.names.length,parent=Array.from({length:n},(_,i)=>i);
 function r(x){return parent[x]===x?x:r(parent[x]);}
 for(const [x,y] of S.eq)parent[r(S.names.indexOf(x))]=r(S.names.indexOf(y));
 const T=S.plus.concat(S.zero), groups=new Map(), E=[],V=[],c=[];
 const addv=(tag,col)=>{const a=V.length;V.push(tag);c.push(col);return a;};
 const join=(x,y)=>E.push([x,y]);
 for(let i=0;i<T.length;i++){
  const p=T[i].map((x,j)=>{let l=addv('o'+i+'_'+j,j),g=r(S.names.indexOf(x));if(!groups.has(g))groups.set(g,[]);groups.get(g).push(l);return l;});
  if(i<S.plus.length||B>>BigInt(i-S.plus.length)&1n){join(p[0],p[1]);join(p[0],p[2]);join(p[1],p[2]);}
 }
 for(let i=0;i<n;i++)if(i===r(i)&&!groups.has(i))groups.set(i,[addv('z'+i,0)]);
 const F=[],potential=(x,y)=>F.push([x,y]);
 for(const L of groups.values()){
  const m=L.length;
  if(m===1)continue;
  if(m===2&&!(L[0]<3*T.length&&L[1]<3*T.length&&Math.floor(L[0]/3)===Math.floor(L[1]/3))){potential(...L);continue;}
  if(m<=3){const u=addv('a'+V.length,0);for(const x of L)potential(x,u);continue;}
  const P=Array.from({length:m-2},()=>addv('a'+V.length,0));
  for(let i=1;i<P.length;i++)potential(P[i-1],P[i]);
  potential(L[0],P[0]);potential(L[1],P[0]);
  for(let i=1;i+1<P.length;i++)potential(L[i+1],P[i]);
  potential(L[m-2],P.at(-1));potential(L[m-1],P.at(-1));
 }
 const eq=F.length,N=V.length;
 F.forEach(([x,y],i)=>{if(J>>BigInt(i)&1n){let w=addv('t'+i,[0,1,2].find(z=>z!==c[x]&&z!==c[y]));join(x,w);join(y,w);}});
 assert(E.every(([x,y])=>x!==y&&c[x]!==c[y]),'proper colors');
 assert(new Set(E.map(e=>e.map(a=>a).sort((a,b)=>a-b).join())).size===E.length,'simple');
 const deg=Array(V.length).fill(0);for(const [x,y] of E){deg[x]++;deg[y]++;}
 assert(deg.every(x=>x<=3),'subcubic');
 return [V,E,N,eq];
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
const N=7,F=kfield(2);let branches=0;
for(const Q of [
 {names:["a","b"],plus:[],zero:[],eq:[["a","b"]]},
 {names:["a","b","c"],plus:[["a","b","c"]],zero:[],eq:[]},
 {names:["a","b","c"],plus:[],zero:[["a","b","c"]],eq:[]},
 {names:["a","b"],plus:[["a","a","b"]],zero:[],eq:[]},
 {names:["a","b"],plus:[],zero:[["a","a","b"]],eq:[]},
]){
 const e=compile(Q,0n,0n)[3];
 let sum=0n;for(let B=0;B<1<<Q.zero.length;B++)for(let J=0;J<1<<e;J++){
  const ones=x=>x.toString(2).split('1').length-1;
  sum+=(-1n)**BigInt(ones(B))*BigInt(2-N)**BigInt(e-ones(J))*BigInt(literal(compile(Q,BigInt(B),BigInt(J)),F));branches++;
 }
 let direct=0,as={};function f(i){
  if(i<Q.names.length){for(const x of F.pts){as[Q.names[i]]=x;f(i+1);}return;}
  if(Q.eq.some(([x,y])=>as[x]!==as[y]))return;
  if(Q.plus.some(([x,y,z])=>!F.det(as[x],as[y],as[z])))return;
  if(Q.zero.some(([x,y,z])=>F.det(as[x],as[y],as[z])))return;direct++;
 } f(0);assert(sum===BigInt(direct),'inclusion-exclusion does not transfer');
}
let seed=11213013;const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
let sigs=[],games=0;
for(let p of [2,3,5]){
 const S=spec(p),z=(1n<<BigInt(S.zero.length))-1n;
 const [,,n,h]=compile(S,0n,0n),J=(1n<<BigInt(h))-1n;
 const complete=compile(S,z,J);
 let triangles=0;const adj=Array.from({length:complete[0].length},()=>[]);
 for(const [x,y] of complete[1]){adj[x].push(y);adj[y].push(x);}
 for(let a=0;a<adj.length;a++)for(const b of adj[a])if(b>a)for(const c of adj[b])if(c>b&&adj[c].includes(a))triangles++;
 assert(triangles===50,'unintended maximal graph triangles');
 sigs.push({p,n,h,max:complete[0].length,triangles});
 for(let j=0;j<600;j++){
  const randBits=k=>Array.from({length:Math.ceil(k/32)},()=>rand()).reduce((a,b)=>a<<32n|BigInt(b),0n)&((1n<<BigInt(k))-1n);
  const a=randBits(S.zero.length),b=randBits(h),[V,E]=compile(S,a,b);
  const ones=x=>x.toString(2).split('1').length-1;
  assert(V.length===n+ones(b)&&E.length===3*(S.plus.length+ones(a))+2*ones(b),'subcubic code count');
  games++;
 }
}
return {branches,sigs,games};
}
if(require.main===module)console.log(JSON.stringify(run()));
module.exports=run;
