const supportOrbits=Function("\nconst pop=x=>x.toString(2).replaceAll(\"0\",\"\").length,A=[1,2,4,8,16];\nconst E=Array.from({length:32},(_,i)=>i).filter(i=>pop(i)>=2);\nfunction perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}\nconst P=perms(A),Mp=P.map(p=>Array.from({length:32},(_,i)=>A.reduce((s,v,k)=>s+((i&v)?p[k]:0),0)));\nfunction indep(T){let M=A.map(a=>T.map(t=>+(!!(t&a)))),k=0;\n for(let i=0;i<T.length;i++){let j=M.findIndex((r,z)=>z>=k&&r[i]!==0);if(j<0)continue;[M[k],M[j]]=[M[j],M[k]];for(let z=k+1;z<5;z++){let h=M[z][i],d=M[k][i];M[z]=M[z].map((v,b)=>v*d-M[k][b]*h);}k++;}\n return k===T.length;}\nconst out=[];\nfunction go(T,i){\n if(T.length>=3&&T.reduce((a,b)=>a|b,0)===31&&indep(T)){\n  let key=T.join(',');if(Mp.every(p=>p&&T.map(i=>p[i]).sort((a,b)=>a-b).join(',')>=key)){\n   let free=0,unforced=0;for(let i=0;i<32;i++){if(pop(i)>1&&!T.some(e=>(e&i)===i))free++;if(T.some(e=>!(e&i)))unforced++;}\n   out.push({T,free,unforced,score:free+unforced-1});}\n }\n if(T.length===5||!indep(T))return;\n for(let j=i;j<E.length;j++)if(T.every(t=>((t&E[j])!==t&&(t&E[j])!==E[j])))go([...T,E[j]],j+1);\n}go([],0);return out.sort((a,b)=>a.score-b.score);");
function paired(E,cb){
 const all=Array.from({length:32},(_,i)=>i),F=new Int8Array(32).fill(-1),v1=new Int8Array(32),coef=new Int32Array(32);
 for(let i of [0,1,2,4,8,16])F[i]=0;
 for(let e of E){F[e]=1;for(let s=(e-1)&e;s;s=(s-1)&e)F[s]=0;}
 const H=all.map(s=>E.every(e=>e&s)), subsets=all.map(j=>all.filter(s=>s!==j&&(s&j)===s));
 const out=[];let total=0;
 function step(j,s0,s1){
   if(j===32){total++;if(cb)cb(s0>>>0,s1>>>0);else out.push([s0>>>0,s1>>>0]);return;}
   let h=0;for(let s of subsets[j])h+=coef[s];
   const i0=F[j]>=0?F[j]:0,i1=F[j]>=0?F[j]:1;
   if(H[j]){
    for(let b=i0;b<=i1;b++){const f=b+h;if(f!==0&&f!==1)continue;coef[j]=0;step(j+1,s0|(b<<j),s1|(f<<j));}
   }else for(let b=i0;b<=i1;b++)for(let f=0;f<=1;f++){coef[j]=f-b-h;step(j+1,s0|(b<<j),s1|(f<<j));}
 }
 coef[0]=1;step(1,0,1);return {count:total,output:out};
}
const mask=[1,2,4,8,16,32];
const pairs=[];for(let x=0;x<64;x++)for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let y=x^mask[i]^mask[j];if(x<y)pairs.push([x,y,i,j]);}
function audit(E,L,divided=false) {
 function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
let k=E.length+1, regions=divided?perms(Array.from({length:k},(_,i)=>i)):[null];
 const out=[];
 for(const T of L){
  const F=x=>(T[x&1]>>>(x>>1))&1, S=Array.from({length:64},(_,i)=>mask.reduce((s,d)=>s+(F(i)!==F(i^d)?d:0),0));
  const cols=[1,...E.map(e=>e<<1)];let winners=[];
  for(const order of regions){
    const tr=v=>!order?v:order.map((_,j)=>order.slice(j).reduce((s,k)=>s+v[k],0));
    const w=mask.map(v=>tr(cols.map(a=>+(!!(a&v)))));
    const d=S.map(v=>tr(cols.map(a=>1-((a&v).toString(2).replaceAll('0','').length))));
    if(d.some(b=>b.every(x=>x<=0))){winners.push(1);continue;}
    let won=false;
    for(const [x,y,i,j] of pairs){
      const h=Number((S[x]&mask[i])!==0&&(S[y]&mask[j])!==0)+Number((S[x]&mask[j])!==0&&(S[y]&mask[i])!==0);if(!h)continue;
      let okay=true;
      for(let a=0;a<k&&okay;a++)for(let b=a;b<k&&okay;b++){
        let z=d[x][a]*d[y][b]-h*h*w[i][a]*w[j][b];
        if(a!==b)z+=d[x][b]*d[y][a]-h*h*w[i][b]*w[j][a];
        if(z>0)okay=false;
      }
      if(okay){won=true;break;}
    }
    winners.push(won?2:0);
  }
  out.push(winners);
 }
 return out;
}

