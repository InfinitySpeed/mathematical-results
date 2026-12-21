const A=require('node:assert/strict');
const g=(a,b)=>b?g(b,a%b):Math.abs(a),mod=(a,n)=>(a%n+n)%n;
const permc=p=>{let s=new Uint8Array(p.length),o=0;for(let i=0;i<p.length;i++)if(!s[i]){o++;for(let j=i;!s[j];j=p[j])s[j]=1;}return o;};
const sig=(a,b)=>a<b?a+","+b:b+","+a;
function affine(n,gs,L){
 const id=(i,l,k)=>i+"|"+l+"|"+k;
 const E=[],keys=[];
 for(let a=0;a<gs.length;a++){
  let N=2*gs[a]===n?n/2:n;for(let l=0;l<N;l++)for(let k=0;k<L[a];k++)keys.push(id(a,l,k));
 }
 const m=new Map(keys.map((k,i)=>[k,i]));
 for(let h=1;h<n;h++)if(g(h,n)===1){
  const pos=gs.map(s=>gs.findIndex(t=>mod(h*s,n)===t||mod(h*s,n)===n-t));if(pos.some((j,i)=>j<0||L[j]!==L[i]))continue;
  for(let b=0;b<n;b++){
   let P=[],f=0;
   for(let a=0;a<gs.length;a++){
    let j=pos[a],d=gs[j],rev=mod(h*gs[a],n)!==d,diam=2*d===n;
    for(let i=0;i<(2*gs[a]===n?n/2:n);i++)for(let k=0;k<L[a];k++){
     let u=mod(b+h*i-(rev?d:0),n),kk=rev?L[a]-k-1:k;
     if(diam&&u>=n/2){u-=n/2;kk=L[a]-kk-1;}
     P.push(m.get(id(j,u,kk)));
    }
    const G=g(n,1-h);
    if(j===a){if(diam)f+=G*(+(b%G===0)*L[a]+ +(mod(b-d,G)===0)*(L[a]%2))/2;
    else if(!rev)f+=b%G===0?G*L[a]:0;else f+=mod(b-d,G)===0?G*(L[a]%2):0;}
   }
   A.equal(P.length,keys.length);A.equal(new Set(P).size,keys.length);A.equal(P.filter((x,i)=>x===i).length,f);
   E.push({h,b,f,P,c:permc(P),iv:mod(h*h,n)===1&&mod(b*(1+h),n)===0&&(h!==1||b!==0)});
  }
 }
 const max=Math.max(...E.filter(x=>x.h!==1||x.b).map(x=>x.c)),F=Math.max(...E.filter(x=>x.iv).map(x=>x.f));
 A.equal(max,(keys.length+F)/2);
 return {E,keys};
}
function autoSmall(n,E){
 const M=new Map(E.map(([u,v],i)=>[sig(u,v),i])),P=[],G=[],deg=Array(n).fill(0);
 E.forEach(([u,v])=>{deg[u]++;deg[v]++;});
 const f=(i,b)=>{
  if(i===n){G.push(E.map(([u,v])=>M.get(sig(P[u],P[v]))));return;}
  for(let j=0;j<n;j++)if(!(b>>j&1)&&deg[i]===deg[j]&&P.every((x,v)=>M.has(sig(i,v))===M.has(sig(j,x)))){
    P.push(j);f(i+1,b|1<<j);P.pop();
  }
 };f(0,0);return G;
}
const edges=(n,f)=>{let E=[];for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(f(i,j))E.push([j,i]);return E;};
const join=(p,q)=>{
 const a=Uint8Array.from({length:p.length},(_,i)=>i);
 function r(x){while(a[x]!==x)x=a[x];return x;}
 for(let i=0;i<p.length;i++){
  let b=r(i),c=r(p.charCodeAt(i));if(b!==c)a[Math.max(b,c)]=Math.min(b,c);
  b=r(i),c=r(q.charCodeAt(i));if(b!==c)a[Math.max(b,c)]=Math.min(b,c);
 }
 return String.fromCharCode(...a.map((_,i)=>r(i)));
};
const atoms=G=>{
 let M=new Set(),n=G[0].length;
 for(let a of G){
  const marks=new Int16Array(n).fill(-1),len=new Set();for(let i=0;i<n;i++)if(marks[i]===-1){
   let j=i,d=0;do {marks[j]=i;d++;j=a[j]}while(j!==i);
   if(d>1)len.add(d);
  }
  if(len.size!==1)continue;const d=[...len][0];let ok=true;
  for(let i=2;i*i<=d;i++)if(d%i===0)ok=false;
  if(ok)M.add(String.fromCharCode(...marks));
 }return [...M].sort();
};
function except(n,E,kcap){
 const G=autoSmall(n,E),ats=atoms(G),zero=String.fromCharCode(...E.map((_,i)=>i));
 let st=new Map([[zero,1n]]),max=1;
 for(let q of ats){
  const next=new Map(st);
  for(let [p,v] of st){let t=join(p,q);next.set(t,(next.get(t)||0n)-v);}
  for(let [p,v] of next)if(!v)next.delete(p);
  st=next;max=Math.max(max,st.size);
  if(st.size>1000000)throw Error('partition cap');
 }
 const pol=Array(E.length+1).fill(0n);
 for(let [p,v] of st)pol[new Set(p).size]+=BigInt(v);
 const ev=k=>pol.reduce((v,a,i)=>v+a*BigInt(k)**BigInt(i),0n);
 let truth=0n;
 if(kcap>=2){for(let t=0;t<1<<E.length;t++){
  if(G.every(P=>P.every((j,i)=>j===i)||P.some((j,i)=>((t>>j)^(t>>i))&1)))truth++;
 }A.equal(ev(2),truth);}
 return {n,E:E.length,auto:G.length,atoms:ats.length,max,pol:pol.map(String),two:String(ev(2)/BigInt(G.length))};
}
const ex=[ [4,()=>true,2],[5,()=>true,2],[6,(u,v)=>u>=3&&v<3,2],[8,(u,v)=>u>=4&&v<4,2],[10,(u,v)=>u>=5&&v<5&&u-v!==5,2] ];
for(let [n,e,k] of ex) console.log(except(n,edges(n,e),k));
const mob=d=>{let s=1;for(let p=2;p<=d;p++)if(d%p===0){d/=p;if(d%p===0)return 0;s=-s;}return s;};
const choose2=t=>t*(t-1n)/2n;
function ds(n,step,s){
 const W=[];for(let j=0;j<n;j+=step){W.push([j,1]);if(s>=0)W.push([(j+s)%n,-1]);}return W;
}
const orbits=(n,F)=>{
 let c=0,labels=Array(n).fill(-1);
 for(let i=0;i<n;i++)if(labels[i]<0){let a=[i];labels[i]=c;for(let j=0;j<a.length;j++)for(let f of F){let z=f(a[j]);if(labels[z]<0){labels[z]=c;a.push(z);}}c++;}
 return [c,labels];
};
function doubleCount(j,L,k){
 const n=2*j,A0=choose2(k**BigInt(L)), pal=k**BigInt(Math.ceil(L/2));
 const A1=choose2(pal)+(k**BigInt(L)-pal)/2n;
 let T=0n;
 for(let d=1;d<=n;d++)if(n%d===0&&mob(d)){
  let m=n/d;
  for(let s=-1;s<m;s++){
   const G=ds(n,m,s),F=G.map(([a,h])=>v=>mod(a+h*v,n));
   const b=orbits(n,G.map(([a,h])=>v=>mod(a+h*v-(h===-1?1:0),n)))[0],
         [o,P]=orbits(j,G.map(([a,h])=>v=>mod(a+h*v,j))), [z,Q]=orbits(n,F);
   const p=2*o-z,f=o-p;for(let i=0;i<j;i++)if(Q[i]===Q[i+j]&&p<1)throw Error('twist');
   T+=BigInt(mob(d)*(s===-1?1:-d))*k**BigInt(b)*A0**BigInt(f)*A1**BigInt(p);
  }
 }
 A.equal(T%BigInt(2*n),0n);return T/BigInt(2*n);
}
function literalDouble(j,L){
 const n=2*j,E=n*(1+L), G=[];
 for(let s=0;s<n;s++)for(let h of [-1,1])for(let b=0;b<1<<j;b++){
  const p=Array.from({length:n},(_,a)=>mod(s+h*a-(h===-1?1:0),n));
  for(let a=0;a<n;a++)for(let i=0;i<L;i++){const u=mod(s+h*a,n),e=b>>(u%j)&1;
   p.push(n+mod(u+j*e,n)*L+(e?L-1-i:i));}
  G.push(p);
 }
 const ats=atoms(G);let c=0;
 for(let w=0;w<1<<E;w++)if(ats.every(p=>[...p].some((x,i)=>((w>>x.charCodeAt(0))^(w>>i))&1)))c++;
 A.equal(1+Math.max(...G.filter(p=>p.some((x,i)=>x!==i)).map(permc)),E-L+1);
 A.equal(BigInt(c),doubleCount(j,L,2n)*BigInt(G.length));
 return {j,L,E,auto:G.length,free:c,phi:String(doubleCount(j,L,2n))};
}
for(let [j,L] of [[2,2],[2,3],[3,2]])console.log(literalDouble(j,L));
