
const frozen=[[0,2,3,1],[3,1,0,2],[1,3,2,0],[2,0,1,3]];
function cyclic(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+j)%n));}
function status(L){
 const n=L.length,nn=n*n,N=n**3;
 const sy=Array.from({length:n},(_,i)=>Array.from({length:n},(_,k)=>L[i].indexOf(k)));
 const co=Array.from({length:n},(_,j)=>Array.from({length:n},(_,k)=>L.findIndex(row=>row[j]===k)));
 const todo=[], edges=Array.from({length:N},()=>[]), need=new Uint8Array(N);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
 const id=i*nn+j*n+k;
 const p=[Math.sign(co[j][k]-i)*nn,Math.sign(sy[i][k]-j)*n,Math.sign(L[i][j]-k)];
 for(let q of p)if(q){need[id]++;edges[id+q].push(id)}
 if(!need[id])todo.push(id);
 }
 const on=new Uint8Array(N);
 for(let at=0;at<todo.length;at++){let a=todo[at];on[a]=1;for(let b of edges[a])if(!--need[b])todo.push(b);}
 const physical=new Uint8Array(N);for(let i=0;i<n;i++)for(let j=0;j<n;j++)physical[i*nn+j*n+L[i][j]]=1;
 let t;do{t=0;for(let i=n-1;i>=0;i--)for(let j=n-1;j>=0;j--)for(let k=n-1;k>=0;k--){
 const a=i*nn+j*n+k;if(!physical[a]&&((i&&physical[a-nn])||(i<n-1&&physical[a+nn]))&&((j&&physical[a-n])||(j<n-1&&physical[a+n]))&&((k&&physical[a-1])||(k<n-1&&physical[a+1]))){physical[a]=1;t++}
 }}while(t);
 if(!on.every((z,i)=>z===physical[i]))throw Error("different closure");
 return {on,n,count:todo.length};
}
function sep(a){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=j+1;k<a.length;k++)for(let l=k+1;l<a.length;l++){
 const [w,x,y,z]=[a[i],a[j],a[k],a[l]];if(y<w&&w<z&&z<x||x<z&&z<w&&w<y)return false;}return true;}
function projections(s){let n=s.length;for(let i=0;i<n;i++){if(new Set(s[i]).size!==n)return false;const col=s.map(a=>a[i]),sym=s.map(a=>a.indexOf(i));if(new Set(col).size!==n||!sep(s[i])||!sep(col)||!sep(sym))return false;}return true;}
function expand(A,B){let k=A.length,m=B[0].length;return Array.from({length:k*m},(_,i)=>Array.from({length:k*m},(_,j)=>{let x=Math.floor(i/m),y=Math.floor(j/m);return m*A[x][y]+B[x*k+y][i%m][j%m];}));}
let seed=709,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
let literal=0,allFine=0,mixed=0,valid=0,cellchecks=0,rigid=0;
function run(A,B){let k=A.length,m=B[0].length,n=k*m;
 const outer=status(A);const inner=B.map(status);const U=expand(A,B);if(!projections(U))throw Error("projection");
 const res=status(U),whole=outer.count===k**3&&inner.every(q=>q.count===m**3);
 if((res.count===n**3)!==whole)throw Error("whole");
 const tight=inner.every(q=>q.count===m**3);if(tight)allFine++;else mixed++;valid+=whole;
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){let i=Math.floor(a/m),j=Math.floor(b/m),z=Math.floor(c/m),d=(a*n+b)*n+c; const q=outer.on[(i*k+j)*k+z];const inside=A[i][j]===z;
 if(res.on[d]>q||tight&&res.on[d]!==q||inside&&res.on[d]!==inner[i*k+j].on[((a%m)*m+b%m)*m+c%m])throw Error("cell");
 cellchecks++;if(inside)rigid++;}
 literal++;
}
for(let k=2;k<=7;k++)for(let m=2;m<=7;m++)for(let z=0;z<12;z++){
 let As=(k===4?[frozen,cyclic(4)]:[cyclic(k)]),Bs=(m===4?[frozen,cyclic(4)]:[cyclic(m)]);
 let A=As[z%As.length];let B=Array.from({length:k*k},()=>Bs[Math.floor(random()*Bs.length)]);
 if(z%3===0)B.fill(cyclic(m));run(A,B);}
for(let mask=0;mask<16;mask++)for(let outer of [cyclic(2),[[1,0],[0,1]]])run(outer,Array.from({length:4},(_,j)=>mask>>j&1?frozen:cyclic(4)));
console.log({literal,allFine,mixed,valid,cellchecks,rigid,seed,frozen:status(frozen).count});

let extra=new Set();
for(let x of [-1,1])for(let y of [-1,1])for(let t=0;t<8;t++){
 const square=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>(x*i+y*j+t+24)%8));
 if(!projections(square)||status(square).count!==512)throw Error("extra family");
 for(let m of [2,4])if(new Set(square.slice(0,m).flatMap(r=>r.slice(0,m).map(z=>Math.floor(z/m)))).size<2)throw Error("unexpected block");
 extra.add(JSON.stringify(square));
}
if(extra.size!==32)throw Error("duplicates");
console.log("extra non-block order-eight perfect squares",extra.size);
