const crossSeen=new Set();
function cross(G,X){
 const key=String(X);if(crossSeen.has(key))return;crossSeen.add(key);
 const n=G.length,F=Array(1<<n).fill(0n);F[0]=1n;
 const P=new Uint8Array(1<<n);for(let i=1;i<P.length;i++)P[i]=P[i>>1]+(i&1);
 for(let m=0;m<F.length-1;m++)for(let j=0;j<n;j++)if(!(m>>j&1)){
   const a=BigInt(G[P[m]][j]);F[m|1<<j]+=F[m]*a*(P[m>>(j+1)]&1?-1n:1n);
 }
 if(F[F.length-1]!==X)throw Error('determinant mismatch');
}function det(g) {
let a=g.map(r=>r.map(BigInt)),q=1n,sg=1n,n=a.length;
for(let k=0;k<n-1;k++){let j=k;while(j<n&&!a[j][k])j++;if(j===n)return 0n;if(j!==k){[a[k],a[j]]=[a[j],a[k]];sg=-sg;}
 const p=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(p*a[i][j]-a[i][k]*a[k][j])/q;q=p;}
return a[n-1][n-1]*sg;
}
const isqrt=(a)=>{if(a===0n)return 0n;let x=1n<<BigInt(Math.ceil(a.toString(2).length/2));for(;;){let y=(x+a/x)/2n;if(y>=x)return x;x=y;}};
const A=[[5,6,4,3,8,9,1,2,7,10],[8,4,9,1,7,3,6,5,10,2],[9,2,5,10,3,8,7,1,6,4],[10,9,3,6,2,1,4,7,5,8],[1,10,2,7,6,5,8,4,9,3],[3,5,8,2,1,7,10,6,4,9],[6,8,7,5,4,10,2,9,3,1],[2,1,6,9,5,4,3,10,8,7],[7,3,1,4,10,6,9,8,2,5],[4,7,10,8,9,2,5,3,1,6]];
function run(){
const d=Array(10).fill(3),E=Array.from({length:10},()=>Array(10).fill(0));
let num=0,zeros=0;const U=new Set;
function edge(i,j,t){E[i][j]=E[j][i]=t;d[i]-=2*t-1;d[j]-=2*t-1;}
for(let j=1;j<=3;j++)edge(0,j,1);
function rec(i){if(i===10){num++;
 const G=E.map((r,j)=>r.map((e,k)=>e+293+(j===k?92:0)));
 const X=det(G);cross(G,X);U.add(String(X));const z=isqrt(X);if(z*z===X)zeros++;return;}
 if(!d[i]){rec(i+1);return;}
 function choose(j){if(!d[i]){rec(i+1);return;}
 for(let k=j;k<10;k++)if(d[k]>0){edge(i,k,1);choose(k+1);edge(i,k,0);}
 }choose(i+1);
}
rec(1);return {num,zeros,values:[...U]};}

function generic(edges,t){
const d=Array(10).fill(3),E=Array.from({length:10},()=>Array(10).fill(0));
let num=0,zeros=0;const U=new Set;
function edge(i,j,t){E[i][j]+=t;E[j][i]+=t;d[i]-=t;d[j]-=t;}
for(const [i,j,x] of edges)edge(i,j,x);
function residual(i){if(i===10){num++;
 const G=E.map((r,j)=>r.map((e,k)=>e+293+(j===k?92:0)));
 const X=det(G);cross(G,X);U.add(String(X));const z=isqrt(X);if(z*z===X)zeros++;return;}
 if(!d[i]){residual(i+1);return;}
 function choose(j){if(!d[i]){residual(i+1);return;}
 for(let k=j;k<10;k++)if(d[k]>0){edge(i,k,1);choose(k+1);edge(i,k,-1);}
 }choose(i+1);
}
function connect(j,lo){
 if(j===10){if(d.slice(0,t).every(x=>x===0))residual(t);return;}
 for(let k=0;k<t;k++)if(d[k]>10-j)return;
 for(let a=lo;a<1<<t;a++){
 let q=0,good=true;for(let i=0;i<t;i++)if(a>>i&1){q++;if(d[i]<=0)good=false;}
 if(q>d[j]||!good)continue;
 for(let i=0;i<t;i++)if(a>>i&1)edge(i,j,1);
 connect(j+1,a);
 for(let i=0;i<t;i++)if(a>>i&1)edge(i,j,-1);
 }
}
const middle=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)if(!E[i][j])middle.push([i,j]);
function inner(k){if(k===middle.length){connect(t,0);return;}inner(k+1);const [i,j]=middle[k];if(d[i]>0&&d[j]>0){edge(i,j,1);inner(k+1);edge(i,j,-1);}}inner(0);
return {edges,num,zeros,values:U.size};}

const schemes=[[3,[[0,1],[0,2],[1,2]]],[4,[[0,1],[0,2],[0,3]]],[4,[[0,1],[1,2],[2,3]]],[5,[[0,1],[0,2],[3,4]]],[6,[[0,1],[2,3],[4,5]]]];
const rows=[ [run()], [generic([[0,1,2]],2),generic([[0,1,-1]],2)], [3,4].flatMap(t=>[[2,2],[2,-1],[-1,-1]].map(([x,y])=>generic([[0,1,x],t===3?[0,2,y]:[2,3,y]],t))), [generic([[0,1,3]],2),generic([[0,1,-2]],2)] ];
for(const [t,e] of schemes)for(let k=0;k<8;k++)rows[3].push(generic(e.map(([x,y],j)=>[x,y,k>>j&1?2:-1]),t));
function certify(rows,variance,expected){
 if(det(A)!==36990043200n||A.some(r=>new Set(r).size!==10)||A[0].some((_,j)=>new Set(A.map(r=>r[j])).size!==10))throw Error('seed');
 const cases=rows.map(s=>s.reduce((a,x)=>a+x.num,0));
 if(rows.some(r=>r.some(x=>x.zeros)))throw Error('square Gram determinant');
 const Q=1000000n,i=isqrt(variance*Q*Q/72n),p=275n*Q;
 const N=55n*55n*(p+24n*i)*(p-3n*i)**8n,B=(3n*Q)**9n;
 const upper=isqrt(N/B)/55n*55n;
 if(upper!==expected)throw Error('bound');
 console.log(JSON.stringify({cases,crossCheckedDistinct:crossSeen.size,variance:String(variance),upper:String(upper)}));}
certify(rows,36n,37141975365n);
