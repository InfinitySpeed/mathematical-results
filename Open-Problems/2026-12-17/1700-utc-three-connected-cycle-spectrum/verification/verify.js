
function make(n,e){
 const a=Array.from({length:n},()=>Array(n).fill(0));
 for(const [u,v] of e){if(u===v||a[u][v])throw Error('nonsimple');a[u][v]=a[v][u]=1;}
 const N=a.map(l=>l.flatMap((x,i)=>x?[i]:[]));
 const co=N.map(l=>l.length+':'+l.map(v=>N[v].length).sort().join(','));
 return {n,e,a,N,co,key:n+'/'+co.slice().sort().join(';')};
}
function iso(g,h){
 if(g.key!==h.key)return false;
 const o=g.N.map((_,i)=>i).sort((a,b)=>g.co.filter(x=>x===g.co[a]).length-g.co.filter(x=>x===g.co[b]).length);
 const M=[];
 function rec(t,U){
  if(t===g.n)return true;const x=o[t];
  for(let y=0;y<g.n;y++)if(!(U>>y&1)&&g.co[x]===h.co[y]&&o.slice(0,t).every((z,i)=>g.a[x][z]===h.a[y][M[i]])){
   M[t]=y;if(rec(t+1,U|1<<y))return true;
  }return false;
 }return rec(0,0);
}
function catalog(){
 const l=[],B=new Map();return {l,B,add(g){const a=B.get(g.key)||[];if(a.some(h=>iso(g,h)))return;a.push(g);B.set(g.key,a);l.push(g);}};
}
const wheel=r=>make(r+1,Array.from({length:r},(_,i)=>[[i,(i+1)%r],[i,r]]).flat());
function add(g,H){
 for(let u=0;u<g.n;u++)for(let v=u+1;v<g.n;v++)if(!g.a[u][v])H.add(make(g.n,[...g.e,[u,v]]));
}
function BG(g,H){
 const n=g.n;
 add(g,H);
 for(let i=0;i<g.e.length;i++){
  const [u,v]=g.e[i];
  for(let w=0;w<n;w++)if(w!==u&&w!==v)H.add(make(n+1,[...g.e.filter((_,k)=>k!==i),[u,n],[v,n],[w,n]]));
  for(let j=i+1;j<g.e.length;j++){
    const [x,y]=g.e[j];
    H.add(make(n+2,[...g.e.filter((_,k)=>k!==i&&k!==j),[u,n],[v,n],[x,n+1],[y,n+1],[n,n+1]]));
  }
 }
}
function splits(g,H){
 const n=g.n;
 for(let v=0;v<n;v++){
   const L=g.N[v], d=L.length;
   for(let m=1;m<(1<<d);m+=2){
    let u=L.filter((_,i)=>m>>i&1);
    if(u.length<2||d-u.length<2)continue;
    H.add(make(n+1,[...g.e.map(e=>e.includes(v)&&u.includes(e[0]+e[1]-v)?[n,e[0]+e[1]-v]:e),[v,n]]));
   }
 }
}
function count(g){
 let z=0;
 for(let s=0;s<g.n;s++){
  function rec(a,U,t){
    for(const b of g.N[a]){
     if(b===s&&t>=3)z++;
     if(b>s&&!(U>>b&1))rec(b,U|1<<b,t+1);
    }
  }rec(s,1<<s,1);
 }
 if(z&1)throw Error('odd');return z/2;
}
function count2(g){
 let z=0;
 for(let s=0;s<g.n;s++){
  const Q=g.N[s].filter(v=>v>s);
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
    const q=Q[j];
    function rec(a,U){
       if(a===q){z++;return;}
       for(const b of g.N[a])if(b>s&&!(U>>b&1))rec(b,U|1<<b);
    }rec(Q[i],1<<Q[i]); 
  }
 }return z;
}
function connected3(g){for(let u=0;u<g.n;u++)for(let v=u+1;v<g.n;v++){
 let f=(1<<u)|(1<<v),a=g.N.findIndex((_,i)=>!(f>>i&1)),Q=[a];f|=1<<a;
 for(let k=0;k<Q.length;k++)for(const x of g.N[Q[k]])if(!(f>>x&1)){f|=1<<x;Q.push(x);}
 if(Q.length!==g.n-2)return false;
 }return true;}
