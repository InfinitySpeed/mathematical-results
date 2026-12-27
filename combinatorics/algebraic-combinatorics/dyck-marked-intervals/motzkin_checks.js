const store=(k,v)=>console.log(JSON.stringify({key:k,value:v})); const notify=x=>console.log(JSON.stringify(x));

function bin(n,r){if(r<0||r>n)return 0n;let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function test(k,H,colors){let c=colors,N=c.reduce((a,b)=>a+b),T=[1,1,-1,-1,0,0],tests=0,paths=0,visits=0,P=Array.from({length:N+1},()=>new Uint8Array(c.length)),remain=c.slice(),counts=Array.from({length:k+1},()=>new Map()),words=Array(k+1).fill(0);
function f(i,height,h){if(i===N){words[h]++;paths++;for(let a=0;a<=N;a++)for(let b=a;b<=N;b++){let key=b-a+":"+c.map((_,j)=>P[b][j]-P[a][j]).join(",");counts[h].set(key,(counts[h].get(key)||0)+1);visits++}return}for(let j=0;j<c.length;j++)if(remain[j]){remain[j]--;P[i+1].set(P[i]);P[i+1][j]++;f(i+1,height+T[j],h+(T[j]===1&&height<0));remain[j]++}}
f(0,0,0);for(let h=0;h<=k;h++){let expect=BigInt(words[h]);function check(t,M){if(t===c.length){let m=M.reduce((a,b)=>a+b),lhs=BigInt(counts[h].get(m+":"+M.join(","))||0)*bin(N,m),rhs=expect*BigInt(N-m+1)*M.reduce((s,x,j)=>s*bin(c[j],x),1n);if(lhs!==rhs)throw Error(JSON.stringify({k,H,c,h,M,lhs:String(lhs),rhs:String(rhs)}));tests++;return}for(let i=0;i<=c[t];i++)check(t+1,M.concat(i))}check(0,[])}
return {k,H,colors,tests,paths,visits}}
let out=[];for(let k=0;k<=4;k++)for(let H=0;H<=5;H++){out.push(test(k,H,[k,0,k,0,H,0]));if(k>=1&&2*k+H<=10&&H>=1)out.push(test(k,H,[k-1,1,k-1,1,H-1,1]));notify(out.at(-1))}store("DW1000motzkin",out);console.log(JSON.stringify(out));
