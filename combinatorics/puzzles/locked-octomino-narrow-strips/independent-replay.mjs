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


function alternate(a,b){
  const P=[...a,...b],n=P.length,k=n/2,sz=(1<<k)-1,U=(1<<n)-1;
  let minX=Math.min(...P.map(x=>x[0])),minY=Math.min(...P.map(x=>x[1]));let name=P.map(p=>key(p[0]-minX,p[1]-minY)).sort((a,b)=>a-b).join();
  if(memo.has(name))return memo.get(name);const done=q=>(memo.set(name,q),q);
  const N=P.map(([x,y])=>P.reduce((s,[u,v],j)=>Math.abs(x-u)+Math.abs(y-v)===1?s|1<<j:s,0));
  let cross=0;for(let i=0;i<k;i++)for(let j=k;j<n;j++)cross+=(N[i]>>j)&1;
  if(cross===1)return done(true);
  const push=(q,m)=>{let z=0;for(let i=q;i;i&=i-1)z|=N[31-Math.clz32(i&-i)];return z&m;};
  const con=m=>{let u=m&-m,r=u;while(u){u=push(u,m)&~r;r|=u;}return r===m;};
  for(let i=0;i<k;i++)for(let j=k;j<n;j++){let v=sz^(1<<i)^(1<<j);if(con(v)&&con(U^v))return done(false);}
  let frontier=new Set([1]);
  for(let d=1;d<k;d++){let next=new Set;for(let q of frontier){let z=push(q,U)&~q;for(;z;z&=z-1){let u=q|(z&-z);if(d+1===k){if(u!==sz&&con(U^u))return done(false);}else next.add(u);}}frontier=next;}
  return done(true);
}
function replay(w,p,h){
 const t=8;
 function anchors(x){
  const start=[x], states=new Map([[x+'',start]]);let level=states;
  for(let d=1;d<t;d++){const next=new Map;for(let Q of level.values())for(let u of Q)for(let [f,g] of D){let a=u%w+f,b=(u/w|0)+g;if(a<0||a>=w||b<0)continue;let v=b*w+a;if(v<x||Q.includes(v))continue;let j=[...Q,v].sort((a,b)=>a-b),key=j.join();if(!next.has(key))next.set(key,j);}level=next;}
  return [...level.values()].map(q=>q.map(u=>u-x));
 }
 let A=Array.from({length:w},(_,x)=>anchors(x));let nodes=0,trials=0,rchecks=0;
 let templates=Array.from({length:w*p},(_,u)=>A[u%w].map(t=>t.map(x=>u+x)).filter(t=>t.at(-1)<w*h).map(idx=>{let cells=idx.map(x=>[x%w,x/w|0]);let b=new Set;for(let [x,y] of cells)for(let [a,c] of D)if(x+a>=0&&x+a<w&&y+c>=0&&y+c<h)b.add(w*(y+c)+x+a);return {idx,cells,bd:[...b].filter(x=>!idx.includes(x))};}));
 let cover=new Int32Array(w*h).fill(-1),selected=[];
 function solve(i){nodes++;while(i<w*p&&cover[i]>=0)i++;if(i===w*p)return true;
  for(let Q of templates[i]){trials++;if(Q.idx.some(j=>cover[j]>=0))continue;let ok=true, seen=new Set;
   for(let j of Q.bd){let a=cover[j];if(a<0||seen.has(a))continue;seen.add(a);rchecks++;if(!alternate(Q.cells,selected[a].cells)){ok=false;break;}}
   if(!ok)continue;for(let j of Q.idx)cover[j]=selected.length;selected.push(Q);if(solve(i+1))return true;selected.pop();for(let j of Q.idx)cover[j]=-1;
  }return false;
 }
 let result=solve(0);return {w,p,h,nodes,trials,rchecks,result,anchors:A.map(t=>t.length)};
}

const jobs=[[2,5,12],[2,5,8],[3,5,12],[3,5,8],[4,5,12],[4,4,4],[4,5,6],[4,5,8],[4,5,10],[5,4,11],[5,5,8]];
for(const [w,p,h] of jobs){let q=replay(w,p,h);console.log(JSON.stringify(q));if(q.result!==false)throw Error('expected exhaustive rejection');}
