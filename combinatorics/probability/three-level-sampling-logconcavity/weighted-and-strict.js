function weighted(){
const bin=(n,k)=>{if(!Number.isInteger(k)||k<0||k>n)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z};let C=Array.from({length:25},(_,n)=>Array.from({length:n+1},(_,k)=>bin(n,k)));let B=(n,k)=>C[n]?.[k]||0n;
let cases=0,admissible=0,inequalities=0,outside=0;
for(let A=1;A<=12;A++)for(let b=1;b<=12;b++)for(let c=1;c<=12;c++)for(let [p,q] of [[1,1],[1,2],[2,1],[2,3],[3,2],[3,4],[4,3],[1,3],[3,1]]){
let pass=A*A*p*p>=b*c*q*q&&A*A*q*q>=b*c*p*p;cases++;if(!pass){outside++;let v1=A*A*p*p>=b*c*q*q,v2=A*A*q*q>=b*c*p*p;if(v1&&v2)throw Error("necessary");continue;}admissible++;
let w=Array.from({length:A+1},(_,i)=>BigInt(p)**BigInt(i)*BigInt(q)**BigInt(A-i)*B(A,i));
for(let n=0;n<=A+b+c;n++){let seq=[];for(let d=-b;d<=c;d++){let z=0n;for(let i=0;i<=A;i++){let r=(n-i-d)/2,s=(n-i+d)/2;if(Number.isInteger(r)&&Number.isInteger(s))z+=w[i]*B(b,r)*B(c,s)}seq.push(z)}for(let j=1;j<seq.length-1;j++){inequalities++;if(seq[j]**2n<seq[j-1]*seq[j+1])throw Error("weighted "+[A,b,c,p,q,n,j]);}}
}
return{cases,admissible,inequalities,outside}}
function strict(){
let bin=(n,k)=>{if(!Number.isInteger(k)||k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};let C=Array.from({length:40},(_,n)=>Array.from({length:n+1},(_,k)=>bin(n,k)));let B=(n,k)=>C[n]?.[k]||0n;let ct=0,eql=0;
for(let A=3;A<=30;A++)for(let b=1;b<=30;b++)for(let c=1;c<=30;c++)if(A*A>=b*c)for(let n=0;n<=A+b+c;n++){let seq=[];for(let d=-b;d<=c;d++){let s=0n;for(let j=0;j<=b;j++)s+=B(b,j)*B(c,j+d)*B(A,n-2*j-d);seq.push(s)}for(let i=0;i<seq.length;i++)if(seq[i]){ct++;let eq=seq[i]**2n===(seq[i-1]||0n)*(seq[i+1]||0n);let exp=A*A===b*c&&((n===1&&i===b)||(n===A+b+c-1&&i===c));if(eq)eql++;if(eq!==exp)throw Error(JSON.stringify({A,b,c,n,i,seq:seq.map(String),eq,exp}))}}return{ct,eql}}
console.log(JSON.stringify({weighted:weighted(),strict:strict()}));
