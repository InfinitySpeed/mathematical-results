// Node.js or plain JavaScript with a console; all arithmetic below is exact.
const check=(x,s)=>{if(!x)throw Error(s)};
const graph=(n,e)=>{let a=Array(n).fill(0);for(let [x,y] of e){a[x]|=1<<y;a[y]|=1<<x;}return a};
const path=n=>graph(n,Array.from({length:n-1},(_,i)=>[i,i+1]));
const pc=x=>{let z=0;while(x){x&=x-1;z++}return z};
const rnd=(()=>{let s=11409701;return m=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)%m}})();
const fibers=m=>m.flatMap((k,g)=>Array(k).fill(g));
function profile(G,H,m,n,T,U,build=false){
  const A=fibers(m),B=fibers(n),cells=[];
  let cost=0,large=0,bad=0;
  let D=build?Array.from(A,()=>Array(B.length).fill(false)):null;
  for(let g=0;g<G.length;g++)for(let h=0;h<H.length;h++){
    let I=[],J=[],X=[],Y=[];
    for(let i=0;i<A.length;i++)if(A[i]===g){if(T[i]>>h&1)I.push(i);if(!(T[i]&H[h]))X.push(i)}
    for(let j=0;j<B.length;j++)if(B[j]===h){if(U[j]>>g&1)J.push(j);if(!(U[j]&G[g]))Y.push(j)}
    if((!I.length)!==(!J.length))return null;
    let u=X.length,v=Y.length;
    if(u&&v&&(X.some(i=>!(T[i]>>h&1))||Y.some(j=>!(U[j]>>g&1))))return null;
    if(u&&v){bad++;if(u>1&&v>1)large++}
    let r=I.length-(v?u:0),c=J.length-(u?v:0);
    cost+=u*v+Math.max(r,c);cells.push([g,h,u,v]);
    if(build&&I.length){
      if(u&&v)for(let i of X)for(let j of Y)D[i][j]=true;
      let L=I.filter(i=>!v||!X.includes(i)),R=J.filter(j=>!u||!Y.includes(j));
      for(let k=0;k<Math.max(L.length,R.length);k++)D[L[k]??I[0]][R[k]??J[0]]=true;
    }
  }
  return {cost,large,bad,D,cells};
}
function literal(G,H,m,n,D){
  const A=fibers(m),B=fibers(n);let T=Array(A.length).fill(0),U=Array(B.length).fill(0),cost=0,dom=true;
  for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){
    if(D[i][j]){T[i]|=1<<B[j];U[j]|=1<<A[i];cost++;continue}
    let ok=A.some((g,k)=>D[k][j]&&(G[A[i]]>>g&1))||B.some((h,k)=>D[i][k]&&(H[B[j]]>>h&1));dom&&=ok;
  }
  return {dom,T,U,cost};
}
function* raw(ms,q){
  let a=[];function* gen(g,k,lo){if(g===ms.length){yield a.slice();return}
    if(k===ms[g]){yield*gen(g+1,0,0);return}
    for(let t=lo;t<(1<<q);t++){a.push(t);yield*gen(g,k+1,t);a.pop();}}
  yield*gen(0,0,0);
}
function opt(G,H,m,n){
  let all=Infinity,reduced=Infinity,free=Infinity,count=0;
  const Uall=[...raw(n,G.length)];
  for(let T of raw(m,H.length))for(let U of Uall){let a=profile(G,H,m,n,T,U);if(!a)continue;count++;
    all=Math.min(all,a.cost);if(!a.large)reduced=Math.min(reduced,a.cost);if(!a.bad)free=Math.min(free,a.cost);}
  return {all,reduced,free,count};
}
function exact(G,H,m,n,total=false){
  const A=fibers(m),B=fibers(n),L=A.length*B.length,full=(1n<<BigInt(L))-1n;
  let cover=Array(L).fill(0n),choices=Array.from({length:L},()=>[]);
  for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)for(let a=0;a<A.length;a++)for(let b=0;b<B.length;b++){
    if((!total&&i===a&&j===b)||(i===a&&(H[B[j]]>>B[b]&1))||(j===b&&(G[A[i]]>>A[a]&1))){
      cover[i*B.length+j]|=1n<<BigInt(a*B.length+b);choices[a*B.length+b].push(i*B.length+j);
    }}
  if(choices.some(x=>!x.length))return Infinity;
  const order=choices.map((x,i)=>i).sort((a,b)=>choices[a].length-choices[b].length);
  let seen=new Map([[0n,0]]);
  function rec(S){if(seen.has(S))return seen.get(S);let j=order.find(i=>(S>>BigInt(i))&1n),p=Infinity;
    for(let k of choices[j])p=Math.min(p,1+rec(S&~cover[k]));
    seen.set(S,p);return p;}
  return rec(full);
}
let n1=0,n2=0,n3=0,states=0,strict=null,totalSize=0;
const e=path(2),p=path(3),c=graph(3,[[0,1],[1,2],[2,0]]);
let forcedControls=0;
function testPlacement(G,H,m,n,D,required=false){
  const A=fibers(m),B=fibers(n);let l=literal(G,H,m,n,D);
  if(!l.dom){check(!required,'forced control invalid');return}let a=profile(G,H,m,n,l.T,l.U,true);check(a&&a.cost<=l.cost,'profile cannot increase');
  let q=literal(G,H,m,n,a.D);check(q.dom&&String(q.T)===String(l.T)&&String(q.U)===String(l.U)&&q.cost===a.cost,'literal realization');
  if(required){check(a.large>0,'large rectangle missing');forcedControls++;}n1++;totalSize+=A.length*B.length;
  if(G.every(Boolean)&&H.every(Boolean)){
    let T=l.T.slice(),U=l.U.slice(),prev=a.cost;
    for(let step=0;step<G.length*H.length;step++){
      let k=a.cells.find(x=>x[2]>1&&x[3]>1);if(!k)break;const [i,j,u,v]=k;
      if(u<=v){let z=H[j]&-H[j];for(let x=0;x<A.length;x++)if(A[x]===i&&!(T[x]&H[j])){T[x]|=z;
          // Activate the opposite endpoint of each requested edge if no one was active in that block yet.
          const h=31-Math.clz32(z);if(!U.some((s,y)=>B[y]===h&&(s>>i&1)))U[B.indexOf(h)]|=1<<i;
        }}else{let z=G[i]&-G[i];for(let y=0;y<B.length;y++)if(B[y]===j&&!(U[y]&G[i])){U[y]|=z;
          const g=31-Math.clz32(z);if(!T.some((s,x)=>A[x]===g&&(s>>j&1)))T[A.indexOf(g)]|=1<<j;
        }}
      a=profile(G,H,m,n,T,U,true);check(a&&a.cost<=prev,'repair must not increase');prev=a.cost;n3++;
    }
    check(!a.large,'large defects remain');check(literal(G,H,m,n,a.D).dom,'repair literal');
  }
}
for(let t=0;t<2100;t++){
  const g=1+rnd(4),h=1+rnd(4);
  const mk=n=>graph(n,Array.from({length:n},(_,i)=>Array.from({length:i},(_,j)=>[i,j])).flat().filter(()=>rnd(7)<3));
  const G=mk(g),H=mk(h),m=Array.from(G,()=>1+rnd(4)),n=Array.from(H,()=>1+rnd(4));
  const A=fibers(m),B=fibers(n),D=A.map(()=>B.map(()=>rnd(13)<2+t%8));testPlacement(G,H,m,n,D);
}
for(let a=2;a<=6;a++)for(let b=2;b<=6;b++)for(let c=2;c<=6;c++)for(let d=2;d<=6;d++){
 let m=[a,b],n=[c,d],D=fibers(m).map(g=>fibers(n).map(h=>g===h));testPlacement(e,e,m,n,D,true);
}
function* vv(g){for(let z=0;z<(1<<g);z++)yield Array.from({length:g},(_,i)=>1+(z>>i&1))}
for(let G of [e,p,c,[0],[0,0],graph(3,[[0,1]])])for(let H of [e,p,c,[0]]){
  for(let m of vv(G.length))for(let n of vv(H.length)){
    if(fibers(m).length*fibers(n).length>12 || (G.length===3&&H.length===3))continue;
    let z=opt(G,H,m,n),v=exact(G,H,m,n);check(z.all===v,'exact exhaustive disagreement');states+=z.count;n2++;
    if(G.every(Boolean)&&H.every(Boolean)){
      check(z.reduced===z.all&&z.free<=z.all+G.length*H.length,'linear reduction');
      if(z.free>z.all&&!strict)strict={G,H,m,n,z};
    }
  }
}
let regular=0;for(let t=1;t<=25;t++){let A=[t,t],D=Array.from({length:2*t},()=>Array(2*t).fill(false));
  for(let x=0;x<t;x++){D[x][x]=true;D[x][t+x]=true}
  let l=literal(e,e,A,A,D);check(l.dom&&l.cost===2*t&&Math.ceil(4*t*t/(2*t+1))===2*t,'balanced Ktt');
  regular++;}
