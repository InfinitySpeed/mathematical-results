"use strict";
function comb(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);}
function ranks(n,cyc){return Array.from({length:Math.floor((n+(cyc?0:1))/2)+1},(_,k)=>cyc&&k?Math.round(n*comb(n-k-1,k-1)/k):comb(n-k+1,k));}

function fastblock(m,initial=1, check=true){
 if(m<0||m>32)throw Error('m range 0..32');
 let rr=ranks(m,false),L=rr.length,F=2**m-1,N=rr.reduce((x,y)=>x+y),map=new Map(),lev=rr.map(()=>[]),K=new Int32Array(N);
 let seed=initial,rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;},ix=0;
 function rec(i,x,k){if(i>=m){lev[k].push(ix);K[ix]=x;map.set(x,ix++);return;}rec(i+1,x,k);rec(i+2,x|(1<<i),k+1);}
 rec(0,0,0);if(ix!==N)throw Error('block cardinality');
 let span=new Uint8Array(N),succ=new Int32Array(N),next=new Int32Array(N),prev=new Int32Array(N),head=new Int32Array(L+1).fill(-1),rank=new Uint8Array(N);
 function move(i,x){
  let y=span[i];if(y){if(prev[i]===-1)head[y]=next[i];else next[prev[i]]=next[i];if(next[i]!==-1)prev[next[i]]=prev[i];}
  span[i]=x;if(x){prev[i]=-1;next[i]=head[x];if(head[x]!==-1)prev[head[x]]=i;head[x]=i;}
 }
 function calc(i){
  let x=K[i],u=(~(x|(x<<1)|(x>>>1)))&F,v=1,s=-1,k=0;while(u){let b=u&-u;u^=b;let j=map.get(x|b);if(span[j]&&span[j]+1>=v){
   if(span[j]+1>v){v=span[j]+1;s=j;k=1;}else if(rnd()%++k===0)s=j;
  }}succ[i]=s;return v;
 }
 for(let r=L-1;r>=0;r--){let a=lev[r];for(let i=a.length-1;i>0;i--){let j=rnd()%(i+1),t=a[i];a[i]=a[j];a[j]=t;}
  for(let i of a){rank[i]=r;move(i,calc(i));}}
 let pending=Array.from({length:L},()=>[]),queued=new Uint8Array(N),counts=Array(L+1).fill(0),largest=L,num=0,visited=0;
 function below(i){let x=K[i],u=x;while(u){let b=u&-u;u^=b;let j=map.get(x^b);if(span[j]&&!queued[j]){queued[j]=1;pending[rank[j]].push(j);}}}
 let proof=[];
 while(visited<N){while(largest&&!~head[largest])largest--;if(!largest)throw Error("blocks not exhausted");
  let i=head[largest],k=0,chain=[];while(i>=0){let s=succ[i];
   if(check&&s>=0&&(span[s]!==span[i]-1||(K[s]&K[i])!==K[i]))throw Error("invalid pointer");
   if(check)chain.push(K[i]);move(i,0);below(i);i=s;k++;
  }if(k!==largest)throw Error("chain count");
  if(check)proof.push(chain);
  visited+=k;counts[k]++;num+=k*(k*k-1);
  for(let r=L-1;r>=0;r--){for(let j of pending[r]){queued[j]=0;if(!span[j])continue;
   let sj=succ[j];if(sj!==-1&&span[sj]+1!==span[j]){let old=span[j],v=calc(j);if(v!==old){move(j,v);below(j);}}
  }pending[r].length=0;}
 }
 if(check){
  const marks=new Set();for(let line of proof)for(let [pos,x] of line.entries()){if((x&(x<<1))||marks.has(x)||(pos>0&&(((x&line[pos-1])!==line[pos-1])||(x===line[pos-1])||((x^line[pos-1])&((x^line[pos-1])-1)))))throw Error("literal partition failure");marks.add(x);}
  if(marks.size!==N)throw Error("literal count");
 }
 return {m,initial,num,den:12*N,counts,proof};
}

