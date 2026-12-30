const mod=(x,n)=>(x%n+n)%n;
function factors(n){let out=[];for(let p=2;p*p<=n;p++)if(n%p===0){let q=1;while(n%p===0){n/=p;q*=p}out.push(q)}if(n>1)out.push(n);return out}
function crt(qs,xs){let N=qs.reduce((a,b)=>a*b,1),x=0;for(let i=0;i<qs.length;i++){let q=qs[i],m=N/q,k=1;while(m*k%q!==1)k++;x+=m*k*xs[i]}return mod(x,N)}
function signs(qs){let out=[];for(let m=0;m<1<<qs.length;m++){let s=qs.map((q,i)=>(m>>i&1)?1:-1);out.push(s)}return out}
function label(n,qs,as,mode){let Q=qs.find(q=>q%4===0),U=[],V=[];
if(mode==="separate"){for(let i=0;i<n;i++){let w=1,u=0,v=0;for(let j=0;j<qs.length;j++){let q=qs[j];u+=w*(i%q);v+=w*mod(i+as[j],q);w*=q}U.push(2*u-(2*n-1));V.push(2*n-1-2*v)}}
else{let T=n/Q,k=qs.indexOf(Q),e=as[k],u0=Array(Q),w0=Array(Q),h=0;for(let j=0;j<Q;j++)if(j%4===0||j%4===3){u0[j]=4*h+3;w0[j]=-(4*h+1);let l=mod(1-j,Q);u0[l]=-u0[j];w0[l]=-w0[j];h++}let others=qs.filter(q=>q!==Q),sig=as.filter((_,j)=>j!==k);function f(q,i){let j=mod(i-(q+1)/2,q);return j<=(q-1)/2?j:j-q}for(let i=0;i<n;i++){let w=1,u=0,v=0;for(let j=0;j<others.length;j++){let q=others[j];u+=w*f(q,i);v+=w*f(q,i+sig[j]);w*=q}U.push(T*u0[i%Q]+2*u);V.push(T*w0[mod(i+e,Q)]-2*v)}}return[U,V]}
function check(n,a,r,U,V){let seen=new Set([...U,...V]);if(seen.size!==2*n||[...seen].some(x=>Math.abs(x)>2*n-1||x%2===0))throw Error("bijection");let L=[...U,...V],map=new Map(L.map((x,j)=>[x,j])),rev=L.map(x=>map.get(-x));let valid=true;
function neighbors(j){if(j<n)return [mod(j-1,n),mod(j+1,n),n+j,n+mod(j-a,n)];let i=j-n;return[n+mod(i-r,n),n+mod(i+r,n),i,mod(i+a,n)]}
for(let j=0;j<2*n;j++){let ns=neighbors(j);if(new Set(ns).size!==4||ns.includes(j))throw Error("invalid graph");if(ns.reduce((s,k)=>s+L[k],0)!==0)throw Error("sum");if(ns.some(k=>!neighbors(rev[j]).includes(rev[k])))valid=false}return valid}
let cases=0,reflect=0,verts=0,both=0;
for(let n=3;n<=750;n++){let qs=factors(n),S=signs(qs),done=new Set;for(let as of S)for(let rs of S){let a=crt(qs,as.map(x=>2*x)),r=crt(qs,rs);if(!a||!r||2*r===n||done.has(a+","+r))continue;done.add(a+","+r);let [U,V]=label(n,qs,as,"separate"),actual=check(n,a,r,U,V),expect=r===1||r===n-1;if(actual!==expect)throw Error("separate reversal");cases++;verts+=2*n;if(n%4===0){let [U,V]=label(n,qs,as,"reflect");if(!check(n,a,r,U,V))throw Error("reflection reversal");reflect++;verts+=2*n;if(!actual)both++}}}
console.log({cases,reflect,verts,both});
