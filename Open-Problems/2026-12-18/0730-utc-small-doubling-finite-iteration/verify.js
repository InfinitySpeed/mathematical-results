const check=(p,m)=>{if(!p)throw Error(m)};
const E=(n,M)=>M*n*(n+1)/2-(n*n-1);
function fold(A,n){let S=new Set([0]);for(let j=0;j<n;j++){const T=new Set();for(const x of S)for(const a of A)T.add(x+a);S=T;}return S.size}
function literal(A,n){let S=new Set();function search(at,left,sum){if(at===A.length-1){S.add(sum+left*A[at]);return;}
for(let i=0;i<=left;i++)search(at+1,left-i,sum+i*A[at]);}
search(0,n,0);return S.size}
const K=[null,null,null,[9,4],[12,5],[5,2]];
const slices={3:[23,11],4:[7,3],5:[17,7]};
let inequalityChecks=0, literalSets=0, construction=0;
for(let M=3;M<6;M++)for(let m=4;m<=10000;m++){
 let [p,q]=K[M],s=Math.floor((p*m-1)/q);
 if(s<3*m-3)check((4*(s-m)+1)*M<=m*E(4,M),'span bound');
 [p,q]=slices[M];s=Math.floor((p*m-1)/q);
 if(s<3*m-3)check((3*(s-m)+1)*M<=m*E(3,M),'triple span bound');
 inequalityChecks+=2;
}
for(let m of [4,5])for(let z=0;z<1<<(2*m-2);z++){
 let A=[0,...Array.from({length:2*m-2},(_,i)=>i+1).filter((_,i)=>z>>i&1)];
 if(A.length!==m)continue;
 const s=fold(A,2),t=fold(A,3);check(s===literal(A,2)&&t===literal(A,3),'two independent counts');
 if(s===3*m-3)check(t<=(m===4?16:22),'small borderline');
 literalSets++;
}
for(let n=2;n<=8;n++)for(let m=6;m<=32;m++)for(let h=0;h<=m-5;h++){
 const A=[...Array.from({length:m-1},(_,i)=>i),m+h];
 check(fold(A,n)===(n-1)*(m+h)+m,'interval and outlier');construction++;
}
for(let M=3;M<=5;M++)for(let n=1;n<=30;n++){
 const B=2*n*M+7,A=[...Array.from({length:M-1},(_,i)=>i),B];
 check(fold(A,n)===E(n,M),'separated extremizer');
}
console.log({inequalityChecks,literalSets,construction});
