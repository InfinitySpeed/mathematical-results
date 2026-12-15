
const corners=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]];
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const low=m=>16*m**3-16*m*m+(m%2?10*m-2:8*m-1);
const mk=(m,I)=>corners.map((P,i)=>P.map((a,j)=>a*(m-I[3*i+j])));
const co=P=>P.map((_,i)=>(i%2?-1:1)*det(...P.filter((_,k)=>i!==k)));
function all(max,fn){let a=[];function go(n){if(a.length===12){fn([...a]);return}for(let v=0;v<=n;v++){a.push(v);go(n-v);a.pop();}}go(max);}

function symbolic(I){
 const P=corners.map((u,i)=>u.map((a,j)=>[-a*I[3*i+j],a]));
 const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
 const mul=(a,b)=>{let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z};
 const neg=a=>a.map(x=>-x);
 const cofs=P.map((_,i)=>{const [a,b,c]=P.filter((_,k)=>k!==i);let s=[0,0,0,0];for(let j=0;j<3;j++){const v=mul(a[j],add(mul(b[(j+1)%3],c[(j+2)%3]),neg(mul(b[(j+2)%3],c[(j+1)%3]))));s=add(s,v);}return i%2?neg(s):s});
 return cofs;
}
function divides(a,b){let A=[...a];for(let k=A.length-b.length;k>=0;k--){let c=A[k+b.length-1]/b.at(-1);if(!Number.isInteger(c))return false;for(let i=0;i<b.length;i++)A[i+k]-=c*b[i];}return A.every(x=>!x);}
function symcheck(){
 const divisors=[[0,1],[0,2],[0,0,4],[-1,2],[0,-2,4],[1,-4,4],[1,-2,4]], H={}, targetEven=[],targetOdd=[];
 let small=0,num=0;
 all(4,I=>{num++;
  const S=I.reduce((x,y)=>x+y), C=symbolic(I), V=C.reduce((T,a)=>T.map((x,i)=>x+a[i]),[0,0,0,0]);
  if(V[3]!==16||V[2]!==-4*S)throw Error("orientation");
  if(S<4){small++;if(!divisors.some(d=>C.every(c=>divides(c,d))))throw Error("no divisor");return;}
  const [b,a]=V,key=[a,b].join();H[key]=(H[key]||0)+1;
  if(a<8){if(7*a+b>=8*7-1&&a<=8)throw Error("unexpected small line");return;}
  if(a===8&&b<=-2)return;
  if(a===10&&b===-2){if(C.some(c=>c[0]%2!==0))throw Error("odd cofactor at even radius");targetOdd.push(I);return;}
  if(a===8&&b===0){if(C.some(c=>c[0]%2!==0))throw Error("odd cofactor at even radius");return;}
  if(a===8&&b===-1){targetEven.push(I);return;}
  throw Error("missing profile "+key);
 });
 function unique(P){
  const orbit=new Set();for(const q of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])for(let mask=0;mask<8;mask++){
   if(mask===1||mask===2||mask===4||mask===7)continue;
   const I=[];
   for(let j=0;j<4;j++){
    const u=q.map((k,i)=>corners[j][k]*((mask>>i)&1?-1:1)), v=corners.findIndex(a=>a.join()===u.join());
    for(let i=0;i<3;i++)I[3*v+i]=P[0][3*j+q[i]];
   }orbit.add(I.join());
  }
  return P.length===24&&orbit.size===24&&P.every(I=>orbit.has(I.join()));
 }
 if(!unique(targetEven)||!unique(targetOdd))throw Error("bad symmetry orbit");
 return {num,small,H,odd:targetOdd[0],even:targetEven[0]};
}

function finite(m){
 const M=2*m, target=m===1?10:low(m); let Y=[],X=[], candidates=0, geometries=0,best=0,hits=0;const keys=new Set();
 for(let a=0;a<=M;a++)for(let b=0;b<=M;b++)for(let c=0;c<=M;c++)for(let d=0;d<=M;d++){
   if(Math.min(a,b,c,d)!==0)continue;Y.push([a,b,c,d]);if(a===0&&b<=c&&c<=d)X.push([a,b,c,d]);
 }
 const crt=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 for(const xa of X){const x=xa.slice(1);const sx=M-xa[3];for(const y of Y){
   const b=crt(x,y.slice(1).map(z=>z-y[0])), W=[-b[0]-b[1]-b[2],...b], abs=W.map(Math.abs), max=m*abs.reduce((a,b)=>a+b);
   if(max<target)continue;geometries++;
   const sy=M-Math.max(...y), zz=[];
   function go(j,left){
     if(j===4){
      for(let u=0;u<=sx;u++)for(let v=0;v<=sy;v++){
       candidates++;
       const P=zz.map((z,i)=>[xa[i]+u-m,y[i]+v-m,z]);const C=co(P);
       if(!(C.every(x=>x>0)||C.every(x=>x<0)))continue;
       const g=C.reduce(gcd,0);const val=(max-(max-target-left))/g;
       if(val!==C.reduce((a,b)=>a+Math.abs(b),0)/g)throw Error("volume mismatch");
       if(val>=target){hits++;let key;
        for(const perm of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])for(let mask=0;mask<8;mask++){
          let q=P.map(Q=>perm.map((j,i)=>Q[j]*(mask>>i&1?-1:1)).join(",")).sort().join(";");
          if(key===undefined||q<key)key=q;
        }keys.add(key);
       }
       best=Math.max(val,best);
      }
      return;
     }
     let lim=abs[j]?Math.min(M,Math.floor(left/abs[j])):M;
     for(let q=0;q<=lim;q++){zz.push((W[j]<0?-1:1)*(m-q));go(j+1,left-q*abs[j]);zz.pop();}
   }go(0,max-target);
 }}
 return {m,best,target,candidates,geometries,hits,orbits:keys.size};
}
const freq={},good=[];
for(let i=0;i<4096;i++){
 const P=Array.from({length:4},(_,j)=>Array.from({length:3},(_,k)=>((i>>(j*3+k))&1)?1:-1));
 const q=co(P).reduce((a,b)=>a+b);freq[q]=(freq[q]||0)+1;
 if(q===16){good.push(i);if(new Set(P.map(u=>u.reduce((a,b)=>a*b))).size!==1||new Set(P.map(u=>u.join())).size!==4)throw Error("unexpected sign maximizer");}
}
if(JSON.stringify([freq[-16],freq[-8],freq[0],freq[8],freq[16]])!==JSON.stringify([24,672,2704,672,24])||good.some(i=>Array.from({length:12},(_,b)=>i^(1<<b)).some(x=>good.includes(x))))throw Error("sign spectrum");
for(let m=7;m<=10;m++)if(4*(m**5-(m-1)**5)<=m*m*(16*m**3-low(m)))throw Error("near corner threshold");
const p=symcheck();
for(let m=2;m<=100;m++){
 const v=co(mk(m,m%2?p.odd:p.even));
 if(!v.every(x=>x>0)||v.reduce(gcd,0)!==1||v.reduce((a,b)=>a+b)!==low(m))throw Error("witness");
}
const F=[1,2,3,4,5,6,7,8].map(finite);
if(F.some(x=>x.best!==x.target||x.orbits!==1))throw Error("finite audit");
console.log(JSON.stringify({freq,p,finite:F}));
