function sweep(lo,hi,partial=false){
 const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
 const out=[];
 for(let m=lo;m<=hi;m++){
 const all=(1<<m)-1,mod=a=>(a%m+m)%m;
 let best={r:1}, count=0;
 for(let l=1;l<all;l+=2){
  const A=Array.from({length:m},(_,i)=>i).filter(i=>l>>i&1),p=A.length;
  const priv=A.reduce((z,i)=>z|(1<<mod(-i)),0);
  for(let k=all^l;k;k=partial?(k-1)&(all^l):0){
   const nw=p*pc(k); const costs=[];
   for(let r=0;r<m;r++){
    let max=0;
    for(let s=l;;s=(s-1)&l){
     if(pc(s)>max && !A.some(i=>(s>>i&1)&&A.some(j=>(s>>j&1)&&(k>>mod(r+i+j)&1))))max=pc(s);
     if(!s)break;
    }costs.push(p-max);
   }
   for(let e=all^priv;;e=(e-1)&(all^priv)){
    let d=m-pc(e), lost=0;
    for(let r=0;r<m;r++)if(e>>r&1)lost+=costs[r];
    const a=d/m,b=a-(nw-lost)/m**2;
    const opt= a*b/(2*(1.5*a-2*b))||1;
    const tt=new Set([1,2,Math.max(1,Math.floor(opt)),Math.max(1,Math.ceil(opt))]);
    for(let t of tt){
     const n=2-a/t, edge=1-b/t,r=edge*(2/n)**1.5;
     if(r>best.r+1e-14)best={r,l,k,e,nw,lost,d,m,t,opt,A,costs};
    }
    count++;if(!e)break;
   }
  }
 }out.push({m,count,best});
 }return out
}

function retainSweep(lo,hi,partial=false){
 const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
 const out=[];
 for(let m=lo;m<=hi;m++){
 const all=(1<<m)-1,mod=a=>(a%m+m)%m;
 let best={r:1}, count=0;
 for(let l=1;l<all;l+=2){
  const A=Array.from({length:m},(_,i)=>i).filter(i=>l>>i&1),p=A.length;
  const priv=0;
  for(let k=all^l;k;k=partial?(k-1)&(all^l):0){
   const nw=p*pc(k); const costs=[];
   for(let r=0;r<m;r++){
    let max=0;
    for(let s=l;;s=(s-1)&l){
     if(pc(s)>max && !A.some(i=>(s>>i&1)&&A.some(j=>(s>>j&1)&&(k>>mod(r+i+j)&1))))max=pc(s);
     if(!s)break;
    }costs.push(p-max + ((l>>mod(-r)&1)?pc(k):0));
   }
   for(let e=all^priv;;e=(e-1)&(all^priv)){
    let d=m-pc(e), lost=0;
    for(let r=0;r<m;r++)if(e>>r&1)lost+=costs[r];
    const a=d/m,b=a-(nw-lost)/m**2;
    const opt= a*b/(2*(1.5*a-2*b))||1;
    const tt=new Set([1,2,Math.max(1,Math.floor(opt)),Math.max(1,Math.ceil(opt))]);
    for(let t of tt){
     const n=2-a/t, edge=1-b/t,r=edge*(2/n)**1.5;
     if(r>best.r+1e-14)best={r,l,k,e,nw,lost,d,m,t,opt,A,costs};
    }
    count++;if(!e)break;
   }
  }
 }out.push({m,count,best});
 }return out
}

