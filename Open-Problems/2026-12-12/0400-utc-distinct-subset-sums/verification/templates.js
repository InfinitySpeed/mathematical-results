function batch(cap,stages=5){
 const S=[285,433,510,550,570,581,587,590,592,593,594], old=new Set(S);
 const B=Array.from({length:cap+1},(_,x)=>BigInt(x)), origin=11*cap, O=BigInt(origin);
 const eligible=Array.from({length:cap},(_,i)=>i+1).filter(x=>!old.has(x));
 const eligMask=eligible.reduce((b,x)=>b|(1n<<B[x]),0n);
 const core=[];
 const ins=(U,x)=>U|(U<<B[x]);
 const addSigned=(D,x)=>D|(D<<B[x])|(D>>B[x]);
 function generate(i,X,U,D){
  if(X.length===6){
   const sd=new Set([0]);for(const x of X){const R=[...sd];for(const s of R){sd.add(s+x);sd.add(s-x);}}
   const dense=new Uint8Array(2*origin+1);for(const d of sd)dense[origin+d]=1;
   core.push({X,U,D,dense});return;
  }
  for(let j=i;j+6-X.length<=S.length;j++)if(S[j]<=cap)generate(j+1,[...X,S[j]],ins(U,S[j]),addSigned(D,S[j]));
 }
 generate(0,[],1n,1n<<O);
 function model(x){
  const A=[0];for(const k of x)A.push(...A.map(y=>y+k));
  if(new Set(A).size!==16)return null;
  const F=new Set;for(let i=0;i<A.length;i++)for(let j=i+1;j<16;j++)F.add(Math.abs(A[i]-A[j]));
  return {x,F:[...F].sort((a,b)=>a-b)};
 }
 function audit(modelNo){
  const {x,F}=modelNo;
  let admitted=0, combos=0,solutions=0, min=null, w=null;
  for(let d=1;d*x[3]<=cap;d++){
    const Y=x.map(y=>y*d);if(Y.some(z=>old.has(z)))continue;
    for(const {X,U,dense,D} of core){
      combos++;
      const ok=F.every(v=>!dense[origin+d*v]);
      let P=U,valid=true;for(const y of Y){if(P&(P<<B[y])){valid=false;break;}P=ins(P,y);}
      if(valid!==ok)throw Error('template disagreement');
      if(!ok)continue;
      admitted++;let Q=D;for(const y of Y)Q=addSigned(Q,y);
      const H=eligMask&~(Q>>O);
      for(const z of eligible){
        const validFinal=(P&(P<<B[z]))===0n;
        if(validFinal!==!!(H&(1n<<B[z])))throw Error('free slot disagreement');
        if(!validFinal)continue;
        solutions++;let A=[...X,...Y,z].sort((a,b)=>a-b);if(min===null||A.at(-1)<min){min=A.at(-1);w=A;}
      }
    }
  }
  return {x,spread:F.length,combos,admitted,solutions,min,w};
 }
 const pool=[];
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 for(let a=1;a<=5;a++)for(let b=a+1;b<=10;b++)for(let c=b+1;c<=14;c++)for(let d=c+1;d<=19;d++){
  const X=[a,b,c,d];if(X.reduce(gcd)!==1)continue;
  const o=model(X);if(o)pool.push(o);
 }
 const done=new Set, results=[];
 for(let round=0;round<stages;round++){
  let prev=results.at(-1)||[];
  let parents=prev.slice().sort((a,b)=>(b.solutions-a.solutions)||(b.admitted-a.admitted)||a.spread-b.spread).slice(0,3);
  const target=o=>{
    const distance=parents.length?Math.min(...parents.map(u=>u.x.reduce((s,v,i)=>s+Math.abs(v-o.x[i]),0))):0;
    if(round===0)return o.F.length*24+o.x[3];
    if(round===1)return distance*75+o.F.length*3+o.x[3];
    if(round===2)return (19-o.x[3])*32+distance*4+o.F.length;
    if(round===3)return (o.x[0]===1?150:0)+o.F.length*4+distance;
    return distance*35+o.F.length*10-o.x[0];
  };
  const ranked=pool.filter(x=>!done.has(x.x.join(','))).sort((a,b)=>target(a)-target(b));
  const ret=[];for(const m of ranked.slice(0,10)){done.add(m.x.join(','));ret.push(audit(m));}results.push(ret);
 }
 return {cap,ncore:core.length,results};
}
console.log(JSON.stringify(batch(717), null, 2));
