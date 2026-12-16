function check(x,s){if(!x)throw Error(s);}
function opt(A){const loc=new Map(A.map((x,i)=>[x,i])), bad=new Set();for(let i=0;i<A.length;i++)for(let j=i;j<A.length;j++){let k=loc.get(A[i]+A[j]);if(k!==undefined)bad.add((1<<i)|(1<<j)|(1<<k));}
 const E=[...bad].sort((a,b)=>a-b),memo=new Map();
 function size(m){let k=0;while(m){m&=m-1;k++;}return k;}
 function run(m){if(memo.has(m))return memo.get(m);let e=E.find(e=>(e&m)===e);if(!e)return size(m);let k=0;while(e){let z=e&-e;e^=z;k=Math.max(k,run(m^z));}memo.set(m,k);return k;}
 return run((1<<A.length)-1);
}
function predict(n,J){if(n===1)return J.length;let S=0,t=0,last=-2;for(let j of J){if(j!==last+1){S+=Math.ceil(t/2);t=0;}t++;last=j;}S+=Math.ceil(t/2);return (n>>1)*J.length+(n%2?S:0);}
let num=0,controls=0;
for(let n=1;n<=8;n++)for(let s=1;s<32;s++){
 let J=[0,1,2,3,4].filter(i=>s>>i&1);if(n*J.length>25)continue;
 let L=J.flatMap(j=>Array.from({length:n},(_,i)=>2n**BigInt(i)*3n**BigInt(j)));check(opt(L)===predict(n,J),"grid optimum");num++;
}
for(let s=1;s<16;s++){
 let J=[0,1,2,3].filter(i=>s>>i&1),L=J.flatMap(j=>[0,1,2,6,7,8].map(i=>2n**BigInt(i)*3n**BigInt(j)));
 check(opt(L)===2*predict(3,J),"separated grid");controls++;
}
console.log(JSON.stringify({literalGrids:num,separated:controls}));
