function exact(g,k,rev=false){
const r=k-2,out=Array(Math.max(0,r+1)).fill(0);let probes=0,exactGeneric=0,generic=0,accepted=new Set();
for(let a=1;a<=r;a++){let f=g-k+1+a,b=r-a,u=[],w=[];
 function check(){
  probes++;const G=new Set([2*f,...u.map(t=>2*f-t),...w]);if(G.size!==k-1)return;
  const want=u[0]*2>f&&w.every(t=>t<=f+u[0]);
  if(want)generic++;
  if(!rev){
    const U=new Set(u);for(let i=0;i<a;i++)for(let j=i;j<a;j++){let v=u[i]+u[j];if(v<=f?!U.has(v):G.has(v))return;}
    for(const z of G){for(const x of u)if(z-x>f&&!G.has(z-x))return;
    if(z>2*f+1)for(let x=f+1;x<=z/2;x++)if(!G.has(x)&&!G.has(z-x))return;}
  }else{
    const F=Math.max(...G),B=new Uint8Array(F+1).fill(1);B[0]=0;for(let i=f+1;i<=F;i++)B[i]=0;for(const z of G)B[z]=1;for(const x of u)B[x]=0;
    for(let i=1;i<=F;i++)if(!B[i])for(let j=i;j+i<=F;j++)if(!B[j]&&B[i+j])return;
    const gaps=Array.from(B).flatMap((t,i)=>t?[i]:[]);if(gaps.length!==g||gaps.at(-k)!==f||!B[2*f])throw Error('enumeration');
    B[u[0]]=1;B[f]=0;
    if(!(B[2*f]&&!B[f]))throw Error('swap');
  }
  out[a]++;exactGeneric+=want;accepted.add(a+":"+u.join()+":"+w.join());
 }
 function high(x,l){if(!l){check();return;}for(let v=x;v<=2*f+2*k-l;v++)if(v!==2*f&&!u.includes(2*f-v)){w.push(v);high(v+1,l-1);w.pop();}}
 function low(x,l){if(!l){if(u[0]<=f-a)high(f+1,b);return;}for(let v=x;v<=f-l;v++){u.push(v);low(v+1,l-1);u.pop();}}
 if(f>0)low(1,a);
}return {out,probes,generic,exactGeneric,accepted};}

function tree(maxg,maxk){const result=Array.from({length:maxg+1},()=>Array(maxk+1).fill(0)),processed=Array(maxg+1).fill(0);const G=[];
function walk(g,F){processed[g]++;if(g>=2){const m=Array.from({length:F+1},(_,i)=>i+1).find(x=>!G.includes(x));for(let k=2;k<=Math.min(g,maxk);k++)if(m<=g-k+1&&G.includes(2*G[g-k]))result[g][k]++;}
 if(g>=maxg)return;
 const m=Array.from({length:F+1},(_,i)=>i+1).find(x=>!G.includes(x));
 for(let x=F+1;x<=F+m;x++){let ok=true;for(let a=m;2*a<=x;a++)if(!G.includes(a)&&!G.includes(x-a)){ok=false;break;}if(!ok)continue;G.push(x);walk(g+1,x);G.pop();}
}
walk(0,0);return {result,processed};}

function f3(g){let f=g-1;if(f<3)return 0;return f-1-Math.floor(f/2)-(f%3===0?1:0);}
function f4(g){const f=g-2,t=g-1;let C=0;
 for(let u=(f>>1)+1;u<f;u++)if(3*u!==2*f)C+=u-2;
 for(let u=(t>>1)+1;u<t;u++)for(let v=u+1;v<t;v++)if([3*u,2*u+v,u+2*v,3*v].every(z=>z!==2*t))C++;
 for(let u=Math.floor(t/3)+1;2*u<t;u++)if(5*u!==2*t)C++;
 return C;
}
function short(g){
const f=g-2,t=g-1, L=x=>Math.floor(x/2)+1,n=x=>x-L(x), A=x=>x*(x+1)/2;
const v=A(f-1)-A(L(f)-1)-2*n(f)-(f%3===0?2*f/3-2:0),lo=L(t),hi=t-1;
const cases=[
 n(t)*(n(t)-1)/2,
 t%3===0?n(t)-1:0,
 Math.max(0,Math.floor((2*t-1)/3)-lo+1),
 Math.max(0,Math.min(hi,Math.floor((2*t-lo)/2))-Math.max(lo,Math.floor(2*t/3)+1)+1),
 Math.floor((t-1)/2)-Math.floor(t/3)-(t%5===0?1:0)
];return v+cases[0]-cases[1]-cases[2]-cases[3]+cases[4];}
const T=tree(16,7);let tests=0,probes=0;
for(let g=3;g<=16;g++)for(let k=2;k<=Math.min(g,7);k++){
 const a=exact(g,k),b=exact(g,k,true),n=a.out.reduce((x,y)=>x+y);
 if(n!==T.result[g][k]||n!==b.out.reduce((x,y)=>x+y)||a.accepted.size!==b.accepted.size||[...a.accepted].some(s=>!b.accepted.has(s)))throw Error(JSON.stringify({g,k,n,t:T.result[g][k]}));
 if(k===3&&f3(g)!==n)throw Error('f3');
 tests++;probes+=a.probes;
}
for(let g=17;g<=100;g++){const a=exact(g,4),n=a.out.reduce((x,y)=>x+y);if(f4(g)!==n||short(g)!==n)throw Error('f4: '+g);probes+=a.probes;tests++;}
const R=[];for(let i=0;i<60;i++){let g=120+i,N=short(g);let b=(12*(short(g+60)-N)-6*(2*g+60)*60)/60;
let c=12*N-6*g*g-b*g;if(!Number.isInteger(b)||!Number.isInteger(c)||12*short(g+120)!==6*(g+120)**2+b*(g+120)+c)throw Error('coeff');R.push([b,c]);}
const periods=Array.from({length:60},(_,i)=>i+1).filter(d=>60%d===0&&R.every((x,j)=>x.join()===R[(j+d)%60].join()));
if(periods.join()!=='60')throw Error('periods');
const big=[];
for(const [g,k] of [[100,3],[100,4],[100,5],[45,6],[24,7],[15,8]]){const a=exact(g,k),n=a.out.reduce((x,y)=>x+y);big.push({g,k,n,counts:a.out,probes:a.probes,legalGeneric:a.exactGeneric});}
console.log({tests,probes,periods,genusCounts:T.processed,big});