const W=[1,2,4,8,16,32];
function fast(E,t){
 const cols=[1,...E.map(e=>e<<1)];
 const F=x=>(t[x&1]>>>(x>>1))&1;
 S:for(let x=0;x<64;x++){const f=F(x);if(f===F(x^1))continue;let s=1;for(let i=1;i<6;i++)if(f!==F(x^W[i]))s|=W[i];
  for(let i=1;i<cols.length;i++)if(!(s&cols[i]))continue S;
  return true;
 }return false;
}
function go(T){
 let rem=[];const R=paired(T,(f0,f1)=>{let t=[f0,f1];if(!fast(T,t))rem.push(t);});
 const h=[0,R.count-rem.length,0],bad=[];for(let i=0;i<rem.length;i+=1000){
 const u=rem.slice(i,i+1000),v=audit(T,u);v.forEach(([j],k)=>{h[j]++;if(!j)bad.push(u[k]);});
 }
 let unresolved=bad.length, cones=null;
 if(bad.length>0&&bad.length<200){let z=audit(T,bad,true);unresolved=z.filter(row=>row.includes(0)).length;cones=z[0].length;}
 return {T,count:R.count,h,unresolved,cones,bad};
}

const E0=[10,13,18,25,28],check0=go(E0);
if(check0.count!==380364 || check0.h.join()!=="1930,367168,11266")throw Error("global replay mismatch");
let missed0=0;
for(let i=0;i<check0.bad.length;i+=40)for(const row of audit(E0,check0.bad.slice(i,i+40),true)){
 if(row.length!==720)throw Error("not all orders covered");missed0+=row.filter(x=>!x).length;
}
if(missed0)throw Error("open order cone");
console.log({E0,total:check0.count,h:check0.h,orders:check0.bad.length*720,missed0});


function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
function degFind(E,list){
 const k=E.length+1,W=[1,2,4,8,16,32],cols=[1,...E.map(e=>2*e)], P=perms(Array.from({length:k},(_,i)=>i));
 const pop=x=>x.toString(2).replaceAll("0","").length;
 const dif=Array.from({length:64},(_,i)=>cols.map(c=>pop(c&i)-1));
 const ok=P.map(p=>dif.map(q=>{let s=0;for(let i=k-1;i>=0;i--){s+=q[p[i]];if(s<0)return false;}return true;}));
 return list.map(([T,rs])=>{
  const c=Array.from({length:64},(_,x)=>(T[x&1]>>>(x>>1))&1);
  for(const w of W)for(let x=0;x<64;x++)if(x&w)c[x]-=c[x^w];
  return [T,rs.filter(i=>!ok[i].some((b,j)=>b&&c[j]))];
 }).filter(x=>x[1].length);
}

