
function search(K,maxRounds=K+1){
 const F=[],G=[];for(let p=2;p-1<=K;p*=2){F.push(p-1);if(p>=4)G.push(p-2);}
 const mm=(1n<<BigInt(F.at(-1)+1))-1n,md=(1n<<BigInt(G.at(-1)+1))-1n;
 const Fm=F.reduce((a,x)=>a|1n<<BigInt(x),0n),Fd=G.reduce((a,x)=>a|1n<<BigInt(x),0n);
 const forb=(m,S)=>{let z=0n;for(let i=0n;m;i++,m>>=1n)if(m&1n)z|=S>>i;return z};
 const node=(m,d,w,n,h)=>({m,d,mf:forb(m,Fm),df:forb(d,Fd),w,n,h});
 // Compact witness DAG: w points to a persistent node, no recursive concatenation of the tree.
 const mark=node(1n,0n,['M'],0,0),down=node(0n,1n,['D'],0,0),both=node(1n,1n,['B'],1,0);
 const sh=a=>node((a.m<<1n)&mm,(a.d<<1n)&md,a.w,a.n,a.h);
 const compatible=(a,b)=>!(a.mf&b.m)&&!(a.df&b.d);
 const dom=(a,b)=>(a.m&b.m)===a.m&&(a.d&b.d)===a.d;
 function ins(L,z){if(L.some(a=>dom(a,z)))return false;for(let i=L.length-1;i>=0;i--)if(dom(z,L[i]))L.splice(i,1);L.push(z);return true;}
 let L=[both],counts=[],found=null;
 for(let h=0;h<maxRounds;h++){
  let next=L.slice(),R=L.map(sh),pp=[];
  for(let a of R){
   if(compatible(a,both))found={r:h+1,n:a.n+1,w:['B',a.w]};
   for(let q of [mark,down])if(compatible(q,a))ins(next,node(q.m|a.m,q.d|a.d,[q.w[0],a.w],a.n+1,a.h+1));
  }
  for(let i=0;i<R.length;i++)for(let j=i;j<R.length;j++){
    const a=R[i],b=R[j];if(!compatible(a,b))continue;let q=node(a.m|b.m,a.d|b.d,['N',a.w,b.w],a.n+b.n+1,1+Math.max(a.h,b.h));
    if([mark,down].some(t=>compatible(t,q)))found={r:h+1,n:q.n,w:[compatible(mark,q)?'M':'D',a.w,b.w]};
    ins(pp,q);
  }
  for(let a of pp){
   if(!found)for(let b of R)if(compatible(a,b)){found={r:h+1,n:a.n+b.n,w:['N',...a.w.slice(1),b.w]};break;}
   ins(next,a);
  }
  counts.push([L.length,next.length,pp.length]);if(found)return {K,found,counts};
  if(next.length===L.length&&next.every((a,i)=>a===L[i]))return {K,found,counts,fixed:true};L=next;
 }
 return {K,found,counts,unfinished:true};
}

function literal(root,K){
 const E=[],color=[];
 function build(x,p){const u=E.length;E.push([]);color.push(x[0]);if(p>=0){E[u].push(p);E[p].push(u);}
 for(let i=1;i<x.length;i++)build(x[i],u);
 }
 build(root,-1);
 const has=(a,x)=>a===x||a==='B';
 let count=0,minBeyond=Infinity,ends=null,rad=Infinity,diam=0;
 for(let a=0;a<E.length;a++){
  let dd=new Int32Array(E.length).fill(-1),Q=[a];dd[a]=0;
  let m=0,need=E[a].length>=3?'N':E[a].length===2?'X':'B';
  if(need==='B'&&color[a]!=='B'||need==='X'&&!['M','D'].includes(color[a])||need==='N'&&color[a]!=='N')throw Error('wrong degree');
  for(let u of Q)for(let v of E[u])if(dd[v]<0){dd[v]=dd[u]+1;Q.push(v);m=Math.max(m,dd[v]);}
  rad=Math.min(m,rad);diam=Math.max(m,diam);
  for(let b=a+1;b<E.length;b++){
   let k=dd[b],bad=has(color[a],'M')&&has(color[b],'M')&&!((k+1)&k)||has(color[a],'D')&&has(color[b],'D')&&!((k+2)&(k+1));
   if(!bad)continue;
   if(k<=K)throw Error('illegal truncated witness');
   if(k<minBeyond){minBeyond=k;ends=[a,b];}
   count++;
  }
 }
 return {n:E.length,rad,diam,firstViolationBeyondTruncation:minBeyond,count,ends};
}
const v=[7,15,31,63,127,255,511].map(K=>{const a=search(K);return {K,...literal(a.found.w,K)};});
console.log(JSON.stringify(v));