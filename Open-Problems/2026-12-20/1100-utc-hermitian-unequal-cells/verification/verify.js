"use strict";
// Usage: node verification/verify.js. BigInt portions are exact; Jacobi controls are supplementary.
const emit=console.log;
const assert=(x,m)=>{if(!x)throw Error(m)};
function eig(a,b,c,d,e,l,v,s,t){
 const w=[a,b,c,d], dim=8, R=Array.from({length:dim},()=>Array(dim).fill(0));
 let Z=[t/2,Math.sqrt(4-t*t)/2], H=[Z[0],-Z[1]];
 const W=j=>j===2?Z:j===3?H:[j,0]; 
 const put=(i,j,z)=>{let f=Math.sqrt(w[i]*w[j]),r=z[0]*f,h=z[1]*f;R[i][j]=R[j][i]=R[i+4][j+4]=R[j+4][i+4]=r;R[i][j+4]=-h;R[j+4][i]=-h;R[j][i+4]=h;R[i+4][j]=h;};
 for(let i=0;i<4;i++){R[i][i]=R[i+4][i+4]=e*w[i];put(i,(i+1)%4,Z);}
 put(0,2,W(s?s:l));put(1,3,W(v));
 for(let step=0;step<120;step++){let p=0,q=1;for(let i=0;i<dim;i++)for(let j=i+1;j<dim;j++)if(Math.abs(R[i][j])>Math.abs(R[p][q])){p=i;q=j;} if(Math.abs(R[p][q])<1e-10)break;
 const th=.5*Math.atan2(2*R[p][q],R[q][q]-R[p][p]),C=Math.cos(th),S=Math.sin(th),A=R[p][p],B=R[q][q],D=R[p][q];
 for(let i=0;i<dim;i++)if(i!==p&&i!==q){const X=R[i][p],Y=R[i][q];R[i][p]=R[p][i]=C*X-S*Y;R[i][q]=R[q][i]=S*X+C*Y;}R[p][p]=C*C*A+S*S*B-2*S*C*D;R[q][q]=S*S*A+C*C*B+2*S*C*D;R[p][q]=R[q][p]=0;
 }return Math.max(...R.map((row,i)=>row[i]));
}
function diff(x,b,d,e,l,v,s,t){
 let B=x/b-e,D=x/d-e,r=(v===2||v===3)?t/2:v;
 let T=(t*t-2)*(B+D)/2+2*r,I=t*Math.sqrt(4-t*t)*(D-B)/2;
 return -(1-l*l)*(B*D-(v===0?0:1))-(t-2*l)*T-(s===2?1:-1)*Math.sqrt(4-t*t)*I;
}
function gate(a,b,c,d){
 const B=Math.max(b,d),p=Math.min(b,d),k=2/B-1/p;
 return k>0&&[0,1].every(e=>eig(a,b,c,d,e,1,1,0,1)*k>=2+e-1e-8);
}
function perms(L){if(!L.length)return [[]];return L.flatMap((x,i)=>perms(L.filter((_,k)=>i!==k)).map(a=>[x,...a]));}
const PP=perms([0,1,2,3]).map(p=>[p,p.reduce((a,x,i)=>a+p.slice(i+1).filter(y=>y<x).length,0)%2===0?1n:-1n]);
function exact(a,b,c,d,e,l,v,s,m,N,x){
 [a,b,c,d,m,N,x]=[a,b,c,d,m,N,x].map(BigInt);let w=[a,b,c,d],E=BigInt(e),T=N*N;
 let mul=([a,b],[c,d])=>[a*c-T*b*d,a*d+b*c+m*b*d];
 const J=z=>z===2?[0n,1n]:z===3?[m,-1n]:[BigInt(z)*N,0n];
 let mat=out=>{let M=w.map((f,i)=>w.map((g,j)=>i===j?[N*(x-E*f),0n]:[0n,0n]));
 let put=(i,j,z)=>{let U=J(z),V=J(z===2?3:z===3?2:z);M[i][j]=U.map(u=>-u*w[i]);M[j][i]=V.map(v=>-v*w[j]);};
 for(let i=0;i<4;i++)put(i,(i+1)%4,2);put(0,2,out?s:l);put(1,3,v);return M;};
 const det=M=>PP.reduce((sum,[p,sg])=>{let [r,i]=p.reduce((res,j,k)=>mul(res,M[k][j]),[sg,0n]);return [sum[0]+r,sum[1]+i];},[0n,0n]);
 const A=det(mat(false)),B=det(mat(true));assert(!A[1]&&!B[1],"nonreal determinant");
 const beta=x-E*b,delta=x-E*d,P=b*delta+d*beta,Q=b*delta-d*beta;
 const twiceR=v===0?0n:v===1?2n*N:m;
 const R=(m*m-2n*T)*P+2n*twiceR*N*b*d;
 const deltaDet= -a*c*(2n*T*T*(BigInt(1-l*l))*(beta*delta-(v===0?0n:b*d)) + N*(m-2n*N*BigInt(l))*R + (s===2?1n:-1n)*N*m*(4n*T-m*m)*Q);
 assert(2n*(B[0]-A[0])===deltaDet,`mismatch ${[a,b,c,d,e,l,v,s,m,N,x,A,B,deltaDet]}`);
 return [A[0],B[0]];
}
const Ch=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v;};
const M=(n,m)=>Array.from({length:n},()=>Array(m).fill(0n));
function poly(single,plus){
 // P = 900 times sign upper bound, x=(A+B*u)/30, z=u/3.
 const A=single?45n:42n,B=single?5n:7n,L=M(4,4);
 L[0][0]=900n-A*A;L[0][1]=-2n*A*B;L[0][2]=-B*B;
 L[single?2:1][0]=-900n;
 for(const [i,h] of [[1,2n],[3,-1n]]){L[i][0]+=30n*h*A;L[i][1]+=30n*h*B;}
 // z*(x+1)*(G-x), with G=3t-t^3.
 if(plus){
 // The 900-scaled part has a denominator of 3; scale P as a whole by 3.
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)L[i][j]*=3n;
 for(const [j,Y] of [[0,A+30n],[1,B]]){
 for(const [i,H] of [[1,3n],[3,-1n]])L[i][j+1]+=30n*Y*H;
 L[0][j+1]-=Y*A; L[0][j+2]-=Y*B;
 }
 }
 return L;
}
function bern(L,k,N){
 // substitute t=(k+T)/N; multiply by N^3; convert to bidegree (3,3), times 9.
 let Q=M(4,4),U=M(4,4);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let l=0;l<=i;l++)Q[l][j]+=L[i][j]*Ch(i,l)*BigInt(k)**BigInt(i-l)*BigInt(N)**BigInt(3-i);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let l=0;l<=i;l++)for(let m=0;m<=j;m++)U[i][j]+=9n*Q[l][m]*Ch(i,l)*Ch(j,m)/(Ch(3,l)*Ch(3,m));
 // Divisions exact since denominators divide 9.
 return U.flat().reduce((a,b)=>a>b?a:b);
}
function threshold(a,b,c,d){
 [a,b,c,d]=[a,b,c,d].map(BigInt); const p=b<d?b:d,B=b<d?d:b;
 const h=2n*p-B;if(h<=0n)return false;
 const n=2n*p,D=2n*n*n-2n*n*h-h*h,L=3n*(n-h)*h;
 const R=2n*D+(6n*h-3n*n)*h;
 const ra=2n*p*B*D-a*L*h,rc=2n*p*B*D-c*L*h;
 return ra<=0n||rc<=0n||4n*ra*rc<=a*c*h*h*(R*R+3n*(n-2n*h)**2n*h*h);
}
function sylvester(a,b,c,d){
 let w=[a,b,c,d].map(BigInt),p=BigInt(Math.min(b,d)),B=BigInt(Math.max(b,d)),h=2n*p-B;if(h<=0n)return false;
 let N=2n*p*B,M=w.map((s,i)=>w.map((_,j)=>i===j?[N,0n]:[-h*s,0n]));
 for(let i=0;i<4;i++){let j=(i+1)%4;M[i][j]=[0n,-h*w[i]];M[j][i]=[-h*w[j],h*w[j]];}
 for(let n=1;n<5;n++){
 let sum=[0n,0n]; for(let pi of perms(Array.from({length:n},(_,i)=>i))){
 let s=pi.reduce((a,x,i)=>a+pi.slice(i+1).filter(y=>y<x).length,0)%2===0?1n:-1n,r=0n;
 for(let i=0;i<n;i++){let [u,v]=M[i][pi[i]];[s,r]=[s*u-r*v,s*v+r*u+r*v];}sum[0]+=s;sum[1]+=r;
 }
 assert(sum[1]===0n,"real principal minor");if(sum[0]<=0n)return true;
 }return false;
}
function bernSplit(L,right){
 // Convert full patch once, scaling Bernstein coefficients by 9; then restrict independently via de Casteljau.
 let P=M(4,4);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let l=0;l<=i;l++)for(let m=0;m<=j;m++)P[i][j]+=9n*L[l][m]*Ch(i,l)*Ch(j,m)/(Ch(3,l)*Ch(3,m));
 let max;for(let j=0;j<4;j++){let v=P.map(row=>row[j]);let left=[],r=[];
 for(let k=0;k<4;k++){left.push(v[0]*2n**BigInt(3-k));r.unshift(v[v.length-1]*2n**BigInt(3-k));v=v.slice(1).map((w,i)=>w+v[i]);}
 for(let b of (right?r:left))if(max===undefined||b>max)max=b;
 }return max;
}