function tripleSearch(T,orders,E){
 const F=x=>(T[x&1]>>>(x>>1))&1, W=[1,2,4,8,16,32];
 const S=Array.from({length:64},(_,i)=>W.reduce((s,d)=>s+(F(i)!==F(i^d)?d:0),0));
 const idx=Array.from({length:6},(_,i)=>i), pts=Array.from({length:64},(_,i)=>i);
 const k=E.length+1,cols=[1,...E.map(e=>2*e)];
 const pop=x=>x.toString(2).replaceAll("0","").length;
 const N=pts.map(x=>pts.map(y=>{if(pop(x^y)!==2)return null;const [i,j]=idx.filter(k=>W[k]&(x^y));let h=+(!!(S[x]&W[i])&&!!(S[y]&W[j]))+ +(!!(S[x]&W[j])&&!!(S[y]&W[i]));return h?[i,j,h]:null;}));
 const tri=[];for(let x=0;x<64;x++)for(let y=x+1;y<64;y++)for(let z=y+1;z<64;z++){
  const a=N[x][y],b=N[x][z],c=N[y][z];if(+!!a+ +!!b+ +!!c>=2)tri.push([x,y,z,a,b,c]);
 }
 const allp=perms(Array.from({length:k},(_,i)=>i)), combos=[];
 for(let i=0;i<k;i++)for(let j=i;j<k;j++)for(let l=j;l<k;l++)if(i!==l)combos.push(perms([i,j,l]).filter((p,z,A)=>A.findIndex(x=>x.join(',')===p.join(','))===z));
 function triplProd(t,i,j,l){let s=0;for(let q=0;q<t.length;q++){let [m,a,b,c]=t[q];s+=m*a[i]*b[j]*c[l];}return s;}
 function pass(order){
  const tr=v=>order.map((_,j)=>order.slice(j).reduce((s,k)=>s+v[k],0));
  const w=W.map(v=>tr(cols.map(a=>+(!!(a&v)))));
  const d=S.map(v=>tr(cols.map(a=>1-pop(a&v))));
  for(const [x,y,z,a,b,c] of tri){let p=d[x],q=d[y],r=d[z];let terms=[[1,p,q,r]];
   if(a)terms.push([-a[2]*a[2],r,w[a[0]],w[a[1]]]);if(b)terms.push([-b[2]*b[2],q,w[b[0]],w[b[1]]]);if(c)terms.push([-c[2]*c[2],p,w[c[0]],w[c[1]]]);
   if(a&&b&&c){let L=[...new Set([a[0],a[1],b[0],b[1],c[0],c[1]])];if(L.length!==3)throw Error('triangle colors');terms.push([-2*a[2]*b[2]*c[2],w[L[0]],w[L[1]],w[L[2]]]);}
   let good=true;for(let i=0;i<k;i++)if(triplProd(terms,i,i,i)>0){good=false;break;}if(!good)continue;
   for(let p of combos){let c=0;for(let [i,j,l] of p)c+=triplProd(terms,i,j,l);if(c>0){good=false;break;}}
   if(good)return true;
  }return false;
 }
 return orders.filter(i=>!pass(allp[i]));
}


