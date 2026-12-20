"use strict";
const certs=JSON.parse(require("node:fs").readFileSync(__dirname+"/witnesses.json","utf8"));
function full(certs){
const assert=(x,m)=>{if(!x)throw Error(m)};
const keyS=a=>a.join(",");
function audit(S,U,V){
 let P=S.flatMap((s,i)=>Array(s).fill(i)),n=P.length,encode=(a,b)=>Math.min(a,b)*n+Math.max(a,b),used=new Set();
 for(let [a,b,c] of U){assert(a>=0&&b>=0&&c>=0&&a<n&&b<n&&c<n&&new Set([P[a],P[b],P[c]]).size===3,"nontriangle");for(let z of [encode(a,b),encode(a,c),encode(b,c)]){assert(!used.has(z),"repeated edge");used.add(z);}}
 if(V){let W=new Set(V.map(([a,b])=>encode(a,b)));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(P[a]!==P[b])assert(used.has(encode(a,b))!==W.has(encode(a,b)),"leave");}
 return used.size;
}
let slots=new Map(),edges=0,total=0;
for(let a of certs.ratio){edges+=audit(a.S,a.best);total+=a.best.length;slots.set(keyS(a.S),a.best.length);}
for(let a of [...certs.small,...certs.fourLeaves,...certs.filler]){edges+=audit([a.n,a.n,a.n,a.d],a.T,a.leaves);total+=a.T.length;}
const sources=[...slots.keys()].sort(), need=[];
function scan(S,outer){
 const [a,b,c,d]=S,n=a+b+c+d, e=S.reduce((t,x,i)=>t+S.slice(i+1).reduce((u,y)=>u+x*y,0),0), tau=e-Math.max(...Array.from({length:16},(_,m)=>{let l=S.reduce((v,s,i)=>v+(m>>i&1?s:0),0);return l*(n-l);}));
 let lb=0;
 if(outer)lb=a*d+b*c-d;
 else {
   const q=b*c, u=a*d+Math.min(q,Math.floor((b+c-d)/2)*a);
   lb=u;for(let x=q;x>=0;x--){let R=e-d*(a+b+c)-3*x;
     let deg=0;for(let i=0;i<3;i++){let L=0;for(let j=0;j<3;j++)if(j!==i)L+=S[j];deg=Math.max(deg,L-2*Math.floor(x/S[i]));}
     lb=Math.max(lb,x+Math.min(R,Math.floor((d*R+deg)/(deg+1))));
   }
 }
 if(9*lb>8*tau)return;
 const exceptions={"2,2,2,1":[6,5],"3,3,3,1":[12,10],"3,2,2,1":[7,6],"5,3,3,3":[24,21],"3,3,3,3":[18,16]};
 let z=exceptions[keyS(S)]; if(z){assert(z[0]===tau,"exception cover");return;}
 need.push(keyS(S));
 assert(9*(slots.get(keyS(S))??0)>8*tau,"threshold missing "+S);
}
let nscan=0;
for(let d=1;d<=15;d++)for(let c=d;c<=15;c++)for(let a=c;a<=c+d;a++)for(let b=c;b<=a;b++)if(a+b+c+d>=6){nscan++;scan([a,b,c,d],false);}
for(let c=1;c<=4;c++)for(let d=1;d<=c;d++)for(let a=c+d+1;a<=9;a++)for(let b=c;b<a;b++)if(a<=b+c&&a*d+b*c<=9*d)scan([a,b,c,d],true);
return {edges,total,nscan,needed:need.length,ratio:sources.length,localCertificates:certs.small.length+certs.fourLeaves.length+certs.filler.length};
}
function oddA(Ns){
const assert=(x,m)=>{if(!x)throw Error(m)};
function odd(n,d,kind){
 const L=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+j)%n));
 const by=Array.from({length:n},(_,p)=>Array.from({length:n},(_,i)=>[i,(p-i+n)%n]));
 const omit=kind==="apex"?n-1:-1;const list=[];
 for(let i=0;i<n;i++)if(L[i][i]!==omit)L[i][i]=-1;
 for(let p=0;p<n-1;p+=2){
    let A=Array.from({length:2*n},()=>[]);
    for(let s of [p,p+1])for(let [i,j] of by[s])if(i!==j){assert(L[i][j]===s,"original color");A[i].push([i,j,s]);A[n+j].push([i,j,s]);}
    let start=(p*(n+1)/2)%n,end=((p+1)*(n+1)/2)%n,u=start,prev=-1,moved=[];
    do{let W=A[u].filter(([i,j])=>(i===u?n+j:i)!==prev);if(!W.length)break;
       assert(W.length===1,"path");let [i,j,s]=W[0];L[i][j]=p+(s===p?1:0);moved.push([i,j]);let v=i===u?n+j:i;prev=u;u=v;
    }while(u!==end&&moved.length<2*n);
    assert(u===end&&moved.length%2===0&&moved.length,"row-ended path");
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(L[i][j]>=0)list.push([i,n+j,2*n+L[i][j]]);
 let z=(n-1)*(n+1)/2%n;
 for(let p=0;p<n-1;p+=2){
  let a=p*(n+1)/2%n,b=(p+1)*(n+1)/2%n;
  let C=[a,n+a,2*n+p,b,n+b,2*n+p+1];
  for(let i=0;i<6;i++)if(d===2||i%2===0)list.push([C[i],C[(i+1)%6],3*n+i%2]);
 }
 if(omit<0){let a=z,b=n+z,c=3*n-1;list.push([a,b,3*n]);if(d===2)list.push([b,c,3*n+1]);}
 return list;
}
function audit(n,d,T){
 const v=3*n+d, P=x=>Math.min(3,Math.floor(x/n)),E=new Set(), h=Array(v).fill(0);
 for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)if(P(a)!==P(b))E.add(a*v+b);
 for(let U of T){let [a,b,c]=U.slice().sort((x,y)=>x-y);for(let z of [a*v+b,a*v+c,b*v+c])assert(E.delete(z),"edge reuse");}
 let Z={};for(let z of E){let a=Math.floor(z/v),b=z%v;h[a]++;h[b]++;let p=String(P(a))+String(P(b));Z[p]=(Z[p]??0)+1;}
 return {n,d,count:T.length,leave:E.size,degs:h.reduce((z,x)=>(z[x]=(z[x]??0)+1,z),{}),Z};
}
return Ns.flatMap(n=>[[1,"core"],[1,"apex"],[2,"core"]].map(([d,m])=>{let T=odd(n,d,m),z=audit(n,d,T),expected=d===1?n*n+(n-1)/2:n*n+2*n-1;
 assert(z.count===expected,"size");
 if(d===1){assert(z.degs[3]===1&&z.degs[1]===3*n,"claw's degree");
  const sum=Object.values(z.Z).reduce((a,b)=>a+b,0);assert(sum===3*(n+1)/2,"odd leave");
 }else assert(z.leave===3&&z.degs[1]===2&&z.degs[2]===2,"three-edge path");
 return z;}));}
