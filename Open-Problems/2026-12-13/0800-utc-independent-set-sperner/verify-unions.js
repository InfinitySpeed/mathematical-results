
function degreeTwo(nmax){
 let cases=[];for(let h=1;h<=nmax;h++){cases.push([h,false]);if(h>=3)cases.push([h,true]);}
 function mk(n,part){
  let A=new Int32Array(n),off=0;function add(i,j){A[i]|=1<<j;A[j]|=1<<i;}
  for(let id of part){let [h,c]=cases[id];for(let j=1;j<h;j++)add(off+j-1,off+j);if(c)add(off,off+h-1);off+=h;}return A;
 }
 let tested=0,bad=[];
 function one(n,part){
  const A=mk(n,part), F=(1<<n)-1, by=Array.from({length:n+1},()=>[]),L=[];let pc=new Uint8Array(1<<n);
  for(let x=1;x<=F;x++)pc[x]=pc[x>>>1]+(x&1);
  function visit(Q,x){by[pc[x]].push(x);L.push(x);while(Q){let b=Q&-Q;Q^=b;visit(Q&~A[31-Math.clz32(b)],x|b);}}
  visit(F,0);
  let u=new Int32Array(1<<n),vis=new Int32Array(1<<n),stamp=0;
  let peak=Math.max(...by.map(x=>x.length)); const mode=by.findIndex(x=>x.length===peak); if(by.some((x,k)=>k<mode?x.length>by[k+1].length:k>mode&&x.length>by[k-1].length))throw Error('rank unimodality check failed');
  if(!A.some(x=>x))return;
  function check(k){
   u.fill(-1);let count=0;
   function aug(x){let Q=x;while(Q){let b=Q&-Q;Q^=b;let y=x^b;if(vis[y]!==stamp){vis[y]=stamp;if(u[y]<0||aug(u[y])){u[y]=x;return true;}}}
    return false;}
   for(let x of by[k+1]){stamp++;if(aug(x))count++;}
   return count===Math.min(by[k].length,by[k+1].length);
  }
  let miss=[];for(let k=0;k<n-1;k++)if(by[k+1].length&&!check(k))miss.push(k);
  if(!miss.length)return;
  u.fill(-1);
  function strict(x){if(x){let y=(x-1)&x;while(true){
    if(vis[y]!==stamp){vis[y]=stamp;if(u[y]<0||strict(u[y])){u[y]=x;return true;}}
    if(!y)break;y=(y-1)&x;
   }}return false;}
  let count=0;for(let x of L){stamp++;if(strict(x))count++;}
  bad.push({n,parts:part.map(i=>cases[i]),miss,peak,width:L.length-count});
 }
 for(let n=1;n<=nmax;n++){
  function rec(r,i,p){if(!r){tested++;one(n,p);return;}for(let j=i;j<cases.length&&cases[j][0]<=r;j++)rec(r-cases[j][0],j,[...p,j]);}
  rec(n,0,[]);
 }
 return {tested,bad};
}

const r=degreeTwo(12);
if(r.tested!==683||r.bad.length)throw Error('degree-two result did not reproduce');
console.log(JSON.stringify(r));
