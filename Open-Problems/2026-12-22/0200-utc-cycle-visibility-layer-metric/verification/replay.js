
const visible=(n,X)=>X.every((x,j)=>((X[(j+1)%X.length]-x+n)%n)<=Math.floor(n/2));
function triples(n,k=3){let A=[];function go(x,R){if(R.length===k){A.push(R);return;}for(let v=x;v<n;v++)go(v+1,[...R,v]);}go(0,[]);return A;}
const mkey=S=>S.join();
function gapFlow(n,X,Y){
 let r=[];for(let i=0,net=0;i<n;i++){net+=+X.includes(i)-+Y.includes(i);r.push(net);}
 r.sort((a,b)=>a-b);let m=r[n>>1];return r.reduce((s,x)=>s+Math.abs(x-m),0);
}
function lift(n,X,Y){
 const k=X.length,opts=[];for(let t=-k;t<=2*k;t++){
  let b=X.reduce((s,x,i)=>{const j=i+t;return s+Math.abs(x-Y[(j%k+k)%k]-n*Math.floor(j/k));},0);
  opts.push(b);
 }return Math.min(...opts);
}
function make(n,A){const M=new Map(A.map((x,i)=>[mkey(x),i]));return A.map(S=>{const out=[];for(let j=0;j<S.length;j++)for(let dx of [-1,1]){const v=(S[j]+n+dx)%n;if(S.includes(v))continue;const T=S.slice();T[j]=v;T.sort((a,b)=>a-b);const z=M.get(mkey(T));if(z!==undefined)out.push(z);}return out;});}
function strong(n,X,Y){
 let del=0;for(let i=0;i<n;i++)if(X.includes(i)&&!Y.includes(i))del++;
 return del;
}
function scan(hi){let rows=[],checks=0,winding=0,short=0;
 for(let n=3;n<=hi;n++){let A=triples(n).filter(x=>visible(n,x)),G=make(n,A), seen=0,D=-1,ex=null,cp=null;
  for(let s=0;s<A.length;s++){if(A[s][0]!==0&&n>=17)continue;
   seen++;
   const d=new Int16Array(A.length).fill(-1),Q=[s];d[s]=0;
   for(let p=0;p<Q.length;p++){const x=Q[p];for(let z of G[x])if(d[z]<0){d[z]=d[x]+1;Q.push(z);}}
   if(Q.length!==A.length)throw Error('not connected '+n);
   for(let i=0;i<A.length;i++){
    let f=gapFlow(n,A[s],A[i]),b=lift(n,A[s],A[i]);
    if(f!==d[i]||b!==d[i])throw Error('bad metric '+[n,A[s],A[i],f,b,d[i]]);
    if(D<f){D=f;ex=[A[s],A[i]];cp=strong(n,...ex);}
    checks++;
   }
  }rows.push({n,states:A.length,sources:seen,D,ex,cp});
 }
 return {checks,rows};
}

