const exact=(A,B,nums)=>{
const l=A.length,N=Math.max(...nums),X=parseInt(A,2),Y=parseInt(B,2),mask=(1<<l)-1, out={};
for(let n of nums){
 const F=Array(n+1).fill(0);function dfs(i,last,d,k){if(i===n){F[k]+=Math.sign(d);return;}for(let j=0;j<2;j++){const w=((last<<1)|j)&mask;dfs(i+1,w,d+(i+1>=l?Number(w===Y)-Number(w===X):0),k+j);}}dfs(0,0,0,0);
 const L=[...new Set(["",...A.split("").map((_,i)=>A.slice(0,i)),...B.split("").map((_,i)=>B.slice(0,i))])];
 const D=new Map([["0,0,0",1]]);
 let S=D;
 for(let h=0;h<n;h++){let R=new Map;for(let [key,v] of S){let [i,d,k]=key.split(",").map(Number);
 for(let j=0;j<2;j++){let t=L[i]+j,g=d+Number(t.endsWith(B))-Number(t.endsWith(A)),p=0;
 for(let u=0;u<L.length;u++)if(L[u].length>L[p].length&&t.endsWith(L[u]))p=u;
 const r=[p,g,k+j].join(",");R.set(r,(R.get(r)??0)+v);}}
 S=R;}
 const G=Array(n+1).fill(0);for(const [key,v] of S){let [,d,k]=key.split(",").map(Number);G[k]+=Math.sign(d)*v;}
 if(F.some((x,i)=>x!==G[i]))throw Error("different");
 let exp=F.reduce((z,c,k)=>z+BigInt(c)*11n**BigInt(k)*39n**BigInt(n-k),0n);
 out[n]={c:F,num:exp.toString()};
}
return out;
};
const interval=(data)=>{
const D=100000n;
function coeff(F,a,b){const n=F.length-1,R=Array(n+1).fill(0n);for(let k=0;k<=n;k++)if(F[k]){
 let L=[BigInt(F[k])];for(let j=0;j<n;j++){let c=j<k?a:D-a,d=j<k?b:D-b;let T=Array(L.length+1).fill(0n);L.forEach((v,i)=>{T[i]+=v*c;T[i+1]+=v*d;});L=T;}
 L.forEach((v,i)=>R[i]+=v);}
 return R;
}
const ok=(a,b)=>[16,18,22].every(n=>coeff(data[n].c,a,b).every(c=>n===18?c<0n:c>0n));
let a=22000n,b=22000n;
while(a>0n&&ok(a-1n,b))a--;
while(b<D&&ok(a,b+1n))b++;
let out={bounds:[String(a),String(b)],signs:[16,18,22].map(n=>[n,coeff(data[n].c,a,b).map(x=>x<0n?"-":"+").join("")])};return out;
};
const z=exact('0000110000','0010000001',[16,17,18,19,20,21,22,23]);
console.log(JSON.stringify({z,interval:interval(z)},null,2));
