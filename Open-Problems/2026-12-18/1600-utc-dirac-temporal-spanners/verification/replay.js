function solve(){
function mk(n,f){const G=Array.from({length:n},()=>Array(n).fill(false));for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)G[u][v]=G[v][u]=f(u,v);return G;}
function degree(G){return Math.min(...G.map(r=>r.filter(Boolean).length));}
function pairCore(A,B){const n=A.length;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){let z=-1,w=-1;for(let v=0;v<n;v++){if(A[x][v]&&B[y][v]){if(z<0)z=v;else if(z===w)z=v;}if(B[x][v]&&A[y][v]){if(w<0||w===z&&v!==z)w=v;}if(z>=0&&w>=0&&z!==w)return [x,z,y,w];}}return null;}
function four(A,B){const n=A.length;for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(y!==x)for(let z=0;z<n;z++)if(z!==x&&z!==y&&A[x][y]&&B[y][z])for(let w=0;w<n;w++)if(w!==x&&w!==y&&w!==z&&A[z][w]&&B[w][x])return [x,y,z,w];return null;}
function spanner(G){const n=G[0].length,C=pairCore(G[2],G[3]);if(!C)return null;let [a,b,c,d]=C;let E=[[a,b,2],[c,d,2],[b,c,3],[d,a,3]];
for(const [near,far] of [[1,0],[4,5]]){let R=new Set(C);for(let v=0;v<n;v++)if(!R.has(v)){const root=C.find(u=>G[near][u][v]);if(root!==undefined){R.add(v);E.push([v,root,near]);}}
for(let v=0;v<n;v++)if(!R.has(v)){const anchor=[...R].find(u=>G[far][v][u]);if(anchor===undefined)return null;E.push([v,anchor,far]);}}return E;}
function verify(G,E){const n=G[0].length;if(!E||E.length!==2*n-4||new Set(E.map(([x,y,t])=>[Math.min(x,y),Math.max(x,y),t].join())).size!==E.length||E.some(([x,y,t])=>!G[t][x][y]))return false;
for(let i=0;i<n;i++){let reached=new Set([i]);for(let t=0;t<6;t++){let S=new Set(reached);for(const [x,y,s] of E)if(t===s){if(reached.has(x))S.add(y);if(reached.has(y))S.add(x);}reached=S;}if(reached.size!==n)return false;}return true;}
let seed=12392811;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/2**32;}
function perm(n){const p=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=Math.floor(rand()*(i+1));[p[i],p[j]]=[p[j],p[i]];}return p;}
function family(n,d,i){let p=perm(n);return mk(n,(a,b)=>{a=p[a];b=p[b];let k=(a-b+n)%n;if(i%3===0)return (a<Math.floor(n/2))!==(b<Math.floor(n/2)) || Math.min(k,n-k)<=Math.max(0,d-Math.floor(n/2));if(i%3===1)return Math.min(k,n-k)<=Math.ceil(d/2);return (a%2===b%2)||Math.min(k,n-k)<=Math.max(1,Math.ceil((d-Math.floor(n/2)+1)/2));});}
let small={}, asymmetric=0,example5=null, example7=null;for(let n=4;n<=5;n++){let S=[];for(let mask=0;mask<(1<<(n*(n-1)/2));mask++){let i=0;let G=mk(n,()=>Boolean(mask&(1<<i++)));S.push([mask,G,degree(G)]);}
let c=0;for(const [am,A,da] of S)for(const [bm,B,db] of S){if(da+db<n-1)continue;let x=!!pairCore(A,B),y=!!four(A,B);if(x!==y)throw Error("core mismatch");if(da+db>=n&&Math.min(da,db)>=2){if(!x)throw Error("core fails");asymmetric++;}else if(!x&&!example5&&n===5&&da>=2&&db>=2)example5=[am,bm,da,db];c++;}small[n]=c;}
let total=0, unequal=0,tight=0;for(let n=6;n<=37;n++)for(let it=0;it<75;it++){let lo=Math.floor(n/2),hi=n-lo,G=Array.from({length:6},(_,t)=>family(n,t%2?lo:hi,it+t));if(it%5===0)G=G.map((A,t)=>mk(n,(u,v)=>A[u][v]||rand()<.33));let d=G.map(degree);if(d[0]+d[1]<n-1||d[2]+d[3]<n||d[4]+d[5]<n-1)continue;if(!verify(G,spanner(G)))throw Error("strict spanner fails "+JSON.stringify({n,d}));if(d[2]!==d[3])unequal++;if(d[2]+d[3]===n)tight++;total++;}
let oddTrial=0,oddFailure=0,oddSpans=0;for(let n=7;n<=23;n+=2)for(let it=0;it<220;it++){const m=n>>1,A=family(n,m,it),B=family(n,m,it+1+(it%4));if(degree(A)<m||degree(B)<m)continue;const x=pairCore(A,B),y=four(A,B);if(!!x!==!!y)throw Error("odd check mismatch");oddTrial++;if(!x){oddFailure++;if(!example7)example7={n,it};}
const G=Array.from({length:6},(_,t)=>family(n,m,it+t));G[2]=A;G[3]=B;if(G.every(F=>degree(F)>=m)){if(!verify(G,spanner(G)))throw Error("odd span");oddSpans++;}}
let c5seq=0,c5ok=0;const ed=[[0,1],[1,2],[2,3],[3,4],[4,0]];
for(let mask=0;mask<5**6;mask++){c5seq++;let k=mask,R=[1,2,4,8,16];for(let t=0;t<6;t++){let [a,b]=ed[k%5];k=Math.floor(k/5);R[a]=R[b]=R[a]|R[b];}if(R.every(v=>v===31))c5ok++;}
if(c5ok!==0)throw Error("five-cycle lower");
return {c5seq,c5ok,oddSpans,small,asymmetric,example5,total,unequal,tight,oddTrial,oddFailure,example7};}
console.log(JSON.stringify(solve()));
