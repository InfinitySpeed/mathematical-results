
let cases=0,positions=0;
function mis(A){let n=A.length,R=new Int8Array(1<<n);return function g(U){if(!U)return true;if(R[U])return R[U]>0;for(let x of A){let V=U&~x;if(V!==U&&!g(V)){R[U]=1;return true}}R[U]=-1;return false}}
for(let n=1;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);for(let m=0;m<(1<<E.length);m++){let A=Array.from({length:n},(_,i)=>1<<i);for(let j=0;j<E.length;j++)if(m>>j&1){let [a,b]=E[j];A[a]|=1<<b;A[b]|=1<<a;}let P=(1<<n)-1,z=1<<n, f=mis(A),g=mis([...A.map(a=>a|z),P|z]);if(f(P)!==g(P|z))throw ['initial',A];for(let u=0;u<=P;u++){if(f(u)!==g(u))throw ['after',A,u];positions++}cases++}}
console.log(JSON.stringify({cases,positions}));
