
function pk(A,B,k){
 const n=k+1;
 function mat(P){let M=Array.from({length:n},()=>Array(n).fill(0));for(let [l,h] of P)M[k-1-l][h-2]++;return M}
 const U=mat(A),V=mat(B), sum=S=>S.reduce((a,b)=>a+b,0);
 const R=U.slice(0,k).map((u,i)=>Math.max(sum(u),sum(V[i]))),C=R.map((_,j)=>Math.max(sum(U.map(r=>r[j])),sum(V.map(r=>r[j]))));
 function pad(M){for(let i=0;i<k;i++)M[i][k]=R[i]-sum(M[i]);for(let j=0;j<k;j++)M[k][j]=C[j]-sum(M.map(r=>r[j]));return M;}
 pad(U);pad(V);
 const blockLen=[0,...C,R.reduce((s,j)=>s+j,0)-A.length], offset=blockLen.map((x,j)=>sum(blockLen.slice(0,j+1)));
 const vr=[];for(let j=0;j<n;j++)for(let b=offset[j];b<offset[j+1];b++)vr[b]=j;
 const row=[];for(let i=0;i<n;i++)for(let b=0;b<sum(U[i]);b++)row.push(i);
 function perm(M){const next=offset.slice(0,n);return M.flatMap(r=>r.flatMap((z,i)=>Array.from({length:z},()=>next[i]++)))}
 let u=perm(U),v=perm(V);if(u.length!==v.length||u.length!==vr.length)throw Error('margin');
 function above(w,z){for(let p=1;p<=w.length;p++){let diff=Array(w.length).fill(0);for(let i=0;i<p;i++){diff[w[i]]++;diff[z[i]]--}let h=0;for(let x of diff){h+=x;if(h<0)return false;}}return true}
 if(!above(u,v))return null;
 const steps=[];
 for(let i=0;i<u.length;i++)while(u[i]!==v[i]){
  const a=u[i],b=v[i];if(a>=b)throw Error("orientation");
  let j=i+1;while(j<u.length&&!(u[j]>a&&u[j]<=b))j++;
  if(j===u.length)throw Error('missing swap');
  let c=u[j];
  [u[i],u[j]]=[u[j],u[i]];
  if(!above(u,v))throw Error('slack');
  let x=row[i],X=row[j],y=vr[a],Y=vr[c];
  if(x===X||y===Y)continue;
  if(x>=X||y>=Y||x>=k||y>=k)throw Error('bad block swap');
  if(X===k&&Y===k)throw Error('dummy corner');
  const moved=[[x,y],[X,Y]],added=[[x,Y],[X,y]];
  for(let [aa,bb] of moved)if(U[aa][bb]--<=0)throw Error('multiplicity');
  for(let [aa,bb] of added){if(aa<k&&bb<k&&aa+bb<k-1)throw Error('staircase');U[aa][bb]++;}
  steps.push({moved,added});
 }
 if(JSON.stringify(U)!==JSON.stringify(V))throw Error('endpoint');
 return steps;
}
let seed=2091856;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function easier(A,k){
 let P=A.map(x=>[...x]);
 for(let a=0;a<15;a++){
  let i=rnd(P.length),j=rnd(P.length),r=rnd(2);
  if(r&&P[i][0]<P[j][0]&&P[j][1]<P[i][1])[P[i][1],P[j][1]]=[P[j][1],P[i][1]];
  else if(rnd(2))P[i][0]=rnd(P[i][0]+1);
  else P[i][1]+=rnd(k+2-P[i][1]);
 }
 return P;
}
function witnesses(P,Q,k){
 for(let p=0;p<=k+1;p++)for(let q=p;q<=k+1;q++){
  const C=A=>A.filter(([l,h])=>p<=l&&h<=q).length;
  if(C(P)>=C(Q))continue;
  const g=Array(k+1).fill(0);
  for(let [l,h] of P){let a=l+1;while(a<h&&p<a&&a<q)a++;let b=a<h?a:l+1;g[b]++;}
  if(g.slice(p+1,q).reduce((a,b)=>a+b,0)!==C(P))throw Error('minimum wrong');
  return {p,q,g};
 }
 return null;
}
function testPaths(it=90){
 let n=0,steps=0,real=0,negative=0,records=[];
 for(let i=0;i<it;i++){
  const k=3+rnd(8),f=1+rnd(10);
  let P=[];for(let j=0;j<f;j++){let l=rnd(k);P.push([l,l+2+rnd(k-l)]);}
  const Q=easier(P,k),r=pk(P,Q,k);
  if(!r||witnesses(P,Q,k))throw Error('not comparable');
  if(!r.length)continue;
  n++;steps+=r.length;real+=r.filter(v=>v.moved[1][0]<k&&v.moved[1][1]<k).length;
  if(witnesses(Q,P,k))negative++;
  records.push([i,k,f,r.length,r.filter(v=>v.moved[1][0]<k&&v.moved[1][1]<k).length]);
 }
 return {n,steps,real,negative,records};
}

const r=testPaths(300);if(r.n!==292||r.steps!==1997||r.real!==695||r.negative!==292)throw Error(JSON.stringify(r));console.log(JSON.stringify({...r,records:undefined}));
