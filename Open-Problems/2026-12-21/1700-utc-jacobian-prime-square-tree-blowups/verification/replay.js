// Run with Node.js. The literal verifier uses a Bareiss reduction of the full reduced Laplacian.\nconsole.log((()=>{\n
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
function formula(E,A,c){
 const m=A.length;if(m===1)return A[0]<=2?1:A[0];
 const d=Array(m).fill(0),D=A.map((x,i)=>x*c[i]);
 for(const [i,j] of E){d[i]++;d[j]++;D[i]+=A[j];D[j]+=A[i]}
 let z=1n;
 for(let i=0;i<m;i++)if(A[i]>1)z=lcm(z,BigInt(D[i]*(d[i]===1?1:A[i])));
 for(let [i,j] of E){
  const a=BigInt(A[i]),b=BigInt(A[j]),u=BigInt(D[i]),v=BigInt(D[j]), num=u*v-(d[i]===1&&a>1n?b*v:0n)-(d[j]===1&&b>1n?a*u:0n),den=a*b*u*v;
  z=lcm(z,den/gcd(num,den));
 }
 return Number(z);
}
function literal(E,A,c){
 let off=[0];for(let a of A)off.push(off.at(-1)+a);
 let n=off.at(-1)-1;
 let M=Array.from({length:n},(_,i)=>Array.from({length:2*n},(_,j)=>j===i+n?1n:0n));
 function edge(i,j){if(i<n)M[i][i]++;if(j<n)M[j][j]++;if(i<n&&j<n){M[i][j]--;M[j][i]--;}}
 for(let [a,b] of E)for(let i=off[a];i<off[a+1];i++)for(let j=off[b];j<off[b+1];j++)edge(i,j);
 for(let a=0;a<A.length;a++)if(c[a])for(let i=off[a];i<off[a+1];i++)for(let j=off[a];j<i;j++)edge(i,j);
 let p=1n;
 for(let k=0;k<n-1;k++){
  const w=M[k][k];if(w===0n)throw Error('singular');for(let i=k+1;i<n;i++){
   for(let j=k+1;j<2*n;j++){const v=M[i][j]*w-M[i][k]*M[k][j];if(v%p!==0n)throw Error('division');M[i][j]=v/p;} M[i][k]=0n;
  }
  p=w;
 }
 let determinant=M[n-1][n-1],z=1n;
 for(let a=0;a<n;a++){
  let y=Array(n).fill(0n);
  for(let i=n-1;i>=0;i--){
   let x=M[i][a+n]*determinant;for(let j=i+1;j<n;j++)x-=M[i][j]*y[j];
   if(x%M[i][i])throw Error('nonintegral adjugate');y[i]=x/M[i][i];z=lcm(z,determinant/gcd(y[i],determinant));
  }
 }
 return Number(z);
}
const trees=[[[0,1]],[[0,1],[1,2]],[[0,1],[1,2],[2,3]],[[0,1],[0,2],[0,3]],[[0,1],[1,2],[2,3],[3,4]],[[0,1],[0,2],[0,3],[3,4]],[[0,1],[0,2],[0,3],[0,4]]];let n=0;
for(const E of trees){
 const v=E.length+1, A=Array(v).fill(1),c=Array(v).fill(0);
 function rec(j){if(j===v){const x=formula(E,A,c),y=literal(E,A,c);if(x!==y)throw Error(JSON.stringify({E,A,c,x,y}));n++;return;}
 for(let a=1;a<=(v>4?2:3);a++)for(let k=0;k<=(a===1?0:1);k++){A[j]=a;c[j]=k;rec(j+1);}}
 rec(0);
}
let ex=0;
for(let k=3;k<=10;k++){
 const E=Array.from({length:k-1},(_,i)=>[i,i+1]);const A=Array(k).fill(3),c=Array(k).fill(0);
 for(let i=0;i<k;i++){let b=(i===0||i===k-1)?2:1;while(b--){E.push([i,A.length]);A.push(3);c.push(0);}}
 if(formula(E,A,c)!==27||literal(E,A,c)!==27)throw Error("family");ex++;
}

let char=0, below=0;
for(const E of trees.slice(2)){
 const v=E.length+1, deg=Array(v).fill(0);
 for(const [a,b] of E){deg[a]++;deg[b]++;}
 if(deg.filter(x=>x>=2).length<2)continue;
 const A=Array(v),c=Array(v);
 function visit(i){
  if(i<v){
   for(const a of deg[i]>1?[2,3,5]:[1,2,3,6])for(const x of a===1?[0]:[0,1]){A[i]=a;c[i]=x;visit(i+1);}
   return;
  }
  const m=formula(E,A,c);
  if(m%2){below++;if(m<27)throw Error('odd threshold');}
  const predict=deg.every((d,i)=>d===1||(A[i]===3&&(c[i]*A[i]+E.filter(e=>e.includes(i)).reduce((acc,e)=>acc+A[e[0]===i?e[1]:e[0]],0))===9))
    && deg.every((d,i)=>d!==1||c[i]===0||A[i]===6);
  if((m===27)!==predict)throw Error('classification 27');
  char++;
 }
 visit(0);
}
return {exact_laplacian_comparisons:n,family_sizes:ex,threshold_profile_checks:char,odd_profiles:below};
\n})());\n