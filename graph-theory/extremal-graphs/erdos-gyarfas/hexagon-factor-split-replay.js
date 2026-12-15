"use strict";
const abstract=(()=>{
function search(n,maxFail=10000){
 const mate=Array(n).fill(-1),report={n,matchings:0,direct:0,turn:0,fail:0,certs:{},maxNodes:0,examples:[]};
 const POW=[4,8,16,32,64,128,256];
 const sufficient=(s,m)=>s>m&&POW.find(p=>p>=3*s+m&&p<=5*s-m&&(p-3*s-m)%2===0);
 function valid(x,used,s,m){
  if(!sufficient(s,m))return false;
  let msk=0;
  for(let i=0;i<x.length;i++){
    const u=x[i],v=x[(i+1)%x.length];if(mate[u]===v)msk|=(1<<u)|(1<<v);
  }
  for(const u of x)if(mate[u]>=0&&(used>>mate[u]&1)&&!(msk>>u&1))return false;
  return true;
 }
 function solve(){
  report.matchings++;
  if(!mate.some(x=>x>=0)){report.direct++;return;}
  for(let st=0;st<n;st++)if(mate[st]>=0){
   let used=1<<st,x=[st];
   for(let j=1;j<n;j++){
    const v=(st+j)%n;used|=1<<v;x.push(v);
    if(v===mate[st]){
      if(valid(x,used,j,1)){report.direct++;let a=sufficient(j,1);report.certs[a]=(report.certs[a]??0)+1;return;}
      break;
    }
   }
  }
  let nodes=0;
  const walk=[];
  function dfs(st,v,used,s,m,mm){
   nodes++;
   for(const u of [(v+1)%n,(v+n-1)%n,mate[v]]){
     if(u<0)continue;
     const c=+(mate[v]===u), ns=s+1-c,nm=m+c;
     if(u===st){
       if(walk.length>=3&&valid(walk,used,ns,nm))return [ns,nm,walk.slice()];
       continue;
     }
     if(u<=st||(used>>u&1))continue;
     if(mate[u]>=0&&(used>>mate[u]&1)&&mate[u]!==v&&mate[u]!==st)continue;
     // A previously visited nonconsecutive mate other than start cannot
     // become consecutive once u is appended. At start allow closing later.
     walk.push(u);
     const z=dfs(st,u,used|(1<<u),ns,nm,mm);
     walk.pop();
     if(z)return z;
   }
  }
  for(let st=0;st<n;st++){
   walk.push(st);
   const v=dfs(st,st,1<<st,0,0,0);
   walk.pop();
   if(v){report.turn++;let a=sufficient(v[0],v[1]);report.certs[a]=(report.certs[a]??0)+1;report.maxNodes=Math.max(report.maxNodes,nodes);return;}
  }
  report.maxNodes=Math.max(report.maxNodes,nodes);report.fail++;
  if(report.examples.length<maxFail)report.examples.push(mate.slice());
 }
 function matching(e){
  if(e===n){solve();return;}
  matching(e+2);
  for(let o=1;o<n;o+=2)if(mate[o]<0&&o!==(e+1)%n&&o!==(e+n-1)%n){
    mate[o]=e;mate[e]=o;matching(e+2);mate[o]=mate[e]=-1;
  }
 }
 matching(0);
 return report;
}

return search;
})();
const ports=(()=>{
const POW=[4,8,16,32,64,128];
const perms=[[1,3],[1,5],[3,1],[3,5],[5,1],[5,3]];
function getCycles(M){
 const n=M.length,cyc=[],ord=Array(n).fill(-1),pairs=M.map((j,i)=>j>i?i:-1).filter(x=>x>=0);
 pairs.forEach((v,i)=>{ord[v]=ord[M[v]]=i;});
 const P=[];
 for(let st=0;st<n;st++){
  P.push(st);
  function bt(v,seen){
   for(const u of [(v+1)%n,(v+n-1)%n,M[v]]){
     if(u<0)continue;
     if(u===st){
      if(P.length<3||P[1]>P.at(-1))continue;
      const used=P.reduce((m,x)=>m|1<<x,0),cn=[];let ch=0;
      for(let j=0;j<P.length;j++){
        const a=P[j],b=P[(j+1)%P.length];
        if(M[a]!==b)continue;
        ch|=1<<a|1<<b;
        const v=P[(j+P.length-1)%P.length],w=P[(j+2)%P.length];
        let l=+(v===(a+1)%n),r=+(w===(b+1)%n);
        if(a>b)[l,r]=[r,l];
        cn.push([ord[a],l,r]);
      }
      if(P.some(a=>M[a]>=0&&(used>>M[a]&1)&&!(ch>>a&1)))continue;
      let s=P.length-cn.length,m=cn.length;
      const mask=Array.from({length:m+1},(_,t)=>{
       const lo=3*s+m-2*t,hi=5*s-m+2*t,step=s===m?4:2;
       return POW.filter(z=>z>=lo&&z<=hi&&(z-lo)%step===0);
      });
      if(mask.some(x=>x.length))cyc.push({P:P.slice(),cn,mask,s,m});
     }else if(u>st&&!(seen>>u&1)){
       if(M[u]>=0&&(seen>>M[u]&1)&&M[u]!==v&&M[u]!==st)continue;
       P.push(u);bt(u,seen|1<<u);P.pop();
     }
   }
  }
  bt(st,1<<st);P.pop();
 }
 return {cyc:cyc.sort((a,b)=>a.cn.length-b.cn.length),pairs};
}
function run(incoming){
  let out=[],fail=[],w={};
  for(const M of incoming){
   const {cyc,pairs}=getCycles(M),n=pairs.length,cnt=Array(6**n).fill(0);
   let failed=0,suc=0;
   for(let id=0;id<cnt.length;id++){
     const L=[];for(let r=id,i=0;i<n;i++,r=Math.floor(r/6))L.push(r%6);
     for(const c of cyc){
      let t=0;
      for(const [j,l,r] of c.cn)t+=+((perms[L[j]][r]+6-2*l)%6!==3);
      if(c.mask[t].length){let a=c.mask[t][0];w[a]=(w[a]??0)+1;cnt[id]=a;break;}
     }
     if(!cnt[id]){failed++;fail.push([M,L]);}else suc++;
   }
   out.push({n,cyc:cyc.length,suc,failed,distance:M.filter((j,i)=>j>i).map((_,i)=>Math.min(M[pairs[i]]-pairs[i],M.length-M[pairs[i]]+pairs[i]))});
  }
  return {out,fail,w};
}

return run;
})();
const literal=(()=>{const perms=[[1,3],[1,5],[3,1],[3,5],[5,1],[5,3]];
function layout(ident,opts) {
  const part=Array(ident.length).fill(-1),P=Array(ident.length),t=[];
  for(let i=0;i<ident.length;i++)if(part[i]===-1){
    const j=ident[i],g=t.length;t.push(j<0?[i]:[i,j]);part[i]=g;
    P[i]=[i&1,2+(i&1)];
    if(j>=0){
      part[j]=g;
      const p=perms[opts.shift()];P[j]=p.map(x=>(x+(i&1))%6);
    }
  }
  return {part,P,t};
}
function edges(Build){
 const {part,P,t}=Build,G=Array.from({length:6*t.length},()=>[]);
 const add=(a,b,w,seg)=>{G[a].push([b,w,seg]);G[b].push([a,w,seg.slice().reverse()]);};
 for(let i=0;i<P.length;i++){
  const j=(i+1)%P.length,a=part[i]*6+P[i][1],b=part[j]*6+P[j][0];
  add(a,b,1,[a,b]);
 }
 for(let f=0;f<t.length;f++){
  const z=t[f].flatMap(i=>P[i]).sort((a,b)=>a-b);
  for(let j=0;j<z.length;j++){
    const a=z[j],b=z[(j+1)%z.length],w=(b-a+6)%6,seg=[];
    for(let d=0;d<=w;d++)seg.push(6*f+(a+d)%6);
    add(6*f+a,6*f+b,w,seg);
  }
 }
 return G;
}
const isPower=x=>[4,8,16,32,64].includes(x);
function seek(G,targets){
  const max=Math.max(...targets),seen=new Uint8Array(G.length),out=[];
  for(let st=0;st<G.length;st++)if(G[st].length){
    seen[st]=1;
    function rec(v,w,walk,steps){
      for(const [u,z,path] of G[v]){
        if(u===st){if(targets.includes(w+z)&&steps>=2)return walk.concat(path.slice(1));}
        else if(u>st&&!seen[u]&&w+z<max){
           seen[u]=1;const a=rec(u,w+z,walk.concat(path.slice(1)),steps+1);seen[u]=0;if(a)return a;
        }
      }
    }
    const a=rec(st,0,[st],0);seen[st]=0;if(a)return a;
  }
}
function literal(build,walk){
 const n=build.t.length*6, D=Array.from({length:n},()=>new Set());
 const link=(u,v)=>{D[u].add(v);D[v].add(u);};
 for(let f=0;f<build.t.length;f++)for(let i=0;i<6;i++)link(f*6+i,f*6+(i+1)%6);
 for(let i=0;i<build.P.length;i++){const j=(i+1)%build.P.length;link(build.part[i]*6+build.P[i][1],build.part[j]*6+build.P[j][0]);}
 if(walk[0]!==walk.at(-1)||!isPower(walk.length-1)||new Set(walk.slice(0,-1)).size!==walk.length-1)throw Error('not simple');
 if(walk.slice(1).some((u,i)=>!D[u].has(walk[i])))throw Error('not adjacent');
}


return {layout,edges,seek,literal};
})();
const eight=(()=>{
const pair=Array(8).fill(-1),pairs=[];
function matching(i){
 while(i<8&&pair[i]>=0)i++;
 if(i===8){pairs.push(pair.slice());return;}
 matching(i+1);
 for(let j=i+1;j<8;j++)if(pair[j]<0&&([3,5].includes(j-i))){
    pair[i]=j;pair[j]=i;matching(i+1);pair[i]=pair[j]=-1;
 }
}
matching(0);
const perms=[[1,3],[1,5],[3,1],[3,5],[5,1],[5,3]];
function layout(ident,opts) {
  const part=Array(8).fill(-1),P=Array(8),t=[];
  for(let i=0;i<8;i++)if(part[i]===-1){
    const j=ident[i],g=t.length;t.push(j<0?[i]:[i,j]);part[i]=g;
    P[i]=[i&1,2+(i&1)];
    if(j>=0){
      part[j]=g;
      const p=perms[opts.shift()];P[j]=p.map(x=>(x+(i&1))%6);
    }
  }
  return {part,P,t};
}
function edges(Build){
 const {part,P,t}=Build,G=Array.from({length:6*t.length},()=>[]);
 const add=(a,b,w,seg)=>{G[a].push([b,w,seg]);G[b].push([a,w,seg.slice().reverse()]);};
 for(let i=0;i<8;i++){
  const j=(i+1)%8,a=part[i]*6+P[i][1],b=part[j]*6+P[j][0];
  add(a,b,1,[a,b]);
 }
 for(let f=0;f<t.length;f++){
  const z=t[f].flatMap(i=>P[i]).sort((a,b)=>a-b);
  for(let j=0;j<z.length;j++){
    const a=z[j],b=z[(j+1)%z.length],w=(b-a+6)%6,seg=[];
    for(let d=0;d<=w;d++)seg.push(6*f+(a+d)%6);
    add(6*f+a,6*f+b,w,seg);
  }
 }
 return G;
}
const isPower=x=>[4,8,16,32,64].includes(x);
function seek(G,targets){
  const max=Math.max(...targets),seen=new Uint8Array(G.length),out=[];
  for(let st=0;st<G.length;st++)if(G[st].length){
    seen[st]=1;
    function rec(v,w,walk,steps){
      for(const [u,z,path] of G[v]){
        if(u===st){if(targets.includes(w+z)&&steps>=2)return walk.concat(path.slice(1));}
        else if(u>st&&!seen[u]&&w+z<max){
           seen[u]=1;const a=rec(u,w+z,walk.concat(path.slice(1)),steps+1);seen[u]=0;if(a)return a;
        }
      }
    }
    const a=rec(st,0,[st],0);seen[st]=0;if(a)return a;
  }
}
function literal(build,walk){
 const n=build.t.length*6, D=Array.from({length:n},()=>new Set());
 const link=(u,v)=>{D[u].add(v);D[v].add(u);};
 for(let f=0;f<build.t.length;f++)for(let i=0;i<6;i++)link(f*6+i,f*6+(i+1)%6);
 for(let i=0;i<8;i++){const j=(i+1)%8;link(build.part[i]*6+build.P[i][1],build.part[j]*6+build.P[j][0]);}
 if(walk[0]!==walk.at(-1)||!isPower(walk.length-1)||new Set(walk.slice(0,-1)).size!==walk.length-1)throw Error('not simple');
 if(walk.slice(1).some((u,i)=>!D[u].has(walk[i])))throw Error('not adjacent');
}
let count=0,yielded={},failed=[],profiles={};
for(const m of pairs){
 const a=m.filter((j,i)=>j>i).length;
 for(let k=0;k<6**a;k++){
  const O=[];for(let j=0,t=k;j<a;j++,t=Math.floor(t/6))O.push(t%6);
  const B=layout(m,O.slice()),G=edges(B);
  let ans=seek(G,[4,8,16,32]);count++;
  profiles[a]??={by:{},failure:0,count:0};profiles[a].count++;
  if(ans){literal(B,ans);yielded[ans.length-1]=(yielded[ans.length-1]??0)+1;profiles[a].by[ans.length-1]=(profiles[a].by[ans.length-1]??0)+1;}
  else{profiles[a].failure++;if(failed.length<28)failed.push({m,O,B});}
 }
}
return {np:pairs.length,count,yielded,failed,profiles};

})();
function dp(n){
  let s=new Map([[0,1]]);
  for(let i=0;i<n;i+=2){
    let t=new Map(s);
    for(const [mask,m] of s)for(let j=1;j<n;j+=2){
      if(j===(i+1)%n||j===(i+n-1)%n||(mask>>(j>>1)&1))continue;
      const u=mask|(1<<(j>>1));t.set(u,(t.get(u)??0)+m);
    }
    s=t;
  }
  return [...s.values()].reduce((a,b)=>a+b,0);
}
function images(M){const n=M.length,ret=[];
  for(const s of [1,-1])for(let q=0;q<n;q++){
    const map=i=>(q+s*i+n)%n,A=Array(n).fill(-1);
    for(let i=0;i<n;i++)if(M[i]>=0)A[map(i)]=map(M[i]);
    ret.push(A.join(","));
  }
  return ret;
}
const A=abstract(16);
if(dp(16)!==A.matchings||A.matchings!==306111||A.fail!==468)throw Error('16-cycle pairing census');
const failed=new Set(A.examples.map(x=>x.join(",")));
const narrowed=[...new Set(A.examples.map(x=>images(x).sort()[0]))].map(x=>x.split(",").map(Number));
const back=new Set(narrowed.flatMap(images));
if(narrowed.length!==22||failed.size!==back.size||[...back].some(x=>!failed.has(x)))throw Error('dihedral expansion');
const sign=ports(narrowed);
if(sign.fail.length!==342)throw Error('exact port narrowing');
let sizes={},witnesses=[];
for(const [m,o] of sign.fail){
  const B=literal.layout(m,o.slice());
  const w=literal.seek(literal.edges(B),[4,8,16,32,64].filter(q=>q<=6*B.t.length));
  if(!w)throw Error('unresolved layout');
  literal.literal(B,w);
  const k=w.length-1;sizes[k]=(sizes[k]??0)+1;
  witnesses.push([m,o,w]);
}
if(dp(8)!==47||eight.np!==47||eight.count!==6817||eight.failed.length)throw Error('8-cycle layout census');
const result={eight:{...eight,failed:undefined},sixteen:{...A,examples:undefined},orbits:narrowed.length,ports:sign.w,literalSixteen:sizes};
console.log(JSON.stringify(result,null,2));
