
function exactRibbon(G,seq,cap=500000){
 const N=G.N,n=N.length,U=new Set(),enc=(a,b)=>a*n+b,rev=x=>(x%n)*n+Math.floor(x/n);
 function cuts(){const B=[];for(const a of U)for(const b of N[a])if(!U.has(b))B.push(enc(a,b));return B.sort((x,y)=>x-y);}
 let F=new Map([["",[0,""]]]),rows=[];
 for(const v of seq){
  const A=cuts(),d=N[v].length,k=A.length*2;U.add(v);const B=cuts(),l=B.length*2,m=k+2*d;
  const D=new Map(A.map((x,i)=>[x,2*i])),J=new Map(B.map((x,i)=>[x,2*i])),pd=N[v].map(u=>enc(v,u));
  const back=[],S=new Int32Array(l),K=new Int32Array(m);K.fill(-1);
  for(let j=0;j<A.length;j++)if(J.has(A[j]))for(let h=0;h<2;h++){const z=J.get(A[j])+h;S[z]=2*j+h;K[2*j+h]=z;}
  for(let i=0;i<d;i++){
   if(J.has(pd[i]))for(let h=0;h<2;h++){const z=J.get(pd[i])+h;S[z]=k+2*i+h;K[k+2*i+h]=z;}
   else {const j=D.get(rev(pd[i]));if(j===undefined)throw Error("edge");back.push([j,k+2*i]);}
  }
  const T=new Int32Array(m),Q=new Int32Array(m);for(let i=0;i<d;i++){const p=k+2*i+1,q=k+2*((i+1)%d);T[p]=q;T[q]=p;}
  const G0=new Map();let high=0;
  for(const [b,[count,w]] of F){
   for(let i=0;i<k;i++)T[i]=b.charCodeAt(i);
   for(let r=0;r<1<<back.length;r++){
    Q.fill(-1);
    for(let j=0;j<back.length;j++){
     const [a,b]=back[j],z=(r>>j)&1;Q[a]=b+z;Q[a+1]=b+(z^1);Q[b]=a+z;Q[b+1]=a+(z^1);
    }
    let visited=0,faces=count;const next=[];
    for(let i=0;i<l;i++)if(!((visited>>>S[i])&1)){
      let v=S[i],last=-1;
      while(v>=0){if((visited>>>v)&1)throw Error("path reentry");visited|=1<<v;const w=T[v]!==last?T[v]:Q[v];last=v;v=w;}
      let j=K[last];if(j<0||j===i)throw Error("terminal");next[i]=j;next[j]=i;
    }
    for(let i=0;i<m;i++)if(!((visited>>>i)&1)){
      let v=i,z=-1;faces++;
      do{if(v<0||((visited>>>v)&1))throw Error("cycle reentry");visited|=1<<v;const w=T[v]!==z?T[v]:Q[v];z=v;v=w;}while(v!==i);
    }
    const key=String.fromCharCode(...next),old=G0.get(key);
    if(!old||faces>old[0])G0.set(key,[faces,w+r]);if(faces>high)high=faces;
   }
  }
  rows.push([v,B.length,G0.size,high]);F=G0;
  if(F.size>cap)return {unknown:true,rows};
 }
 const [f,w]=F.get(""),e=N.reduce((a,b)=>a+b.length,0)/2;
 return {unknown:false,rows,faces:f,eulerGenus:2-n+e-f,w};
}
function ribbonDsu(G,seq,cap=600000){
 const N=G.N,n=N.length,edges=[];
 for(let u=0;u<n;u++)for(const v of N[u])if(u<v)edges.push([u,v]);
 const id=new Map();edges.forEach(([u,v],i)=>{id.set(u*n+v,i);id.set(v*n+u,i);});
 const seen=new Uint8Array(n),B=()=>edges.reduce((L,[u,v],e)=>(seen[u]!==seen[v]&&L.push(e),L),[]);
 let dist=new Map([["",0]]),rows=[];
 for(const u of seq){
   const I=B();seen[u]=1;const J=B(),ports=N[u].map(v=>id.get(u*n+v)),k=I.length*2,d=ports.length,D=k+2*d;
   const sides=new Int32Array(J.length*2),back=[];
   for(let j=0;j<J.length;j++){const a=I.indexOf(J[j]),b=ports.indexOf(J[j]);if((a<0)===(b<0))throw Error("boundary");const c=a>=0?2*a:k+2*b;sides[2*j]=c;sides[2*j+1]=c+1;}
   for(let a=0;a<d;a++){let b=I.indexOf(ports[a]);if(b>=0)back.push([2*b,k+2*a]);}
   let dst=new Map(),fq=(1<<back.length),parent=new Int32Array(D),R=new Int32Array(D),P=new Int32Array(sides.length);
   function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}
   function join(a,b){let x=find(a),y=find(b);parent[x]=y;}
   for(const [word,best] of dist)for(let c=0;c<fq;c++){
      for(let q=0;q<D;q++)parent[q]=q;
      for(let x=0;x<k;x++){let y=word.charCodeAt(x);if(x<y)join(x,y);}
      for(let x=0;x<d;x++)join(k+2*x+1,k+2*((x+1)%d));
      for(let i=0;i<back.length;i++){const[a,b]=back[i],s=(c>>i)&1;join(a,b+s);join(a+1,b+(1-s));}
      R.fill(-1);
      for(let i=0;i<sides.length;i++){
       const t=find(sides[i]);
       if(R[t]<0)R[t]=i;else{P[R[t]]=i;P[i]=R[t];}
      }
      let q=best;
      for(let t=0;t<D;t++)if(parent[t]===t&&R[t]<0)q++;
      const w=String.fromCharCode(...P);
      if(q>(dst.get(w)??-1))dst.set(w,q);
   }
   rows.push([u,J.length,dst.size]);dist=dst;
   if(dst.size>cap)return {unknown:true,rows};
 }
 return {unknown:false,rows,faces:dist.get("")};
}
function literalRibbon(G,order,w){
 const N=G.N,n=N.length,S=new Set(),bits=new Map(),code=(a,b)=>a*n+b;
 for(let j=0;j<order.length;j++){
  const v=order[j];let i=0;
  for(const u of N[v])if(S.has(u)){
    const z=(Number(w[j])>>i)&1;i++;bits.set(code(v,u),z);bits.set(code(u,v),z);
  }
  S.add(v);
 }
 let T=new Map(),Q=new Map();
 for(let v=0;v<n;v++)for(let i=0;i<N[v].length;i++){
  let a=N[v][i],b=N[v][(i+1)%N[v].length],x=2*code(v,a)+1,y=2*code(v,b);T.set(x,y);T.set(y,x);
  for(let s=0;s<2;s++)Q.set(2*code(v,a)+s,2*code(a,v)+(s^bits.get(code(v,a))));
 }
 const seen=new Set(),lengths=[];
 for(let p of T.keys())if(!seen.has(p)){let x=p,z=-1,e=0;while(!seen.has(x)){seen.add(x);const y=T.get(x)!==z?T.get(x):Q.get(x);if(y===Q.get(x))e++;z=x;x=y;}lengths.push(e);}
 // Orientability requires choices of disk signs such that adjusted band choices all switch labels.
 let s=new Int8Array(n);s.fill(-1);let odd=false;
 for(let i=0;i<n;i++)if(s[i]<0){const todo=[i];s[i]=0;
  for(let j=0;j<todo.length;j++){const v=todo[j];for(const u of N[v]){
     const t=s[v]^bits.get(code(u,v))^1;
     if(s[u]<0){s[u]=t;todo.push(u);}else if(s[u]!==t)odd=true;
  }}
 }
 return {lengths:lengths.sort((a,b)=>a-b),faces:lengths.length,orientable:!odd};
}
module.exports={exactRibbon,ribbonDsu,literalRibbon};
