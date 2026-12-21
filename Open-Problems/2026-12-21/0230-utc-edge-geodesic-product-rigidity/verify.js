// Torus translation and direct path controls
console.log((()=>{

function geom(a){let d=a.length,m=[1];for(let n of a)m.push(m.at(-1)*n);
 const N=m.at(-1),E=(i,x)=>i*N+x, coord=(x,i)=>Math.floor(x/m[i])%a[i],
 shift=(x,i,s)=>x+(((coord(x,i)+s+a[i])%a[i])-coord(x,i))*m[i],
 h=a.map(n=>n>>1);
 const paths=[];
 function rec(start,x,sign,left,P,V){
  if(left.every(v=>!v)){paths.push({start,P:P.slice(),V:V.slice()});return;}
  left.forEach((v,i)=>{if(!v)return;left[i]--;let y=shift(x,i,sign[i]);P.push(E(i,sign[i]>0?x:y));V.push(y);rec(start,y,sign,left,P,V);V.pop();P.pop();left[i]++;});
 }
 for(let x=0;x<N;x++)for(let s=0;s<1<<d;s++)rec(x,x,a.map((_,i)=>s>>i&1?1:-1),h.slice(),[],[x]);
 return {a,N,E,h,paths,m,coord,shift};
}
function literal(G){let {a,N,paths}=G,valid=0,min=Infinity,Opt=[];
 const P=[...new Set(paths.map(p=>p.P.reduce((s,e)=>s|1<<e,0)))];
 for(let s=0;s<1<<(N*a.length);s++){if(P.some(p=>!(p&s)))continue;
 let t=s,c=0;while(t){t&=t-1;c++;}valid++;if(c<=min){if(c<min)Opt=[];min=c;Opt.push(s);}
 }return {min,valid,Opt,P:P.length};
}
function bounds(a){const N=a.reduce((s,n)=>s*n,1),h=a.map(n=>n>>1),t=a.map(n=>2+n%2), delta=h.map((x,i)=>x-(a[i]%2&&a[i]>=7?(a[i]-2)/2:a[i]/t[i]));let M=0;
 for(let s=1;s<1<<a.length;s++){let D=0,M0=0,ok=true;
 for(let i=0;i<a.length;i++)if(s>>i&1){if(!delta[i]){if((s&(s-1))===0)M=Math.max(M,h[i]);ok=false;break;}D+=1/delta[i];M0+=h[i]/delta[i];}
 if(ok)M=Math.max(M,(M0-1)/D);}
 const up=Math.min(...a.map((n,i)=>N/n*t[i])),exact=a.some((n,i)=>Math.max(...h.filter((_,j)=>j!==i),0)<=(n%2?Math.min(n/3,2):n/2)&&N/n*t[i]===up);return {N,M,low:exact?up:Math.ceil(N/M-1e-10),up, frac:Math.ceil(N/Math.max(...h))};}
function audit(G,S){
 const {a,N,E,h,coord,shift,paths,m}=G,s=a.map((_,i)=>S.slice(i*N,(i+1)*N).reduce((a,b)=>a+b,0));
 if(paths.some(P=>P.P.every(e=>!S[e])))throw Error('not cover');
 let tests=[];
 for(let i=0;i<a.length;i++){
 const D=Array.from({length:a[i]},()=>new Set()),H=h[i];
 let counts=[0,0,0,0],idx=x=>x-coord(x,i)*m[i];
 for(let y=0;y<N;y++)if(!coord(y,i)){
 let q=0;for(let j=0;j<a[i];j++)q+=S[E(i,y+j*m[i])];counts[Math.min(3,q)]++;
 for(let j=0;j<a[i];j++){let z=y+j*m[i],v=z,P=[z],ok=true;
 for(let l=0;l<H;l++){if(S[E(i,v)])ok=false;v=shift(v,i,1);P.push(v);}
 if(ok)for(let w of [P[0],P.at(-1)])D[coord(w,i)].add(y);}
 }
 let old=D.reduce((s,set)=>s+set.size,0),rhs=s.reduce((u,b,j)=>u+(i!==j?b*h[j]:0),0),expanded=0,gridCap=0;
 for(let z=0;z<a[i];z++){

 let blocked=0,support=0;
 for(let x=z*m[i];x<N;x++)if(coord(x,i)===z){
  let y=x,hit=false,touch=D[z].has(idx(x));
  for(let j=0;j<a.length;j++)if(j!==i)for(let k=0;k<h[j];k++){hit ||= Boolean(S[E(j,y)]);y=shift(y,j,1);}touch ||= D[z].has(idx(y));
  if(touch&&!hit)throw Error('inserted path unblocked');if(hit)blocked++;if(touch)support++;
 }
 expanded+=support;gridCap+=blocked;
 }
 const minD=a[i]*(counts[0]+counts[1])+(a[i]%2?2*counts[2]:0);
 if(Math.min(a[i]/(2+a[i]%2),2)*( (2+a[i]%2)*N/a[i]-s[i])>old+1e-8||minD>old||old>expanded||expanded>gridCap||gridCap>rhs)throw Error(JSON.stringify({a,old,expanded,gridCap,rhs,minD}));
 tests.push({old,expanded,rhs,counts});
 }
 return tests;
}
function fixtures(){let rng=12345,r=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296), sizes=[[3,3],[3,4],[4,4],[5,3],[7,3],[9,3],[5,5],[5,7],[7,7],[3,3,3],[3,3,5],[3,5,7],[5,5,5],[3,4,5],[7,5,4]];
 let out=[];
 for(const a of sizes){let G=geom(a),{N,paths}=G,d=a.length,result={a,...bounds(a),literalPaths:paths.length,structured:0,randomCovers:0,randomInvalid:0,strictExpansion:0};
 for(let i=0;i<d;i++){let S=Array(d*N).fill(0),T=a[i]%2?[0,G.h[i],a[i]-1]:[0,G.h[i]];
  for(let x=0;x<N;x++)if(T.includes(G.coord(x,i)))S[G.E(i,x)]=1;
  let C=audit(G,S);result.structured++;if(C.some(u=>u.expanded>u.old))result.strictExpansion++;
 }
 for(let l=0;l<10;l++){let S=Array.from({length:d*N},()=>Number(r()<0.45));
 for(const P of paths)if(P.P.every(e=>!S[e])){result.randomInvalid++; break;}
 if(paths.some(P=>P.P.every(e=>!S[e])))continue;
 let C=audit(G,S);result.randomCovers++;if(C.some(u=>u.expanded>u.old))result.strictExpansion++;
 }
 for(let l=0;l<3;l++){let S=Array(d*N).fill(1);
 const by=Array.from({length:d*N},()=>[]);for(let z=0;z<paths.length;z++)for(const e of paths[z].P)by[e].push(z);let counts=new Uint8Array(paths.length).fill(G.h.reduce((u,v)=>u+v,0));for(let i=0;i<3*d*N;i++){let e=Math.floor(r()*S.length);if(!S[e]||by[e].some(z=>counts[z]===1))continue;S[e]=0;for(const z of by[e])counts[z]--;}
 let C=audit(G,S);result.randomCovers++;if(C.some(u=>u.expanded>u.old))result.strictExpansion++;
 }
 if(a.join()==='3,3'){let L=literal(G);result.exact={min:L.min,valid:L.valid,geodesics:L.P,opts:L.Opt.length};if(L.min!==result.up||L.Opt.length!==2)throw Error(JSON.stringify(result));for(const s of L.Opt)audit(G,Array.from({length:18},(_,e)=>s>>e&1));}
 out.push(result);
 }
 return out;}
return fixtures();
})());

