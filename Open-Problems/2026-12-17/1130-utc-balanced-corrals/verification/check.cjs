const text=x=>console.log(JSON.stringify(x));

function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
const N=h=>2*h-1;
function cert(h,T){
 if(T.length!==h*N(h))throw Error('size');
 let used=new Set,delta=0,Lone=0,Z=0;
 const row=Array.from({length:h},()=>[]);
 for(let j=0;j<N(h);j++){
   const col=T.slice(j*h,(j+1)*h);if(new Set(col).size!==h||col.some(x=>x<0||x>=h||x%1))throw Error('column');
   for(let i=0;i<h;i++){const a=T[j*h+i], b=T[((j+1)%N(h))*h+i];used.add(j*h+a);row[i].push(j*h+a);delta+=(a+b-h+1)**2;Lone+=Math.abs(a-b);Z+=a===b;}
 }
 if(used.size!==h*N(h))throw Error('partition');
 for(const a of row){let D=a.map((x,i)=>(a[(i+1)%a.length]-x+used.size)%used.size).sort((a,b)=>a-b);if(D.some((x,i)=>x!==i+1))return false;}
 if(delta!==N(h)*h*(h-1)/3||Lone!==h*h*(h-1)||Z!==h)throw Error('invariant');
 return true;
}
let perms=0,maps=0,worst=0;
function perm(a,i,f){
 if(i===a.length)return f(a);
 for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(a,i+1,f);[a[i],a[j]]=[a[j],a[i]];}
}
for(let h=2;h<=8;h++)perm(Array.from({length:h},(_,i)=>i),0,P=>{
 let x=0,y=0,z=0;
 P.forEach((v,i)=>{x+=(i-v)**2;y+=(i+v-h+1)**2;z+=Math.abs(i-v);});
 if(3*(x+y)!==h*(h*h-1)||z>Math.floor(h*h/2))throw Error('identity');perms++;
});
for(let h=2;h<=128;h++)for(let a=1;a<h;a++)if(gcd(a,h)===1)for(let b=0;b<h;b++){
 let D=0,nfixed=0;
 for(let i=0;i<h;i++){const j=(a*i+b)%h;D+=(i+j-h+1)**2;nfixed+=i===j;}
 const g=gcd(a+1,h);if(12*D<h*(h*h-g*g))throw Error('affine');
 if(h%2===1&&a===h-1&&nfixed!==1)throw Error('fixed');
 maps++;
}
const summary=[];
for(let h of [5,7,9,11,13,15,17,19,21,22,23,25,27,51,101]){
 let d=1;for(let i=2;i<h;i++)if(h%i===0)d=i;
 const cap=Math.floor(4*(2*h-1)*(h-1)/(h*h-d*d));
 if(h%2&&cap>8||d===1&&h>=5&&cap>7)throw Error('cap');summary.push([h,cap,h-1-cap]);
}
for(const h of [5,7]){
 let costs=Array.from({length:h},(_,k)=>h*(h*h-1)/3-h*k*(h-k)).sort((a,b)=>a-b);
 const need=costs.slice(0,h-1).reduce((a,b)=>a+b,0),budget=(2*h-1)*h*(h-1)/3;
 if(h===5&&need!==budget||h===7&&need<=budget)throw Error('small prime control');
}
text({perms,maps,summary});
if(!cert(2,[1,0,1,0,0,1]))throw Error('height two control');
