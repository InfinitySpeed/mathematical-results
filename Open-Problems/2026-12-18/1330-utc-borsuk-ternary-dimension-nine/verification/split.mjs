const f=()=>{
const n=9,P=Array.from({length:512},(_,i)=>i.toString(2).replace(/0/g,"").length),X=[];for(let a=0;a<512;a++)for(let b=(511^a);;b=(b-1)&(511^a)){X.push([a,b,9-P[a|b]]);if(!b)break;}
const D=(a,b)=>P[(a[0]|a[1])^(b[0]|b[1])]+4*P[(a[0]&b[1])|(a[1]&b[0])];
const out={};for(let e of [4,6])for(let d=0;d<9;d++)for(let z=0;z<=d;z++)for(let u=z;u<=9-d;u++)for(let v=0;v<=9-d-u;v++)if(z+u+4*v===e){
 const a=9-d,s=[0,(1<<a)-1,d],t=[((1<<v)-1)<<u|((1<<z)-1)<<a,((1<<(a-v-u))-1)<<(u+v),d+u-z],V=X.filter(x=>x[2]>=d&&!((x[2]-d)&1)&&D(x,s)<=e&&D(x,t)<=e);
 if(V.length>370)continue;
 const A=V.map(x=>V.map((y,j)=>D(x,y)===e?j:-1).filter(j=>j>=0)),H=V.map(x=>V.map((y,j)=>D(x,y)>e?j:-1).filter(j=>j>=0)), id=[d,e,z,u,v].join(",");
 function run(rev){
  let visits=0,leaves=0,capped=false,dead=false;
  function go(L){
   if(++visits>325){capped=true;return false;}
   let U=new Uint8Array(V.length), deg=new Int16Array(V.length);for(let i of L)U[i]=1;
   for(let i of L)deg[i]=A[i].filter(j=>U[j]).length;
   const T=L.filter(i=>deg[i]<10);for(let i of T){U[i]=0;for(let j of A[i])if(U[j]&&--deg[j]===9)T.push(j);}
   L=L.filter(i=>U[i]);if(!L.length){leaves++;return true;}
   // Dynamic greedy saturation.
   const W=L.slice(),m=new Int32Array(V.length),c=new Int8Array(V.length).fill(-1);
   while(W.length){
    let j=-1,b=-1,g=-1;
    for(let i=0;i<W.length;i++){let x=W[i],s=P[m[x]&511]+(m[x]>>9);if(s>b||s===b&&(deg[x]>g||deg[x]===g&&rev)){j=i;b=s;g=deg[x];}}
    let x=W[j];W[j]=W.at(-1);W.pop();let k=31-Math.clz32(~m[x]&-~m[x]);if(k>=10)break;c[x]=k;for(let y of A[x])m[y]|=1<<k;
   }
   if(L.every(x=>c[x]>=0)){for(const x of L)if(A[x].some(y=>U[y]&&c[x]===c[y]))throw Error(id);leaves++;return true;}
   const Z=H.map(b=>b.filter(x=>U[x]).length);let x=-1,y=-1,b=-1;
   for(let i of L)for(let j of H[i])if(i<j&&U[j]&&(Z[i]+Z[j]>b||rev&&Z[i]+Z[j]===b)){b=Z[i]+Z[j];x=i;y=j;}
   if(x<0){dead=true;return false;}
   return go(L.filter(i=>i!==x))&&go(L.filter(i=>i!==y));
  }
  const ok=go(V.map((_,i)=>i));return {ok,visits,leaves,capped,dead};
 }
 out[id]={N:V.length,r:[run(false),run(true)]};
}
return out;
};
console.log(JSON.stringify(f(),null,2));