console.log(JSON.stringify({literalFeasiblePlacements:n1,forcedControls,literalCells:totalSize,independentOptima:n2,feasibleTypes:states,nonincreasingRepairs:n3,balancedKtt:regular,strictGap:strict,strictPath:{ordinary:exact(path(4),path(4),[1,1,1,1],[1,1,1,1]),total:exact(path(4),path(4),[1,1,1,1],[1,1,1,1],true)}}));

let bip=0,threshold=0;
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let t=1;t<=5;t++)if((a+b)*t<=18){
  const K=graph(t,Array.from({length:t},(_,i)=>Array.from({length:i},(_,j)=>[i,j])).flat());
  const expect=Math.min(a+b,2*t,Math.max(t,Math.min(a,b)));
  check(exact(e,K,[a,b],Array(t).fill(1))===expect,'independent oracle K_ab x K_t');bip++;
}
for(let t=1;t<=40;t++){
  for(let m of [Math.max(1,2*t-1),2*t,2*t+1]){
    let best=Math.min(2*m,2*t,Math.max(t,m));
    check((best===2*t)===(m>=2*t),'sharp threshold');
    threshold++;
  }
}
console.log(JSON.stringify({bipartiteByCliqueOracle:bip,sharpThresholdArithmetic:threshold}));
