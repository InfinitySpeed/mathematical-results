const result=(()=>{
const ax=(x,msg)=>{if(!x)throw Error(msg)};
let seed=256829, rng=d=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%d;};
const count=(A,l,r)=>[...A].filter(x=>x>=l&&x<r).length;
let incidence=0, flips=0, covered=0, blocks=0;
for(let trial=0;trial<450;trial++){
 let k=2+rng(7),L=2+rng(12),J=4+rng(16),N=L*J;
 let S=new Set;while(S.size<k&&S.size<N)S.add(rng(N));if(S.size<k)continue;
 let B=[...S].sort((a,b)=>a-b),A=B.map(x=>x-B[0]), span=A.at(-1), T=N-span;
 const foot=Array.from({length:J},()=>new Set), cho=Array.from({length:J},()=>new Set), bitBlocks=Array.from({length:N},()=>new Set), cn=Array.from({length:T},(_,i)=>i);
 for(let j=0;j<J;j++){for(let y=j*L;y<(j+1)*L;y++)foot[j].add(y);for(let c of cn)if(A.some(a=>Math.floor((a+c)/L)===j)){cho[j].add(c);for(let a of A)foot[j].add(a+c);}for(let y of foot[j])bitBlocks[y].add(j);
  ax(cho[j].size<=k*L&&foot[j].size<=(1+k*k)*L,"support sizes");
  let weighted=0;
  for(let c of cn)for(let a of A)if(Math.floor((c+a)/L)===j){weighted++;incidence++;}
  ax(weighted<=L*k,"repair expectation");
 }
 for(let y=0;y<N;y++)ax(bitBlocks[y].size<=1+k*k,"inverse seed");
 for(let j=0;j<J;j++){let nb=new Set;for(let y of foot[j])for(let q of bitBlocks[y])nb.add(q);ax(nb.size<=L*((1+k*k)**2+k*k),"dependency");}
 let bits=Array.from({length:N},()=>rng(3)===0), ch=cn.map(c=>A[rng(k)]+c);
 function sample(){let K=new Set(bits.flatMap((b,i)=>b?[i]:[])), Z=Array(J).fill(0);for(let y of K)Z[y/L|0]++;
 for(let c of cn)if(A.every(a=>!bits[a+c])){K.add(ch[c]);Z[ch[c]/L|0]++;}return [K,Z];}
 let [K,Z]=sample();for(let c of cn){ax(A.some(a=>K.has(a+c)),"cover");covered++;}
 for(let i=0;i<8;i++){let x=rng(N);bits[x]=!bits[x];let z=sample()[1];bits[x]=!bits[x];ax(z.every((v,j)=>Math.abs(v-Z[j])<=k+1),"seed Lipschitz");flips++;}
 for(let i=0;i<8;i++){let c=rng(T),o=ch[c];ch[c]=A[rng(k)]+c;let z=sample()[1];ch[c]=o;ax(z.every((v,j)=>Math.abs(v-Z[j])<=1),"repair Lipschitz");flips++;}
 blocks+=J;
}
return {blocks,incidence,flips,covered};
})();
const expected={blocks:5136,incidence:60596,flips:7200,covered:15160};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error('replay differs');
console.log(JSON.stringify(result,null,2));
