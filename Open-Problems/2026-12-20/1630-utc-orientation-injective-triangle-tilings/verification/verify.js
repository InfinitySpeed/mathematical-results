console.log(JSON.stringify((()=>{
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let counts={allIrrational:0,oneRational:0,starTests:0,exceptions:0};
let exception=new Set();
for(let D of [6,8,10,12,15,18,24]){
for(let a=1;a<=D-2;a++)for(let b=1;b<=D-a-1;b++){let c=D-a-b;
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){let z=-x-y;
if(Math.abs(z)>3||(x===0&&y===0))continue;
let A=[a,b,c],B=[x,y,z];
if(new Set(A.map((v,i)=>v+','+B[i])).size<3)continue;
let pair=[],pure=[];
for(let i=0;i<3;i++)if(B[i]===0&&2*D%A[i]===0&&((2*D/A[i])%2)===0)pure.push(i);
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let m=2;m<=2*D/A[i];m++)for(let n=2;m*A[i]+n*A[j]<=2*D;n++){
 counts.starTests++;
 if((m+n)%2===0&&m*A[i]+n*A[j]===2*D&&m*B[i]+n*B[j]===0)pair.push([i,j,m,n]);
}
let nr=B.filter(v=>v===0).length;
if(!nr){counts.allIrrational++;if(new Set(pair.map(p=>p.slice(0,2).join())).size>1)throw Error('two pair supports');}
else {counts.oneRational++;if(pure.length&&pair.length){let i=pure[0],g=gcd(A[i],D);exception.add(A[i]/g+'/'+D/g);counts.exceptions++; if(![2,3].some(q=>A[i]*q===D))throw Error("bad exception");}}
}
}}
let checks=0;
for(let n=3;n<=12;n++){
 for(let pattern=0;pattern<1<<n;pattern++){
 let s=pattern.toString(2).replaceAll('0','').length;
 if((n-s)%2||pattern&(pattern<<1)||((pattern&1)&&(pattern>>(n-1)&1)))continue;
 if(s>Math.floor(n/2)||n===6&&s>=3)throw Error("cycle");
 checks++;
 }
}
return {counts,exception:[...exception].sort(),checks};
})(),null,2));
