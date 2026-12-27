const store=(k,v)=>console.log(JSON.stringify({key:k,value:v})); const notify=x=>console.log(JSON.stringify(x));

function bin(n,r){if(r<0||r>n)return 0n;let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
let out=[];for(let k=0;k<=10;k++){let n=2*k,H=Array.from({length:k+1},()=>Array.from({length:n+1},(_,m)=>new Uint32Array(m+1))),p=new Uint8Array(n+1),rows=new Uint32Array(k+1),paths=0,visits=0;
function f(i,u,d,h,F){if(i===n){paths++;rows[F]++;for(let m=0;m<=n;m++)for(let j=0;j+m<=n;j++){H[F][m][p[j+m]-p[j]]++;visits++}return}if(u<k){p[i+1]=d;f(i+1,u+1,d,h+1,F+(h<0))}if(d<k){p[i+1]=d+1;f(i+1,u,d+1,h-1,F)}}f(0,0,0,0,0);let tests=0;for(let h=0;h<=k;h++){if(BigInt(rows[h])*BigInt(k+1)!==bin(n,k))throw Error("CF");for(let m=0;m<=n;m++)for(let l=0;l<=m;l++){let v=BigInt(n-m+1)*bin(m,l)*bin(n-m,k-l);if(BigInt(H[h][m][l])*BigInt(k+1)!==v)throw Error(JSON.stringify({k,h,m,l,v:String(v),actual:H[h][m][l]}));tests++}}
out.push({k,paths,visits,tests});notify(out.at(-1))}
store("DW1000literal",out);console.log(JSON.stringify(out));