// Boxes packing replay
console.log((()=>{

function certify(a){
 let d=a.length,q=1<<d,all=q-1,M=[1];a.forEach(k=>M.push(M.at(-1)*k));
 let used=new Set(),paths=0,edgeCount=0,next=a.map(n=>n-1),cornerAlloc=new Map();
 function code(x){return x.reduce((s,t,i)=>s+t*M[i],0);}
 const mode=d%2?"odd":"even";
 for(let i=0;i<d;i++)for(let A=0;A<q;A++)if(!(A>>i&1)){
  if(a[i]<3)continue;
  const parity=A.toString(2).split("1").length%2===0?1:0;
  if(a[i]===3&&parity)continue;
  const x=a.map((n,j)=>(A>>j&1)*(n-1)),P=[code(x)],B=all^A;
  function move(j,t){while(t!==x[j]){x[j]+=Math.sign(t-x[j]);P.push(code(x));}}
  const js=Array.from({length:d},(_,t)=>t).filter(t=>t!==i);
  const lane=mode==="odd"?1+parity:1+2*js.slice(0,-1).reduce((s,j)=>s^(A>>j&1),0)+(((A>>js.at(-1))^(A>>js.at(-2)))&1);
  move(i,lane);
  for(let j=0;j<d;j++)if(j!==i)move(j,(B>>j&1)*next[j]);move(i,next[i]);
  if(P.length!==next.reduce((s,z)=>s+z,1)||code(x)!==P.at(-1))throw Error("not diameter path");
  for(let t=1;t<P.length;t++){let u=P[t-1],v=P[t],coords=a.map((n,j)=>[Math.floor(u/M[j])%n,Math.floor(v/M[j])%n]);
   if(coords.reduce((s,[x,y])=>s+Math.abs(x-y),0)!==1)throw Error("not an edge");
   let e=Math.min(u,v)*M[d]+Math.max(u,v);if(used.has(e))throw Error("collision");used.add(e);edgeCount++;
  }paths++;
 }
 const expected=a.reduce((s,k)=>s+(k>=4?q/2:k===3?q/4:0),0);
 if(paths!==expected)throw Error("packing mismatch");
 let cover=new Set();
 for(let A=0;A<q;A+=2){const x=a.map((n,j)=>(A>>j&1)*(n-1));for(let j=0;j<d;j++){let u=code(x),v=u+M[j]*(A>>j&1?-1:1);cover.add(Math.min(u,v)*M[d]+Math.max(u,v));}}
 return {d,paths,edgeCount,cornerCover:cover.size};
}
let round={boxes:0,paths:0,edges:0,sharp:0},fixtures=[];
for(let d=3;d<=8;d++)for(let j=0;j<24;j++){
 if(!(d%2)&&j>=12)continue;const a=Array.from({length:d},(_,i)=>!(d%2)?6+((i*29+7*j+i*j)%3):j<12?4+((i*29+7*j+i*j)%3):2+((i*29+7*j+i*j)%4));
 const x=certify(a);round.boxes++;round.paths+=x.paths;round.edges+=x.edgeCount;
 if(a.every(n=>n>=4)){if(x.paths!==x.cornerCover)throw Error("not sharp");round.sharp++;}
 if(d<5&&(j===0||j===16))fixtures.push({a,...x});
}
return {round,fixtures};

})());