function exactSweep(from,to,sparse){
function pc(x){let c=0;for(;x;x&=x-1)c++;return c}
const vv=[];
for(let m=from;m<=to;m++){
 const all=(1<<m)-1, M=a=>(a%m+m)%m,rs=Array.from({length:m},(_,i)=>i);
 let tested=0,sup=0,improve=0,num=1n,den=1n,winner=null;
 for(let l=1;l<all;l+=2){
  const A=rs.filter(i=>(l>>i)&1),K=rs.filter(i=>!(l>>i&1));const P=2**A.length-1;
  const by=Array.from({length:P+1},(_,x)=>x).sort((a,b)=>pc(b)-pc(a));
  const links=K.map(k=>[k,...A.map(i=>M(k-i))]);
  const tbl=[];
  function rec(i,u,E){
   if(i<K.length){
    for(let s=P;s>=0;s--){
     tbl[i]=s;rec(i+1,u|s,E+pc(s));if(!sparse&&s===P&&P>1)s=1;
    }return
   }
   if(u!==P)return;tested++;
   // Build explicit lists of forbidden subsets, not the other search's optimizing mask recurrence.
   const bad=rs.map(r=>{
    const restrictions=[];
    for(let k=0;k<K.length;k++)for(let i=0;i<A.length;i++)if(tbl[k]>>i&1)
      for(let j=i;j<A.length;j++)if((tbl[k]>>j&1)&&M(K[k]-A[i]-A[j])===r)restrictions.push((1<<i)|(1<<j));
    let lostR=0,ii=A.indexOf(M(-r));
    if(ii>=0)for(let k=0;k<K.length;k++)lostR+=tbl[k]>>ii&1;
    return A.length-pc(by.find(s=>!restrictions.some(x=>(s&x)===x)))+lostR;
   });
   const ranking=rs.slice().sort((i,j)=>bad[j]-bad[i]);
   let lost=bad.reduce((u,v)=>u+v,0);
   for(let d=0;d<=m;d++){
    if(d)lost-=bad[ranking[d-1]];
    sup++;
    let b=d*m-E+lost,delta=3*d*m-4*b;
    if(delta<=0)continue;
    improve++;
    let ft=Math.floor(d*b/(m*delta));
    for(let t of new Set([1,Math.max(ft,1),Math.max(ft+1,1)])){
     const x=BigInt(m*m*t-b), y=BigInt(2*m*t-d);
     const N=8n*x*x*BigInt(t),D=BigInt(m)*y*y*y;
     if(N*den>num*D){num=N;den=D;winner={m,l,A,K,tbl:[...tbl],E,lost,drop:ranking.slice(0,d),d,t,ratio:Math.sqrt(Number(N)/Number(D))};}
    }
   }
  }rec(0,0,0);
 }
 vv.push({m,tested,sup,improve,num:String(num),den:String(den),winner});
}return vv
}

function sparseSweep(m0,m1){
 const pc=x=>{let k=0;for(;x;x&=x-1)k++;return k};
 const out=[];
 for(let m=m0;m<=m1;m++){
  const all=(1<<m)-1,M=(a)=>(a%m+m)%m;
  let best={r:1}, count=0, bs=0;
  for(let l=1;l<all;l+=2){
   const A=Array.from({length:m},(_,i)=>i).filter(i=>l>>i&1);
   const K=Array.from({length:m},(_,i)=>i).filter(i=>!(l>>i&1));
   const priv=0;
   const opts=K.map(k=>{
    const f=[];
    for(let s=l;;s=(s-1)&l) {
     let v=Array(m).fill(0n);
     for(const i of A)if(s>>i&1)for(const j of A)if(s>>j&1)v[M(k-i-j)] |= 1n<<BigInt(Math.min(i,j)*m+Math.max(i,j));
     f.push({s,v,p:pc(s)});if(!s)break;
    }return f;
   });
   const bad=Array(m).fill(0n),jsets=Array(K.length).fill(0);
   function go(z,edges,used){
    if(z<K.length){
     for(const f of opts[z]){
      let old=bad.slice(); for(let r=0;r<m;r++)bad[r]|=f.v[r];jsets[z]=f.s;
      go(z+1,edges+f.p,used|f.s); for(let r=0;r<m;r++)bad[r]=old[r];
     }return
    }
    if(used!==l)return;bs++;
    let costs=Array(m).fill(0);
    for(let r=0;r<m;r++){
     let bs=bad[r],a=0;
     for(let s=l;;s=(s-1)&l){let invalid=false;for(const i of A)if(s>>i&1)for(const j of A)if(i<=j&&(s>>j&1)&&(bs>>BigInt(i*m+j)&1n)) invalid=true;
       if(!invalid)a=Math.max(a,pc(s));if(!s)break;
     }const ii=M(-r); costs[r]=A.length-a+jsets.reduce((n,s)=>n+((s>>ii)&1),0);
    }
    for(let e=all^priv;;e=(e-1)&(all^priv)){
     let d=m-pc(e), lost=0;
     for(let i=0;i<m;i++)if(e>>i&1)lost+=costs[i];
     const a=d/m,b=a-(edges-lost)/m**2;
     const opt=a*b/(2*(1.5*a-2*b))||1;
     for(const t of new Set([1,2,Math.max(1,Math.floor(opt)),Math.max(1,Math.ceil(opt))])){
      const r=(1-b/t)*(2/(2-a/t))**1.5;
      if(r>best.r+1e-14)best={r,l,e,d,lost,t,edges,K,jsets:jsets.slice()};
     }count++;if(!e)break;
    }
   }go(0,0,0);
  }out.push({m,count,bs,best});
 }return out
}

