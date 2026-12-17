const a=()=>{

const perms=(a)=>a.length?a.flatMap((x,i)=>perms(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]];
const tuples=(n,k,j=0)=>!k?[[]]:Array.from({length:n-j},(_,i)=>j+i).flatMap(i=>tuples(n,k-1,i+1).map(S=>[i,...S]));
const cutoff=(a,b)=>{let diff=a^b,p=31-Math.clz32(diff);return p+":"+(a>>(p+1));};
const order=(A,F)=>A.slice().sort((a,b)=>{if(a===b)return 0;return (a<b?-1:1)*(F[cutoff(a,b)]??1);});
const keyset=L=>[...new Set(L.flatMap((x,i)=>L.slice(i+1).map(y=>cutoff(x,y))))];
const many=(K)=>Array.from({length:1<<K.length},(_,s)=>Object.fromEntries(K.map((k,j)=>[k,s>>j&1?-1:1])));
const str=(x)=>x.map(c=>c.join(":")).join("|");
let f={models:0,mins:[999,999,999],miss:0,doubled:0,coupling:0,without:[0,0,0]};
for(let L of tuples(8,3)){
 const B=L.slice();
 const KB=keyset(B),KA=keyset(L);
 if(KA.length!==2||KB.length!==2||KB.some(x=>!KA.includes(x)))throw Error('wrong trie');
 for(let eq=0;eq<4;eq++){
 const common=new Set(KB.filter((_,i)=>eq>>i&1));const samepair=(a,b)=>common.has(cutoff(a,b));
 let R=new Set();
 const HK=KA.map(v=>"0-"+v).concat(KB.map(v=>common.has(v)?"0-"+v:"1-"+v));
 for(let S of many([...new Set(HK)]))for(let rows of perms([0,1])){
  const row=rows.flatMap(r=>order(r?B:L,Object.fromEntries((r?KB:KA).map(v=>[v,S[(r&&!common.has(v)?"1":"0")+"-"+v]]))).map(c=>[r,c]));R.add(str(row));
 }
 let cmin=999;
 for(let mask=0;mask<8;mask++){
 const V=[0,7];for(let j=0;j<3;j++)if(mask>>j&1)V.push(1<<j,7^(1<<j));
 let bad=false;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(samepair(B[i],B[j])&&!V.some(v=>((v>>i)^(v>>j))&1))bad=true;
 if(bad)continue;
 let C=new Set();
 for(let P of many(KA))for(let v of V){
  let col=order(L,P).flatMap(c=>{let i=B.indexOf(c);return i<0?[[0,c]]:v>>i&1?[[1,c],[0,c]]:[[0,c],[1,c]];});let z=str(col);
  if(R.has(z))throw Error('rectangle overlap');C.add(z);
 }
 cmin=Math.min(cmin,C.size);f.models++;
 }
 let t=2-common.size;
 let bound=R.size+cmin;f.mins[t]=Math.min(f.mins[t],bound);if(bound<32)throw Error('under 64');
 if(R.size+8<32)f.without[t]++;
 f.miss++;
}}
for(let n=1;n<=10;n++)for(let m=1;m<=10;m++)if(n+m<=12){
 const I=Array.from({length:n},(_,i)=>"i"+i),O=Array.from({length:m},(_,i)=>"o"+i);
 for(let u of many(I.concat(O)))if(I.some(k=>!Object.hasOwn(u,k))||O.some(k=>!Object.hasOwn(u,k)))throw Error('joint labels'); else f.coupling++;
}
return f;

};
const b=()=>{

const perms=(a)=>a.length?a.flatMap((x,i)=>perms(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]];
const tuples=(n,k,j=0)=>!k?[[]]:Array.from({length:n-j},(_,i)=>j+i).flatMap(i=>tuples(n,k-1,i+1).map(S=>[i,...S]));
const cutoff=(a,b)=>{let diff=a^b,p=31-Math.clz32(diff);return p+":"+(a>>(p+1));};
const order=(A,F)=>A.slice().sort((a,b)=>{if(a===b)return 0;return (a<b?-1:1)*(F[cutoff(a,b)]??1);});
const keyset=L=>[...new Set(L.flatMap((x,i)=>L.slice(i+1).map(y=>cutoff(x,y))))];
const many=(K)=>Array.from({length:1<<K.length},(_,s)=>Object.fromEntries(K.map((k,j)=>[k,s>>j&1?-1:1])));
const str=(x)=>x.map(c=>c.join(":")).join("|");
let f={models:0,mins:[999,999,999],miss:0,doubled:0,coupling:0,without:[0,0,0]};
for(let L of tuples(16,4))for(let miss of L){
 const B=L.filter(x=>x!==miss);
 const KB=keyset(B),KA=keyset(L);
 if(KA.length!==3||KB.length!==2||KB.some(x=>!KA.includes(x)))throw Error('wrong trie');
 for(let eq=0;eq<4;eq++){
 const common=new Set(KB.filter((_,i)=>eq>>i&1));const samepair=(a,b)=>common.has(cutoff(a,b));
 let R=new Set();
 const HK=KA.map(v=>"0-"+v).concat(KB.map(v=>common.has(v)?"0-"+v:"1-"+v));
 for(let S of many([...new Set(HK)]))for(let rows of perms([0,1])){
  const row=rows.flatMap(r=>order(r?B:L,Object.fromEntries((r?KB:KA).map(v=>[v,S[(r&&!common.has(v)?"1":"0")+"-"+v]]))).map(c=>[r,c]));R.add(str(row));
 }
 let cmin=999;
 for(let mask=0;mask<8;mask++){
 const V=[0,7];for(let j=0;j<3;j++)if(mask>>j&1)V.push(1<<j,7^(1<<j));
 let bad=false;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(samepair(B[i],B[j])&&!V.some(v=>((v>>i)^(v>>j))&1))bad=true;
 if(bad)continue;
 let C=new Set();
 for(let P of many(KA))for(let v of V){
  let col=order(L,P).flatMap(c=>{let i=B.indexOf(c);return i<0?[[0,c]]:v>>i&1?[[1,c],[0,c]]:[[0,c],[1,c]];});let z=str(col);
  if(R.has(z))throw Error('rectangle overlap');C.add(z);
 }
 cmin=Math.min(cmin,C.size);f.models++;
 }
 let t=2-common.size;
 let bound=R.size+cmin;f.mins[t]=Math.min(f.mins[t],bound);if(bound<64)throw Error('under 64');
 if(R.size+16<64)f.without[t]++;
 f.miss++;
}}
for(let n=1;n<=10;n++)for(let m=1;m<=10;m++)if(n+m<=12){
 const I=Array.from({length:n},(_,i)=>"i"+i),O=Array.from({length:m},(_,i)=>"o"+i);
 for(let u of many(I.concat(O)))if(I.some(k=>!Object.hasOwn(u,k))||O.some(k=>!Object.hasOwn(u,k)))throw Error('joint labels'); else f.coupling++;
}
return f;

};
const c=()=>{

let stats={roots:0,endpointDegenerate:0,reversed:0,multiroot:0};
const sign=(v)=>v>0n?1:v<0n?-1:0;
const evaluate=(a,x)=>a.reduceRight((z,h)=>z*x+h,0n);
const rational4=(a,x)=>a.reduce((z,h,i)=>z+h*x**BigInt(i)*4n**BigInt(a.length-1-i),0n);
const C=n=>n===0?[[]]:[-2n,-1n,0n,1n,2n].flatMap(a=>C(n-1).map(S=>[a,...S]));
for(let d=2;d<=6;d++)for(let aa of C(d))if(aa[d-1]){
 for(let v=-3;v<=3;v++)if(!evaluate(aa,BigInt(v))){
  stats.roots++;
  let labs=[];
  for(let a=aa;a.length;a=a.slice(1).map((x,i)=>x*BigInt(i+1))){
   const p=sign(rational4(a,BigInt(4*v-3))),q=sign(rational4(a,BigInt(4*v+5)));labs.push([p,q]);
  }
  if(labs.some(([a,b])=>!a||!b)){stats.endpointDegenerate++;continue;}
  if(!labs.some(([a,b])=>a!==b))throw Error('reversal');
  stats.reversed++;if(aa.slice(1).reduceRight((z,h,i)=>z*BigInt(v)+h*BigInt(i+1),0n)===0n)stats.multiroot++;
 }
}
return stats;

};
const d=()=>{

let cases=0,ratios=[];
for(let j of [16,24,32,40,48,64,80,96,112,128]){
 let L=2**j,l=Math.log2(L+1),d=Math.ceil((L/l)**(1/7));
 let expected=L**(6/7)*l**(1/7), total=L/d+l;
 let main=0;
 for(let [S,T] of [[L,Math.ceil(L/d)],[Math.ceil(L/d),L]]){
  let W=Math.ceil(Math.sqrt(T*l)),D=Math.ceil(Math.sqrt(S/W)),H=Math.ceil(T/W);
  let cost=S/D+D*W+(1+H*D)*l;
  main=Math.max(main,cost);cases++;
 }
 total+=d*main;ratios.push(total/expected);if(total/expected>20)throw Error('rounded budgets');
}
return {cases,ratios};

};
const A=a(),B=b(),C=c(),D=d();
function assert(x){if(!x) throw Error('replay');}
assert(A.models===1288&&A.mins.join()==='32,32,40'&&A.coupling===73732);
assert(B.models===167440&&B.mins.join()==='64,64,80'&&C.reversed===6680&&D.cases===20);
console.log(JSON.stringify({A,B,C,D}));
