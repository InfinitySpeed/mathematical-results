function reps(n){let pairs=[],ix=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=pairs.length;pairs.push([i,j]);}
const seen=new Uint8Array(2**pairs.length),ans=[];let perms=[];
function go(p,r){if(!r){perms.push(p.map((q,i)=>q));return;}for(let i=0;i<n;i++)if(r>>i&1)go([...p,i],r^(1<<i));}go([],2**n-1);
function conn(a,c){let s=1,old=0;while(old!==s){old=s;for(let i=0;i<n;i++)if(s>>i&1)s|=c?(2**n-1)^(1<<i)^a[i]:a[i];}return s===2**n-1;}
for(let m=0;m<seen.length;m++){if(seen[m])continue;let a=Array(n).fill(0),d=Array(n).fill(0),e=[];for(let j=0;j<pairs.length;j++)if(m>>j&1){const[i,k]=pairs[j];d[i]++;d[k]++;a[i]|=1<<k;a[k]|=1<<i;e.push([i,k]);}if(Math.max(...d)>3||Math.min(...d)<Math.max(1,n-5)||!conn(a,0)||!conn(a,1))continue;let orbit=0;for(const p of perms){let s=0;for(const [i,j] of e)s|=1<<ix[p[i]][p[j]];if(!seen[s]){orbit++;seen[s]=1;}}ans.push({m,a,d,orbit});}return ans;}
function lp(A,b,c){const m=b.length,n=c.length,E=1e-8,D=Array.from({length:m+2},()=>Array(n+2).fill(0)),B=[],N=[];
for(let i=0;i<m;i++){for(let j=0;j<n;j++)D[i][j]=A[i][j];B[i]=n+i;D[i][n]=-1;D[i][n+1]=b[i]}for(let j=0;j<n;j++){N[j]=j;D[m][j]=-c[j]}N[n]=-1;D[m+1][n]=1;
function pivot(r,s){const v=D[r][s];for(let i=0;i<m+2;i++)if(i!==r)for(let j=0;j<n+2;j++)if(j!==s)D[i][j]-=D[r][j]*D[i][s]/v;for(let j=0;j<n+2;j++)if(j!==s)D[r][j]/=v;for(let i=0;i<m+2;i++)if(i!==r)D[i][s]/=-v;D[r][s]=1/v;[B[r],N[s]]=[N[s],B[r]];}
function run(p){let k=p===1?m+1:m;for(let i=0;i<2000;i++){let s=-1;for(let j=0;j<=n;j++)if(!(p===2&&N[j]===-1)&&(s<0||D[k][j]<D[k][s]-E||Math.abs(D[k][j]-D[k][s])<=E&&N[j]<N[s]))s=j;if(D[k][s]>=-E)return true;let r=-1;for(let j=0;j<m;j++)if(D[j][s]>E&&(r<0||D[j][n+1]/D[j][s]<D[r][n+1]/D[r][s]-E||Math.abs(D[j][n+1]/D[j][s]-D[r][n+1]/D[r][s])<=E&&B[j]<B[r]))r=j;if(r<0)return false;pivot(r,s)}throw Error("iteration");}
let r=b.indexOf(Math.min(...b));if(D[r][n+1]<-E){pivot(r,n);if(!run(1)||D[m+1][n+1]<-E)return null;r=B.indexOf(-1);if(r>=0){let s=0;for(let j=1;j<=n;j++)if(D[r][j]<D[r][s]-E||Math.abs(D[r][j]-D[r][s])<=E&&N[j]<N[s])s=j;pivot(r,s);}}if(!run(2))throw Error("unbounded");
const x=Array(n).fill(0);for(let i=0;i<m;i++)if(B[i]<n)x[B[i]]=D[i][n+1];return {x,value:D[m][n+1]};}
function matrix(a,t,e=0){const n=a.length,A=[],b=[];function add(x,y,z){A.push([...x,y,z]);b.push(0);}for(let i=0;i<n;i++){add(Array.from({length:n},(_,j)=>-Number(i===j||Boolean(a[i]>>j&1))),1,0);add(Array.from({length:n},(_,j)=>-Number(i===j||!Boolean(a[i]>>j&1))),0,1);}A.push([...Array(n).fill(1),0,0]);b.push(1);
A.push([...Array(n).fill(0),-1,0],[...Array(n).fill(0),0,-1]);b.push(-t,-.6);
return {A,b,c:[...Array(n).fill(0),9,4]};}
function run(){let all={};for(let n=4;n<=7;n++){const q=reps(n);let results=q.map(g=>{const{A,b,c}=matrix(g.a,.5);return [g,lp(A,b,c)];}).filter(x=>x[1]).sort((a,b)=>b[1].value-a[1].value);all[n]={count:q.length,label:q.reduce((s,x)=>s+x.orbit,0),feasible:results.length,top:results.slice(0,6)};}return all;}
function matMargin(a){const {A,b}=matrix(a,0);const n=a.length;const L=A.map((r,i)=>[...r,Number(i===2*n+1||i===2*n+2)]);const K=b.slice();K[2*n+1]=.5;K[2*n+2]=.4;return {A:L,b:K,c:[...Array(n+2).fill(0),1]};}
function dual({A,b,c}){return lp(c.map((_,j)=>A.map(r=>-r[j])),c.map(x=>-x),b.map(x=>-x));}
function frac(x){for(let q=1;q<=10000;q++){let p=Math.round(x*q);if(Math.abs(x-p/q)<1e-8)return [p,q];}throw Error("rationalization");}
function cert(){const out={};for(let n=4;n<=7;n++){out[n]=reps(n).map(g=>{const M=matrix(g.a,.5), a=n===7&&g.m===44280?dual(M):null, kind=a?"orange":"margin", sys=a?M:matMargin(g.a), sol=a??dual(sys);if(!sol)throw Error("no feasible dual");return {m:g.m,orbit:g.orbit,kind,y:sol.x.map(frac),v:frac(-sol.value)};});}return out; }
function intervals(){let out=[];for(const g of reps(7))for(const a of [.5,.501,.505,.51,23/45]){const M=matrix(g.a,a),c=M.c.map((v,i)=>i===8?1:0),p=lp(M.A,M.b,c);if(p&&p.value>.60000001)out.push([g.m,a,p.value,p.x.map(frac)]);}return out;}
console.log(JSON.stringify(cert()));