// Rectangular path enumeration
console.log((()=>{

function test(n,m){const pairs=[];for(let x=0;x<n;x++)for(let y=0;y<m;y++){let a=x*m+y;if(x+1<n)pairs.push([a,a+m]);if(y+1<m)pairs.push([a,a+1]);}
 const idx=(a,b)=>pairs.findIndex(([u,v])=>Math.min(a,b)===u&&Math.max(a,b)===v);
 const P=[];
 for(let sign of [1,-1]){
 let y0=sign>0?0:m-1,y1=m-1-y0;
 function rec(x,y,s){if(x===n-1&&y===y1){P.push(s);return;}let a=x*m+y;if(x<n-1)rec(x+1,y,s|1n<<BigInt(idx(a,a+m)));if(y!==y1)rec(x,y+sign,s|1n<<BigInt(idx(a,a+sign)));}rec(0,y0,0n);
 }
 let counts=[],edgeSet;
 for(let k=0;k<=4;k++){let found=0,tested=0;
 function rec(j,left,s,L){if(!left){tested++;if(P.every(p=>p&s)){found++;edgeSet=L;}return;}
 for(let z=j;z<=pairs.length-left;z++)rec(z+1,left-1,s|1n<<BigInt(z),[...L,z]);}
 rec(0,k,0n,[]);counts.push({k,found,tested});if(found)break;
 }
 return {n,m,paths:P.length,counts,edgeSet:edgeSet.map(i=>pairs[i])};
}
return [[2,2],[2,3],[2,4],[3,3],[3,4],[4,4],[4,5],[5,5]].map(x=>test(...x));

})());

// Independent rectangular reachability
console.log((()=>{

let out=[];
for(let n=2;n<=4;n++){
 let E=Array.from({length:n*n},()=>new Map()),cnt=0;
 for(let a=0;a<n*n;a++)for(let b=0;b<a;b++)if(Math.abs(a%n-b%n)+Math.abs((a/n|0)-(b/n|0))===1){const bit=1<<cnt++;E[a].set(b,bit);E[b].set(a,bit);}
 const reach=(S,y)=>{let layers=Array(n*n).fill(false),s=y===0?1:-1;layers[y]=true;
 for(let x=0;x<n;x++)for(let yy=0;yy<n;yy++){const a=x*n+y+s*yy;if(!layers[a])continue;
 if(x<n-1&&!(S&E[a].get(a+n)))layers[a+n]=true;
 if(yy<n-1&&!(S&E[a].get(a+s)))layers[a+s]=true;
 }return layers[(n-1)*n+n-1-y];};
 let count=0,min=n;
 function go(j,k,S){if(!k){count++;if(!reach(S,0)&&!reach(S,n-1))throw Error("unexpected smaller transversal");return;}
 for(let i=j;i<=cnt-k;i++)go(i+1,k-1,S|(1<<i));}
 for(let k=0;k<min;k++)go(0,k,0);
 out.push({n,count});
}return out;
})());
console.log((()=>{
 const n=4,m=4,G=(s)=>{const o=[];function go(x,y,E){if(x===n-1&&y===(s===1?m-1:0)){o.push(E);return;}for(let [u,v] of [[x+1,y],[x,y+s]])if(u<n&&v>=0&&v<m){let a=x*m+y,b=u*m+v,k=BigInt(Math.min(a,b)*n*m+Math.max(a,b));go(u,v,E|1n<<k);}}go(0,s===1?0:m-1,0n);return o;};
 const f=G(1),g=G(-1);let tests=0;
 for(let i=0;i<f.length;i++)for(let j=0;j<i;j++)if(!(f[i]&f[j]))for(let k=0;k<g.length;k++)for(let l=0;l<k;l++)if(!(g[k]&g[l])){tests++;if(!((f[i]|f[j])&(g[k]|g[l])))throw Error("unexpected packing");}
 return {checksForFourPacking4x4:tests};
})());