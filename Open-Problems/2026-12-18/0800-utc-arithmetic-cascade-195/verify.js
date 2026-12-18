{
const assert=(b,t)=>{if(!b)throw Error(t)};
// Search the arithmetic tile's normalized low-exponent channels.
const primes=Array.from({length:194},(_,i)=>i+2).filter(p=>Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
const A=Array.from({length:195},(_,i)=>{let n=i+1;return primes.map(p=>{let a=0;while(n%p===0){n/=p;a++}return a;})});
assert(primes.length===44&&new Set(A.map(x=>x.join())).size===195,'arithmetic tile');
const range=n=>Array.from({length:n},(_,i)=>i);
function box(n,k,f,a=[]){if(a.length===k){f(a);return;}for(let i=0;i<n;i++)box(n,k,f,a.concat(i));}
function mod(a,m){return ((a%m)+m)%m}
function convolve(A,B,m){let counts=range(m).map(()=>0);for(const a of A)for(const b of B)counts[(a+b)%m]++;return counts.every(x=>x===1)}
let dilations=0,cutoff=0,extension=0, balancedSearch=[];
for(const [m,p] of [[6,2],[6,3],[10,2],[12,3],[12,2],[15,3],[15,5]]){
 const k=m/p,R=range(m);
 for(let mask=0;mask<1<<m;mask++){
  if(!(mask&1))continue;
  const A=R.filter(x=>mask>>x&1);if(A.length!==p)continue;
  function g(i,B){if(B.length===k){if(convolve(A,B,m)){
    for(let q=2;q<=20;q++)if(q%p) {assert(convolve(A.map(x=>x*q%m),B,m),'dilation');dilations++}
  }return}for(let j=i;j<=m-k+B.length;j++)g(j+1,B.concat(j))}
  g(1,[0]);
 }
}
for(const p of [2,3,5,13]) for(let delta=1;delta<=35;delta++) for(let j=1;j<=3;j++){
 let v=0,d=delta;while(d%p===0){d/=p;v++}
 const m=p**j,s=p**(j-1);
 for(let r=0;r<p;r++){
  const exists=range(m).some(x=>x*delta%m===r*s);
  assert(exists===(r===0||j>v),'Smith relation');cutoff++;
 }
}
for(let p of [2,3,5])for(let j=1;j<=3;j++){
 const m=p**j,d=m/p, C=range(d);
 for(let h=0;h<m;h++){
  const A=range(p).map(k=>(h+d*k)%m);
  assert(convolve(A,C,m),'common complement');extension++;
 }
}
for(let p of [3,5,13]){
 const m=195/p,counts=new Map();let tried=0,survive=0;
 const smooth=A.filter(v=>v.slice(4).every(x=>x===0));
 for(const w2 of range(m).filter(x=>x===0||[1,...range(m).filter(d=>d>1&&m%d===0&&d<m)].includes(x))){
  box(m,3,(w)=>{tried++;const D=range(m).map(()=>0);
   for(const v of smooth){const x=(v[0]*w2+v[1]*w[0]+v[2]*w[1]+v[3]*w[2])%m;if(++D[x]>p)return;}
   survive++;counts.set(w2,(counts.get(w2)||0)+1);
  });
 }
 balancedSearch.push({p,m, smooth:smooth.length,tried,survive,counts:[...counts]});
}
console.log({dilations,cutoff,extension,balancedSearch});

}
{
const assert=(b,t)=>{if(!b)throw Error(t)};
// Search the arithmetic tile's normalized low-exponent channels.
const primes=Array.from({length:194},(_,i)=>i+2).filter(p=>Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
const A=Array.from({length:195},(_,i)=>{let n=i+1;return primes.map(p=>{let a=0;while(n%p===0){n/=p;a++}return a;})});
assert(primes.length===44&&new Set(A.map(x=>x.join())).size===195,'arithmetic tile');
const range=n=>Array.from({length:n},(_,i)=>i);
function box(n,k,f,a=[]){if(a.length===k){f(a);return;}for(let i=0;i<n;i++)box(n,k,f,a.concat(i));}
function mod(a,m){return ((a%m)+m)%m}
function convolve(A,B,m){let counts=range(m).map(()=>0);for(const a of A)for(const b of B)counts[(a+b)%m]++;return counts.every(x=>x===1)}

let seed=49127801;
const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
function rank(R,p){
 let t=0;
 const V=R.map(r=>r.map(x=>mod(x,p)));
 for(let j=0;j<44;j++){
   let s=t;while(s<V.length&&!V[s][j])s++;if(s===V.length)continue;
   [V[t],V[s]]=[V[s],V[t]];
   const x=V[t][j];for(let k=t+1;k<V.length;k++)if(V[k][j]){
    let y=V[k][j];
    for(let l=j;l<44;l++)V[k][l]=mod(V[k][l]*x-V[t][l]*y,p);
   }t++;
 }
 return t;
}
const S=A.map(a=>a.flatMap((e,j)=>e?[[j,e]]:[])), touch=range(44).map(j=>range(195).filter(i=>A[i][j]));
let out=[];
for (const p of [3,5,13]){
 const m=195/p;let best=195,found=new Set(),full=0,inconcl=0, ex=null;
 for(let t=0;t<80;t++){
  const w=range(44).map(()=>rnd(m)),v=S.map(q=>q.reduce((s,[j,e])=>s+w[j]*e,0)%m),D=range(m).map(()=>0);
  for(let x of v)D[x]++;
  const dev=x=>Math.abs(x-p);
  for(let it=0;it<1200;it++){
   const loss=D.reduce((a,x)=>a+dev(x),0);best=Math.min(best,loss);
   if(!loss){
      const tag=w.join(',');if(!found.has(tag)){
       found.add(tag); const B=range(m).map(()=>[]);for(let i=0;i<195;i++)B[v[i]].push(A[i]);
       const R=B.flatMap(z=>z.slice(1).map(u=>u.map((x,l)=>x-z[0][l])));
       const rk=rank(R,p); if(rk===44)full++;else inconcl++;
       ex??={w,rk};
      }break;
   }
   let x=rnd(44);if(it%8===0){const bad=range(195).filter(i=>D[v[i]]>p&&S[i].length);if(bad.length){const L=S[bad[rnd(bad.length)]];x=L[rnd(L.length)][0];}}
   const at=touch[x];for(const i of at)D[v[i]]--;
   let y=w[x],b=Infinity,tie=0;
   for(let j=0;j<m;j++){
     let score=0;
     for(const i of at){const q=mod(v[i]+(j-w[x])*A[i][x],m);score+=dev(D[q]+1)-dev(D[q]);D[q]++;}
     for(const i of at)D[mod(v[i]+(j-w[x])*A[i][x],m)]--;
     if(score<b){y=j;b=score;tie=1;}else if(score===b&&rnd(++tie)===0)y=j;
   }
   if(it%77===76)y=rnd(m);
   for(const i of at){v[i]=mod(v[i]+(y-w[x])*A[i][x],m);D[v[i]]++;}
   w[x]=y;
  }
 }
 out.push({p,m,best,balanced:found.size,full,inconcl,ex});
}
assert(JSON.stringify(out.map(o=>[o.balanced,o.full]))===JSON.stringify([[1,1],[29,29],[80,80]]),'full balanced projections');console.log(out.map(({ex,...other})=>other));
}