function run(up,report){
 let a=catalog(),b=catalog(),out=[];a.add(wheel(3));b.add(wheel(3));
 for(let r=3;r<=up;r++){
  report([r,a.l.length,b.l.length]);
  if(a.l.length!==b.l.length||!a.l.every(x=>(b.B.get(x.key)||[]).some(y=>iso(x,y))))throw Error('catalog mismatch '+r);
  const hist={},sub={}, reps={};
  for(let i=0;i<a.l.length;i++){
    const g=a.l[i],c=count(g);
    if(c!==count2(g)||!connected3(g))throw Error('witness');
    hist[c]=1+(hist[c]||0);sub[g.n]=(sub[g.n]||0)+1;reps[c]??=[g.n,g.e];
  }
  out.push({r,total:a.l.length,hist,sub,reps}); 
  if(r===up)break;
  const aa=catalog(),bb=catalog();a.l.forEach(x=>BG(x,aa));b.l.forEach(x=>add(x,bb));bb.add(wheel(r+1));
  for(let i=0;i<bb.l.length;i++){if(i>3000)throw Error('cap');splits(bb.l[i],bb);}
  a=aa;b=bb;
 }return out;
}
function splitGraph(r,g){
 const n=r+2,E=[], bits=[];
 for(const a of g){bits.push(1);for(let i=0;i<a;i++)bits.push(0);}
 if(r!==bits.length||g.length<2||r-g.length<2)throw Error('invalid');
 for(let i=0;i<r;i++){E.push([i,(i+1)%r],[i,r+bits[i]]);}E.push([r,r+1]);
 return {bits,E,n};
}
function verifyLarge(csv){
 const C=n=>n*(n-1)/2;
 const rows=csv.trim().split('\n').slice(1);let ctr=0,nTest=0;
 for(const [i,row] of rows.entries()){
  const [m,r,...g]=row.split(',').map(Number),a=g.length,b=r-a;
  if(m!==20001+i||g.some(t=>!Number.isInteger(t)||t<0))throw Error('list');
  const {bits,E,n}=splitGraph(r,g),Q=bits.flatMap((v,i)=>!v?[i]:[]),P=[0];
  for(let i=0;i<r;i++)P.push(P[i]+bits[i]);
  let alt=0;
  for(let j=0;j<Q.length;j++)for(let k=j+1;k<Q.length;k++){const x=P[Q[k]]-P[Q[j]];alt+=x*(a-x);ctr++;}
  const val=1+2*C(a)+2*C(b)+2*a*b+C(a)*C(b)+alt;
  if(val!==m)throw Error('reverse quartet '+m);
  if(i===0||i===93||i===5469||i===9999){
    const G=make(n,E);
    if(!connectedLarge(G)||literalLarge(G)!==m)throw Error('literal '+m);
    nTest++;
  }
 }if(rows.length!==10000)throw Error('not complete');
 return {rows:rows.length,pairs:ctr,literal:nTest};
}

function connectedLarge(G){
 for(let u=0;u<G.n;u++)for(let v=u+1;v<G.n;v++){
 const m=new Uint8Array(G.n);m[u]=m[v]=1;
 const s=m.findIndex(x=>!x),Q=[s];m[s]=1;
 for(let i=0;i<Q.length;i++)for(const w of G.N[Q[i]])if(!m[w]){m[w]=1;Q.push(w);}
 if(Q.length!==G.n-2)return false;
 }return true;
}
function literalLarge(G){
 let z=0;const m=new Uint8Array(G.n);
 for(let s=0;s<G.n;s++){
  function rec(a,t){m[a]=1;
    for(const b of G.N[a]){
     if(b===s&&t>=3)z++;
     if(b>s&&!m[b])rec(b,t+1);
    }
    m[a]=0;
  }rec(s,1);
 }
 return z/2;
}

const fs=require('node:fs');
const names=[1,2,3,4].map(i=>__dirname+'/witnesses-'+i+'.csv');
const csv=names.map((q,i)=>fs.readFileSync(q,'utf8').trim().split('\n').slice(i?1:0).join('\n')).join('\n');
console.log(JSON.stringify({catalogue:run(6,()=>{}).map(({r,total,hist,sub})=>({r,total,hist,sub})),extension:verifyLarge(csv)}));
