const Z=[0n],I=[1n], trim=p=>{while(p.length>1&&!p.at(-1))p.pop();return p};
const add=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)));
const times=(a,b)=>{if((a.length===1&&!a[0])||(b.length===1&&!b[0]))return Z;let p=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]+=a[i]*b[j];return trim(p)};
const scale=(a,k)=>a.map(x=>x*k);
function det(M){let k=M.length;const memo=[];const rec=(r,used)=>{if(r===k)return I;if(memo[used])return memo[used];let ans=Z,before=0;for(let j=0;j<k;j++){if(used>>j&1)continue;const p=times(M[r][j],rec(r+1,used|1<<j));ans=add(ans,before++%2?scale(p,-1n):p);}return memo[used]=ans};return rec(0,0)}
const perms=a=>!a.length?[[]]:a.flatMap((x,k)=>perms(a.filter((_,i)=>i!==k)).map(p=>[x,...p]));
const ind=n=>Array.from({length:n},(_,i)=>i);
const pc=x=>{let n=0;while(x){n++;x&=x-1}return n};
function types(n,E){
 let S=new Uint8Array(1<<E.length),I2=ind(n),ref=I2.map(i=>I2.map(j=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)))),pp=perms(I2).map(p=>E.map(([a,b])=>ref[p[a]][p[b]]));let out=[];
 for(let m=0;m<S.length;m++){if(S[m])continue;out.push(m);for(let q of pp){let v=0;for(let j=0;j<q.length;j++)if(m>>j&1)v|=1<<q[j];S[v]=1;}}return out;
}
function build(n,E,m){
 let D=Array.from({length:n},()=>[BigInt(n-1),0n]),L=Array.from({length:n},()=>Array(n));
 E.forEach(([a,b],i)=>{let h=BigInt(m>>i&1);L[a][b]=L[b][a]=[-1n,-h];D[a][1]+=h;D[b][1]+=h;});D.forEach((v,i)=>L[i][i]=v);
 let total=D.reduce(add,Z),f=new Map();
 for(let B=1;B<(1<<n)-1;B++){
  const U=ind(n).filter(i=>B>>i&1),Q=U.map(i=>U.map(j=>L[i][j])),W=Q.map((r,j)=>r.concat([D[U[j]]]));W.push(U.map(i=>D[i]).concat([Z]));
  const q=det(Q),p=scale(det(W),(n-U.length)%2?-1n:1n),key=q.join(); // -border determinant, times inclusion-exclusion sign
  if(q[0]<=0n || q.some(x=>x<0n))throw Error("minor");
  f.set(key,[q,add(f.get(key)?.[1]??Z,p)]);
 }
 let P=Z,Q=I;for(let [q,p] of f.values()){P=add(times(P,q),times(Q,p));Q=times(Q,q);}
 return {P,Q,total};
}
function experiment(n){
 let E=ind(n).flatMap(a=>ind(n).filter(b=>a<b).map(b=>[a,b])), masks=types(n,E),target=({3:[1n,3n],4:[2n,11n],5:[3n,25n],6:[12n,137n],7:[10n,147n]})[n], results=[];
 for(let m of masks){
  let {P,Q,total}=build(n,E,m),A=add(scale(P,target[0]),scale(times(total,Q),-target[1]));
  results.push({m,edges:pc(m),coeffs:A.map(String),degree:A.length-1,negative:A.filter(x=>x<0n).length});
 }
 return results;
}
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
const F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}if(!a)return [0n,1n];let g=gcd(a,b);return [a/g,b/g]};
const plus=([a,b],[c,d])=>F(a*d+b*c,b*d);
const minus=(a,[b,c])=>plus(a,[-b,c]);
const mul=([a,b],[c,d])=>F(a*c,b*d);
const div=(a,[b,c])=>mul(a,[c,b]);
function independent(n,E,mask,x){
  let V=ind(n),all=(1<<n)-1,w=V.map(()=>V.map(()=>0n)),T=Array.from({length:all+1},()=>V.map(()=>F(0n)));
  for(let i=0;i<E.length;i++){let [u,v]=E[i];w[u][v]=w[v][u]=1n+BigInt(mask>>i&1)*x;}
  let d=w.map(r=>r.reduce((a,b)=>a+b)),total=d.reduce((a,b)=>a+b);
  for(let m=all-1;m>0;m--){
    let U=V.filter(i=>m>>i&1);
    let L=U.map(i=>U.map(j=>F(i===j?d[i]:-w[i][j])).concat([
      V.filter(j=>!(m>>j&1)).reduce((acc,j)=>plus(acc,mul(F(w[i][j]),T[m|1<<j][j])),F(d[i]))
    ]));
    for(let i=0;i<U.length;i++){
      const pivot=L[i][i];if(!pivot[0])throw Error("zero pivot");
      for(let j=i;j<=U.length;j++)L[i][j]=div(L[i][j],pivot);
      for(let j=0;j<U.length;j++)if(i!==j){let c=L[j][i];if(c[0])for(let q=i;q<=U.length;q++)L[j][q]=minus(L[j][q],mul(c,L[i][q]));}
    }
    U.forEach((v,i)=>T[m][v]=L[i].at(-1));
  }
  return div(V.reduce((r,i)=>plus(r,mul(F(d[i]),T[1<<i][i])),F(0n)),F(total));
}
const evalpoly=(p,x)=>p.reduceRight((s,c)=>s*x+c,0n);
function cross(n,limit,xs){
  let E=ind(n).flatMap(a=>ind(n).filter(b=>a<b).map(b=>[a,b])),masks=types(n,E),M=masks.length;
  let tested=0;
  let X=limit>=M?masks:Array.from({length:limit},(_,i)=>masks[Math.floor(i*(M-1)/(limit-1))]);
  for(let m of X){
    let {P,Q,total}=build(n,E,m);
    for(let x of xs){let [a,b]=independent(n,E,m,x);
      if(a*evalpoly(Q,x)*evalpoly(total,x)!==b*evalpoly(P,x))throw Error("recursion vs determinant");
      tested++;}
  }
  return tested;
}

const quick=process.argv.includes("quick"), expected={3:4,4:11,5:34,6:156,7:1044};
for(let n=3;n<=(quick?6:7);n++){
 const R=experiment(n);
 if(R.length!==expected[n])throw Error("orbit count");
 for(let o of R){
  let a=o.coeffs.map(BigInt),z=o.edges===0||o.edges===n*(n-1)/2;
  if(o.negative||a[0]||a[1]|| (z ? a.some(Boolean) : !(a[2]>0n)))throw Error("sign or equality");
 }
 console.log(n,R.length,"certificate types",Math.max(...R.map(x=>x.degree)),"max degree");
}
console.log("independent recursion",cross(5,34,[0n,1n,7n]),cross(6,42,[1n,7n]),quick?0:cross(7,36,[1n,7n]));
