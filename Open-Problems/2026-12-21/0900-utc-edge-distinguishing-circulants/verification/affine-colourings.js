const A=require("node:assert/strict");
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

const mob=d=>{let s=1;for(let p=2;p<=d;p++)if(d%p===0){d/=p;if(d%p===0)return 0;s=-s;}return s;};
const compose=(a,b)=>b.map(j=>a[j]),pk=p=>p.join(",");
const closure=(gens,n)=>{
 let I=Array.from({length:n},(_,i)=>i), M=new Map([[pk(I),I]]),Q=[I];
 for(let i=0;i<Q.length;i++)for(let g of gens){let u=compose(g,Q[i]),key=pk(u);if(!M.has(key)){M.set(key,u);Q.push(u);}}return Q;
};
function subgroups(G,n){
 let base=[Array.from({length:n},(_,i)=>i)],Q=[{G:base,gen:[],mu:1}],seen=new Set([base.map(pk).join("/")]);
 for(let i=0;i<Q.length;i++)for(let v of G)if(!Q[i].G.some(x=>pk(x)===pk(v))){
  let gen=[...Q[i].gen,v],K=closure(gen,n),s=K.map(pk).sort().join("/");if(!seen.has(s)){seen.add(s);Q.push({G:K,gen});}
 }
 Q.sort((a,b)=>a.G.length-b.G.length);
 for(let i=1;i<Q.length;i++){
  const S=new Set(Q[i].G.map(pk));let u=0;
  for(let j=0;j<i;j++)if(Q[j].G.length<Q[i].G.length&&Q[j].G.every(v=>S.has(pk(v))))u+=Q[j].mu;
  Q[i].mu=-u;
 }
 return Q;
}
const gid=k=>[0,1,2,3].map(x=>(k&1?x^2:x)^(k&2?1:0));
const F=[0,1,2,3].map(gid),D8=closure([...F,[0,2,1,3]],4),RSG=subgroups(D8,4),HSG=subgroups(F,4);
const subgroup=(X,Y)=>X.every(a=>Y.some(b=>pk(a)===pk(b)));
let locals=0;
for(let {G:R} of RSG)for(let {G:S} of HSG)for(let k=2;k<=5;k++){
 const W=HSG.filter(({G:U})=>subgroup(S,U)).map(q=>({...q}));W[0].m=1;
 for(let i=1;i<W.length;i++)W[i].m=-W.slice(0,i).filter(q=>subgroup(q.G,W[i].G)).reduce((s,q)=>s+q.m,0);
 let calc=0;for(let {G:U,m} of W){const J=closure([...R,...U],4),o=J.reduce((s,p)=>s+p.filter((a,b)=>a===b).length,0)/J.length;calc+=m*k**o;}
 let actual=0;
 for(let m=0;m<k**4;m++){let c=Array.from({length:4},(_,j)=>Math.floor(m/k**j)%k);
   const fixes=a=>a.every((x,i)=>c[x]===c[i]);if(R.every(fixes)&&F.filter(fixes).length===S.length&&S.every(fixes))actual++;
 }A.equal(actual,calc);locals++;
}
function countAffine(n,G,k){
 const H=[...new Set(G.map(x=>x.h))],one=H.map((_,i)=>i),all=H.map(h=>H.map(t=>H.indexOf(mod(h*t,n))));
 const SG=subgroups(all,H.length),f=G[0].P.length, rot=Object.fromEntries(G.filter(x=>x.h===1).map(x=>[x.b,x.P]));
 let out=0n;
 for(const {G:J,gen,mu} of SG)if(mu){
  const valid=G.filter(x=>J.some(j=>H[j[0]]===x.h));
  let gKeys=gen.map(a=>H[a[0]]);
  const choose=(i,a)=>{
   if(i<gKeys.length){for(const x of valid)if(x.h===gKeys[i])choose(i+1,[...a,x.P]);return;}
   const C=closure(a,f);if(C.length!==J.length)return;
   for(let d=1;d<=n;d++)if(n%d===0&&mob(d)){
     let o=f;if(d>1||C.length>1){
      let root=Array.from({length:f},(_,i)=>i);const r=x=>root[x]===x?x:r(root[x]);
      for(let P of [...a,rot[n/d%n]])for(let j=0;j<f;j++){let v=r(P[j]),w=r(j);if(v!==w){root[v]=w;o--;}}
     }
     out+=BigInt(mu*mob(d))*BigInt(k)**BigInt(o);
   }
  };choose(0,[]);
 }
 return out;
}
const results=[];
for(let [n,gs,L] of [[5,[1,2],[2,1]],[6,[1,3],[2,1]],[6,[1,2],[1,1]],[8,[1,3],[1,1]],[8,[2,3],[2,1]],[9,[1,2],[1,1]],[10,[1,3],[1,1]]]){
 const {E,keys}=affine(n,gs,L),p=E.filter(e=>e.h!==1||e.b);
 const z=countAffine(n,E,2);
 let actual=0n;for(let w=0;w<1<<keys.length;w++)if(p.every(e=>e.P.some((j,i)=>((w>>i)^(w>>j))&1)))actual++;
 A.equal(actual,z);results.push([n,gs,L,keys.length,String(z)]);
}
console.log({locals,results});
