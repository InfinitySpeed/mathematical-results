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
let cases=0,perms=0;
for(let n=5;n<=41;n++)for(let i=1;i<=n/2;i++)for(let j=i+1;j<=n/2;j++)if(g(g(i,j),n)===1){
 if((17*i+13*j+n)%4)continue;
 for(let L of [[1,1],[2,1],[1+(n%4),1],...(j*2<n?[[1,2],[1,3]]:[])]){
 let r=affine(n,[i,j],L);cases++;perms+=r.E.length;
 }}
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
let small=[];
for(let [n,e,want] of [[4,()=>true,5],[5,()=>true,8],[6,(u,v)=>u>=3&&v<3,7],[8,(u,v)=>u>=4&&v<4,13],[10,(u,v)=>u>=5&&v<5&&u-v!==5,14],
                    [6,(u,v)=>u%3!==v%3,9],[8,(u,v)=>u%4===((v+1)%4)||v%4===((u+1)%4),13],[10,(u,v)=>u%5===((v+1)%5)||v%5===((u+1)%5),17]]){
 const E=edges(n,e),G=autoSmall(n,E),t=1+Math.max(...G.filter(p=>p.some((x,i)=>x!==i)).map(permc));
 A.equal(t,want);small.push({n,edges:E.length,auto:G.length,t});
}
console.log({cases,perms,small});
