
const assert=(x,m)=>{if(!x)throw Error(m)};
function tile(A,B,C){
 let V=A*B*C, Q=1<<(A*B), full=Q-1;
 const idx=(x,y)=>x+A*y, star=[];
 for(let x=1;x<A;x++)for(let y=1;y<B;y++)star.push([idx(x,y),idx(x-1,y),idx(x,y-1),idx(x-1,y-1)]);
 const weights=Array.from({length:Q},(_,p)=>Array.from({length:Q},(_,q)=>{
   let k=0;
   for(let [b,l,d,a] of star){
    let u=(1<<b)|(1<<l)|(1<<d), v=(1<<a)|(1<<l)|(1<<d);
    k+=Number((q&u)===u&&Boolean(p&(1<<b)))+Number(!(p&v)&&!(q&(1<<a)));
   } return 1n<<BigInt(k);
 }));
 let calls=0,literal=0;
 const memo=new Map;
 function part(cells,sgn){
  const c=cells.map(([x,y,z])=>idx(x,y)+z*A*B).sort((a,b)=>a-b), code=sgn+':'+c;
  if(memo.has(code))return memo.get(code);
  let constraints=Array(C).fill(0);
  for(let n of c)constraints[Math.floor(n/(A*B))]|=1<<(n%(A*B));
  const ok=(p,z)=>sgn?(p&constraints[z])===constraints[z]:!(p&constraints[z]);
  let v=Array.from({length:Q},(_,p)=>ok(p,0)?1n:0n);
  for(let z=1;z<C;z++){
   const w=Array(Q).fill(0n);
   for(let q=0;q<Q;q++)if(ok(q,z))for(let p=0;p<Q;p++)if(v[p])w[q]+=v[p]*weights[p][q];
   v=w;
  }
  let Z=v.reduce((a,b)=>a+b,0n);calls++;
  if(V<=16){
   let L=0n;
   const G=(x,y,z)=>1<<(idx(x,y)+z*A*B);
   for(let w=0;w<1<<V;w++){
    if(c.some(n=>Boolean(w&(1<<n))!==Boolean(sgn)))continue;
    let h=0;
    for(let x=0;x<A;x++)for(let y=0;y<B;y++)for(let z=0;z<C;z++){
     const w0=G(x,y,z);
     if(x&&y&&z){let m=w0|G(x-1,y,z)|G(x,y-1,z)|G(x,y,z-1);if((w&m)===m)h++}
     if(x+1<A&&y+1<B&&z+1<C){let m=w0|G(x+1,y,z)|G(x,y+1,z)|G(x,y,z+1);if(!(w&m))h++}
    }
    L+=1n<<BigInt(h);literal++;
   } assert(L===Z,'literal mismatch');
  }
  memo.set(code,Z);return Z;
 }
 let Z=part([],0), numerator=0n, ncross=0, type={};
 for(let x=0;x<A;x++)for(let y=0;y<B;y++)for(let z=0;z<C;z++)for(const sign of [-1,1]){
  const m=new Map(),add=(a)=>{let b=a.map((v,i)=>Math.floor(v/[A,B,C][i])), k=b.join();let p=a.map((v,i)=>v-b[i]*[A,B,C][i]);if(!m.has(k))m.set(k,[]);m.get(k).push(p)};
  add([x,y,z]);add([x+sign,y,z]);add([x,y+sign,z]);add([x,y,z+sign]);
  if(m.size===1)continue;
  const counts=[...m.values()].map(v=>part(v,sign<0?1:0));
  numerator+=counts.reduce((a,b)=>a*b,1n)*Z**BigInt(4-m.size);
  ncross++;type[m.size]=(type[m.size]??0)+1;
 }
 const alphaFactor=24**.75/6;
 const den=Z**4n; const S=Number(numerator*10n**15n/den)/1e15;
 const bits=(Math.log2(Number(Z))+S)/V;
 return {shape:[A,B,C],Z:String(Z),numerator:String(numerator),den:String(den),cross:S,ncross,bits,alpha:alphaFactor*Math.log(2)*bits,calls,literal,type};
}

const shapes=[[1,1,1],[1,1,2],[1,2,2],[1,2,3],[2,2,2],[2,2,3],[2,2,4],[2,2,5],[2,2,7],[2,3,2],[2,3,3],[2,3,4],[2,3,6],[2,3,8],[2,4,3],[2,4,4],[2,4,8],[3,3,2],[3,3,3]];const out=shapes.map(x=>tile(...x));console.log(JSON.stringify(out,null,2));
