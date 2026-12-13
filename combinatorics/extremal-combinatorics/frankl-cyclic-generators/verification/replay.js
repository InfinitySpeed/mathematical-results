const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const SHAPES=[23,27,29,31], W4=15; // bits 0..4, require endpoints for genuine span five; 4 bits or all five
function cert(shapes,w){
 const d=4, B=1<<(2*d), m=(1<<d)-1, mid=(1<<w)-1,W=mid<<d;
 const ext=a=>((a>>(d+w))<<d)|(a&m);
 const gens=[];
 for(const a of shapes)for(let l=0;l<w+d;l++){
 const g=a<<l;if(g<(1<<(w+2*d))&&(g&W))gens.push(g);
 }
 const f=new Int32Array(B),g=new Int32Array(B),bad=[]; let min=[1,1], witness=null, patterns=0;
 for(let e=0;e<B;e++){
  f.fill(0);g.fill(0);const e0=(e&m)|((e>>d)<<(d+w));let M=e;
  for(let s=0;s<=mid;s++){
   const S=s<<d,a=e0|S;
   let cov=0;for(const x of gens)if((x&a)===x)cov|=x;
   if((cov&S)!==S)continue;
   f[ext(cov)]++;g[ext(cov)]+=pop(s);
  }
  for(let bit=1;bit<B;bit*=2)for(let v=0;v<B;v++)if(!(v&bit)){f[v]+=f[v|bit];g[v]+=g[v|bit];}
  for(;;M=(M-1)&e){if(f[M]){
     patterns++;
     const n=g[M],q=w*f[M];if(n*min[1]<q*min[0]){min=[n,q];witness={e,M,f:f[M],n};}
   }if(!M)break;
  }
 }
 return {min,witness,patterns};
}

function independent(sh,w){
 const d=4, B=1<<8, wlen=w+8, Smax=1<<wlen, W=((1<<w)-1)<<4;
 const cover=new Uint32Array(Smax);
 for(let i=0;i<wlen;i++)for(const g0 of sh){const g=g0<<i;if(g<Smax&&(g&W))cover[g]|=g;}
 for(let i=1;i<Smax;i*=2)for(let j=0;j<Smax;j++)if(j&i)cover[j]|=cover[j^i];
 const hist=Array.from({length:B},()=>new Int32Array(B));
 const tot=Array.from({length:B},()=>new Int32Array(B));
 const outside=v=>(v&15)|((v>>(w+4))<<4);
 const pop=v=>v.toString(2).replaceAll('0','').length;
 for(let a=0;a<Smax;a++){
  const inside=a&W,c=cover[a];
  if((c&W)!==inside)continue;
  const e=outside(a), b=outside(c), p=pop(inside);
  for(let m=b;;m=(m-1)&b){hist[e][m]++;tot[e][m]+=p;if(!m)break;}
 }
 let min=[1,1],p=0;
 for(let e=0;e<B;e++)for(let m=0;m<B;m++)if(hist[e][m]){
   let x=tot[e][m],y=w*hist[e][m];
   if(x*min[1]<y*min[0])min=[x,y];p++;
 }
 return {min,p};
}

function brute(sh,n){
 const m=(1<<n)-1,gen=[];
 for(const a of sh)for(let k=0;k<n;k++)gen.push(((a<<k)|(a>>(n-k)))&m);
 let count=0,ones=0;
 for(let s=0;s<=m;s++){
  let cov=0;for(const x of gen)if((x&s)===x){cov|=x;if(cov===s)break;}
  if(cov===s){count++;ones+=s&1;}
 }
 // independent constructive union closure via add-generator one at a time
 const F=new Set([0]);for(const x of gen)for(const y of [...F])F.add(x|y);
 if(F.size!==count||[...F].reduce((z,x)=>z+(x&1),0)!==ones)throw Error('direct mismatch');
 return [ones,count];
}

const rows=[[[23],[5,15],[73,133],[268,441],[2139,3410]],[[23,15],[29,55],[231,399],[826,1368],[2842,4631]],[[27],[4,10],[72,126],[643,1062],[1886,3025]],[[27,15],[58,105],[221,378],[785,1296],[2649,4290]],[[23,27],[34,65],[298,525],[1074,1809],[3766,6182]],[[23,27,15],[72,135],[306,539],[1183,1998],[4424,7326]],[[23,29],[23,45],[304,546],[1089,1854],[3870,6402]],[[23,29,15],[75,145],[312,560],[1191,2034],[4512,7546]],[[23,27,29],[79,155],[370,679],[1423,2475],[5340,9020]],[[23,27,29,15],[79,155],[378,693],[1525,2655],[6046,10274]],[[31],[5,10],[124,210],[342,549],null],[[23,31],[10,20],[89,154],[717,1179],[2295,3674]],[[27,31],[13,25],[213,364],[703,1152],null]];

const passed=[0,0,0,0], limits=[[1,2],[11,20],[57,100],[1471,2500]];
const eq=(a,b)=>a[0]*b[1]===a[1]*b[0],ge=(a,b)=>a[0]*b[1]>=a[1]*b[0];
let best=[1,1],smallBest=[1,1],small=0;
for(const [sh,...expected] of rows){
 let take;
 for(let i=0;i<4;i++)if(expected[i]){
   const w=5+2*i,x=cert(sh,w).min;
   if(!eq(x,expected[i]))throw Error('wrong receipt');
   if(ge(x,limits[i]))passed[i]++;
   take=[w,x];
 }
 const [w,x]=take;
 if(!eq(independent(sh,w).min,x))throw Error('independent disagreement');
 if(!ge(x,best))best=x;
}
for(const sh of rows.map(r=>r[0]).concat([[15]]))for(let n=5;n<=18;n++){
 const x=brute(sh,n);small++;
 if(n===5){if(!ge(x,[1,2]))throw Error('small half');}
 else {if(!ge(x,[3023,5137]))throw Error('small strict');if(!ge(x,smallBest))smallBest=x;}
}
const four=independent([15],11).min;
if(!eq(best,[3023,5137])||!eq(smallBest,[3,5])||!eq(four,[705,1122])||passed.join()!=='11,10,13,11')throw Error('final');
console.log(JSON.stringify({passed,small,best,smallBest,consecutiveFour:four}));