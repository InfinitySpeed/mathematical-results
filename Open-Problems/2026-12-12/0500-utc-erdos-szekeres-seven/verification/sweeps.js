function seed(layout=0){
 function local(a,u){
  if(a===2||u===2)return [[0,0]];
  let A=local(a,u-1),B=local(a-1,u);
  let ymax=Math.max(...A.map(x=>x[1]),...B.map(x=>x[1]));
  const jump=(A.length+B.length+2)*(ymax+1)+layout;
  return A.concat(B.map(([x,y])=>[x+A.length,y+jump]));
 }
 const P=[],A=arguments[1]??[4,9,16,25,36,49];
 for(let i=0;i<6;i++)for(const [x,y] of local(7-i,2+i))
    P.push([i*1000+x,A[i]*100000000+y]);
 return P;
}
function build(P){
 const n=P.length, orient=new Int8Array(n*n*n);
 const lines=[],IDX=Array.from({length:n},()=>Array(n).fill(-1));
 if(P.some(([x],j)=>j&&x<=P[j-1][0]))throw Error('abscissae');
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const [x,y]=P[i],[u,v]=P[j],D=BigInt(u-x),A=BigInt(v-y),B=D*BigInt(y)-A*BigInt(x);
  IDX[i][j]=IDX[j][i]=lines.length;lines.push({A,B,D});
  for(let k=0;k<n;k++)if(k!==i&&k!==j){
   const f=D*BigInt(P[k][1])-A*BigInt(P[k][0])-B;
   if(!f)throw Error('collinear');let s=f>0n?1:-1;orient[(i*n+j)*n+k]=s;orient[(j*n+i)*n+k]=-s;
  }
 }
 const o=(a,b,c)=>orient[(a*n+b)*n+c];
 function hull(S){
   function h(q){let a=[];for(let i of q){while(a.length>=2&&o(a.at(-2),a.at(-1),i)<0)a.pop();a.push(i);}return a.slice(0,-1);}
   return h(S).concat(h(S.slice().reverse()));
 }
 const W=[];let seven=0;
 function choose(j,S){
  if(S.length===6||S.length===7){
   let H=hull(S);
   if(H.length===S.length){
    if(S.length===7){seven++;return;}
    W.push(H.map((u,k)=>{let v=H[(k+1)%6];return [IDX[u][v],u<v?1:-1];}));
   }
   if(S.length===7)return;
   // An interior point of a six-set cannot become extreme by adding a point.
   if(H.length!==6)return;
  }
  for(let i=j;i+Math.max(1,6-S.length)<=n;i++)choose(i+1,[...S,i]);
 }
 choose(0,[]);
 // Independent maximum via longest upward/downward chains with fixed end vertices.
 let max=0;
 for(let a=0;a<n;a++){
  let C=Array.from({length:n},()=>new Uint8Array(n)),D=Array.from({length:n},()=>new Uint8Array(n));
  for(let j=a+1;j<n;j++)C[a][j]=D[a][j]=2;
  for(let j=a+1;j<n;j++){
   let c=2,d=2;
   for(let i=a;i<j;i++)if(C[i][j]||D[i][j]){
    c=Math.max(c,C[i][j]);d=Math.max(d,D[i][j]);
    for(let k=j+1;k<n;k++)if(o(i,j,k)>0){if(C[i][j])C[j][k]=Math.max(C[j][k],C[i][j]+1);}
      else if(D[i][j])D[j][k]=Math.max(D[j][k],D[i][j]+1);
   }
   max=Math.max(max,c+d-2);
  }
 }
 return {lines,IDX,W,seven,max};
}function sweep(P, G, missingLimit=1){
 const K=G.lines.length,W=G.W, S=new Int8Array(K);let checked=0,tested=0,noCoverage=[],used=new Set,maxScan=0;
 const same=(x,y)=>x.u*y.v===y.u*x.v;
 // prioritize witnesses that were successful anywhere plus a separately ordered full list.
 let hot=[];const HOT=360;
 function accepts(w){let b=0;for(let [k,d] of W[w])if(S[k]!==d&&++b>=2)return false;return b===1;}
 function choose(last){
  if(last>=0&&accepts(last))return last;
  let checks=0;
  for(let j=hot.length-1;j>=0;j--){let w=hot[j];checks++;if(accepts(w)){tested+=checks;maxScan=Math.max(maxScan,checks);return w;}}
  for(let w=0;w<W.length;w++){checks++;if(accepts(w)){hot.push(w);if(hot.length>HOT)hot.shift();used.add(w);tested+=checks;maxScan=Math.max(maxScan,checks);return w;}}
  tested+=checks;maxScan=Math.max(maxScan,checks);return -1;
 }
 for(let l=0;l<K;l++){
  let {A,B,D}=G.lines[l], Q=[],pool=[-1,-1];
  for(let j=0;j<K;j++)if(l!==j){
   let H=G.lines[j],q=A*H.D-D*H.A,r=B*H.D-D*H.B;
   if(!q){if(!r)throw Error('same line');S[j]=r>0n?1:-1;continue;}
   Q.push({u:q>0n?-r:r,v:q>0n?q:-q,j});S[j]=q>0n?-1:1;
  }
  Q.sort((a,b)=>{let t=a.u*b.v-b.u*a.v;return t<0n?-1:t>0n?1:0;});
  let i=0,prev=null;
  for(;;){
   for(let h=0;h<2;h++){
    S[l]=h?1:-1;checked++;
    pool[h]=choose(pool[h]);
    if(pool[h]<0){
      const next=i<Q.length?Q[i]:null;
      noCoverage.push({line:l,side:S[l],prev:prev?[String(prev.u),String(prev.v)]:null,next:next?[String(next.u),String(next.v)]:null});
      if(noCoverage.length>=missingLimit)return {checked,tested,used:[...used],maxScan,noCoverage};
    }
   }
   if(i>=Q.length)break;
   prev=Q[i];do{S[Q[i].j]=-S[Q[i].j];i++;}while(i<Q.length&&same(Q[i],prev));
  }
 }
 return {checked,tested,used:[...used],maxScan,noCoverage};
}function countEverySector(G){
 const W=G.W,K=G.lines.length,S=new Int8Array(K),shift=new Int8Array(W.length),bad=new Int8Array(W.length),inc=Array.from({length:K},()=>[]);
 W.forEach((w,i)=>w.forEach(([j,d])=>inc[j].push(2*i+ +(d===1))));
 let min=Infinity,max=0,cnt=0,minReps=0,floorSectors=[],first=null;
 for(let l=0;l<K;l++){
  let {A,B,D}=G.lines[l], Q=[],p=0,q=0;S[l]=-1;shift.fill(0);
  for(let j=0;j<K;j++)if(l!==j){
   let H=G.lines[j],a=A*H.D-D*H.A,b=B*H.D-D*H.B;
   if(!a){S[j]=b>0n?1:-1;continue;}
   Q.push({u:a>0n?-b:b,v:a>0n?a:-a,j});S[j]=a>0n?-1:1;
  }
  Q.sort((x,y)=>{let z=x.u*y.v-y.u*x.v;return z<0n?-1:z>0n?1:0;});
  for(let q of inc[l])shift[q>>1]=q&1?-1:1;
  for(let i=0;i<W.length;i++){
   let c=0;for(let [k,d] of W[i])c+=+(S[k]!==d);bad[i]=c;p+=+(c===1);q+=+(c+shift[i]===1);
  }
  let i=0,prev=null;
  for(;;){
   for(let h=0;h<2;h++){
    let v=h?q:p;cnt++;max=Math.max(max,v);
    if(v<=min){
     if(v<min){min=v;minReps=0;floorSectors=[];}
     minReps++;
     if(floorSectors.length<12){let r=i<Q.length?Q[i]:null;floorSectors.push({l,sgn:h?1:-1,a:prev?[String(prev.u),String(prev.v)]:null,b:r?[String(r.u),String(r.v)]:null});}
    }
   }
   if(i>=Q.length)break;
   prev=Q[i];
   do{
    let j=Q[i].j,sign=S[j];
    for(let w of inc[j]){
     let k=w>>1,d=w&1?1:-1,t=bad[k],u=t+(sign===d?1:-1),f=shift[k];
     p+=+(u===1)- +(t===1);q+=+(u+f===1)- +(t+f===1);bad[k]=u;
    }
    S[j]=-sign;i++;
   }while(i<Q.length&&Q[i].u*prev.v===Q[i].v*prev.u);
  }
 }
 return {min,max,cnt,minReps,floorSectors};
}
const P=seed(),G=build(P);
if(P.length!==32||G.seven!==0||G.max!==6||G.W.length!==39648)throw Error('wrong lower construction');
const a=sweep(P,G);
if(a.noCoverage.length||a.checked!==433900||a.used.length!==212)throw Error('bad sweep');
console.log({scan:{...a,used:a.used.length},count:countEverySector(G)});
const V=[
 ["local-height",7,[4,9,16,25,36,49],false],
 ["concave-centers",3,[7,20,31,40,47,51],false],
 ["mixed-centers-curved",0,[4,10,15,30,40,58],true]
];
for(const [tag,j,A,curve] of V){
 let q=seed(j,A);if(curve)q=q.map(([x,y])=>[x,y*1000000+x*x]);
 let g=build(q),a=sweep(q,g);if(g.seven||g.max!==6||a.noCoverage.length)throw Error(tag);
 console.log({tag,convexSix:g.W.length,intervalSides:a.checked});
}
try {build(seed(0,[4,10,15,30,40,58]));throw Error('expected collinearity');}
catch(e){if(e.message!=='collinear')throw e;}
