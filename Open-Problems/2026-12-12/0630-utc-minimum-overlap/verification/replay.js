
function data(f,Q){
 let N=f.length, at=(a,i)=>i>=0&&i<N?a[i]:0,g=f.map(x=>Q-x);
 let C=Array.from({length:2*N-1},(_,x)=>f.reduce((c,h,i)=>c+h*at(g,i-(x-N+1)),0));
 let M=Math.max(...C),S=C.flatMap((v,i)=>v===M?[i-N+1]:[]);
 let I=f.flatMap((v,i)=>v>0&&v<Q?[i]:[]);
 let E=S.filter(k=>S.includes(k+1)); 
 return {N,M,S,I,E,U:E.map(k=>I.map(i=>at(g,i-k-1)-at(g,i-k))), V:E.map(k=>I.map(i=>at(f,i+k+1)-at(f,i+k)))};
}
function scan(N,Q){
 let f=[], hist={},m=0,all=[];
 function go(sum){
  let j=f.length;if(j===N){if(sum*2!==N*Q)return;
   let d=data(f,Q);m++;
   if(d.E.length<2||d.I.length<2)return;
   const cls=[d.E.length, d.S.every(k=>d.I.some(i=>d.I.includes(i-k)))?'covered':'blocked'].join();
   hist[cls]=(hist[cls]||0)+1;
   if(cls.includes("covered")&&all.length<10000)all.push([f.slice(),Q,d]);
   return;}
  for(let i=0;i<=Q;i++){if(sum+i>N*Q/2||sum+i+(N-j-1)*Q<N*Q/2)continue;f.push(i);go(sum+i);f.pop();}
 }
 go(0);return {hist,m,all};
}

function ray(d,a){
 const at=i=>{let j=d.I.indexOf(i);return j<0?0:a[j];};
 if(d.S.some(k=>d.I.reduce((x,i)=>x+at(i)*at(i-k),0)<=0))return null;
 let rows=d.E.map((_,j)=>[d.U[j].reduce((x,u,i)=>x+u*a[i],0),d.V[j].reduce((x,v,i)=>x+v*a[i],0)]);
 let worst=0,bad=false;
 for(const [u,v] of rows){
   if(u+v>=0)bad=true;
   else if(u>=0)worst=Math.max(worst,u/-v);else if(v>=0)worst=Math.max(worst,v/-u);
 }
 return {rows,good:!bad,worst};
}
function directionSearch(all,cap=2){
 let by={},ds=0;
 for(const [f,Q,d] of all){
  let a=[],best=null, worst=null, bad=null;
  function go(){
   if(a.length===d.I.length){
    const R=ray(d,a);if(!R)return;
    if(!R.good){bad||={a:a.slice(),R};return;}
    if(!best||R.worst<best.R.worst)best={a:a.slice(),R}; 
    if(!worst||R.worst>worst.R.worst)worst={a:a.slice(),R};
    return;
   }
   for(let z=-cap;z<=cap;z++){a.push(z);go();a.pop();}
  }
  go();ds++;
  const key=[d.E.length,!!best,best&&best.R.worst>0].join();
  if(!by[key])by[key]=[];
  by[key].push({f,Q,d,best,worst,bad});
 }
 return by;
}

