const mod=(a,n)=>((a%n)+n)%n;
const prime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
const factors=n=>{let f=[];for(let d=2;d<=n;d++)if(n%d===0){f.push(d);while(n%d===0)n/=d;}return f;};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function H(p,q,s){
 let A=new Set(Array.from({length:q-1},(_,i)=>i+1));
 for(const l of factors(s)){
  if(l===q)continue;
  const B=new Set;let x=1,y=1;
  do{if(x===1)B.add(y);x=x*l%p;y=y*l%q;}while(x!==1||y!==1);
  let u=1,oq=0;do{u=u*l%q;oq++;}while(u!==1);
  if(oq%2)return [];
  A=new Set([...A].filter(e=>B.has(e)));
 }
 return [...A];
}
const examples=[];
for(let q=5;q<=300;q+=2)if(prime(q))for(let p=3;p<q;p+=2)if(prime(p))for(let s=2;s<=12;s++)if(s%p&&s%q&&s*s>p&&s*s<=p*q){
 const A=H(p,q,s),d=A.length;if(d>1&&d<q-1&&2*d*Math.floor(s*(s-1)/(2*d))<s*s-p)examples.push([p,q,s,d]);
}
function order(x,m){let a=1,j=0;do{a=a*x%m;j++;}while(a!==1);return j;}
for(const [p,q,s,d] of examples){let D=q-1;for(const l of factors(s)){const f=order(l,q),e=order(l,p);if(f%2)throw Error('odd order');D=gcd(D,f/gcd(f,e));}if(D!==d)throw Error('Frobenius replay');}
const say=x=>typeof text==='function'?text(x):console.log(JSON.stringify(x));say({cases:examples.length,first:examples.slice(0,8)});
