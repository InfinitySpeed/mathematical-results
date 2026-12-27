const D=[[1,0],[-1,0],[0,1],[0,-1]],key=(x,y)=>x+1000*y;
function decode(A){
 let n=A.length,m=A[0].length, id=A.map(r=>Array(m).fill(-1)),tiles=[];
 for(let y=0;y<n;y++)for(let x=0;x<m;x++)if(id[y][x]<0){let a=[[x,y]],t=tiles.length;id[y][x]=t;for(let i=0;i<a.length;i++){let [u,v]=a[i];for(let [h,k] of D){let r=u+h,s=v+k;if(A[s]?.[r]===A[y][x]&&id[s][r]<0){id[s][r]=t;a.push([r,s]);}}}if(a.length!==5)throw Error('bad component '+n+' '+x+','+y+':'+JSON.stringify(a));tiles.push(a);}
 return {tiles,id,n,m};
}
const memo=new Map;
function locked(a,b) {
 let P=[...a,...b],n=P.length,k=n/2,mnX=Math.min(...P.map(x=>x[0])),mnY=Math.min(...P.map(x=>x[1]));let z=P.map(p=>key(p[0]-mnX,p[1]-mnY)).sort((a,b)=>a-b).join();
 if(memo.has(z))return memo.get(z);
 let adj=P.map(([x,y])=>P.reduce((s,[u,v],i)=>Math.abs(x-u)+Math.abs(y-v)===1?s|(1<<i):s,0));let full=(1<<n)-1;
 function con(m){let old=0,newm=m&-m;while(old!==newm){old=newm;for(let t=old;t;t&=t-1)newm|=adj[31-Math.clz32(t&-t)]&m;}return old===m;}
 let res=true;let cnt=0;for(let q=(1<<k)-1;q<1<<(n-1);){if(con(q)&&con(full^q)){cnt++;if(cnt>1){res=false;break;}}let u=q&-q,w=q+u;q=w|(((q^w)>>>2)/u);}
 memo.set(z,res);return res;
}


function shapes(t,w){
 let cur=[[[0,0]]];for(let z=1;z<t;z++){let out=new Map;for(let q of cur)for(let [x,y] of q)for(let [a,b] of D){let u=x+a,v=y+b;if(q.some(([x,y])=>x===u&&y===v))continue;
 let lowX=Math.min(u,...q.map(p=>p[0])),lowY=Math.min(v,...q.map(p=>p[1]));let Q=[...q,[u,v]].map(([x,y])=>[x-lowX,y-lowY]);if(Q.some(([x])=>x>=w))continue;Q.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);let k=Q.map(p=>key(...p)).join();if(!out.has(k))out.set(k,Q);
 }cur=[...out.values()];}return cur;
}
function narrow(t,w,P,h,cap=100000){
 let F=shapes(t,w);let adj=Array.from({length:w*h},(_,i)=>D.map(([a,b])=>[i%w+a,Math.floor(i/w)+b]).filter(([x,y])=>x>=0&&y>=0&&x<w&&y<h).map(([x,y])=>y*w+x));
 let by=Array.from({length:w*P},()=>[]);let total=0;
 for(let Q of F){let mx=Math.max(...Q.map(q=>q[0])),my=Math.max(...Q.map(q=>q[1]));for(let x=0;x+mx<w;x++)for(let y=0;y+my<h&&y<P;y++){let cells=Q.map(([a,b])=>[x+a,y+b]);let idx=cells.map(([x,y])=>w*y+x);let T={cells,idx,bd:[...new Set(idx.flatMap(i=>adj[i]))].filter(i=>!idx.includes(i))};total++;if(idx[0]<w*P)by[idx[0]].push(T);}}
 let cover=new Int32Array(w*h).fill(-1),selected=[];let nodes=0,trials=0,rchecks=0;
 function solve(i){if(++nodes>cap)return -1;while(i<w*P&&cover[i]>=0)i++;if(i===w*P)return 1;
  for(let Q of by[i]){trials++;if(Q.idx.some(j=>cover[j]>=0))continue;let ok=true, seen=new Set;
   for(let j of Q.bd){let a=cover[j];if(a<0||seen.has(a))continue;seen.add(a);rchecks++;if(!lockFast(Q.cells,selected[a].cells)){ok=false;break;}}
   if(!ok)continue;for(let j of Q.idx)cover[j]=selected.length;selected.push(Q);let z=solve(i+1);if(z)return z;selected.pop();for(let j of Q.idx)cover[j]=-1;
  }return 0;
 }
 let result=solve(0);return {t,w,P,h,shapes:F.length,total,nodes,trials,rchecks,result,witness:result===1?selected.map(x=>x.idx):null};
}

function lockFast(a,b) {
 const P=[...a,...b],n=P.length,k=n/2,sz=(1<<k)-1,full=(1<<n)-1;
 let shape=null;
 for(let f=0;f<8;f++){
  const T=P.map(([x,y])=>{if(f&1)[x,y]=[y,x];return [(f&2)?-x:x,(f&4)?-y:y]});
  let x0=Math.min(...T.map(q=>q[0])),y0=Math.min(...T.map(q=>q[1]));let z=T.map(([x,y])=>key(x-x0,y-y0)).sort((a,b)=>a-b).join();if(shape===null||shape>z)shape=z;
 }
 if(memo.has(shape))return memo.get(shape);const finish=x=>(memo.set(shape,x),x);
 let adj=P.map(([x,y])=>P.reduce((s,[u,v],i)=>Math.abs(x-u)+Math.abs(y-v)===1?s|(1<<i):s,0));
 const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};let e=adj.slice(0,k).reduce((s,a)=>s+pc(a&~sz),0);if(e===1)return finish(true);
 function con(m){let f=m&-m,r=f;while(f){let n=0;for(let t=f;t;t&=t-1)n|=adj[31-Math.clz32(t&-t)];f=n&m&~r;r|=f;}return r===m;}
 for(let i=0;i<k;i++)for(let j=k;j<n;j++){let q=sz^(1<<i)^(1<<j);if(con(q)&&con(full^q))return finish(false);}
 for(let q=(1<<k)-1;q<1<<(n-1);){if(q!==sz&&con(q)&&con(full^q))return finish(false);let u=q&-q,w=q+u;q=w|(((q^w)>>>2)/u);}
 return finish(true);
}

const jobs=[[2,5,12],[2,5,8],[3,5,12],[3,5,8],[4,5,12],[4,4,4],[4,5,6],[4,5,8],[4,5,10],[5,4,11],[5,5,8]];
for(const [w,p,h] of jobs){let q=narrow(8,w,p,h,220000);console.log(JSON.stringify(q));if(q.result!==0)throw Error('expected exhaustive rejection');}