function grid(f,Q,D,ps,a,eps=0){
 const F=[],H=[],L=f.length*D;
 for(let i=0;i<f.length;i++)for(let j=0;j<D;j++){
   F.push(f[i]);H.push(a[i]*(j<ps[i]?D-ps[i]:-ps[i]));
 }
 let all=[],M=0;
 for(let k=1-L;k<L;k++){let base=0,x=0,y=0;
  for(let i=Math.max(0,k),j=Math.max(0,-k);i<L&&j<L;i++,j++){
   base+=F[i]*(Q-F[j]);
   x+=H[i]*(Q-F[j])-F[i]*H[j];
   y-=H[i]*H[j];
  }
  M=Math.max(M,base);all.push([base,x,y,k]);
 }
 let active=all.filter(t=>t[0]===M);
 if(!eps)return {yes:active.every(([B,x,y])=>x<0||(x===0&&y<0)),active,M};
 let den=eps;
 if(!F.every((v,i)=>0<=den*v+H[i]&&den*v+H[i]<=den*Q))return {yes:false,reason:"out of box"};
 let best=-Infinity,where=0;
 for(const [B,x,y,k] of all){
  let s=B*den*den+x*den+y;
  if(!Number.isSafeInteger(s))throw Error("integer overflow");
  if(s>best){best=s;where=k;}
 }
 return {yes:best<M*den*den,num:2*best,den:Q*Q*L*den*den,where,M,oldNum:2*M,oldDen:Q*Q*L};
}
function fullamp(d,a){return Array.from({length:d.N},(_,i)=>d.I.includes(i)?a[d.I.indexOf(i)]:0);}
function model(d,a,p,D){
 const x=ray(d,a);return !!x&&x.rows.every(([u,v])=>(D-p)*u+p*v<0&&p*u+(D-p)*v<0);
}
function experiment(by){
 let stats={profiles:0,rays:0,tests:0,true:0,false:0,errors:0},best=[],qset=[[1,2],[1,3],[1,4],[1,5],[2,5],[1,6],[1,7],[2,7],[3,7],[3,8]];
 for(const x of Object.values(by).flat()){
  let candidates=[x.best,x.worst,x.bad].filter(Boolean).map(y=>y.a);
  candidates.push(x.d.I.map(()=>1),x.d.I.map(()=>-1));
  candidates=[...new Set(candidates.map(a=>a.join()))].map(s=>s.split(',').map(Number));
  stats.profiles++;
  for(const a of candidates){
   stats.rays++;
   for(const [p,D] of qset){
    let m=model(x.d,a,p,D);
    let g=grid(x.f,x.Q,D,x.f.map(()=>p),fullamp(x.d,a)).yes;
    stats.tests++;stats[m?"true":"false"]++;if(m!==g){stats.errors++;throw JSON.stringify({x,a,p,D,m,g});}
   }
  }
 }
 return stats;
}
function variable(){
 const f=[0,2,2,3,2,0],Q=3,d=data(f,Q);
 let trials=0,hit=null;
 for(let D=3;D<=9&&!hit;D++)for(let p=1;p<D&&!hit;p++)for(let q=1;q<D&&!hit;q++)for(let r=1;r<D&&!hit;r++){
  if(p===q&&q===r)continue;
  const ps=[1,p,q,1,r,1];
  for(let s of [1,-1])for(let a of [1,2,3])for(let b of [1,2,3])for(let c of [1,2,3]){
   const A=fullamp(d,[s*a,s*b,s*c]);trials++;let g=grid(f,Q,D,ps,A);
   if(g.yes){hit={D,ps,A,trials};break;}
  }
 }
 return {trials,hit};
}

function exactWitness(f,Q,D,p,A){
 let N=f.length*D, F=Array.from({length:N},(_,i)=>f[Math.floor(i/D)]),
 H=Array.from({length:N},(_,i)=>A[Math.floor(i/D)]*(i%D<p?D-p:-p));
 let poly=[],M=0;
 for(let k=1-N;k<N;k++){
  let b=0,x=0,y=0;
  for(let i=Math.max(0,k),j=Math.max(0,-k);i<N&&j<N;i++,j++){
   b+=F[i]*(Q-F[j]);x+=H[i]*(Q-F[j])-F[i]*H[j];y-=H[i]*H[j];
  }
  M=Math.max(M,b);poly.push([b,x,y,k]);
 }
 let miss=poly.find(([b,x,y])=>b===M&&(x>0||x===0&&y>=0));
 if(miss)return {possibleOnRay:false,miss};
 let n=1;
 for(let i=0;i<N;i++)n=Math.max(n,1+Math.abs(H[i]));
 for(const [b,x,y] of poly) {
   if(b===M&&x<0&&y>0)n=Math.max(n,1+Math.ceil(y/-x));
   if(b<M)n=Math.max(n,2+Math.ceil((Math.abs(x)+Math.abs(y))/(M-b)));
 }
 let top=0n,k0=0;
 for(const [b,x,y,k] of poly){
  let q=BigInt(n),z=BigInt(b)*q*q+BigInt(x)*q+BigInt(y);
  if(z>top){top=z;k0=k;}
 }
 let den=BigInt(Q*Q*N)*BigInt(n)**2n,num=2n*top;
 if(num*BigInt(Q*Q*N)>=BigInt(2*M)*den)throw Error('not improving');
 return {possibleOnRay:true,scaleDen:n,peakNum:String(num),peakDen:String(den),shiftFine:k0,oldNum:2*M,oldDen:Q*Q*N};
}

const batches=[[4,2],[5,2],[6,2],[6,3],[6,4],[7,2],[7,4],[8,2],[8,3],[9,2]].map(a=>scan(...a));
const expected=[[19,0],[51,4],[141,0],[580,14],[1751,4],[393,10],[8135,42],[1107,28],[8092,90],[3139,46]];
function requireEqual(u,v){if(JSON.stringify(u)!==JSON.stringify(v))throw Error(JSON.stringify({u,v}));}
requireEqual(batches.map(b=>[b.m,b.all.length]),expected);
const E=experiment(directionSearch(batches.flatMap(b=>b.all)));
requireEqual(E,{profiles:238,rays:1102,tests:11020,true:2622,false:8398,errors:0});
const V=variable();requireEqual(V,{trials:68040,hit:null});
const f=[1,0,1,1,2,2,0,1], A=[1,0,100,198,0,0,0,198];
requireEqual(data(f,2).S,[-2,-1,1,2,3,4]);
const W=[12,13,15,25].map(p=>[p,exactWitness(f,2,50,p,A)]);
requireEqual(W.map(([p,w])=>w.possibleOnRay),[false,true,true,true]);
console.log(JSON.stringify({E,V,W},null,2));