function oddB(Ns){
const assert=(x,m)=>{if(!x)throw Error(m)};
function odd(n,d,kind){
 const L=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+j)%n));
 const by=Array.from({length:n},(_,p)=>Array.from({length:n},(_,i)=>[i,(p-i+n)%n]));
 const omit=kind==="apex"?n-1:-1;const list=[];
 for(let i=0;i<n;i++)if(L[i][i]!==omit)L[i][i]=-1;

 for(let p=0;p<n-1;p+=2){
    let u=p*(n+1)/2%n;
    for(let i=0;i<(n-1)/2;i++){
      let row=(u-i+n)%n,col=(p+1-row+n)%n,j=(row+n-1)%n;
      assert(L[row][col]===p+1&&L[j][col]===p,"alternate steps");
      L[row][col]=p;L[j][col]=p+1;
    }
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(L[i][j]>=0)list.push([i,n+j,2*n+L[i][j]]);
 let z=(n-1)*(n+1)/2%n;
 for(let p=0;p<n-1;p+=2){
  let a=p*(n+1)/2%n,b=(p+1)*(n+1)/2%n;
  let C=[a,n+a,2*n+p,b,n+b,2*n+p+1];
  for(let i=0;i<6;i++)if(d===2||i%2===0)list.push([C[i],C[(i+1)%6],3*n+i%2]);
 }
 if(omit<0){let a=z,b=n+z,c=3*n-1;list.push([a,b,3*n]);if(d===2)list.push([b,c,3*n+1]);}
 return list;
}
function audit(n,d,T){
 const v=3*n+d, P=x=>Math.min(3,Math.floor(x/n)),E=new Set(), h=Array(v).fill(0);
 for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)if(P(a)!==P(b))E.add(a*v+b);
 for(let U of T){let [a,b,c]=U.slice().sort((x,y)=>x-y);for(let z of [a*v+b,a*v+c,b*v+c])assert(E.delete(z),"edge reuse");}
 let Z={};for(let z of E){let a=Math.floor(z/v),b=z%v;h[a]++;h[b]++;let p=String(P(a))+String(P(b));Z[p]=(Z[p]??0)+1;}
 return {n,d,count:T.length,leave:E.size,degs:h.reduce((z,x)=>(z[x]=(z[x]??0)+1,z),{}),Z};
}
return Ns.flatMap(n=>[[1,"core"],[1,"apex"],[2,"core"]].map(([d,m])=>{let T=odd(n,d,m),z=audit(n,d,T),expected=d===1?n*n+(n-1)/2:n*n+2*n-1;
 assert(z.count===expected,"size");
 if(d===1){assert(z.degs[3]===1&&z.degs[1]===3*n,"claw's degree");
  const sum=Object.values(z.Z).reduce((a,b)=>a+b,0);assert(sum===3*(n+1)/2,"odd leave");
 }else assert(z.leave===3&&z.degs[1]===2&&z.degs[2]===2,"three-edge path");
 return z;}));}