let identity=0,thresholdCount=0,passes=0,trial=0,passingInputs=0;
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=4;c++)for(let d=1;d<=5;d++)for(let e=0;e<2;e++)for(let l=0;l<2;l++)for(let v=0;v<4;v++)for(let s=2;s<=3;s++)for(let m of [-5,-3,0,2,5]){exact(a,b,c,d,e,l,v,s,m,5,a+b+c+d-4);identity++;}
for(let a=1;a<=29;a++)for(let b=1;b<=10;b++)for(let c=a;c<=37;c++)for(let d=b;d<=14;d++){const g=threshold(a,b,c,d);assert(g===sylvester(a,b,c,d),[a,b,c,d]);thresholdCount++;passes+=+g;}
let cert=[];for(let s of [false,true])for(let p of [false,true])for(let k=0;k<2;k++){const f=poly(s,p),c=bern(f,k,2);assert(c===bernSplit(f,k===1)&&c<0n);cert.push(String(c));}
let z=20261220;const rnd=n=>(z=(Math.imul(z,1664525)+1013904223)|0,(z>>>0)%n);
for(let i=0;i<320;i++) {let a=1+rnd(137),b=1+rnd(29),c=1+rnd(143),d=1+rnd(31),g=threshold(a,b,c,d);passingInputs+=+g;
for(let e=0;e<2;e++)for(let l=0;l<2;l++)for(let v=0;v<4;v++)for(let s=2;s<=3;s++){let t=(rnd(65)-32)/32,x=eig(a,b,c,d,e,l,v,0,t),y=eig(a,b,c,d,e,l,v,s,t),f=diff(x,b,d,e,l,v,s,t);assert(Math.abs(f)<1e-7||((f>0)===(y<x-1e-8)),[a,b,c,d,e,l,v,s,t,x,y,f]);if(g)assert(y>=x-1e-8,"claimed passing signature");trial++;}
}
const examples=[[4,3,4,5,false],[25,3,25,5,false],[26,3,26,5,true],[1,3,51,5,false],[1,3,106,5,false],[1,3,107,5,true],[100,2,100,4,false]];
for(const [a,b,c,d,expected] of examples)assert(threshold(a,b,c,d)===expected,[a,b,c,d]);
emit(JSON.stringify({determinant_identity_exact:identity,boundary_classifier_exact:thresholdCount,boundary_pass:passes,certificate_scaled_maxima:cert,numerical_end_to_end:trial,passing_inputs:passingInputs,examples},null,2));