function arith(s,blocks,thousandNumerator,denominator){
 const F=(a,b=0n,d=1n)=>[BigInt(a),BigInt(b),BigInt(d)];
 const plus=([a,b,d],[u,v,e])=>F(a*e+u*d,b*e+v*d,d*e);
 const neg=([a,b,d])=>F(-a,-b,d);
 const minus=(x,y)=>plus(x,neg(y));
 const times=([a,b,d],[u,v,e])=>F(a*u+5n*b*v,a*v+b*u,d*e);
 const power=(u,n)=>{let r=F(1);while(n--)r=times(r,u);return r;};
 function positive([a,b,d]){if(d<=0n)throw Error('denominator');if(a>=0n&&b>=0n)return a+b>0n;if(a<=0n&&b<=0n)return false;return a>0n?a*a>5n*b*b:a*a<5n*b*b;}
 const rho=F(5,-1,10),second=F(-3,1,2),v=F(0,1,25);
 const p11=plus(times(rho,rho),times(times(rho,minus(F(1),rho)),power(second,s)));
 const p01=minus(rho,p11),p00=plus(minus(F(1),times(F(2),rho)),p11);
 const A=m=>F(blocks[m].num,0,blocks[m].den);
 const c=times(F(1,0,s),plus(plus(times(p00,A(s-1)),times(times(F(2),p01),A(s-2))),times(p11,A(s-3))));
 const cutoff=F(thousandNumerator,0,denominator);
 if(!positive(minus(times(c,times(cutoff,cutoff)),v)))throw Error('claimed ratio cutoff fails');
 if(!positive(minus(v,c)))throw Error('unexpected variance order');
 // The unnormalized exact sign witness may have large integers, but all conversion is display-only.
 const root=Math.sqrt(5),rhoFloat=(5-root)/10,p11Float=rhoFloat*rhoFloat+rhoFloat*(1-rhoFloat)*((root-3)/2)**s;
 const Afloat=m=>blocks[m].num/blocks[m].den;
 const cFloat=((1-2*rhoFloat+p11Float)*Afloat(s-1)+2*(rhoFloat-p11Float)*Afloat(s-2)+p11Float*Afloat(s-3))/s;
 return {s,rationalUpper:+thousandNumerator/+denominator,c:cFloat,ratioApprox:Math.sqrt(1/(5*root*cFloat)),expression:c.map(String),exact:true};
}

const stated=[{"m":30,"initial":98573,"num":70925712,"den":26139708,"counts":[0,62790,89784,49479,135733,31355,89403,18730,31160,9000,5283,2588,290,368,14,15,1]},{"m":31,"initial":98573,"num":118300740,"den":42294936,"counts":[0,110855,94342,152274,130532,121071,103429,46284,52276,8154,15844,1050,2397,299,105,30,0,1]},{"m":32,"initial":98573,"num":197849736,"den":68434644,"counts":[0,173857,129014,294674,115454,298474,60575,162814,27936,50116,12253,7503,3237,365,426,15,16,1]}];

let mode=process.argv[2]||"full";
for(let z of stated){
 const num=z.counts.reduce((a,x,l)=>a+x*l*(l*l-1),0);
 const total=z.counts.reduce((a,x,l)=>a+x*l,0);
 const exact=ranks(z.m,false).reduce((a,b)=>a+b,0);
 if(num!==z.num||12*total!==z.den||total!==exact)throw Error('wrong chain histogram certificate');
 if(mode==="full"||mode===String(z.m)){
  const a=fastblock(z.m,z.initial,true);
  if(a.num!==z.num||a.den!==z.den||JSON.stringify(a.counts)!==JSON.stringify(z.counts))throw Error('chain partition did not reproduce');
  console.log(JSON.stringify({m:a.m,checkedSets:a.den/12,num:a.num,den:a.den}));
 }
}
console.log(JSON.stringify(arith(4,{1:{num:1,den:4},2:{num:1,den:6},3:{num:2,den:5}},1099,1000)));
console.log(JSON.stringify(arith(33,Object.fromEntries(stated.map(z=>[z.m,z])),1019482,1000000)));
