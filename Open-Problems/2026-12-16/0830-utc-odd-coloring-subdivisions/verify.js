function prepare(n,E,c){const A=Array.from({length:n},()=>[]);for(let i=0;i<E.length;i++){let [u,v]=E[i];A[u].push([v,i]);A[v].push([u,i]);if(c[u]===c[v])throw Error("improper base");}return A;}
const pcf=a=>{let m=[0,0,0,0];for(let x of a)m[x]++;return a.length===0||m.includes(1);};
function verify(n,E,c,x){
 const H=Array.from({length:n+E.length},()=>[]),C=c.concat(x);
 for(let i=0;i<E.length;i++)for(let u of E[i]){H[u].push(n+i);H[n+i].push(u);}
 return H.every((a,i)=>a.every(j=>C[j]!==C[i])&&pcf(a.map(j=>C[j])));
}
function cert(n,E,c){let A=prepare(n,E,c),hi=A.map(a=>a.length>=5),done=Array(n).fill(false),x=Array(E.length).fill(-1);
 const avail=([a,b])=>[0,1,2,3].filter(k=>k!==c[a]&&k!==c[b]),L=E.map(avail);
 function legal(v){return pcf(A[v].map(q=>x[q[1]]));}
 let left=hi.map((x,i)=>x?i:-1).filter(i=>i>=0),back=[];
 while(left.length){const D=new Set(left);const i=left.findIndex(v=>{const b=A[v].filter(([u])=>D.has(u)).length,l=A[v].filter(([u])=>!hi[u]);return l.length&&(b<=1||b===2&&new Set(l.map(([u])=>c[u])).size>=2);});if(i<0)return null;back.push(...left.splice(i,1));}
 for(let v of back.reverse()){
 const used=A[v].filter(([u,e])=>x[e]>=0).map(([u,e])=>x[e]),l=A[v].filter(([u,e])=>!hi[u]);
 if(used.length>2||!l.length||(used.length===2&&new Set(l.map(([u])=>c[u])).size<2))throw Error("ordering");
 const uv=l.find(([u,e])=>L[e].some(k=>!used.includes(k)));if(!uv)throw Error("reservation");const [u,e]=uv,k=L[e].find(k=>!used.includes(k));x[e]=k;
 for(let [w,f] of A[v])if(x[f]<0)x[f]=L[f].find(j=>j!==k);
 if(!legal(v))throw Error("locked high");done[v]=true;
 }
 function span(roots,ban=-1){let Q=[...roots],par=Array(n).fill(null),seen=new Set(roots);for(let i=0;i<Q.length;i++)for(let [u,e] of A[Q[i]])if(u!==ban&&!hi[u]&&!seen.has(u)){seen.add(u);par[u]=[Q[i],e];Q.push(u);}return {Q,par};}
 function findCycle(Q){for(let v of Q){let N=A[v].filter(([u])=>!hi[u]);for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++)if(c[N[i][0]]!==c[N[j][0]]){let [a,e]=N[i],[b,f]=N[j],{par}=span([a],v);if(!par[b])continue;let V=[b],F=[];while(V.at(-1)!==a){let [u,g]=par[V.at(-1)];V.push(u);F.push(g);}return {V:V.concat(v),F:F.concat(e,f)};}}return null;}
 let visited=new Set();for(let start=0;start<n;start++)if(!hi[start]&&!visited.has(start)){
 let {Q}=span([start]);Q.forEach(u=>visited.add(u));let leaf=Q.find(u=>A[u].length<=1),cyc=leaf===undefined?findCycle(Q):null;if(cyc===null&&leaf===undefined)return null;
 let roots=cyc?.V??[leaf],{Q:order,par}=span(roots);
 let locked=new Set(order.filter(v=>par[v]).map(v=>par[v][1]).concat(cyc?.F??[]));
 for(let v of order)for(let [w,e] of A[v])if(x[e]<0&&!locked.has(e))x[e]=L[e][0];
 for(let i=order.length-1;i>=roots.length;i--){let v=order[i],e=par[v][1];let found=false;for(let k of L[e]){x[e]=k;if(legal(v)){found=true;break;}}if(!found)throw Error("low single move");}
 if(cyc){let {V,F}=cyc,sol=null;
 for(let first of L[F[0]]){let cur=new Map([[first,[first]]]);for(let j=1;j<F.length;j++){
  const m=new Map();for(let [a,seq] of cur)for(let b of L[F[j]]){x[F[j-1]]=a;x[F[j]]=b;if(legal(V[j]))m.set(b,seq.concat(b));}cur=m;
 }for(let [a,seq] of cur){x[F.at(-1)]=a;x[F[0]]=first;if(legal(V[0])){sol=seq;break;}}if(sol)break;}
 if(!sol)throw Error("cycle extension");F.forEach((f,i)=>x[f]=sol[i]);}
 }
 if(!verify(n,E,c,x))throw Error("independent witness");
 return x;
}
function brute(n,E,c){let A=prepare(n,E,c),x=Array(E.length).fill(-1),L=E.map(([u,v])=>[0,1,2,3].filter(k=>k!==c[u]&&k!==c[v]));
 function rec(i){if(i===E.length)return verify(n,E,c,x);for(let k of L[i]){x[i]=k;if(E[i].every(v=>A[v].some(([u,j])=>j>i)||pcf(A[v].map(([u,j])=>x[j])))&&rec(i+1))return true;}return false;}return rec(0);
}
let C={baseGraphs:0,colorPlans:0,witnesses:0,uncovered:0,bruteNone:0,singleMove:0,cycleRelations:0,generated:0,c4Controls:0};
for(let n=1;n<=5;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 for(let mask=0;mask<1<<pairs.length;mask++){const E=pairs.filter((e,i)=>(mask>>i)&1);C.baseGraphs++;
 for(let seq=0;seq<4**(n-1);seq++){const c=Array.from({length:n},(_,i)=>i?seq>>(2*(i-1))&3:0);if(E.some(([a,b])=>c[a]===c[b]))continue;C.colorPlans++;
 let w=cert(n,E,c),b=brute(n,E,c);if(w&&!b)throw Error('brute conflict');if(w)C.witnesses++;else C.uncovered++;if(!b)C.bruteNone++;
 }}
}
for(let n=0;n<6;n++)for(let i=0;i<3**n;i++){
 const a=Array.from({length:n},(_,j)=>Math.floor(i/3**j)%3);
 let fails=[0,1,2].filter(x=>!pcf(a.concat(x))).length;C.singleMove++;if(n<=3&&fails>1)throw Error("single-edge bound");
}
const rel=[6,9,7,11,13,14,15];function compose(a,b){let r=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)if((a>>(2*i+k)&1)&&(b>>(2*k+j)&1))r|=1<<(2*i+j);return r;}
for(let k=3;k<=6;k++)for(let j=0;j<7**k;j++){
 let a=Array.from({length:k},(_,i)=>rel[Math.floor(j/7**i)%7]);if(!a.some(x=>x!==6&&x!==9))continue;C.cycleRelations++;if(!(a.reduce(compose,9)&9))throw Error("relational closure");
}
for(let mode=0;mode<4;mode++)for(let seed=0;seed<64;seed++){
 let c=[],E=[],H=3+seed%9;const add=x=>(c.push(x),c.length-1);
 for(let i=0;i<H;i++)add(i%3);
 for(let i=1;i<H;i++)if(mode===0)E.push([i,i-1]);else if(mode===1){let j=Math.floor((i-1)/2);if(c[j]===c[i]){c[i]=(c[i]+1)%3;}E.push([i,j]);}else if(mode>=2){for(let j of mode===2?[i-1]:[i-2,i-1])if(j>=0)E.push([i,j]);}
 if(mode===2&&c[0]!==c[H-1])E.push([0,H-1]);
 let block=[0,1,2,3].map(add);for(let i=0;i<4;i++)for(let j=0;j<i;j++)E.push([block[i],block[j]]);E.push([0,block[1]]);
 for(let i=0;i<H;i++)for(let l=0;l<3+(seed+i)%5;l++){
   let x=(c[i]+1+l%3)%4,y=(x+1)%4,z=(x+2)%4,[a,b,d]=[x,y,z].map(add);E.push([i,a],[a,b],[b,d],[d,a]);
 }
 const w=cert(c.length,E,c);if(!w||!verify(c.length,E,c,w))throw Error("generated");C.generated++;C.c4Controls++;
}
for(let n of [4,6,8]){let E=Array.from({length:n},(_,i)=>[i,(i+1)%n]),c=Array.from({length:n},(_,i)=>i%2);if(!brute(n,E,c))throw Error("even n alternating");}
let base=[];for(let i=0;i<5;i++)for(let j=0;j<i;j++)base.push([i,j]);const E=base.flatMap(([i,j],k)=>[[i,5+k],[j,5+k]]),c=Array.from({length:15},(_,i)=>+(i>=5));if(brute(15,E,c))throw Error("odd Eulerian two-color obstruction");
const l=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)l.push([i,j]);let table=0;
for(let center=0;center<4;center++){const labels=[0,1,2,3].filter(i=>i!==center),lists=l.filter(x=>!x.includes(center));for(let A of lists)for(let B of lists)for(let n=0;n<=2;n++)for(let q=0;q<3**n;q++){let exterior=Array.from({length:n},(_,i)=>labels[Math.floor(q/3**i)%3]);let rows=A.map(a=>B.map(b=>pcf(exterior.concat(a,b))));if(rows.some(r=>!r.some(Boolean))||[0,1].some(j=>!rows.some(r=>r[j]))||(String(A)!==String(B)&&rows.flat().filter(Boolean).length<3))throw Error("local tables");table++;}}C.literalLocalTables=table;
console.log(JSON.stringify(C));