function choose(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
function bounded(n,k,L,U){return triples(n,k).filter(a=>a.every((x,j)=>{let g=(a[(j+1)%k]-x+n)%n;return g>=L&&g<=U;}));}
function replay(){
 let nChecks=0,dimensions=0,otherPairs=0,otherCases=0,edgeCases=0,twoCases=0,nonconvex=0;
 for(let n=4;n<=200;n++){
  let h=n>>1,eps=n%2,k=h>>1,f=k-1,x=h+(h%2)*eps,b=x>>1,d=x-b,c=n-2-f-x;
  let offs=[1,b,c,d,1,f],p=[0];for(let i=0;i<5;i++)p.push((p.at(-1)+offs[i])%n);
  let S=[p[0],p[1],p[3]].sort((a,b)=>a-b),T=[p[2],p[4],p[5]].sort((a,b)=>a-b);
  if(!visible(n,S)||!visible(n,T)||gapFlow(n,S,T)!==(Math.floor(3*h/2)-1))throw Error('diameter witness '+[n,offs,S,T,h]);
  nChecks++;
  if(n<=100){let A=bounded(n,3,1,h), bv=n*(eps?choose(h+1,2):choose(h+2,2)-3)/3, be=n*(eps?choose(h,2):choose(h+1,2)-2);
   if(A.length!==bv)throw Error('vertices '+[n,A.length,bv]);
   let E=A.reduce((a,S)=>a+S.reduce((a,x,i)=>{
    const g=(S[(i+1)%3]-x+n)%n,h0=(x-S[(i+2)%3]+n)%n;
    return a+(g>1&&h0<h)+(h0>1&&g<h);
   },0),0)/2;
   if(E!==be)throw Error('edges '+[n,E,be]);edgeCases++;
  }
  if(n>=5){let S=[0,h,n-(h-(eps?1:2))],T=[1,h+1,S[2]],bad=[0,h+1,S[2]],good=[1,h,S[2]];
   if(!visible(n,S)||!visible(n,T)||!visible(n,good)||visible(n,bad)||gapFlow(n,S,T)!==2)throw Error('weak only'); nonconvex++;
  }
 }
 for(let n=3;n<=21;n++){
  let A=triples(n,2),D=0;
  for(let U of A)if(U[0]===0)for(let V of A)D=Math.max(D,gapFlow(n,U,V));
  if(D!==n-2)throw Error('two tokens '+n);twoCases++;
 }
 for(let n=5;n<=10;n++)for(let k=2;k<=Math.min(5,n-1);k++)for(let L=1;L<=3;L++)for(let U=L+1;U<=n-1;U++){
  if(k*L>=n||k*U<=n)continue;
  const A=bounded(n,k,L,U);if(!A.length)throw Error('no composition');const G=make(n,A);
  for(let s=0;s<A.length;s++){if(A[s][0]!==0)continue;
   const d=new Int16Array(A.length).fill(-1),Q=[s];d[s]=0;
   for(let p=0;p<Q.length;p++)for(let z of G[Q[p]])if(d[z]<0){d[z]=d[Q[p]]+1;Q.push(z);}
   for(let v=0;v<A.length;v++){if(d[v]!==gapFlow(n,A[s],A[v])||d[v]!==lift(n,A[s],A[v]))throw Error('general gaps');otherPairs++;}
  }otherCases++;
 }
 return {nChecks,edgeCases,twoCases,nonconvex,otherCases,otherPairs};
}

function literalV(n,S){
 for(let u of S)for(let v of S)if(u<v){
  let l=v-u,r=n-l;
  let a=l<=r&&!S.some(w=>u<w&&w<v),b=r<=l&&!S.some(w=>w<u||w>v);
  if(!a&&!b)return false;
 }return true;
}
function weighted(){
 let literals=0,comparisons=0,classes=0;
 for(let n=3;n<=30;n++)for(const a of triples(n)){if(literalV(n,a)!==visible(n,a))throw Error('literal visibility');literals++;}
 for(let n=4;n<=11;n++)for(let mode=0;mode<10;mode++){
  let C=Array.from({length:n},(_,i)=>1+((13*i+17*i*i+71*mode*i+5*mode)%23));let B=mode<5?C:Array.from(C,(v,i)=>1+((v+7*i+11*mode)%31));let A=triples(n).filter(x=>literalV(n,x)),G=make(n,A);
  let cost=G.map((out,i)=>out.map(j=>{let v=A[i].find(z=>!A[j].includes(z)),w=A[j].find(z=>!A[i].includes(z));return (v+1)%n===w?C[v]:B[w];}));
  for(let i=0;i<A.length;i++){
   let D=Array(A.length).fill(Infinity),used=new Uint8Array(A.length);D[i]=0;
   for(let q=0;q<A.length;q++){let v=-1;for(let j=0;j<A.length;j++)if(!used[j]&&(v<0||D[j]<D[v]))v=j;used[v]=1;for(let p=0;p<G[v].length;p++){let z=G[v][p];D[z]=Math.min(D[z],D[v]+cost[v][p]);}}
   for(let j=0;j<A.length;j++){
    let f=[],s=0;for(let p=0;p<n;p++){s+=+A[i].includes(p)-+A[j].includes(p);f.push(s);}
    let answer=Math.min(...f.map(z=>f.reduce((a,x,p)=>a+(x>=z?(x-z)*C[p]:(z-x)*B[p]),0)));
    if(answer!==D[j])throw Error('weighted');comparisons++;
   }
  }classes++;
 }
 return {literals,comparisons,classes};
}
console.log(JSON.stringify({census:scan(29),extras:replay(),cost:weighted()},null,2));
