function verify(){
 const A=[0,1,3,11],B=[0,1,4,11],g=(a,b)=>b?g(b,a%b):a;let ctrl=0, sizes={};
 for(let q=3;q<=180;q++){
  const v=q*q+q+1,m=x=>(x%v+v)%v;
  for(const [name,S,ps] of [["A",A,[3,5,11]],["B",B,[3,7,11]]]){
   if(new Set(S.flatMap(x=>S.filter(y=>y!==x).map(y=>m(x-y)))).size!==12)continue;
   let L=[];for(const p of ps)if(q%p===0){
    const P=new Set;
    for(const a of S)for(const b of S)if(a!==b)for(const x of S)for(const y of S)if(x!==y&&m(p*(a-b))===m(x-y)){if(m(x-p*a)!==m(y-p*b))throw Error("pair");P.add(m(x-p*a));}
    if(!P.size)throw Error("shift"); if(P.size>1){L.push([p,...P].slice(0,2),[p,...[...P].reverse()].slice(0,2));ctrl++;continue;}
    const t=[...P][0];L.push([p,t]);ctrl++;
   }
   const qf=Array.from({length:v},(_,x)=>x).filter(x=>m(q*x)===x);
   const want=q%3===1?2:q%3===0?1:0;
   let exists=false;
   for(let c=0;c<v;c++){
    if(!L.every(([p,t])=>m((1-p)*c)===t))continue;
    let M=S.map(x=>m(x-c));
    if(name==="A"&&q%3===0){let a=[...new Set([...M,...M.map(x=>m(3*x))])];if(new Set(a.flatMap(x=>a.filter(y=>x!==y).map(y=>m(x-y)))).size<a.length*(a.length-1))continue;}
    for(let b=0;b<(1<<qf.length);b++){
      const F=qf.filter((_,i)=>b>>i&1);
      if(F.length!==want||M.some(x=>qf.includes(x)&&!F.includes(x))||!L.every(([p])=>F.every(x=>F.includes(m(p*x)))))continue;
      exists=true;
    }
   }
   let must=name==="A"?ps.some(p=>q%p===0):q%11===0||q%7===0&&q%3!==2;
   if(must&&exists)throw Error([q,name,L]);if(must)sizes[name]=(sizes[name]||0)+1;
  }
 }
 const surviving=Array.from({length:330},(_,x)=>x).filter(x=>g(x,330)===1).length;
 return {ctrl,sizes,surviving};
}
console.log(verify());