function literal(q,m,t,l,k,e,breakMode=0){
 const M=x=>(x%q+q)%q, Z=x=>(x%m+m)%m;
 let pow=(a,b)=>{let r=1;for(;b;b>>=1,a=M(a*a))if(b&1)r=M(r*a);return r};
 let g=2;for(;g<q;g++){let s=new Set(),a=1;for(let i=0;i<q-1;i++){s.add(a);a=M(a*g)}if(s.size===q-1)break;}
 const col=new Int32Array(q);for(let i=0;i<q-1;i++)col[pow(g,i)]=i%(m*t);
 const lev=x=>Math.floor(col[x]/t),bl=x=>col[x]%t;
 const N=q*(q-1);let id=N, pairs=0; const lines=[];
 const A=Array.from({length:m},(_,i)=>i).filter(i=>l>>i&1);
 const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
 for(let a=1;a<q;a++){
  const c=col[a];if(c%t===0 && !(e>>(c/t)&1))continue;
  let leftMask=l,ban=0;
  if(c%t===0){
   let r=c/t;
   if(l>>Z(-r)&1)ban=k;
   let b=-1;
   for(let s=l;;s=(s-1)&l){
    if(pc(s)>b&&!A.some(i=>(s>>i&1)&&A.some(j=>(s>>j&1)&&(k>>Z(r+i+j)&1)))){b=pc(s);leftMask=s;}
    if(!s)break
   }
   if(breakMode===1 && r===1)leftMask=l;
   if(breakMode===2 && r===0)ban=0;
  }
  for(let b=0;b<q;b++)lines.push([a,b,id++,leftMask,ban]);
 }
 const adj=Array.from({length:id},()=>[]), add=(a,b)=>{if(a===b)throw Error('loop');adj[a].push(b);adj[b].push(a);pairs++;};const idx=(x,y)=>(x-1)*q+y;
 for(const [a,b,z,S,ban] of lines)for(let x=1;x<q;x++){const i=lev(x);if(((l>>i&1)&&!(S>>i&1))||(ban>>i&1))continue;add(z,idx(x,M(a*x+b)));}
 for(let x=1;x<q;x++)if(l>>lev(x)&1){
  const slope=M(pow(g,bl(x))*pow(x,q-2));
  for(let y=1;y<q;y++)if(bl(y)===bl(x)&&(k>>lev(y)&1)){
   const shift=M(slope*(y-x));for(let a=0;a<q;a++)add(idx(x,a),idx(y,M(a+shift)));
  }
 }
 const mark=new Int32Array(id),n1=new Int32Array(id);let wedge=0;
 for(let a=0;a<id;a++){
  for(const b of adj[a])n1[b]=a+1;
  for(const b of adj[a])for(const d of adj[b])if(d!==a){
   wedge++;
   if(n1[d]===a+1)return {q,m,t,id,pairs,wedge,violation:3};
   if(mark[d]===a+1)return {q,m,t,id,pairs,wedge,violation:4};
   mark[d]=a+1;
  }
 }
 return {q,m,t,id,pairs,wedge,violation:0}
}

const result = {ordinary:sweep(2,10), unused:sweep(2,9,true), retainedDense:retainSweep(2,9,true), exactExtended:exactSweep(2,7,true), explicitExtended:sparseSweep(2,7), graphs:[[11,5,1,3,28,10],[41,5,2,3,28,10],[71,5,7,3,28,10],[19,9,1,15,496,34],[37,9,2,15,496,34],[11,5,1,3,28,11],[11,5,1,3,28,10,1],[11,5,1,3,28,11,2]].map(args=>literal(...args))};
for(let i=0;i<6;i++)if(Math.abs(Math.sqrt(Number(result.exactExtended[i].num)/Number(result.exactExtended[i].den))-result.explicitExtended[i].best.r)>1e-12)throw Error('Table mismatch');
if(result.graphs.map(v=>v.violation).join(',')!=='0,0,0,0,0,0,4,3')throw Error('Literal graph mismatch');
console.log(JSON.stringify(result,null,2));
