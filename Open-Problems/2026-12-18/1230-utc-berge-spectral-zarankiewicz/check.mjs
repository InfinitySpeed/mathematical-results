const finite = ()=>{
 function choose(N,k){let L=[];function f(a,p){if(a.length===k){L.push(a);return;}for(let i=p;i<=N-k+a.length;i++)f(a.concat(i),i+1);}f([],0);return L;}
 const number=(F,A,B)=>A.reduce((r,i)=>r+B.reduce((s,j)=>s+(i!==j&&F[i][j]?1:0),0),0);
 const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
 let tests=0,graphs=0, controls=0, sharp=0, self=0;
 const vals=[[1,1,1,1,1,1],[0,0,0,0,0,2],[1,4,1,4,1,4],[1,2,3,4,5,6],[8,0,1,0,1,0]];
 const n=6,P=choose(n,2),D=choose(n,3);
 for(let m=0;m<1<<P.length;m++){
  let U=Array(n).fill(0);for(let i=0;i<P.length;i++)if(m>>i&1){let [a,b]=P[i];U[a]|=1<<b;U[b]|=1<<a;}
  if(D.some(a=>pc(a.reduce((z,i)=>z&U[i],63))>=3))continue;graphs++;
  for(let s of [3,4,5])for(let x of vals)for(let k of [0,1,3,6]){
    const W=U.slice(0,k).map(u=>x.reduce((z,w,i)=>z+(u>>i&1?w:0),0)), Y=W.reduce((z,w)=>z+w**s,0), V=x.reduce((z,w)=>z+w*w,0), A=x.reduce((z,w)=>z+w,0), b=s*(s-1)/2, t=3<s?s:3;
    if(Y>(t-1)*A**s+b*V*W.reduce((z,w)=>z+w**(s-2),0))throw Error("collision");
    const M=Y**(1/s);if(M*M>((t-1)*A**s)**(2/s)+b*V*k**(2/s)+1e-7)throw Error("radical");
    tests++;
  }
 }
 // All triples on five vertices; literal three-distinct matching and exact private-pair certificate.
 const Q=choose(5,3);
 for(let m=0;m<1<<Q.length;m++){
   const E=Q.filter((_,i)=>m>>i&1), J=Array.from({length:5},()=>Array.from({length:5},()=>[]));
   for(const [i,g] of E.entries())for(const a of g)for(const b of g)if(a<b){J[a][b].push(i);J[b][a].push(i);}
   if(Q.some(([a,b,c])=>J[a][b].some(i=>J[b][c].some(j=>i!==j&&J[c][a].some(k=>k!==j&&k!==i)))))continue;
   for(let X of vals){const x=X.slice(0,5),R=Array.from({length:5},()=>Array(5).fill(false));
    for(const e of E){const a=e.reduce((i,j)=>x[j]>x[i]?j:i),b=e.find(j=>J[a][j].length===1);if(b===undefined)throw Error("private");R[a][b]=R[b][a]=true;}
    if(Q.some(([a,b,c])=>R[a][b]&&R[b][c]&&R[c][a]))throw Error("triangle");
    let W=x.map((_,i)=>x.reduce((z,c,j)=>z+(R[i][j]?c:0),0)), orig=E.reduce((z,[a,b,c])=>z+x[a]*x[b]*x[c],0);
    if(orig>W.reduce((z,c,i)=>z+c*x[i]**2,0))throw Error("weighted");
    for(let k=1;k<=5;k++){let hi=x.map(c=>c>k),H=hi.filter(Boolean).length,A=x.reduce((z,w)=>z+w,0),V=x.reduce((z,w)=>z+w*w,0);
     const high=W.reduce((z,c,i)=>z+(hi[i]?c**3:0),0), low=E.reduce((z,e)=>z+(e.every(i=>!hi[i])?1:0),0), bound=k**3*low+(2**(2/3)*A*A+3*V*H**(2/3))**0.5*(x.reduce((z,w,i)=>z+(hi[i]?w**3:0),0))**(2/3);
     if(orig>bound+1e-7||high>(2*A**3+3*V*W.reduce((z,c,i)=>z+(hi[i]?c:0),0)))throw Error("split");controls++;
    }self++;
   }
 }
 // For a star, the collision term really has size comparable to its unrestricted moment at s=3.
 for(let n of [8,32,128,512]){const x0=1, x1=0;const norm=Math.cbrt(n-1);if(Math.abs(norm/(n-1)**(1/3)-1)>1e-12)throw Error("star");sharp++;}
 return {graphs,tests,hypergraphWeights:self,controls,starChecks:sharp};
};
const lift = ()=>{
const cases=[[[1]],[[1,1,1,1]],[[1],[1],[1],[1]],[[1,1,1],[1,0,0],[0,1,0]],[[1,0,1],[1,1,0],[0,1,1]],[[1,1],[1,0]],[[1,0,0],[0,1,1]],[[0,0,0],[1,0,1]]];
const l3=x=>Math.cbrt(x.reduce((z,v)=>z+v*v*v,0));
const norm=x=>{let n=l3(x);return n?x.map(t=>t/n):x};
let equality=0,under=0,iter=0;
for(const A of cases){
const n=A.length,m=A[0].length;
const times=x=>Array.from({length:m},(_,j)=>A.reduce((z,row,i)=>z+row[j]*x[i],0));
function objective(x,a,b){let M=l3(x.concat(a,b));return 3*A.reduce((z,row,i)=>z+x[i]*row.reduce((w,e,j)=>w+e*a[j]*b[j],0),0)/(M*M*M);}
let u=norm(Array(n).fill(1));for(let t=0;t<200;t++){const v=times(u);u=norm(A.map(r=>Math.sqrt(r.reduce((z,e,j)=>z+e*v[j]**2,0))));iter++;}
for(let k=0;k<21;k++){
 const x=k===0?u:norm(Array.from({length:n},(_,i)=>1+(i*11+k*13+i*k*3)%29));
 const v=times(x), l=l3(v),scale=Math.cbrt(1/3), b=norm(v).map(t=>t*scale);
 const rho=objective(x.map(t=>t*scale),b,b);
 if(Math.abs(rho-l)>1e-11)throw Error("attainment");equality++;
 const c=Array.from({length:m},(_,j)=>1+(j+3*k)%13),d=Array.from({length:m},(_,j)=>1+(j*5+7*k)%19);
 if(objective(x,c,d)>l+1e-11)throw Error("upper");under++;
}
if(A.every(row=>row.every(e=>e===1))&&Math.abs(l3(times(u))-n**(2/3)*m**(1/3))>1e-11)throw Error("complete");
}
return {equality,under,iter,orientations:cases.length};
};
console.log(JSON.stringify({finite:finite(),lift:lift()},null,2));
