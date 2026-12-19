function assert(x){if(!x)throw Error("check")}
function match(rows,k){
 let owner=Array(k).fill(-1);
 function aug(i,seen){
  for(const j of rows[i])if(!seen[j]){
   seen[j]=1;
   if(owner[j]<0||aug(owner[j],seen)){owner[j]=i;return true}
  }
  return false
 }
 for(let i=0;i<rows.length;i++) if(!aug(i,new Uint8Array(k)))return null;
 let a=[];owner.forEach((v,j)=>{if(v>=0)a[v]=j});return a;
}
function geometry(q){
 let pts=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)pts.push([x,y,1]);
 for(let a=0;a<q;a++)pts.push([1,a,0]);pts.push([0,1,0]);
 let raw=pts.map(P=>pts.flatMap((X,i)=>P.reduce((a,b,j)=>a+b*X[j],0)%q===0?[i]:[]));
 assert(raw.every(L=>L.length===q+1));return raw
}
function repair(q,raw,R,O,t,c,opt=0){
 let pencil=raw.flatMap((L,i)=>L.includes(O)?[i]:[]);
 let star=R.indexOf(O);assert(pencil.includes(star));
 let gone=[star,...pencil.filter(x=>x!==star)].slice(0,t), deleted=new Set(gone.map(l=>R[l]));
 let keep=raw.flatMap((L,i)=>gone.includes(i)?[]:[i]);
 let be=keep.map(i=>new Set(raw[i].filter(x=>!deleted.has(x)))); 
 let loss=[],count=new Uint32Array(raw.length);
 for(const i of gone){
   let A=raw[i].filter(x=>!deleted.has(x)),s=A.length;
   for(let j=0;j<s;j++)for(let k=j+1;k<s;k++){
    let dir=opt===1?true:(k-j<=Math.floor(s/2));
    loss.push(dir?[A[j],A[k]]:[A[k],A[j]]);count[dir?A[j]:A[k]]++;
   }
 }
 let slots=[], eps=be.map(B=>q+1-B.size); for(let j=0;j<be.length;j++)for(let i=0;i<c+(opt>=2?eps[j]:0);i++)slots.push(j);
 let options=loss.map(([x])=>slots.flatMap((j,k)=>be[j].has(x)?[k]:[]));
 let chosen=match(options,slots.length);
 if(!chosen)return null;
 chosen.forEach((s,i)=>be[slots[s]].add(loss[i][1]));
 let checked=0,N=raw.length,pairs=new Uint8Array(N*N);
 for(let j=0;j<be.length;j++){
  const B=be[j];assert(B.size<=q+1+c&&B.has(R[keep[j]]));
  for(const x of B)for(const y of B)pairs[x*N+y]=1;
 }
 let alive=R.filter(x=>!deleted.has(x));
 for(let i=0;i<alive.length;i++)for(let j=i+1;j<alive.length;j++){
  assert(pairs[alive[i]*N+alive[j]]);checked++;
 }
 return {checked,loss:loss.length,out:Math.max(...count)}
}
function cyclic(n,k,first){
 let leaves=0,w=null;
 function rec(a,mask,start){
   if(a.length===k){leaves++;if(mask===(1<<Math.floor(n/2))-1){w=a;return first}return false}
   for(let x=start;x<=n-(k-a.length);x++){
    let m=mask;for(const y of a){let d=x-y;m|=1<<(Math.min(d,n-d)-1)}
    if(rec([...a,x],m,x+1))return true;
   }return false;
 }
 rec([0],0,1);return {n,k,leaves,w};
}
function verify(){
 let proved={instances:0,pairs:0,demands:0},trial={instances:0,success:0,byMode:{}};
 for(const q of [2,3,5,7,11,13]){
   let raw=geometry(q),N=raw.length,R=match(raw,N);assert(R);
   for(const O of [0,q,N-1])for(let t=1;t<=q+1;t++){
    let c=Math.ceil(t*Math.floor(q/2)/q), run=repair(q,raw,R,O,t,c);
    assert(run&&run.out<=Math.floor(q/2));
    proved.instances++;proved.pairs+=run.checked;proved.demands+=run.loss;
    if(t===3||t===4)for(const mode of [0,1,2]){
     let r=repair(q,raw,R,O,t,1,mode);trial.instances++;trial.success+=+!!r;
     let key=q+"/"+t+"/"+mode;trial.byMode[key]=(trial.byMode[key]||0)+Number(!!r);
    }
   }
 }
 let covers=[[6,3],[12,4],[19,5],[29,6],[41,7]].map(([n,k])=>cyclic(n,k,n<29));
 for(const {n,w} of covers)if(w){
  for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)
   assert(Array.from({length:n},(_,i)=>i).some(i=>w.includes((x-i+n)%n)&&w.includes((y-i+n)%n)));
 }
 return {proved,trial,covers};
}
function quot(n,D){
 let q=D.length-1,m=n/2, P=i=>(i+m)%n;
 let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(D.includes((i-j+n)%n))));
 let b=Array.from({length:m},()=>Array(m)), w=Array.from({length:m},()=>Array(m));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)
  assert(A[i].reduce((z,x,k)=>z+x*A[j][k],0)===q*Number(i===j)+1+Number(j===P(i)));
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  assert(A[i][j]===A[P(i)][P(j)]&&A[i][P(j)]===A[P(i)][j]);
  b[i][j]=A[i][j]+A[i][P(j)];
  w[i][j]=A[i][j]-A[i][P(j)];
 }
 let R=b.map(U=>U.indexOf(2));
 let s=b.map(U=>R.map(j=>Number(U[j]===1)));
 let c=w.map(U=>R.map(j=>U[j]));
 let equations=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  assert(s[i].reduce((z,x,k)=>z+x*s[j][k],0)===(i===j?q-1:2*(1-s[i][j]-s[j][i])));
  assert(c[i].reduce((z,x,k)=>z+x*c[j][k],0)===(i===j?q-1:0));
  if(i<j&&!s[i][j]&&!s[j][i])equations++;
 }
 return {n,m,equations};
}
function checks(){
 let r=verify();
 r.quotients=r.covers.slice(0,2).map(({n,w})=>quot(n,w));
 r.augmentation=Array.from({length:78},(_,i)=>i+3).map(q=>{
  let d=(3*q-4)*(q-1)/2,cap=q*q+7*q-3;
  assert((d>cap)===(q>=21));return d-cap;
 }).filter(x=>x>0).length;
 return r;
}

console.log(JSON.stringify(checks(),null,2));
