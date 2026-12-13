const assert = require("node:assert/strict");
const permutations = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function crosses(mask){
  let reach=mask&7, old;
  do {
    old=reach;
    reach|=mask&((reach<<3)|(reach>>3)|((reach&219)<<1)|((reach&438)>>1));
  } while(old!==reach);
  return !!(reach&448);
}
const good=Array.from({length:512},(_,i)=>i).filter(crosses);
function num(cols, D){
  const p=cols.flat().map(BigInt),d=BigInt(D);
  let sum=0n;
  for(const m of good){
    let w=1n;
    for(let i=0;i<9;i++) w*=m>>i&1?p[i]:d-p[i];
    sum+=w;
  }
  return sum;
}
function conditional(cols,D){
  const [a,b,c]=cols.map(x=>x.map(BigInt)),d=BigInt(D);
  let ans=0n;
  for(let m=1;m<8;m++){
    let w=1n,failure=1n,used=0;
    for(let i=0;i<3;i++) w*=m>>i&1?b[i]:d-b[i];
    for(let i=0;i<3;){
      if(!(m>>i&1)){i++;continue;}
      let l=1n,r=1n,k=1n;
      do {l*=d-a[i];r*=d-c[i];k*=d;used++;i++;}
      while(i<3&&(m>>i&1));
      failure*=k*k-(k-l)*(k-r);
    }
    ans+=w*(d**6n-failure*d**BigInt(6-2*used));
  }
  return ans;
}
function run(v,D){
  let all=0n,aligned=0n,wins=0;
  const seen=new Set();
  for(const p of permutations) for(const q of permutations) for(const s of permutations){
    const c=[p,q,s].map((t,i)=>t.map(j=>v[i][j]));
    const k=JSON.stringify(c);
    // Evaluate common permutations even when repeated entries make a duplicate.
    if(p===q&&q===s){
      const x=num(c,D);
      if(x>aligned) aligned=x;
    }
    if(!seen.has(k)){
      seen.add(k);
      const x=num(c,D);
      assert.equal(x,conditional(c,D));
      if(x>all){all=x; wins=0;}
      if(x===all) wins++;
    }
  }
  console.log(JSON.stringify({D,unique:seen.size,all:String(all),aligned:String(aligned),wins}));
  return {all,aligned};
}
const x=run([[1,1,2],[7,8,8],[4,8,9]],10);
assert.equal(x.all,265371648n);
assert.equal(x.aligned,264763648n);
const y=run([[999,1000,2000],[7000,7999,8000],[4000,8000,9000]],10000);
assert(y.all>y.aligned);