function coverControls(P){
function host(S){
 let P=S.flatMap((s,i)=>Array(s).fill(i)),n=P.length,E=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(P[a]!==P[b])E.push([a,b]);
 let best=-1,count=0,steps=0,adj=Array(n).fill(0),ext=[];
 const L=E.length;
 function walk(i,z,code){steps++;if(z+L-i<best)return;if(i===L){if(z>best){best=z;count=0;ext=[];}if(z===best){count++;ext.push(code);}return;}
 let [a,b]=E[i];if(!(adj[a]&adj[b])){adj[a]^=1<<b;adj[b]^=1<<a;walk(i+1,z+1,code|(1<<i));adj[a]^=1<<b;adj[b]^=1<<a;}
 walk(i+1,z,code);
 }
 walk(0,0,0);
 let optimum=0,good=[],mask=[];
 for(let m=0;m<1<<n;m++){
  let C=E.reduce((z,[a,b],i)=>z|(((m>>a^m>>b)&1)<<i),0),u=C.toString(2).replaceAll("0","").length;
  if(u>optimum){optimum=u;good=[];mask=[];}
  if(u===optimum){good.push(C);mask.push(m);}}
 for(let m of mask){let split=[];for(let i=0;i<S.length;i++){let p=P.reduce((z,c,j)=>z+(c===i?(m>>j&1):0),0);if(p&&p<S[i])split.push(i);}
    if(split.length>1)throw Error("split lemma");
    if(split.length){let w=P.reduce((z,t,j)=>z+(t===split[0]?0:(m>>j&1)?1:-1),0);if(w)throw Error("imbalance");}
    }
 const Q=new Set(good);if(optimum!==best||Q.size!==count||ext.some(x=>!Q.has(x)))throw Error("maximum/extremizers");
 return {S,E:L,best,count,steps};
}
return P.map(host);}
const n=Array.from({length:35},(_,i)=>2*i+1),a=oddA(n),b=oddB(n);if(JSON.stringify(a)!==JSON.stringify(b))throw Error("odd trade replay");
console.log(full(certs));console.log({oddWitnesses:a.length,oddTriangles:a.reduce((z,x)=>z+x.count,0)});
console.log(coverControls([[2,2,2,2],[3,2,2,1],[2,2,2,1],[3,3,1,1],[3,1,1,1,1],[2,2,1,1,1],[2,1,1,1,1],[1,1,1,1,1,1],[2,1,1],[2,2,1],[3,2,1],[1,1,1],[3,3,3],[2,2,2,1,1]]));