function permutation(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>permutation(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]));}
function replayFour(E,rows){
 const n=E.length+1,W=[1,2,4,8,16,32],pack=[1,...E.map(x=>2*x)],P=permutation(Array.from({length:n},(_,i)=>i));
 const idx=Array.from({length:n},(_,i)=>i),digits=idx.map(j=>5**j);const ind=permutation([0,1,2,3]);let total=0;
 for(const [f,o,V] of rows){
   const fbit=x=>(f[x&1]>>>(x>>>1))&1, order=P[o], target=idx.map(i=>BigInt(n-i));
   const weights=W.map(d=>idx.map(i=>BigInt(order.slice(i).filter(j=>pack[j]&d).length)));
   const ent=V.map(x=>V.map(y=>{
      const terms=[];
      if(x===y){
        for(let i=0;i<n;i++){let c=target[i];for(let j=0;j<W.length;j++)if(fbit(x)!==fbit(x^W[j]))c-=weights[j][i];if(c)terms.push([digits[i],c]);}
        return terms;
      }
      for(const d of W){const z=x^d,e=z^y;if(!W.includes(e)||fbit(x)===fbit(z)||fbit(z)===fbit(y))continue;
        let cur=[[0,-1n]];
        for(const [u,v,b] of [[x,z,d],[z,y,e]])if(u<v)cur=cur.flatMap(([p,h])=>idx.flatMap(i=>weights[W.indexOf(b)][i]?[[p+digits[i],h*weights[W.indexOf(b)][i]]]:[]));
        terms.push(...cur);
      }return terms;
   }));
   const coef=new Map();
   for(const p of ind){
     const inv=p.reduce((a,x,i)=>a+p.slice(0,i).filter(y=>y>x).length,0);
     let v=[[0,inv&1?-1n:1n]];
     for(let i=0;i<4;i++)v=v.flatMap(([k,c])=>ent[i][p[i]].map(([l,d])=>[k+l,c*d]));
     for(let [k,d] of v)coef.set(k,(coef.get(k)||0n)+d);
   }
   if([...coef.values()].some(x=>x>0n))throw Error('quartic has positive coefficient');
   for(let k of coef.keys()){let degree=0;while(k){degree+=k%5;k=Math.floor(k/5);}if(degree!==4)throw Error('wrong degree');}
   total++;
 }
 return total;
}
const ET=[10,12,19,25],Q=go(ET);
if(Q.count!==1333232||Q.h.join()!=="2170,1308404,22658")throw Error("global replay mismatch");
const WQ=[[[638065728,4158242787],95,[3,15,33,45]],[[235412544,3755589603],95,[3,15,33,45]],[[570954816,3889012683],93,[3,15,33,45]],[[839390272,4157448139],93,[3,15,33,45]],[[168301632,3486359499],93,[3,15,33,45]],[[436737088,3754794955],93,[3,15,33,45]],[[572003392,3890061259],93,[7,37,38,47]],[[840438848,4158496715],93,[7,37,38,47]],[[169350208,3487408075],93,[7,37,38,47]],[[437785664,3755843531],93,[7,37,38,47]],[[570963008,3889020875],93,[3,15,33,45]],[[839398464,4157456331],93,[3,15,33,45]],[[168309824,3486367691],93,[3,15,33,45]],[[436745280,3754803147],93,[3,15,33,45]],[[572011584,3890069451],93,[7,37,38,47]],[[840447040,4158504907],93,[7,37,38,47]],[[169358400,3487416267],93,[7,37,38,47]],[[437793856,3755851723],93,[7,37,38,47]],[[570954848,3889012715],93,[7,37,38,47]],[[839390304,4157448171],93,[7,37,38,47]],[[168301664,3486359531],93,[7,37,38,47]],[[436737120,3754794987],93,[7,37,38,47]],[[572003424,3890061291],93,[7,37,38,47]],[[840438880,4158496747],93,[7,37,38,47]],[[169350240,3487408107],93,[7,37,38,47]],[[437785696,3755843563],93,[7,37,38,47]],[[570963040,3889020907],93,[3,10,12,15]],[[839398496,4157456363],93,[3,10,12,15]],[[168309856,3486367723],93,[3,10,12,15]],[[436745312,3754803179],93,[3,10,12,15]],[[572011616,3890069483],93,[3,10,12,15]],[[840447072,4158504939],93,[3,10,12,15]],[[169358432,3487416299],93,[3,10,12,15]],[[437793888,3755851755],93,[3,10,12,15]]];
let c1=0,c2=0,c3=0,all=[];
for(let i=0;i<Q.bad.length;i+=40){
 const bl=Q.bad.slice(i,i+40),test=audit(ET,bl,true);
 const rem=bl.map((f,j)=>[f,test[j].flatMap((q,o)=>q?[]:[o])]).filter(z=>z[1].length);
 const d=degFind(ET,rem);
 const t=d.map(([f,ods])=>[f,tripleSearch(f,ods,ET)]).filter(z=>z[1].length);
 const total=x=>x.reduce((n,tt)=>n+tt[1].length,0);
 c1+=total(rem);c2+=total(d);c3+=total(t);for(let [f,ods] of t)for(let o of ods)all.push([f,o]);
}
if([c1,c2,c3].join()!=="1563,1299,34")throw Error("ordered replay mismatch");
if(all.map(JSON.stringify).sort().join()!==WQ.map(q=>JSON.stringify(q.slice(0,2))).sort().join())throw Error("not all residuals matched");
if(replayFour(ET,WQ)!==34)throw Error("quartic verification mismatch");
console.log({ET,certificates:[c1,c2,c3],unresolved:0});