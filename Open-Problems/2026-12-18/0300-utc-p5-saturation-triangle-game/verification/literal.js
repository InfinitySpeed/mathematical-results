
let out=[];
for(let n=1;n<=7;n++){
 const K=Array.from({length:n},()=>Array(n).fill(0));let len=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K[i][j]=K[j][i]=1<<len++;
 const paths=new Set, tris=[];function go(S,M){if(S.length===5){paths.add(M);return}for(let a=0;a<n;a++)if(!S.includes(a))go([...S,a],M|(S.length?K[a][S.at(-1)]:0));}go([],0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)tris.push(K[i][j]|K[i][k]|K[j][k]);
 const p=[...paths], mem=new Map;function f(m){if(mem.has(m))return mem.get(m);let a=-1,b=1e9;for(let k=0;k<len;k++)if(!(m>>k&1)){let z=m|1<<k;if(p.some(x=>(x&z)===x))continue;let [c,d]=f(z);a=Math.max(a,d);b=Math.min(b,c);}if(a<0)a=b=tris.filter(t=>(t&m)===t).length;let z=[a,b];mem.set(m,z);return z;}
 out.push([n,f(0),mem.size]);
}console.log(JSON.stringify(out));