function C(n,d){let a=[];for(let m=0;m<1<<n;m++){let k=0;for(let i=0;i<n;i++)k+=(m>>i)&1;if(k===d)a.push(m)}return a}
let r={graphs:0,qualified:0,cutTests:0,perfect:0,near:0,nonregular:0};
for(let a=2;a<=4;a++)for(let b=2;b<=5;b++)for(let d=1;d<=Math.min(4,b);d++){
 let choices=C(b,d),A=[];
 function visit(){if(A.length<a){for(let m of choices){A.push(m);visit();A.pop()}return}r.graphs++;
  let E=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(A[i]>>j&1)E.push([i,a+j]);let n=a+b;
  for(let S=1;S<1<<(n-1);S++){r.cutTests++;let c=0;for(let [x,y] of E)if((S>>x&1)!==(S>>y&1))c++;if(c<d)return}
  r.qualified++;let deg=Array(b).fill(0);for(let m of A)for(let j=0;j<b;j++)if(m>>j&1)deg[j]++;if(deg.some(x=>x!==d))r.nonregular++;
  function match(V){if(!V)return true;let x=31-Math.clz32(V&-V);V^=1<<x;for(let y=0;y<a;y++)if((V>>y&1)&&(A[x]&A[y])&&match(V^(1<<y)))return true;return false}
  if(a%2){for(let x=0;x<a;x++)if(!match(((1<<a)-1)^(1<<x)))throw Error("not factor critical");r.near++}
  else{if(!match((1<<a)-1))throw Error("not perfect");r.perfect++}
 }
 visit();
}
console.log(JSON.stringify(r));