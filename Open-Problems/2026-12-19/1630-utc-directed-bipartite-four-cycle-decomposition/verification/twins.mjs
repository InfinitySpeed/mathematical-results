function verify(k){
const E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)E.push([i,j]);const ix=(a,b)=>E.findIndex(e=>e.includes(a)&&e.includes(b));
const z=Array(E.length).fill(0),C=new Map();let visited=0,leaves=0;
z[ix(0,1)]=1;
function go(v,s,T,l,last){visited++;for(let u=0;u<=Math.min(k-1,last+1);u++)if(u!==v){let i=ix(v,u);if(z[i]*s<0)continue;const B=1<<(2*u+(s===1?1:0));z[i]+=s;
if(u===0&&s===-1){if(l>=3){leaves++;const key=z.join(',');if(!C.has(key))C.set(key,z.slice());}}else if(!(T&B)&&l<2*k-1)go(u,-s,T|B,l+1,Math.max(last,u));
z[i]-=s;}}
go(1,-1,1|(1<<3),1,1);
const twins=k-4,m=2*k-4, mask=(1<<m)-1, pre=(1<<twins)-1;
const cnt={}, hits={},repr=new Map(),normal={};
function key(A,s){return A.map(row=>row.map(x=>s*x).sort((a,b)=>a-b).join(',')).sort().join(';');}
function iso(A,B,s){
 const X=A.map(r=>r.slice().sort((a,b)=>a-b).join(',')),Y=B.map(r=>r.map(x=>s*x).sort((a,b)=>a-b).join(','));
 const ord=[],I=Array(k).fill(-1);
 function go(used){
  if(ord.length===k)return true;
  let p=-1,can=[];
  for(let i=0;i<k;i++)if(I[i]<0){
   const V=[];for(let j=0;j<k;j++)if(!(used>>j&1)&&X[i]===Y[j]&&ord.every(u=>A[i][u]===s*B[j][I[u]]))V.push(j);
   if(!V.length)return false;if(p<0||V.length<can.length){p=i;can=V;if(V.length===1)break;}
  }
  ord.push(p);for(const j of can){I[p]=j;if(go(used|1<<j))return true;I[p]=-1;}ord.pop();return false;
 }
 return go(0);
}
function keep(v){
 const A=Array.from({length:k},()=>Array(k).fill(0));
 E.forEach(([i,j],z)=>A[i][j]=A[j][i]=v[z]);const p=key(A,1),q=key(A,-1);const h=p<q?p:q;const R=repr.get(h)??[];
 if(R.some(B=>iso(A,B,1)||iso(A,B,-1)))return false;R.push(A);repr.set(h,R);return true;
}
let calls=0,maxNodes=0,cap=0,nFail=0,arcs=0,instances=0,first=[],literalTiles=0;
for(const v of C.values()){
 const cols=[];for(let i=0;i<E.length;i++){const [x,y]=E[i];let a=pre|(1<<(twins+x))|(1<<(twins+y));if(v[i]<0)a^=mask;for(let j=0;j<Math.abs(v[i]);j++)cols.push(a);}
 let n=cols.length;cnt[n]=(cnt[n]??0)+1;if(!keep(v))continue;normal[n]=(normal[n]??0)+1;instances++;
 const M=(1n<<BigInt(m*n))-1n, options=Array.from({length:m*n},()=>[]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const p=cols[i]&~cols[j],q=cols[j]&~cols[i];
  for(let a=0;a<m;a++)if(p>>a&1)for(let b=0;b<m;b++)if(q>>b&1){
   const rr=[m*i+a,m*i+b,m*j+a,m*j+b],Z=rr.reduce((s,x)=>s|(1n<<BigInt(x)),0n);
   rr.forEach(x=>options[x].push(Z));arcs++;
 }}
 let pos=0,timeout=false,witness=[];
 function solve(T){if(!T)return true;if(++pos>20000){timeout=true;return false;}
  let R=null;for(let j=0;j<m*n;j++)if(T>>BigInt(j)&1n){const S=options[j].filter(p=>(T&p)===p);if(!S.length)return false;if(!R||S.length<R.length){R=S;if(S.length===1)break;}}
  for(const z of R){witness.push(z);if(solve(T^z))return true;witness.pop();if(timeout)return false;}return false;
 }
 let h=solve(M);calls+=pos;maxNodes=Math.max(pos,maxNodes);if(h){hits[n]=(hits[n]??0)+1;let used=0n;for(const z of witness){if(used&z)throw Error('repeated cell');used|=z;let pts=[];for(let i=0;i<m*n;i++)if(z>>BigInt(i)&1n)pts.push([i%m,Math.floor(i/m)]);let r=[...new Set(pts.map(e=>e[0]))],c=[...new Set(pts.map(e=>e[1]))];if(pts.length!==4||r.length!==2||c.length!==2||(((cols[c[0]]>>r[0])^(cols[c[1]]>>r[1]))&1)||(((cols[c[0]]>>r[0])^(cols[c[0]]>>r[1]))&1)!==1||(((cols[c[0]]>>r[0])^(cols[c[1]]>>r[0]))&1)!==1)throw Error('invalid checkerboard');literalTiles++;}if(used!==M)throw Error('partial coverage');}else if(timeout){cap++;if(first.length<5)first.push({v,cols});}else {nFail++;if(first.length<5)first.push({v,cols});}
}
return {k,m,visited,leaves,unique:C.size,cnt,hits,normal,calls,maxNodes,cap,nFail,arcs,instances,literalTiles,first};}
const r=verify(Number(process.argv[2]??6));if(r.cap||r.nFail||Object.values(r.hits).reduce((a,b)=>a+b,0)!==r.instances)throw Error("unresolved packet");console.log(r);
