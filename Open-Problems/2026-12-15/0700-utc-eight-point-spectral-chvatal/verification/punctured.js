// node verify.js; no dependencies.
const assert=require("node:assert/strict");
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function allDownsets(n) {
  const N=1<<n, out=[];
  function rec(A,x) {
    if(x===N){out.push(A.slice());return;}
    rec(A,x+1);
    let ok=true; for(let b=1;b<N;b<<=1)if((x&b)&&!A.includes(x^b)){ok=false;break;}
    if(ok){A.push(x);rec(A,x+1);A.pop();}
  }
  rec([0],1);return out;
}

// Search by most constrained face. Return the slots, then check every whole-face union literally.
function assignment(f, seed) {
  const slots=seed.slice(), guide=Array(f.length).fill(-1);
  function go(p){
    if(p===f.length)return true;
    let j=-1, choices;
    for(let i=0;i<f.length;i++)if(guide[i]===-1){
      const o=[];for(let s=0;s<slots.length;s++)if(!(slots[s]&f[i])&&slots.indexOf(slots[s])===s)o.push(s);
      if(!o.length)return false;
      if(j===-1||o.length<choices.length){j=i;choices=o;}
    }
    for(const s of choices){guide[j]=s;slots[s]^=f[j];if(go(p+1))return true;slots[s]^=f[j];guide[j]=-1;}
    return false;
  }
  assert(go(0));return guide;
}
function test(m,q){
  const res=[], Fs=allDownsets(q);
  assert.equal(Fs.length,[1,2,5,19,167,7580][q]);
  for(let k=0;k<=m;k++){
    if(m===2&&k)continue;
    const t=(1<<m)-1-k, tails=[];
    function dist(i,d,a){
      if(i===q){tails.push(a.slice());return;}
      for(let x=0;x<=d;x++){a.push(x);dist(i+1,d-x,a);a.pop();}
    }
    dist(0,m-k,[]);
    const z=1<<m, M=z-1, U=z|M, miss=Array.from({length:k},(_,i)=>z|(M^(1<<i)));
    let count=0;
    for(const F0 of Fs) {
      const f=F0.slice(1);
      const deg=Array.from({length:q},(_,i)=>f.filter(x=>x&(1<<i)).length);
      for(const a of tails){
        if(a.some((x,i)=>x+deg[i]>t))continue;
        count++;
        const seed=a.flatMap((x,i)=>Array(x).fill(1<<i));
        const start=seed.length;while(seed.length<t)seed.push(0);
        const guide=assignment(f,seed), lanes=Array.from({length:t},()=>[]);
        // First emit actual full labels for all replaced singleton pairs.
        const paired=new Set();
        for(let j=0;j<start;j++){
          const c=1<<(k+j);
          paired.add(c);paired.add(U^c);
          lanes[j].push(c|(seed[j]<<(m+1)),U^c);
        }
        let slot=start;const orphan=[];
        for(let A=1;A<U;A++){
          if(paired.has(A)||A===M||miss.includes(A))continue;
          const B=U^A;
          if(B===M||miss.includes(B))orphan.push(A);
          else{lanes[slot++].push(A,B);paired.add(B);}
        }
        // Replace singleton core labels moved out of their complement pairs.
        for(let j=0;j<start;j++)orphan.push(1<<(k+j));
        lanes[slot++].push(...orphan);
        assert.equal(slot,t);
        for(let i=0;i<f.length;i++)lanes[guide[i]].push(f[i]<<(m+1));
        const seen=new Set();
        for(const lane of lanes){let u=0;for(const x of lane){assert(!(u&x));assert(!seen.has(x));u|=x;seen.add(x);}}
        const expected=[];
        for(let x=1;x<U;x++)if(x!==M&&!miss.includes(x))expected.push(x);
        for(let j=0;j<start;j++)expected.push(1<<(k+j)|(seed[j]<<(m+1)));
        for(const x of f)expected.push(x<<(m+1));
        assert.equal(seen.size,expected.length);
        for(const x of expected)assert(seen.has(x));
      }
    }
    res.push({m,q,k,t,count});
  }
  return res;
}
if(require.main===module)console.log(JSON.stringify([...test(2,5),...test(3,5),...test(4,4)],null,2));
module.exports={test};
