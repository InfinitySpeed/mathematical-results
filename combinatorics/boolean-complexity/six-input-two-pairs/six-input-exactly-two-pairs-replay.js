"use strict";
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

function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
function orbitCheck() {
 const P=perms([0,1,2,3,4]), pop=x=>x.toString(2).replaceAll('0','').length;
 const canon=E=>P.map(p=>E.map(x=>p.reduce((t,y,i)=>t+((x>>i&1)<<y),0)).sort((a,b)=>a-b).map(x=>('0'+x).slice(-2)).join(',')).sort()[0];
 const det=m=>m.length===0?1:m[0].reduce((s,x,i)=>s+(i%2?-1:1)*x*det(m.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
 const independent=E=>Array.from({length:32},(_,i)=>i).some(s=>pop(s)===E.length&&det([0,1,2,3,4].filter(i=>s>>i&1).map(i=>E.map(x=>x>>i&1)))!==0);
 const M=Array.from({length:31},(_,i)=>i+1).filter(x=>pop(x)>=2), R=new Set();
 function go(E,i,pm,span){
  if(pm===2&&E.length>=3&&span===31&&independent(E))R.add(canon(E));
  if(E.length===5)return;
  for(let j=i;j<M.length;j++){let v=M[j],p=pop(v)===2;if(pm+p>2||E.some(w=>(v&w)===w||(v&w)===v))continue;go([...E,v],j+1,pm+p,span|v);}
 }
 go([],0,0,0);
 const prior=[[10,12,23,25],[10,12,23],[10,12,23,24],[15,17,18,20,24],[10,13,19,22,24],[10,12,19,22,25],[10,12,22,25],[10,12,19,22],[10,18,25,28],[10,12,19],[10,12,25],[10,13,17],[10,13,18,25,28],[10,12,19,25]];
 const missing=[...R].filter(x=>!prior.some(y=>canon(y)===x)).sort();
 if(R.size!==15||missing.join(';')!=='03,12,21,22;03,12,21,22,25;03,12,21,26') throw Error('orbit classification');
 console.log({orbits:R.size,prior:R.size-missing.length,newRepresentatives:missing});
}
const scan=E=>{
 const k=E.length+1, W=[1,2,4,8,16,32], cols=[1,...E.map(x=>2*x)], P=perms(Array.from({length:k},(_,i)=>i));
 const pop=new Uint8Array(64);for(let i=1;i<64;i++)pop[i]=pop[i>>1]+(i&1);
 const chunks=Math.ceil(P.length/32);const OK=Array.from({length:64},()=>new Int32Array(chunks));
 for(let x=0;x<64;x++)for(let j=0;j<P.length;j++){let v=0,good=true;for(let i=k-1;i>=0;i--){v+=pop[cols[P[j][i]]&x]-1;if(v<0){good=false;break}}if(good)OK[x][j>>5]|=1<<(j&31);}
 const STAR=new Uint8Array(64);for(let x=0;x<64;x++)STAR[x]=cols.every(y=>x&y);
 const cones=P.map(order=>{const tr=v=>order.map((_,j)=>order.slice(j).reduce((s,k)=>s+v[k],0));return {w:W.map(v=>tr(cols.map(a=>+(!!(a&v))))),d:Array.from({length:64},(_,i)=>tr(cols.map(a=>1-pop[a&i])))}});
 let stars=0,stageD=0,stageS=0,stageQ=0,stageC=0,miss=[],badTables=0;
 const r=paired(E,(f0,f1)=>{
  const t=[f0,f1],F=x=>(t[x&1]>>>(x>>1))&1;
  for(let x=0;x<64;x++){const f=F(x);if(f===F(x^1))continue;let v=1;for(let i=1;i<6;i++)if(f!==F(x^W[i]))v|=W[i];if(STAR[v]){stars++;return}}
  badTables++; const c=Int8Array.from({length:64},(_,x)=>F(x));for(const w of W)for(let x=0;x<64;x++)if(x&w)c[x]-=c[x^w];
  const covered=new Int32Array(chunks);
  for(let x=1;x<64;x++)if(c[x])for(let q=0;q<chunks;q++)covered[q]|=OK[x][q];
  const need=[];for(let j=0;j<P.length;j++)if(!(covered[j>>5]&(1<<(j&31))))need.push(j);stageD+=need.length;if(!need.length)return;
  const S=Array.from({length:64},(_,x)=>W.reduce((v,w)=>v+(F(x)!==F(x^w)?w:0),0));
  const links=[];for(const [x,y,i,j] of pairs){const h=+(!!(S[x]&W[i])&&!!(S[y]&W[j])) + +(!!(S[x]&W[j])&&!!(S[y]&W[i]));if(h)links.push([x,y,i,j,h*h])}
  const out=[];
  for(const z of need){const {w,d}=cones[z];if(S.some(v=>d[v].every(x=>x<=0)))continue;stageS++;let won=false;
    for(const [x,y,i,j,h] of links){const a=d[S[x]],b=d[S[y]],u=w[i],v=w[j];let ok=true;
      for(let p=0;p<k&&ok;p++)for(let q=p;q<k&&ok;q++){let v0=a[p]*b[q]-h*u[p]*v[q];if(p!==q)v0+=a[q]*b[p]-h*u[q]*v[p];if(v0>0)ok=false;}if(ok){won=true;break;}
    }
    if(!won){stageQ++;out.push(z);}
  }
  if(out.length){stageC+=out.length;miss.push([t,out]);}
 });
 return {E,count:r.count,stars,badTables,orders:P.length,stageD,stageS,stageQ,stageC,miss};
};
const expected=[[2513812,2386395,127417,120,285250,261518,0],[474116,452110,22006,720,91104,75960,0],[690867,644395,46472,120,40928,33536,0]], E=[[3,12,21,22],[3,12,21,22,25],[3,12,21,26]];
function run(i){const r=scan(E[i]);if(r.stageQ||r.miss.length||JSON.stringify([r.count,r.stars,r.badTables,r.orders,r.stageD,r.stageS,r.stageQ])!==JSON.stringify(expected[i]))throw Error("certificate counters differ");console.log(JSON.stringify(r));}
orbitCheck();
if(process.argv[2]!==undefined) run(Number(process.argv[2])); else for(let i=0;i<E.length;i++)run(i);
